/* ZebraByte source-verified intelligence; no tracking or client-side tokens.
 * Data is rebuilt on GitHub Pages hourly, not a per-second attack stream. */
(() => {
  'use strict';
  const notice=document.getElementById('zbt-disclosure-notice');
  const source=document.getElementById('zbt-intel-source');
  const title=document.getElementById('zbt-intel-link');
  const detail=document.getElementById('zbt-intel-detail');
  const updated=document.getElementById('zbt-intel-updated');
  const counter=document.getElementById('zbt-intel-count');
  const prev=document.getElementById('zbt-intel-prev');
  const next=document.getElementById('zbt-intel-next');
  const indicator=notice?.querySelector('.intro-intel-status-dot');
  if (![notice,source,title,detail,updated,counter,prev,next,indicator].every(Boolean)) return;

  const hosts=new Set(['github.com','www.cisa.gov','cisa.gov','isc.sans.edu']);
  const pollMs=5*60*1000;
  let items=[],index=0,generatedAt='',lastFetch=0,loading=false,hovered=false,offline=false;

  function safeURL(text) {
    try { const url=new URL(text);
      return url.protocol==='https:' && hosts.has(url.hostname) ? url.href : null;
    } catch { return null; }
  }
  function valid(e) {
    return e && typeof e.title==='string' && e.title.trim().length>=4
      && typeof e.id==='string' && typeof e.source==='string'
      && ['exploited','advisory','sensor'].includes(e.type) && !!safeURL(e.url);
  }
  function dateText(text,dayOnly=false) {
    if(!text)return 'Date not available';
    const d=new Date(dayOnly ? text.slice(0,10)+'T00:00:00Z':text);
    if(Number.isNaN(d.getTime()))return 'Date not available';
    return d.toLocaleString('en-GB',{timeZone:'UTC',day:'2-digit',month:'short',
      ...(dayOnly?{}:{hour:'2-digit',minute:'2-digit'})})+(dayOnly?'':' UTC');
  }
  function stale() {
    const d=new Date(generatedAt);
    return !generatedAt || Number.isNaN(d.getTime()) ||
      (Date.now()-d.getTime()>3*60*60*1000) || offline;
  }
  function animateCard() {
    notice.classList.remove('is-active');
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void notice.offsetWidth;
      notice.classList.add('is-active');
    }
  }
  function render() {
    if(!items.length){
      source.textContent='Verified feeds unavailable';
      title.hidden=true;
      detail.textContent='No verified security events are available.';
      updated.textContent='This panel does not show simulated incidents.';
      counter.textContent='—';
      indicator.classList.add('is-stale');
      return;
    }
    const e=items[index];
    source.textContent=e.source;
    title.textContent=e.title;
    title.href=safeURL(e.url);
    title.hidden=false;
    detail.textContent=e.type==='sensor'
      ? 'Observed sensor reports · ASN registration country (approx.)'
      : (e.severity||'Advisory')+' · '+(e.identifier||e.id);
    const eventTime=e.datePrecision==='day'?dateText(e.publishedAt,true):
      e.datePrecision==='second'?dateText(e.publishedAt):'Public sensor snapshot';
    updated.textContent=eventTime+' · Feed '+dateText(generatedAt)+
      (stale() || item.sourceStatus !== 'ok' ? ' · Source or snapshot may be stale' : ' · Updated hourly');
    counter.textContent=String(index+1)+' / '+String(items.length);
    indicator.classList.toggle('is-stale',stale() || item.sourceStatus !== 'ok');
    animateCard();
  }
  function select(feed){
    const list=(feed.events||[]).filter(valid).map(e=>({...e,sourceStatus:feed.sources?.[e.sourceKey]?.status||'unavailable'}));
    const exploited=list.filter(e=>e.type==='exploited');
    const advisories=list.filter(e=>e.type==='advisory');
    const observed=(feed.sources?.sans?.status==='ok' ? feed.observations||[] : [])
      .filter(p=>p && typeof p.countryCode==='string' &&
        Number.isFinite(p.latitude)&&Number.isFinite(p.longitude)&&
        Number.isFinite(p.reportedSources)&&p.reportedSources>0).slice(0,5);
    const sensor=observed.map((p,i)=>({
      id:'sensor-'+p.countryCode+'-'+i,type:'sensor',
      source:'SANS ISC / DShield',
      title:String(p.reportedSources)+' reported source network'+
        (p.reportedSources!==1?'s':'')+' · '+p.country,
      identifier:'Public sensor summary',severity:'Observed reports',
      datePrecision:'snapshot',publishedAt:'',url:'https://isc.sans.edu/data/',sourceStatus:'ok',
    })).filter(valid);
    const ordered=[];
    for(let i=0;i<6;i++){
      if(exploited[i])ordered.push(exploited[i]);
      if(advisories[i])ordered.push(advisories[i]);
      if(sensor[i])ordered.push(sensor[i]);
    }
    return {ordered,observed};
  }
  async function refresh(){
    if(loading)return;
    loading=true;lastFetch=Date.now();
    try{
      const u='/data/live-intel.json?t='+Math.floor(lastFetch/pollMs);
      const response=await fetch(u,{cache:'no-store',credentials:'omit'});
      if(!response.ok)throw new Error('HTTP '+response.status);
      const feed=await response.json();
      if(feed.schemaVersion!==1||!Array.isArray(feed.events)||!feed.sources ||
        typeof feed.generatedAt!=='string')throw new Error('Unexpected feed schema');
      const {ordered,observed}=select(feed);
      if(!ordered.length)throw new Error('No verified items');
      const existing=items[index]?.id;
      items=ordered;generatedAt=feed.generatedAt;offline=false;
      const retained=items.findIndex(e=>e.id===existing);
      index=retained>=0?retained:0;
      window.zbtSetObservedNetworkCountries?.(
        feed.sources?.sans?.status==='ok'?observed:[]
      );
      render();
    }catch(error){
      console.warn('ZebraByte public-source feed unavailable:',error.message);
      offline=true;
      if(!items.length)render();
      else indicator.classList.add('is-stale');
    }finally{loading=false;}
  }
  function move(n){
    if(!items.length)return;
    index=(index+n+items.length)%items.length;
    render();
  }
  prev.addEventListener('click',()=>move(-1));
  next.addEventListener('click',()=>move(1));
  notice.addEventListener('mouseenter',()=>{hovered=true;});
  notice.addEventListener('mouseleave',()=>{hovered=false;});
  notice.addEventListener('focusin',()=>{hovered=true;});
  notice.addEventListener('focusout',e=>{if(!notice.contains(e.relatedTarget))hovered=false;});
  const cycling=setInterval(()=>{if(!document.hidden&&!hovered)move(1);},10000);
  const polling=setInterval(()=>{if(!document.hidden)void refresh();},pollMs);
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && Date.now()-lastFetch>pollMs)void refresh();
  });
  window.addEventListener('pagehide',()=>{clearInterval(cycling);clearInterval(polling);},{once:true});
  void refresh();
})();
