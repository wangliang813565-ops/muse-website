/* Front-view coordinates are fractions of the cropped artwork. Depth and Z are fractions of height.
   Every MAF construction below is a proposed first-sample specification derived from the linked views. */
globalThis.PatternModels = (() => {
  const round = (n) => Math.round(n * 100000) / 100000;
  const rows = (s) => s.trim().split(/\s+/).map(v => v.split(',').map(Number));
  function loft(name, color, depth, z, stations, parent, n=6) {
    return {name, color, kind:'loft', depth, z, rows:rows(stations), parent, n};
  }
  function oval(name,color,x,y,rx,ry,d,z,parent,tilt=0,n=6) {
    const stations=Array.from({length:11},(_,i)=>{
      const a=Math.PI*i/10, v=-Math.cos(a), half=(i===0||i===10)?0:rx*Math.sin(a);
      return [round(y+ry*v),round(x+tilt*v-half),round(x+tilt*v+half)];
    });
    return {name,color,kind:n>=8||parent==null?'loft':'pouch',depth:d,z,rows:stations,parent,n};
  }
  function contour(name,color,depth,z,path,parent,kind='band') {
    return {name,color,depth,z,kind,loop:rows(path),parent,smooth:2};
  }
  const mint='#92b939', lime='#a9c93e', navy='#1a2f4d', cream='#e5d3b5', peach='#b97c52', purple='#ada1cf';
  const brown='#965628',darkBrown='#84471e',teal='#228b8d',gold='#e7a623';
  const ZIPP=[
    loft('斜豆形头部',lime,.426,.016,'.21,.37,.37 .23,.30,.48 .28,.24,.57 .35,.20,.68 .44,.17,.78 .52,.19,.87 .58,.23,.92 .63,.32,.94 .66,.45,.89 .68,.68,.68',null,8),
    oval('躯干',mint,.51,.80,.205,.133,.25,-.018,0,0,6),
    oval('颈圈',purple,.51,.685,.14,.026,.175,.017,1,0,6),
    oval('大耳',mint,.133,.34,.128,.172,.084,-.021,0,.034),
    oval('小耳',mint,.937,.553,.052,.047,.050,.005,0,-.01),
    contour('高触角柄',mint,.045,-.004,'.27,.266 .30,.131 .377,.116 .369,.235',0),
    oval('高触角球',purple,.323,.076,.097,.076,.115,.007,5),
    contour('短触角柄',mint,.026,.006,'.704,.421 .875,.309 .912,.341 .758,.460',0),
    oval('短触角球',lime,.897,.338,.056,.045,.078,.014,7),
    oval('左臂',mint,.345,.78,.058,.065,.10,-.002,1,.022),
    oval('右臂',mint,.686,.781,.061,.064,.10,-.01,1,-.025),
    oval('左脚',mint,.361,.95,.094,.049,.15,.026,1,-.012),
    oval('右脚',mint,.68,.95,.095,.049,.15,.026,1,.009)
  ];
  const BOLT=[
    loft('筒形机身',teal,.27,0,'.111,.50,.50 .123,.41,.59 .160,.33,.655 .199,.307,.696 .257,.303,.719 .37,.301,.719 .54,.301,.719 .754,.301,.718 .834,.321,.697 .896,.406,.616 .916,.509,.509',null,8),
    oval('大耳罩',navy,.187,.269,.134,.139,.138,-.015,0),
    oval('小耳罩',teal,.76,.286,.061,.053,.075,.012,0),
    contour('左臂',navy,.081,-.018,'.307,.45 .214,.485 .137,.548 .073,.645 .051,.71 .178,.723 .20,.65 .248,.591 .315,.558',0),
    contour('右臂',navy,.081,-.018,'.70,.446 .817,.493 .898,.569 .947,.653 .95,.704 .81,.717 .79,.628 .73,.577 .688,.55',0),
    contour('C 形手',teal,.081,.038,'.059,.683 .184,.671 .251,.699 .272,.768 .236,.814 .202,.819 .189,.795 .197,.762 .158,.75 .129,.766 .13,.797 .165,.823 .162,.85 .112,.857 .052,.838 .012,.796 0,.747 .018,.712',3),
    oval('紫色手',purple,.878,.746,.117,.076,.112,.035,4),
    oval('左脚',navy,.361,.943,.143,.058,.154,.032,0,-.008),
    oval('右脚',navy,.669,.943,.145,.058,.154,.032,0,.01),
    contour('天线柄',navy,.025,0,'.476,.12 .478,.047 .516,.047 .519,.12',0),
    oval('天线球',gold,.505,.038,.064,.037,.061,0,9)
  ];
  const LUNA=[
    loft('宇航服躯干',cream,.30,-.016,'.504,.48,.48 .535,.348,.616 .60,.303,.687 .70,.289,.72 .778,.261,.734 .838,.326,.68 .85,.51,.51',null,8),
    oval('面部内胆',peach,.557,.403,.30,.157,.265,.06,0,.015,8),
    contour('月牙头盔',cream,.291,-.016,'.046,.451 .058,.326 .13,.203 .245,.102 .413,.033 .62,-.003 .788,.001 .93,.036 .995,.09 .968,.145 .838,.181 .69,.200 .53,.242 .402,.31 .342,.391 .339,.471 .286,.504 .161,.525 .07,.512',0),
    contour('颏部护圈',cream,.19,.105,'.129,.456 .249,.465 .37,.516 .531,.538 .729,.515 .901,.464 .974,.447 .982,.493 .913,.56 .785,.599 .595,.624 .416,.625 .226,.591 .131,.535',2),
    contour('敬礼臂',cream,.124,.105,'.352,.635 .224,.687 .095,.64 .013,.564 .015,.504 .096,.451 .192,.475 .192,.531 .276,.544 .351,.522',0),
    oval('敬礼手',cream,.184,.444,.132,.075,.12,.144,4,-.024),
    oval('下垂臂',cream,.751,.696,.087,.111,.114,.027,0,.036),
    oval('左腿',cream,.38,.835,.097,.091,.136,-.008,0,-.015),
    oval('右腿',cream,.615,.835,.097,.091,.136,-.008,0,.015),
    oval('左靴',navy,.323,.929,.156,.068,.19,.054,7,-.012),
    oval('右靴',navy,.661,.928,.156,.068,.19,.054,8,.012)
  ];
  const MOKI=[
    oval('躯干',brown,.594,.801,.223,.185,.36,-.014,null,0,8),
    oval('头部',brown,.628,.467,.245,.204,.371,.046,0,-.007,8),
    contour('大卷尾',darkBrown,.177,-.177,'.328,.917 .208,.865 .104,.784 .029,.657 .003,.516 .001,.38 .057,.248 .172,.123 .303,.047 .429,.005 .558,.005 .662,.036 .721,.094 .705,.155 .644,.206 .554,.216 .468,.198 .371,.214 .295,.250 .246,.307 .223,.397 .231,.504 .287,.597 .37,.655 .459,.693 .49,.766 .454,.856',0),
    oval('左耳',brown,.344,.433,.113,.127,.09,.001,1,-.009),
    oval('右耳',brown,.879,.517,.105,.116,.092,.003,1,.003),
    oval('左臂',brown,.424,.742,.078,.105,.14,.107,0,-.033),
    oval('右臂',brown,.776,.748,.080,.102,.14,.107,0,.034),
    oval('左脚',brown,.395,.877,.12,.119,.188,.136,0,-.01),
    oval('右脚',brown,.844,.877,.126,.119,.188,.136,0,.011),
    contour('头顶毛束',brown,.068,-.006,'.515,.31 .526,.245 .579,.207 .503,.186 .513,.149 .577,.139 .64,.161 .669,.212 .685,.17 .728,.181 .751,.24 .738,.313',1)
  ];
  LUNA[2].parent=1;
  // u,v refer to the approved front view. Widths are trial dimensions as a fraction of height.
  // A closure is selected near a named, accessible operation, before the attachment is closed.
  function construction(part,type,panels,openAt,opening,openWidth=.075) {
    Object.assign(part,{construction:type,panelNames:panels,closure:{at:openAt,name:opening,width:openWidth}});
  }
  function join(part,type,at,direction,width,operation) {
    part.mount={type,at,direction,width,operation};
  }
  function pair(part,front,back,at,name,span) {construction(part,'paired',[front,back],at,name,span)}
  function caseBack(part,front,back,at,name,backColor) {
    construction(part,'front-back-sides',[front,back+'左片',back+'右片'],at,name,.14);
    part.backColor=backColor||part.color;
  }
  function feet(parts,indices,parentXY) {
    for(const [j,i] of indices.entries()) {
      const p=parts[i],at=parentXY[j];
      construction(p,'sole-upper',['脚底','外侧脚面','内侧脚面'],[at[0],at[1],-.02],'脚面靠后跟留口',.055);
      join(p,'surface',at,[1,0,0],.056,'先对脚尖与脚跟方向，沿脚根两端定位缝合。');
    }
  }
  caseBack(ZIPP[0],'连续绣花面','后脑', [.54,.673,-.02],'后颈近领圈处返口');
  ZIPP[0].rows.splice(-2,2,[.653,.36,.917],[.675,.398,.85],[.691,.45,.75],[.704,.491,.641],[.711,.535,.535]);
  ZIPP[0].chinDart=4;ZIPP[0].frontDepthShare=.23;
  ZIPP[1].rows=ZIPP[1].rows.map(([v,l,r])=>[.80+(v-.80)*1.12,l,r]);
  caseBack(ZIPP[1],'胸腹绣片','后身',[.50,.695,-.04],'背颈上缘留口');
  join(ZIPP[1],'ring',[.51,.676,0],[1,0,0],.17,'在头底与颈面标前后左右，试装朝向后沿圈缝合。');
  construction(ZIPP[2],'collar-band',['紫色筒形领圈'],[.50,.68,-.058],'领圈背面返口',.048);
  join(ZIPP[2],'ring',[.51,.691,0],[1,0,0],.16,'固定领圈盖住颈根环缝，后侧合口。');
  for(const [i,at,axis] of [[3,[.218,.362,-.032],[.18,.97,0]],[4,[.918,.557,.016],[.22,.97,0]]]) {
    construction(ZIPP[i],'fold-ear',['耳窝面','耳背面'],at,'折耳根留口',i===3?.086:.036);
    join(ZIPP[i],'insert',at,axis,i===3?.082:.035,'耳片翻正后按折线收根，根前根后对准头片记号，再夹车。');
  }
  ZIPP[3].foldLine=[[.103,.245],[.08,.278],[.069,.322],[.069,.357]];
  ZIPP[4].foldLine=[[.949,.538],[.951,.549],[.948,.561]];
  for(const [i,at,w] of [[5,[.332,.238,0],.050],[6,[.330,.135,0],.042],[7,[.744,.425,.01],.033],[8,[.864,.371,0],.024]]) {
    pair(ZIPP[i],'触角面','触角背',at,'触角根或拼色线留口',w);
    join(ZIPP[i],i===6||i===8?'surface':'insert',at,[1,0,0],w,'杆部从根口翻出，端头先试翻，再对位拼缝。');
  }
  for(const [i,at] of [[9,[.369,.749,0]],[10,[.66,.747,0]]]) {
    pair(ZIPP[i],'手臂外片','手臂内片',at,'臂根留口',.044);
    join(ZIPP[i],'insert',at,[.15,1,0],.051,'根部留薄，前后端对准躯干侧缝，夹入车合。');
  }
  feet(ZIPP,[11,12],[[.39,.912,0],[.651,.916,0]]);
  caseBack(BOLT[0],'连续青色绣面','藏蓝后壳',[.507,.858,-.085],'藏蓝后中缝下段返口',navy);
  for(const [i,at] of [[1,[.296,.28,0]],[2,[.719,.282,0]]]) {
    pair(BOLT[i],'耳罩外片','耳罩贴身片',at,'耳罩内侧开口',.052);
    join(BOLT[i],'surface',at,[0,1,0],.064,'耳罩贴身侧沿标线与壳体固定。');
  }
  for(const [i,at] of [[3,[.294,.500,0]],[4,[.715,.486,0]]]) {
    pair(BOLT[i],'筒臂外片','筒臂内片',at,'筒臂肩口',.060);
    join(BOLT[i],'insert',at,[0,1,0],.065,'手臂先翻正，肩口夹入前后壳侧缝。');
  }
  for(const [i,at] of [[5,[.116,.696,0]],[6,[.875,.703,0]]]) {
    pair(BOLT[i],i===5?'钳口外面':'手外片',i===5?'钳口里面':'手内片',at,'腕根返口',.051);
    join(BOLT[i],'surface',at,[1,0,0],.052,'腕口留薄，对准筒臂腕部两端，复核开口方向。');
  }
  BOLT[3].z=.002;BOLT[4].z=.002;BOLT[5].z=.014;BOLT[6].z=.014;
  feet(BOLT,[7,8],[[.398,.901,0],[.644,.901,0]]);
  for(const [i,at] of [[9,[.50,.121,0]],[10,[.50,.067,0]]]) {
    pair(BOLT[i],'天线面','天线背',at,'天线根口',.024);
    join(BOLT[i],'surface',at,[1,0,0],.023,'合壳前先对天线根口位置。');
  }
  caseBack(LUNA[0],'连续前胸','宇航服后身',[.495,.569,-.067],'后颈留口');
  caseBack(LUNA[1],'绣花脸面','后脑',[.51,.537,-.012],'脸胆下部翻口');
  join(LUNA[1],'ring',[.505,.551,.002],[1,0,0],.16,'用头颈环线试装，先对脸部正中。');
  construction(LUNA[2],'lined-crescent',['外帽前侧片','外帽后侧片','深蓝帽口里衬'],[.156,.486,-.02],'帽后下端返口',.11);
  LUNA[2].lip=[[.98,.096],[.53,.244],[.337,.46]];LUNA[2].liningColor=navy;
  join(LUNA[2],'surface',[.30,.393,.04],[.40,-.91,0],.11,'帽口留出空间，外帽下缘与脸胆定位，沿口弧配衬。');
  construction(LUNA[3],'lined-crescent',['护圈前片','护圈后片','深蓝护圈口衬'],[.222,.556,.08],'护圈里侧翻口',.075);
  LUNA[3].z=.058;
  LUNA[3].loop=LUNA[3].loop.map(([u,v])=>[u,v-(u<.36&&v<.54?.030:0)]);
  LUNA[3].lip=[[.146,.460],[.532,.535],[.963,.45]];LUNA[3].liningColor=navy;
  join(LUNA[3],'surface',[.206,.48,.09],[1,0,0],.08,'对合护圈侧端，合口前核对帽口净空。');
  for(const [i,at,axis] of [[4,[.328,.588,.064],[0,1,0]],[5,[.141,.499,.124],[1,0,0]],[6,[.700,.64,.013],[0,1,0]],[7,[.393,.814,-.008],[1,0,0]],[8,[.613,.814,-.008],[1,0,0]]]) {
    pair(LUNA[i],'肢体外片','肢体内片',at,'肢体根口',.05);
    join(LUNA[i],i===5?'surface':'insert',at,axis,.055,'先对根部两端，检查手势或腿的朝向后合缝。');
  }
  feet(LUNA,[9,10],[[.378,.881,0],[.626,.879,0]]);
  LUNA[4].z=.060;LUNA[5].z=.100;
  LUNA[4].loop=LUNA[4].loop.map(([u,v])=>[u>.30?u+.055:u,v]);
  caseBack(MOKI[0],'胸腹面片','坐姿后身',[.58,.665,-.08],'后颈与上背留口');
  caseBack(MOKI[1],'头部绣面','后脑',[.619,.627,-.05],'颈根后方返口');
  join(MOKI[1],'ring',[.61,.623,0],[1,0,0],.16,'头底与躯干沿颈圈装配，保留卷尾净空。');
  pair(MOKI[2],'连续弯尾外侧片','连续弯尾内侧片',[.404,.801,-.11],'宽尾根返口',.11);
  join(MOKI[2],'surface',[.42,.792,-.135],[.18,1,0],.114,'根部留足装缝宽度，逐量填充后检查回弯和坐姿。');
  for(const [i,at,axis] of [[3,[.413,.448,0],[.08,1,0]],[4,[.801,.508,0],[.06,1,0]],[5,[.466,.68,.082],[.4,1,0]],[6,[.739,.682,.08],[-.4,1,0]]]) {
    pair(MOKI[i],i<5?'耳窝面':'臂外片',i<5?'耳背面':'臂内片',at,'耳根或臂根留口',.054);
    join(MOKI[i],'insert',at,axis,.059,'翻正后对根前、根后，夹入对应侧缝。');
  }
  feet(MOKI,[7,8],[[.447,.874,.087],[.787,.869,.09]]);
  MOKI[7].z=.109;MOKI[8].z=.103;
  MOKI[7].sittingFoot=true;MOKI[8].sittingFoot=true;
  const ovalInset=(u,v,rx,ry)=>Array.from({length:32},(_,i)=>{const a=2*Math.PI*i/32;return [u+rx*Math.cos(a),v+ry*Math.sin(a)]});
  MOKI[0].inset={name:'奶油色腹部嵌片',color:'#e9c99e',loop:ovalInset(.623,.800,.126,.143)};
  MOKI[1].inset={name:'奶油色绣脸嵌片',color:'#e9c99e',loop:rows('.447,.477 .449,.427 .465,.385 .503,.349 .54,.328 .575,.327 .618,.351 .646,.388 .686,.368 .73,.361 .767,.375 .794,.405 .807,.448 .807,.491 .797,.532 .786,.544 .797,.556 .790,.586 .759,.616 .716,.632 .652,.639 .58,.633 .517,.623 .471,.6 .443,.569 .430,.539 .430,.508')};
  MOKI[3].inset={name:'奶油色左耳窝嵌片',color:'#dfbc90',loop:ovalInset(.351,.419,.068,.092)};
  MOKI[4].inset={name:'奶油色右耳窝嵌片',color:'#dfbc90',loop:ovalInset(.894,.515,.076,.087)};
  for(const [parts,indices,color] of [[ZIPP,[11,12],'#a8bf40'],[BOLT,[7,8],'#182b46'],[LUNA,[9,10],'#263455'],[MOKI,[7,8],'#995426'],[MOKI,[2],'#954d1c']]){
    for(const i of indices){parts[i].color=color;parts[i].cloth=true}
  }
  pair(MOKI[9],'毛束前片','毛束后片',[.636,.286,.005],'毛束根口',.062);
  join(MOKI[9],'insert',[.636,.286,.005],[1,0,0],.073,'根部夹入头顶，保持毛束朝向。');
  const mk=(id,label,parts,marks,details)=>({id,label,parts,marks,details,provenance:'MAF 三视图 · 车缝结构样，待实物试缝',constructionRevision:2, defaultHeight:250});
  return {
    ZIPP:mk('ZIPP','ZIPP 06',ZIPP,[['眼位',.379,.409],['嘴部',.638,.554],['鼻位',.762,.522],['胸前星球',.526,.800]],'斜豆形头部采用一片连续绣面和两片后脑，大小耳分别折根，头身沿颈圈试装。'),
    BOLT:mk('BOLT','BOLT 03',BOLT,[['眼位',.432,.289],['面部线条',.511,.418],['胸前星球',.515,.557]],'正脸与胸标共用连续青色前片，两片藏蓝后壳沿后中缝合。筒臂从肩口翻出，钳手保留开口内弧。'),
    LUNA:mk('LUNA','LUNA 06',LUNA,[['眼位',.509,.435],['眉眼',.655,.417],['胸前星球',.521,.710]],'月牙帽和下护圈各带独立深蓝口衬，沿内弧与外壳对应。先试脸胆与帽檐净空，再对敬礼手和靴底。'),
    MOKI:mk('MOKI','MOKI 06',MOKI,[['眼位',.545,.452],['嘴部',.650,.540],['胸前星球',.604,.720]],'脸、腹和双耳各有奶油色嵌片，按贴缝定位线装到棕色底片。弯尾用两块连续曲面，沿宽尾根与后身试装。')
  };
})();


