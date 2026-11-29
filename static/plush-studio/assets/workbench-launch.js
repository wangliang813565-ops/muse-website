globalThis.PatternStudioScripts=["../assets/runtime.js?v=7f938e3366d8","../assets/designs.js?v=07b367fe9dbb","../assets/studio.js?v=d5991b2a5f97"];
(() => {
  'use strict';
  let pending=null, intent=0;
  const status=document.getElementById('status');
  function loadStudio(){
    if(window.PatternStudio)return Promise.resolve(window.PatternStudio);
    if(pending)return pending;
    status.textContent='正在载入 3D 打版工作台…';
    const tags=[];
    pending=Promise.all(window.PatternStudioScripts.map(url=>new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.async=false;s.src=url;s.onload=resolve;s.onerror=()=>reject(new Error('工作台资源载入失败，点击可重试。'));tags.push(s);document.head.append(s);
    }))).then(()=>{if(!window.PatternStudio)throw Error('工作台未载入，点击可重试。');return window.PatternStudio;}).catch(error=>{
      pending=null;tags.forEach(tag=>tag.remove());status.textContent=error.message;throw error;
    });
    return pending;
  }
  window.PatternStudioReady=loadStudio;
  document.addEventListener('click',async e=>{
    if(window.PatternStudio||e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const control=e.target.closest('#loadBtn,a[data-studio-action],a[data-view-product],#studio button');if(!control)return;
    e.preventDefault();const current=++intent;
    try{await loadStudio();if(current===intent)control.click();}catch{/* The status carries the retry message. */}
  });
  document.addEventListener('dragover',e=>{if(!window.PatternStudio&&e.dataTransfer.types.includes('Files'))e.preventDefault();});
  document.addEventListener('drop',async e=>{
    if(window.PatternStudio||!e.dataTransfer.files.length)return;
    e.preventDefault();const files=Array.from(e.dataTransfer.files);try{const studio=await loadStudio();await studio.loadFiles(files);}catch{/* See the status. */}
  });
  const observer=new IntersectionObserver(entries=>{if(entries.some(v=>v.isIntersecting)){observer.disconnect();loadStudio().catch(()=>{});}},{threshold:.04});
  observer.observe(document.getElementById('studio'));
  if(location.hash==='#studio')loadStudio().catch(()=>{});
})();
