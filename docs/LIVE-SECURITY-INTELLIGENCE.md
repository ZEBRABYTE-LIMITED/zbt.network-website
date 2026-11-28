# ZBT Network — public threat intelligence

This page is a presentation site, not a security operations center.
Its public indicators are informational and not evidence of attacks against ZebraByte, its clients, or countries depicted.

## Sources and classification

- **CISA Known Exploited Vulnerabilities (KEV)** — an entry has evidence of exploitation *somewhere*, but does not identify the victim, place, or time of an attack. Entries display the date added. Attribution: CISA.
- **GitHub Security Advisories** — public software advisories, including CVE/GHSA, publication timestamp and severity. They do NOT prove active exploitation. Attribution: GitHub Advisory Database.
- **SANS Internet Storm Center / DShield** — public summaries of observed source-IP activity. They may include false positives, scanners and cloud providers. We aggregate a small sample by ASN registration country. Each dot is plotted at a representative country-label coordinate (Natural Earth public-domain data), NOT IP/attacker/victim/target location. Attribution: SANS Technology Institute / Internet Storm Center (https://isc.sans.edu/data/). Do not resell the source data.

The pre-existing ASCII globe's disclosure wave is illustrative; only the orange country-of-ASN dots and rotating card data originate from verified feeds.

## Refresh and status

- GitHub Pages is static hosting, not a streaming attack sensor.
- The deploy-astro GitHub Actions workflow runs on pushes, manual dispatches and minute 23 of each UTC hour; scheduled jobs may be delayed.
- The Python updater at scripts/update_threat_feed.py retrieves public feeds, writes public/data/live-intel.json, and the build publishes that snapshot.
- The browser checks the same-origin snapshot every five minutes and rotates verified event cards every ten seconds.
- Every snapshot includes its generation time plus per-source status and upstream publication dates.
- Show stale state when snapshot is older than three hours or fetching fails.
- If a source fails, keep the last verified records and mark them stale. If no new verified advisory is available, keep the last snapshot rather than publish fabricated records.
- The GitHub advisory request uses GitHub Actions' built-in temporary token to avoid anonymous API rate limits; it is never sent to the browser or to other feed providers.
- No API keys, visitor tracking, raw attacking IPs or honeypot credentials appear in the client.
- The site remains noindex; noindex does not mean the site is access restricted.

## QA and transparency

1. Run Python updater; check which public sources succeeded.
2. Node syntax check both scripts and build Astro.
3. Check client card links, timestamps and next/previous controls.
4. Check original Canvas rotation and mobile widths at 320, 390, 768 and 1440 px.
5. Check the deployed data JSON, scheduled workflow runs and automatic refresh.

Do not market this as a real-time map of confirmed cyberattacks or client incidents.
