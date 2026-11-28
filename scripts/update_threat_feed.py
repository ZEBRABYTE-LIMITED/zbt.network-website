#!/usr/bin/env python3
"""Build an attributed, timestamped public security-intelligence snapshot.

This is not a live incident telemetry stream. Github Pages rebuilds this
hourly; CISA, GitHub and SANS publish at their own cadences.
Never infer attacker/victim geolocation from a disclosed vulnerability.
"""

from __future__ import annotations

import ipaddress
import json
import os
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/data/live-intel.json"
CENTERS = json.loads((ROOT / "scripts/country-labels.json").read_text())
NOW = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
UA = "ZebraByteSecurityIntelligence/1.0 (+https://zbt.network; public source attribution)"
CISA_URL = "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json"
GHSA_URL = "https://api.github.com/advisories?per_page=45&type=reviewed&sort=published&direction=desc"
D_SHIELD_URL = "https://isc.sans.edu/api/topips/attacks/28/?json"
PREVIOUS = {}
if OUT.exists():
    try:
        PREVIOUS = json.loads(OUT.read_text())
    except (ValueError, OSError):
        pass


def fetch(url: str, timeout: int = 18, max_bytes: int = 4_500_000):
    headers = {
        "User-Agent": UA,
        "Accept": "application/vnd.github+json" if url.startswith("https://api.github.com/") else "application/json",
    }
    # GitHub Actions supplies an ephemeral token automatically. Restrict it
    # strictly to api.github.com, never CISA/SANS/browser output.
    if url.startswith("https://api.github.com/"):
        token = os.environ.get("GITHUB_TOKEN", "").strip()
        if token:
            headers["Authorization"] = "Bearer " + token
    request = Request(url, headers=headers)
    with urlopen(request, timeout=timeout) as response:
        raw = response.read(max_bytes + 1)
        if len(raw) > max_bytes:
            raise ValueError("Feed exceeds size limit")
        return json.loads(raw)


def clean(text, limit=145):
    if not isinstance(text, str):
        return ""
    return " ".join(text.strip().split())[:limit]


def source_fallback(name):
    old = PREVIOUS.get("sources", {}).get(name, {})
    old_records = PREVIOUS.get("events", [])
    records = [x for x in old_records if x.get("sourceKey") == name]
    return old, records


def get_cisa():
    try:
        data = fetch(CISA_URL)
    except Exception:
        data = fetch("https://raw.githubusercontent.com/CISAGov/kev-data/develop/known_exploited_vulnerabilities.json")
    records = data.get("vulnerabilities", [])
    if len(records) < 100 or not data.get("dateReleased"):
        raise ValueError("CISA KEV invalid response")
    records.sort(key=lambda item: (item.get("dateAdded", ""), item.get("cveID", "")), reverse=True)
    items = []
    for entry in records[:12]:
        cve = clean(entry.get("cveID"), 32)
        date = entry.get("dateAdded", "")
        if not re.fullmatch(r"CVE-\d{4}-\d{4,12}", cve) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
            continue
        vendor = clean(entry.get("vendorProject"), 50)
        product = clean(entry.get("product"), 60)
        title = clean(entry.get("vulnerabilityName"), 155) or clean(f"{vendor} {product}")
        items.append({
            "id": cve,
            "type": "exploited",
            "sourceKey": "cisa",
            "source": "CISA · KEV",
            "title": title,
            "detail": f"{vendor} · {product}".strip(" ·"),
            "identifier": cve,
            "severity": "Known exploited",
            "publishedAt": date,
            "datePrecision": "day",
            "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
            "evidence": "Catalog inclusion requires evidence of exploitation in the wild.",
        })
    if len(items) < 3:
        raise ValueError("CISA KEV records incomplete")
    return {
        "status": "ok",
        "checkedAt": NOW,
        "sourceUpdatedAt": clean(data["dateReleased"], 40),
        "catalogVersion": clean(data.get("catalogVersion"), 32),
        "catalogEntries": len(records),
        "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
    }, items


def get_github():
    advisories = fetch(GHSA_URL)
    if not isinstance(advisories, list) or not advisories:
        raise ValueError("GitHub advisory response missing")
    entries = []
    for item in advisories:
        ghsa = clean(item.get("ghsa_id"), 35)
        if not re.fullmatch(r"GHSA-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}", ghsa):
            continue
        timestamp = clean(item.get("published_at"), 40)
        if not re.match(r"^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d", timestamp):
            continue
        severity = clean(item.get("severity"), 15).lower()
        if severity not in {"critical", "high", "moderate", "low"}:
            continue
        cve = clean(item.get("cve_id"), 36)
        entries.append({
            "id": ghsa,
            "type": "advisory",
            "sourceKey": "github",
            "source": "GitHub Advisory",
            "title": clean(item.get("summary"), 160),
            "detail": cve if re.fullmatch(r"CVE-\d{4}-\d{4,12}", cve) else ghsa,
            "identifier": cve if re.fullmatch(r"CVE-\d{4}-\d{4,12}", cve) else ghsa,
            "severity": severity.capitalize(),
            "publishedAt": timestamp,
            "datePrecision": "second",
            "url": f"https://github.com/advisories/{ghsa}",
            "evidence": "Public advisory, not necessarily evidence of active exploitation.",
        })
    if not entries:
        raise ValueError("GitHub advisories were unusable")
    entries.sort(key=lambda e: e["publishedAt"], reverse=True)
    return {
        "status": "ok",
        "checkedAt": NOW,
        "sourceUpdatedAt": entries[0]["publishedAt"],
        "url": "https://github.com/advisories",
    }, entries[:12]


