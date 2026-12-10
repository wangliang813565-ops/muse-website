(()=>{
 const section=document.createElement('details');
 section.className='redraft';
 section.innerHTML='<summary>按尺寸另出裸偶纸样</summary><form><div class="fit-fields"><label>本体高度 mm<input id="paperH" required type="number" step=".1" min="60" max="1000"></label><label>单边缝份 mm<input id="paperSA" required type="number" min="0" max="25" step=".1"></label></div><p>保留该款修形和配缝。修改身高后，成衣、面件和扣具需另行试配。</p><button type="submit">生成 1:1 纸样包 ↓</button><div role="status"></div></form>';
 document.querySelector('aside').appendChild(section);
 const form=section.querySelector('form'),status=section.querySelector('[role=status]'),btn=form.querySelector('button');
 const inputH=form.querySelector('#paperH'),inputS=form.querySelector('#paperSA');
 window.syncSew=c=>{
  const p=RF_SOURCE[c].params;inputH.value=p.height;inputS.value=p.sa;
  status.textContent='';section.open=false;
 };
 syncSew(active);
 async function generate(c,height,sa){
  const d=structuredClone(RF_SOURCE[c]);
  d.params.height=height;d.params.sa=sa;
  const result=await fetch(c+'.png');if(!result.ok)throw Error('设计原图加载失败');const sourceBlob=await result.blob();const front=await new Promise((resolve,reject)=>{const ref=new FileReader();ref.onload=()=>resolve(ref.result);ref.onerror=reject;ref.readAsDataURL(sourceBlob)});d.model.images={front};
  const job=PatternEngine.generate(d.model,d.params);
  if(Math.abs(job.heightMm-height)>.02||job.pieces.length!==PROJECTS[c].count||job.seams.length!==PROJECTS[c].pairs)throw Error('尺寸或分片数不一致');
  const pdf=await PatternFiles.pdf(job);
  const info=PatternFiles.report(job);
  const csv='\uFEFF'+['seam,piece_A,piece_B,length_A_mm,length_B_mm,difference_mm',...job.seams.map(s=>[s.id,s.a,s.b,s.aMm,s.bMm,s.gapMm].join(','))].join('\r\n');
  const links='\uFEFF'+['装配号,子件,母件,子件净长 mm,母件净长 mm,长差 mm,空间间距 mm',...job.assembly.map(v=>[v.id,v.child,v.parent,v.childStitchMm,v.parentStitchMm,v.fitDifferenceMm,v.gapMm].join(','))].join('\r\n');
  const blob=PatternFiles.zipFiles({'pattern-A4.pdf':pdf,'pattern.svg':PatternFiles.svg(job),'design.plush.json':JSON.stringify(d),'seams.csv':csv,'mounts.csv':links,'manufacturing.json':JSON.stringify(info,(_,v)=>typeof v==='number'?PatternEngine.f3(v):v,2)});
  return {blob,job};
 }
 form.onsubmit=async e=>{
  e.preventDefault();
  const id=active,h=Number(inputH.value),sa=Number(inputS.value);
  btn.disabled=true;status.textContent='正在重算净线和缝份…';
  await new Promise(resolve=>setTimeout(resolve,60));
  try{
   const {blob,job}=await generate(id,h,sa);
   const u=URL.createObjectURL(new Blob([blob],{type:'application/zip'}));
   const a=document.createElement('a');a.download='RF-'+id+'-'+h+'mm-SA'+sa+'-Body.zip';a.href=u;
   document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
   if(id===active)status.textContent='已生成 '+job.pieces.length+' 片、'+job.seams.length+' 对配缝。先实量首页 50 mm 校准框。';
  }catch(err){if(id===active)status.textContent='未导出。'+err.message}
  finally{btn.disabled=false}
 };
})();