;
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
  function tailoredCase(ctx,part,i) {
    const {H,A,D}=ctx,rows=part.rows,wide=Math.max(...rows.map(r=>r[2]-r[1])),prefix='K'+(i+1),z=part.z*H;
    const point=(row,a)=>{
      const w=(row[2]-row[1])/2,m=(row[1]+row[2])/2,c=Math.cos(a),factor=Math.pow(Math.max(0,2*w/wide),.72);
      const frontShare=part.frontDepthShare||.29;
      return [(m-.5+w*Math.sin(a))*A*H,(.5-row[0])*H,z+H*part.depth*D*factor*c*(c>=0?frontShare:1-frontShare)];
    };
    const cuts=[-.5,.5,1,1.5].map(v=>v*Math.PI);
    return cuts.slice(1).map((end,k)=>{
      const start=cuts[k],mid=(start+end)/2,steps=k?6:12;
      const sections=rows.map((r,j)=>!j||j===rows.length-1?[point(r,0)]:Array.from({length:steps+1},(_,l)=>point(r,start+(end-start)*l/steps)));
      const tangent=p=>[p[0]*Math.cos(mid)-p[2]*Math.sin(mid),p[1]];
      const p=clothPanel(part.name+' · '+part.panelNames[k],sections,tangent,[prefix+'-'+(k+1),prefix+'-'+((k+1)%3+1)],k?'back':'front',k?(part.backColor||part.color):part.color,[Math.sin(mid),0,Math.cos(mid)]);
      return !k&&part.chinDart?shapingDarts(p,0,part.chinDart,prefix,.23):p;
    });
  }
  function shoe(ctx,part,i) {
    const {H,A,D}=ctx,rows=part.rows,allX=rows.flatMap(r=>r.slice(1,3)),x=(Math.min(...allX)+Math.max(...allX))/2;
    const z=part.z*H,rx=(Math.max(...allX)-Math.min(...allX))*A*H/2,base=(.5-rows.at(-1)[0])*H;
    const frontHeight=(rows.at(-1)[0]-rows[0][0])*H,depth=part.depth*D*H,rz=part.sittingFoot?frontHeight/2:depth/2,rise=part.sittingFoot?depth:frontHeight,cx=(x-.5)*A*H,N=18,tag='K'+(i+1);
    const crown=part.sittingFoot?.15:.28,tilt=part.sittingFoot?.04:.09;
    const shift=((part.mount?.at[0]??x)-x)*A*H*.65;
    const shape=(ang,t)=>{const s=1-.31*t+.055*Math.sin(Math.PI*t),co=Math.cos(ang);
      return [cx+shift*t+rx*s*Math.sin(ang),base+rise*(1-crown-tilt*co)*t,z+rz*s*co]};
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
      const xyz=[],xy=[],faces=[],radii=vamp?[1,.78,.52,.28]:[1];let last;
      for(const r of radii){const band=[];
        for(const k of ring){const a=-k*Math.PI/N,q=shape(a,vamp?1:0);
          const pt=[cx+(vamp?shift:0)+(q[0]-cx-(vamp?shift:0))*r,vamp?base+rise*(1-crown*r*r-tilt*r*Math.cos(a)):base,z+(q[2]-z)*r];
          band.push(xyz.length);xyz.push(pt);xy.push([pt[0],pt[2]]);
        }
        if(last)for(const q of ring){const n=(q+1)%(2*N);faces.push([last[q],last[n],band[q]],[band[q],last[n],band[n]])}
        last=band;
      }
      const idx=xyz.length,top=[cx+(vamp?shift:0),base+(vamp?rise:0),z];xyz.push(top);xy.push([top[0],top[2]]);
      for(const k of ring)faces.push([last[k],last[(k+1)%(2*N)],idx]);if(!vamp)faces.forEach(f=>f.reverse());
      const edgeTag=vamp?'-V':'-S';
      return {name:part.name+' · '+(vamp?'中央脚背插片':part.panelNames[0]),color:part.color,xyz,xy,faces,rings:[ring],tex:null,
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
  function pairedShape(ctx,part,i) {
    const {H,A,D}=ctx,tag='K'+(i+1),z=part.z*H;
    const uv=part.rows?part.rows.map(r=>[r[1],r[0]]).concat(part.rows.slice(1,-1).reverse().map(r=>[r[2],r[0]])):smooth(part.loop,part.smooth||0);
    const ring=orientation(uv.map(([u,v])=>[(u-.5)*H*A,(.5-v)*H]),true),n=ring.length;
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
      if(fold&&sgn>0)height*=.10+1.65*Math.exp(-Math.pow((t-.34)/.27,2));
      return z+sgn*(height+(lining?widthAt(near[j]):0));
    };
    const materialNames=part.panelNames;
    const result=[1,-1].map((sgn,j)=>{
      const flat=xy.map(([x,y])=>[sgn*x,y]),bottom=rim.reduce((a,k)=>flat[k][1]<flat[a][1]?k:a,0),top=rim.reduce((a,k)=>flat[k][1]>flat[a][1]?k:a,0);
      return {name:part.name+' · '+materialNames[j],color:part.color,tex:sgn>0?'front':'back',
        xyz:xy.map(([x,y],k)=>[x,y,depthAt(k,sgn)]),xy:flat,faces:faces.map(t=>sgn>0?t.slice():t.slice().reverse()),rings:[rim],nap:[flat[top],flat[bottom]],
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
    if(part.construction==='front-back-sides'&&part.rows)return tailoredCase(ctx,part,i);
    if(part.construction==='sole-upper'&&part.rows)return shoe(ctx,part,i);
    if(part.construction==='collar-band'&&part.rows)return collarBand(ctx,part,i);
    if(['paired','fold-ear','lined-crescent'].includes(part.construction)&&!part.holes?.length)return pairedShape(ctx,part,i);
    return part.kind==='loft'?gores(ctx,part,i):part.kind==='pouch'?pouch(ctx,part,i):shells(ctx,part,i);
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
  function relaxCloth(panel) {
    const {xy,xyz}=panel,sgn=Math.sign(panel.faces.reduce((s,[a,b,c])=>s+cross(xy[a],xy[b],xy[c]),0))||1;
    conformalStart(panel,sgn);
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
        const length=a.p.intrinsicStrip?sides[0][2]:b.p.intrinsicStrip?sides[1][2]:part.construction==='sole-upper'&&a.p===panels[0]?sides[0][2]:(sides[0][2]+sides[1][2])/2;
        pair.forEach(({p},k)=>targets.get(p).push([sides[k][0],sides[k][1],length]));
      }
    }
    for(const p of panels){
      if(p.intrinsicStrip||(part.construction==='sole-upper'&&p===panels[0]))continue;
      const original=p.xy.map(q=>q.slice()),bound=targets.get(p),fixed=new Set(p.rings.flat());
      for(let pass=0;pass<420;pass++){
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
  function insetPanel(ctx,host,design,index) {
    const raw=orientation(smooth(design.loop,1).map(v=>studioPoint(ctx,v).slice(0,2)),true),center=average(raw);
    const available=pt=>locate([host],pt[0],pt[1]);
    // The drawn colour line can pass behind the head or a limb. Keep the trial overlay on its host face.
    const rim=raw.map(pt=>{if(available(pt))return pt;let lo=0,hi=1;
      for(let i=0;i<16;i++){const t=(lo+hi)/2;if(available(lerp(center,pt,t)))lo=t;else hi=t}
      return lerp(center,pt,lo*.99);
    });
    const {points,faces}=interiorTriangulation(rim),located=points.map(available);
    if(located.some(v=>!v))throw Error(design.name+' 的贴缝线超出承托面。');
    const xyz=located.map(v=>[v.xyz[0],v.xyz[1],v.xyz[2]+.0005*ctx.H]),xy=located.map(v=>v.xy);
    const ids=rim.map((_,j)=>j),middle=Math.floor(ids.length/2),sides=[ids.slice(0,middle+1),ids.slice(middle).concat(0)];
    const indexes=ids.map(j=>{const at=host.xy.length;host.xy.push(xy[j].slice());host.xyz.push(located[j].xyz.slice());return at});
    const tag='K'+(index+1)+'-IN',edges=sides.map((s,j)=>edge(tag+(j+1),s));
    sides.forEach((s,j)=>{const e=edge(tag+(j+1),s.map(k=>indexes[k]));e.internal=true;host.edges.push(e)});
    host.tex=null;host.cloth=true;
    return {name:design.name,color:design.color,material:'奶油色短毛绒贴缝嵌片',surfaceLayer:true,tex:'front',xyz,xy,faces,rings:[ids],edges,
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
    const unit=H/(Math.max(...ys)-Math.min(...ys)),ctx={H:unit,A,D,model,capStrain};
    for(const [i,part] of model.parts.entries()){
      const made=designedPanels(ctx,part,i);
      if(part.construction&&part.construction!=='collar-band'){
        for(const p of made)if(!p.intrinsicStrip&&!(part.construction==='sole-upper'&&p===made[0]))relaxCloth(p);
        balanceSeams(made,part);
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
        host.guides.push({id:'IN'+(i+1),kind:'inset',points:ring.map(k=>overlay.xy[k]),xyz:ring.map(k=>[overlay.xyz[k][0],overlay.xyz[k][1],overlay.xyz[k][2]-.0005*ctx.H])});
      }
      const volumeL=part.kind==='flat'?0:Math.abs(cavity)/1e6;
      groups.push({name:part.name,indices:made.map(p=>p.id),center:average(made.flatMap(p=>p.xyz)),volumeL,
        fillG:density==null||part.kind==='flat'?null:volumeL*density,kind:part.construction||(made[0].gusset?'pouch-gusset':part.kind),parent:part.parent});
      const chosen=part.closure?nearEdge(made.filter(p=>!p.surfaceLayer),studioPoint(ctx,part.closure.at)):made.flatMap(p=>p.edges.map(e=>({p,e}))).sort((a,b)=>b.e.length-a.e.length)[0];
      if(chosen){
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


;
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
    const chunks=[],doc={asset:{version:'2.0',generator:'MUSE Pattern Studio'},scene:0, scenes:[{nodes:[]}],
      nodes:[],meshes:[],materials:[],buffers:[{byteLength:0}],bufferViews:[],accessors:[]};
    let used=0;
    const view=(data,target)=>{
      const pad=(4-used%4)%4;if(pad){chunks.push(new Uint8Array(pad));used+=pad}
      const v={buffer:0,byteOffset:used,byteLength:data.byteLength};if(target)v.target=target;
      chunks.push(new Uint8Array(data.buffer,data.byteOffset,data.byteLength));used+=data.byteLength;
      return doc.bufferViews.push(v)-1;
    };
    const acc=(array,type,ct,target,range=false)=>{
      const size={VEC3:3,VEC2:2,SCALAR:1}[type], desc={bufferView:view(array,target),componentType:ct,type,count:array.length/size};
      if(range){desc.min=Array(size).fill(Infinity);desc.max=Array(size).fill(-Infinity);
        array.forEach((v,i)=>{let k=i%size;desc.min[k]=Math.min(desc.min[k],v);desc.max[k]=Math.max(desc.max[k],v)})}
      return doc.accessors.push(desc)-1;
    };
    const textures={};
    for(const key of ['front','back']){
      const uri=job.model.textures?.[key]||job.model.images?.[key];if(!uri)continue;
      doc.images??=[];doc.textures??=[];
      const bv=view(bin(uri)),mimeType=uri.startsWith('data:image/png;')?'image/png':'image/jpeg';
      textures[key]=doc.textures.push({source:doc.images.push({bufferView:bv,mimeType})-1})-1;
    }
    if(job.pieces.some(p=>p.cloth)){
      doc.images??=[];doc.textures??=[];doc.samplers=[{magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497}];
      textures.cloth=doc.textures.push({source:doc.images.push({name:'Brushed short pile',bufferView:view(bin(clothMap())),mimeType:'image/png'})-1,sampler:0})-1;
    }
    const mats=new Map();
    function material(p){
      const tex=p.cloth?textures.cloth:p.tex!=null?textures[p.tex]:undefined,key=p.cloth?'pile-'+p.color:tex!=null?'view'+tex:p.color;
      if(!mats.has(key)){
        const col=new THREE.Color(p.color), prop={metallicFactor:0,roughnessFactor:1};
        if(tex!=null)prop.baseColorTexture={index:tex};
        if(tex==null||p.cloth)prop.baseColorFactor=[...col.toArray().map(v=>Number(v.toFixed(8))),1];
        mats.set(key,doc.materials.push({name:key,doubleSided:true,pbrMetallicRoughness:prop})-1);
      }
      return mats.get(key);
    }
    job.groups.forEach((g,i)=>{doc.scenes[0].nodes.push(i);doc.nodes.push({name:g.name,children:[]})});
    for(const p of job.pieces){
      const geom=new THREE.BufferGeometry(),P=new Float32Array(p.xyz.flat().map(v=>v*.001)),index=new Uint32Array(p.faces.flat());
      geom.setAttribute('position',new THREE.BufferAttribute(P,3));geom.setIndex(new THREE.BufferAttribute(index,1));geom.computeVertexNormals();
      const attrs={POSITION:acc(P,'VEC3',5126,34962,true),NORMAL:acc(geom.getAttribute('normal').array,'VEC3',5126,34962)};
      if(p.cloth){attrs.TEXCOORD_0=acc(new Float32Array(p.clothUV.flat()),'VEC2',5126,34962)}
      else if(p.tex && textures[p.tex]!=null){
        const uv=p.xyz.flatMap(v=>[p.tex==='back'?.5-v[0]/(job.unit*job.model.aspect):.5+v[0]/(job.unit*job.model.aspect),.5-v[1]/job.unit]);
        attrs.TEXCOORD_0=acc(new Float32Array(uv),'VEC2',5126,34962);
      }
      const mesh=doc.meshes.push({name:p.id+' '+p.name,primitives:[{attributes:attrs,indices:acc(index,'SCALAR',5125,34963),material:material(p)}]})-1;
      doc.nodes[p.group].children.push(doc.nodes.push({name:p.id+' '+p.name,mesh,extras:{piece:p.id,material:p.material,
        sewing2d_mm:p.lines.map(r=>r.map(pt=>pt.map(f3))),cut2d_mm:p.cut,seam_ids:p.edges.map(e=>e.id),surfaceLayer:p.surfaceLayer?'overlay-applique':undefined,
        attachmentGuides_mm:p.guides||[],opening_mm:p.open,marks:p.marks}})-1);
      geom.dispose();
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
    const r=PatternEngine.f3;return {model:job.model.label,basis:job.model.provenance,constructionRevision:job.model.constructionRevision||1,units:'mm',scale:job.params,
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


;
/* Infer closed sewable chambers from visible necks and separated tips in a new silhouette.
   Each cut partitions the same projected outline. Hidden interfaces remain a sample-room decision. */
globalThis.PatternPartition=(()=>{
  const scale=10000;
  function scan(loop,y) {
    const xs=[];
    loop.forEach(([x1,y1],i)=>{
      const [x2,y2]=loop[(i+1)%loop.length];
      if((y1>y)!==(y2>y))xs.push(x1+(x2-x1)*(y-y1)/(y2-y1));
    });
    return xs.sort((a,b)=>a-b);
  }
  function neck(front) {
    const rows=Array.from({length:99},(_,i)=>{
      const y=(i+.571)/99, xs=scan(front.loop,y);
      return {y,width:xs.length?xs.at(-1)-xs[0]:0,clean:xs.length===2&&!front.holes.some(r=>scan(r,y).length)};
    });
    let best=null;
    for(let i=25;i<72;i++){
      if(!rows.slice(i-2,i+3).every(r=>r.clean))continue;
      const waist=rows.slice(i-2,i+3).reduce((s,r)=>s+r.width,0)/5;
      const high=Math.max(...rows.slice(Math.max(0,i-31),i-9).map(r=>r.width));
      const low=Math.max(...rows.slice(i+10,Math.min(99,i+32)).map(r=>r.width));
      const strength=1-waist/Math.max(.001,Math.min(high,low));
      if(waist>.11&&strength>.23&&(!best||strength>best.strength))best={y:rows[i].y,strength};
    }
    return best?.y??null;
  }
  function sections(front) {
    const C=ClipperLib,point=([x,y])=>({X:Math.round(scale*x),Y:Math.round(scale*y)});
    const paths=[front.loop,...front.holes].map(r=>r.map(point));
    return (from,to)=>{
      const clipper=new C.Clipper(),solution=new C.Paths();
      clipper.AddPaths(paths,C.PolyType.ptSubject,true);
      clipper.AddPath([[-.1,from],[1.1,from],[1.1,to],[-.1,to]].map(point),C.PolyType.ptClip,true);
      clipper.Execute(C.ClipType.ctIntersection,solution,C.PolyFillType.pftEvenOdd,C.PolyFillType.pftEvenOdd);
      const outer=solution.filter(C.Clipper.Orientation),inner=solution.filter(r=>!C.Clipper.Orientation(r));
      const norm=r=>r.map(p=>[p.X/scale,p.Y/scale]);
      return outer.map(r=>{
        const loop=norm(r),holes=inner.filter(h=>C.Clipper.PointInPolygon(h[0],r)!==0).map(norm);
        const xs=loop.map(p=>p[0]),ys=loop.map(p=>p[1]);
        return {loop,holes,x:Math.min(...xs),width:Math.max(...xs)-Math.min(...xs),height:Math.max(...ys)-Math.min(...ys),
          area:Math.abs(PatternEngine.area(loop))-holes.reduce((s,h)=>s+Math.abs(PatternEngine.area(h)),0)};
      }).sort((a,b)=>a.x-b.x);
    };
  }
  function propose(front,side,mode='auto'){
    const depth=side?side.aspect:.25;
    const one=[{name:'主体',color:front.color,kind:'band',loop:front.loop,holes:front.holes,depth,z:0,parent:null}];
    if(mode==='single')return one;
    const mid=neck(front),slice=sections(front);
    // Keep an end cut only when it separates two substantial connected tips and leaves the middle joined.
    function endCut(top){
      const stop=top?Math.min(.34,(mid??.59)-.15):Math.min(.32,1-(mid??.43)-.15);
      for(let t=stop;t>.10;t-=.025){
        const y=top?t:1-t;
        if(front.holes.some(r=>scan(r,y).length))continue;
        const parts=top?slice(-.01,y):slice(y,1.01);
        if(parts.length!==2||parts.some(p=>p.area<.018||p.height<.10||p.width<.07))continue;
        if((top?slice(y,mid??.62):slice(mid??.40,y)).length===1)return y;
      }return null;
    }
    const up=endCut(true),down=endCut(false);
    if(mid==null&&up==null&&down==null)return one;
    const cuts=[-.01,up,mid,down,1.01].filter(v=>v!=null),parts=[];
    let upper=-1,lower=-1;
    const spanAt=(sideY)=>{const xs=side?scan(side.loop,Math.min(.98,Math.max(.02,sideY))):[];return xs.length?(xs.at(-1)-xs[0])*side.aspect:depth};
    function append(s,name,asTip,parent){
      const depthMmRatio=asTip?Math.min(depth,Math.max(.055,Math.min(s.height*.78,s.width*front.aspect*.80))):
        Math.min(depth,Math.max(.09,spanAt(s.loop.reduce((v,p)=>v+p[1],0)/s.loop.length)));
      parts.push({name,color:front.color,kind:'band',loop:s.loop,holes:s.holes,depth:depthMmRatio,z:0,parent});
      return parts.length-1;
    }
    // Add the central body before its attachments so indices are stable in the project file.
    for(let i=0;i<cuts.length-1;i++){
      const a=cuts[i],b=cuts[i+1];
      if(b===up||a===down)continue;
      const regions=slice(a,b);if(regions.length!==1||regions[0].area<.065)return one;
      const upperBody=mid!=null&&b===mid;
      const index=append(regions[0],mid==null?'主体':upperBody?'上半身':'下半身',false,null);
      if(upperBody)upper=index;else lower=index;
    }
    if(mid!=null)parts[upper].parent=lower;
    else upper=lower;
    if(up!=null)slice(-.01,up).forEach((r,i)=>append(r,'上方附片 · '+(i?'右':'左'),true,upper));
    if(down!=null)slice(down,1.01).forEach((r,i)=>append(r,'下方附片 · '+(i?'右':'左'),true,lower));
    return parts;
  }
  return {propose};
})();


;
/* Raster input is processed in the browser. Coordinates and project settings travel with the export. */
globalThis.PatternImport=(()=>{
  const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  async function picture(blob){const url=URL.createObjectURL(blob);try{const img=new Image();img.src=url;await img.decode();return img}finally{URL.revokeObjectURL(url)}}
  function crop(im,x,y,w,h,max=900){const s=Math.min(1,max/Math.max(w,h)),c=canvas(Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s)));
    const ctx=c.getContext('2d');ctx.drawImage(im,x,y,w,h,0,0,c.width,c.height);return c}
  function jpeg(im){const c=canvas(im.width,im.height),ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0);return c.toDataURL('image/jpeg',.9)}
  function extract(im,threshold=35){
    const c=crop(im,0,0,im.width,im.height,260),w=c.width,h=c.height,rgba=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
    const sample=(x,y)=>Array.from(rgba.slice((w*y+x)*4,(w*y+x)*4+4));
    const borders=[[0,0],[w-1,0],[w-1,h-1],[0,h-1]].map(([x,y])=>sample(x,y));
    const hasAlpha=borders.filter(p=>p[3]<16).length>=2, bg=[0,1,2].map(i=>borders.map(v=>v[i]).sort((a,b)=>a-b)[2]);
    const mask=new Uint8Array(w*h);
    for(let i=0;i<mask.length;i++){
      const k=i*4;mask[i]=hasAlpha?+(rgba[k+3]>75):+(rgba[k+3]>75&&Math.max(...bg.map((v,j)=>Math.abs(v-rgba[k+j])))>threshold);
    }
    const seen=new Uint8Array(mask.length),parts=[];let main=null;
    for(let i=0;i<mask.length;i++)if(mask[i]&&!seen[i]){
      const todo=[i];seen[i]=1;
      for(let j=0;j<todo.length;j++){const k=todo[j],x=k%w,y=Math.floor(k/w);
        for(const n of [x>0?k-1:-1,x+1<w?k+1:-1,y>0?k-w:-1,y+1<h?k+w:-1])if(n>=0&&mask[n]&&!seen[n]){seen[n]=1;todo.push(n)}}
      if(!main||todo.length>main.length)main=todo;
      if(todo.length>mask.length*.013)parts.push(todo);
    }
    if(!main||main.length<Math.max(20,w*h*.012))throw Error('未找到连续的公仔轮廓。请使用透明底或纯色底正面图，或调整背景阈值。');
    const m=new Uint8Array(mask.length);let left=w,top=h,right=0,bottom=0;
    for(const k of main){m[k]=1;const x=k%w,y=Math.floor(k/w);left=Math.min(left,x);right=Math.max(right,x+1);top=Math.min(top,y);bottom=Math.max(bottom,y+1)}
    const width=right-left,height=bottom-top; if(width<5||height<6)throw Error('轮廓分辨率太低。');
    const stride=w+1,edges=new Map(),point=(x,y)=>y*stride+x;
    function addEdge(a,b){if(!edges.has(a))edges.set(a,[]);edges.get(a).push(b)}
    for(const k of main){const x=k%w,y=Math.floor(k/w),v=point(x,y);
      if(!y||!m[k-w])addEdge(v,v+1);
      if(x+1===w||!m[k+1])addEdge(v+1,v+stride+1);
      if(y+1===h||!m[k+w])addEdge(v+stride+1,v+stride);
      if(!x||!m[k-1])addEdge(v+stride,v);
    }
    const loops=[];
    while(edges.size){
      const start=edges.keys().next().value,ring=[];let v=start;
      do {ring.push({X:v%stride,Y:Math.floor(v/stride)});let choices=edges.get(v);if(!choices?.length)throw Error('轮廓含开放边。');const t=choices.pop();if(!choices.length)edges.delete(v);v=t}while(v!==start);
      if(ring.length>5){
        const paths=ClipperLib.Clipper.SimplifyPolygon(ring,ClipperLib.PolyFillType.pftNonZero);
        for(const path of paths){const clean=ClipperLib.Clipper.CleanPolygon(path,1.0);
          if(clean.length>=3&&Math.abs(ClipperLib.Clipper.Area(clean))>width*height*.002)loops.push(clean)}
      }
    }
    loops.sort((a,b)=>Math.abs(ClipperLib.Clipper.Area(b))-Math.abs(ClipperLib.Clipper.Area(a)));
    if(!loops.length)throw Error('轮廓太小或存在断口。');
    const normal=p=>p.map(v=>[(v.X-left)/width,(v.Y-top)/height]);
    const holes=loops.slice(1).filter(r=>ClipperLib.Clipper.PointInPolygon(r[0],loops[0])!==0).map(normal);
    const view=crop(im,left/w*im.width,top/h*im.height,width/w*im.width,height/h*im.height);
    const ch=[0,1,2].map(j=>{const a=main.filter((_,i)=>i%7===0).map(k=>rgba[k*4+j]).sort((a,b)=>a-b);return a[Math.floor(a.length/2)]});
    return {loop:normal(loops[0]),holes,aspect:view.width/view.height,image:jpeg(view),color:'#'+ch.map(x=>x.toString(16).padStart(2,'0')).join(''),components:parts.length};
  }
  async function digest(file){if(!globalThis.crypto?.subtle)return '';const b=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());return Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('')}
  function validateModel(model){
    if(!model||typeof model.id!=='string'||typeof model.label!=='string'||!Array.isArray(model.parts)||!model.parts.length||model.parts.length>48||!(model.aspect>0&&model.aspect<12))throw Error('项目缺少有效部件或视图比例。');
    const both=p=>Array.isArray(p)&&p.length>=2&&p.length<=4&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<=12);
    for(const part of model.parts){
      if(!['loft','pouch','flat','band'].includes(part.kind)||typeof part.name!=='string'||!/^#[0-9a-f]{6}$/i.test(part.color)||!(part.depth>0&&part.depth<=12)||!Number.isFinite(part.z)||Math.abs(part.z)>3)throw Error('项目部件参数不完整。');
      const points=part.rows||part.loop;if(!Array.isArray(points)||points.length<3||points.length>1100||!points.every(both))throw Error('项目轮廓点无效。');
      if(part.rows&&(!part.rows.every(p=>p.length>=3)||part.rows.some((p,k)=>p[2]<p[1]||(k&&p[0]<=part.rows[k-1][0]))))throw Error('截面次序或左右边界无效。');
      if(part.n!==undefined&&(!Number.isInteger(part.n)||part.n<3||part.n>16))throw Error('分瓣数量无效。');
      if(part.smooth!==undefined&&(!Number.isInteger(part.smooth)||part.smooth<0||part.smooth>2))throw Error('平滑级别无效。');
      if(part.holes&&(!Array.isArray(part.holes)||part.holes.length>16||part.holes.some(h=>!Array.isArray(h)||h.length<3||h.length>500||!h.every(both))))throw Error('内孔轮廓无效。');
      if(part.parent!=null&&(!Number.isInteger(part.parent)||part.parent<0||part.parent>=model.parts.length||model.parts[part.parent]===part))throw Error('部件连接关系无效。');
    }
    if([...Object.values(model.images||{}),...Object.values(model.textures||{})].some(s=>typeof s!=='string'||s.length>11000000||!/^data:image\/(png|jpeg);base64,[a-z0-9+/=\s]+$/i.test(s)))throw Error('项目图像必须是内嵌 PNG 或 JPEG。');
    return model;
  }
  function preset(id){
    const m=structuredClone(PatternModels[id]),a=PatternAssets[id];
    m.aspect=a.aspect;m.images=a.images;m.textures=a.textures;m.sourceName=a.source;m.hashes=a.sha256;
    return m;
  }
  async function read(file,opts={}){
    if(!file||file.size>45*1024*1024)throw Error('请选择小于 45 MB 的设计图或项目文件。');
    if(file.name.toLowerCase().endsWith('.json')){
      const d=JSON.parse(await file.text());if(d.format!=='muse-plush-project'||d.version!==1)throw Error('不支持的打版项目文件。');
      return {model:validateModel(d.model),params:d.params||{}};
    }
    const hash=await digest(file),found=Object.keys(PatternAssets).find(k=>PatternAssets[k].sha256.includes(hash));
    if(found)return {model:preset(found),matched:true};
    const im=await picture(file);if(im.width*im.height>42e6)throw Error('图像过大。请压缩到 4200 万像素以内再导入。');
    const triple=opts.mode==='three',third=im.width/3,top=opts.trim?.[0]??0,bottom=opts.trim?.[1]??1;
    const slice=i=>triple?crop(im,i*third,top*im.height,third,(bottom-top)*im.height):im;
    const front=extract(slice(0),opts.threshold||35);let side=null,back=null;
    if(triple){side=extract(slice(1),opts.threshold||35);back=extract(slice(2),opts.threshold||35)}
    const name=file.name.replace(/\.[^.]+$/,'').slice(0,80),parts=PatternPartition.propose(front,side,opts.structure);
    return {model:{id:'design-'+(hash.slice(0,8)||'custom'),label:name,aspect:front.aspect,sourceName:file.name,hashes:[hash],
      provenance:triple?'三视图外轮廓拟合。围条深度按侧面对应高度的宽度推算。':'单视图外轮廓拟合。主体初始厚度上限取高度的四分之一。',
      details:parts.length>1?'根据正面收窄处和分叉，拟定 '+parts.length+' 个闭合部件。可在部件编辑中调整分件和遮挡关系。':'正反片与围条形成主体。需独立车缝的遮挡部件可沿设计稿补画。',
      images:{front:front.image,...(side?{side:side.image,back:back.image}:{})},parts,marks:[]}};
  }
  let pdfLib;
  async function pdfPages(file,opts){
    if(!pdfLib){const modules=globalThis.PatternPdfUrls??PatternPdfSources.map(s=>URL.createObjectURL(new Blob([Uint8Array.from(atob(s),c=>c.charCodeAt(0))],{type:'text/javascript'})));
      pdfLib=await import(modules[0]);pdfLib.GlobalWorkerOptions.workerSrc=modules[1]}
    const task=pdfLib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useWasm:false,useSystemFonts:true,disableFontFace:false});
    const document=await task.promise,results=[];
    try{
      if(document.numPages>12)throw Error('请分批导入，每份最多 12 页设计。');
      for(let i=1;i<=document.numPages;i++){
        const page=await document.getPage(i),v=page.getViewport({scale:1}),viewport=page.getViewport({scale:1500/Math.max(v.width,v.height)});
        const output=canvas(Math.ceil(viewport.width),Math.ceil(viewport.height));
        await page.render({canvasContext:output.getContext('2d'),canvas:output,viewport}).promise;
        const png=await new Promise(resolve=>output.toBlob(resolve,'image/png'));
        const sheet=new File([png],file.name.replace(/\.pdf$/i,'')+'-'+i+'.png',{type:'image/png'});
        results.push(await read(sheet,opts));page.cleanup();
      }
    }finally{await document.destroy()}
    return results;
  }
  async function batch(file,opts={}){
    if(file.size>45*1024*1024)throw Error('每份设计文件最多 45 MB。');
    if(/\.(pdf|zip)$/i.test(file.name)){
      const hash=await digest(file);
      if(['a50317eb0f65d0588e4b2725b2a07823ca49494c9b654c2205beb3c098e2f975','2bf91a53416d7ec62be54b66236e7f710f3a013caf799f2de098f289886f68a1'].includes(hash))
        return ['ZIPP','BOLT','LUNA','MOKI'].map(id=>({model:preset(id),matched:true}));
      if(/\.pdf$/i.test(file.name))return pdfPages(file,opts);
      const archive=new Uint8Array(await file.arrayBuffer());let projectCount=0,projectBytes=0;
      const saved=fflate.unzipSync(archive,{filter:item=>{
        const path=item.name.replaceAll('\\','/');
        if(path.includes('__MACOSX/')||path.split('/').at(-1)!=='design.plush.json')return false;
        projectCount++;projectBytes+=item.originalSize;
        if(projectCount>12||projectBytes>50*1024*1024||item.originalSize>45*1024*1024)throw Error('资源包内工程数或解压体积超过限额。');
        return true;
      }});
      if(projectCount){const projects=[];for(const data of Object.values(saved))projects.push(await read(new File([data],'design.plush.json',{type:'application/json'}),opts));return projects;}
      let count=0,expanded=0;
      const files=fflate.unzipSync(archive,{filter:f=>{
        if(!/\.(png|jpe?g|webp)$/i.test(f.name)||f.name.includes('__MACOSX')||f.name.split('/').at(-1).startsWith('.'))return false;
        count++;expanded+=f.originalSize;if(count>12||expanded>50*1024*1024||f.originalSize>12*1024*1024)throw Error('ZIP 超过 12 张或图像解压体积过大。');return true;}});
      const results=[];for(const [name,data] of Object.entries(files)){results.push(await read(new File([data],name.split('/').at(-1)),opts))}
      if(!results.length)throw Error('ZIP 内没有 PNG、JPG 或 WebP 设计图。');return results;
    }
    return [await read(file,opts)];
  }
  return {read,batch,preset,validateModel,extract};
})();


;
// Lay out the actual curved panels in the camera plane. All panels share one scale.
globalThis.PatternExplodedLayout = (() => {
  function prepare(geometry, outward) {
    const vertices = geometry.getAttribute('position'), indices = geometry.index;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    const normal = new THREE.Vector3(), largest = new THREE.Vector3();
    for (let i = 0; i < indices.count; i += 3) {
      a.fromBufferAttribute(vertices, indices.getX(i));
      b.fromBufferAttribute(vertices, indices.getX(i + 1)).sub(a);
      c.fromBufferAttribute(vertices, indices.getX(i + 2)).sub(a);
      b.cross(c);
      normal.add(b);
      if (b.lengthSq() > largest.lengthSq()) largest.copy(b);
    }
    if (normal.lengthSq() < largest.lengthSq() * .01) normal.copy(largest);
    if (normal.dot(outward) < 0) normal.negate();
    normal.normalize();
    // Turn the outer face towards the viewer while preserving the vertical grain.
    const horizontal = Math.hypot(normal.x, normal.z);
    const rotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(
      Math.atan2(normal.y, horizontal), horizontal > .04 ? -Math.atan2(normal.x, normal.z) : 0, 0, 'XYZ'
    ));
    const box = new THREE.Box3();
    for (let i = 0; i < vertices.count; i++) {
      box.expandByPoint(a.fromBufferAttribute(vertices, i).applyQuaternion(rotation));
    }
    return {rotation, center:box.getCenter(new THREE.Vector3()), size:box.getSize(new THREE.Vector3())};
  }

  function partition(items, columns, space) {
    const rows = [];
    for (let i = 0; i < items.length; i += columns) rows.push(items.slice(i, i + columns));
    const heights = rows.map(row => Math.max(...row.map(item => item.height)));
    const sumHeights = heights.reduce((sum, value) => sum + value, 0);
    const roomY = space.height - rows.length * space.caption - (rows.length - 1) * space.gap;
    if (roomY <= 0) return null;
    let scale = roomY / sumHeights;
    for (const row of rows) {
      const roomX = space.width - (row.length - 1) * space.gap;
      if (roomX < row.length * space.minWidth) return null;
      const widthAt = s => row.reduce((sum, item) => sum + Math.max(item.width * s, space.minWidth), 0);
      scale = Math.min(scale, roomX / row.reduce((sum, item) => sum + item.width, 0));
      if (widthAt(scale) > roomX) {
        let low = 0, high = scale;
        for (let pass = 0; pass < 14; pass++) {
          const mid = (low + high) / 2;
          if (widthAt(mid) <= roomX) low = mid;
          else high = mid;
        }
        scale = low;
      }
    }
    return {rows, heights, scale, height:sumHeights * scale + space.height - roomY};
  }

  function arrange(meshes, width, height, spread, zoom, right, up) {
    const w = width * zoom, h = height * zoom;
    const cell = Math.sqrt(w * h / meshes.length);
    const gap = Math.min(6 + 24 * spread, cell * .19);
    const caption = cell >= 36 ? 18 : 0;
    const margin = Math.min(10, cell * .06, w * .1, h * .1);
    const space = {width:w - 2 * margin, height:h - 2 * margin, gap, caption, minWidth:caption ? 29 : 0};
    const items = meshes.map(mesh => {
      const {size} = mesh.userData.pose;
      return {mesh, width:Math.max(.001, size.x), height:Math.max(.001, size.y)};
    });
    // Choose row breaks in the front view. Dragging rotates the pieces without
    // changing their reading order or moving them into a different row.
    let best = null, columns = 1;
    for (let n = 1; n <= items.length; n++) {
      if (n * space.minWidth + (n - 1) * space.gap > space.width) break;
      const candidate = partition(items, n, space);
      if (candidate && (!best || candidate.scale > best.scale)) {
        best = candidate; columns = n;
      }
    }
    if (!best) {
      // Dense custom meshes and exceptionally small viewports still get clear cells.
      space.gap = Math.min(gap, Math.min(w,h) / (2 * meshes.length));
      space.caption = 0; space.minWidth = 0;
      columns = Math.max(1, Math.min(items.length, Math.round(Math.sqrt(items.length * w / h))));
    }
    const extent = (s, axis) => Math.abs(axis.x)*s.x + Math.abs(axis.y)*s.y + Math.abs(axis.z)*s.z;
    for (const item of items) {
      const {size} = item.mesh.userData.pose;
      item.width = Math.max(.001, size.x * .65, extent(size,right));
      item.height = Math.max(.001, size.y * .65, extent(size,up));
    }
    const plan = partition(items, columns, space);
    const cells = [];
    let y = (height - plan.height) / 2;
    plan.rows.forEach((row, index) => {
      const widths = row.map(item => Math.max(space.minWidth, item.width * plan.scale));
      const rowWidth = widths.reduce((sum, value) => sum + value, (row.length - 1) * space.gap);
      const rowHeight = plan.heights[index] * plan.scale;
      const extraGap = Math.max(0, space.width - rowWidth) / row.length;
      let x = (width - rowWidth - extraGap * (row.length - 1)) / 2;
      for (const [j,item] of row.entries()) {
        const cy = y + rowHeight / 2;
        cells.push({mesh:item.mesh, x:x + widths[j]/2, y:cy, width:widths[j],
          labelY:cy + item.height * plan.scale / 2 + 2});
        x += widths[j] + space.gap + extraGap;
      }
      y += rowHeight + space.caption + space.gap;
    });
    return {cells, scale:plan.scale, captions:space.caption > 0};
  }
  return {prepare, arrange};
})();

;
globalThis.PatternViewer=class {
  constructor(host,onPick){
    this.host=host;this.onPick=onPick;this.yaw=-.09;this.pitch=.04;this.zoom=1;this.spread=0;
    this.scene=new THREE.Scene();this.content=new THREE.Group();this.scene.add(this.content);
    this.camera=new THREE.OrthographicCamera(-1,1,1,-1,.01,40000);
    this.scene.add(new THREE.AmbientLight(0xffffff,1.85));const key=new THREE.DirectionalLight('#fff5e6',1.65);key.position.set(-240,410,610);this.scene.add(key);
    this.solid=[];this.textures=[];this.nodes=[];this.lines=[];
    const fibers=new Uint8Array(64*64*4);
    for(let i=0;i<64*64;i++){
      const x=i%64,y=Math.floor(i/64);
      const grain=128+31*Math.sin(x*Math.PI*.5+Math.sin(y*Math.PI/8)) + 19*Math.sin((y+x)*Math.PI*.25);
      fibers.set([grain,grain,grain,255],4*i);
    }
    this.clothBump=new THREE.DataTexture(fibers,64,64);this.clothBump.wrapS=this.clothBump.wrapT=THREE.RepeatWrapping;
    this.clothBump.magFilter=THREE.LinearFilter;this.clothBump.minFilter=THREE.LinearFilter;this.clothBump.repeat.set(20,20);this.clothBump.needsUpdate=true;
    this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:false});
    this.renderer.setClearColor(0x000000,0);this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));host.appendChild(this.renderer.domElement);
    this.labels=document.createElement('div');this.labels.className='piece-labels';this.labels.hidden=true;host.appendChild(this.labels);
    const canvas=this.renderer.domElement;canvas.setAttribute('aria-label','可旋转的三维裁片。方向键旋转，加减键缩放，Home 复位。');canvas.tabIndex=0;
    let drag=null;canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,0];canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=[e.clientX,e.clientY,drag[2]+Math.abs(dx)+Math.abs(dy)];this.yaw-=dx*.012;this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch+dy*.009));this.draw()});
    canvas.addEventListener('pointerup',e=>{const tap=drag&&drag[2]<5;drag=null;if(tap){const b=canvas.getBoundingClientRect();const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),this.camera);const hit=ray.intersectObjects(this.nodes.filter(n=>n.visible),false)[0];if(hit)this.onPick(hit.object.userData.id)}});
    canvas.addEventListener('pointercancel',()=>{drag=null});
    canvas.addEventListener('wheel',e=>{e.preventDefault();this.scale(Math.exp(-e.deltaY*.0012))},{passive:false});
    canvas.addEventListener('keydown',e=>{const dir={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key];if(dir){e.preventDefault();this.yaw+=dir[0];this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch+dir[1]));this.draw()}if(e.key==='+'||e.key==='=')this.scale(1.12);if(e.key==='-')this.scale(.89);if(e.key==='Home')this.reset()});
    this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(host);
  }
  set(job){
    this.job=job;this.content.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});this.content.clear();this.textures.forEach(t=>t.dispose());
    this.nodes=[];this.lines=[];this.textures=[];this.labels.replaceChildren();this.selected=null;this.peel=false;this.isolate=false;this.focusGroups=null;
    this.exploding=false;this.spread=0;const tex={};
    for(const key of ['front','back'])if(job.model.images?.[key]){
      tex[key]=new THREE.TextureLoader().load(job.model.textures?.[key]||job.model.images[key],()=>this.draw());tex[key].colorSpace=THREE.SRGBColorSpace;
      this.textures.push(tex[key]);
    }
    if(job.pieces.some(p=>p.cloth)&&PatternFiles.clothMap){
      tex.cloth=new THREE.TextureLoader().load(PatternFiles.clothMap(),()=>this.draw());
      tex.cloth.wrapS=tex.cloth.wrapT=THREE.RepeatWrapping;tex.cloth.colorSpace=THREE.SRGBColorSpace;this.textures.push(tex.cloth);
    }
    for(const p of job.pieces){
      const geom=new THREE.BufferGeometry();
      geom.setAttribute('position',new THREE.Float32BufferAttribute(p.xyz.flat(),3));geom.setIndex(p.faces.flat());geom.computeVertexNormals();geom.computeBoundingBox();
      const uv=p.cloth&&p.clothUV?p.clothUV.flat():p.xyz.flatMap(([x,y])=>[p.tex==='back'?.5-x/(job.unit*job.model.aspect):.5+x/(job.unit*job.model.aspect),.5+y/job.unit]);
      geom.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      const map=(p.cloth?tex.cloth:tex[p.tex])||null;
      const mat=new THREE.MeshStandardMaterial({color:map&&!p.cloth?'#ffffff':p.color,map,bumpMap:this.clothBump,bumpScale:.08,roughness:1,metalness:0,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
      const obj=new THREE.Mesh(geom,mat);obj.userData={id:p.id,piece:p,map};this.content.add(obj);this.nodes.push(obj);
      const outward=new THREE.Vector3(...p.center).sub(new THREE.Vector3(...job.groups[p.group].center));
      if(outward.lengthSq()<1e-8)outward.set(0,0,p.tex==='back'?-1:1);
      obj.userData.pose=PatternExplodedLayout.prepare(geom,outward);
      const tag=document.createElement('button');tag.type='button';tag.className='piece-tag';tag.dataset.piece=p.id;
      tag.setAttribute('aria-label',p.id+' '+p.name);tag.title=p.id+' · '+p.name;tag.append(document.createTextNode(p.id));
      const name=document.createElement('span');name.textContent=' '+p.name.split('·').pop().trim();tag.append(name);
      tag.onclick=()=>this.onPick(p.id);this.labels.append(tag);obj.userData.tag=tag;
      const pos=[];for(const ring of p.rings)for(const [k,j] of ring.entries())pos.push(...p.xyz[j],...p.xyz[ring[(k+1)%ring.length]]);
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#31504c',transparent:true,opacity:.5}));obj.add(l);this.lines.push(l);
      const stitchGuides=new THREE.Group();obj.userData.guides=stitchGuides;obj.add(stitchGuides);
      const markPath=(points,color)=>{
        if(!points||points.length<2)return;
        const track=new THREE.BufferGeometry();track.setAttribute('position',new THREE.Float32BufferAttribute(points.flat(),3));
        stitchGuides.add(new THREE.Line(track,new THREE.LineBasicMaterial({color,depthWrite:false})));
      };
      for(const s of p.guides||[])markPath(s.xyz,'#216895');
      markPath(p.open?.xyz,'#c6531e');
    }
    this.H=job.params.height;
    this.refresh();
  }
  scale(f){this.zoom=Math.max(.45,Math.min(3.5,this.zoom*f));this.draw()}
  reset(){this.yaw=-.09;this.pitch=.04;this.zoom=1;this.draw()}
  refresh(){
    if(!this.job)return;
    const scope=this.focusGroups;
    const bounds=new THREE.Box3();
    this.nodes.forEach((mesh,i)=>{
      const p=mesh.userData.piece,g=this.job.groups[p.group];
      const active=!this.selected||this.selected===p.id;
      mesh.visible=(!scope||scope.includes(p.group))&&(!this.isolate||active);
      if(!this.exploding){
        mesh.position.set(0,0,0);mesh.quaternion.identity();mesh.scale.setScalar(1);
        if(this.peel&&this.selected===p.id){
          const local=new THREE.Vector3(...p.center).sub(new THREE.Vector3(...g.center));
          if(!local.lengthSq())local.set(0,0,p.tex==='back'?-1:1);
          mesh.position.addScaledVector(local.normalize(),this.H*.29);
        }
        if(mesh.visible)bounds.union(mesh.geometry.boundingBox.clone().translate(mesh.position));
      }
      mesh.userData.tag.hidden=!mesh.visible;mesh.userData.tag.setAttribute('aria-pressed',String(this.selected===p.id));
      const map=this.fabricOnly?null:mesh.userData.map;
      if(mesh.material.map!==map){mesh.material.map=map;mesh.material.needsUpdate=true}
      mesh.material.color.set(map&&!p.cloth?'#ffffff':p.color);
      mesh.material.emissive.set(this.selected===p.id?'#80551b':'#000000');mesh.material.emissiveIntensity=.27;
      this.lines[i].visible=this.showSeams||this.selected===p.id||this.exploding;
      mesh.userData.guides.visible=!!this.showSeams;
    });
    this.visibleMeshes=this.nodes.filter(mesh=>mesh.visible);this.labels.hidden=!this.exploding;
    this.bounds=bounds.isEmpty()?null:bounds;this.draw();
  }
  drawExploded(w,h){
    const sy=Math.sin(this.yaw),cy=Math.cos(this.yaw),sp=Math.sin(this.pitch),cp=Math.cos(this.pitch);
    const right=new THREE.Vector3(cy,0,-sy),up=new THREE.Vector3(-sy*sp,cp,-cy*sp);
    const forward=new THREE.Vector3(sy*cp,sp,cy*cp);
    const layout=PatternExplodedLayout.arrange(this.visibleMeshes,w,h,this.spread,this.zoom,right,up);
    this.labels.hidden=!layout.captions;
    let depth=0;
    for(const cell of layout.cells){
      const mesh=cell.mesh,{pose,tag}=mesh.userData;
      mesh.quaternion.copy(pose.rotation);mesh.scale.setScalar(layout.scale);
      mesh.position.copy(right).multiplyScalar(cell.x-w/2).addScaledVector(up,h/2-cell.y).addScaledVector(pose.center,-layout.scale);
      depth=Math.max(depth,pose.size.length()*layout.scale);
      if(layout.captions){
        tag.style.left=cell.x+'px';tag.style.top=cell.labelY+'px';tag.style.maxWidth=cell.width+'px';
        tag.firstElementChild.hidden=layout.cells.length>10||cell.width<86;
      }
    }
    const c=this.camera,distance=Math.max(w,h,depth,1)*2;
    c.left=-w/2;c.right=w/2;c.top=h/2;c.bottom=-h/2;c.near=.01;c.far=distance*3;
    c.position.copy(forward).multiplyScalar(distance);c.lookAt(0,0,0);c.updateProjectionMatrix();
  }
  draw(){
    if(!this.job||!this.host.clientWidth||!this.host.clientHeight)return;
    const w=this.host.clientWidth,h=this.host.clientHeight,r=w/h,H=this.H;
    if(!this.visibleMeshes?.length)return;
    if(this.width!==w||this.height!==h){this.renderer.setSize(w,h,false);this.width=w;this.height=h}
    if(this.exploding){this.drawExploded(w,h);this.renderer.render(this.scene,this.camera);return}
    if(!this.bounds)return;
    const center=this.bounds.getCenter(new THREE.Vector3()),size=this.bounds.getSize(new THREE.Vector3());
    const horizontal=size.x*Math.abs(Math.cos(this.yaw))+size.z*Math.abs(Math.sin(this.yaw));
    const vertical=size.y*Math.abs(Math.cos(this.pitch))+Math.abs(Math.sin(this.pitch))*(size.x*Math.abs(Math.sin(this.yaw))+size.z*Math.abs(Math.cos(this.yaw)));
    const span=Math.max(vertical,horizontal/r,1)*1.21/this.zoom;
    const c=this.camera;c.left=-span*r/2;c.right=span*r/2;c.top=span/2;c.bottom=-span/2;c.near=.01;c.far=40000;
    c.position.set(H*3*Math.sin(this.yaw)*Math.cos(this.pitch),H*3*Math.sin(this.pitch),H*3*Math.cos(this.yaw)*Math.cos(this.pitch)).add(center);
    c.lookAt(center);c.updateProjectionMatrix();
    this.renderer.render(this.scene,c);
  }
};


