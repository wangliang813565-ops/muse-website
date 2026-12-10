globalThis.PatternFiles = (() => {
  const {dist,area,interpolatePath,f3}=PatternEngine;
  const fmt=x=>String(Math.round(x*1000)/1000), text=new TextEncoder(), bytes=s=>text.encode(s);
  const xml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const bin=uri=>Uint8Array.from(atob(uri.split(',')[1]),c=>c.charCodeAt(0));
  let clothData;
  function clothMap(){
    if(clothData)return clothData;
    const n=128,noise=new Uint8Array(n*n),pixels=new Uint8Array(n*(n+1)),num=v=>Uint8Array.of(v>>>24,v>>>16,v>>>8,v);
    let seed=43127;
    for(let i=0;i<noise.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;noise[i]=seed>>>24}
    const at=(u,v)=>noise[((v+n)%n)*n+((u+n)%n)]/255;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const pile=.35*at(x,y)+.31*at(x,y-1)+.20*at(x-1,y-2)+.14*at(x-1,y-3);
      pixels[y*(n+1)+1+x]=Math.max(190,Math.min(255,Math.round(215+53*pile+5*(at(x+1,y)-.5))));
    }
    const chunk=(type,data)=>{const s=Uint8Array.from(type,c=>c.charCodeAt(0)),all=new Uint8Array(s.length+data.length);all.set(s);all.set(data,4);
      let crc=0xffffffff;for(const v of all){crc^=v;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}return [...num(data.length),...all,...num((crc^0xffffffff)>>>0)]};
    const raw=Uint8Array.from([137,80,78,71,13,10,26,10,...chunk('IHDR',Uint8Array.of(...num(n),...num(n),8,0,0,0,0)),
      ...chunk('IDAT',fflate.zlibSync(pixels,{level:6})),...chunk('IEND',new Uint8Array())]);
    clothData='data:image/png;base64,'+btoa(String.fromCharCode(...raw));return clothData;
  }
  const extents=points=>({x0:Math.min(...points.map(v=>v[0])),x1:Math.max(...points.map(v=>v[0])),y0:Math.min(...points.map(v=>v[1])),y1:Math.max(...points.map(v=>v[1]))});
  function glb(job) {
    const chunks=[],doc={asset:{version:'2.0',generator:'MUSE Pattern Studio',
      extras:{constructionRevision:job.model.constructionRevision||1,geometryRevision:job.model.geometryRevision}},scene:0, scenes:[{nodes:[]}],
      nodes:[],meshes:[],materials:[],buffers:[{byteLength:0}],bufferViews:[],accessors:[]};
    let used=0;
    const view=(data,target)=>{
      const pad=(4-used%4)%4;if(pad){chunks.push(new Uint8Array(pad));used+=pad}
      const v={buffer:0,byteOffset:used,byteLength:data.byteLength};if(target)v.target=target;
      chunks.push(new Uint8Array(data.buffer,data.byteOffset,data.byteLength));used+=data.byteLength;
      return doc.bufferViews.push(v)-1;
    };
    const acc=(array,type,ct,target,range=false)=>{
      const size={VEC4:4,VEC3:3,VEC2:2,SCALAR:1}[type], desc={bufferView:view(array,target),componentType:ct,type,count:array.length/size};
      if(range){desc.min=Array(size).fill(Infinity);desc.max=Array(size).fill(-Infinity);
        array.forEach((v,i)=>{let k=i%size;desc.min[k]=Math.min(desc.min[k],v);desc.max[k]=Math.max(desc.max[k],v)})}
      return doc.accessors.push(desc)-1;
    };
    const textures=new Map(),mats=new Map();
    function extension(name, required=false) {
      doc.extensionsUsed??=[];
      if(!doc.extensionsUsed.includes(name))doc.extensionsUsed.push(name);
      if(required){doc.extensionsRequired??=[];if(!doc.extensionsRequired.includes(name))doc.extensionsRequired.push(name);}
    }
    function texture(surface){
      if(!surface.uri)return undefined;
      if(textures.has(surface.key))return textures.get(surface.key);
      doc.images??=[];doc.textures??=[];
      doc.samplers??=[33071,10497].map(wrap=>({magFilter:9729,minFilter:9987,wrapS:wrap,wrapT:wrap}));
      const mimeType=surface.uri.slice(5,surface.uri.indexOf(';')),bytes=bin(surface.uri);
      const image=doc.images.push({name:surface.key,bufferView:view(bytes),mimeType})-1;
      const entry={sampler:surface.repeat?1:0};
      if(mimeType==='image/webp'){
        extension('EXT_texture_webp',true);
        entry.extensions={EXT_texture_webp:{source:image}};
      }else entry.source=image;
      const id=doc.textures.push(entry)-1;textures.set(surface.key,id);return id;
    }
    function material(surface,side,fabric){
      const tex=texture(surface),col=new THREE.Color(surface.color);
      const key=side+'|'+col.getHexString()+'|'+(tex??'')+'|'+(fabric?.key||'');
      if(mats.has(key))return mats.get(key);
      const prop={baseColorFactor:[...col.toArray().map(v=>Number(v.toFixed(8))),1],metallicFactor:0,roughnessFactor:fabric?.roughness??1};
      if(tex!=null)prop.baseColorTexture={index:tex};
      const record={name:surface.name,doubleSided:false,pbrMetallicRoughness:prop};
      if(fabric) {
        extension('KHR_materials_sheen');
        if(side==='outer')record.normalTexture={index:texture(fabric),texCoord:1,scale:fabric.strength};
        record.extensions={KHR_materials_sheen:{sheenColorFactor:fabric.sheen,sheenRoughnessFactor:fabric.sheenRoughness}};
      }
      const id=doc.materials.push(record)-1;
      mats.set(key,id);return id;
    }
    function primitive(geometry,surface,side,fabric){
      const pos=Float32Array.from(geometry.getAttribute('position').array,v=>v*.001);
      const norm=geometry.getAttribute('normal').array;
      const attrs={POSITION:acc(pos,'VEC3',5126,34962,true),NORMAL:acc(norm,'VEC3',5126,34962)};
      for(const [name,semantic,type] of [['uv','TEXCOORD_0','VEC2'],['uv1','TEXCOORD_1','VEC2'],['tangent','TANGENT','VEC4']]){
        const chart=geometry.getAttribute(name);if(chart)attrs[semantic]=acc(chart.array,type,5126,34962);
      }
      const index=geometry.getIndex().array,componentType=index.BYTES_PER_ELEMENT===2?5123:5125;
      return {attributes:attrs,indices:acc(index,'SCALAR',componentType,34963),material:material(surface,side,fabric),extras:{surface:side}};
    }
    job.groups.forEach((g,i)=>{doc.scenes[0].nodes.push(i);doc.nodes.push({name:g.name,children:[]})});
    for(const p of job.pieces){
      const surface=PanelMaterials.surface(job,p),fabric=PanelMaterials.fabric(job,p);
      const shell=PatternShell.geometry(job,p,surface,fabric);
      const primitives=[primitive(shell.outer,surface,'outer',fabric)];
      for(const side of ['inside','rim']){
        const edge=side==='rim',color=new THREE.Color(p.color).lerp(new THREE.Color(edge?0xc5b9a0:0xc8bfae),edge?.26:.49);
        if(shell[side].getIndex().count)primitives.push(primitive(shell[side],{name:edge?'裁切边':'底布',color},side));
      }
      if(shell.pile)primitives.push(primitive(shell.pile,surface,'pile',fabric));
      const mesh=doc.meshes.push({name:p.id+' '+p.name,primitives})-1;
      doc.nodes[p.group].children.push(doc.nodes.push({name:p.id+' '+p.name,mesh,extras:{piece:p.id,material:p.material,
        sewing2d_mm:p.lines.map(r=>r.map(pt=>pt.map(f3))),cut2d_mm:p.cut,seam_ids:p.edges.map(e=>e.id),surfaceLayer:p.surfaceLayer?'overlay-applique':undefined,
        attachmentGuides_mm:p.guides||[],opening_mm:p.open,marks:p.marks}})-1);
      for(const geometry of Object.values(shell))geometry.dispose();
    }
    doc.buffers[0].byteLength=used;
    const js=bytes(JSON.stringify(doc)),jlen=(js.length+3)&~3,blen=(used+3)&~3,out=new Uint8Array(12+8+jlen+8+blen),dv=new DataView(out.buffer);
    dv.setUint32(0,0x46546c67,true);dv.setUint32(4,2,true);dv.setUint32(8,out.length,true);
    dv.setUint32(12,jlen,true);dv.setUint32(16,0x4e4f534a,true);out.fill(32,20,20+jlen);out.set(js,20);
    dv.setUint32(20+jlen,blen,true);dv.setUint32(24+jlen,0x004e4942,true);
    let pos=28+jlen;for(const c of chunks){out.set(c,pos);pos+=c.length}return out;
  }
  function details(p){
    const shapes=p.cut.map(points=>({kind:'cut',points,closed:true})).concat(p.lines.map(points=>({kind:'sew',points,closed:true})));
    const labels=[];
    for(const e of p.edges){
      const line=e.idx.map(k=>p.xy[k]),total=e.length;
      if(e.internal){labels.push({pt:interpolatePath(line,.35),s:e.id,kind:'edge'});continue}
      const markAt=(fraction,length,kind)=>{
        const center=interpolatePath(line,fraction),next=interpolatePath(line,Math.min(.99999,fraction+.12/Math.max(1,total)));
        const d=dist(center,next);if(d<1e-8)return;
        const dx=(next[0]-center[0])/d,dy=(next[1]-center[1])/d;
        shapes.push({kind,points:[[center[0]-dy*length,center[1]+dx*length],[center[0]+dy*length,center[1]-dx*length]]});
      };
      // Both pieces enumerate a paired edge from the same physical endpoint.
      // A double notch near that endpoint also distinguishes the direction of long curved seams.
      const directional=total>=20;
      for(const t of e.ticks)if(!directional||Math.abs(t-.16)*total>3)markAt(t,1.6,'notch');
      if(directional){const step=Math.min(1.2,total*.035)/total;for(const t of [.16-step,.16+step])markAt(t,2.1,'notch')}
      const label=interpolatePath(line,.37);labels.push({pt:label,s:e.id,kind:'edge'});
      if(p.open?.id===e.id){for(const t of [p.open.lo,p.open.hi]){markAt(t,3,'open');labels.push({pt:interpolatePath(line,t),s:'O',kind:'mark'})}}
    }
    p.marks.forEach(m=>{const [x,y]=m.xy;shapes.push({kind:'mark',points:[[x-1.4,y],[x+1.4,y]]},{kind:'mark',points:[[x,y-1.4],[x,y+1.4]]});labels.push({pt:[x+1.5,y+1.5],s:m.id,kind:'mark'})});
    for(const guide of p.guides||[])if(guide.points.length>1)shapes.push({kind:guide.kind==='fold'?'fold':guide.kind==='inset'?'inset':'attach',points:guide.points});
    // Place a nap arrow inside a face near its center. Match direction to that piece's actual 2D axes.
    const tri=p.faces.reduce((a,b)=>Math.abs(area(b.map(k=>p.xy[k])))>Math.abs(area(a.map(k=>p.xy[k])))?b:a);
    const c=[0,1].map(i=>tri.reduce((s,k)=>s+p.xy[k][i],0)/3),v=p.nap[1].map((x,i)=>x-p.nap[0][i]),d=Math.hypot(...v);
    if(d>0){const a=v.map(x=>x/d),L=Math.min(10,d*.19),t=[c[0]+a[0]*L,c[1]+a[1]*L];
      shapes.push({kind:'nap',points:[c,t]},{kind:'nap',points:[[t[0]-2*a[0]+a[1],t[1]-2*a[1]-a[0]],t,[t[0]-2*a[0]-a[1],t[1]-2*a[1]+a[0]]]});}
    return {shapes,labels};
  }
  function placements(pieces,width=400){
    let x=8,y=10,row=0,used=0;const output=[];
    for(const p of pieces){const b=extents(p.cut.flat()),w=b.x1-b.x0,h=b.y1-b.y0;
      if(x>8&&x+w+8>width){x=8;y+=row+10;row=0}
      output.push({p,origin:[x-b.x0,y+b.y1],x,y,w,h});row=Math.max(row,h+8);used=Math.max(used,x+w+8);x+=w+12;
    }return {output,width:Math.max(80,used),height:y+row+22};
  }
  const colors={cut:'#162d3b',sew:'#547d83',notch:'#162d3b',open:'#b55420',mark:'#a34127',attach:'#b55420',fold:'#7c5b97',inset:'#45688c',nap:'#457650'};
  const pathD=(pts,close)=>pts.map((p,i)=>(i?'L':'M')+fmt(p[0])+' '+fmt(p[1])).join(' ')+(close?' Z':'');
  function svg(job,one=null){
    const {output,width,height}=placements(one?[one]:job.pieces);
    const buf=['<svg xmlns="http://www.w3.org/2000/svg" width="'+fmt(width)+'mm" height="'+fmt(height)+'mm" viewBox="0 0 '+fmt(width)+' '+fmt(height)+'">',
      '<title>'+xml(job.model.label)+' · 原尺寸裁片</title><g fill="none" stroke-linejoin="round">'];
    for(const {p,origin:[ox,oy],x,y,h} of output){
      const tf=pts=>pts.map(([u,v])=>[ox+u,oy-v]);
      buf.push('<g id="'+p.id+'"><title>'+xml(p.name)+'</title>');
      const {shapes,labels}=details(p);
      for(const s of shapes)buf.push('<path data-layer="'+s.kind+'" d="'+pathD(tf(s.points),s.closed)+'" stroke="'+colors[s.kind]+'" stroke-width="'+(s.kind==='cut'?'.4':'.26')+'" '+(s.kind==='sew'?'stroke-dasharray="2 1"':'')+'/>');
      for(const l of labels){const [lx,ly]=tf([l.pt])[0];buf.push('<text x="'+fmt(lx+.4)+'" y="'+fmt(ly-.5)+'" fill="'+(l.kind==='edge'?'#466268':'#a34127')+'" font-size="2.3">'+xml(l.s)+'</text>')}
      buf.push('<text x="'+fmt(x)+'" y="'+fmt(y+h+4)+'" font-size="3.2" fill="#162d3b">'+p.id+' · '+xml(p.name)+' ×1</text></g>');
    }
    const py=height-6;buf.push('<path d="M8 '+fmt(py-2)+'v2h50v-2" stroke="#172d3a" stroke-width=".4"/><text x="62" y="'+fmt(py)+'" font-size="3" fill="#172d3a">50 mm · 100%</text></g></svg>');
    return buf.join('');
  }
  async function pdf(job){
    const {PDFDocument,rgb,StandardFonts}=PDFLib,doc=await PDFDocument.create(),font=await doc.embedFont(StandardFonts.Helvetica),mm=72/25.4;
    doc.setTitle(job.model.label+' | sewing patterns 1:1');const ink=rgb(.08,.16,.22),grey=rgb(.31,.42,.45),rust=rgb(.67,.27,.12);
    let logoBytes;
    if(PatternLogo.startsWith('data:'))logoBytes=bin(PatternLogo);
    else {const response=await fetch(PatternLogo);if(!response.ok)throw Error('纸样图标暂时无法加载，请重试。');logoBytes=new Uint8Array(await response.arrayBuffer())}
    const logo=await doc.embedPng(logoBytes);
    function page(){const p=doc.addPage([210*mm,297*mm]);const width=18*mm;p.drawImage(logo,{x:179*mm,y:278*mm,width,height:width*logo.height/logo.width});p.drawLine({start:{x:13*mm,y:274*mm},end:{x:197*mm,y:274*mm},color:rgb(242/255,106/255,33/255),thickness:.65});return p}
    const txt=(pg,s,x,y,size=8,color=ink)=>pg.drawText(s,{x:x*mm,y:(297-y)*mm,font,size,color});
    const line=(pg,a,b,color=ink,th=.3,dash)=>pg.drawLine({start:{x:a[0]*mm,y:(297-a[1])*mm},end:{x:b[0]*mm,y:(297-b[1])*mm},thickness:th*mm,color,dashArray:dash?.map(x=>x*mm)});
    let pg=page();txt(pg,'MUSE / PATTERN STUDIO',14,21,11);txt(pg,'First sample | 1:1 sewing patterns',14,43,23);
    const lines=['Actual size 100% / A4 210 x 297 mm','Seam allowance: '+job.params.sa+' mm   /   Design height: '+job.params.height+' mm',
      job.pieces.length+' numbered panels. Cut each once. Parts and materials: manufacturing.json.',
      'Solid = cut. Dashed = stitch. Match K-edge IDs, then align double and single notches.',
      job.model.constructionRevision===2?'O to O = turning gap. Match A...a/b ends, or F/R/B/L quarters on a neck ring.':'O to O = turning / filling gap. A = attachment landmark. E = embroidery landmark.',
      'The arrow shows the proposed nap direction. Confirm it on the fabric sample.',
      'Oversized panels span overlapping tiles. Align matching crosshairs before tracing.'];
    if(job.pieces.some(p=>p.surfaceLayer))lines.push('K-IN seams attach cream overlays. Keep the brown foundation fabric intact.');
    if(job.pieces.some(p=>p.edges.some(e=>e.dart)))lines.push('K-D edges form a dart. Sew its two legs together on the same numbered panel.');
    lines.forEach((s,i)=>txt(pg,s,14,62+i*9,10));pg.drawRectangle({x:14*mm,y:(297-183)*mm,width:50*mm,height:50*mm,borderColor:ink,borderWidth:.35*mm});txt(pg,'50 x 50 mm calibration square',14,191,10);
    const W=184,H=250,ox=13,oy=26, overlap=10;
    const draw=(pg,p,transform)=>{
      const {shapes,labels}=details(p);
      for(const s of shapes){const a=s.points.map(transform);for(let j=0;j<a.length-(s.closed?0:1);j++)line(pg,a[j],a[(j+1)%a.length],s.kind==='open'||s.kind==='mark'||s.kind==='attach'?rust:s.kind==='cut'?ink:grey,s.kind==='cut'?.38:.24,s.kind==='sew'?[1.8,1.1]:undefined)}
      labels.forEach(l=>{const [x,y]=transform(l.pt);txt(pg,l.s,x+.4,y-.5,5.6,l.kind==='mark'?rust:grey)});
    };
    function newSheet(){let p=page();txt(p,'MUSE / PATTERN STUDIO    |    1:1    |    '+job.params.sa+' mm allowance',ox,15,9);return p}
    let sheet=null,cx=0,cy=0,row=0;
    for(const p of job.pieces){
      const b=extents(p.cut.flat());let w=b.x1-b.x0,h=b.y1-b.y0;
      const rotate=w>W-5&&h<W-5;const coords=rotate?([x,y])=>[b.y1-y,b.x1-x]:([x,y])=>[x-b.x0,b.y1-y];if(rotate)[w,h]=[h,w];
      if(w>W-4||h>H-10){
        sheet=null;cx=cy=row=0;
        const nx=Math.max(1,Math.ceil((w+4-overlap)/(W-overlap))),ny=Math.max(1,Math.ceil((h+4-overlap)/(H-overlap)));
        for(let iy=0;iy<ny;iy++)for(let ix=0;ix<nx;ix++){
          const tile=newSheet(),dx=ix*(W-overlap),dy=iy*(H-overlap);txt(tile,p.id+' x1    tile '+(iy+1)+'/'+ny+'   '+(ix+1)+'/'+nx,ox,22,10);
          tile.pushOperators(PDFLib.pushGraphicsState(),PDFLib.rectangle(ox*mm,(297-oy-H)*mm,W*mm,H*mm),PDFLib.clip(),PDFLib.endPath());
          draw(tile,p,uv=>{const [u,v]=coords(uv);return [ox+2+u-dx,oy+2+v-dy]});
          for(let gx=overlap/2;gx<=w+W;gx+=(W-overlap))for(let gy=overlap/2;gy<=h+H;gy+=(H-overlap)){
            const x=ox+gx-dx,y=oy+gy-dy;if(x>=ox&&x<=ox+W&&y>=oy&&y<=oy+H){line(tile,[x-2,y],[x+2,y],grey,.13);line(tile,[x,y-2],[x,y+2],grey,.13)}}
          tile.pushOperators(PDFLib.popGraphicsState());
        }
        continue;
      }
      if(cx&&cx+w+4>W){cx=0;cy+=row+4;row=0}
      if(!sheet||cy+h+9>H){sheet=newSheet();cx=cy=row=0}
      draw(sheet,p,uv=>{const [x,y]=coords(uv);return [ox+cx+x,oy+cy+y]});txt(sheet,p.id+'   x1',ox+cx,oy+cy+h+4.2,8);
      cx+=w+5;row=Math.max(row,h+6);
    }
    return doc.save();
  }
  function report(job){
    const r=PatternEngine.f3;return {model:job.model.label,basis:job.model.provenance,constructionRevision:job.model.constructionRevision||1,
      geometryRevision:job.model.geometryRevision,units:'mm',scale:job.params,
      assembledHeightMm:r(job.heightMm),materialRule:'用同批面料测经/纬/斜向伸长和回弹，箭头为建议毛向。',sampleStatus:'未缝制首样',
      fillingRule:'本表体积为分件理想包络；g/L 须以相同填料和手感的首样校准。贴合处重叠，不能累加作为整只净容积。',
      groups:job.groups.map(g=>({part:g.name,construction:g.kind,panels:g.indices,outerEnvelopeL:r(g.volumeL),fillEstimateG:g.fillG===null?null:r(g.fillG)})),
      panels:job.pieces.map(p=>({id:p.id,name:p.name,group:p.group,cut:1,material:p.material,color:p.color,areaSewCm2:r((Math.abs(area(p.lines[0]))-p.lines.slice(1).reduce((a,r)=>a+Math.abs(area(r)),0))/100),stretch2dTo3d:p.strain,
        sewingLineMm:p.lines,cutLineMm:p.cut,nap2d:p.nap,marks:p.marks,layer:p.surfaceLayer?'贴缝嵌片，基布留全':undefined,assemblyGuides:p.guides||[],opening:p.open})),
      seamPairs:job.seams,assembly:job.assembly,embroidery:job.embroidery,warnings:job.warnings};
  }
  function zipFiles(files){return fflate.zipSync(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,typeof v==='string'?bytes(v):v])),{level:5})}
  async function pack(job){
    const meta=report(job),id=job.model.id.replace(/[^a-zA-Z0-9_-]/g,'_')||'design';
    const csv='\uFEFF'+['seam,piece_A,piece_B,length_A_mm,length_B_mm,difference_mm',...job.seams.map(s=>[s.id,s.a,s.b,s.aMm,s.bMm,s.gapMm].join(','))].join('\r\n');
    const pkg={format:'muse-plush-project',version:1,model:job.model,params:job.params};
    const manufacturing=JSON.stringify(meta,(_,v)=>typeof v==='number'?f3(v):v,2);
    return zipFiles({[id+'.glb']:glb(job),'pattern.svg':svg(job),'pattern-A4.pdf':await pdf(job),'manufacturing.json':manufacturing,'seams.csv':csv,
      'design.plush.json':JSON.stringify(pkg),'首样说明.txt':'按实际大小 100% 打印 A4，先核对首页 50 mm 方框。每个 P 号裁一片。依 K 号及对位记号配缝，O—O 留返口，E 号标平绣中心。'+(job.model.constructionRevision===2?'A 编号的小写 a、b 对应装缝两端，F/R/B/L 对应颈圈前、右、后、左。橙色装配线按同编号对合。':'A 号标附件定位。')+'纸样缝份已包含。厚度、分件、装缝吃量与填料克重需用同批材料试缝校准。'});
  }
  return {glb,svg,pdf,report,pack,details,xml,extents,zipFiles,clothMap};
})();

