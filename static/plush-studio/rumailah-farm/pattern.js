/* Browser and batch exports call the same geometric functions. All model coordinates are mm. */
globalThis.PatternEngine = (() => {
  const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
  const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
  const around=(a,i)=>a[(i+a.length)%a.length];
  const area=a=>a.reduce((s,p,i)=>{const q=around(a,i+1);return s+p[0]*q[1]-q[0]*p[1]},0)/2;
  const pathLen=points=>points.slice(1).reduce((v,p,i)=>v+dist(p,points[i]),0);
  const average=(p)=>p[0].map((_,i)=>p.reduce((s,q)=>s+q[i],0)/p.length);
  const f3=(v)=>Math.round(v*1000)/1000;
  const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const signedTetra=(a,b,c)=>(a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6;
  function smooth(a,n) {
    for(let i=0;i<n;i++) a=a.flatMap((p,k)=>[lerp(p,around(a,k+1),.25),lerp(p,around(a,k+1),.75)]);
    return a;
  }
  function orientation(points,ccw) {return (area(points)>0)===ccw ? points : points.slice().reverse()}
  function cutRings(rings,sa) {
    const lib=ClipperLib, scale=1000, ip=rs=>rs.map(p=>({X:Math.round(p[0]*scale),Y:Math.round(p[1]*scale)}));
    const co=new lib.ClipperOffset(2,30);
    rings.forEach((r,i)=>co.AddPath(ip(orientation(r,i===0)),lib.JoinType.jtRound,lib.EndType.etClosedPolygon));
    const result=new lib.Paths();co.Execute(result,sa*scale);
    if(!result.length || result.filter(x=>lib.Clipper.Orientation(x)).length!==1)
      throw Error('缝份在这块裁片上产生了分离轮廓。请调整分片或缝份。');
    if(result.length!==rings.length)throw Error('缝份封住了内孔。请减小缝份或修改轮廓。');
    return result.sort((a,b)=>Math.abs(lib.Clipper.Area(b))-Math.abs(lib.Clipper.Area(a)))
      .map(r=>r.map(p=>[p.X/scale,p.Y/scale]));
  }
  // Given a common edge, unfold the next triangle on the other side of its predecessor.
  function third(a,b,r,s,side) {
    const d=dist(a,b); if(d<1e-7) throw Error('裁片含有零长度公共边。');
    const x=(r*r-s*s+d*d)/(2*d), h2=r*r-x*x;
    if(h2 < -1e-5*Math.max(1,r*r))throw Error('三角面边长不相容。');
    const y=side*Math.sqrt(Math.max(0,h2)), dx=(b[0]-a[0])/d,dy=(b[1]-a[1])/d;
    return [a[0]+dx*x-dy*y,a[1]+dy*x+dx*y];
  }
  function opposite(a,b,prev,r,s) {return third(a,b,r,s,cross(a,b,prev)>0?-1:1)}
  function unfold(xyz) {
    const w=dist(xyz[1],xyz[2]), xy=[null,[-w/2,0],[w/2,0]];
    xy[0]=third(xy[1],xy[2],dist(xyz[0],xyz[1]),dist(xyz[0],xyz[2]),-1);
    let oldL=1,oldR=2,prev=0;
    for(let i=3;i<xyz.length-1;i+=2) {
      xy[i]=opposite(xy[oldL],xy[oldR],xy[prev],dist(xyz[oldL],xyz[i]),dist(xyz[oldR],xyz[i]));
      xy[i+1]=opposite(xy[oldR],xy[i],xy[oldL],dist(xyz[oldR],xyz[i+1]),dist(xyz[i],xyz[i+1]));
      prev=oldR;oldL=i;oldR=i+1;
    }
    const j=xyz.length-1;
    xy[j]=opposite(xy[oldL],xy[oldR],xy[prev],dist(xyz[oldL],xyz[j]),dist(xyz[oldR],xyz[j]));
    return xy;
  }
  function edge(id,idx){return {id,idx}}
  function gores(ctx,part,i) {
    const {H,A,D}=ctx,n=part.n||6, stations=part.rows;
    const wMax=Math.max(...stations.map(r=>r[2]-r[1]));
    if(stations.length<4||wMax<=0)throw Error('厚体需要上下两个端点及至少两道横截面。');
    const p3=(r,angle)=>{
      const mid=(r[1]+r[2])/2, w=(r[2]-r[1])/2,allowY=r[3]??Math.pow(Math.max(0,2*w/wMax),.77);
      return [(mid-.5+w*Math.sin(angle))*A*H,(.5-r[0])*H,(part.z+(part.depth*D/2)*allowY*Math.cos(angle))*H];
    };
    const prefix='K'+(i+1), models=[];
    for(let k=0;k<n;k++){
      const angles=[k-.5,k+.5].map(q=>q*2*Math.PI/n);
      const xyz=[p3(stations[0],0)], L=[0],R=[0], faces=[];
      for(const r of stations.slice(1,-1)){
        L.push(xyz.length);xyz.push(p3(r,angles[0]));R.push(xyz.length);xyz.push(p3(r,angles[1]));
      }
      const end=xyz.length;xyz.push(p3(stations.at(-1),0));L.push(end);R.push(end);
      faces.push([0,L[1],R[1]]);
      for(let q=1;q<L.length-2;q++)faces.push([L[q],L[q+1],R[q]],[R[q],L[q+1],R[q+1]]);
      faces.push([L.at(-2),end,R.at(-2)]);
      const xy=unfold(xyz), facing=Math.cos(2*Math.PI*k/n);
      models.push({name:part.name+' · '+(k+1), xyz,xy,faces, rings:[L.concat(R.slice(1,-1).reverse())],
        edges:[edge(prefix+'-'+(k+1),L),edge(prefix+'-'+((k+1)%n+1),R)],
        tex:facing>.25?'front':facing<-.25?'back':null,
        color:(ctx.model.id==='BOLT'&&i===0&&facing<.26)?'#1a2f4d':part.color,
        nap:[xy[0],xy.at(-1)],upper:0,lower:end});
    }
    return models;
  }
  function shells(ctx,part,i) {
    const {H,A,D}=ctx, prefix='K'+(i+1), thin=part.kind==='flat';
    const curves=[part.loop,...(part.holes||[])].map((r,j)=>orientation(smooth(r,part.smooth||0).map(([u,v])=>[(u-.5)*A*H,(.5-v)*H]),j===0));
    if(curves.some(r=>r.length<3 || Math.abs(area(r))<.025))throw Error('裁片轮廓面积过小。');
    const paths=curves.map(r=>r.map(([x,y])=>({X:Math.round(x*1000),Y:Math.round(y*1000)})));
    const simple=ClipperLib.Clipper.SimplifyPolygons(paths,ClipperLib.PolyFillType.pftEvenOdd);
    const signed=rs=>rs.reduce((s,r)=>s+ClipperLib.Clipper.Area(r),0);
    if(simple.length!==paths.length||simple.filter(ClipperLib.Clipper.Orientation).length!==1||
       Math.abs(signed(paths)-signed(simple))>Math.max(100,Math.abs(signed(paths))*.00001))
      throw Error('外缘或内孔发生交叉。请沿外缘依次描点，并将内孔留在外缘里面。');
    const all=curves.flat(),ids=[];let start=0;
    for(const r of curves){ids.push(r.map((_,q)=>q+start));start+=r.length}
    const vectors=curves.map(r=>r.map(([x,y])=>new THREE.Vector2(x,y)));
    const tris=THREE.ShapeUtils.triangulateShape(vectors[0],vectors.slice(1));
    if(!tris.length)throw Error('轮廓无法三角化。');
    const d=thin?0:part.depth*D*H,z=part.z*H;
    const mkCap=(front)=>{
      const xy=all.map(([x,y])=>[front?x:-x,y]);
      const top=xy.reduce((s,p,k)=>p[1]>xy[s][1]?k:s,0),bot=xy.reduce((s,p,k)=>p[1]<xy[s][1]?k:s,0);
      return {name:part.name+(front?' · 正面':' · 反面'), xyz:all.map(([x,y])=>[x,y,z+(front?.5:-.5)*d]),
        xy,faces:tris.map(a=>front?a.slice():a.slice().reverse()),rings:ids,edges:[],tex:front?'front':'back',
        nap:[xy[top],xy[bot]],color:part.color};
    };
    const front=mkCap(true),back=mkCap(false),pieces=[front,back];
    curves.forEach((r,h)=>{
      const loop=ids[h],n=loop.length;
      // Split each gusset at two well-separated registration points along its stitch line.
      const lens=[0];for(let q=0;q<n;q++)lens.push(lens.at(-1)+dist(r[q],around(r,q+1)));
      let mid=lens.findIndex(l=>l>=lens.at(-1)/2);mid=Math.min(n-1,Math.max(1,mid));
      const tag=prefix+(h?'-H'+h:'');
      for(const [seg,[from,to]] of [[0,mid],[mid,n]].entries()){
        const capIndices=Array.from({length:to-from+1},(_,q)=>loop[(from+q)%n]);
        const fId=tag+'-F'+(seg+1),bId=thin?fId:tag+'-B'+(seg+1);
        front.edges.push(edge(fId,capIndices));back.edges.push(edge(bId,capIndices));
        if(thin)continue;
        const xyz=[],xy=[],faces=[],F=[],B=[];
        capIndices.forEach((v,j)=>{
          const pos=all[v],along=lens[from+j]-lens[from];F.push(xyz.length);xyz.push([...pos,z+d/2]);xy.push([along,d/2]);
          B.push(xyz.length);xyz.push([...pos,z-d/2]);xy.push([along,-d/2]);
          if(j){faces.push([F[j-1],B[j-1],F[j]],[F[j],B[j-1],B[j]])}
        });
        pieces.push({name:part.name+(h?' · 内围条 ':' · 外围条 ')+(seg+1),xyz,xy,faces,rings:[F.concat(B.slice().reverse())],
          edges:[edge(fId,F),edge(bId,B),edge(tag+'-J'+seg,[F[0],B[0]]),edge(tag+'-J'+(1-seg),[F.at(-1),B.at(-1)])],
          nap:[[0,0],[xy.at(-1)[0],0]],color:part.color,tex:null});
      }
    });
    return pieces;
  }
  function interpolatePath(p,t){
    const total=pathLen(p);let left=total*t;
    for(let i=1;i<p.length;i++){let d=dist(p[i-1],p[i]);if(left<=d&&d)return lerp(p[i-1],p[i],left/d);left-=d}
    return p.at(-1);
  }
  function pouch(ctx,part,i) {
    const {H,A,D}=ctx,rows=part.rows;
    const left=rows.map(r=>[r[1],r[0]]),right=rows.slice(1,-1).reverse().map(r=>[r[2],r[0]]);
    const loop=orientation(left.concat(right).map(([u,v])=>[(u-.5)*H*A,(.5-v)*H]),true);
    const c=average(loop),n=loop.length, tag='K'+(i+1),z=part.z*H;
    const caps=[1,-1].map(side=>{
      const xyz=[],xy=[],faces=[],height=part.depth*D*H/2;
      for(const r of [1,.83,.55,.27]){
        for(const v of loop){
          const pt=lerp(c,v,r);xyz.push([...pt,z+side*height*Math.sqrt(1-r*r)]);
          xy.push([side*pt[0],pt[1]]);
        }
      }
      const pole=xyz.length;xyz.push([...c,z+side*height]);xy.push([side*c[0],c[1]]);
      for(let j=0;j<3;j++)for(let k=0;k<n;k++){
        const a=j*n+k,b=j*n+(k+1)%n;faces.push([a,b,b+n],[a,b+n,a+n]);
      }
      for(let k=0;k<n;k++)faces.push([3*n+k,3*n+(k+1)%n,pole]);
      if(side<0)for(const f of faces)f.reverse();
      const outer=loop.map((_,i)=>i),mid=Math.floor(n/2);
      return {name:part.name+(side>0?' · 正面':' · 反面'),xyz,xy,faces,rings:[outer],
        edges:[edge(tag+'-1',outer.slice(0,mid+1)),edge(tag+'-2',outer.slice(mid).concat(0))],
        nap:[xy[outer.reduce((a,b)=>xy[a][1]>xy[b][1]?a:b)],xy[outer.reduce((a,b)=>xy[a][1]<xy[b][1]?a:b)]],
        tex:side>0?'front':'back',color:part.color};
    });
    // A flat face cannot form an arbitrary dome without strain. Preserve the requested depth
    // with a gusset and lower the crown until the worst triangle meets the design stretch limit.
    const required=1+stretchMetrics(caps[0]).peakPct/100, limit=1+ctx.capStrain/100;
    if(required<=limit)return caps;
    const factor=Math.sqrt((limit*limit-1)/(required*required-1)),extra=part.depth*(1-factor);
    const outline=loop.map(([x,y])=>[.5+x/(A*H),.5-y/H]);
    const wrap=shells(ctx,{...part,kind:'band',loop:outline,smooth:0,depth:extra},i);
    caps.forEach((p,i)=>{
      const sign=i===0?1:-1;
      p.xyz.forEach(v=>{v[2]=z+sign*extra*D*H/2+(v[2]-z)*factor});
      p.edges=wrap[i].edges;p.gusset=true;
    });
    return caps.concat(wrap.slice(2));
  }
  function arcChain(raw,space,side) {
    const lengths=space.slice(1).map((v,i)=>dist(space[i],v));
    const exact=raw.slice(1).every((v,i)=>Math.abs(dist(raw[i],v)-lengths[i])<1e-7);
    if(exact)return raw.map(p=>p.slice());
    const a=raw[0],b=raw.at(-1),chord=dist(a,b),total=lengths.reduce((s,v)=>s+v,0);
    // Lay out the edge as a smooth chain with the true stitch lengths and fixed endpoints.
    // Taking its original projection when isometric preserves the asymmetric front silhouette.
    const heading=(angle)=>{
      let sum=0,x=0,y=0;const vec=[];
      for(const size of lengths){const t=(sum+size/2)/total,delta=(1-2*t)*angle;
        const v=[size*Math.sin(delta),size*Math.cos(delta)];vec.push(v);x+=v[0];y+=v[1];sum+=size}
      return {vec,x,y,length:Math.hypot(x,y)};
    };
    let lo=0,hi=Math.PI;
    for(let k=0;k<46;k++){const mid=(lo+hi)/2;if(heading(mid).length>chord)lo=mid;else hi=mid}
    const h=heading((lo+hi)/2),axis=[(b[0]-a[0])/chord,(b[1]-a[1])/chord];
    const sign=side;
    const normal=[-axis[1]*sign,axis[0]*sign],v=h.vec,points=[a.slice()];
    for(const [x,y] of v){const n=(x*h.y-y*h.x)/h.length,t=(x*h.x+y*h.y)/h.length;
      const p=points.at(-1);points.push([p[0]+t*axis[0]+n*normal[0],p[1]+t*axis[1]+n*normal[1]])}
    points[points.length-1]=b.slice();return points;
  }
  function clothPanel(name,sections,project,ids,tex,color,outward){
    const xyz=[],xy=[],faces=[],strips=[],L=[],R=[];
    const left=sections.map(s=>s[0]),right=sections.map(s=>s.at(-1)),flatL=arcChain(left.map(project),left,-1),flatR=arcChain(right.map(project),right,1);
    for(const [i,s] of sections.entries()){
      const strip=[],width=pathLen(s);let run=0;
      for(const [j,pt] of s.entries()){
        if(j)run+=dist(pt,s[j-1]);strip.push(xyz.length);xyz.push(pt);xy.push(lerp(flatL[i],flatR[i],width?run/width:0));
      }
      strips.push(strip);L.push(strip[0]);R.push(strip.at(-1));
      if(i){const prev=strips[i-1];
        if(prev.length===1){for(let j=0;j<strip.length-1;j++)faces.push([prev[0],strip[j],strip[j+1]])}
        else if(strip.length===1){for(let j=0;j<prev.length-1;j++)faces.push([prev[j],strip[0],prev[j+1]])}
        else for(let j=0;j<strip.length-1;j++)faces.push([prev[j],strip[j],prev[j+1]],[prev[j+1],strip[j],strip[j+1]]);
      }
    }
    const normal=new THREE.Vector3(),A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3();
    for(const [a,b,c] of faces)normal.add(B.fromArray(xyz[b]).sub(A.fromArray(xyz[a])).cross(C.fromArray(xyz[c]).sub(A)));
    if(normal.dot(new THREE.Vector3(...outward))<0)faces.forEach(f=>f.reverse());
    return {name,color,xyz,xy,faces,sectionRows:strips,edges:[edge(ids[0],L),edge(ids[1],R)],rings:[L.concat(R.slice(1,-1).reverse())],tex,nap:[xy[L[0]],xy[L.at(-1)]]};
  }
  function shapingDarts(p,top,bottom,tag,fraction=.5) {
    const rows=p.sectionRows,last=rows.length-1,mid=s=>Math.round((s.length-1)*fraction),center=rows.map(s=>s[mid(s)]),copy=new Map(),right=new Set();
    for(const s of rows)for(let k=mid(s)+1;k<s.length;k++)right.add(s[k]);
    const run=(depth,fromBottom,suffix)=>{
      if(!depth)return;
      const left=Array.from({length:depth+1},(_,i)=>center[fromBottom?last-i:i]),other=[];
      for(const [j,idx] of left.entries()){
        if(j===depth){other.push(idx);continue}
        const n=p.xyz.length;p.xyz.push(p.xyz[idx].slice());p.xy.push(p.xy[idx].slice());copy.set(idx,n);other.push(n);
      }
      for(const q of [left,other]){const e=edge(tag+'-D'+suffix,q);e.dart=true;p.edges.push(e)}
    };
    run(top,false,'T');run(bottom,true,'B');
    p.faces=p.faces.map(f=>f.some(i=>right.has(i))?f.map(i=>copy.get(i)??i):f);
    p.edges[1].idx=p.edges[1].idx.map(i=>copy.get(i)??i);
    const boundary=new Map();
    for(const face of p.faces)for(let j=0;j<3;j++){const a=face[j],b=face[(j+1)%3],key=a<b?a+'-'+b:b+'-'+a;
      if(boundary.has(key))boundary.delete(key);else boundary.set(key,[a,b])}
    const next=new Map([...boundary.values()].map(([a,b])=>[a,b])),first=next.keys().next().value,ring=[first];let at=first;
    while(next.get(at)!==first&&ring.length<=next.size){at=next.get(at);if(at===undefined)throw Error('省道轮廓不连通。');ring.push(at)}
    p.rings=[ring];return p;
  }
  function smoothSections(rows,n) {
    // Parametrize height by its polar angle so the original top and bottom close with a round tangent.
    const top=rows[0][0],span=rows.at(-1)[0]-top;
    const t=rows.map(r=>Math.acos(Math.max(-1,Math.min(1,1-2*(r[0]-top)/span))));
    const slopes=[1,2].map(k=>{
      const d=rows.slice(1).map((r,j)=>(r[k]-rows[j][k])/(t[j+1]-t[j]));
      return rows.map((_,j)=>{
        if(!j)return d[0];if(j===rows.length-1)return d.at(-1);
        if(d[j-1]*d[j]<=0)return 0;
        const before=t[j]-t[j-1],after=t[j+1]-t[j],a=2*after+before,b=after+2*before;
        return (a+b)/(a/d[j-1]+b/d[j]);
      });
    });
    const result=[rows[0]];
    for(let j=0;j<rows.length-1;j++)for(let k=1;k<=n;k++){
      if(k===n){result.push(rows[j+1]);continue}
      const u=k/n,h=t[j+1]-t[j],v=top+span*(1-Math.cos(t[j]+u*h))/2;
      const sides=slopes.map((m,s)=>(2*u*u*u-3*u*u+1)*rows[j][s+1]+(u*u*u-2*u*u+u)*h*m[j]+
        (-2*u*u*u+3*u*u)*rows[j+1][s+1]+(u*u*u-u*u)*h*m[j+1]);
      result.push([v,...sides]);
    }
    return result;
  }
  function tailoredCase(ctx,part,i) {
    const {H,A,D}=ctx,divisions=part.sectionResolution||1,rows=divisions>1?smoothSections(part.rows,divisions):part.rows;
    const wide=Math.max(...rows.map(r=>r[2]-r[1])),prefix='K'+(i+1),z=part.z*H;
    const point=(row,a)=>{
      const w=(row[2]-row[1])/2,m=(row[1]+row[2])/2,c=Math.cos(a),factor=Math.pow(Math.max(0,2*w/wide),.72);
      const frontShare=part.frontDepthShare||.29;
      const u=m+w*Math.sin(a),field=c>=0?part.cheek:part.occiput;
      let fullness=0;
      if(field){
        const [cx,cy,rx,ry,amplitude]=field;
        fullness=amplitude*Math.exp(-Math.pow((u-cx)/rx,2)-Math.pow((row[0]-cy)/ry,2))*c*Math.abs(c);
      }
      if(c>0&&part.frontRelief)for(const [cx,cy,rx,ry,depth,tilt=0] of part.frontRelief){
        const dx=(u-cx)/rx,dy=(row[0]-cy-tilt*(u-cx))/ry;
        fullness+=depth*Math.exp(-dx*dx-dy*dy)*c*c;
      }
      const helmet=part.helmetBack&&c<0?-c*factor:0;
      const stitch=c<0&&part.backStitch?H*part.backStitch*Math.exp(-Math.pow((a-Math.PI)/.065,2))*factor:0;
      const lock=part.forelock&&c>0?Math.exp(-Math.pow((u-.735)/.131,2)-Math.pow((row[0]-.287)/.059,2))*c**.8:0;
      return [(u-.5)*A*H+helmet*(u-.51)*H*.37+lock*.078*H,(.5-row[0])*H+helmet*(.44-row[0])*.56*H+lock*.051*H,
        z+H*D*factor*(part.depth*c*(c>=0?frontShare:1-frontShare)+fullness)-helmet*.048*H*D+stitch];
    };
    const angle=part.seamAngle??.5;
    const cuts=[-angle,angle,1,2-angle].map(v=>v*Math.PI);
    return cuts.slice(1).map((end,k)=>{
      const start=cuts[k],mid=(start+end)/2,steps=(k?6:12)*(divisions>1?2:1);
      const sections=rows.map((r,j)=>!j||j===rows.length-1?[point(r,0)]:Array.from({length:steps+1},(_,l)=>point(r,start+(end-start)*l/steps)));
      const tangent=p=>[p[0]*Math.cos(mid)-p[2]*Math.sin(mid),p[1]];
      const p=clothPanel(part.name+' · '+part.panelNames[k],sections,tangent,[prefix+'-'+(k+1),prefix+'-'+((k+1)%3+1)],k?'back':'front',k?(part.backColor||part.color):part.color,[Math.sin(mid),0,Math.cos(mid)]);
      return !k&&part.chinDart?shapingDarts(p,0,part.chinDart*divisions,prefix,.23):p;
    });
  }
  function shoe(ctx,part,i) {
    const {H,A,D}=ctx,rows=part.rows,allX=rows.flatMap(r=>r.slice(1,3)),x=(Math.min(...allX)+Math.max(...allX))/2;
    const z=part.z*H,rx=(Math.max(...allX)-Math.min(...allX))*A*H/2,base=(.5-rows.at(-1)[0])*H;
    const frontHeight=(rows.at(-1)[0]-rows[0][0])*H,depth=part.depth*D*H,rz=part.sittingFoot?frontHeight/2:depth/2,rise=part.sittingFoot?depth:frontHeight,cx=(x-.5)*A*H,N=part.softHeel?26:18,tag='K'+(i+1);
    const crown=part.sittingFoot?.15:.28,tilt=part.sittingFoot?.04:.09;
    const padded=part.sittingFoot&&ctx.model.geometryRevision>=3;
    // The front-facing paw turns through an elliptical cap before it meets the upper.
    // Seat its perimeter toward the ankle to retain the toe depth of the side drawing.
    const padRise=padded?Math.min(depth*.24,rx*.45,rz*.44):0,rimSetback=padRise*.84;
    const shift=((part.mount?.at[0]??x)-x)*A*H*.65;
    const shape=(ang,t)=>{const s=part.softHeel?.95-.25*t+.16*Math.sin(Math.PI*t):1-.31*t+.055*Math.sin(Math.PI*t),co=Math.cos(ang);
      return [cx+shift*t+rx*s*Math.sin(ang),base+rimSetback*(1-t)+rise*(1-crown-tilt*co)*t,z+rz*s*co-rz*(part.heelSet||0)*t]};
    const sides=[-1,1].map((sign,k)=>{
      const xyz=[],xy=[],faces=[],B=[],U=[],T=[],E=[];let run=0,prev;
      for(let j=0;j<=N;j++){
        const ang=sign*j*Math.PI/N,mid=shape(ang,.5);if(j)run+=dist(prev,mid);prev=mid;
        for(let s=0;s<=4;s++){
          const t=s/4,idx=xyz.length,q=shape(ang,t);xyz.push(q);xy.push([run,dist(q,shape(ang,0))]);
          if(!s)B.push(idx);if(s===4)U.push(idx);if(!j)T.push(idx);if(j===N)E.push(idx);
          if(j&&s){const a=idx-5;faces.push([a-1,idx-1,a],[idx-1,idx,a])}
        }
      }
      if(sign<0)faces.forEach(f=>f.reverse());
      return {name:part.name+' · '+part.panelNames[k+1],color:part.color,tex:null,xyz,xy,faces,
        rings:[B.concat(E.slice(1),U.slice(0,-1).reverse(),T.slice(1,-1).reverse())],
        edges:[edge(tag+'-S'+(k+1),B),edge(tag+'-V'+(k+1),U),edge(tag+'-T',T),edge(tag+'-H',E)],nap:[xy[T[0]],xy[E[0]]]};
    });
    const ring=Array.from({length:2*N},(_,i)=>i);
    function cap(vamp){
      const radii=vamp?[1,.78,.52,.28]:padded?Array.from({length:8},(_,k)=>Math.cos(k*Math.PI/16)):[1];
      const xyz=[],xy=[],faces=[],heelZ=vamp?z-rz*(part.heelSet||0):z;let last;
      for(const r of radii){const band=[];
        for(const k of ring){const a=-k*Math.PI/N,q=shape(a,vamp?1:0);
          const elevation=vamp?base+rise*(1-crown*r*r-tilt*r*Math.cos(a)):base+rimSetback-padRise*Math.sqrt(Math.max(0,1-r*r));
          const pt=[cx+(vamp?shift:0)+(q[0]-cx-(vamp?shift:0))*r,elevation,heelZ+(q[2]-heelZ)*r];
          band.push(xyz.length);xyz.push(pt);xy.push([pt[0],pt[2]]);
        }
        if(last)for(const q of ring){const n=(q+1)%(2*N);faces.push([last[q],last[n],band[q]],[band[q],last[n],band[n]])}
        last=band;
      }
      const idx=xyz.length,top=[cx+(vamp?shift:0),base+(vamp?rise:rimSetback-padRise),heelZ];xyz.push(top);xy.push([top[0],top[2]]);
      for(const k of ring)faces.push([last[k],last[(k+1)%(2*N)],idx]);if(!vamp)faces.forEach(f=>f.reverse());
      const edgeTag=vamp?'-V':'-S';
      return {name:part.name+' · '+(vamp?(part.panelNames[3]||'中央脚背插片'):part.panelNames[0]),color:part.color,xyz,xy,faces,rings:[ring],tex:null,paddedSole:!vamp&&padded,
        edges:[edge(tag+edgeTag+'1',ring.slice(0,N+1)),edge(tag+edgeTag+'2',[0,...ring.slice(N+1).reverse(),N])],nap:[xy[0],xy[N]]};
    }
    const made=[cap(false),...sides,cap(true)];
    if(part.sittingFoot)for(const p of made)p.xyz=p.xyz.map(([xx,yy,zz])=>[xx,base+rz+zz-z,z+depth/2-(yy-base)]);
    return made;
  }
  function collarBand(ctx,p,i){
    const {H,A,D}=ctx,rows=p.rows,n=44,m=12,tag='K'+(i+1),xs=rows.flatMap(r=>r.slice(1,3));
    const cx=((Math.min(...xs)+Math.max(...xs))*.5-.5)*A*H,cy=(.5-(rows[0][0]+rows.at(-1)[0])*.5)*H;
    const ry=(rows.at(-1)[0]-rows[0][0])*H*.52,r=ry*.74,rx=(Math.max(...xs)-Math.min(...xs))*A*H/2-r,rz=p.depth*D*H/2-r;
    const xyz=[],xy=[],faces=[],F=[],B=[],S=[],T=[],arc=[0],tube=[0];
    const tor=(u,v)=>[cx+(rx+r*Math.cos(v))*Math.sin(u),cy+ry*Math.sin(v),(p.z*H)+(rz+r*Math.cos(v))*Math.cos(u)];
    const angles=Array.from({length:n+1},(_,j)=>Math.PI+2*Math.PI*j/n);
    for(let j=1;j<=n;j++)arc.push(arc.at(-1)+dist(tor(angles[j-1],Math.PI/2),tor(angles[j],Math.PI/2)));
    for(let k=1;k<=m;k++)tube.push(tube.at(-1)+dist(tor(Math.PI,Math.PI+2*Math.PI*(k-1)/m),tor(Math.PI,Math.PI+2*Math.PI*k/m)));
    for(let j=0;j<=n;j++)for(let k=0;k<=m;k++){
      const a=xyz.length;xyz.push(tor(angles[j],Math.PI+2*Math.PI*k/m));xy.push([arc[j],tube[k]]);
      if(!k)F.push(a);if(k===m)B.push(a);if(!j)S.push(a);if(j===n)T.push(a);
      if(j&&k){const b=a-m-1;faces.push([b-1,a-1,b],[a-1,a,b])}
    }
    return [{name:p.name+' · '+p.panelNames[0],color:p.color,cloth:true,tex:null,xyz,xy,faces,rings:[F.concat(T.slice(1),B.slice(0,-1).reverse(),S.slice(1,-1).reverse())],
      edges:[edge(tag+'-R',F),edge(tag+'-R',B),edge(tag+'-J',S),edge(tag+'-J',T)],nap:[xy[F[0]],xy[F.at(-1)]]}];
  }
  function nearestOnSegment(p,a,b){
    const delta=b.map((v,k)=>v-a[k]),sq=delta.reduce((s,v)=>s+v*v,0);
    const f=sq?Math.max(0,Math.min(1,delta.reduce((s,v,k)=>s+(p[k]-a[k])*v,0)/sq)):0;
    const point=lerp(a,b,f);return {point,f,d:dist(point,p)};
  }
  function interiorTriangulation(ring) {
    const n=ring.length,points=ring.slice(),outline=Array.from({length:n},(_,i)=>i);
    const faces=THREE.ShapeUtils.triangulateShape(ring.map(p=>new THREE.Vector2(...p)),[]);
    const spacing=Math.sqrt(Math.abs(area(ring)))/11;
    const xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
    const oriented=(a,b,c)=>cross(points[a],points[b],points[c])>0?[a,b,c]:[a,c,b];
    for(let row=0,y=minY+spacing*.48;y<maxY;y+=spacing*.86,row++){
      for(let x=minX+(row%2?.73:.23)*spacing;x<maxX;x+=spacing){
        const pt=[x,y];if(outline.some(i=>nearestOnSegment(pt,ring[i],ring[(i+1)%n]).d<spacing*.48))continue;
        const which=faces.findIndex(([a,b,c])=>{const turns=[cross(points[a],points[b],pt),cross(points[b],points[c],pt),cross(points[c],points[a],pt)];return turns.every(s=>s>1e-8)||turns.every(s=>s< -1e-8)});
        if(which<0)continue;
        const [a,b,c]=faces[which],v=points.length;points.push(pt);
        faces[which]=oriented(a,b,v);faces.push(oriented(b,c,v),oriented(c,a,v));
      }
    }
    // Keep prescribed outline edges, and flip interior edges until their opposite angle sum is <= pi.
    // The reflected front and back subsequently use this exact same mesh.
    for(let pass=0;pass<70;pass++){
      const byEdge=new Map(),touched=new Set();let changes=0;
      for(let i=0;i<faces.length;i++)for(let j=0;j<3;j++){
        if(touched.has(i))break;
        const a=faces[i][j],b=faces[i][(j+1)%3],c=faces[i][(j+2)%3],key=a<b?a*n+'-'+b:b*n+'-'+a;
        const other=byEdge.get(key);if(!other){byEdge.set(key,[i,c]);continue}
        const [oi,d]=other;if(touched.has(oi))continue;
        const A=points[a],B=points[b],C=points[c],D=points[d];
        if(cross(C,D,A)*cross(C,D,B)>=-1e-10)continue;
        const cot=(p)=>((A[0]-p[0])*(B[0]-p[0])+(A[1]-p[1])*(B[1]-p[1]))/Math.abs(cross(p,A,B));
        if(cot(C)+cot(D)>=-1e-7)continue;
        faces[i]=oriented(c,d,a);faces[oi]=oriented(d,c,b);touched.add(i);touched.add(oi);changes++;
      }
      if(!changes)break;
    }
    return {points,faces:faces.map(f=>oriented(...f))};
  }
  function roundedRim(ring) {
    return ring.flatMap((a,j)=>{
      const prev=around(ring,j-1),b=around(ring,j+1),next=around(ring,j+2);
      return [a,a.map((v,k)=>(9*(v+b[k])-prev[k]-next[k])/16)];
    });
  }
  function twoLobes(ctx,part,i,ring) {
    const centre=average(ring),bands=8,n=ring.length,mid=n/2,tag='K'+(i+1),rz=ctx.H*ctx.D*part.depth/2;
    return [1,-1].map((sign,side)=>{
      const xyz=[],xy=[],faces=[],rim=ring.map((_,k)=>k),cx=centre[0],cy=centre[1],cz=part.z*ctx.H;
      for(let j=0;j<bands;j++){
        const theta=(bands-j)*Math.PI/(2*bands),r=Math.sin(theta),flat=Math.SQRT2*Math.sin(theta/2);
        for(let k=0;k<n;k++){
          const dx=ring[k][0]-cx,dy=ring[k][1]-cy;
          xyz.push([cx+dx*r,cy+dy*r,cz+(j?sign*rz*Math.cos(theta):0)]);xy.push([sign*dx*flat,dy*flat]);
          if(j){const a=(j-1)*n+k,b=(j-1)*n+(k+1)%n;faces.push([a,b,a+n],[b,b+n,a+n])}
        }
      }
      const apex=xyz.length;xyz.push([cx,cy,cz+sign*rz]);xy.push([0,0]);
      for(let k=0;k<n;k++)faces.push([apex-n+k,apex-n+(k+1)%n,apex]);
      if(sign<0)faces.forEach(f=>f.reverse());
      const top=rim.reduce((a,b)=>ring[a][1]>ring[b][1]?a:b),bottom=rim.reduce((a,b)=>ring[a][1]<ring[b][1]?a:b);
      return {name:part.name+' · '+part.panelNames[side],color:part.color,tex:sign>0?'front':'back',analyticCap:true,xyz,xy,faces,rings:[rim],
        edges:[edge(tag+'-1',rim.slice(0,mid+1)),edge(tag+'-2',rim.slice(mid).concat(rim[0]))],nap:[xy[top],xy[bottom]]};
    });
  }
  function sweptPanels(ctx,part,i){
    const {H,A,D}=ctx,spec=part.sweep,tag='K'+(i+1);
    const outline=orientation(smooth(part.loop,part.smooth??1).map(([u,v])=>[(u-.5)*A*H,(.5-v)*H]),true);
    const goal=([u,v])=>[(u-.5)*A*H,(.5-v)*H];
    const closest=v=>outline.reduce((best,q,k)=>dist(q,goal(v))<dist(outline[best],goal(v))?k:best,0);
    const start=closest(spec.ends[0]),end=closest(spec.ends[1]);
    function rail(sign){const r=[outline[start]];let at=start;
      while(at!==end){at=(at+sign+outline.length)%outline.length;r.push(outline[at])}return r;}
    let outer=rail(1),inner=rail(-1);
    if(spec.inside&&Math.min(...outer.map(p=>dist(p,goal(spec.inside))))<Math.min(...inner.map(p=>dist(p,goal(spec.inside)))))[outer,inner]=[inner,outer];
    const count=spec.stations||36,crossCount=16,lined=part.construction==='lined-crescent';
    const mats=[part.color,part.color],z0=part.z*H,d=part.depth*D*H/2;
    const sections=Array.from({length:count+1},(_,j)=>{
      const t=j/count,left=interpolatePath(outer,t),right=interpolatePath(inner,t);
      const width=dist(left,right),arc=Math.sin(Math.PI*t);
      const rz=d*Math.tanh(width/(2*d)*1.5)/Math.tanh(1.5),lip=lined?Math.min(width*.21,d*.57)*Math.pow(arc,.68):0;
      return {left,right,rz,lip,width};
    });
    const caps=[1,-1].map((sign,side)=>{
      const xyz=[],xy=[],faces=[],L=[],R=[],sectionRows=[];let prev=[];
      for(const [j,s] of sections.entries()){
        const idx=[],pole=j===0||j===count,n=pole?1:crossCount+1;
        for(let k=0;k<n;k++){
          const a=pole?0:Math.PI*k/crossCount,t=.5*(1-Math.cos(a));
          const inset=s.width?Math.min(s.width*.45,H*(spec.aperture||.022)*Math.sin(j*Math.PI/count)**.75)/s.width:0;
          const bias=lined&&sign>0?inset*Math.pow(t,2.2):0;
          const flat=lerp(s.left,s.right,t-bias),z=z0+sign*(s.rz*Math.sin(a)+s.lip*Math.pow(t,3));
          idx.push(xyz.length);xyz.push([flat[0],flat[1],z]);xy.push([sign*flat[0],flat[1]]);
        }
        if(prev.length===1){for(let k=0;k+1<idx.length;k++)faces.push([prev[0],idx[k],idx[k+1]])}
        else if(prev.length&&pole){for(let k=0;k+1<prev.length;k++)faces.push([prev[k],idx[0],prev[k+1]])}
        else if(prev.length){for(let k=0;k+1<prev.length;k++)faces.push([prev[k],idx[k],prev[k+1]],[prev[k+1],idx[k],idx[k+1]])}
        L.push(idx[0]);R.push(idx.at(-1));sectionRows.push(idx);prev=idx;
      }
      if(faces.reduce((sum,f)=>sum+cross(...f.map(k=>xyz[k])),0)*sign<0)faces.forEach(f=>f.reverse());
      return {name:part.name+' · '+part.panelNames[side],color:mats[side],tex:side?'back':'front',xyz,xy,faces,sectionRows,swept:true,
        rings:[L.concat(R.slice(1,-1).reverse())],edges:[edge(tag+(lined?'-2':'-1'),L),edge(tag+(lined?(side?'-L2':'-L1'):'-2'),R)],nap:[xy[L[0]],xy[L.at(-1)]]};
    });
    if(lined){
      const xyz=[],F=[],B=[],faces=[];
      for(let j=0;j<=count;j++){
        F.push(xyz.length);xyz.push(caps[0].xyz[caps[0].edges[1].idx[j]]);
        if(j===0||j===count)B.push(F[j]);else{B.push(xyz.length);xyz.push(caps[1].xyz[caps[1].edges[1].idx[j]])}
        if(j){if(F[j-1]!==B[j-1])faces.push([F[j-1],B[j-1],F[j]]);if(F[j]!==B[j])faces.push([F[j],B[j-1],B[j]])}
      }
      const xy=unfold(xyz);
      caps.push({name:part.name+' · '+part.panelNames[2],color:part.liningColor,material:'藏蓝短毛绒内衬',tex:null,
        xyz,xy,faces,intrinsicStrip:true,rings:[F.concat(B.slice(1,-1).reverse())],edges:[edge(tag+'-L1',F),edge(tag+'-L2',B)],nap:[xy[0],xy.at(-1)]});
    }
    return caps;
  }
  function pairedShape(ctx,part,i) {
    const {H,A,D}=ctx,tag='K'+(i+1),z=part.z*H;
    const uv=part.rows?part.rows.map(r=>[r[1],r[0]]).concat(part.rows.slice(1,-1).reverse().map(r=>[r[2],r[0]])):smooth(part.loop,part.smooth||0);
    const source=orientation(uv.map(([u,v])=>[(u-.5)*H*A,(.5-v)*H]),true);
    const ring=part.roundLobes||part.roundRim?roundedRim(source):source,n=ring.length;
    if(part.roundLobes)return twoLobes(ctx,part,i,ring);
    const {points:xy,faces}=interiorTriangulation(ring),rim=Array.from({length:n},(_,k)=>k);
    const near=xy.map(q=>{
      let best={d:Infinity};
      for(const k of rim){const v=nearestOnSegment(q,ring[k],ring[(k+1)%n]);if(v.d<best.d)best={...v,k}}
      return best;
    });
    const maxDist=Math.max(...near.map(m=>m.d)),depth=part.depth*D*H;
    const fetchAt=(uv)=>{const goal=[(uv[0]-.5)*H*A,(.5-uv[1])*H];return rim.reduce((a,k)=>dist(ring[k],goal)<dist(ring[a],goal)?k:a)};
    function route(a,b){const out=[a];while(out.at(-1)!==b&&out.length<=n)out.push((out.at(-1)+1)%n);return out}
    const lining=part.construction==='lined-crescent',fold=part.construction==='fold-ear';
    const lip=lining?part.lip.map(fetchAt):null;
    let first=lining?route(lip[0],lip[2]):rim.slice(0,Math.floor(n/2)+1);
    if(lining&&!first.includes(lip[1]))first=route(lip[2],lip[0]);
    const second=route(first.at(-1),first[0]),lipDistance=[0],openingWidth=new Array(n).fill(0);
    if(lining){
      for(let k=1;k<first.length;k++)lipDistance.push(lipDistance.at(-1)+dist(ring[first[k-1]],ring[first[k]]));
      const amplitude=Math.min(depth*.37,lipDistance.at(-1)*.24);
      first.forEach((v,k)=>{openingWidth[v]=amplitude*Math.sin(Math.PI*lipDistance[k]/lipDistance.at(-1))});
    }
    const widthAt=({k,f,d})=>(openingWidth[k]*(1-f)+openingWidth[(k+1)%n]*f)*Math.exp(-d/Math.max(1,depth*.48));
    const depthAt=(j,sgn)=>{
      const t=maxDist?Math.min(1,near[j].d/maxDist):0;
      let height=Math.sin(Math.PI*t/2)*depth*(lining?.26:.5);
      if(fold&&sgn>0){
        height=part.shapePose?depth*((part.depth>.1?.25:.14)*Math.sin(Math.PI*t/1.08)+.055*t):
          height*(.10+1.65*Math.exp(-Math.pow((t-.34)/.27,2)));
      }
      return z+sgn*(height+(lining?widthAt(near[j]):0));
    };
    const materialNames=part.panelNames;
    const result=[1,-1].map((sgn,j)=>{
      const flat=xy.map(([x,y])=>[sgn*x,y]),bottom=rim.reduce((a,k)=>flat[k][1]<flat[a][1]?k:a,0),top=rim.reduce((a,k)=>flat[k][1]>flat[a][1]?k:a,0);
      const surface=xy.map(([x,y],k)=>{
        const facing=sgn<0?part.lipRoll:-(part.facingSet||0);
        if(facing){
          const foot=near[k],a=ring[foot.k],b=ring[(foot.k+1)%n],length=dist(a,b),inset=widthAt(foot)*facing*H/(depth*.37);
          if(length){x+=(b[1]-a[1])*inset/length;y-=(b[0]-a[0])*inset/length}
        }
        return [x,y,depthAt(k,sgn)];
      });
      return {name:part.name+' · '+materialNames[j],color:part.color,tex:sgn>0?'front':'back',
        xyz:surface,xy:flat,faces:faces.map(t=>sgn>0?t.slice():t.slice().reverse()),rings:[rim],nap:[flat[top],flat[bottom]],
        edges:[edge(tag+(lining?(j?'-L2':'-L1'):'-1'),first),edge(tag+'-2',second)]};
    });
    if(lining){
      const xyz=[],flat=[],F=[],B=[],tris=[];let along=0;
      first.forEach((v,k)=>{
        const w=openingWidth[v],last=k===first.length-1;
        if(k){const step=lipDistance[k]-lipDistance[k-1],dW=w-openingWidth[first[k-1]];along+=Math.sqrt(Math.max(0,step*step-dW*dW))}
        F.push(xyz.length);xyz.push(result[0].xyz[v]);flat.push([along,w]);
        if(k===0||last)B.push(F.at(-1));else {B.push(xyz.length);xyz.push(result[1].xyz[v]);flat.push([along,-w])}
        if(k){if(F[k-1]!==B[k-1])tris.push([F[k-1],B[k-1],F[k]]);if(F[k]!==B[k])tris.push([F[k],B[k-1],B[k]])}
      });
      const net=unfold(xyz);
      result.push({name:part.name+' · '+materialNames[2],color:part.liningColor,tex:null,xyz,xy:net,faces:tris,intrinsicStrip:true,
        rings:[F.concat(B.slice(1,-1).reverse())],edges:[edge(tag+'-L1',F),edge(tag+'-L2',B)],nap:[net[0],net.at(-1)],material:'藏蓝短毛绒内衬'});
    }
    return result;
  }
  function designedPanels(ctx,part,i) {
    if(part.socoForm&&globalThis.SocoPatterns?.formedPanels){
      const surface=SocoPatterns.formedPanels(ctx,part,i,{clothPanel,shapingDarts});
      if(surface)return surface;
    }
    if(part.sweep&&part.loop)return sweptPanels(ctx,part,i);
    if(part.construction==='tank-shell'&&globalThis.SocoPatterns?.tankPanels)return SocoPatterns.tankPanels(ctx,part,i);
    if(part.construction==='soft-disc'&&globalThis.SocoPatterns?.foodPanels)return SocoPatterns.foodPanels(ctx,part,i);
    if(part.construction==='front-back-sides'&&part.rows)return tailoredCase(ctx,part,i);
    if(part.construction==='sole-upper'&&part.rows)return shoe(ctx,part,i);
    if(part.construction==='collar-band'&&part.rows)return collarBand(ctx,part,i);
    if(['paired','fold-ear','lined-crescent'].includes(part.construction)&&!part.holes?.length)return pairedShape(ctx,part,i);
    return part.kind==='loft'?gores(ctx,part,i):part.kind==='pouch'?pouch(ctx,part,i):shells(ctx,part,i);
  }
  function sectionAt(stations,v){
    if(v<=stations[0][0])return stations[0];
    for(let j=1;j<stations.length;j++)if(v<=stations[j][0]){
      const a=stations[j-1],b=stations[j];return lerp(a,b,(v-a[0])/(b[0]-a[0]));
    }
    return stations.at(-1);
  }
  function formPanels(ctx,part,panels) {
    const {H,A,D}=ctx,pose=part.shapePose||{},registration=ctx.model.registration;
    let yaw;
    if(pose.yaw!=null){
      const all=panels.flatMap(p=>p.xyz),bounds=vals=>[Math.min(...vals),Math.max(...vals)],bx=bounds(all.map(p=>p[0]));
      const cx=(bx[0]+bx[1])/2,cz=part.z*H,angle=pose.yaw*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
      const turn=([x,y,z])=>[(x-cx)*c+(z-cz)*s,y,-(x-cx)*s+(z-cz)*c];
      const rotated=all.map(turn),ux=bounds(rotated.map(p=>p[0])),uz=bounds(rotated.map(p=>p[2]));
      yaw=pt=>{const [x,y,z]=turn(pt);return [bx[0]+(x-ux[0])*(bx[1]-bx[0])/(ux[1]-ux[0]),y,
        H*(pose.z+D*pose.depth*((z-uz[0])/(uz[1]-uz[0])-.5))]};
    }
    for(const p of panels){
      p.formFitted=true;
      p.xyz=p.xyz.map(pt=>{
        let [x,y,z]=yaw?yaw(pt):pt;
        if(part.seatLean){
          const middle=(part.rows[0][0]+part.rows.at(-1)[0])/2;
          x+=part.seatLean*(y-(.5-middle)*H);
        }
        const u=x/(A*H)+.5,v=.5-y/H;
        if(pose.spine)z+=(sectionAt(pose.spine,v)[1]-part.z)*H;
        if(pose.anchor)z+=((pose.zFromX||0)*(u-pose.anchor[0])+(pose.zFromY||0)*(v-pose.anchor[1]))*H*D;
        if(registration){
          const sample=part.roundLobes?(part.rows[0][0]+part.rows.at(-1)[0])/2:v;
          const station=sectionAt(registration,sample);
          x=x*station[1]+station[2]*H;
          z=z*station[3]+station[4]*H*D;
        }
        if(part.depthProfile){
          const station=sectionAt(part.depthProfile,v);
          z=z*station[1]+station[2]*H*D;
        }
        if(part.backDome!=null){
          const s=Math.max(0,Math.min(1,(-z/(H*D)-.012)/.11)),mix=.82*s*s*(3-2*s);
          const radius=Math.max(0,1-Math.pow((u-.50)/.52,2)-Math.pow((v-.31)/.31,2));
          z=z*(1-mix)+H*D*(part.backDome-.211*Math.sqrt(radius))*mix;
          if(part.rearHem){
            const lower=Math.max(0,Math.min(1,(v-.34)/.19)),side=Math.exp(-Math.pow((u-.20)/.32,2));
            y-=H*.069*lower*lower*(3-2*lower)*side*s;
          }
        }
        if(ctx.model.finishProfile){
          const station=sectionAt(ctx.model.finishProfile,.5-y/H);
          x=x*station[1]+station[2]*H;z=z*station[3]+station[4]*H*D;
        }
        return [x,y,z];
      });
      if(part.construction==='sole-upper'&&p===panels[0]){
        // Standing soles stay in their XZ plane. Seated paw pads project onto the XY
        // plane, so any measured bow is accounted for in the flat net below.
        p.xy=p.xyz.map(q=>[q[0],q[part.sittingFoot?1:2]]);
        p.nap=[p.xy[p.rings[0][0]],p.xy[p.rings[0][Math.floor(p.rings[0].length/2)]]];
      }
      if(p.intrinsicStrip){p.xy=unfold(p.xyz);p.nap=[p.xy[0],p.xy.at(-1)]}
      if(p.analyticCap){
        // An azimuthal equal-area net preserves the smooth two-piece crown and shares its
        // true equatorial stitch length with its mate. Use each finished 3D lobe's area.
        const station=registration?sectionAt(registration,(part.rows[0][0]+part.rows.at(-1)[0])/2):null;
        if(station)for(const q of p.xy)q[0]*=station[1];
        fitNetArea(p);
      }
    }
  }
  function conformalStart(panel,sgn) {
    const {xy,xyz}=panel,n=xy.length,N=2*n,terms=[];
    const diag=new Float64Array(N),v=new Float64Array(N),fixed=new Uint8Array(N);
    for(let i=0;i<n;i++){v[i]=xy[i][0];v[n+i]=xy[i][1]}
    const rim=panel.rings[0],far=(p)=>rim.reduce((best,k)=>dist(xyz[p],xyz[k])>dist(xyz[p],xyz[best])?k:best,rim[0]);
    const a=far(rim[0]),b=far(a);for(const k of [a,b])fixed[k]=fixed[k+n]=1;
    for(const ids of panel.faces){
      const [a,b,c]=ids,u=dist(xyz[a],xyz[b]),v=dist(xyz[a],xyz[c]),w=dist(xyz[b],xyz[c]);
      const x=(u*u+v*v-w*w)/(2*u),h=sgn*Math.sqrt(Math.max(0,v*v-x*x)),norm=Math.sqrt(Math.abs(u*h));
      if(norm<1e-8)continue;
      const A=[-h/norm,h/norm,0],B=[(x-u)/norm,-x/norm,u/norm];
      for(let j=0;j<3;j++){const d=A[j]*A[j]+B[j]*B[j];diag[ids[j]]+=d;diag[ids[j]+n]+=d}
      terms.push({ids,A,B});
    }
    function mul(source,dst){
      dst.fill(0);
      for(const {ids,A,B} of terms){let s=0,t=0;
        for(let j=0;j<3;j++){const i=ids[j];s+=A[j]*source[i]-B[j]*source[n+i];t+=B[j]*source[i]+A[j]*source[n+i]}
        for(let j=0;j<3;j++){const i=ids[j];dst[i]+=A[j]*s+B[j]*t;dst[n+i]+=-B[j]*s+A[j]*t}
      }
      for(let i=0;i<N;i++)if(fixed[i])dst[i]=0;
    }
    const r=new Float64Array(N),p=new Float64Array(N),Ap=new Float64Array(N);mul(v,r);let rz=0;
    for(let i=0;i<N;i++){r[i]=-r[i];p[i]=r[i]/(diag[i]||1);rz+=r[i]*p[i]}
    const initial=rz;
    for(let it=0;it<Math.min(N,350)&&rz>Math.max(1e-18,initial*1e-19);it++){
      mul(p,Ap);let den=0;
      for(let i=0;i<N;i++)den+=p[i]*Ap[i];
      if(den<1e-20)break;
      const step=rz/den;let next=0;
      for(let i=0;i<N;i++){v[i]+=step*p[i];r[i]-=step*Ap[i];next+=r[i]*r[i]/(diag[i]||1)}
      const beta=next/rz;
      for(let i=0;i<N;i++)p[i]=r[i]/(diag[i]||1)+beta*p[i];
      rz=next;
    }
    if(!v.every(Number.isFinite))return;
    for(let i=0;i<n;i++){xy[i][0]=v[i];xy[i][1]=v[i+n]}
  }
  function fitNetArea(panel) {
      const {xy,xyz}=panel;
      let area2=0,area3=0;
      for(const [a,b,c] of panel.faces){
        area2+=Math.abs(cross(xy[a],xy[b],xy[c]));
        const u=xyz[b].map((v,j)=>v-xyz[a][j]),v=xyz[c].map((w,j)=>w-xyz[a][j]);
        area3+=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);
      }
      const scale=Math.sqrt(area3/area2);
      if(Number.isFinite(scale))for(const q of xy){q[0]*=scale;q[1]*=scale}
  }
  function structuredNet(panel){
    const rows=panel.sectionRows,xyz=panel.xyz;
    if(!rows||rows.flat().length!==xyz.length)return;
    const centers=[],width=[],portion=[],directions=[],steps=[];
    for(const row of rows){
      const left=xyz[row[0]],right=xyz[row.at(-1)],center=lerp(left,right,.5);
      const lens=[0];for(let j=1;j<row.length;j++)lens.push(lens.at(-1)+dist(xyz[row[j]],xyz[row[j-1]]));
      centers.push(center);width.push(lens.at(-1));portion.push(lens.map(l=>lens.at(-1)?l/lens.at(-1):.5));
    }
    const n=rows.length;
    for(let j=1;j<n;j++){
      const c=centers[j],b=centers[j-1],direction=Math.atan2(c[1]-b[1],c[0]-b[0]);
      let turn=direction;
      if(directions.length){while(turn-directions.at(-1)>Math.PI)turn-=2*Math.PI;while(turn-directions.at(-1)<-Math.PI)turn+=2*Math.PI}
      directions.push(turn);
      const m=Math.max(rows[j].length,rows[j-1].length);let axial=0;
      for(let k=0;k<m;k++){
        const right=rows[j].length===1?0:k,left=rows[j-1].length===1?0:k;
        const transverse=(portion[j][right]-.5)*width[j]-(portion[j-1][left]-.5)*width[j-1];
        const ds=dist(xyz[rows[j][right]],xyz[rows[j-1][left]]);
        axial+=Math.sqrt(Math.max(ds*ds*.04,ds*ds-transverse*transverse*.73));
      }
      steps.push(Math.max(dist(c,b),axial/m));
    }
    const mid=Math.floor(n/2),q=xyz[rows[mid].at(-1)],p=xyz[rows[mid][0]],t=directions[mid];
    const sign=(-Math.sin(t)*(q[0]-p[0])+Math.cos(t)*(q[1]-p[1]))>=0?1:-1;
    const keep=panel.xy.map(p=>p.slice());let best=null,score=Infinity;
    function choose(){
      const triangles=panel.faces.map(f=>cross(...f.map(i=>panel.xy[i]))),sgn=Math.sign(triangles.reduce((a,b)=>a+b,0));
      if(triangles.some(v=>sgn*v<=1.e-9))return;
      const m=stretchMetrics(panel),cost=m.p95Pct+Math.abs(m.meanPct)*.12+Math.log1p(m.peakPct)*14;
      if(cost<score){score=cost;best=panel.xy.map(q=>q.slice())}
    }
    choose();
    for(const bend of [.96,.74,.48,0]){
      let x=0,y=0;
      for(let j=0;j<n;j++){
        if(j){const a=directions[0]+bend*(directions[j-1]-directions[0]);x+=steps[j-1]*Math.cos(a);y+=steps[j-1]*Math.sin(a)}
        const heading=!j?directions[0]:j===n-1?directions.at(-1):(directions[j-1]+directions[j])/2;
        const a=directions[0]+bend*(heading-directions[0]),normal=[-Math.sin(a)*sign,Math.cos(a)*sign];
        rows[j].forEach((k,l)=>{const offset=(portion[j][l]-.5)*width[j]*.93;panel.xy[k][0]=x+normal[0]*offset;panel.xy[k][1]=y+normal[1]*offset});
      }
      fitNetArea(panel);choose();
    }
    for(let j=0;j<panel.xy.length;j++)panel.xy[j].splice(0,2,...(best||keep)[j]);
  }
  function relaxCloth(panel) {
    const {xy,xyz}=panel,sgn=Math.sign(panel.faces.reduce((s,[a,b,c])=>s+cross(xy[a],xy[b],xy[c]),0))||1;
    conformalStart(panel,sgn);
    // LSCM scale comes from its two pins; register the result to the actual fabric surface.
    if(panel.formFitted)fitNetArea(panel);
    const triangles=panel.faces.map(([a,b,c])=>{
      const u=dist(xyz[a],xyz[b]),v=dist(xyz[a],xyz[c]),w=dist(xyz[b],xyz[c]);
      const x=(u*u+v*v-w*w)/(2*u),y=sgn*Math.sqrt(Math.max(0,v*v-x*x)),cx=(u+x)/3,cy=y/3;
      return {ids:[a,b,c],rx:[-cx,u-cx,x-cx],ry:[-cy,-cy,y-cy]};
    });
    const sx=new Float64Array(xy.length),sy=new Float64Array(xy.length),weights=new Float64Array(xy.length);
    for(const t of triangles)for(const v of t.ids)weights[v]++;
    const start=xy.map(q=>q.slice());
    for(let it=0;it<125;it++){
      sx.fill(0);sy.fill(0);
      for(const {ids,rx,ry} of triangles){
        let xx=0,yy=0,cs=0,sn=0;
        for(let j=0;j<3;j++){const [x,y]=xy[ids[j]];xx+=x;yy+=y;cs+=rx[j]*x+ry[j]*y;sn+=rx[j]*y-ry[j]*x}
        xx/=3;yy/=3;const norm=Math.hypot(cs,sn)||1;cs/=norm;sn/=norm;
        for(let j=0;j<3;j++){const v=ids[j];sx[v]+=xx+cs*rx[j]-sn*ry[j];sy[v]+=yy+sn*rx[j]+cs*ry[j]}
      }
      for(let j=0;j<xy.length;j++)if(weights[j]){xy[j][0]=sx[j]/weights[j];xy[j][1]=sy[j]/weights[j]}
    }
    const finish=xy.map(q=>q.slice());
    for(const t of [1,.8,.6,.4,.2,0]){
      xy.forEach((q,i)=>{q[0]=start[i][0]*(1-t)+finish[i][0]*t;q[1]=start[i][1]*(1-t)+finish[i][1]*t});
      if(panel.faces.every(([a,b,c])=>sgn*cross(xy[a],xy[b],xy[c])>1e-9))break;
    }
  }
  function balanceSeams(panels,part) {
    // The equal lengths that matter at the sewing machine are the two *flat* stitch lines.
    // Reserve the stuffed 3D surface for checking material strain after the pair has been walked.
    const byId=new Map(),targets=new Map(panels.map(p=>[p,[]]));
    for(const p of panels)for(const e of p.edges){if(!byId.has(e.id))byId.set(e.id,[]);byId.get(e.id).push({p,e})}
    for(const pair of byId.values()){
      if(pair.length!==2)continue;
      const [a,b]=pair;if(a.e.idx.length!==b.e.idx.length)continue;
      for(let j=1;j<a.e.idx.length;j++){
        const sides=pair.map(({p,e})=>[e.idx[j-1],e.idx[j],dist(p.xy[e.idx[j-1]],p.xy[e.idx[j]])]);
        let length=a.p.intrinsicStrip?sides[0][2]:b.p.intrinsicStrip?sides[1][2]:part.construction==='sole-upper'&&a.p===panels[0]?sides[0][2]:(sides[0][2]+sides[1][2])/2;
        if(part.sweep?.seamForm&&!a.p.intrinsicStrip&&!b.p.intrinsicStrip){
          const physical=dist(a.p.xyz[a.e.idx[j-1]],a.p.xyz[a.e.idx[j]]);
          length+=part.sweep.seamForm*(physical-length);
        }
        pair.forEach(({p},k)=>targets.get(p).push([sides[k][0],sides[k][1],length]));
      }
    }
    for(const p of panels){
      if(p.intrinsicStrip||(part.construction==='sole-upper'&&p===panels[0]))continue;
      const original=p.xy.map(q=>q.slice()),bound=targets.get(p),fixed=new Set(p.rings.flat());
      const maxPasses=p.formFitted?1600:420;
      for(let pass=0;pass<maxPasses;pass++){
        let max=0;
        for(let k=0;k<bound.length;k++){
          const [a,b,len]=bound[pass%2?k:bound.length-k-1],q=p.xy[a],r=p.xy[b],dx=r[0]-q[0],dy=r[1]-q[1],d=Math.hypot(dx,dy);
          if(d<1e-12)continue;const f=(d-len)/(2*d);max=Math.max(max,Math.abs(d-len));q[0]+=dx*f;q[1]+=dy*f;r[0]-=dx*f;r[1]-=dy*f;
        }
        if(max<.00002)break;
      }
      const around=p.xy.map(()=>new Map());
      for(const f of p.faces)for(let j=0;j<3;j++){
        const a=f[j],b=f[(j+1)%3],c=f[(j+2)%3],P=original[a],Q=original[b],R=original[c];
        const ab=dist(P,Q),ac=dist(P,R);if(!ab||!ac)continue;
        const cosine=((Q[0]-P[0])*(R[0]-P[0])+(Q[1]-P[1])*(R[1]-P[1]))/(ab*ac);
        const tangent=Math.sqrt(Math.max(0,(1-cosine)/Math.max(1e-10,1+cosine)));
        around[a].set(b,(around[a].get(b)||0)+tangent/ab);around[a].set(c,(around[a].get(c)||0)+tangent/ac);
      }
      const movable=p.xy.map((q,i)=>i).filter(i=>!fixed.has(i)),delta=p.xy.map((q,i)=>q.map((v,k)=>v-original[i][k]));
      for(let pass=0;pass<110;pass++)for(const i of movable){
        let dx=0,dy=0,w=0;for(const [j,v] of around[i]){dx+=v*delta[j][0];dy+=v*delta[j][1];w+=v}
        if(w){delta[i][0]=dx/w;delta[i][1]=dy/w}
      }
      for(const i of movable){p.xy[i][0]=original[i][0]+delta[i][0];p.xy[i][1]=original[i][1]+delta[i][1]}
    }
  }
  function stretchMetrics(p) {
    let weighted=0,surface=0,max=1,weights=[],worst=-1,peakArea=0,above30=0,above60=0;
    for(const [index,[a,b,c]] of p.faces.entries()){
      const q=p.xy,det=cross(q[a],q[b],q[c]);if(Math.abs(det)<1e-9)continue;
      const x=q[b][0]-q[a][0],y=q[b][1]-q[a][1],u=q[c][0]-q[a][0],v=q[c][1]-q[a][1];
      const t=p.xyz[b].map((n,i)=>n-p.xyz[a][i]),s=p.xyz[c].map((n,i)=>n-p.xyz[a][i]);
      const j1=t.map((n,i)=>(v*n-y*s[i])/det),j2=t.map((n,i)=>(x*s[i]-u*n)/det);
      const dot=(m,n)=>m.reduce((a,v,i)=>a+v*n[i],0);
      const aa=dot(j1,j1),bb=dot(j2,j2),ab=dot(j1,j2);
      const sigma=Math.sqrt((aa+bb+Math.hypot(aa-bb,2*ab))/2), weight=Math.abs(det)/2;
      weighted+=weight*sigma;surface+=weight;if(sigma>max){max=sigma;worst=index;peakArea=weight}
      if(sigma>1.3)above30+=weight;if(sigma>1.6)above60+=weight;weights.push([sigma,weight]);
    }
    weights.sort((a,b)=>a[0]-b[0]);let total=0,p95=1;
    for(const [v,w] of weights){total+=w;p95=v;if(total>=surface*.95)break}
    return {meanPct:f3(100*(weighted/surface-1)),p95Pct:f3(100*(p95-1)),peakPct:f3(100*(max-1)),peakTriangle:worst,
      peakTriangleAreaPct:f3(100*peakArea/surface),areaAbove30Pct:f3(100*above30/surface),areaAbove60Pct:f3(100*above60/surface)};
  }
  function supportFlatTriangles(panel){
    // The outer stitch line is already walked. Improve compressed/sliver interior cells
    // without moving any point on it or changing an opposing panel's net length.
    const {xyz,xy,faces}=panel,fixed=new Set(panel.rings.flat());
    const sign=Math.sign(faces.reduce((s,[a,b,c])=>s+cross(xy[a],xy[b],xy[c]),0))||1;
    const targets=faces.map(([a,b,c])=>{
      const u=xyz[b].map((x,i)=>x-xyz[a][i]),v=xyz[c].map((x,i)=>x-xyz[a][i]);
      return .56*Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);
    });
    for(let pass=0;pass<130;pass++){
      let error=0;
      for(let j=0;j<faces.length;j++){
        const i=pass%2?j:faces.length-1-j,f=faces[i],p=f.map(k=>xy[k]),short=targets[i]-sign*cross(...p);
        if(short<.000002)continue;
        const g=p.map((_,k)=>{const a=p[(k+1)%3],b=p[(k+2)%3];return [sign*(a[1]-b[1]),sign*(b[0]-a[0])]});
        const denom=g.reduce((s,q,k)=>s+(fixed.has(f[k])?0:q[0]*q[0]+q[1]*q[1]),0);
        if(denom<1.e-10)continue;
        error=Math.max(error,short);const lambda=.78*short/denom;
        f.forEach((id,k)=>{if(!fixed.has(id)){xy[id][0]+=lambda*g[k][0];xy[id][1]+=lambda*g[k][1]}});
      }
      if(error<.00002)break;
    }
  }
  function locate(pieces,x,y) {
    let best=null;
    for(const p of pieces)for(const face of p.faces){
      const [a,b,c]=face.map(k=>p.xyz[k]),den=cross(a,b,c);
      if(Math.abs(den)<1e-9)continue;
      const v=cross(a,[x,y],c)/den,w=cross(a,b,[x,y])/den,u=1-v-w;
      if(Math.min(u,v,w)<-1e-6)continue;
      const z=u*a[2]+v*b[2]+w*c[2];if(best&&best.z>=z)continue;
      best={z,piece:p.id,xy:[0,1].map(d=>u*p.xy[face[0]][d]+v*p.xy[face[1]][d]+w*p.xy[face[2]][d]),xyz:[x,y,z]};
    }
    return best;
  }
  function anchor(child,parent){
    let best=null,delta=Infinity;
    const point=new THREE.Vector3(),near=new THREE.Vector3(),bary=new THREE.Vector3(), tri=new THREE.Triangle();
    function project(from,to,reverse){
      for(const b of to)for(const f of b.faces){
        [tri.a,tri.b,tri.c].forEach((v,i)=>v.fromArray(b.xyz[f[i]]));
        for(const a of from)for(let i=0;i<a.xyz.length;i++){
          point.fromArray(a.xyz[i]);tri.closestPointToPoint(point,near);const sq=near.distanceToSquared(point);
          if(sq>=delta)continue;
          tri.getBarycoord(near,bary);if(bary.x<-.0001||bary.y<-.0001||bary.z<-.0001)continue;
          const xy=[0,1].map(d=>bary.x*b.xy[f[0]][d]+bary.y*b.xy[f[1]][d]+bary.z*b.xy[f[2]][d]);
          delta=sq;const pair=[{piece:a.id,xy:a.xy[i],xyz:a.xyz[i]},{piece:b.id,xy,xyz:near.toArray()}];
          best=reverse?pair.reverse():pair;
        }
      }
    }
    project(child,parent,false);project(parent,child,true);
    return {ends:best,gapMm:Math.sqrt(delta)};
  }
  function studioPoint(ctx,at){return [(at[0]-.5)*ctx.A*ctx.H,(.5-at[1])*ctx.H,(at[2]||0)*ctx.H]}
  function nearEdge(panels,target) {
    let best=null;
    for(const p of panels)for(const e of p.edges){
      if(e.internal||e.dart)continue;
      let len=0;
      for(let j=1;j<e.idx.length;j++){
        const a=e.idx[j-1],b=e.idx[j],hit=nearestOnSegment(target,p.xyz[a],p.xyz[b]),step=dist(p.xy[a],p.xy[b]);
        if(!best||hit.d<best.d){best={p,e,d:hit.d,at:(len+hit.f*step)/e.length}}
        len+=step;
      }
    }
    return best;
  }
  function pointOnSeam(p,e,at) {
    const atLength=at*e.length; let sofar=0;
    for(let j=1;j<e.idx.length;j++){
      const a=e.idx[j-1],b=e.idx[j],step=dist(p.xy[a],p.xy[b]);
      if(sofar+step>=atLength-1e-8||j===e.idx.length-1){const t=step?Math.max(0,Math.min(1,(atLength-sofar)/step)):0;
        return {piece:p.id,xy:lerp(p.xy[a],p.xy[b],t),xyz:lerp(p.xyz[a],p.xyz[b],t),edge:e.id,at}}
      sofar+=step;
    }
  }
  function interval(pos,span) {const lo=Math.max(0,Math.min(1-span,pos-span/2));return [lo,lo+span]}
  function edgeGuide(near,width,axis) {
    const {p,e}=near,span=Math.min(.9,width/e.length),[lo,hi]=interval(near.at,span);
    const curve=Array.from({length:9},(_,j)=>pointOnSeam(p,e,lo+(hi-lo)*j/8));
    if(curve.at(-1).xyz.reduce((s,v,k)=>s+(v-curve[0].xyz[k])*axis[k],0)<0)curve.reverse();
    return curve;
  }
  function surfaceSampler(panels) {
    const tri=new THREE.Triangle(),probe=new THREE.Vector3(),close=new THREE.Vector3(),bary=new THREE.Vector3();
    return q=>{
      probe.fromArray(q);let best=null,delta=Infinity;
      for(const p of panels)for(const f of p.faces){
        const a=p.xyz[f[0]],b=p.xyz[f[1]],c=p.xyz[f[2]];
        let floor=0;
        for(let k=0;k<3;k++){const d=Math.max(0,Math.min(a[k],b[k],c[k])-q[k],q[k]-Math.max(a[k],b[k],c[k]));floor+=d*d}
        if(floor>delta)continue;
        tri.a.fromArray(a);tri.b.fromArray(b);tri.c.fromArray(c);tri.closestPointToPoint(probe,close);
        const sq=probe.distanceToSquared(close);if(sq>=delta)continue;
        tri.getBarycoord(close,bary);if(bary.x<-.00001||bary.y<-.00001||bary.z<-.00001)continue;
        delta=sq;best={piece:p.id,xyz:close.toArray(),xy:[0,1].map(k=>bary.x*p.xy[f[0]][k]+bary.y*p.xy[f[1]][k]+bary.z*p.xy[f[2]][k])};
      }
      return best;
    };
  }
  function stitchLength(path) {
    let total=0;
    for(let j=1;j<path.length;j++){const a=path[j-1],b=path[j],s=dist(a.xyz,b.xyz),f=dist(a.xy,b.xy);total+=a.piece===b.piece&&f<3*s+1?f:s}
    return total;
  }
  function contactCurves(child,parent,target,radius) {
    const asV=(q)=>new THREE.Vector3(...q);
    function triangles(panels){
      const list=[];
      for(const p of panels)for(const f of p.faces){
        const vs=f.map(k=>asV(p.xyz[k])),box=new THREE.Box3().setFromPoints(vs);
        if(box.distanceToPoint(target)>radius)continue;
        const tri=new THREE.Triangle(...vs),normal=tri.getNormal(new THREE.Vector3());
        if(normal.lengthSq())list.push({p,f,vs,box,tri,normal});
      }return list;
    }
    const A=triangles(child),B=triangles(parent),nodes=new Map(),segs=[],temp=new THREE.Vector3();
    const key=p=>[p.x,p.y,p.z].map(x=>Math.round(x*10000)).join('/');
    const sample=(t,pt)=>{const b=t.tri.getBarycoord(pt,new THREE.Vector3());return {piece:t.p.id,xyz:pt.toArray(),xy:[0,1].map(k=>b.x*t.p.xy[t.f[0]][k]+b.y*t.p.xy[t.f[1]][k]+b.z*t.p.xy[t.f[2]][k])}};
    for(const a of A)for(const b of B){
      if(!a.box.intersectsBox(b.box)||Math.abs(a.normal.dot(b.normal))>.9999999)continue;
      const points=[];
      function pierce(s,t){
        const dd=s.vs.map(p=>t.normal.dot(temp.subVectors(p,t.vs[0])));
        if(dd.every(v=>v>1e-6)||dd.every(v=>v< -1e-6))return;
        for(let i=0;i<3;i++){
          const j=(i+1)%3,den=dd[i]-dd[j];if(Math.abs(den)<1e-12)continue;
          const f=dd[i]/den;if(f<-.000001||f>1.000001)continue;
          const q=s.vs[i].clone().lerp(s.vs[j],Math.max(0,Math.min(1,f))),bar=t.tri.getBarycoord(q,new THREE.Vector3());
          if(Math.min(bar.x,bar.y,bar.z)>=-1e-6&&!points.some(x=>x.distanceToSquared(q)<1e-11))points.push(q);
        }
      }
      pierce(a,b);pierce(b,a);if(points.length<2)continue;
      let u=points[0],v=points[1];for(const q of points)for(const r of points)if(q.distanceToSquared(r)>u.distanceToSquared(v)){u=q;v=r}
      const len=u.distanceTo(v);if(len<.00015)continue;
      const ends=[u,v].map(q=>({key:key(q),child:sample(a,q),parent:sample(b,q)})),idx=segs.length;
      if(ends[0].key===ends[1].key)continue;
      segs.push({ends,len});
      for(const end of ends){if(!nodes.has(end.key))nodes.set(end.key,[]);nodes.get(end.key).push(idx)}
    }
    const seen=new Set(),paths=[];
    function follow(from,first){
      const out=[];let at=from,k=first;
      while(k!==undefined&&!seen.has(k)){
        seen.add(k);const seg=segs[k],a=seg.ends[0].key===at?0:1;
        out.push({start:seg.ends[a],end:seg.ends[1-a],len:seg.len});at=seg.ends[1-a].key;
        k=nodes.get(at).find(i=>!seen.has(i));
      }
      if(out.length)paths.push({segments:out,closed:out[0].start.key===out.at(-1).end.key,length:out.reduce((s,e)=>s+e.len,0)});
    }
    for(const [k,ids] of nodes)if(ids.length===1&&!seen.has(ids[0]))follow(k,ids[0]);
    for(let i=0;i<segs.length;i++)if(!seen.has(i))follow(segs[i].ends[0].key,i);
    return paths;
  }
  function intersectionGuide(ctx,meta,child,parent,center,axis,width) {
    const ring=meta.type==='ring',paths=contactCurves(child,parent,new THREE.Vector3(...center),width*(ring?2.2:1.8));
    let chosen=null;
    for(const path of paths){
      if((ring&&!path.closed)||path.length<width*(ring?1.05:.54))continue;
      let at=0,run=0,min=Infinity;
      for(const seg of path.segments){
        const hit=nearestOnSegment(center,seg.start.child.xyz,seg.end.child.xyz);
        if(hit.d<min){min=hit.d;at=run+seg.len*hit.f}run+=seg.len;
      }
      const score=min+(ring?.13*Math.abs(path.length-width*2.6):Math.max(0,width-path.length)*.7);
      if(!chosen||score<chosen.score)chosen={...path,score,at};
    }
    if(!chosen)return null;
    const length=chosen.length;
    function station(t){
      let d=chosen.closed?(t%length+length)%length:Math.max(0,Math.min(length,t));
      for(const [i,s] of chosen.segments.entries()){
        if(d<=s.len||i===chosen.segments.length-1){
          const f=Math.min(1,d/s.len),point=(side)=>({piece:s.start[side].piece,xy:lerp(s.start[side].xy,s.end[side].xy,f),xyz:lerp(s.start[side].xyz,s.end[side].xyz,f)});
          return {child:point('child'),parent:point('parent')};
        }d-=s.len;
      }
    }
    let path;
    if(ring){
      let max=-Infinity,pos=0,len=0;
      for(const s of chosen.segments){const z=s.start.child.xyz[2];if(z>max){max=z;pos=len}len+=s.len}
      const dir=station(pos+length*.05).child.xyz[0]>=station(pos-length*.05).child.xyz[0]?1:-1;
      path=Array.from({length:21},(_,i)=>station(pos+dir*length*i/20));
    }else{
      const span=Math.min(width,length*(chosen.closed?.85:.98));
      let lo=chosen.at-span/2;if(!chosen.closed)lo=Math.max(0,Math.min(length-span,lo));
      path=Array.from({length:17},(_,i)=>station(lo+span*i/16));
      if(path.at(-1).child.xyz.reduce((s,v,k)=>s+(v-path[0].child.xyz[k])*axis[k],0)<0)path.reverse();
    }
    return path;
  }
  function assemblyLine(ctx,meta,child,parent) {
    const center=studioPoint(ctx,meta.at),axis=meta.direction.map((v,k)=>k===1?-v:v),norm=Math.hypot(...axis);
    axis.forEach((v,i)=>axis[i]=v/norm);
    const width=meta.width*ctx.H,closed=meta.type==='ring';let a,b,method=meta.type;
    const contact=intersectionGuide(ctx,meta,child,parent,center,axis,width);
    if(contact){a=contact.map(q=>q.child);b=contact.map(q=>q.parent)}
    else if(closed){
      const targets=Array.from({length:20},(_,i)=>{const t=i*Math.PI/10;return [Math.sin(t)*width/2,0,Math.cos(t)*width*.31]});
      const circle=(sample,scale)=>{const arr=targets.map(v=>sample(v.map((q,k)=>q*scale+center[k])));return arr.concat(arr[0])};
      const projectA=surfaceSampler(child),projectB=surfaceSampler(parent);a=circle(projectA,1);b=circle(projectB,1);
      const desired=Math.min(stitchLength(a),stitchLength(b));
      const fit=(sample,original)=>{if(stitchLength(original)-desired<.3)return original;let lo=.35,hi=1,chosen=original;
        for(let i=0;i<7;i++){const s=(lo+hi)/2,curve=circle(sample,s),n=stitchLength(curve);if(Math.abs(n-desired)<Math.abs(stitchLength(chosen)-desired))chosen=curve;if(n<desired)lo=s;else hi=s}return chosen};
      a=fit(projectA,a);b=fit(projectB,b);
    } else {
      const edgeA=nearEdge(child,center),edgeB=nearEdge(parent,center);
      const insert=meta.type==='insert'&&edgeB.d<Math.max(width*.65,ctx.H*.027);
      if(insert){
        const length=Math.min(width,.9*edgeA.e.length,.9*edgeB.e.length);
        a=edgeGuide(edgeA,length,axis);b=edgeGuide(edgeB,length,axis);
      }else {
        if(meta.type==='insert')method='insertion-slit';
        const sample=surfaceSampler(parent);
        const segment=(scale)=>Array.from({length:9},(_,j)=>sample(center.map((v,k)=>v+axis[k]*width*scale*(j/8-.5))));
        b=segment(1);const length=Math.min(width,.9*edgeA.e.length,stitchLength(b));
        if(stitchLength(b)>length+.3){
          let lo=0,hi=1;
          for(let n=0;n<7;n++){const s=(lo+hi)/2,curve=segment(s);if(stitchLength(curve)>length)hi=s;else lo=s;b=curve}
        }
        a=edgeGuide(edgeA,Math.min(length,stitchLength(b)),axis);
      }
    }
    const correspondences=a.map((v,k)=>({child:v,parent:b[k]}));
    const childMm=stitchLength(a),parentMm=stitchLength(b);
    return {method,registration:contact?'assembled-intersection':'projected-trial',operation:meta.operation,closed,ends:[a[0],b[0]],correspondences,
      childStitchMm:f3(childMm),parentStitchMm:f3(parentMm),fitDifferenceMm:f3(Math.abs(childMm-parentMm)),
      gapMm:f3(Math.max(...correspondences.map(q=>dist(q.child.xyz,q.parent.xyz))))};
  }
  function putGuide(pieces,line,side){
    const curves=line.correspondences.map(c=>c[side]),stations=line.closed?[0,5,10,15]:[0,curves.length-1],suffix=line.closed?['F','R','B','L']:['a','b'];
    const lookup=new Map(pieces.map(p=>[p.id,p]));let strand=null,last=null;
    for(const p of curves){const piece=lookup.get(p.piece);
      if(!last||last.piece!==p.piece||dist(last.xy,p.xy)>3*dist(last.xyz,p.xyz)+1){strand={id:line.id,kind:'attachment',points:[],xyz:[]};piece.guides.push(strand)}
      strand.points.push(p.xy);strand.xyz.push(p.xyz);last=p;
    }
    stations.forEach((index,j)=>{const m=curves[index];lookup.get(m.piece).marks.push({id:line.id+suffix[j],xy:m.xy,xyz:m.xyz,role:'attachment'})});
  }
  function conformingOverlay(host,rim) {
    // Intersect each stencil triangle with the actual host triangles. An independent
    // triangulation joins points across the curved host and sinks below it between vertices.
    const stencil=THREE.ShapeUtils.triangulateShape(rim.map(p=>new THREE.Vector2(...p)),[]);
    const index=new Map(),xyz=[],xy=[],faces=[],edgeIndex=new Map();
    const orient=(a,b,c)=>cross(a,b,c);
    function clip(poly,p,q){
      const out=[];
      for(let j=0;j<poly.length;j++){
        const a=poly[j],b=poly[(j+1)%poly.length],da=orient(p,q,a),db=orient(p,q,b);
        if(da>=-1e-8)out.push(a);
        if((da>1e-8&&db < -1e-8)||(da < -1e-8&&db>1e-8))out.push(lerp(a,b,da/(da-db)));
      }
      return out;
    }
    for(const f of host.faces){
      const source=f.map(k=>host.xyz[k]),flat=f.map(k=>host.xy[k]),[a,b,c]=source,den=orient(a,b,c);
      if(Math.abs(den)<1e-7)continue;
      function vertex(point){
        const key=Math.round(point[0]*1e6)+'/'+Math.round(point[1]*1e6);
        if(index.has(key))return index.get(key);
        const second=orient(a,point,c)/den,third=orient(a,b,point)/den,first=1-second-third;
        const j=xyz.length;index.set(key,j);
        xyz.push([point[0],point[1],first*a[2]+second*b[2]+third*c[2]]);
        xy.push([0,1].map(i=>first*flat[0][i]+second*flat[1][i]+third*flat[2][i]));
        return j;
      }
      for(const tri of stencil){
        const region=orientation(tri.map(j=>rim[j]),true);
        let clipped=source.map(q=>q.slice(0,2));
        for(let j=0;j<3&&clipped.length;j++)clipped=clip(clipped,region[j],region[(j+1)%3]);
        if(clipped.length<3||Math.abs(area(clipped))<1e-7)continue;
        const ids=orientation(clipped,true).map(vertex);
        for(let j=1;j+1<ids.length;j++){
          const t=[ids[0],ids[j],ids[j+1]];
          if(orient(...t.map(k=>xyz[k]))<1e-8)continue;
          faces.push(t);
          for(let n=0;n<3;n++){const a=t[n],b=t[(n+1)%3],key=Math.min(a,b)+'/'+Math.max(a,b);
            if(edgeIndex.has(key))edgeIndex.delete(key);else edgeIndex.set(key,[a,b])}
        }
      }
    }
    const next=new Map(edgeIndex.values()),rings=[];
    while(next.size){
      const ring=[],first=next.keys().next().value;let at=first;
      do{ring.push(at);const n=next.get(at);next.delete(at);at=n}while(next.has(at)&&at!==first);
      if(at===first&&ring.length>=3)rings.push(ring);
    }
    if(!rings.length)throw Error('贴缝嵌片的缝线没有闭合。');
    rings.sort((a,b)=>Math.abs(area(b.map(k=>xyz[k])))-Math.abs(area(a.map(k=>xyz[k]))));
    return {xyz,xy,faces,ids:rings[0]};
  }
  function insetPanel(ctx,host,design,index) {
    const raw=orientation(smooth(design.loop,1).map(v=>studioPoint(ctx,v).slice(0,2)),true),center=average(raw);
    const available=pt=>locate([host],pt[0],pt[1]);
    // The drawn colour line can pass behind the head or a limb. Keep the trial overlay on its host face.
    const rim=raw.map(pt=>{if(available(pt))return pt;let lo=0,hi=1;
      for(let i=0;i<16;i++){const t=(lo+hi)/2;if(available(lerp(center,pt,t)))lo=t;else hi=t}
      return lerp(center,pt,lo*.99);
    });
    let base,xy,faces,ids,offsetNormals;
    if(host.analyticCap&&design.intrinsicRing){
      // A turned earmuff presents its own outward face to the side view. Place the
      // cream lining on a closed latitude of that cap, directly on its existing fabric.
      const n=host.rings[0].length,first=design.intrinsicRing*n;
      base=host.xyz.slice(first);xy=host.xy.slice(first).map(q=>q.slice());
      ids=Array.from({length:n},(_,i)=>i);faces=host.faces.filter(f=>f.every(i=>i>=first)).map(f=>f.map(i=>i-first));
      offsetNormals=base.map(()=>new THREE.Vector3());
      for(const f of faces){const [a,b,c]=f.map(i=>new THREE.Vector3(...base[i]));const normal=b.sub(a).cross(c.sub(a));
        for(const i of f)offsetNormals[i].add(normal)}
      offsetNormals=offsetNormals.map(v=>v.normalize().toArray());
    }else if(ctx.model.geometryRevision>=3){
      ({xyz:base,xy,faces,ids}=conformingOverlay(host,rim));
      if(ctx.model.id?.startsWith('SOCO-')&&globalThis.SocoPatterns?.insetBoundary)ids=SocoPatterns.insetBoundary(ids,xy);
    }else{
      const mesh=interiorTriangulation(rim),located=mesh.points.map(available);
      if(located.some(v=>!v))throw Error(design.name+' 的贴缝线超出承托面。');
      base=located.map(v=>v.xyz);xy=located.map(v=>v.xy);faces=mesh.faces;ids=rim.map((_,j)=>j);
    }
    const lift=(ctx.model.geometryRevision>=3?.0028:.0005)*ctx.H,xyz=base.map((q,j)=>q.map((v,i)=>v+lift*(offsetNormals?offsetNormals[j][i]:i===2?1:0)));
    const middle=Math.floor(ids.length/2),sides=[ids.slice(0,middle+1),ids.slice(middle).concat(ids[0])];
    const indexes=new Map(ids.map(j=>{const at=host.xy.length;host.xy.push(xy[j].slice());host.xyz.push(base[j].slice());return [j,at]}));
    const tag='K'+(index+1)+'-IN',edges=sides.map((s,j)=>edge(tag+(j+1),s));
    sides.forEach((s,j)=>{const e=edge(tag+(j+1),s.map(k=>indexes.get(k)));e.internal=true;host.edges.push(e)});
    host.tex=null;host.cloth=true;
    return {name:design.name,color:design.color,material:'奶油色短毛绒贴缝嵌片',surfaceLayer:true,overlayLift:lift,overlayBase:base,tex:'front',xyz,xy,faces,rings:[ids],edges,
      nap:[xy[ids.reduce((a,b)=>xy[a][1]>xy[b][1]?a:b)],xy[ids.reduce((a,b)=>xy[a][1]<xy[b][1]?a:b)]]};
  }
  function generate(model,params={}){
    const H=Number(params.height??250),sa=Number(params.sa??6),D=Number(params.depth??1),density=params.density==null||params.density===''?null:Number(params.density);
    if(!(H>=60&&H<=1000&&sa>=0&&sa<=25&&D>=.25&&D<=2.5&&(density===null||(density>0&&density<=1000))))throw Error('检查成品高度、厚度、缝份或填充密度的单位和范围。');
    const A=model.aspect,pieces=[],groups=[],seamMap=new Map(),warnings=[];
    if(!Number.isFinite(A)||A<=0||!model.parts.length)throw Error('缺少可生成的服片轮廓。');
    const ys=model.parts.flatMap(p=>p.rows?p.rows.map(r=>r[0]):smooth(p.loop,p.smooth||0).map(q=>q[1]));
    const measured=[params.warp,params.weft].map(v=>v===''||v==null?null:Number(v));
    if(measured.some(v=>v!==null&&(!Number.isFinite(v)||v<0||v>500)))throw Error('面料伸长应在 0–500% 之间。');
    const capStrain=measured.every(v=>v!==null)?Math.min(12,...measured):12;
    // Fitted vertex indices belong to the triangulation at the measured size.
    // Keep its topology fixed, then apply the target height before marking seams.
    const meshH=model.surfaceFit?.version===1?Number(model.surfaceFit.height):H;
    if(!(meshH>=60&&meshH<=1000))throw Error('曲面校样缺少有效的基准高度。');
    let unit=meshH/(Math.max(...ys)-Math.min(...ys));
    const ctx={H:unit,A,D,model,capStrain},staged=model.parts.map((part,i)=>{
      const made=designedPanels(ctx,part,i);
      if(part.shapePose||model.registration)formPanels(ctx,part,made);
      return made;
    });
    // A tilted sole or a shaped hood can move the true extremum off the drawing's
    // first/last row. Scale the physical surface and its developing net before making
    // any stitch guides or adding the customer's millimetre seam allowance.
    let minY=Infinity,maxY=-Infinity;
    for(const made of staged)for(const p of made)for(const point of p.xyz){
      minY=Math.min(minY,point[1]);maxY=Math.max(maxY,point[1]);
    }
    if(!(maxY>minY))throw Error('成品表面没有可测量的高度。');
    const factor=H/(maxY-minY);
    if(Math.abs(factor-1)>1.e-10){
      const touched=new Set();
      for(const made of staged)for(const p of made)for(const points of [p.xyz,p.xy,p.nap||[]])for(const point of points){
        if(touched.has(point))continue;touched.add(point);
        for(let i=0;i<point.length;i++)point[i]*=factor;
      }
      unit*=factor;ctx.H=unit;
    }
    // Optional, scale-independent fitting offsets measured on the unrelaxed
    // surface. Re-develop the adjusted net before adding seam allowances.
    if(model.surfaceFit?.version===1){
      const flat=staged.flat(),fit=model.surfaceFit;
      if(!Array.isArray(fit.offsets)||fit.offsets.length!==flat.length||!(fit.height>0))throw Error('曲面校样与分片数量不符。');
      for(let k=0;k<flat.length;k++){
        const offsets=fit.offsets[k],panel=flat[k];
        if(!Array.isArray(offsets)||offsets.length!==panel.xyz.length*3)throw Error('曲面校样的网格已变化，请重新校样。');
        panel.xyz=panel.xyz.map((p,j)=>p.map((v,i)=>{
          const d=offsets[3*j+i];
          if(!Number.isInteger(d)||Math.abs(d)>fit.height*500)throw Error('曲面校样的位移无效。');
          return v+d*.001*H/fit.height;
        }));
      }
    }
    for(const [i,part] of model.parts.entries()){
      const made=staged[i];
      if(part.construction&&part.construction!=='collar-band'){
        for(const p of made)if(!p.intrinsicStrip&&!p.intrinsicNet&&!p.analyticCap&&(p.paddedSole||!(part.construction==='sole-upper'&&p===made[0]))){
          relaxCloth(p);
          if(model.mafVolume>=4&&p.sectionRows)structuredNet(p);
        }
        balanceSeams(made,part);
        if(part.socoForm&&globalThis.SocoPatterns?.finishNets)SocoPatterns.finishNets(made,part);
        if(model.mafVolume>=4)for(const p of made)if(!p.intrinsicStrip&&!p.analyticCap)supportFlatTriangles(p);
      }
      // Optional developed nets, measured in 0.00001 mm at fitting height.
      // Re-walk all seams and construct marks, offsets and guides on these nets.
      if(model.surfaceFit?.version===1&&model.surfaceFit.nets){
        const fit=model.surfaceFit;
        for(const [j,p] of made.entries()){
          const raw=fit.nets[pieces.length+j];if(raw==null)continue;
          if(!Array.isArray(raw)||raw.length!==p.xy.length*2||raw.some(q=>!Number.isSafeInteger(q)||Math.abs(q)>fit.height*400000))throw Error('复核净样与本片不匹配。');
          const pts=p.xy.map((q,k)=>q.map((v,m)=>raw[2*k+m]*.00001*H/fit.height));
          if(p.faces.some(([a,b,c])=>cross(pts[a],pts[b],pts[c])*cross(p.xy[a],p.xy[b],p.xy[c])<=0))throw Error(part.name+' 复核净样发生翻面。');
          p.xy.forEach((q,k)=>{q[0]=pts[k][0];q[1]=pts[k][1]});
        }
      }
      if(part.inset)made.push(insetPanel(ctx,made[0],part.inset,i));
      let cavity=0;
      for(const p of made){
        if(part.cloth||p.cloth){p.tex=null;p.cloth=true;p.clothUV=p.xy.map(([x,y])=>[x/15,y/15])}
        p.id='P'+String(pieces.length+1).padStart(2,'0');p.group=i;p.material=p.material||part.material||'短毛绒';
        p.lines=p.rings.map(r=>r.map(k=>p.xy[k]));p.cut=sa===0?p.lines:cutRings(p.lines,sa);
        p.center=average(p.xyz);p.marks=[];p.guides=[];p.open=null;p.strain=stretchMetrics(p);
        if(!p.surfaceLayer)for(const [a,b,c] of p.faces)cavity+=signedTetra(p.xyz[a],p.xyz[b],p.xyz[c]);
        for(const e of p.edges){
          const pts=e.idx.map(k=>p.xy[k]);e.length=pathLen(pts);
          e.ticks=Array.from({length:Math.max(1,Math.ceil(e.length/50)-1)},(_,j)=>(j+1)/(Math.max(1,Math.ceil(e.length/50)-1)+1));
          const entry={piece:p.id,edge:e,length:e.length};if(!seamMap.has(e.id))seamMap.set(e.id,[]);seamMap.get(e.id).push(entry);
        }
        pieces.push(p);
      }
      if(part.foldLine){
        const p=made[0],points=part.foldLine.map(uv=>studioPoint(ctx,uv)).map(q=>locate([p],q[0],q[1])).filter(Boolean);
        if(points.length>1)p.guides.push({id:'F'+(i+1),kind:'fold',points:points.map(q=>q.xy),xyz:points.map(q=>q.xyz)});
      }
      if(part.inset){
        const host=made[0],overlay=made.at(-1),ring=overlay.rings[0].concat(overlay.rings[0][0]);
        host.guides.push({id:'IN'+(i+1),kind:'inset',points:ring.map(k=>overlay.xy[k]),xyz:ring.map(k=>overlay.overlayBase[k])});
      }
      const volumeL=part.kind==='flat'?0:Math.abs(cavity)/1e6;
      groups.push({name:part.name,indices:made.map(p=>p.id),center:average(made.flatMap(p=>p.xyz)),volumeL,
        fillG:density==null||part.kind==='flat'?null:volumeL*density,kind:part.construction||(made[0].gusset?'pouch-gusset':part.kind),parent:part.parent});
      const chosen=part.closure?nearEdge(made.filter(p=>!p.surfaceLayer),studioPoint(ctx,part.closure.at)):made.flatMap(p=>p.edges.map(e=>({p,e}))).sort((a,b)=>b.e.length-a.e.length)[0];
      if(chosen&&!part.openHem){
        const len=chosen.e.length,span=part.closure?Math.min(len*.85,part.closure.width*unit):Math.min(len*.60,Math.max(H*.14,18));
        const [lo,hi]=interval(chosen.at??.5,span/len);
        for(const side of seamMap.get(chosen.e.id)){
          const owner=made.find(q=>q.id===side.piece);
          owner.open={id:chosen.e.id,lo,hi,length:span,name:part.closure?.name,points:[lo,hi].map(t=>interpolatePath(side.edge.idx.map(k=>owner.xy[k]),t)),
            xyz:Array.from({length:11},(_,j)=>pointOnSeam(owner,side.edge,lo+(hi-lo)*j/10).xyz)};
        }
      }
    }
    const seams=[];
    for(const [id,ss] of seamMap){
      if(ss.length!==2)throw Error(id+' 没有两条配对的缝边。');
      const gap=Math.abs(ss[0].length-ss[1].length), tolerance=Math.max(1,.005*Math.max(...ss.map(s=>s.length)));
      if(gap>tolerance)throw Error(id+' 两侧缝线不等长。');
      seams.push({id,a:ss[0].piece,b:ss[1].piece,aMm:f3(ss[0].length),bMm:f3(ss[1].length),gapMm:f3(gap),
        operation:ss.some(side=>side.edge.dart)?'dart':ss.some(side=>side.edge.internal)?'overlay-applique':'join'});
    }
    const embroidery=[];
    for(const [name,u,v] of model.marks||[]){
      const mark=locate(pieces,(u-.5)*A*unit,(.5-v)*unit);
      if(mark){const id='E'+(embroidery.length+1);pieces.find(p=>p.id===mark.piece).marks.push({id,xy:mark.xy});embroidery.push({id,name,...mark})}
      else warnings.push(name+'超出当前设计投影。');
    }
    const assembly=[];
    for(const [i,g] of groups.entries())if(g.parent!=null&&groups[g.parent]){
      const child=pieces.filter(p=>p.group===i&&!p.surfaceLayer),parent=pieces.filter(p=>p.group===g.parent&&!p.surfaceLayer),id='A'+(i+1),meta=model.parts[i].mount;
      const detail=meta?assemblyLine(ctx,meta,child,parent):anchor(child,parent);
      const link={id,child:g.name,parent:groups[g.parent].name,...detail};assembly.push(link);
      if(meta){putGuide(pieces,link,'child');putGuide(pieces,link,'parent');
        if(detail.fitDifferenceMm>Math.max(1,H*.007))warnings.push(g.name+' 的装缝段有 '+detail.fitDifferenceMm+' mm 吃量差，需在样布对位。');
        if(detail.gapMm>Math.max(1,H*.01))warnings.push(g.name+' 与 '+groups[g.parent].name+' 的整段装配最大间距 '+detail.gapMm+' mm，需试装后定线。');
      }else{detail.ends.forEach(m=>pieces.find(p=>p.id===m.piece).marks.push({id,xy:m.xy}));
        if(detail.gapMm>Math.max(3,H*.03))warnings.push(g.name+' 与 '+groups[g.parent].name+' 连接位置需移近，最近网格点间距 '+detail.gapMm.toFixed(1)+' mm。');}
    }
    const all=pieces.flatMap(p=>p.xyz), heightMm=Math.max(...all.map(p=>p[1]))-Math.min(...all.map(p=>p[1]));
    return {model,params:{height:H,sa,depth:D,density,warp:measured[0],weft:measured[1],capStrain},pieces,groups,seams,embroidery,assembly,warnings,heightMm,unit};
  }
  return {generate,dist,area,around,interpolatePath,f3};
})();

