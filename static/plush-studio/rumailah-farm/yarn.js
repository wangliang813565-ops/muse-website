'use strict';
/* The pile is rooted on each outer panel. All fibre lengths are in model metres. */
function fibreMesh(geom,mat,mm,id,code){
 const pos=geom.attributes.position,normal=geom.attributes.normal,tex=geom.attributes.uv,index=geom.index.array;
 if(!normal||!pos||!tex||!mat.map)return;
 const nape=['P02','P03','P08','P28','P22'].includes(id);
 if(nape)mm*=1.38;
 const raw=pos.array,nm=normal.array,uv=tex.array,out=[],col=[],tc=[];
 let seed=42958+id.charCodeAt(1)*709+id.charCodeAt(2)*163;
 function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const small=code==='C',rate=(small?7.6:1.28)*(innerWidth<650?.66:1),ao=geom.attributes.color?.array;
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2],l=a*3,m=b*3,n=c*3;
  const dx=raw[m]-raw[l],dy=raw[m+1]-raw[l+1],dz=raw[m+2]-raw[l+2],ex=raw[n]-raw[l],ey=raw[n+1]-raw[l+1],ez=raw[n+2]-raw[l+2];
  const area=.5e6*Math.hypot(dy*ez-dz*ey,dz*ex-dx*ez,dx*ey-dy*ex);
  const amount=Math.min(100,Math.floor(area*rate+rnd()));
  for(let r=0;r<amount;r++){
   const u=Math.sqrt(rnd()),v=rnd()*u,w=1-u,t=u-v;
   const x=raw[l]*w+raw[m]*t+raw[n]*v,y=raw[l+1]*w+raw[m+1]*t+raw[n+1]*v,z=raw[l+2]*w+raw[m+2]*t+raw[n+2]*v;
   const nx=nm[l]*w+nm[m]*t+nm[n]*v,ny=nm[l+1]*w+nm[m+1]*t+nm[n+1]*v,nz=nm[l+2]*w+nm[m+2]*t+nm[n+2]*v;
   const h=(.53+rnd()*.85)*mm*.001,alpha=rnd()*6.283,rad=(small?.000066:.00012)*(.57+rnd()*.7);
   const sx=rad*Math.cos(alpha),sy=rad*Math.sin(alpha),sz=rad*(rnd()-.5);
   const f=(.48+.46*rnd()),xt=x+h*(nx*f+(nape?.22:0)*Math.sin(x*84+z*61)+.58*(rnd()-.5)),yt=y+h*(ny*f-(nape?.83:.57)+.38*(rnd()-.5)),zt=z+h*(nz*f+.7*(rnd()-.5));
   out.push(x-sx,y-sy,z-sz,x+sx,y+sy,z+sz,xt,yt,zt);
   const s=uv[2*a]*w+uv[2*b]*t+uv[2*c]*v,j=uv[2*a+1]*w+uv[2*b+1]*t+uv[2*c+1]*v;
   tc.push(s,j,s,j,s,j);
   const shade=ao?ao[l]*w+ao[m]*t+ao[n]*v:1;
   const base=(.63+rnd()*.26)*shade*(.95+.14*ny),tip=base*1.54;
   col.push(base,base,base,base,base,base,tip,tip,tip)
  }
 }
 if(!out.length)return;
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(out,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(tc,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 const fiber=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:mat.map,color:mat.color,side:THREE.DoubleSide,vertexColors:true}));
 fiber.raycast=()=>{};return fiber
}
function finishPile(mat,code,id){
 const small=code==='C',front=id==='P01';
 const x0={A:-10.56088,B:-4.194,C:-14.375}[code],y0={A:86.907,B:92.433,C:27.207}[code];
 mat.onBeforeCompile=sh=>{
  sh.uniforms.crownCenter={value:new THREE.Vector2(x0,y0)};
  sh.uniforms.napScale={value:small?.38:1};
  sh.uniforms.strandTone={value:new THREE.Color(small?'#C58855':'#EF874B')};
  sh.vertexShader='varying vec3 hairLocal;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhairLocal=position*1000.;');
  sh.fragmentShader='uniform vec3 strandTone; uniform float napScale;uniform vec2 crownCenter;varying vec3 hairLocal;\n'+sh.fragmentShader.replace('#include <map_fragment>',[
    '#include <map_fragment>',
    'vec3 hp=vec3(hairLocal.x-crownCenter.x,crownCenter.y-hairLocal.y,hairLocal.z)/napScale;',
    'float u=dot(hp,vec3(.69,.02,-.57))+.74*sin(.32*hp.y+.05*hp.z)+.26*sin(hp.y*.85+hp.x*.18);',
    'float strands=.91+.035*sin(u*6.7+sin(hp.y*.14))+.019*sin(u*10.7+hp.y*.32)+.029*sin(u*3.4-hp.y*.22);',
    front?'float fade=(1.-smoothstep(-1.,21.,hp.z))*smoothstep(24.,46.,abs(hp.x));diffuseColor.rgb=mix(diffuseColor.rgb,strandTone*strands,fade);':'diffuseColor.rgb*=strands*1.12;',
    (!front&&small)?'float blazeW=4.65+2.15*cos((hairLocal.y-19.2)*.203)+.56*sin(hairLocal.y*.4);float blaze=(1.-smoothstep(blazeW-.38,blazeW+.38,abs(hairLocal.x-crownCenter.x)))*(1.-smoothstep(-5.,-1.,hairLocal.z));diffuseColor.rgb=mix(strandTone,vec3(1.,.78,.58),blaze)*strands;':''
  ].join('\n'));
 };
 mat.customProgramCacheKey=()=>code+id+'-nap3'
}
function textile(material,id){
 const mat=material.clone(),denim=id[0]==='D',strength=denim?.235:.115;
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 clothXYZ;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nclothXYZ=position*1000.;');
  shader.fragmentShader='varying vec3 clothXYZ;\n'+shader.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>',
   'vec2 fibreXY=vec2(clothXYZ.x+.67*clothXYZ.z,clothXYZ.y-.17*clothXYZ.z);',
   'float fleck=fract(sin(dot(floor(fibreXY*4.8),vec2(12.351,30.451)))*13291.21);',
   'float warp=sin(fibreXY.y*7.8+fibreXY.x*6.4)*sin(fibreXY.x*5.2-fibreXY.y*2.9);',
   'float fibres=(fleck-.5)*1.55+warp*.54;',
   'diffuseColor.rgb*=1.0+'+strength.toFixed(3)+'*fibres;'
  ].join('\n'))
 };
 mat.customProgramCacheKey=()=>denim?'rf_denim':'rf_cotton';
 return mat
}
