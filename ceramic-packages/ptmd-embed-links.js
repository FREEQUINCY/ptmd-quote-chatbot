/* Embed-only routing. Preserve source booking URLs, labels, prices and URLs outside
 * the embedded Atoms UI. The owner requested every quote CTA use Get a Free Quote.
 * Internal Atoms routes resolve to the already-existing Wix page mappings. */
(()=>{
  const site='https://www.primetimemobiledetail.com';
  const quote=site+'/get-a-quote';
  const relative=Object.freeze({
    '/':'/', '/services':'/all-our-services', '/why-us':'/about-us',
    '/membership':'/membership', '/service-areas':'/service-areas', '/faq':'/faq', '/contact':'/contact-us',
    '/services/ceramic':'/ceramic-coating-nc', '/services/film':'/paintprotectionfilm',
    '/services/tint':'/primetimewindowtint', '/services/mold':'/vehiclemoldremoval',
    '/services/oil':'/oil-change', '/services/boat':'/Services/boat-detailing',
    '/services/rv':'/Services/rv-detailing', '/services/truck':'/Services/truck-wash-detailing',
    '/services/fleet':'/Services/fleet-detailing', '/services/collection':'/Services/private-collection-detailing',
    '/services/aircraft':'/Services/aircraft-detailing',
    '/services/new-car-prep':'/get-a-quote', '/services/tesla':'/get-a-quote'
  });
  const isQuote=(label)=>/^(?:get\s+(?:a\s+)?(?:free\s+|specialty\s+)?quote|request\s+(?:(?:a|fleet|tint)\s+)?quote|request\s+assessment|text\s+for\s+(?:a\s+)?quote)\b/i.test(label.trim());
  function resolve(raw,label=''){
    if(typeof raw!=='string'||!raw)return raw;
    if(isQuote(label))return quote;
    if(raw.startsWith('#')){
      if(raw==='#packages')return site+'/#packages';
      if(raw==='#process')return site+'/#howitworks';
      if(raw==='#faq')return site+'/faq';
      return raw;
    }
    if(raw.startsWith('/')&&!raw.startsWith('//')){
      const u=new URL(raw,site);
      if(!Object.hasOwn(relative,u.pathname))return site+u.pathname+u.search+u.hash;
      if(u.pathname==='/'&&u.hash==='#process')return site+'/#howitworks';
      if(u.pathname==='/'&&u.hash==='#faq')return site+'/faq';
      return site+relative[u.pathname]+u.search+u.hash;
    }
    try{const u=new URL(raw);if(u.origin===site&&u.pathname==='/specialties-quote')return quote;}catch(_){}
    return raw;
  }
  // Wix HTML components are sandboxed without top navigation. A direct, user-
  // activated new tab always works there; the trusted native bridge takes over
  // in the actual Site to retain the same-tab booking journey.
  const framed=parent!==window;
  let parentOrigin=null;
  try { parentOrigin=framed?new URL(document.referrer||location.ancestorOrigins?.[0]).origin:null; } catch (_) {}
  const wixHost=parentOrigin && (parentOrigin===site || /^https:\/\/[a-z0-9-]+\.editor\.wix\.com$/i.test(parentOrigin));
  const types={hello:'ptmd.embed.links.hello.v1',challenge:'ptmd.embed.links.challenge.v1',go:'ptmd.embed.links.go.v1'};
  let challenge=null,request=0;
  const hello=()=>{if(wixHost)parent.postMessage({type:types.hello},parentOrigin);};
  if(wixHost){window.addEventListener('message',e=>{const d=e.data;if(e.source!==parent||e.origin!==parentOrigin||d?.type!==types.challenge||! /^[0-9a-f]{32}$/.test(d.nonce)||!['Preview','Site'].includes(d.mode)||!Array.isArray(d.paths))return;challenge=d;request=0;});window.addEventListener('load',hello,{once:true});}
  function bridgeable(href){try{const u=new URL(href);return u.protocol==='https:'&&(u.origin===site&&challenge?.paths.includes(u.pathname)&&(!u.search||(u.pathname==='/book-online'&&[...u.searchParams.keys()].length===1&&['boat','rv','semi-truck'].includes(u.searchParams.get('vehicle'))))&&(!u.hash||(u.pathname==='/'&&['#packages','#howitworks'].includes(u.hash)))||u.origin==='https://app.urable.com'&&/^\/virtual-shop\/xITi5fJimggACyIaTWXf(?:\/[A-Za-z0-9]+)?\/?$/.test(u.pathname)&&!u.hash&&[...u.searchParams.keys()].every(k=>['productServiceId','sku'].includes(k))&&[...u.searchParams.values()].every(v=>/^[A-Za-z0-9]+$/.test(v)));}catch(_){return false;}}
  function normalize(a){const raw=a.getAttribute('href'), label=a.getAttribute('aria-label')||a.textContent||'';const mapped=resolve(raw,label);if(mapped&&mapped!==raw)a.setAttribute('href',mapped);if(/^https?:\/\//i.test(mapped||''))a.target=framed&&parentOrigin!==location.origin?'_blank':'_top';return mapped;}
  function watch(root){const scan=()=>root.querySelectorAll('a[href]').forEach(normalize);const observer=new MutationObserver(scan);observer.observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['href','aria-label']});scan();hello();root.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||e.defaultPrevented)return;const href=normalize(a);if(wixHost&&!challenge)hello();if(!bridgeable(href)||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!wixHost)return;if(challenge){parent.postMessage({type:types.go,nonce:challenge.nonce,request:++request,url:href},parentOrigin);if(challenge.mode==='Site'){e.preventDefault();e.stopPropagation();}}else hello();},true);return observer;}
  globalThis.PTMD_EMBED_LINKS={site,quote,resolve,normalize,watch};
})();
