'use strict';
const $=q=>document.querySelector(q),T=THREE,canvas=$('canvas'),stage=$('#stage'),bar=$('#split'),sel=$('#piece'),img=$('#art');
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.001,80);
const hemi=new T.HemisphereLight(0xfffcfa,0xffe7d9,1.84),sun=new T.DirectionalLight(0xfffaf5,1.29),rim=new T.DirectionalLight(0xfff3e3,1.02);
sun.position.set(-4,6,6);rim.position.set(4,2,-4);scene.add(hemi,sun,rim);
let renderer,current=[],textures=[],active='',ticket=0,az=0,el=0,zoom=1,ratio=1,focus='',origin=new T.Vector3(),radius=.2,mode='assembled',needs=true;
try{renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true});renderer.outputColorSpace=T.SRGBColorSpace;renderer.setPixelRatio(Math.min(2,devicePixelRatio||1))}catch(e){console.warn('WebGL unavailable')}
const product=new T.Group();scene.add(product);
if(renderer){
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 sun.position.set(-.22,.39,.57);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
 Object.assign(sun.shadow.camera,{left:-.145,right:.145,top:.145,bottom:-.145,near:.1,far:1.45});sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.bias=-.00028;sun.shadow.normalBias=.00039;sun.shadow.radius=3;
}
let layer='all';
let isClay=false;
const plaster=new T.MeshStandardMaterial({color:0xece6dc,roughness:.9,side:T.DoubleSide});
function clay(on){
 isClay=on;$('#clay').setAttribute('aria-pressed',String(on));$('#clay').classList.toggle('act',on);
 $('#clay').textContent=on?'彩色':'白模';
 for(const p of current)p.obj.traverse(o=>{
  if(!o.isMesh)return;
  if(o.material.isMeshBasicMaterial){o.visible=!on;return}
  if(!o.userData.finish)o.userData.finish=o.material;
  o.material=on?plaster:o.userData.finish;
 });
 invalidate()
}
$('#clay').onclick=()=>clay(!isClay);
function paper(id,page=0){
 const wrap=$('#net'),group=NETS[active]?.[id];
 wrap.hidden=!group;wrap.replaceChildren();if(!group)return;
 const p=group[page],points=p.cut.flat(),xs=points.map(v=>v[0]),ys=points.map(v=>-v[1]);
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,pad=Math.max(w,h)*.06;
 const path=(arr,cls,closed=false)=>arr.length<2?'':'<path class="'+cls+'" d="M'+arr.map(([a,b])=>a+','+-b).join('L')+(closed?'Z':'')+'"/>';
 const tab=group.map((v,i)=>'<button type="button" data-sheet="'+i+'" class="'+(i===page?'act':'')+'">'+v.id+' '+v.name+'</button>').join('');
 const svg='<svg role="img" aria-label="裁边和净线" viewBox="'+[x-pad,y-pad,w+2*pad,h+2*pad].join(' ')+'">'+
  p.cut.map(q=>path(q,'cut',true)).join('')+p.sew.map(q=>path(q,'sew',true)).join('')+
  p.guides.map(q=>path(q,'guide')).join('')+(p.opening?p.opening.map(([a,b])=>'<circle cx="'+a+'" cy="'+-b+'" r="'+pad*.19+'" fill="#cf521f"/>').join(''):'')+'</svg>';
 const links=p.joins.map(([k,other,len])=>'<button type="button" data-join="'+other+'" title="查看配片 '+other+'">'+k+' → '+other+'　'+len+' mm</button>').join('');
 const href=$('#'+p.group).getAttribute('href')+'#page='+p.page;
 wrap.innerHTML='<div class="sheetTitle">'+tab+'</div>'+svg+'<div class="legend">实线裁边　虚线净线　橙色定位</div><div class="nums">裁 '+p.qty+' 片　·　单边缝份 '+p.sa+' mm<a target="_blank" rel="noopener" href="'+href+'">打印第 '+p.page+' 页 ↗</a></div><div class="mates">'+links+'</div>';
 for(const a of wrap.querySelectorAll('[data-sheet]'))a.onclick=()=>paper(id,+a.dataset.sheet);
 for(const a of wrap.querySelectorAll('[data-join]'))a.onclick=()=>choose(a.dataset.join)
}
function scope(x){return layer==='all'||layer===x.set}
function listParts(){
 sel.replaceChildren(new Option('全部部件',''));
 current.filter(scope).forEach(p=>sel.add(new Option(p.title,p.id)));
 for(const b of document.querySelectorAll('[data-set]')){b.classList.toggle('act',b.dataset.set===layer);b.setAttribute('aria-pressed',b.dataset.set===layer);b.hidden=b.dataset.set==='trim'&&active==='B'}
}
function dress(key){layer=key;bar.value=0;az=el=0;listParts();choose('')}
for(const b of document.querySelectorAll('[data-set]'))b.onclick=()=>dress(b.dataset.set);
function draw(){
 if(!renderer||!needs||mode==='ref')return;
 const match=mode==='compare',d=PROJECTS[active],r=match?d.canvasHeight*.0005*Math.max(1,d.aspect/ratio):radius/zoom;cam.left=-r*ratio;cam.right=r*ratio;cam.top=r;cam.bottom=-r;
 cam.position.set(4*Math.sin(az)*Math.cos(el),4*Math.sin(el),4*Math.cos(az)*Math.cos(el)).add(origin);
 if(match){cam.position.set(0,0,4);cam.lookAt(0,0,0)}else cam.lookAt(origin);
 const a=match?0:az;sun.position.set(.54*Math.sin(a-.61),.54,.54*Math.cos(a-.61));rim.position.set(.59*Math.sin(a+2.11),.29,.59*Math.cos(a+2.11));
 cam.updateProjectionMatrix();renderer.render(scene,cam);needs=false
}
function invalidate(){needs=true;requestAnimationFrame(draw)}
function boxOf(records){const b=new T.Box3();records.forEach(c=>b.union(c.box.clone().translate(c.obj.position)));return b}
function fit(){
 if(!current.length)return;
 const visible=current.filter(x=>x.obj.visible);if(!visible.length)return;
 const b=boxOf(visible),s=b.getSize(new T.Vector3());b.getCenter(origin);
 radius=.55*Math.max(s.y,s.x/ratio,s.z/ratio,.006);invalidate()
}
function size(){
 const w=stage.clientWidth,h=stage.clientHeight;ratio=w/h;
 if(renderer)renderer.setSize(w,h,false);if(current.length)layout();invalidate()
}
new ResizeObserver(size).observe(stage);
function buttons(){
 for(const k of ['ref','assembled','explode','compare'])$('#'+k).classList.toggle('act',mode===k);
 img.hidden=mode!=='ref'&&mode!=='compare';canvas.hidden=mode==='ref';
 stage.classList.toggle('matching',mode==='compare');$('#range').hidden=mode==='compare';$('#swipe').hidden=mode!=='compare';
 stage.classList.toggle('ground',mode==='assembled'&&!focus&&['all','body'].includes(layer)&&Math.abs(el)<.02);
 $('output').value=bar.value+'%';$('#range').style.visibility=mode==='ref'?'hidden':'visible';
 for(const e of document.querySelectorAll('[data-angle]'))e.classList.toggle('act',Math.abs(az-Number(e.dataset.angle)*Math.PI/180)<.01&&Math.abs(el)<.01&&mode!=='ref')
}
function layout(){
 if(!current.length)return;
 const members=current.filter(scope);current.filter(x=>!scope(x)).forEach(x=>{x.obj.visible=false;x.obj.position.set(0,0,0)});
 const t=+bar.value/100,cols=Math.min(members.length,Math.max(2,Math.ceil(Math.sqrt(members.length*ratio)))),rows=Math.ceil(members.length/cols);
 const widths=Array(cols).fill(0),heights=Array(rows).fill(0),gap=PROJECTS[active].h*.000085;
 members.forEach((c,i)=>{const x=i%cols,y=Math.floor(i/cols);widths[x]=Math.max(widths[x],c.dim.x,c.dim.z*.46);heights[y]=Math.max(heights[y],c.dim.y)});
 const center=(a,i)=>a.slice(0,i).reduce((p,q)=>p+q+gap,0)+a[i]/2;
 members.forEach((c,i)=>{
  const x=i%cols,y=Math.floor(i/cols);
  const target=new T.Vector3(center(widths,x),-center(heights,y),-((i%3)-1)*gap*.38);
  const exploded=target.sub(c.center);const a=t*t*(3-2*t);
  c.obj.visible=(!focus||focus===c.id)&&!(mode==='compare'&&active==='C'&&c.set==='trim');
  c.obj.position.copy(exploded).multiplyScalar(focus?0:a);
 });buttons();fit()
}
function choose(id){
 focus=id;sel.value=id;zoom=1;mode=+bar.value?'explode':'assembled';
 const part=current.find(x=>x.id===id);$('#note').textContent=part?part.title+' · '+part.mat+'。拖动查看正反面，选择「全部部件」返回。':PROJECTS[active].note;
 if(!part&&layer!=='all')$('#note').textContent=layer==='outfit'?{A:'先合裤腿和裤腰，再装背带。两腿穿入，留出牛尾，最后合上肩带。',B:'白袍从后中打开，先穿袖再合襟，头巾与双道头箍最后戴上。',C:'短袖衫从背后全开，先穿两只前蹄，再合拢后襟。挂扣留在头顶。'}[active]:layer==='body'?'本体单独裁制、车缝和填充。'+(active==='B'?'V01 作为下脸面件随本体保留。':'衣物与随身配件另行装配。'):PROJECTS[active].note;
 paper(id);layout();buttons();invalidate()
}
function clear(){
 clay(false);paper('');
 for(const group of current)group.obj.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
 textures.forEach(t=>{t.image?.close?.();t.dispose()});textures=[];product.clear();current=[]
}
async function decode(buf,token){
 const dv=new DataView(buf),len=dv.getUint32(12,true),doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len))),base=28+len;
 function array(i){const a=doc.accessors[i],v=doc.bufferViews[a.bufferView],N={VEC2:2,VEC3:3,VEC4:4,SCALAR:1}[a.type],A={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];return new T.BufferAttribute(new A(buf,base+(v.byteOffset||0)+(a.byteOffset||0),a.count*N),N)}
 const maps=await Promise.all(doc.textures.map(async r=>{
  const d=doc.images[r.extensions?.EXT_texture_webp?.source??r.source],v=doc.bufferViews[d.bufferView],blob=new Blob([new Uint8Array(buf,base+v.byteOffset,v.byteLength)],{type:d.mimeType});
  const bitmap=await createImageBitmap(blob,{colorSpaceConversion:'none'}),tex=new T.Texture(bitmap);tex.flipY=false;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true;return tex
 }));
 if(token!==ticket){maps.forEach(t=>{t.image.close();t.dispose()});return}
 textures=maps;
 const materials=doc.materials.map(m=>{
  const p=m.pbrMetallicRoughness,mat=new T.MeshStandardMaterial({roughness:p.roughnessFactor,metalness:p.metallicFactor||0,side:m.doubleSided?T.DoubleSide:T.FrontSide});
  mat.color.fromArray(p.baseColorFactor);
  if(p.baseColorTexture){mat.map=maps[p.baseColorTexture.index];mat.map.colorSpace=T.SRGBColorSpace}
  if(m.normalTexture){mat.normalMap=maps[m.normalTexture.index];mat.normalMap.channel=1;mat.normalScale.setScalar(m.normalTexture.scale*.7)}
  return mat
 });
 for(const n of doc.nodes.filter(n=>n.mesh!=null)){
  const obj=new T.Group(),id=n.extras.piece;obj.name=id;
  for(const p of doc.meshes[n.mesh].primitives){
   const geom=new T.BufferGeometry();
   for(const [key,val] of Object.entries({POSITION:'position',NORMAL:'normal',TANGENT:'tangent',TEXCOORD_0:'uv',TEXCOORD_1:'uv1',COLOR_0:'color'}))if(p.attributes[key]!=null)geom.setAttribute(val,array(p.attributes[key]));
   geom.setIndex(array(p.indices));const mat=materials[p.material].clone(),cloth=n.extras.set==='outfit'&&p.indices!=null;
   mat.vertexColors=!!geom.attributes.color;
   if(p.extras?.surface==='outer'&&mat.map&&['P01','P02','P03'].includes(id))finishPile(mat,active,id);
   const objPart=new T.Mesh(geom,cloth?textile(mat,id):mat);objPart.userData.rf=id;objPart.castShadow=true;objPart.receiveShadow=true;obj.add(objPart);
   if(p.extras?.pileMm){const fibres=fibreMesh(geom,mat,p.extras.pileMm,id,active);if(fibres)obj.add(fibres)}
  }
  const b=new T.Box3().setFromObject(obj,true);
  current.push({id,obj,set:n.extras.set,title:n.name,mat:n.extras.material||'面布',box:b,center:b.getCenter(new T.Vector3()),dim:b.getSize(new T.Vector3())});product.add(obj)
 }
}
async function openModel(c){
 const token=++ticket;active=c;layer='all';clear();bar.value=0;mode='assembled';focus='';az=el=0;zoom=1;
 if(window.syncSew)window.syncSew(c);$('#six').href='RF-'+c+'-SixViews.webp';$('#detailviews').href='RF-'+c+'-DetailsViews.webp';const d=PROJECTS[c];img.src=c+'.png';img.alt=d.name+' 设计原稿';$('#mark').textContent='RF / '+c;
 $('#meta').textContent=d.h+' MM  ·  '+d.type;$('#name').textContent=d.name;$('#about').textContent=d.about;$('#note').textContent=d.note;
 $('#counts').innerHTML=[[d.count,'本体裁片'],[d.pairs,'配缝组合'],[d.supp,'服装纸样']].map(a=>'<span><b>'+a[0]+'</b>'+a[1]+'</span>').join('');
 $('#one').href='RF-'+c+'.zip';$('#glb').href='RF-'+c+'-Assembly.glb';$('#pdf').href='RF-'+c+'-Body.pdf';$('#other').href='RF-'+c+'-Details.pdf';$('#special').hidden=c!=='B';$('#special').href='V01-FitShell-mm.stl';$('#special').download='';
 $('#other').href='RF-'+c+'-Outfit.pdf';$('#additions').href='RF-'+c+'-Details.pdf';$('#additions').textContent=c==='A'?'绳结规格 ↗':'辅件套位 ↗';$('#naked').href='RF-'+c+'-Body.glb';$('#dress').href='RF-'+c+'-Outfit.glb';
 for(const n of document.querySelectorAll('nav button')){n.classList.toggle('act',n.dataset.id===c);n.setAttribute('aria-pressed',n.dataset.id===c)}
 sel.replaceChildren(new Option('全部部件',''));$('#load').hidden=false;$('#load').textContent='正在读取三维裁片…';buttons();
 const u=new URL(location.href);u.searchParams.set('sku',c);history.replaceState(null,'',u);
 try{
  if(!renderer)throw new Error('WebGL');
  const res=await fetch($('#glb').href);if(!res.ok)throw new Error(String(res.status));const bytes=await res.arrayBuffer();if(token!==ticket)return;await decode(bytes,token);if(token!==ticket)return;
  listParts();$('#load').hidden=true;size();layout()
 }catch(e){if(token!==ticket)return;console.error(e);mode='ref';buttons();$('#load').hidden=true;$('#note').textContent='三维预览暂时无法载入，可下载 GLB 或切换款式重试。'}
}
sel.onchange=()=>choose(sel.value);
bar.oninput=()=>{if(+bar.value===100){az=el=0}choose('')};
$('#ref').onclick=()=>{mode='ref';buttons()};
$('#compare').onclick=()=>{if(!current.length)return;dress('all');mode='compare';$('#note').textContent='同尺度正视图。左右拖动下方分界线，核对原稿与三维模型的轮廓、表情和穿着位置。'+(active==='C'?'本体按 70 mm 对照，已改款的椭圆扣请在「穿好」中查看。':'');layout();buttons();invalidate()};
$('#match').oninput=()=>stage.style.setProperty('--boundary',$('#match').value+'%');
$('#assembled').onclick=()=>{bar.value=0;choose('')};
$('#explode').onclick=()=>{bar.value=100;az=el=0;choose('')};
$('#reset').onclick=()=>{clay(false);dress('all')};
for(const elmt of document.querySelectorAll('[data-angle]'))elmt.onclick=()=>{if(mode==='compare')dress('all');az=Number(elmt.dataset.angle)*Math.PI/180;el=0;if(mode==='ref')mode=+bar.value?'explode':'assembled';buttons();invalidate()};
let moved=0,fingers=new Map();
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);moved=fingers.size===1?0:99};
canvas.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return;
 const [x,y]=fingers.get(e.pointerId),dx=e.clientX-x,dy=e.clientY-y;
 moved+=Math.abs(dx)+Math.abs(dy);
 if(fingers.size===1){az-=dx*.009;el=Math.max(-1.42,Math.min(1.42,el+dy*.009))}
 else{const [p,q]=[...fingers.entries()].find(([k])=>k!==e.pointerId)[1];zoom=Math.min(6,Math.max(.45,zoom*Math.hypot(e.clientX-p,e.clientY-q)/Math.max(1,Math.hypot(x-p,y-q))))}
 fingers.set(e.pointerId,[e.clientX,e.clientY]);buttons();invalidate()
};
canvas.onpointercancel=e=>fingers.delete(e.pointerId);
canvas.onpointerup=e=>{
 fingers.delete(e.pointerId);if(moved>4)return;
 const r=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
 const hit=ray.intersectObjects(current.filter(o=>o.obj.visible).map(o=>o.obj),true)[0];
 if(hit)choose(focus?'':hit.object.userData.rf)
};
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.45,Math.min(6,zoom*Math.exp(-e.deltaY*.0012)));invalidate()},{passive:false});
canvas.addEventListener('keydown',e=>{if(e.key==='Escape')choose('');if(e.key.startsWith('Arrow')){e.preventDefault();az+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0;el+=e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0;invalidate()}});
for(const [c,d] of Object.entries(PROJECTS)){
 const b=document.createElement('button');b.dataset.id=c;b.innerHTML='<img src="'+c+'.png" alt=""><div>'+c+' · '+d.short+'<em>'+d.h+' mm · '+d.tag+'</em></div>';b.onclick=()=>openModel(c);$('#products').append(b)
}
size();const requested=new URLSearchParams(location.search).get('sku');openModel(Object.hasOwn(PROJECTS,requested)?requested:'B');