;
(() => {
  'use strict';
  const $=id=>document.getElementById(id),html=PatternFiles.xml;
  let model,job,mode='assembly',viewer,selected='',generation=0,editPoints=[],batchIds=Object.keys(PatternModels),flatFocus=false;
  let sections=[],section=null;
  const library=new Map();
  const number=id=>$(id).value===''?null:Number($(id).value);
  const params=()=>({height:number('height'),sa:number('sa'),depth:number('depth'),density:number('density'),warp:number('warp'),weft:number('weft')});
  const opt=(v,s)=>{const o=document.createElement('option');o.value=v;o.textContent=s;return o};
  const say=(s,bad=false)=>{$('status').textContent=s;$('status').classList.toggle('error',bad)};
  function getSections(){
    const template=PatternModels[model.id],guide=model.constructionRevision===template?.constructionRevision&&model.constructionRevision>=2?globalThis.PatternAssemblyGuide?.[model.id]:null;
    const used=new Set(), items=[];
    for(const part of guide?.parts||[]){
      const indices=part.groups.map(i=>{
        const found=model.parts.findIndex(p=>p.name===template?.parts[i]?.name);
        return found>=0?found:model.parts.length===template?.parts.length?i:-1;
      }).filter(i=>job.groups[i]);
      if(indices.length){indices.forEach(i=>used.add(i));items.push({...part,groups:indices})}
    }
    job.groups.forEach((g,i)=>{if(!used.has(i))items.push({id:'group-'+i,name:g.name,groups:[i],join:''})});
    return items;
  }
  function filteredGroups(){
    const group=$('group').value;
    return group===''?(section?.groups||null):[Number(group)];
  }
  function syncViewer(){
    if(!viewer)return;
    viewer.focusGroups=mode==='explode'?filteredGroups():null;
    viewer.exploding=mode==='explode';
    viewer.spread=viewer.exploding?Number($('explode').value)/100:0;
    viewer.refresh();
  }
  function drawParts(){
    const active=mode==='explode'||mode==='flat'; $('drillControls').hidden=!active;
    if(!active)return;
    const groups=filteredGroups();$('drillBack').hidden=!groups;
    $('drillParts').replaceChildren(...sections.map(s=>{const b=document.createElement('button');b.type='button';b.dataset.section=s.id;
      b.textContent=s.name;b.setAttribute('aria-pressed',String(section?.id===s.id));b.onclick=()=>focusSection(s.id);return b}));
    $('drillDescription').textContent=section?.join||(mode==='explode'?'点击裁片或片号可放大对应部件。':'选择部件可筛出对应裁片。');
  }
  function focusSection(id){
    section=sections.find(s=>s.id===id)||null;selected='';flatFocus=false;$('group').value='';
    if(viewer){viewer.selected=null;viewer.peel=false;viewer.isolate=false;viewer.zoom=1}
    syncViewer();drawParts();listPieces();panels();updateInfo();
  }
  $('drillBack').onclick=()=>focusSection(null);
  function enableExport(valid){for(const el of document.querySelectorAll('[data-dl],#download,#batchDownload'))el.disabled=!valid}
  function setParameters(p){for(const [id,v] of Object.entries({height:250,sa:6,depth:1,density:'',warp:'',weft:'',...p}))if($(id))$(id).value=v??''}
  function put(m,p={}){
    const next=PatternEngine.generate(m,{height:250,sa:6,depth:1,...p});
    model=m;job=next;setParameters(next.params);selected='';section=null;$('group').value='';mode='assembly';generation++;
    library.set(m.id,{model:m,params:next.params}); flatFocus=false;
    $('family').textContent=PatternAssets[m.id]?'MAF  /  SPACE PATROL':'自定义设计  /  PATTERN STUDIO';$('title').textContent=m.label;
    $('views').replaceChildren();for(const k of ['front','side','back'])if(m.images?.[k]){const img=new Image();img.src=m.images[k];img.alt=({front:'正面',side:'侧面',back:'背面'})[k];$('views').append(img)}
    $('construction').textContent=m.details||'';$('notes').textContent=m.provenance+'  当前高度与缝份用于首样。';
    if($('catalogReturn')&&PatternAssets[m.id]){$('catalogReturn').dataset.lookModel=m.id;$('catalogReturn').href='?model='+m.id.toLowerCase()+'#finished'}
    refreshVariants();refreshJob();setMode('assembly');enableExport(true);viewer?.reset();say('首样纸样已载入。');
  }
  function refreshVariants(){
    const list=Object.keys(PatternModels).map(id=>({id,label:PatternModels[id].label,img:PatternAssets[id].images.front}));
    for(const [id,{model:m}] of library)if(!PatternAssets[id])list.push({id,label:m.label,img:m.images?.front});
    $('batchDownload').hidden=batchIds.length<2;$('batchDownload').textContent='导出 '+batchIds.length+' 款';
    $('variants').replaceChildren();$('seriesCount').textContent=String(list.length).padStart(2,'0')+' 款';
    for(const it of list){const b=document.createElement('button');b.className='variant'+(it.id===model.id?' current':'');b.setAttribute('aria-pressed',String(it.id===model.id));
      const im=new Image();if(it.img)im.src=it.img;im.alt='';const t=document.createElement('div'),name=document.createElement('b'),small=document.createElement('small');name.textContent=it.label;small.textContent=PatternAssets[it.id]?'三视图':'自定义';t.append(name,small);b.append(im,t);
      b.onclick=()=>{if(it.id!==model.id){const saved=library.get(it.id);put(saved?.model||PatternImport.preset(it.id),saved?.params)}};
      b.ondblclick=()=>{if(PatternAssets[it.id])put(PatternImport.preset(it.id))};$('variants').append(b)}
  }
  function refreshJob(){
    $('partCount').textContent=job.groups.length;$('pieceCount').textContent=job.pieces.length;$('seamCount').textContent=job.seams.length;
    $('trialIssues').hidden=!job.warnings.length;$('trialSummary').textContent='本款试缝要点（'+job.warnings.length+'）';
    $('trialList').replaceChildren(...job.warnings.map(w=>{const li=document.createElement('li');li.textContent=w;return li}));
    const prev=$('group').value;$('group').replaceChildren(opt('','全部部件'));job.groups.forEach((g,i)=>$('group').append(opt(i,g.name+'　'+g.indices.length+' 片')));
    $('group').value=prev!==''&&Number(prev)<job.groups.length?prev:'';
    selected=job.pieces.some(p=>p.id===selected)?selected:'';
    sections=getSections();section=sections.find(s=>s.id===section?.id)||null;
    if(viewer){viewer.set(job);viewer.selected=selected||null;syncViewer()}else renderFallback();
    listPieces();panels();updateInfo();drawParts();
  }
  function generate(){
    const part=$('group').value;
    try{const temp=PatternEngine.generate(model,params());job=temp;library.set(model.id,{model,params:job.params});generation++;refreshJob();$('group').value=part;
      enableExport(true);
      say('尺寸已更新。缝边已重新配对。');
    }catch(e){enableExport(false);say(e.message,true)}
  }
  function renderFallback(){
    $('fallback').replaceChildren();const im=new Image();if(model.images?.front)im.src=model.images.front;im.alt='正面设计稿';const p=document.createElement('p');p.textContent='当前浏览器未启用 WebGL。纸样与文件导出仍可使用。';$('fallback').append(im,p);$('fallback').hidden=false;
  }
  function listPieces(){
    const groups=filteredGroups();$('piece').replaceChildren(opt('','选择单片…'));
    job.pieces.filter(p=>!groups||groups.includes(p.group)).forEach(p=>$('piece').append(opt(p.id,p.id+'　'+p.name)));$('piece').value=selected;
  }
  function pick(id,adjust=true){
    selected=id||'';const p=job.pieces.find(p=>p.id===id);if(p&&adjust)$('group').value=p.group;
    if(viewer){viewer.selected=selected||null;if(!selected){viewer.peel=false;viewer.isolate=false}viewer.refresh()}
    listPieces();updateInfo();for(const el of $('flat').children)el.classList.toggle('selected',el.dataset.id===selected);
  }
  function updateInfo(){
    const p=job.pieces.find(p=>p.id===selected),g=p?job.groups[p.group]:$('group').value!==''?job.groups[+$('group').value]:null;
    $('pieceInfo').textContent=p?p.material+' · 裁 1 片　'+p.edges.map(e=>e.id).join(' / '):g?g.name+' · '+g.indices.join(' / '):'点选模型或裁片编号，可查看该片的纸样和配缝关系。';
    $('peel').disabled=!p||!viewer;$('solo').disabled=!p||(!viewer&&mode!=='flat');
    $('peel').textContent=viewer?.peel?'装回所选片':'拆出所选片';$('solo').textContent=(mode==='flat'?flatFocus:viewer?.isolate)?'显示全部':'单片查看';
    const groupScope=g?[g]:(section?.groups||[]).map(i=>job.groups[i]);
    $('fillResult').textContent=groupScope.length?groupScope.map(item=>item.name+' '+item.volumeL.toFixed(3)+' L'+(item.kind==='flat'?' · 薄片':item.fillG==null?'':' · '+item.fillG.toFixed(1)+' g')).join(' / '):'选择部件查看腔体体积。填充密度用同批试样的净填重除以体积。';
    const scope=p?[p]:job.pieces.filter(q=>!groupScope.length||groupScope.includes(job.groups[q.group]));const peak=Math.max(...scope.map(k=>k.strain.peakPct));
    const broad=scope.reduce((a,b)=>a.strain.p95Pct>=b.strain.p95Pct?a:b);
    $('strain').textContent=`${broad.id} ${broad.name} 的面积加权 95 分位伸长为 ${broad.strain.p95Pct.toFixed(1)}%，所选范围的局部峰值为 ${peak.toFixed(1)}%。`+(job.params.warp!=null&&job.params.weft!=null?'已录入纵向 '+job.params.warp+'%、横向 '+job.params.weft+'%。':'用同批样布的纵横伸长和回弹复核。');
    const connects=job.assembly.filter(a=>!groupScope.length||groupScope.some(g=>a.child===g.name||a.parent===g.name));
    const rows=connects.map(a=>{const item=document.createElement('p'),title=document.createElement('b');title.textContent=a.id+'　'+a.child+' / '+a.parent;item.append(title,document.createElement('br'));
      if(a.correspondences){const dims=a.childStitchMm.toFixed(1)+' / '+a.parentStitchMm.toFixed(1)+' mm';
        item.append(`${a.closed?'整圈对位':'两端对位'} · 两侧净长 ${dims}，相差 ${a.fitDifferenceMm.toFixed(1)} mm。${a.registration==='assembled-intersection'?'三维交线':'试装拟线'}，配对点最大间距 ${a.gapMm.toFixed(1)} mm。`);
      }else item.append('设计定位点，装配段需在样布上标定。');return item;});
    $('mountInspect').replaceChildren(...rows);if(!rows.length)$('mountInspect').textContent='这部分独立成件。';
  }
  function panels(){
    const focus=flatFocus&&selected;$('flat').classList.toggle('focus',!!focus);$('flat').replaceChildren();
    const groups=filteredGroups();
    for(const p of job.pieces.filter(p=>focus?p.id===selected:!groups||groups.includes(p.group))){const b=document.createElement('button');b.className='tile';b.dataset.id=p.id;b.title=p.name;b.setAttribute('aria-label',p.id+' '+p.name);b.innerHTML=PatternFiles.svg(job,p)+'<span>'+html(p.id+' · '+p.name)+'</span>';b.onclick=()=>{pick(p.id,false);flatFocus=!focus;panels();updateInfo()};$('flat').append(b)}
  }
  function setMode(next){
    if(viewer&&mode!==next){viewer.isolate=false;viewer.peel=false;viewer.zoom=1}
    mode=next;const isFlat=next==='flat';$('flat').hidden=!isFlat;$('render3d').hidden=isFlat;$('viewTools').hidden=isFlat;$('fallback').hidden=isFlat||!!viewer;$('explodeTools').hidden=next!=='explode';
    $('stage').classList.toggle('is-exploded',next==='explode'&&!!viewer);
    $('stageCaption').textContent={assembly:'三维组装',explode:'部件拆解',flat:'原尺寸纸样索引'}[next];$('gesture').textContent=isFlat?'选择单片查看编号与缝线':'拖动旋转 · 滚轮缩放';
    $('seamLegend').hidden=isFlat||!viewer?.showSeams;
    for(const b of document.querySelectorAll('[data-mode]')){b.classList.toggle('on',b.dataset.mode===next);b.setAttribute('aria-pressed',String(b.dataset.mode===next))}
    if(isFlat)panels();drawParts();updateInfo();syncViewer();if(viewer)requestAnimationFrame(()=>viewer.draw());
  }
  async function download(format){
    try{
      // Refuse old output if a field no longer describes the last valid result.
      const p=params();if(['height','sa','depth','density','warp','weft'].some(k=>p[k]!==job.params[k]))throw Error('请先修正规格并重新生成。');
      const run=job,tag=generation;say('正在生成 '+format.toUpperCase()+'…');
      const data=format==='glb'?PatternFiles.glb(run):format==='svg'?PatternFiles.svg(run):format==='pdf'?await PatternFiles.pdf(run):await PatternFiles.pack(run);
      if(tag!==generation)return;
      const f=run.model.label.replace(/[\\/:*?"<>|]/g,'_')+'_'+run.params.height+'mm.'+format;
      const a=document.createElement('a'),t={svg:'image/svg+xml',pdf:'application/pdf',glb:'model/gltf-binary',zip:'application/zip'}[format];
      const url=URL.createObjectURL(new Blob([data],{type:t}));a.href=url;a.download=f;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);say('已生成 '+f);
    }catch(e){say(e.message,true)}
  }
  async function loadFiles(files){
    const box=$('importMsg');box.textContent='正在读取设计…';
    try{const results=[];if(files.length>12)throw Error('每次最多导入 12 份设计。');
      for(const file of files){const items=await PatternImport.batch(file,{mode:$('inputMode').value,structure:$('structureMode').value,threshold:number('threshold')});results.push(...items);if(results.length>12)throw Error('每批最多处理 12 项。')}
      const ids=new Set();for(const x of results){ids.add(x.model.id);PatternEngine.generate(x.model,x.params)}
      for(const x of results)library.set(x.model.id,x);
      batchIds=[...ids];const next=results[0];put(next.model,next.params);$('importDialog').close();if($('finished'))$('studio').scrollIntoView({block:'start'});box.textContent='';say('已读取 '+ids.size+' 款设计并生成裁片。');return true}
    catch(e){box.textContent=e.message;say(e.message,true);return false}finally{$('upload').value=''}
  }
  function showEdit(){
    const g=$('group').value;editPoints=[];$('editSel').replaceChildren(...model.parts.map((p,i)=>opt(i,p.name)));$('editSel').value=g===''?'0':g;$('traceArt').src=model.images?.front||'';editFields();$('editDialog').showModal();
  }
  function editFields(){
    const i=+$('editSel').value,p=model.parts[i];$('editName').value=p.name;$('editMat').value=p.material||'短毛绒';
    $('editD').value=(p.depth*job.unit*job.params.depth).toFixed(2);$('editZ').value=(p.z*job.unit).toFixed(2);
    $('editParent').replaceChildren(opt('','独立主体'),...model.parts.flatMap((v,j)=>j===i?[]:[opt(j,v.name)]));$('editParent').value=p.parent??'';$('editMsg').textContent='';drawTrace();
  }
  function drawTrace(){
    const p=model.parts[+$('editSel').value],r=p.rows?p.rows.map(s=>[s[1],s[0]]).concat(p.rows.slice().reverse().map(s=>[s[2],s[0]])):p.loop;
    const pts=r=>r.map(([x,y])=>x*100+','+y*100).join(' ');
    $('traceOverlay').innerHTML='<polygon points="'+pts(r)+'" fill="#3e785828" stroke="#315e43" stroke-width=".55"/><polyline points="'+pts(editPoints)+'" fill="none" stroke="#e76c28" stroke-width=".8"/>'+editPoints.map(([x,y])=>'<circle cx="'+x*100+'" cy="'+y*100+'" r=".85" fill="#db551f"/>').join('');
  }
  function commitDraft(fn){
    try{const trial=structuredClone(model);fn(trial);PatternImport.validateModel(trial);const checked=PatternEngine.generate(trial,params());model=trial;job=checked;generation++;library.set(model.id,{model,params:job.params});selected='';refreshJob();$('editDialog').close();say('部件和纸样已更新。导出包会保存这些编辑。')}
    catch(e){$('editMsg').textContent=e.message}
  }
  for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>setMode(b.dataset.mode);
  for(const b of document.querySelectorAll('[data-dl]'))b.onclick=()=>download(b.dataset.dl);
  $('download').onclick=()=>download('zip');$('loadBtn').onclick=()=>{$('importMsg').textContent='';$('importDialog').showModal()};
  $('upload').onchange=e=>e.target.files.length&&loadFiles(Array.from(e.target.files));
  document.addEventListener('dragover',e=>e.preventDefault());
  document.addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer.files.length){if(!$('importDialog').open)$('importDialog').showModal();loadFiles(Array.from(e.dataTransfer.files))}});
  $('group').onchange=()=>{section=null;flatFocus=false;pick('',false);panels();syncViewer();drawParts()};$('piece').onchange=()=>pick($('piece').value,false);
  $('explode').oninput=()=>{$('expVal').value=$('explode').value+'%';if(viewer){viewer.spread=+$('explode').value/100;viewer.draw()}};
  $('reset').onclick=()=>viewer?.reset();$('textureBtn').onclick=()=>{if(viewer){viewer.fabricOnly=!viewer.fabricOnly;$('textureBtn').setAttribute('aria-pressed',!!viewer.fabricOnly);viewer.refresh()}};
  $('seamBtn').onclick=()=>{if(viewer){viewer.showSeams=!viewer.showSeams;$('seamBtn').setAttribute('aria-pressed',!!viewer.showSeams);$('seamLegend').hidden=!viewer.showSeams;viewer.refresh()}};
  $('solo').onclick=()=>{if(mode==='flat'){flatFocus=!flatFocus;panels();updateInfo()}else if(viewer){viewer.isolate=!viewer.isolate;viewer.zoom=1;viewer.refresh();updateInfo()}};
  $('peel').onclick=()=>{if(viewer){setMode('assembly');viewer.peel=!viewer.peel;viewer.refresh();updateInfo()}};
  for(const id of ['height','sa','density','depth','warp','weft'])$(id).onchange=generate;
  $('editPart').onclick=showEdit;$('editSel').onchange=editFields;
  $('traceOverlay').onclick=e=>{const b=e.currentTarget.getBoundingClientRect();editPoints.push([(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]);drawTrace()};
  $('undoPoint').onclick=()=>{editPoints.pop();drawTrace()};
  $('replaceLoop').onclick=()=>commitDraft(m=>{
    if(editPoints.length<3)throw Error('先沿当前部件的新外缘点选至少三个点。');
    const p=m.parts[+$('editSel').value];p.loop=editPoints.map(q=>q.slice());p.kind=$('traceKind').value;p.smooth=0;delete p.rows;
  });
  $('savePart').onclick=()=>commitDraft(m=>{const p=m.parts[+$('editSel').value];p.name=$('editName').value.trim()||p.name;p.material=$('editMat').value.trim()||'短毛绒';p.depth=number('editD')/(job.unit*job.params.depth);p.z=number('editZ')/job.unit;p.parent=$('editParent').value===''?null:+$('editParent').value});
  $('newPart').onclick=()=>commitDraft(m=>{if(editPoints.length<3)throw Error('先沿新部件外缘点选至少三个点。');m.parts.push({kind:$('traceKind').value,name:'新部件 '+(m.parts.length+1),material:$('editMat').value,color:'#bfa781',depth:.10,z:.10,loop:editPoints.map(p=>p.slice()),parent:+$('editSel').value})});
  $('removePart').onclick=()=>commitDraft(m=>{if(m.parts.length<2)throw Error('请至少保留一个部件。');const n=+$('editSel').value;m.parts.splice(n,1);m.parts.forEach(p=>{if(p.parent===n)p.parent=null;else if(p.parent>n)p.parent--})});
  $('knowledge').innerHTML=PatternKnowledge.map(k=>'<section><h3>'+html(k.title)+'</h3><p>'+html(k.lede)+'</p>'+k.entries.map(([x,y])=>'<p><b>'+html(x)+'</b>　'+html(y)+'</p>').join('')+'<p>'+k.sources.map(([x,y])=>'<a href="'+html(y)+'" target="_blank" rel="noreferrer">'+html(x)+'</a>').join(' · ')+'</p></section>').join('');
  $('knowledgeBtn').onclick=()=>$('knowledgeDialog').showModal();
  try{viewer=new PatternViewer($('render3d'),id=>{
    if(mode==='explode'&&!filteredGroups()){const p=job.pieces.find(x=>x.id===id),s=sections.find(x=>x.groups.includes(p?.group));if(s)focusSection(s.id)}
    pick(id,mode!=='explode');
  })}catch(e){viewer=null;console.info('WebGL unavailable:',e.message)}
  function routePreset(url=new URL(location.href)){
    const query=url.searchParams.get('model')?.toUpperCase();
    return query&&Object.hasOwn(PatternModels,query)?query:'ZIPP';
  }
  function openProduct(id){
    const stored=library.get(id);
    if(stored?.model&&stored.model.constructionRevision!==PatternModels[id].constructionRevision){
      const original=stored.model,alias=id+'-import-v'+(original.constructionRevision||1);
      library.set(alias,{model:{...original,id:alias,label:original.label+' · 导入纸样'},params:stored.params});
      put(PatternImport.preset(id));return;
    }
    if(model?.id===id){setMode('assembly');return}
    put(stored?.model||PatternImport.preset(id),stored?.params);
  }
  const catalog=$('resources');
  put(PatternImport.preset(catalog?routePreset():'ZIPP'));
  if(catalog){
    let pendingLook=null;
    function routeStudio(url,scroll){
      pendingLook=null;
      openProduct(routePreset(url));
      const requested=url.searchParams.get('mode');setMode(['flat','explode'].includes(requested)?requested:'assembly');
      focusSection(url.searchParams.get('section'));
      if(scroll){$('studio').scrollIntoView({block:'start'});$('title').focus({preventScroll:true})}
    }
    document.addEventListener('click',event=>{
      const link=event.target.closest('a[data-view-product],a[data-studio-action]');
      if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();if(location.href!==link.href)history.pushState(null,'',link.href);
      routeStudio(new URL(link.href),true);
    });
    window.addEventListener('popstate',()=>{if(location.hash==='#studio')routeStudio(new URL(location.href),false)});
    document.addEventListener('lookbook:product',e=>{pendingLook=e.detail});
    const visibleStudio=new IntersectionObserver(entries=>{if(pendingLook&&entries.some(e=>e.isIntersecting)){
      const next=pendingLook;pendingLook=null;if(model.id!==next)openProduct(next);
    }},{threshold:.04});visibleStudio.observe($('studio'));
    if(location.hash==='#studio')routeStudio(new URL(location.href),false);
  }
  async function downloadBatch(){const button=$('batchDownload');if(button.disabled)return;button.disabled=true;
    try{const archive={},targets=batchIds.map(id=>library.get(id)||{model:PatternImport.preset(id)});
      for(const [i,t] of targets.entries()){const item=PatternEngine.generate(t.model,t.params);say('正在导出 '+item.model.label+'…');
        const safe=String(i+1).padStart(2,'0')+'-'+t.model.id.replace(/[^a-zA-Z0-9_-]/g,'_');const pack=fflate.unzipSync(await PatternFiles.pack(item));for(const [k,v] of Object.entries(pack))archive[safe+'/'+k]=v;}
      const url=URL.createObjectURL(new Blob([PatternFiles.zipFiles(archive)],{type:'application/zip'})),a=document.createElement('a');a.href=url;a.download='Pattern-Studio-'+targets.length+'.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);say('整组裁片包已生成。');
    }catch(e){say(e.message,true)}finally{button.disabled=$('download').disabled}}
  $('batchDownload').onclick=downloadBatch;
  globalThis.PatternStudio={get current(){return job},get webgl(){return !!viewer},get section(){return section?.id||null},loadFile:f=>loadFiles([f]),loadFiles,selectPreset:id=>put(PatternImport.preset(id)),setMode,focusSection,download,downloadBatch};
})();