def get_sans():
    data = fetch(D_SHIELD_URL, timeout=13)
    if not isinstance(data, list) or len(data) < 5:
        raise ValueError("DShield top IPs missing")
    # The service may report false positives and legitimate cloud endpoints.
    # Only report summary statistics, without accusing any address/operator.
    candidates = []
    for record in data:
        try:
            ip = ipaddress.ip_address(record.get("source", ""))
            targets = int(record.get("targets", 0))
            reports = int(record.get("reports", 0))
            if ip.is_global and targets >= 20 and reports > 0:
                candidates.append((str(ip), targets, reports))
        except (TypeError, ValueError):
            pass
    candidates = sorted(candidates, key=lambda r: r[1], reverse=True)[:7]
    if not candidates:
        raise ValueError("No usable DShield source observations")

    def enrich(item):
        ip, targets, reports = item
        try:
            details = fetch(f"https://isc.sans.edu/api/ip/{ip}?json", timeout=9, max_bytes=100_000)
            meta = details.get("ip", {})
            country = meta.get("ascountry", "")
            if country not in CENTERS:
                return None
            place = CENTERS[country]
            return {
                "countryCode": country,
                "country": place["name"],
                "latitude": place["lat"],
                "longitude": place["lon"],
                "reportedSources": 1,
                "reportedTargets": targets,
                "reportedPackets": reports,
                "source": "SANS ISC / DShield",
                "locationBasis": "ASN registered country; approximate country label location, NOT verified attack geography.",
            }
        except (ValueError, TypeError, OSError, URLError, HTTPError):
            return None

    merged = {}
    with ThreadPoolExecutor(max_workers=3) as pool:
        tasks = [pool.submit(enrich, item) for item in candidates]
        for f in as_completed(tasks):
            observation = f.result()
            if observation:
                country = observation["countryCode"]
                if country not in merged:
                    merged[country] = observation
                else:
                    row = merged[country]
                    for field in ("reportedSources", "reportedTargets", "reportedPackets"):
                        row[field] += observation[field]

    observations = sorted(merged.values(), key=lambda e: e["reportedTargets"], reverse=True)[:5]
    if not observations:
        raise ValueError("DShield ASN metadata unavailable")
    meta = {
        "status": "ok",
        "checkedAt": NOW,
        "sourceUpdatedAt": None,
        "url": "https://isc.sans.edu/data/",
        "note": "Recent aggregated sensor reports. Network registration country is not attacker or victim location. May include false positives.",
        "sampledIPs": len(candidates),
    }
    return meta, observations


def main():
    out_sources = {}
    events = []
    observations = []
    succeeded = 0
    for key, load in (("cisa", get_cisa), ("github", get_github), ("sans", get_sans)):
        try:
            meta, items = load()
            out_sources[key] = meta
            if key == "sans":
                observations = items
            else:
                events.extend(items)
            succeeded += 1
            print(f"{key}: verified {len(items)} items")
        except Exception as exc:
            print(f"{key}: source unavailable ({type(exc).__name__}: {str(exc)[:120]})")
            old, rows = source_fallback(key)
            if old:
                out_sources[key] = {**old, "status": "stale", "lastAttemptAt": NOW}
                if key == "sans":
                    observations = PREVIOUS.get("observations", [])[:5]
                else:
                    events.extend(rows[:12])
            else:
                out_sources[key] = {"status": "unavailable", "lastAttemptAt": NOW}

    if not events or not any(out_sources.get(k, {}).get("status") == "ok" for k in ("cisa", "github")):
        if OUT.exists():
            print("No fresh advisory sources: preserve last known snapshot without changing timestamps.")
            return
        raise RuntimeError("No validated advisory feed available to publish")

    events.sort(key=lambda e: e.get("publishedAt", ""), reverse=True)
    data = {
        "schemaVersion": 1,
        "generatedAt": NOW,
        "updateMode": "Scheduled GitHub Pages rebuild (approximately hourly; may be delayed)",
        "disclaimer": "Public advisories are not live attack geolocation. DShield observations are reports from sensors, not confirmed breaches.",
        "sources": out_sources,
        "events": events,
        "observations": observations,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    print("SNAPSHOT", NOW, "events", len(events), "countries", len(observations), "live sources", succeeded)


if __name__ == "__main__":
    main()
