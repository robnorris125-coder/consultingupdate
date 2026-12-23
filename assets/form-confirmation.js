/* The Google form owns confirmation. A later iframe navigation may render its
   response at the top; bring the actual response into view, without inferring success. */
(()=>{
  const loaded=new WeakSet();
  function showFrame(frame){if(!frame)return;requestAnimationFrame(()=>{frame.scrollIntoView({block:'start',behavior:'instant'});});}
  document.addEventListener('load',e=>{
    const frame=e.target;
    if(!(frame instanceof HTMLIFrameElement)||frame.id!=='submission-frame')return;
    if(loaded.has(frame)){showFrame(frame);}
    loaded.add(frame);
  },true);
  document.addEventListener('click',e=>{
    if(!e.target.closest?.('[data-check-confirmation]'))return;
    showFrame(document.getElementById('submission-frame'));
  });
})();
