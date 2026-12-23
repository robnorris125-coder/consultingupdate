/* Exact same-tab return. Browser-only navigation metadata; no network or tracking. */
(()=> {
  const paths=new Set(['/','/audience/coach/','/audience/club/','/audience/company/','/toolkit/','/toolkit/revenue-gap/','/blueprint/','/consultancy/focused-review/','/consultancy/premium-audit/','/contact/','/privacy/','/insights/']);
  const normal=p=>p==='/'?'/':p.replace(/\/index\.html$/,'/').replace(/\/?$/,'/');
  const safe=value=>{try{const u=new URL(value,location.href);return u.origin===location.origin&&paths.has(normal(u.pathname))?u:null}catch{return null}};
  const current=()=>location.pathname+location.search+location.hash;
  const key=u=>normal(u.pathname)+u.search;
  const state=()=>history.state&&typeof history.state==='object'?history.state:{};
  const set=s=>{try{history.replaceState(s,'',current())}catch{}};
  const keyName='rn-hub-return-v1';
  let incoming=state().rnFrom||null;
  let pending=null,pointer=null,restoreGeneration=0;
  const read=()=>{try{return JSON.parse(sessionStorage.getItem(keyName)||'null')}catch{return null}};
  const write=v=>{try{sessionStorage.setItem(keyName,JSON.stringify(v))}catch{}};
  const remove=()=>{try{sessionStorage.removeItem(keyName)}catch{}};
  const ref=safe(document.referrer);
  const record=read();
  if(record&&Date.now()-record.time<15000&&record.dest===key(new URL(location.href))&&safe(record.from)&&ref&&normal(ref.pathname)===normal(safe(record.from).pathname)){
    incoming=record;set({...state(),rnFrom:record});remove();
  }
  function focusToken(a){return {id:a.id||null,href:a.getAttribute('href'),text:(a.textContent||'').trim().slice(0,160)}}
  function capture(a,dest,hashOnly=false){
    const from=current(),save={url:from,scroll:Math.max(0,pointer?.a===a&&Date.now()-pointer.time<1000?pointer.y:window.scrollY),focus:focusToken(a),local:window.rnCaptureState?.()};
    set({...state(),rnSaved:save});
    const obj={from,dest:key(dest),hash:dest.hash,time:Date.now(),hashOnly};
    if(hashOnly){pending=obj}else{write(obj)}
  }
  const labels={'/':'Home','/audience/coach/':'Coach’s path','/audience/club/':'Club and business path','/audience/company/':'Company path','/toolkit/':'Toolkit','/toolkit/revenue-gap/':'Revenue Gap Check','/blueprint/':'Blueprint','/consultancy/focused-review/':'Focused Business Review','/consultancy/premium-audit/':'Business Growth Audit','/contact/':'Contact','/privacy/':'Privacy','/insights/':'Insights'};
  function returnRecord(){
    const r=state().rnFrom||incoming;
    return r&&safe(r.from)&&r.dest===key(new URL(location.href))?r:null;
  }
  function labelFor(r){const u=safe(r.from);if(normal(u.pathname)==='/'){return ({'#tools':'Find Your Path','#insights':'Insights','#about':'About Rob','#blueprint':'Blueprint','#consultancy':'Work with Rob','#contact':'Contact'})[u.hash]||'Previous page'}return labels[normal(u.pathname)]||'Previous page'}
  const pageBack=document.querySelector('#page-back,#revenue-go-back');
  function syncBack(){const r=returnRecord();if(!r||!pageBack)return;pageBack.href=r.from;pageBack.textContent=labelFor(r);pageBack.setAttribute('aria-label','Back to '+labelFor(r))}
  syncBack();
  window.rnBack=()=>{const r=returnRecord();if(!r)return false;const u=safe(r.from);if(!u)return false;if(history.length>1){history.back()}else location.href=u.href;return true};
  document.addEventListener('pointerdown',e=>{const a=e.target.closest?.('a[href]');pointer=a?{a,y:window.scrollY,time:Date.now()}:null;restoreGeneration++;},true);
  for(const evt of ['wheel','touchstart','keydown'])addEventListener(evt,()=>{restoreGeneration++;},{passive:true,capture:true});
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a[href]');
    if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
    if(a===pageBack&&returnRecord()){e.preventDefault();e.stopImmediatePropagation();window.rnBack();return}
    if(a.id==='route-return')return; // toolkit keeps its internal route trail
    const dest=safe(a.href);if(!dest||dest.href===location.href)return;
    const same=normal(dest.pathname)===normal(location.pathname)&&dest.search===location.search;
    if(same&&normal(location.pathname)==='/toolkit/')return; // toolkit SPA owns its internal anchors
    if(same&&!dest.hash)return;
    capture(a,dest,same);
  },true);
  addEventListener('hashchange',()=>{
    if(pending&&pending.hash===location.hash&&pending.dest===key(new URL(location.href))){incoming=pending;set({...state(),rnFrom:pending});pending=null;syncBack();}
    else{incoming=state().rnFrom||null;syncBack();restore(false);}
  });
  function restore(persisted){
    const saved=state().rnSaved;if(!saved||saved.url!==current()||!Number.isFinite(saved.scroll))return;
    if(!persisted&&saved.local)window.rnRestoreState?.(saved.local);
    const generation=++restoreGeneration;
    const run=()=>{
      if(generation!==restoreGeneration)return;
      let el=saved.focus?.id?document.getElementById(saved.focus.id):null;
      if(!el&&saved.focus?.href)el=[...document.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===saved.focus.href&&(a.textContent||'').trim().slice(0,160)===saved.focus.text);
      if(el)try{el.focus({preventScroll:true})}catch{}
      window.scrollTo({top:saved.scroll,behavior:'instant'});
    };
    document.documentElement.style.overflowAnchor='none';run();requestAnimationFrame(()=>requestAnimationFrame(run));setTimeout(run,100);setTimeout(run,300);setTimeout(()=>{document.documentElement.style.overflowAnchor='';},400);
  }
  try{history.scrollRestoration='manual';document.documentElement.style.scrollBehavior='auto'}catch{}
  addEventListener('pageshow',e=>{incoming=state().rnFrom||incoming;syncBack();restore(e.persisted)});
  addEventListener('popstate',()=>{incoming=state().rnFrom||null;syncBack();restore(true)});
})();
