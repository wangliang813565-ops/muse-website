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
  // The rotation is around the stitched part's centre, with frontal span held to the drawing.
  // Offsets are fractions of standing height and blueprinted in the same frame as the front artwork.
  ZIPP[0].frontDepthShare=.45;ZIPP[0].sectionResolution=3;
  ZIPP[0].cheek=[.74,.536,.19,.135,.052];
  ZIPP[0].occiput=[.39,.375,.22,.17,.033];
  ZIPP[3].depth=.116;ZIPP[3].roundRim=true;ZIPP[3].shapePose={yaw:-24,depth:.115,z:-.040};
  ZIPP[4].depth=.068;ZIPP[4].shapePose={yaw:27,depth:.072,z:.014};
  ZIPP[6].roundLobes=true;ZIPP[6].depth=.108;ZIPP[6].z=.010;
  ZIPP[6].rows=ZIPP[6].rows.map(([v,l,r])=>[round(v*.948),l,r]);
  ZIPP[8].roundLobes=true;ZIPP[8].depth=.072;
  BOLT[0].frontDepthShare=.48;
  BOLT[1].shapePose={yaw:-63,depth:.262,z:-.032};
  BOLT[2].shapePose={yaw:54,depth:.115,z:-.005};
  LUNA[1].frontDepthShare=.44;
  LUNA[1].helmetBack=true;LUNA[1].backColor=cream;
  LUNA[1].panelNames=['绣花脸面','奶油色后盔左片','奶油色后盔右片'];
  LUNA[2].depth=.353;LUNA[2].lipRoll=.026;
  LUNA[2].shapePose={zFromX:.33,zFromY:-.12,anchor:[.32,.40]};
  LUNA[3].depth=.232;LUNA[3].lipRoll=.014;
  LUNA[3].shapePose={zFromX:.16,zFromY:-.04,anchor:[.26,.48]};
  MOKI[0].frontDepthShare=.46;MOKI[1].frontDepthShare=.45;
  MOKI[1].cheek=[.64,.523,.23,.13,.033];
  MOKI[2].depth=.230;
  MOKI[2].shapePose={spine:[[0,-.237],[.19,-.249],[.42,-.233],[.63,-.205],[.79,-.163],[.93,-.102]]};
  MOKI[0].shapePose={zFromY:-.10,anchor:[.59,.64]};
  ZIPP[0].frontRelief=[[.398,.376,.118,.032,.033,.26],[.762,.522,.028,.031,.036,0],[.68,.579,.104,.032,.018,-.18]];
  // Each profile acts in the final registered side plane. v, depth scale, depth shift / H.
  ZIPP[0].depthProfile=[[.205,.64,-.047],[.23,.64,-.042],[.27,.73,-.017],[.32,.79,-.005],
    [.38,.85,.006],[.44,.89,.009],[.51,.94,.005],[.58,1,.004],[.63,.97,.009],[.68,.79,0],[.71,.9,0]];
  ZIPP[0].rows=ZIPP[0].rows.map(([y,l,r])=>[y-.014*Math.max(0,(y-.621)/.09),l,r]);
  ZIPP[1].rows=rows('.653,.51,.51 .67,.45,.57 .691,.42,.603 .716,.395,.634 .751,.347,.675 .787,.315,.703 .827,.296,.714 .854,.296,.717 .885,.320,.689 .909,.363,.661 .929,.416,.61 .941,.51,.51');
  ZIPP[1].sectionResolution=2;ZIPP[1].frontDepthShare=.47;ZIPP[1].z=-.004;
  ZIPP[2].z=.041;ZIPP[2].depth=.213;
  for(const k of [9,10])ZIPP[k].roundLobes=true;
  BOLT[0].sectionResolution=3;BOLT[0].seamAngle=.37;BOLT[0].backStitch=.0035;
  BOLT[0].frontRelief=[[.512,.496,.173,.304,.010],[.434,.286,.052,.047,.009]];
  BOLT[0].depthProfile=[[.111,.91,0],[.32,.94,-.002],[.48,.91,0],[.80,.92,0],[.915,.94,.002]];
  BOLT[1].roundLobes=true;BOLT[2].roundLobes=true;
  BOLT[5].depth=.051;BOLT[5].shapePose={yaw:-48,depth:.132,z:.004};
  BOLT[6].roundLobes=true;BOLT[10].roundLobes=true;
  LUNA[0].rows=rows('.502,.48,.48 .527,.379,.586 .559,.34,.639 .62,.302,.681 .69,.282,.705 .751,.267,.731 .781,.277,.724 .808,.304,.706 .836,.35,.67 .857,.399,.618 .871,.455,.553 .878,.505,.505');
  LUNA[0].rows=LUNA[0].rows.map(([y,l,r])=>[y+.042*Math.max(0,(.615-y)/.113),l,r]);
  LUNA[0].sectionResolution=2;LUNA[0].frontDepthShare=.44;LUNA[0].z=.007;
  LUNA[1].sectionResolution=3;
  LUNA[1].frontRelief=[[.587,.289,.203,.053,.026,-.15],[.696,.345,.102,.042,.018,.24],[.68,.428,.049,.028,.009],
    [.568,.487,.052,.040,.012],[.606,.512,.115,.030,.009]];
  LUNA[1].rows=LUNA[1].rows.map(([v,l,r])=>{
    const brim=Math.exp(-Math.pow((v-.303)/.053,2));return [v,l-.014*brim,r+.052*brim];
  });
  LUNA[1].rows[0]=[.246,.54,.54];
  LUNA[1].rows=LUNA[1].rows.map(([y,l,r])=>[y-.013*Math.max(0,(y-.47)/.09),l,r]);
  LUNA[1].forelock=true;
  LUNA[1].backDome=.004;LUNA[2].backDome=-.012;LUNA[2].rearHem=true;
  LUNA[2].sweep={ends:[[.127,.516],[.986,.088]],inside:[.405,.309],stations:36,aperture:.066,seamForm:.55};
  LUNA[2].depthProfile=[[.015,.64,.042],[.06,.72,.033],[.10,.81,.026],[.15,.93,.017],[.20,.97,.013],
    [.25,.85,-.015],[.30,.78,-.025],[.35,.76,-.021],[.40,.73,-.026],[.45,.69,-.034],[.5,.75,-.032],[.525,.95,-.009]];
  LUNA[3].facingSet=.032;
  for(const k of [5,6,7,8])LUNA[k].roundLobes=true;
  LUNA[4].z=.041;LUNA[5].z=.078;
  LUNA[9].heelSet=.40;LUNA[10].heelSet=.40;
  MOKI[0].sectionResolution=2;MOKI[1].sectionResolution=3;
  MOKI[1].cheek[4]=.016;
  MOKI[1].frontRelief=[[.575,.526,.113,.074,.015,-.12],[.709,.551,.115,.075,.020,.05],
    [.619,.511,.040,.035,.008,.12],[.554,.371,.057,.025,.011,-.10],[.72,.424,.069,.024,.010,.19]];
  MOKI[2].sweep={ends:[[.334,.914],[.713,.119]],inside:[.245,.443],stations:54};
  MOKI[2].depthProfile=[[.012,.56,-.104],[.03,.62,-.09],[.06,.63,-.097],[.10,.63,-.108],[.15,.79,-.067],
    [.20,.94,-.016],[.28,.98,-.004],[.38,1,.008],[.50,.98,-.006],[.63,.97,-.014],[.74,1,-.009],[.82,1.06,.016],[.90,1.16,.012]];
  for(const [k,yaw] of [[3,-53],[4,64]]){
    MOKI[k].roundLobes=true;MOKI[k].shapePose={yaw,depth:.190,z:-.060};
    MOKI[k].inset.intrinsicRing=4;
  }
  for(const k of [5,6])MOKI[k].roundLobes=true;
  MOKI[9].roundRim=true;MOKI[9].shapePose={yaw:-30,depth:.125,z:-.037};
  MOKI[7].seatLean=-.15;MOKI[8].seatLean=.15;
  for(const parts of [ZIPP,BOLT,LUNA])for(const p of parts)if(p.construction==='sole-upper')p.softHeel=true;
  // v, x scale, x translation / H, depth scale, depth translation / H. These fixed
  // sections apply equally to the panels on either side of every sewn junction.
  const registration={
    ZIPP:rows('0.012,1.02429,0.00335,1.66572,-0.02417 0.037,1.01547,0.00206,1.47742,-0.02778 0.062,1.00489,0.00061,1.41417,-0.03286 0.087,0.99369,-0.00043,1.52759,-0.03568 0.112,0.98636,0.00008,1.71648,-0.0315 0.137,0.99395,0.00363,1.85488,-0.01745 0.162,1.01802,0.00985,1.90523,0.00488 0.187,1.04245,0.01597,1.88581,0.02619 0.212,1.05532,0.01992,1.80506,0.03458 0.237,1.05832,0.02152,1.67849,0.02972 0.262,1.05411,0.02049,1.54553,0.02279 0.287,1.04201,0.01601,1.43498,0.02115 0.312,1.02583,0.00963,1.3517,0.02348 0.337,1.01498,0.00522,1.2911,0.02659 0.362,1.01446,0.00482,1.24649,0.02917 0.387,1.02171,0.00743,1.21078,0.03106 0.412,1.03171,0.01109,1.17808,0.03222 0.437,1.03894,0.01364,1.14527,0.03249 0.462,1.03795,0.01292,1.11105,0.03184 0.487,1.02779,0.00851,1.07364,0.03057 0.512,1.01547,0.00316,1.03127,0.02919 0.537,1.00955,0.00008,0.98314,0.02818 0.562,1.01054,-0.00082,0.93025,0.02762 0.587,1.01163,-0.00172,0.87897,0.02698 0.612,1.00544,-0.00347,0.84236,0.02554 0.637,0.98973,-0.00488,0.83493,0.02415 0.662,0.97159,-0.00458,0.86709,0.02579 0.687,0.96429,-0.00259,0.93788,0.03331 0.712,0.97263,-0.0001,1.02716,0.04604 0.737,0.98841,0.00163,1.10379,0.05882 0.762,1.00478,0.00237,1.14926,0.06673 0.787,1.01927,0.00279,1.16864,0.06947 0.812,1.03024,0.00332,1.17498,0.06934 0.837,1.04114,0.00377,1.17236,0.06752 0.862,1.05621,0.00364,1.15903,0.06365 0.887,1.07043,0.00274,1.14494,0.05648 0.912,1.07396,0.00154,1.15964,0.04428 0.937,1.06351,0.00076,1.21794,0.02735 0.962,1.04445,0.00062,1.28076,0.01086 0.987,1.02608,0.00079,1.30224,0.00068'),
    BOLT:rows('0.0135,1.04076,-0.00051,1.45269,0.0005 0.0385,1.0395,-0.00029,1.42355,0.00063 0.0635,1.04491,0.00024,1.42296,0.00074 0.0885,1.05101,0.00121,1.4123,0.00084 0.1135,1.04829,0.00261,1.33989,0.00081 0.1385,1.03651,0.00397,1.20509,0.0004 0.1635,1.02333,0.00454,1.07777,-0.00047 0.1885,1.01372,0.00407,1.0093,-0.00158 0.2135,1.00742,0.0029,0.98515,-0.00268 0.2385,1.0033,0.00155,0.97793,-0.00361 0.2635,1.00159,0.00063,0.97637,-0.00436 0.2885,1.00264,0.00049,0.97772,-0.00498 0.3135,1.00594,0.00085,0.9795,-0.00539 0.3385,1.0108,0.00087,0.97714,-0.00515 0.3635,1.01764,-0.0003,0.96676,-0.00384 0.3885,1.02539,-0.00233,0.9503,-0.00173 0.4135,1.02664,-0.00349,0.93496,0.00025 0.4385,1.0156,-0.00285,0.926,0.00141 0.4635,0.99973,-0.00169,0.9229,0.00181 0.4885,0.99062,-0.00135,0.92268,0.00184 0.5135,0.9904,-0.00164,0.92326,0.00176 0.5385,0.99427,-0.00202,0.92375,0.00171 0.5635,0.99817,-0.0023,0.9238,0.00171 0.5885,1.00067,-0.00246,0.92341,0.00176 0.6135,1.00188,-0.00245,0.92281,0.00185 0.6385,1.00251,-0.00221,0.92237,0.00192 0.6635,1.0032,-0.0017,0.92224,0.00195 0.6885,1.00378,-0.00107,0.9224,0.00196 0.7135,1.00358,-0.00058,0.92311,0.00196 0.7385,1.00282,-0.00035,0.92521,0.00197 0.7635,1.00231,-0.00018,0.92978,0.00203 0.7885,1.00341,0.00017,0.93765,0.00219 0.8135,1.00953,0.00063,0.9504,0.00248 0.8385,1.02393,0.00062,0.97317,0.00242 0.8635,1.04182,-0.00023,1.01773,0.00073 0.8885,1.05203,-0.00133,1.09324,-0.0038 0.9135,1.05,-0.00192,1.1765,-0.01 0.9385,1.0397,-0.00197,1.21985,-0.01473 0.9635,1.02616,-0.00173,1.21045,-0.01657 0.9885,1.01388,-0.00148,1.17923,-0.01661'),
    LUNA:rows('0.01025,1.04384,-0.00753,1.83968,-0.14199 0.03525,1.03196,-0.00586,1.71895,-0.12402 0.06025,1.02111,-0.00428,1.56998,-0.10467 0.08525,1.01404,-0.00327,1.41827,-0.08874 0.11025,1.00977,-0.00289,1.27796,-0.07678 0.13525,1.00807,-0.00262,1.16424,-0.06806 0.16025,1.01381,-0.00078,1.09232,-0.06205 0.18525,1.03367,0.00484,1.06999,-0.05663 0.21025,1.06376,0.01347,1.10281,-0.0485 0.23525,1.08867,0.02088,1.18578,-0.03647 0.26025,1.09882,0.02415,1.28561,-0.02338 0.28525,1.0956,0.02399,1.35344,-0.01444 0.31025,1.08325,0.02208,1.36365,-0.01245 0.33525,1.06556,0.01922,1.33153,-0.01521 0.36025,1.04635,0.01567,1.28916,-0.01865 0.38525,1.02942,0.01192,1.25646,-0.02042 0.41025,1.01744,0.00811,1.23422,-0.02058 0.43525,1.01044,0.00367,1.21412,-0.02098 0.46025,1.00683,-0.00087,1.18912,-0.02327 0.48525,1.005,-0.00362,1.15324,-0.02483 0.51025,1.0038,-0.00402,1.09632,-0.0192 0.53525,1.00327,-0.00333,1.01282,-0.00444 0.56025,1.00326,-0.00286,0.91915,0.01343 0.58525,1.00183,-0.0033,0.84685,0.02765 0.61025,0.9983,-0.00458,0.81882,0.03688 0.63525,0.99638,-0.00577,0.8317,0.04366 0.66025,0.99907,-0.00591,0.85993,0.04935 0.68525,1.00322,-0.00448,0.87827,0.05312 0.71025,1.00508,-0.00154,0.87764,0.0547 0.73525,1.00758,0.00188,0.86092,0.05479 0.76025,1.0173,0.00493,0.83581,0.05372 0.78525,1.0364,0.00721,0.82013,0.051 0.81025,1.05661,0.00749,0.8505,0.04534 0.83525,1.06946,0.00531,0.96507,0.03501 0.86025,1.07836,0.00266,1.15086,0.01979 0.88525,1.08531,0.00133,1.33499,0.00201 0.91025,1.08279,0.00116,1.44765,-0.01379 0.93525,1.06655,0.00143,1.46332,-0.02276 0.96025,1.04213,0.00174,1.4058,-0.02397 0.98525,1.01962,0.00194,1.33057,-0.02128'),
    MOKI:rows('0.013,0.9891,-0.01349,1.63149,0.16007 0.038,0.98937,-0.01352,1.48489,0.13141 0.063,0.99056,-0.01346,1.42432,0.13102 0.088,0.99363,-0.01295,1.47107,0.15949 0.113,0.99926,-0.01135,1.514,0.1784 0.138,1.00658,-0.00839,1.45974,0.15892 0.163,1.01301,-0.00482,1.33479,0.1137 0.188,1.01627,-0.00181,1.22914,0.0757 0.213,1.01658,0.00027,1.17887,0.05799 0.238,1.01555,0.00176,1.15321,0.04976 0.263,1.01412,0.00279,1.1206,0.03925 0.288,1.0118,0.00299,1.08007,0.02546 0.313,1.00825,0.00224,1.04725,0.01365 0.338,1.0047,0.00123,1.02883,0.0063 0.363,1.00292,0.00088,1.0194,0.00184 0.388,1.0033,0.00137,1.01342,-0.00135 0.413,1.00438,0.00204,1.01069,-0.00326 0.438,1.00467,0.00219,1.01321,-0.0034 0.463,1.00417,0.00179,1.01956,-0.00258 0.488,1.00362,0.00126,1.02486,-0.00264 0.513,1.00324,0.00088,1.0266,-0.00416 0.538,1.00284,0.00074,1.0254,-0.00648 0.563,1.00243,0.00093,1.02197,-0.00914 0.588,1.00268,0.00166,1.01889,-0.01158 0.613,1.00397,0.00306,1.02326,-0.01207 0.638,1.0051,0.00442,1.03974,-0.00939 0.663,1.00472,0.00502,1.06161,-0.00553 0.688,1.00365,0.00523,1.07903,-0.00318 0.713,1.00303,0.00559,1.09181,-0.00217 0.738,1.00234,0.00592,1.10584,-0.001 0.763,1.0004,0.00567,1.12513,0.00056 0.788,0.99704,0.0048,1.15035,0.00157 0.813,0.9934,0.00371,1.17768,0.00129 0.838,0.9906,0.00273,1.19896,0.00037 0.863,0.98899,0.00175,1.2073,0.00016 0.888,0.98844,0.00066,1.20332,0.00077 0.913,0.989,-0.00052,1.19387,0.00076 0.938,0.99208,-0.00231,1.18617,-0.00123 0.963,0.99928,-0.00552,1.18285,-0.0047 0.988,1.0085,-0.00952,1.18227,-0.00781'),
  };
  const lunaFinish=rows('0.01245,1.0266,-0.00431,1.01964,-0.00148 0.06245,1.01166,-0.00184,0.95947,0.01243 0.11245,1.01019,-0.00016,0.98284,0.01953 0.16245,1.02625,0.00365,1.05921,0.02269 0.21245,1.04063,0.00736,1.09207,0.01814 0.26245,1.0033,-0.0011,1.06038,0.00214 0.31245,0.9864,-0.00436,1.02308,-0.01332 0.36245,0.9865,-0.00317,1.04096,-0.01497 0.41245,0.98655,-0.00285,1.06296,-0.01138 0.46245,0.99704,-0.00368,1.04617,-0.00921 0.51245,1.00404,-0.00234,1.02067,-0.0029 0.56245,1.00685,-0.00066,1.00499,0.00201 0.61245,1.00066,-0.00322,1.01293,-0.01101 0.66245,0.9969,-0.00451,1.04162,-0.02196 0.71245,1.00181,0.00032,1.01968,-0.02538 0.76245,1.02236,0.00476,0.95993,-0.02296 0.81245,1.05036,0.00555,0.90265,-0.01363 0.86245,1.04289,0.00084,1.06935,0.00212 0.91245,1.03196,0.00025,1.17465,0.01634 0.96245,1.00794,0.00107,1.05493,0.0111');
  const mk=(id,label,parts,marks,details)=>({id,label,parts,marks,details,provenance:'MAF 三视图 · 车缝结构样，待实物试缝',constructionRevision:2,geometryRevision:4,mafVolume:4,registration:registration[id],finishProfile:id==='LUNA'?lunaFinish:undefined,defaultHeight:250});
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
    let unit=H/(Math.max(...ys)-Math.min(...ys));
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


;
/* The four views share a square artwork frame. Each silhouette, attachment and
   embroidery location is specified within its own drawing, with positive Z in front. */
globalThis.SocoPatterns = (() => {
  const gray='#998b86', ear='#eddbbe', muzzle='#e9cfac', red='#e4533d', shorts='#1b626a', ink='#282424';
  const coords=text=>text.trim().split(/\s+/).map(s=>s.split(',').map(Number));
  // Shoulder, elbow and palm stations: x and y are registered to the view, z and the two
  // stuffing radii describe the trial volume. A shoulder can turn towards the camera
  // before its forearm crosses the body.
  const armStations={
    '08':[
      '.351,.500,-.034,0,0 .347,.509,-.003,.038,.036 .329,.529,.033,.049,.045 .317,.552,.072,.051,.051 .322,.574,.111,.055,.057 .347,.583,.149,.057,.059 .389,.579,.177,.058,.061 .436,.560,.195,.055,.058 .473,.544,.202,.045,.049 .497,.538,.202,.029,.037 .510,.541,.195,0,0',
      '.654,.493,-.036,0,0 .664,.503,-.003,.036,.038 .680,.526,.035,.047,.046 .685,.551,.075,.052,.055 .668,.571,.117,.056,.060 .640,.569,.155,.059,.063 .600,.563,.188,.063,.064 .553,.566,.214,.060,.059 .508,.575,.228,.045,.050 .482,.582,.229,.028,.033 .469,.588,.223,0,0'],
    '01':[
      '.352,.498,-.020,0,0 .331,.517,.008,.037,.039 .297,.551,.034,.047,.051 .270,.591,.064,.052,.054 .269,.626,.096,.055,.062 .299,.644,.135,.058,.061 .338,.651,.168,.057,.058 .379,.655,.184,.049,.051 .413,.659,.185,.033,.036 .426,.655,.183,0,0',
      '.658,.494,-.024,0,0 .682,.523,.004,.036,.044 .710,.562,.021,.047,.052 .735,.610,.045,.050,.055 .754,.647,.067,.055,.059 .760,.674,.096,.056,.060 .748,.702,.128,.061,.060 .734,.729,.149,.043,.046 .720,.744,.144,0,0'],
    '02':[
      '.374,.493,-.028,0,0 .358,.521,.002,.041,.040 .325,.565,.023,.050,.052 .289,.627,.044,.055,.057 .253,.701,.064,.050,.057 .222,.767,.083,.046,.052 .200,.821,.103,.044,.054 .178,.861,.123,.054,.058 .149,.885,.137,.055,.051 .117,.894,.140,.033,.034 .094,.896,.132,0,0',
      '.643,.469,-.024,0,0 .670,.495,.003,.043,.040 .706,.539,.031,.047,.048 .736,.591,.063,.050,.054 .754,.642,.099,.057,.057 .765,.668,.136,.055,.060 .755,.688,.154,.058,.063 .732,.708,.157,.037,.044 .710,.711,.147,0,0'],
    '05':[
      '.351,.496,-.03,0,0 .328,.52294,.001,.038897,.041435 .30382,.56376,.033,.055094,.051806 .28752,.60864,.063,.063052,.056492 .2864,.64782,.096,.065884,.064208 .2997,.676,.12944,.063141,.065558 .32224,.70912,.16792,.059865,.060835 .34636,.74024,.2056,.057157,.055365 .36412,.7443,.22776,.035173,.039696 .36626,.7363,.23,0,0',
      '.657,.489,-.03,0,0 .67654,.51576,0,.039261,.040597 .69126,.55852,.03,.053567,.052637 .7068,.60152,.062,.058687,.057125 .71592,.6347,.097,.062597,.061605 .70974,.66388,.13444,.063786,.064268 .69126,.69994,.16992,.059398,.059564 .66818,.73,.2036,.056098,.054339 .65008,.747,.22376,.032176,.039873 .64348,.743,.225,0,0']
  };
  const lookDirection={'01':[-.05,.005],'02':[.14,-.17],'05':[.015,.12],'08':[.025,-.028]};
  const looks={
    '01':{name:'下一句你唱',action:'持麦克风的手掌向内合拢，另一只手搭在腿上。',
      head:'.078,.524,.524 .088,.439,.613 .115,.386,.663 .152,.334,.704 .207,.298,.736 .264,.268,.762 .322,.246,.771 .372,.253,.762 .419,.279,.737 .457,.310,.698 .487,.365,.654 .507,.426,.595 .516,.504,.504',
      ears:[[.237,.234,.151,.177,-.018],[.743,.195,.147,.174,.013]],
      armL:'.321,.506 .36,.505 .378,.541 .371,.586 .353,.616 .385,.620 .425,.628 .435,.674 .424,.695 .393,.707 .347,.701 .287,.691 .251,.683 .223,.663 .214,.629 .222,.588 .249,.547 .283,.517',
      armR:'.666,.509 .698,.509 .735,.536 .770,.593 .792,.660 .803,.711 .788,.742 .758,.759 .723,.753 .682,.737 .667,.711 .675,.681 .688,.660 .674,.614 .658,.570',
      shoulders:[[.323,.531],[.676,.541]],feet:[[.291,.865,.115,.100,.331],[.682,.862,.114,.101,.649]], body:[.503,.513],pants:[.503,.824,.303,.116],
      nose:[.502,.311,.061,.089,.006],face:[.526,.399,.114,.080,-.008],stripe:[.280,.731,.636,.526,.036],eyes:[[.370,.312],[.626,.282]],mouth:[.583,.399]},
    '02':{name:'这边有位',action:'头部向右上方抬起，靠地的长臂向外撑开，两只脚前后错开。',
      head:'.066,.519,.519 .078,.431,.608 .103,.375,.652 .144,.325,.690 .195,.291,.715 .252,.265,.733 .306,.251,.736 .358,.249,.724 .402,.271,.699 .445,.313,.672 .475,.372,.631 .493,.445,.580 .499,.517,.517',
      ears:[[.228,.254,.137,.162,-.018],[.752,.182,.119,.157,.018]],
      armL:'.331,.493 .366,.489 .398,.520 .399,.565 .382,.603 .348,.654 .319,.706 .291,.766 .262,.822 .252,.861 .250,.886 .233,.909 .201,.918 .191,.919 .148,.920 .117,.915 .093,.902 .092,.877 .111,.859 .147,.839 .163,.813 .182,.758 .206,.692 .229,.633 .252,.577 .279,.529',
      armR:'.658,.472 .696,.477 .722,.507 .750,.555 .781,.603 .795,.638 .817,.657 .831,.684 .826,.710 .801,.730 .766,.732 .714,.719 .685,.704 .676,.688 .682,.656 .684,.630 .657,.582 .634,.533',
      shoulders:[[.353,.515],[.673,.499]],feet:[[.502,.866,.121,.098,.494],[.738,.834,.112,.111,.692]],body:[.516,.488],pants:[.546,.814,.268,.109],
      nose:[.540,.271,.059,.083,.018],face:[.572,.370,.103,.087,-.012],stripe:[.314,.721,.653,.481,.033],eyes:[[.420,.262],[.640,.189]],mouth:[.585,.373]},
    '05':{name:'给你尝一口',action:'屈曲的双臂向腹前收拢，手掌从两侧托住分层汉堡。',
      head:'.058,.507,.507 .068,.435,.591 .100,.365,.660 .144,.318,.701 .195,.283,.735 .254,.254,.757 .309,.243,.767 .365,.253,.762 .414,.283,.739 .454,.323,.705 .481,.381,.651 .502,.447,.591 .508,.517,.517',
      ears:[[.225,.217,.153,.179,-.017],[.750,.205,.148,.183,.010]],
      armL:'.326,.500 .357,.507 .371,.539 .370,.582 .349,.625 .354,.654 .389,.672 .416,.710 .416,.745 .404,.769 .378,.783 .341,.778 .308,.759 .276,.738 .251,.701 .230,.659 .225,.622 .233,.581 .256,.539 .285,.513',
      armR:'.671,.491 .700,.495 .735,.519 .764,.558 .781,.604 .780,.651 .758,.703 .741,.737 .706,.761 .676,.771 .649,.764 .628,.744 .626,.714 .642,.681 .667,.651 .676,.628 .665,.588 .648,.542',
      shoulders:[[.332,.523],[.684,.516]],feet:[[.340,.872,.109,.094,.367],[.645,.873,.109,.096,.634]],body:[.514,.496],pants:[.506,.819,.284,.118],
      nose:[.521,.322,.060,.087,.002],face:[.532,.411,.089,.068,-.008],stripe:[.293,.735,.652,.527,.035],eyes:[[.392,.345],[.644,.310]],mouth:[.558,.420]},
    '08':{name:'再来一局',action:'两只前臂在胸前交叉，左侧前臂承托另一臂，脚掌并排朝前。',
      head:'.072,.518,.518 .086,.433,.607 .117,.367,.663 .166,.322,.706 .218,.284,.740 .273,.260,.754 .322,.250,.762 .370,.258,.754 .414,.281,.737 .448,.319,.699 .477,.375,.649 .498,.443,.590 .506,.510,.510',
      ears:[[.242,.235,.145,.174,-.016],[.754,.207,.142,.172,.008]],
      armL:'.340,.486 .374,.489 .394,.506 .413,.516 .454,.515 .504,.521 .546,.540 .579,.561 .588,.586 .577,.611 .552,.625 .519,.626 .460,.620 .403,.624 .364,.632 .330,.638 .301,.630 .281,.607 .278,.578 .292,.532 .310,.501',
      armR:'.650,.484 .682,.486 .710,.508 .734,.546 .747,.576 .741,.606 .727,.627 .702,.634 .664,.632 .618,.624 .576,.621 .537,.620 .493,.620 .463,.611 .449,.589 .454,.560 .472,.537 .502,.520 .546,.509 .599,.502 .627,.494',
      shoulders:[[.340,.514],[.671,.515]],feet:[[.275,.865,.111,.102,.351],[.690,.865,.116,.103,.635]],body:[.510,.494],pants:[.506,.824,.290,.118],
      nose:[.505,.303,.054,.083,.005],face:[.527,.390,.103,.061,-.006],stripe:[.278,.728,.639,.536,.032],eyes:[[.390,.310],[.628,.277]],mouth:[.559,.381]}
  };
  function oval(x,y,rx,ry,shift=0){
    return Array.from({length:15},(_,k)=>{
      const a=Math.PI*k/14,v=-Math.cos(a),h=k===0||k===14?0:rx*Math.sin(a);
      return [y+ry*v,x+shift*v-h,x+shift*v+h];
    });
  }
  function shell(name,color,rows,depth,z,parent,material,panels,at,openWidth=.086){
    return {name,color,rows,depth,z,parent,material,kind:'loft',construction:'front-back-sides',frontDepthShare:.43,shapePose:{},
      panelNames:panels,closure:{at,name:'在'+name+'背侧的标示段留返口',width:openWidth}};
  }
  function pouch(name,color,outline,depth,z,parent,material,panels,at,width=.064){
    return {name,color,...outline,depth,z,parent,material,kind:'pouch',construction:'paired',panelNames:panels,shapePose:{},
      closure:{at,width,name:name+'根部留返口'}};
  }
  function attach(p,type,at,direction,width,operation){p.mount={type,at,direction,width,operation};return p}
  function makeFoot(s,index){
    const [x,y,rx,ry,ankle]=s,side=index?'右':'左',heel=[ankle,y-.036,.071];
    const p=shell(side+'前伸坐脚',gray,oval(x,y,rx,ry),.202,.143,5,'灰色短毛绒',
      ['圆拱脚底','外侧脚面','内侧脚面'],heel,.064);
    p.sittingFoot=true;p.construction='sole-upper';p.shapePose={};
    return attach(p,'surface',heel,[1,0,0],.081,'先对齐脚尖与裤腿定位线，再沿脚根回缝。');
  }
  function diagonal([x1,y1,x2,y2,w]){
    const result=[],width=t=>w*(.34+.66*Math.sin(Math.PI*t)**.66);
    for(const sign of [-1,1])for(let i=0;i<=14;i++){
      const t=(sign<0?i:14-i)/14;
      result.push([x1+(x2-x1)*t,y1+(y2-y1)*t+.023*Math.sin(Math.PI*t)+sign*width(t)]);
    }
    return result;
  }
  const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
  const dist3=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
  const avg=values=>values[0].map((_,i)=>values.reduce((s,v)=>s+v[i],0)/values.length);
  const unit=v=>{const length=Math.hypot(...v)||1;return v.map(c=>c/length)};
  const cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const range=n=>Array.from({length:n},(_,i)=>i);
  const pointMM=(ctx,u,v,z)=>[(u-.5)*ctx.A*ctx.H,(.5-v)*ctx.H,z*ctx.H*ctx.D];
  function section(rows,v){
    if(v<=rows[0][0])return rows[0];
    const i=rows.findIndex(p=>p[0]>=v);
    return i===-1?rows.at(-1):mix(rows[i-1],rows[i],(v-rows[i-1][0])/(rows[i][0]-rows[i-1][0]));
  }
  function smoothCurve(controls,t){
    const p=limit(t,0,1)*(controls.length-1),j=Math.min(controls.length-2,Math.floor(p)),f=p-j;
    const a=controls[Math.max(0,j-1)],b=controls[j],c=controls[j+1],d=controls[Math.min(controls.length-1,j+2)];
    return b.map((v,i)=>.5*((2*v)+(-a[i]+c[i])*f+(2*a[i]-5*v+4*c[i]-d[i])*f*f+(-a[i]+3*v-3*c[i]+d[i])*f*f*f));
  }
  function faceDepth(part,u,v,angle=null){
    const row=section(part.rows,v),w=(row[2]-row[1])/2,mid=(row[1]+row[2])/2,wide=part.headWidth,
      c=angle==null?Math.sqrt(Math.max(0,1-Math.pow((u-mid)/(w||1),2))):Math.cos(angle);
    const breadth=Math.pow(Math.max(0,2*w/wide),.72),f=part.facial;
    const tilt=(f.turn[0]*(u-mid)+f.turn[1]*(v-.31))*breadth;
    if(c<0)return part.z+tilt-part.depth*.54*breadth*Math.pow(-c,.91);
    const bell=(x,y,rx,ry)=>Math.exp(-Math.pow((u-x)/rx,2)-Math.pow((v-y)/ry,2));
    let relief=.016*bell(f.nose[0],f.nose[1]+.059,.105,.072);
    for(const [i,eye] of f.eyes.entries()){
      const [x,y]=eye;
      relief+=.013*bell(x+(i?.017:-.018),y+.059,.081,.047)-.011*bell(x,y,.071,.040)
        +.019*bell(x,y,.051,.023)+.011*bell(x,y-.070-.13*(u-x),.058,.022);
    }
    return part.z+tilt+breadth*(part.depth*.46*Math.pow(c,.76)+relief*c*c);
  }
  function formedHead(ctx,p,i,m){
    const tau=Math.PI,tag='K'+(i+1),a=[-.5*tau,.5*tau,tau,1.5*tau],rows=p.rows;
    return range(3).map(k=>{
      const low=a[k],hi=a[k+1],mid=(low+hi)/2,steps=k?17:42;
      const sections=rows.map(([v,left,right],j)=>{
        const w=(right-left)/2,x=(right+left)/2;
        if(j===0||j===rows.length-1)return [pointMM(ctx,x,v,p.z)];
        return range(steps+1).map(n=>{const angle=low+(hi-low)*n/steps,u=x+w*Math.sin(angle);return pointMM(ctx,u,v,faceDepth(p,u,v,angle))});
      });
      const q=m.clothPanel(p.name+' · '+p.panelNames[k],sections,pos=>[pos[0]*Math.cos(mid)-pos[2]*Math.sin(mid),pos[1]],
        [tag+'-'+(k+1),tag+'-'+((k+1)%3+1)],k?'back':'front',p.color,[Math.sin(mid),0,Math.cos(mid)]);
      return k?q:m.shapingDarts(q,5,6,tag,.24);
    });
  }
  function curvedSeat(ctx,p,i,m){
    const f=p.socoForm,[cx,cy,width,height]=f.bounds,tag='K'+(i+1),rows=p.rows;
    const make=(r,a)=>{
      const v0=r[0],u=(r[1]+r[2])/2+(r[2]-r[1])*.5*Math.sin(a),c=Math.cos(a),
        w=(r[2]-r[1])/(2*width),rise=limit((v0-cy+.008)/(height*.82),0,1),
        v=v0-.025*Math.exp(-Math.pow((u-cx)/.13,2))*rise*rise;
      let d=(c>=0?.19:.178)*Math.pow(Math.max(0,w),.58)*c;
      if(c>0){
        const center=.043*Math.exp(-Math.pow((u-cx)/.073,2)-Math.pow((v-cy-.008)/.077,2));
        let thigh=0;
        for(const [fx,fy] of f.feet){
          const ex=(u-fx)/.123,ey=(v-(fy-.045))/.094,t=Math.hypot(ex,ey);
          thigh+=.044*Math.exp(-.9*t*t)+.009*Math.exp(-Math.pow((t-.88)/.16,2));
        }
        d+=(thigh-center)*c*c;
      }
      return pointMM(ctx,u,v,p.z+d);
    };
    const stops=[-Math.PI/2,0,Math.PI/2,Math.PI,Math.PI*1.5];
    return range(4).map(k=>{
      const a=stops[k],b=stops[k+1],mid=(a+b)/2,n=k<2?18:14;
      const sections=rows.map((r,j)=>!j||j===rows.length-1?[make(r,0)]:range(n+1).map(i=>make(r,a+(b-a)*i/n)));
      return m.clothPanel(p.name+' · '+p.panelNames[k],sections,v=>[v[0]*Math.cos(mid)-v[2]*Math.sin(mid),v[1]],
        [tag+'-'+(k+1),tag+'-'+((k+1)%4+1)],k<2?'front':'back',p.color,[Math.sin(mid),0,Math.cos(mid)]);
    });
  }
  function walkRibbon(xyz,sections){
    const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    const meet=(a,b,l,r,side)=>{
      const w=dist3(a,b),ex=(b[0]-a[0])/w,ey=(b[1]-a[1])/w,x=(l*l-r*r+w*w)/(2*w),y=side*Math.sqrt(Math.max(1e-8,l*l-x*x));
      return [a[0]+x*ex-y*ey,a[1]+x*ey+y*ex];
    };
    const through=(a,b,prev,l,r)=>meet(a,b,l,r,cross(a,b,prev)>0?-1:1);
    const xyzRow=sections.map(row=>row.map(i=>xyz[i]));
    const runs=xyzRow.map(row=>{const d=[0];for(let j=1;j<row.length;j++)d.push(d.at(-1)+dist3(row[j],row[j-1]));return d});
    const widths=runs.map(d=>d.at(-1)),start=xyzRow[0][0],left=[[0,0],[-widths[1]/2,0]],right=[[0,0],[widths[1]/2,0]];
    left[0]=right[0]=meet(left[1],right[1],dist3(start,xyzRow[1][0]),dist3(start,xyzRow[1].at(-1)),-1);
    let previous=left[0];
    for(let i=2;i<sections.length;i++){
      const a=left[i-1],b=right[i-1],prior=xyzRow[i-1],row=xyzRow[i],l=dist3(prior[0],row[0]),r=dist3(prior.at(-1),row.at(-1));
      if(row.length===1){left.push(through(a,b,previous,l,r));right.push(left.at(-1));break}
      const diagonal=range(row.length).map(k=>mix(prior[prior.length-1-k],row[row.length-1-k],k/(row.length-1)));
      let target=0;for(let j=1;j<diagonal.length;j++)target+=dist3(diagonal[j-1],diagonal[j]);
      const low=Math.max(Math.abs(widths[i-1]-l),Math.abs(widths[i]-r)),hi=Math.min(widths[i-1]+l,widths[i]+r);
      const diag=limit(target,low+(hi-low)*.12,hi-(hi-low)*.12);
      left.push(through(a,b,previous,l,diag));right.push(through(b,left[i],a,r,widths[i]));previous=b;
    }
    const xy=xyz.map(()=>[0,0]);
    sections.forEach((row,i)=>row.forEach((k,j)=>{xy[k]=widths[i]?mix(left[i],right[i],runs[i][j]/widths[i]):left[i]}));
    return xy;
  }
  // The palms wrap around both buns, the patty and the folded lettuce. Use their
  // actual sewn surfaces to keep a shallow, continuous contact on either side.
  function gripSurface(ctx) {
    if(ctx.socoBurgerContact)return ctx.socoBurgerContact;
    const triangles=[];
    for(const [i,part] of ctx.model.parts.entries()){
      if(part.construction!=='soft-disc')continue;
      for(const panel of foodPanels(ctx,part,i))for(const face of panel.faces){
        const [a,b,c]=face.map(k=>panel.xyz[k]),dy=b[1]-a[1],dz=b[2]-a[2],ey=c[1]-a[1],ez=c[2]-a[2],den=dy*ez-dz*ey;
        if(Math.abs(den)<1e-8)continue;
        triangles.push({x:a[0],y:a[1],z:a[2],u:b[0]-a[0],v:c[0]-a[0],dy,dz,ey,ez,den,
          y0:Math.min(a[1],b[1],c[1]),y1:Math.max(a[1],b[1],c[1]),z0:Math.min(a[2],b[2],c[2]),z1:Math.max(a[2],b[2],c[2])});
      }
    }
    ctx.socoBurgerContact=triangles;
    return triangles;
  }
  function fitPalm(ctx,point,side) {
    const [x,y,z]=point;let edge=side<0?Infinity:-Infinity;
    for(const f of gripSurface(ctx)){
      if(y<f.y0||y>f.y1||z<f.z0||z>f.z1)continue;
      const u=((y-f.y)*f.ez-(z-f.z)*f.ey)/f.den,v=(f.dy*(z-f.z)-f.dz*(y-f.y))/f.den;
      if(u<0||v<0||u+v>1)continue;
      const at=f.x+f.u*u+f.v*v;edge=side<0?Math.min(edge,at):Math.max(edge,at);
    }
    if(!Number.isFinite(edge))return point;
    const inside=(edge-x)*side;
    if(inside>0){
      const pad=ctx.H*.004;
      point[0]+=side*(inside+pad*Math.expm1(-inside/pad));
    }
    return point;
  }
  function curvedArm(ctx,p,i){
    const raw=p.socoForm.stations,controls=raw.map((q,i)=>!i||i===raw.length-1?q:q.map((v,j)=>j<3?.16*raw[i-1][j]+.68*v+.16*raw[i+1][j]:v)),
      steps=(controls.length-1)*3,across=9,tag='K'+(i+1),rot=new THREE.Quaternion();
    let previousT=null,previousL=null;
    const frame=range(steps+1).map(k=>{
      const t=k/steps,[u,v,z,r,h]=smoothCurve(controls,t),first=smoothCurve(controls,t-.002),last=smoothCurve(controls,t+.002),
        mid=pointMM(ctx,u,v,z),tangent=unit([ctx.A*(last[0]-first[0]),first[1]-last[1],ctx.D*(last[2]-first[2])]),T=new THREE.Vector3(...tangent);
      // Parallel transport keeps the inside elbow from winding around its centreline as the
      // forearm approaches the camera axis. This also preserves the cut grain through the bend.
      const side=previousL?previousL.clone().applyQuaternion(rot.setFromUnitVectors(previousT,T)):new THREE.Vector3(...unit(cross3(tangent,[0,0,1])));
      const lateral=side.normalize().toArray(),out=unit(cross3(lateral,tangent));previousT=T;previousL=side;
      return {mid,lateral,out,r:Math.max(0,r)*ctx.H,h:Math.max(0,h)*ctx.H*ctx.D};
    });
    return range(4).map(h=>{
      const xyz=[],faces=[],L=[],R=[],sections=[];
      frame.forEach(({mid,lateral,out,r,h:depth},k)=>{
        const pole=k===0||k===steps,band=[];
        for(const j of range(pole?1:across+1)){
          const angle=(h-.50+j/across)*Math.PI/2;
          band.push(xyz.length);xyz.push(mid.map((v,ax)=>pole?v:v+r*Math.cos(angle)*lateral[ax]+depth*Math.sin(angle)*out[ax]));
        }
        L.push(band[0]);R.push(band.at(-1));const prev=sections.at(-1);sections.push(band);
        if(!prev)return;
        if(prev.length===1)for(const j of range(across))faces.push([prev[0],band[j],band[j+1]]);
        else if(pole)for(const j of range(across))faces.push([prev[j],band[0],prev[j+1]]);
        else for(const j of range(across))faces.push([prev[j],band[j],prev[j+1]],[prev[j+1],band[j],band[j+1]]);
      });
      if(p.socoForm.gripSide)for(const point of xyz)fitPalm(ctx,point,p.socoForm.gripSide);
      const xy=walkRibbon(xyz,sections);
      return {name:p.name+' · '+p.panelNames[h],color:p.color,xyz,xy,faces,intrinsicNet:true,tex:h<2?'front':'back',
        rings:[L.concat(R.slice(1,-1).reverse())],edges:[edge(tag+'-'+(h+1),L),edge(tag+'-'+((h+1)%4+1),R)],
        nap:[xy[L[0]],xy[L.at(-1)]]};
    });
  }
  function radialPanel(p,name,count,samples,start,span,point,colour,tex){
    const xyz=[],xy=[],faces=[],rows=[],whole=span===count,edgeLength=whole?count:span+1;
    for(const [j,r] of samples.entries()){
      const band=[];
      for(const k of range(r===0?1:edgeLength)){
        const q=point((start+k)%count,r);band.push(xyz.length);xyz.push(q);xy.push([q[0],q[1]]);
      }
      const previous=rows.at(-1);rows.push(band);if(!previous)continue;
      for(const k of range(span)){
        const next=whole?(k+1)%count:k+1;
        if(band.length===1)faces.push([previous[k],previous[next],band[0]]);
        else faces.push([previous[k],previous[next],band[k]],[previous[next],band[next],band[k]]);
      }
    }
    const border=rows[0],edgeA=rows.map(r=>r[0]),edgeB=rows.map(r=>r.at(-1));
    const rim=whole?border:border.concat(edgeB.slice(1),edgeA.slice(1,-1).reverse());
    for(const f of faces)f.reverse();
    // Integrate the actual sloping meridian. A flat XY projection collapses the last
    // triangle strip at a round nose or heel where the surface becomes nearly vertical.
    const pole=xyz[rows.at(-1)[0]];
    for(const k of range(edgeLength)){
    let prior=pole,meridian=0;
      for(let row=rows.length-2;row>=0;row--){
        const id=rows[row][k],q=xyz[id],dx=q[0]-pole[0],dy=q[1]-pole[1],rho=Math.hypot(dx,dy);
        meridian+=dist3(q,prior);
        const ratio=meridian/Math.max(1e-9,rho);
        xy[id]=[pole[0]+dx*ratio,pole[1]+dy*ratio];prior=q;
      }
    }
    return {name:p.name+' · '+name,color:colour,tex:tex,xyz,xy,faces,intrinsicNet:true,radialRows:rows,rings:[rim],edges:[],edgeA,edgeB,border,
      nap:[xy[border[0]],xy[border[Math.floor(border.length/2)]]]};
  }
  const arc=(ring,start,k)=>range(k+1).map(j=>ring[(start+j)%ring.length]);
  const edge=(tag,idx)=>({id:tag,idx});
  function matchedDisks(front,rears,n){
    const panels=[front,...rears],want=range(n).map(()=>[]),layout=panels.map((p,j)=>{
      const pole=p.xy[p.radialRows.at(-1)[0]],half=p.border.length!==n,first=j>1?n/2:0;
      const lengths=p.border.map((id,k)=>{
        const v=Math.hypot(p.xy[id][0]-pole[0],p.xy[id][1]-pole[1]);want[(first+k)%n].push(v);return v;
      });return {pole,first,lengths,half};
    });
    const shared=want.map(v=>Math.sqrt(Math.min(...v)*Math.max(...v)));
    for(const [j,p] of panels.entries()){
      const {pole,first,lengths}=layout[j];
      for(const row of p.radialRows.slice(0,-1))for(const [k,id] of row.entries()){
        const old=p.xy[id],scale=shared[(first+k)%n]/lengths[k];
        p.xy[id]=[pole[0]+(old[0]-pole[0])*scale,pole[1]+(old[1]-pole[1])*scale];
      }
      if(j)p.xy=p.xy.map(([x,y])=>[-x,y]);
      p.nap=[p.xy[p.border[0]],p.xy[p.border[Math.floor(p.border.length/2)]]];
    }
  }
  function matchCuffs(front,walls,back){
    // Both cap rims are measured first. Each half-gusset then has those exact walked
    // stitch lengths at its ends and the same side-seam length as the opposite gusset.
    const path=(cap,id)=>{const list=cap.edges.find(e=>e.id===id).idx,l=[0];for(let k=1;k<list.length;k++)l.push(l.at(-1)+dist3(cap.xy[list[k]],cap.xy[list[k-1]]));return l};
    const info=walls.map(w=>{
      const [first,last,side]=w.edges,upper=path(front,first.id),lower=path(back,last.id);
      return {w,upper,lower,side:side.idx,cols:upper.length,rows:side.idx.length,
        dx:(lower.at(-1)-upper.at(-1))*.5/(side.idx.length-1)};
    });
    for(const {w} of info)w.intrinsicNet=true;
    for(const [i,v] of info.entries()){
      const y=[0];for(let j=1;j<v.rows;j++){
        const lengths=info.flatMap(q=>q.w.edges.slice(2).map(e=>dist3(q.w.xyz[e.idx[j-1]],q.w.xyz[e.idx[j]])));
        const target=Math.max(lengths.reduce((s,u)=>s+u,0)/lengths.length,...info.map(q=>Math.abs(q.dx)*1.1));
        y.push(y.at(-1)+Math.sqrt(Math.max(.0001,target*target-v.dx*v.dx)));
      }
      for(let j=0;j<v.rows;j++)for(let k=0;k<v.cols;k++){
        const t=j/(v.rows-1),u=(1-t)*(v.upper[k]-v.upper.at(-1)/2)+t*(v.lower[k]-v.lower.at(-1)/2);
        v.w.xy[j*v.cols+k]=[u,-y[j]];
      }
      v.w.nap=[v.w.xy[Math.floor(v.cols/2)],v.w.xy[(v.rows-1)*v.cols+Math.floor(v.cols/2)]];
    }
  }
  function settleNet(p){
    const xy=p.xy,fixed=new Set(p.rings.flat()),incident=xy.map(()=>[]),step=xy.map(()=>Infinity);
    for(const ids of p.faces){
      const [i,j,k]=ids,A=p.xyz[i],B=p.xyz[j],C=p.xyz[k],p1=B.map((w,n)=>w-A[n]),p2=C.map((w,n)=>w-A[n]);
      const g=p1.reduce((s,v)=>s+v*v,0),h=p2.reduce((s,v)=>s+v*v,0),c=p1.reduce((s,v,n)=>s+v*p2[n],0),detG=g*h-c*c;
      if(detG<1e-10)continue;
      const weight=Math.pow(detG,.21),inv=1/detG;
      // The symmetric Dirichlet energy controls both fabric stretch and compression and
      // diverges at a collapsed triangle. All sewn border points keep their walked lengths.
      const a=xy[i],b=xy[j],d=xy[k],sign=Math.sign((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]));
      const energy=()=>{
        const x=b[0]-a[0],y=b[1]-a[1],u=d[0]-a[0],v=d[1]-a[1],det=x*v-y*u;
        if(sign*det<=1e-8)return 1e15;
        const N=(v*v+u*u)*g+(y*y+x*x)*h-2*(v*y+u*x)*c,q=Math.max(0,N*(1/(det*det)+inv)-4);
        return weight*(q+.28*q*q);
      };
      for(const id of ids){incident[id].push(energy);step[id]=Math.min(step[id],Math.sqrt(g),Math.sqrt(h),dist3(B,C))}
    }
    const movable=range(xy.length).filter(i=>!fixed.has(i)&&incident[i].length);
    for(let pass=0;pass<25;pass++){
      let changed=0;
      for(let j=0;j<movable.length;j++){
        const id=movable[pass%2?j:movable.length-1-j],o=xy[id],x=o[0],y=o[1],eps=step[id]*.002,
          cost=()=>incident[id].reduce((s,fn)=>s+fn(),0),old=cost();
        o[0]=x+eps;const xp=cost();o[0]=x-eps;const xm=cost();o[0]=x;o[1]=y+eps;const yp=cost();o[1]=y-eps;const ym=cost();o[1]=y;
        const dx=xp-xm,dy=yp-ym,grad=Math.hypot(dx,dy);
        if(grad<1e-10)continue;
        let gain=step[id]*.22/grad;
        for(let attempt=0;attempt<10;attempt++){
          o[0]=x-dx*gain;o[1]=y-dy*gain;
          if(cost()<old-1e-10){changed++;break}
          o[0]=x;o[1]=y;gain*=.5;
        }
      }
      if(!changed)break;
    }
  }
  function settleGroup(panels){for(const p of panels)settleNet(p);return panels}
  function finishNets(panels,p){
    if(p.socoForm.type==='face'||p.socoForm.type==='seat')for(const sheet of panels)settleNet(sheet);
  }
  function insetBoundary(indices,xy){
    // At a coincident stencil and host edge the clipped mesh can return along the
    // same stitch line. Preserve the triangles and every forward-running station.
    // Remove only a reversal or coincident station within plotter precision.
    const ring=indices.slice();
    for(let j=0;j<ring.length&&ring.length>3;){
      const a=xy[ring[(j+ring.length-1)%ring.length]],b=xy[ring[j]],c=xy[ring[(j+1)%ring.length]],
        dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-b[0],ey=c[1]-b[1],
        ab=Math.hypot(dx,dy),bc=Math.hypot(ex,ey),backtracks=dx*ex+dy*ey<0;
      if(Math.min(ab,bc)<.0025||backtracks&&Math.abs(dx*ey-dy*ex)<.003*Math.max(ab,bc)){
        ring.splice(j,1);j=0;
      }else j++;
    }
    return ring;
  }
  function formDisk(ctx,p,i){
    const f=p.socoForm,outline=f.outline,n=outline.length,m=n/2,center=f.center,tag='K'+(i+1);
    const depth=p.depth,head=ctx.model.parts[0],muzzlePart=ctx.model.parts[10];
    function point(k,r,front){
      const uv=mix(center,outline[k],r),[u,v]=uv;
      if(f.type==='ear'){
        const dx=u-center[0],dy=v-center[1],yaw=f.side*.30*dx-.04*dy,
          crown=Math.sqrt(Math.max(0,1-r*r)),fold=.018*Math.exp(-Math.pow((r-.72)/.20,2));
        const z=front?p.z+yaw+depth*(.34*crown)+fold*(1-Math.pow(r,9)):p.z+yaw-depth*.65*crown;
        return pointMM(ctx,u,v,z);
      }
      let seat=faceDepth(head,u,v)-.0017;
      if(f.type==='nose')seat+=muzzleHeight(muzzlePart,u,v)*.81;
      const dome=Math.sqrt(Math.max(0,1-r*r));
      const z=seat+(front?depth*.91*dome:-depth*.12*dome);
      return pointMM(ctx,u,v,z);
    }
    const rs=[1,.982,.943,.884,.802,.700,.575,.429,.265,.105,0];
    const first=radialPanel(p,p.panelNames[0],n,rs,0,n,(k,r)=>point(k,r,true),p.color,'front');
    first.edges=[edge(tag+'-1',arc(first.border,0,m)),edge(tag+'-2',arc(first.border,m,m))];
    if(f.type!=='ear'){
      const back=radialPanel(p,p.panelNames[1],n,rs,0,n,(k,r)=>point(k,r,false),p.color,'back');
      back.faces.forEach(q=>q.reverse());
      back.edges=[edge(tag+'-1',arc(back.border,0,m)),edge(tag+'-2',arc(back.border,m,m))];
      matchedDisks(first,[back],n);
      return [first,back];
    }
    const parts=[first];
    for(const k of [0,1]){
      const q=radialPanel(p,p.panelNames[k+1],n,rs,k*m,m,(j,r)=>point(j,r,false),p.backColor,'back');
      q.faces.forEach(f=>f.reverse());
      q.edges=[edge(tag+'-'+(k+1),q.border),edge(tag+'-3',k?q.edgeA.concat(q.edgeB.slice(0,-1).reverse()):q.edgeB.concat(q.edgeA.slice(0,-1).reverse()))];
      parts.push(q);
    }
    matchedDisks(first,parts.slice(1),n);return parts;
  }
  function muzzleHeight(part,u,v){
    const f=part?.socoForm;if(!f?.outline)return 0;
    const dx=u-f.center[0],dy=v-f.center[1],a=(Math.atan2(dy,dx)+Math.PI*2)%(Math.PI*2),n=f.outline.length,
      index=a/(2*Math.PI)*n,k=Math.floor(index)%n,ray=mix(f.outline[k],f.outline[(k+1)%n],index%1),rr=Math.hypot(dx,dy)/Math.max(1e-5,Math.hypot(ray[0]-f.center[0],ray[1]-f.center[1]));
    return part.depth*.91*Math.pow(Math.max(0,1-rr*rr),1.10);
  }
  function sittingPaw(ctx,p,i){
    const f=p.socoForm,n=f.outline.length,half=n/2,tag='K'+(i+1),frontPhi=.93,rearPhi=2.40;
    // A standing seam in the original runs diagonally across each stuffed toe. It narrows
    // into a rear heel, placed inside the corresponding leg opening at the seat.
    function point(k,phi){
      const c=Math.cos(phi),r=Math.sin(phi),s=Math.max(0,-c),q=f.outline[k],a=2*Math.PI*k/n,
        u=f.center[0]+(q[0]-f.center[0])*r+(f.ankle-f.center[0])*.76*s,
        v=f.center[1]+(q[1]-f.center[1])*r-.043*s,
        z=p.z+.130*c+f.side*.065*(u-f.center[0])-.06*(v-f.center[1]);
      return pointMM(ctx,u,v,z);
    }
    const cap=(front)=>{
      const stop=front?frontPhi:Math.PI-rearPhi,rs=range(10).map(j=>Math.cos(j*Math.PI/20)).concat(0);
      const q=radialPanel(p,front?p.panelNames[0]:(p.panelNames[3]||'中央脚背插片'),n,rs,0,n,
        (k,r)=>point(k,front?stop*r:Math.PI-stop*r),p.color,null);
      if(!front){q.faces.forEach(t=>t.reverse());q.xy=q.xy.map(([x,y])=>[-x,y])}
      q.edges=[edge(tag+(front?'-S1':'-V1'),arc(q.border,0,half)),edge(tag+(front?'-S2':'-V2'),arc(q.border,half,half))];
      if(front)q.paddedSole=true;return q;
    };
    const sides=[0,1].map(h=>{
      const xyz=[],xy=[],faces=[],N=12,cols=half+1,start=h*half,arcs=[0],picks=range(cols);
      for(let k=1;k<cols;k++)arcs.push(arcs.at(-1)+dist3(point((start+k-1)%n,Math.PI/2),point((start+k)%n,Math.PI/2)));
      for(const j of range(N+1))for(const k of picks){
        const phi=frontPhi+(rearPhi-frontPhi)*j/N,pt=point((start+k)%n,phi);
        xyz.push(pt);xy.push([arcs[k],(phi-frontPhi)*p.depth*ctx.H*.65]);
        if(k&&j){const a=(j-1)*cols+k-1,b=a+1,c=a+cols,d=c+1;faces.push([a,b,c],[b,d,c])}
      }
      const top=picks,bot=picks.map(k=>k+N*cols),a=range(N+1).map(j=>j*cols),b=a.map(k=>k+cols-1);
      return {name:p.name+' · '+p.panelNames[h+1],color:p.color,tex:null,xyz,xy,faces,rings:[top.concat(b.slice(1),bot.slice(0,-1).reverse(),a.slice(1,-1).reverse())],
        edges:[edge(tag+'-S'+(h+1),top),edge(tag+'-V'+(h+1),bot),edge(tag+(h?'-H':'-T'),a),edge(tag+(h?'-T':'-H'),b)],nap:[xy[top[half/2]],xy[bot[half/2]]]};
    });
    const front=cap(true),back=cap(false);matchCuffs(front,sides,back);
    return [front,...sides,back];
  }
  function formedPanels(ctx,p,i,makers){
    const type=p.socoForm?.type;
    if(type==='face')return formedHead(ctx,p,i,makers);
    if(type==='seat')return curvedSeat(ctx,p,i,makers);
    if(type==='arm')return settleGroup(curvedArm(ctx,p,i));
    if(type==='foot')return settleGroup(sittingPaw(ctx,p,i));
    if(['ear','muzzle','nose'].includes(type))return settleGroup(formDisk(ctx,p,i));
    return null;
  }
  function tankPanels(ctx,part,groupIndex){
    const {H,A,D}=ctx,[cx,top]=part.garmentOrigin,z=part.z*H;
    const half=[0,.09,.17,.24,.31,.37,.43,.50,.56,.62,.68,.73,.78,.83,.88,.92,.96,1],
      across=half.slice(1).reverse().map(t=>-t).concat(half),levels=[0,.045,.104,.181,.271,.377,.496,.620,.741,.842,.919,1],
      cols=across.length,rows=levels.length,index=(r,k)=>r*cols+k;
    const lookup=(knots,u)=>{
      const j=knots.findIndex(p=>p[0]>=u);
      if(j<=0)return knots[0][1];
      const a=knots[j-1],b=knots[j],t=(u-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t;
    };
    const neckFront=[[0,.054],[.24,.047],[.37,.032],[.50,.009],[.56,-.007]],
      neckBack=[[0,.009],[.24,.008],[.37,.005],[.50,-.003],[.56,-.007]],
      armhole=[[.62,-.010],[.68,-.010],[.73,-.006],[.78,.005],[.83,.030],[.88,.063],[.92,.096],[.96,.119],[1,.130]],
      bridge=[[0,1],[.31,.91],[.43,.62],[.56,0],[.73,0],[.83,.40],[.92,.64],[1,0]];
    const id='K'+(groupIndex+1),shoulder=(slope)=>across.map((u,k)=>slope*u>=.56&&slope*u<=.73?k:-1).filter(k=>k>=0);
    return [true,false].map(front=>{
      const xyz=[],xy=[],faces=[],sign=front?1:-1;
      for(const [j,t] of levels.entries())for(const [k,u] of across.entries()){
        const side=Math.abs(u),shape=(front&&part.garmentFit?neckFront.map(([u,v])=>[u,v>0?v*part.garmentFit.neckDrop:v]):front?neckFront:neckBack),
          neckline=lookup(shape.concat(armhole),side);
        const fit=part.garmentFit,hem=fit?fit.hem-fit.sideRise*Math.pow(side,1.72):.257-.025*side*side,
          width=(fit?.topWidth||.185)+(fit?.flare||.067)*Math.sin(t*Math.PI/2)+.008*Math.sin(Math.PI*t);
        const x=(cx+u*width-.5)*A*H,y=(.5-top-neckline-(hem-neckline)*t-(fit?.tilt||0)*u*(1-t*.48))*H;
        const boundary=lookup(bridge,side),fullness=1-(1-boundary)*Math.exp(-t/(fit?.047:.078));
        const belly=1-.17*Math.pow((t-.61)/.86,2),fold=fit&&front?.007*Math.sin(10*t+4*u)*Math.exp(-Math.pow((t-.84)/.16,2))*(1-u*u):0,
          depth=((front?(fit?.belly||.149):.166)*Math.sqrt(Math.max(0,1-side*side))*fullness*belly)+fold;
        xyz.push([x,y,z+sign*H*D*depth]);xy.push([sign*x,y]);
        if(j&&k){
          const a=index(j-1,k-1),b=index(j,k-1),d=index(j-1,k),e=index(j,k);
          faces.push(front?[a,b,d]:[a,d,b],front?[d,b,e]:[d,e,b]);
        }
      }
      const left=levels.map((_,j)=>index(j,0)),right=levels.map((_,j)=>index(j,cols-1)),
        bottom=across.map((_,k)=>index(rows-1,k)),upper=across.map((_,k)=>index(0,k));
      const rim=left.concat(bottom.slice(1),right.slice(0,-1).reverse(),upper.slice(1,-1).reverse());
      const edges=[['-SL',left],['-SR',right],['-HL',shoulder(-1)],['-HR',shoulder(1)]].map(([tag,idx])=>({id:id+tag,idx}));
      return {name:part.name+' · '+part.panelNames[front?0:1],color:part.color,tex:front?'front':'back',xyz,xy,faces,
        rings:[front?rim:rim.reverse()],edges,nap:[xy[index(1,(cols-1)/2)],xy[index(rows-1,(cols-1)/2)]]};
    });
  }
  function foodPanels(ctx,part,gi){
    const {H,A,D}=ctx,[cx,cy,rx,ry]=part.foodProfile,rz=part.depth/2,count=40,half=count/2,
      tag='K'+(gi+1),upper=gi===15?.68:gi===12?.20:.28,lower=gi===15?.85:gi===12?.62:.72,
      rt=gi===15?.957:.916,rb=gi===12?.908:.932;
    const point=(i,r,v)=>{
      const a=i*Math.PI*2/count,leaf=gi===14,frill=leaf?1+r*(.039*Math.sin(6*a)+.021*Math.cos(9*a)):1;
      const lobe=leaf?.22*r*r*(Math.sin(5*a)+.36*Math.cos(9*a)):0;
      return [(cx-.5+rx*r*frill*Math.sin(a))*A*H,(.5-cy+ry*(1-2*v+lobe))*H,(part.z+rz*D*r*frill*Math.cos(a))*H];
    };
    const edge=(id,idx)=>({id:tag+id,idx}),range=(n)=>Array.from({length:n},(_,i)=>i);
    function cap(top){
      const names=part.panelNames,j=top?3:0,ir=top?rt:rb,seam=top?upper:lower,end=top?0:1;
      const xyz=[],xy=[],faces=[],rings=[],radii=[1,.918,.79,.62,.44,.24];
      const push=(p)=>{xyz.push(p);xy.push([p[0],(top?-1:1)*p[2]])};
      for(const [k,r] of radii.entries()){
        // Horizontally cut caps rise smoothly from the stitch ring toward their centre.
        const band=[],v=end+(seam-end)*(1-Math.sqrt(1-r*r));
        for(const i of range(count)){band.push(xyz.length);push(point(i,r*ir,v))}
        if(k){const prev=rings[k-1];for(const i of range(count)){const n=(i+1)%count;faces.push([prev[i],prev[n],band[i]],[prev[n],band[n],band[i]])}}
        rings.push(band);
      }
      const pole=xyz.length;push(point(0,0,end));const last=rings.at(-1);
      for(const i of range(count))faces.push([last[i],last[(i+1)%count],pole]);
      if(!top)for(const f of faces)f.reverse();
      if(part.discFit)for(const k of range(count)){
        const center=xyz[pole];let prev=center,rad=0,area=0;
        for(let j=rings.length-1;j>=0;j--){
          const idx=rings[j][k],q=xyz[idx],dx=q[0]-center[0],dz=q[2]-center[2],next=Math.hypot(dx,dz);
          area+=(rad+next)*.5*dist3(prev,q);const scale=Math.sqrt(2*area)/Math.max(.0001,next);
          xy[idx]=[center[0]+dx*scale,(top?-1:1)*(center[2]+dz*scale)];prev=q;rad=next;
        }
        // Sew the cap to the short surrounding band at its actual rim circumference.
        // The redistributed interior retains the crown's meridian without forcing the
        // difference between cap area and gusset area into a wedge at either end.
        const scale=rad/Math.max(.0001,Math.sqrt(2*area)),origin=xy[pole];
        for(const band of rings){
          const idx=band[k];xy[idx]=[origin[0]+(xy[idx][0]-origin[0])*scale,origin[1]+(xy[idx][1]-origin[1])*scale];
        }
      }
      const outline=rings[0],prefix=top?'-T':'-B';
      return {name:part.name+' · '+names[j],color:part.color,xyz,xy,faces,tex:null,rings:[top?outline:outline.slice().reverse()],
        edges:[edge(prefix+'R',outline.slice(0,half+1)),edge(prefix+'L',outline.slice(half).concat(outline[0]))],nap:[xy[0],xy[half]]};
    }
    function side(left){
      const xyz=[],xy=[],faces=[],cols=half+1,start=left?half:0,axis=range(cols),levels=[0,.24,.5,.76,1],arc=[0];
      for(let k=1;k<cols;k++){const a=point(start+k-1,1,(lower+upper)/2),b=point(start+k,1,(lower+upper)/2);arc.push(arc.at(-1)+Math.hypot(...a.map((v,j)=>v-b[j])))}
      for(const [j,t] of levels.entries())for(const k of axis){
        const radius=rt*(1-t)+rb*t+(1-(rt+rb)/2)*Math.sin(t*Math.PI),p=point(start+k,radius,upper+(lower-upper)*t);
        xyz.push(p);xy.push([arc[k],p[1]]);if(j&&k){const a=(j-1)*cols+k-1,b=a+1,c=a+cols,d=c+1;faces.push([a,c,b],[b,c,d])}
      }
      const top=axis,bot=axis.map(i=>i+(levels.length-1)*cols),a=levels.map((_,i)=>i*cols),b=a.map(j=>j+cols-1),
        side=left?'L':'R',rim=top.concat(b.slice(1),bot.slice(0,-1).reverse(),a.slice(1,-1).reverse());
      return {name:part.name+' · '+part.panelNames[left?1:2],color:part.color,xyz,xy,faces,tex:null,rings:[rim],
        edges:[edge('-T'+side,top),edge('-B'+side,bot),edge(left?'-J2':'-J1',a),edge(left?'-J1':'-J2',b)],nap:[xy[top[half/2]],xy[bot[half/2]]]};
    }
    const bottom=cap(false),left=side(true),right=side(false),top=cap(true);
    if(part.discFit){
      top.intrinsicNet=bottom.intrinsicNet=true;
      matchCuffs(top,[left,right],bottom);
      return settleGroup([bottom,left,right,top]);
    }
    return [bottom,left,right,top];
  }
  function calibrate(parts,s,code,profile){
    const h=parts[0],[fx,fy]=s.nose;
    h.socoForm={type:'face'};h.rows=profile.head;h.headWidth=Math.max(...h.rows.map(r=>r[2]-r[1]));
    h.depth=code==='02'?.440:.430;h.z=-.004;h.facial={eyes:s.eyes,nose:[fx,fy],turn:lookDirection[code]};
    const neck=parts[1];neck.depth=.222;neck.z=-.012;neck.cheek[4]=.008;
    const reframe=(p,outline)=>{
      const xs=outline.map(q=>q[0]),ys=outline.map(q=>q[1]),top=Math.min(...ys),bottom=Math.max(...ys),
        left=Math.min(...xs),right=Math.max(...xs),x=(left+right)/2;
      p.rows=oval(x,(top+bottom)/2,(right-left)/2,(bottom-top)/2);
    };
    for(const k of [0,1]){
      const p=parts[2+k],outline=profile.ears[k],center=avg(outline);
      p.socoForm={type:'ear',outline,center,side:k?1:-1};p.z=-.047;p.depth=.163;p.shapePose={};reframe(p,outline);
    }
    for(const k of [0,1]){
      const p=parts[6+k],ss=coords(armStations[code][k]);
      if(code==='08')for(const [j,q] of ss.entries()){
        const along=j/(ss.length-1),outer=Math.pow(1-along,.75);
        q[0]+=(k?-.027:.014)*outer-(k?.002:0);q[3]*=1-.10*outer;
        if(!k)q[1]+=.006*Math.sin(along*Math.PI*1.28);
      }
      if(code==='01')for(const [j,q] of ss.entries()){
        const t=j/(ss.length-1);q[0]+=.010*t;q[1]+=(k?.012:.017)*t;
      }
      if(code==='02'&&!k)for(const [j,q] of ss.entries())q[0]+=.016*Math.sin(Math.PI*j/(ss.length-1));
      p.socoForm={type:'arm',stations:ss};p.shapePose={};p.z=0;p.construction='four-gore-arm';
      if(code==='05')p.socoForm.gripSide=k?1:-1;
      p.panelNames=['桡侧臂掌片','连续臂掌外片','尺侧臂掌片','臂掌内片'];
      p.mount.at=[ss[1][0],ss[1][1],ss[1][2]];p.mount.width=.069;
      const foot=parts[8+k],outline=profile.feet[k],center=avg(outline);
      foot.socoForm={type:'foot',outline,center,ankle:s.feet[k][4],side:k?1:-1};
      foot.z=.117;foot.depth=.250;foot.construction='seated-paw';foot.shapePose={};reframe(foot,outline);
      foot.mount.at=[s.feet[k][4],center[1]-.036,.050];
    }
    for(const [j,prop] of [[10,'muzzle'],[11,'nose']]){
      const p=parts[j],outline=profile[prop],center=avg(outline);
      p.socoForm={type:prop,outline,center};p.depth=j===10?.037:.070;p.shapePose={};
      reframe(p,outline);p.mount.at=[center[0],center[1]+.012,faceDepth(h,...center)];p.mount.width=j===10?.075:.060;
    }
    const shirt=parts[4];
    shirt.garmentFit={hem:code==='02'?.274:.291,sideRise:code==='02'?.040:.054,topWidth:code==='08'?.178:.184,flare:.076,belly:.169,
      neckDrop:code==='08'?.15:code==='02'?.83:.35,
      tilt:code==='02'?-.031:code==='01'?-.007:code==='05'?-.003:-.005};
    if(profile.stripe)shirt.inset.loop=profile.stripe;
    const shorts=parts[5],[px,py,pr,pv]=s.pants;
    shorts.socoForm={type:'seat',bounds:s.pants,feet:s.feet.map(foot=>foot.slice(0,2))};
    shorts.panelNames=['左前裤片','右前裤片','右后臀片','左后臀片'];
    shorts.z=-.033;shorts.rows=range(23).map(k=>{
      const a=Math.PI*k/22,v=-Math.cos(a),w=k===0||k===22?0:pr*.965*Math.pow(Math.sin(a),.78);
      return [py+pv*v,px-w,px+w];
    });
    if(code==='05')for(const p of parts.slice(12,16)){
      const dx=-.010152,dy=-.00423;
      p.discFit=true;p.foodProfile[0]+=dx;p.foodProfile[1]+=dy;
      p.foodProfile[2]*=1.045;p.foodProfile[3]*=1.13;
      for(const row of p.rows){row[0]+=dy;row[1]+=dx;row[2]+=dx}
      for(const at of [p.mount.at,p.closure.at]){at[0]+=dx;at[1]+=dy}
    }
  }
  function create(code,art={}){
    const s=looks[code];if(!s)throw Error('找不到该款 SOCO 坐姿设计。');
    const h=shell('灰绒头壳',gray,coords(s.head),.396,.010,null,'中灰色短毛绒',['连续表情绣面','右后脑瓣','左后脑瓣'],[.52,.482,-.095],.14);
    h.chinDart=3;
    const [bx,neckTop]=s.body;
    const neckRows=[[-.053,0],[-.044,.022],[-.034,.043],[-.026,.059],[-.016,.077],[-.008,.096],
      [.002,.128],[.012,.148],[.029,.165],[.052,.174],[.091,.179],[.148,.179],[.199,.171],
      [.246,.147],[.283,.108],[.305,.059],[.313,0]].map(([v,w])=>[neckTop+v,bx-w,bx+w]);
    const neck=shell('颈肩与坐姿内身',gray,neckRows,.247,.004,0,'灰色短毛绒',
      ['前胸与颈面','右后身瓣','左后身瓣'],[bx,neckTop+.10,-.080],.10);
    neck.cheek=[bx,neckTop+.025,.112,.050,.020];
    attach(neck,'ring',[bx,neckTop-.008,.015],[1,0,0],.097,'先对头底和颈圈的四向记号，检查头部朝向后合缝。');
    const parts=[h,neck];
    s.ears.forEach(([x,y,rx,ry,shift],i)=>{
      const root=[x+(i?-1:1)*rx*.72,y+.012,-.069];
      const p=shell((i?'右':'左')+'圆耳',ear,oval(x,y,rx,ry,shift),.127,-.063,0,'奶油色长毛绒耳面／灰色短毛绒耳背',
        ['长毛耳面','灰绒耳背一','灰绒耳背二'],root,.069);
      p.backColor=gray;p.shapePose={yaw:i?14:-16,depth:.149,z:-.058};
      parts.push(attach(p,'insert',root,[.05,1,0],.139,'毛向沿耳根往外梳，耳根对准头侧的上下刀口后夹缝。'));
    });
    const row=(y,l,r)=>[y,bx+l,bx+r],n=neckTop;
    const shirt=shell('红背心',red,[row(n-.018,0,0),row(n-.01,-.112,.115),row(n+.004,-.156,.147),
      row(n+.026,-.174,.168),row(n+.068,-.189,.188),row(n+.127,-.216,.21),row(n+.195,-.244,.231),
      row(n+.228,-.251,.245),row(n+.245,-.210,.206),row(n+.260,-.113,.12),row(n+.267,0,0)],
      .326,-.008,1,'朱红色短毛绒',['带胸饰前衣片','后衣片'],[bx,n+.19,-.143],.105);
    shirt.construction='tank-shell';shirt.kind='flat';shirt.openHem=true;shirt.garmentOrigin=[bx,n];
    shirt.inset={name:'奶油色斜襟贴片',color:'#f1dfbb',loop:diagonal(s.stripe)};
    attach(shirt,'surface',[bx+.102,n+.012,.018],[1,0,0],.056,'先车斜襟贴片，再合肩缝与侧缝；领口、袖窿和下摆包边翻面，在后肩暗针固定。');
    parts.push(shirt);
    const [px,py,pr,pv]=s.pants;
    const pants=shell('深青色坐姿短裤',shorts,oval(px,py,pr,pv),.373,-.029,1,'深青色短毛绒',
      ['前裆整片','右后臀片','左后臀片'],[px,py-.07,-.115],.12);
    attach(pants,'ring',[px,py-.075,-.006],[1,0,0],.182,'先合裆与后中缝，对齐腰口中心，再于两处脚根留装脚位置。');
    parts.push(pants);
    [s.armL,s.armR].forEach((loop,i)=>{
      const shoulder=s.shoulders[i],z=code==='08'?(i?.145:.114):code==='05'?.119:code==='01'?(i?.065:.132):(i?.085:.045);
      const at=[...shoulder,.033],p=pouch((i?'右':'左')+(code==='08'?'交叉臂掌':code==='05'?'托物臂掌':code==='02'&&!i?'撑地臂掌':'臂掌'),
        gray,{loop:coords(loop),smooth:2},code==='08'?.120:.134,z,4,'灰色短毛绒',['连续臂掌外片','臂掌内片'],at,.067);
      if(code==='08')p.shapePose={anchor:shoulder,zFromX:i?-.37:.29,zFromY:.3,
        spine:[[.47,.039],[.509,.056],[.544,.073],[.587,.085],[.66,.084]]};
      else {
        p.z=.030;
        const pitch=code==='02'?(i?.37:.20):code==='01'?(i?.36:.59):.56;
        p.shapePose={anchor:shoulder,zFromY:pitch};
      }
      parts.push(attach(p,'surface',at,[.32,1,0],.086,'肩端对好衣片定位线，手掌保持设计中的朝向后固定。'));
    });
    parts.push(...s.feet.map(makeFoot));
    const [mx,my,mrx,mry,ms]=s.face;
    const face=pouch('奶油色口鼻垫',muzzle,{rows:oval(mx,my,mrx,mry,ms)},.080,.155,0,'奶油色短毛绒',
      ['嘴型绣面','口鼻垫底片'],[mx,my+.015,.155],.047);
    face.shapePose={anchor:[mx,my],zFromY:-.27};
    parts.push(attach(face,'surface',[mx,my,.155],[1,0,0],mrx,'先绣嘴型，沿口鼻垫下缘藏缝，使笑口与眼神方向相应。'));
    const [nx,ny,nrx,nry,ns]=s.nose;
    const nose=pouch('立体黑鼻',ink,{rows:oval(nx,ny,nrx,nry,ns)},.115,.173,0,'黑色细绒',
      ['鼻梁外片','鼻底片'],[nx,ny+.032,.19],.038);
    const seat={'01':[.161,.166,.178,.174,.169],'02':[.161,.165,.173,.172,.169],
      '05':[.170,.174,.178,.169,.164],'08':[.166,.169,.178,.176,.173]}[code];
    nose.shapePose={spine:[0,3,7,11,14].map((k,j)=>[nose.rows[k][0],seat[j]-.006])};
    parts.push(attach(nose,'surface',[nx,ny+.024,.177],[0,1,0],.095,'少量分次填充鼻体，盖入口鼻垫上缘并沿鼻底密缝。'));
    if(code==='01'){
      const stick=pouch('麦克风握柄','#292627',{loop:coords('.335,.538 .395,.515 .454,.660 .470,.682 .465,.703 .442,.715 .421,.705 .409,.679'),smooth:2},
        .058,.156,6,'炭黑色短毛绒',['握柄外片','握柄内片'],[.425,.666,.160],.036);
      stick.shapePose={anchor:[.42,.65],zFromY:.22};
      parts.push(attach(stick,'surface',[.403,.657,.17],[.25,1,0],.05,'握柄贴掌心，在握点上下各留一组固定针位。'));
      const bulb=pouch('麦克风球罩','#282628',{rows:oval(.378,.530,.062,.057,.012)},.102,.164,12,'黑色短毛绒',
        ['球罩外片','球罩后片'],[.4,.567,.154],.047);
      parts.push(attach(bulb,'ring',[.398,.561,.161],[1,.25,0],.065,'球罩底部以银灰包边收口，接入握柄顶端。'));
    }
    if(code==='05'){
      const burger=[
        ['下层面包','#c38043',.511,.791,.135,.043,.204,.148,'金棕色短毛绒'],
        ['汉堡夹心','#624029',.511,.743,.143,.034,.220,.149,'深褐色短毛绒'],
        ['生菜夹层','#7c8542',.511,.716,.147,.024,.222,.151,'橄榄绿色短毛绒'],
        ['上层面包','#d5964e',.511,.682,.139,.062,.222,.153,'蜂蜜色短毛绒']
      ];
      burger.forEach(([name,color,x,y,rx,ry,d,z,material],i)=>{
        const profile=oval(x,y,rx,ry);
        if(i===3)for(const r of profile)if(r[0]>y)r[0]=y+(r[0]-y)*.62;
        const p=shell(name,color,profile,d,z,i===0?5:11+i,material,['底部盖片','左半围条','右半围条','顶部盖片'],[x,y+.008,z-.07],.064);
        p.construction='soft-disc';p.foodProfile=[x,y,rx,i===3?ry*.88:ry];
        parts.push(attach(p,'surface',[x,i===0?y-.014:y+.014,z],[1,0,0],.105,'按层次对齐上下盖中心记号，于相邻两层的接触面藏针固定。'));
      });
    }
    const library=globalThis.SocoPatternMaterials||{},shape=art.profile||library.profiles?.[code];
    if(shape)calibrate(parts,s,code,shape);
    const materials=art.materials||{pile:library.pile,fur:library.fur,maps:library.models?.[code]||{}};
    return {id:'SOCO-'+code,label:'SOCO '+code+' · '+s.name,aspect:1,defaultHeight:254,parts,constructionRevision:2,geometryRevision:shape?4:3,
      marks:[['左眼',...s.eyes[0]],['右眼',...s.eyes[1]],['嘴型',...s.mouth]],images:{front:art.image},hashes:[art.hash],
      sourceName:'SOCO '+code+' · '+s.name,details:s.action+'耳面与灰色后脑分开裁，面部先绣后合。',provenance:'基于单张坐姿效果图，侧深和背部曲面为估算，填充量需实物试缝标定。',
      socoMaterials:materials};
  }
  function chartUV(points){
    const x=points.map(p=>p[0]),y=points.map(p=>p[1]),left=Math.min(...x),right=Math.max(...x),bottom=Math.min(...y),top=Math.max(...y);
    return points.map(([u,v])=>[.025+.95*(u-left)/Math.max(1e-9,right-left),.025+.95*(top-v)/Math.max(1e-9,top-bottom)]);
  }
  const embedded=value=>typeof value==='string'&&value.length<4000000&&/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(value);
  function resolve(job,piece){
    if(!/^SOCO-(01|02|05|08)$/.test(job.model.id))return null;
    const data=job.model.socoMaterials||{},slot=piece.group+'/'+(piece.surfaceLayer?'inset':piece.tex||'plain'),
      map=data.maps?.[piece.group+'/panel/'+piece.name]||data.maps?.[slot],part=job.model.parts[piece.group];
    if([3,4].includes(job.model.geometryRevision)&&map?.panel===piece.name&&part?.construction===map.construction&&embedded(map.uri))
      return {key:job.model.id+'/panel/'+piece.group+'/'+piece.name,uri:map.uri,name:piece.name,color:'#ffffff',repeat:false,uv:chartUV(piece.xy)};
    const earFace=(piece.group===2||piece.group===3)&&piece.tex==='front',cloth=earFace?data.fur:data.pile;
    const useCloth=cloth&&embedded(cloth.uri)&&Number.isFinite(cloth.periodMm)&&cloth.periodMm>=4&&cloth.periodMm<=80;
    return {key:job.model.id+(earFace?'/fur':'/pile'),uri:useCloth?cloth.uri:null,name:piece.material||'短毛绒',
      color:piece.color,repeat:!!useCloth,uv:useCloth?piece.xy.map(([u,v])=>[u/cloth.periodMm,-v/cloth.periodMm]):chartUV(piece.xy)};
  }
  return {create,resolve,tankPanels,foodPanels,formedPanels,finishNets,insetBoundary};
})();

;
/* UV coordinates follow the flat fabric panel. Returned V runs downwards, as in glTF. */
globalThis.PanelMaterials = (() => {
  const margin = .025;
  function chartUV(points) {
    let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
    for(const [x,y] of points){
      left=Math.min(left,x);right=Math.max(right,x);bottom=Math.min(bottom,y);top=Math.max(top,y);
    }
    const sx=(1-2*margin)/Math.max(1e-9,right-left),sy=(1-2*margin)/Math.max(1e-9,top-bottom);
    return points.map(([x,y])=>[margin+(x-left)*sx,margin+(top-y)*sy]);
  }
  function resolve(job,piece) {
    if(/^SOCO-(01|02|05|08)$/.test(job.model.id)){
      const surface=globalThis.SocoPatterns?.resolve(job,piece);
      if(surface)return surface;
    }
    const data=[globalThis.PanelMaterialAssets,globalThis.PanelMaterialArchive]
      .find(d=>d?.geometryRevisions?.[job.model.id]===job.model.geometryRevision);
    if(!data||data.version!==1||job.model.constructionRevision!==2||!data.models[job.model.id]
      ||job.model.geometryRevision!==data.geometryRevisions[job.model.id])return null;
    const group=job.model.parts[piece.group];
    const slot=piece.group+'/'+(piece.surfaceLayer?'inset':piece.tex||'plain');
    const art=data.models[job.model.id][slot];
    // A renamed, retraced or user-added panel keeps its own fabric instead of borrowing an unrelated design.
    if(art&&group&&group.construction===art.construction&&piece.name===art.panel){
      return {key:job.model.id+'/'+slot,uri:art.uri,name:art.panel,color:'#ffffff',repeat:false,uv:chartUV(piece.xy)};
    }
    const cloth=data.pile;
    return {key:'short-pile',uri:cloth.uri,color:piece.color,name:piece.material||'短毛绒',repeat:true,
      uv:piece.xy.map(([x,y])=>[x/cloth.periodMm,-y/cloth.periodMm])};
  }
  function surface(job,piece) {
    const fitted=resolve(job,piece);
    if (fitted) return fitted;
    if (piece.cloth && piece.clothUV) return {key:'legacy-pile',uri:PatternFiles.clothMap(),
      name:piece.material||'短毛绒',repeat:true,color:piece.color,uv:piece.clothUV};
    const uri=job.model.textures?.[piece.tex]||job.model.images?.[piece.tex];
    if (!uri) return {color:piece.color,name:piece.name};
    return {key:'legacy-'+piece.tex,uri,name:piece.tex,repeat:false,color:'#ffffff',
      uv:piece.xyz.map(([x,y])=>[.5+(piece.tex==='back'?-x:x)/(job.unit*job.model.aspect),.5-y/job.unit])};
  }
  function fabric(job,piece) {
    const swatches=globalThis.PatternFabricAssets;
    if (!swatches) return null;
    const yarn=piece.material||'';
    const socoEar=/^SOCO-/.test(job.model.id)&&[2,3].includes(piece.group);
    const isLong=socoEar?piece.tex==='front':/长绒|长毛|羊羔绒/.test(yarn);
    const pile=isLong?swatches.fur:swatches.pile;
    return {key:isLong?'long-pile-normal':'short-pile-normal',uri:pile.uri,periodMm:pile.periodMm,repeat:true,
      longPile:isLong,strength:isLong?.44:.53,roughness:isLong?.98:.94,sheen:isLong?[.30,.25,.20]:[.11,.105,.095],
      sheenRoughness:isLong?.83:.9};
  }
  return {resolve,surface,fabric};
})();

;
// Neighbouring cut panels keep separate UV charts but share the sewn surface's tangents.
globalThis.PatternShell = (() => {
  const jobs = new WeakMap();
  const vector = p => new THREE.Vector3().fromArray(p);
  const weldKey = p => p.map(x => Math.round(x * 100000)).join('/');

  function prepare(job) {
    if (jobs.has(job)) return jobs.get(job);
    const records = new Map(), pools = new Map(), envelope = new THREE.Box3();
    const layers = new Set(job.pieces.filter(p => p.surfaceLayer).map(p => p.group));
    const totalFaces = job.pieces.reduce((n, p) => n + p.faces.length, 0);
    // Imported projects may already contain dense surfaces.
    const levels = totalFaces > 85000 ? 0 : totalFaces > 40000 ? 1 : 2;
    for (const piece of job.pieces) {
      const poolId = piece.surfaceLayer ? piece.id : piece.group;
      if (!pools.has(poolId)) pools.set(poolId, new Map());
      const pool = pools.get(poolId);
      const points = piece.xyz.map(vector);
      for(const point of points)envelope.expandByPoint(point);
      const normals = piece.xyz.map(p => {
        const key = weldKey(p);
        if (!pool.has(key)) pool.set(key, new THREE.Vector3());
        return pool.get(key);
      });
      const center = vector(job.groups[piece.group].center);
      const ab = new THREE.Vector3(), ac = new THREE.Vector3(), bc = new THREE.Vector3();
      const faceNormal = new THREE.Vector3(), fromCenter = new THREE.Vector3();
      let flux = 0;
      for (const [a, b, c] of piece.faces) {
        ab.subVectors(points[b], points[a]); ac.subVectors(points[c], points[a]);
        faceNormal.crossVectors(ab, ac);
        flux += piece.surfaceLayer ? faceNormal.z : faceNormal.dot(fromCenter.subVectors(points[a], center));
      }
      const faces = flux < -1e-5 ? piece.faces.map(([a,b,c]) => [a,c,b]) : piece.faces;
      for (const [a, b, c] of faces) {
        ab.subVectors(points[b], points[a]); ac.subVectors(points[c], points[a]); bc.subVectors(points[c], points[b]);
        faceNormal.crossVectors(ab, ac);
        const twiceArea = faceNormal.length();
        if (twiceArea < 1e-10) continue;
        faceNormal.multiplyScalar(1 / twiceArea);
        const angleA = Math.atan2(twiceArea, ab.dot(ac)), angleB = Math.atan2(twiceArea, -ab.dot(bc));
        normals[a].addScaledVector(faceNormal, angleA);
        normals[b].addScaledVector(faceNormal, angleB);
        normals[c].addScaledVector(faceNormal, Math.PI - angleA - angleB);
      }
      // A stencilled applique is clipped against its host triangles. Keep that contact
      // surface exact on both layers, including after changing the allowance or depth.
      records.set(piece, {points, faces, normals, levels, envelope, curved: !layers.has(piece.group)});
    }
    for (const pool of pools.values()) for (const n of pool.values()) n.normalize();
    jobs.set(job, records);
    return records;
  }

  function refine(record, uv, weaveUV, height) {
    const points = record.points.slice(), normals = record.normals.slice();
    let faces = record.faces;
    const maxEdge = height * .018, maxShift = height * .004;
    for (let pass = 0; pass < record.levels; pass++) {
      const cache = new Map(), next = [];
      const stride = points.length;
      function midpoint(i, j) {
        const key = Math.min(i,j) * stride + Math.max(i,j);
        if (cache.has(key)) return cache.get(key);
        const a = points[i], b = points[j], length = a.distanceTo(b);
        if (length <= maxEdge) {cache.set(key,-1); return -1;}
        const n = normals[i], m = normals[j], p = a.clone().lerp(b,.5);
        if (record.curved && n.dot(m) > -.5) {
          // Cubic Hermite edge, tangent to both endpoint normals. All original
          // sewing landmarks stay fixed and both sides of a sewn edge agree.
          const d = b.clone().sub(a);
          const offset = m.clone().multiplyScalar(d.dot(m)).addScaledVector(n,-d.dot(n)).multiplyScalar(.125);
          p.add(offset.clampLength(0,Math.min(maxShift,length*.12)));
          // The sewn design defines the crown and floor datums. At those two
          // extrema interpolation must not extend the specified body height.
          p.y=THREE.MathUtils.clamp(p.y,record.envelope.min.y,record.envelope.max.y);
        }
        const k = points.push(p) - 1;
        normals.push(n.clone().add(m).normalize());
        for (const chart of [uv,weaveUV]) if (chart) chart.push([(chart[i][0]+chart[j][0])*.5,(chart[i][1]+chart[j][1])*.5]);
        cache.set(key,k);
        return k;
      }
      for (const [a,b,c] of faces) {
        const x=midpoint(a,b), y=midpoint(b,c), z=midpoint(c,a);
        if (x>=0 && y>=0 && z>=0) {next.push([a,x,z],[x,b,y],[z,y,c],[x,y,z]); continue;}
        if (x<0 && y<0 && z<0) {next.push([a,b,c]); continue;}
        // Rotate to make the first edge the unique split (or unique unsplit).
        let i,j,k,u,v,w;
        if ((x>=0)===(y>=0)) [i,j,k,u,v,w]=[c,a,b,z,x,y];
        else if ((x>=0)===(z>=0)) [i,j,k,u,v,w]=[b,c,a,y,z,x];
        else [i,j,k,u,v,w]=[a,b,c,x,y,z];
        if (u>=0) next.push([i,u,k],[u,j,k]);
        else {
          next.push([v,k,w]);
          if (points[i].distanceToSquared(points[v]) < points[j].distanceToSquared(points[w])) next.push([i,j,v],[i,v,w]);
          else next.push([i,j,w],[j,v,w]);
        }
      }
      if (next.length === faces.length) break;
      faces = next;
    }
    return {points,normals,faces};
  }

  function indexed(positions, faces, normals) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    g.setIndex(faces);
    if (normals) g.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
    else g.computeVertexNormals();
    g.computeBoundingBox();
    return g;
  }

  function groom(outer, piece, scale) {
    // Tapered, three-sided fibre tufts follow the ear nap. Their roots are
    // barycentric points on this very panel, so turning or separating it retains the groom.
    const position=outer.getAttribute('position'),normal=outer.getAttribute('normal');
    const chart=outer.getAttribute('uv'),ids=outer.index.array;
    const verts=[],norms=[],uv=[],triangles=[];
    const center=outer.boundingBox.getCenter(new THREE.Vector3());
    const a=new THREE.Vector3(),b=a.clone(),c=a.clone(),e1=a.clone(),e2=a.clone();
    const root=a.clone(),n=a.clone(),tmp=a.clone(),nap=a.clone(),across=a.clone(),p=a.clone();
    let seed=Array.from(piece.id).reduce((s,c)=>Math.imul(s,33)+c.charCodeAt(0),231);
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    // A calibrated distribution per area gives the same coat at every viewing distance.
    let carry=random();
    const density=.70/(scale*scale);
    for(let f=0;f<ids.length;f+=3){
      const i=ids[f],j=ids[f+1],k=ids[f+2];
      a.fromBufferAttribute(position,i);b.fromBufferAttribute(position,j);c.fromBufferAttribute(position,k);
      carry+=tmp.crossVectors(e1.subVectors(b,a),e2.subVectors(c,a)).length()*.5*density;
      const count=Math.floor(carry);carry-=count;
      for(let h=0;h<count;h++){
        const r=Math.sqrt(random()),s=random(),v=r*(1-s),w=r*s,u=1-r;
        root.copy(a).multiplyScalar(u).addScaledVector(b,v).addScaledVector(c,w);
        n.fromBufferAttribute(normal,i).multiplyScalar(u);
        n.addScaledVector(tmp.fromBufferAttribute(normal,j),v).addScaledVector(tmp.fromBufferAttribute(normal,k),w).normalize();
        const wave=Math.sin((root.y+root.x*.45)/(scale*4.8));
        nap.set((root.x-center.x)/(scale*14)+.26*wave+(random()-.5)*.36,
                -.80+(root.y-center.y)/(scale*29),-.18);
        nap.addScaledVector(n,-nap.dot(n)).normalize();
        if(nap.lengthSq()<.5)continue;
        across.crossVectors(n,nap).normalize();
        const len=scale*(1.15+1.85*random()),width=scale*(.065+.16*random());
        const index=verts.length/3;
        const texU=chart.getX(i)*u+chart.getX(j)*v+chart.getX(k)*w;
        const texV=chart.getY(i)*u+chart.getY(j)*v+chart.getY(k)*w;
        for(const [trans,lift] of [[-width,-.035],[width,-.035],[0,width*.75]]){
          p.copy(root).addScaledVector(across,trans).addScaledVector(n,lift);
          verts.push(p.x,p.y,p.z);norms.push(n.x,n.y,n.z);uv.push(texU,texV);
        }
        p.copy(root).addScaledVector(nap,len).addScaledVector(n,len*(.25+.35*random())).addScaledVector(across,len*(.12*wave+.14*(random()-.5)));
        verts.push(p.x,p.y,p.z);norms.push(n.x,n.y,n.z);uv.push(texU,texV);
        triangles.push(index,index+1,index+3,index+1,index+2,index+3,index+2,index,index+3);
      }
    }
    if(!triangles.length)return null;
    const geometry=indexed(verts,triangles,norms);
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    return geometry;
  }

  function geometry(job, piece, surface, fabric) {
    let record=prepare(job).get(piece);
    let uv=surface.uv?.slice(), weaveUV=fabric ? piece.xy.map(([x,y])=>[x/fabric.periodMm,-y/fabric.periodMm]) : null;
    const active=new Set(record.faces.flat());
    if(active.size<record.points.length){
      // Cutting armholes or clipping an applique can leave unused stencil vertices.
      const ids=Array.from(active),map=new Map(ids.map((i,k)=>[i,k]));
      record={...record,points:ids.map(i=>record.points[i]),normals:ids.map(i=>record.normals[i]),
        faces:record.faces.map(f=>f.map(i=>map.get(i)))};
      if(uv)uv=ids.map(i=>uv[i]);
      if(weaveUV)weaveUV=ids.map(i=>weaveUV[i]);
    }
    const {points,normals,faces}=refine(record,uv,weaveUV,job.params.height);
    const vertices=points.flatMap(p=>p.toArray()), shading=normals.flatMap(n=>n.toArray());
    const indices=faces.flat(), outer=indexed(vertices,indices,shading);
    if (uv) outer.setAttribute('uv',new THREE.Float32BufferAttribute(uv.flat(),2));
    if (weaveUV) {
      const pileChart=new THREE.Float32BufferAttribute(weaveUV.flat(),2);
      const artChart=outer.getAttribute('uv');
      outer.setAttribute('uv1',pileChart);
      outer.setAttribute('uv',pileChart);
      outer.computeTangents();
      outer.setAttribute('uv',artChart||pileChart);
    }
    const depth=Math.min(.85,Math.max(.22,job.params.height*.0025));
    const under=vertices.map((v,i)=>v-depth*shading[i]);
    const inside=indexed(under,faces.flatMap(([i,j,k])=>[i,k,j]),shading.map(v=>-v));
    const boundaries=new Map(), stride=points.length;
    for(const [i,j,k] of faces) for(const [a,b] of [[i,j],[j,k],[k,i]]) {
      const key=Math.min(a,b)*stride+Math.max(a,b);
      if(boundaries.has(key))boundaries.delete(key);else boundaries.set(key,[a,b]);
    }
    const edgePositions=[],edgeIndices=[];
    for(const [i,j] of boundaries.values()){
      const k=edgePositions.length/3;
      edgePositions.push(...points[i].toArray(),...under.slice(i*3,i*3+3),...under.slice(j*3,j*3+3),...points[j].toArray());
      edgeIndices.push(k,k+1,k+2,k,k+2,k+3);
    }
    const result={outer,inside,rim:indexed(edgePositions,edgeIndices)};
    if(fabric?.longPile){
      const coat=groom(outer,piece,job.params.height/254);
      if(coat)result.pile=coat;
    }
    return result;
  }

  return {geometry};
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


;
/* Infer closed sewable chambers from visible necks and separated tips in a new silhouette.
   Each cut partitions the same projected outline. Hidden interfaces remain a sample-room decision. */
globalThis.PatternPartition=(()=>{
  const scale=1000000;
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
      clipper.StrictlySimple=true;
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
// A supplied design can reopen its authored sewing parts by its original image fingerprint.
globalThis.KnownPlushDesigns=(()=>{
  const ids=new Map();
  for(const [id,checksums] of Object.entries(globalThis.SocoInputHashes||{}))
    for(const hash of checksums)ids.set(hash,id);
  async function read(file,hash){
    const id=ids.get(hash);if(!id)return null;
    if(globalThis.SocoPatternMaterials){
      const image=await new Promise((resolve,reject)=>{
        const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);
        const type=hash===SocoInputHashes[id][0]?'image/png':'image/webp';
        reader.readAsDataURL(new Blob([file],{type}));
      });
      const made=await SocoPatterns.create(id,{image,hash});
      return {model:PatternImport.validateModel(made),params:{height:254,sa:6,depth:1},matched:true};
    }
    try{
      const response=await fetch(globalThis.SocoPatternUrls?.[id]||'../soco/patterns/soco-'+id+'.plush.json');
      if(!response.ok)return null;
      const data=await response.json();
      if(data.model?.id!=='SOCO-'+id)return null;
      return {model:PatternImport.validateModel(data.model),params:data.params,matched:true};
    }catch{return null}
  }
  return {read};
})();

;
/* Raster input is processed in the browser. Coordinates and project settings travel with the export. */
globalThis.PatternImport=(()=>{
  const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  async function picture(blob){const url=URL.createObjectURL(blob);try{const img=new Image();img.src=url;await img.decode();return img}finally{URL.revokeObjectURL(url)}}
  function crop(im,x,y,w,h,max=900){const s=Math.min(1,max/Math.max(w,h)),c=canvas(Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s)));
    const ctx=c.getContext('2d');ctx.drawImage(im,x,y,w,h,0,0,c.width,c.height);return c}
  function jpeg(im){const c=canvas(im.width,im.height),ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0);return c.toDataURL('image/jpeg',.9)}
  // A position on the interior lets the artwork carry an uncuttable slit as surface detail.
  function interiorPoint(path){
    const ys=path.map(p=>p.Y),y=(Math.min(...ys)+Math.max(...ys))/2;
    const xs=[];
    path.forEach((a,i)=>{
      const b=path[(i+1)%path.length];
      if((a.Y>y)!==(b.Y>y))xs.push(a.X+(y-a.Y)*(b.X-a.X)/(b.Y-a.Y));
    });
    xs.sort((a,b)=>a-b);
    let best=0;
    for(let i=2;i+1<xs.length;i+=2)if(xs[i+1]-xs[i]>xs[best+1]-xs[best])best=i;
    return {X:(xs[best]+xs[best+1])/2,Y:y};
  }
  function cuttableOpening(path,allowance,clearance){
    if(allowance<=0)return true;
    const lib=ClipperLib,outer=lib.Clipper.Orientation(path)?path:path.slice().reverse();
    const offset=new lib.ClipperOffset(),remaining=new lib.Paths();
    offset.AddPath(outer,lib.JoinType.jtRound,lib.EndType.etClosedPolygon);
    offset.Execute(remaining,-allowance);
    if(remaining.length!==1)return false;
    offset.Execute(remaining,-(allowance+clearance));
    return remaining.length===1;
  }
  function extract(im,threshold=35,heightMm=250,seamMm=6){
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
    const loops=[],subpixel=256,minimumArea=width*height*.002*subpixel*subpixel;
    while(edges.size){
      const start=edges.keys().next().value,ring=[];let v=start;
      do {ring.push({X:(v%stride)*subpixel,Y:Math.floor(v/stride)*subpixel});let choices=edges.get(v);if(!choices?.length)throw Error('轮廓含开放边。');const t=choices.pop();if(!choices.length)edges.delete(v);v=t}while(v!==start);
      if(ring.length>5){
        const paths=ClipperLib.Clipper.SimplifyPolygon(ring,ClipperLib.PolyFillType.pftNonZero);
        for(const path of paths){
          // Simplifying pixel stairs can join opposite edges at a diagonal. Split those
          // contacts again after cleaning and keep intersections at subpixel precision.
          const clean=ClipperLib.Clipper.CleanPolygon(path,subpixel);
          for(const simple of ClipperLib.Clipper.SimplifyPolygon(clean,ClipperLib.PolyFillType.pftEvenOdd)){
            if(Math.abs(ClipperLib.Clipper.Area(simple))>minimumArea)loops.push(simple);
          }
        }
      }
    }
    loops.sort((a,b)=>Math.abs(ClipperLib.Clipper.Area(b))-Math.abs(ClipperLib.Clipper.Area(a)));
    if(!loops.length)throw Error('轮廓太小或存在断口。');
    const normalPoint=v=>[(v.X/subpixel-left)/width,(v.Y/subpixel-top)/height];
    const normal=p=>p.map(normalPoint),holes=[],surfaceMarks=[];
    // Leave 1 mm of clear radius inside the cut line so a few antialiased pixels
    // cannot switch a barely visible opening between a cut hole and facial detail.
    const pixelsPerMm=height*subpixel/heightMm;
    for(const r of loops.slice(1)){
      const at=interiorPoint(r);
      if(ClipperLib.Clipper.PointInPolygon(at,loops[0])!==1)continue;
      if(r.every(p=>ClipperLib.Clipper.PointInPolygon(p,loops[0])===1)&&cuttableOpening(r,seamMm*pixelsPerMm,pixelsPerMm))holes.push(normal(r));
      else surfaceMarks.push(normalPoint(at));
    }
    const view=crop(im,left/w*im.width,top/h*im.height,width/w*im.width,height/h*im.height);
    const ch=[0,1,2].map(j=>{const a=main.filter((_,i)=>i%7===0).map(k=>rgba[k*4+j]).sort((a,b)=>a-b);return a[Math.floor(a.length/2)]});
    return {loop:normal(loops[0]),holes,surfaceMarks,aspect:view.width/view.height,image:jpeg(view),color:'#'+ch.map(x=>x.toString(16).padStart(2,'0')).join(''),components:parts.length};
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
    if([...Object.values(model.images||{}),...Object.values(model.textures||{})].some(s=>typeof s!=='string'||s.length>11000000||!/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=\s]+$/i.test(s)))throw Error('项目图像必须是内嵌 PNG、JPEG 或 WebP。');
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
    const known=await globalThis.KnownPlushDesigns?.read(file,hash);
    if(known)return known;
    const im=await picture(file);if(im.width*im.height>42e6)throw Error('图像过大。请压缩到 4200 万像素以内再导入。');
    const triple=opts.mode==='three',third=im.width/3,top=opts.trim?.[0]??0,bottom=opts.trim?.[1]??1;
    const slice=i=>triple?crop(im,i*third,top*im.height,third,(bottom-top)*im.height):im;
    const trace=i=>extract(slice(i),opts.threshold??35,opts.height??250,opts.sa??6);
    const front=trace(0);let side=null,back=null;
    if(triple){side=trace(1);back=trace(2)}
    const name=file.name.replace(/\.[^.]+$/,'').slice(0,80),parts=PatternPartition.propose(front,side,opts.structure);
    return {model:{id:'design-'+(hash.slice(0,8)||'custom'),label:name,aspect:front.aspect,sourceName:file.name,hashes:[hash],
      provenance:triple?'三视图外轮廓拟合。围条深度按侧面对应高度的宽度推算。':'单视图外轮廓拟合。主体初始厚度上限取高度的四分之一。',
      details:(parts.length>1?'根据正面收窄处和分叉，拟定 '+parts.length+' 个闭合部件。可在部件编辑中调整分件和遮挡关系。':'正反片与围条形成主体。需独立车缝的遮挡部件可沿设计稿补画。')+
        (front.surfaceMarks.length?'图中细隙以 E 号标在正面纸样上，供布面绣线定位。':''),
      images:{front:front.image,...(side?{side:side.image,back:back.image}:{})},parts,
      marks:front.surfaceMarks.map((p,i)=>['布面绣线定位 '+(i+1),...p])}};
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
// Disassembly is stored in millimetres in the original character coordinate system.
// Neither a camera turn nor a canvas resize changes a panel's pose.
globalThis.PatternExplodedLayout=(()=>{
  const vector=()=>new THREE.Vector3();
  const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
  const center=box=>box.getCenter(vector());

  function separate(items,gap){
    // Establish clearance once, at the open end of the travel. Move the smaller
    // item more when two neighbouring seam allowances occupy the same space.
    for(let pass=0;pass<48;pass++){
      let worst=0;
      for(let i=0;i<items.length;i++){
        const a=items[i];
        for(let j=0;j<i;j++){
          const b=items[j], deltas=[0,0,0], signs=[0,0,0];
          let axis=0;
          for(let k=0;k<3;k++){
            const diff=a.center.getComponent(k)+a.offset.getComponent(k)-b.center.getComponent(k)-b.offset.getComponent(k);
            signs[k]=Math.sign(diff)||1;
            deltas[k]=(a.size.getComponent(k)+b.size.getComponent(k))*.5+gap-Math.abs(diff);
            if(deltas[k]<deltas[axis])axis=k;
          }
          if(deltas[axis]<=.003)continue;
          const penetration=deltas[axis], delta=signs[axis]*(penetration+.005);
          const share=b.mass/(a.mass+b.mass);
          a.offset.setComponent(axis,a.offset.getComponent(axis)+delta*share);
          b.offset.setComponent(axis,b.offset.getComponent(axis)-delta*(1-share));
          worst=Math.max(worst,penetration);
        }
      }
      if(worst<.01)break;
    }
  }
  function record(box,offset) {
    const size=box.getSize(vector());
    return {center:center(box),size,offset,mass:Math.max(1,size.lengthSq())};
  }
  function prepare(job,meshes){
    const H=job.params.height, groups=job.groups.map(()=>new THREE.Box3());
    for(const m of meshes)groups[m.userData.piece.group].union(m.userData.bounds);
    const mid=center(groups.reduce((all,b)=>all.union(b),new THREE.Box3()));
    const centers=groups.map(center), shifts=groups.map(()=>null), resolving=new Set();
    function groupShift(i){
      if(shifts[i])return shifts[i];
      const fromMiddle=centers[i].clone().sub(mid), parent=job.groups[i].parent;
      const shift=fromMiddle.clone().multiplyScalar(.48);
      if(parent!=null&&parent!==i&&groups[parent]&&!resolving.has(i)){
        resolving.add(i);
        const axis=centers[i].clone().sub(centers[parent]).normalize();
        const span=groups[i].getSize(vector()).length();
        shift.addScaledVector(axis,H*.14+span*.24).addScaledVector(groupShift(parent),.55);
        resolving.delete(i);
      }
      shifts[i]=shift;return shift;
    }
    const whole=groups.map((b,i)=>record(b,groupShift(i)));
    separate(whole,H*.035);
    const local=meshes.map(m=>{
      const p=m.userData.piece, g=p.group, box=m.userData.bounds;
      const radial=center(box).sub(centers[g]);
      const normal=vector(), normals=m.geometry.attributes.normal;
      for(let i=0;i<normals.count;i++){normal.x+=normals.getX(i);normal.y+=normals.getY(i);normal.z+=normals.getZ(i)}
      if(normal.dot(radial)<0)normal.negate();
      if(radial.lengthSq()<.00001)radial.set(0,0,p.tex==='back'?-1:1);
      const axis=radial.normalize().multiplyScalar(.55).addScaledVector(normal.normalize(),.68).normalize();
      const diameter=groups[g].getSize(vector()).length();
      return record(box,axis.multiplyScalar(groups.length===1||job.groups[g].indices.length>1?diameter*.50:0));
    });
    for(let g=0;g<groups.length;g++)separate(local.filter((v,i)=>meshes[i].userData.piece.group===g),H*.022);
    const open=meshes.map((m,i)=>record(m.userData.bounds,local[i].offset.clone().add(whole[m.userData.piece.group].offset)));
    separate(open,H*.027);
    return meshes.map((m,i)=>{
      const group=whole[m.userData.piece.group].offset.clone();
      return {group, panel:open[i].offset.clone().sub(group), local:local[i].offset};
    });
  }
  function position(target,route,progress,singleGroup){
    if(!progress)return target.set(0,0,0);
    if(singleGroup)return target.copy(route.local).multiplyScalar(smooth(progress));
    const body=smooth(progress/.78), panel=smooth((progress-.28)/.72);
    return target.copy(route.group).multiplyScalar(body).addScaledVector(route.panel,panel);
  }
  return {prepare,position};
})();

;
globalThis.PatternViewer=class {
  constructor(host,onPick){
    this.host=host;this.onPick=onPick;this.zoom=1;this.yaw=.47;this.pitch=.15;this.view='orbit';
    this.showPaths=true;this.nodes=[];this.textures=[];this.lines=[];
    this.scene=new THREE.Scene();this.content=new THREE.Group();this.scene.add(this.content);
    this.perspective=new THREE.PerspectiveCamera(24,1,.1,6000);
    this.ortho=new THREE.OrthographicCamera(-1,1,1,-1,.1,6000);this.camera=this.perspective;
    this.scene.add(new THREE.HemisphereLight(0xfffcf8,0xe4ddd1,2.10));
    const fill=new THREE.DirectionalLight(0xf0f5ff,.74);fill.position.set(1.5,.7,2.8);this.scene.add(fill);
    this.key=new THREE.DirectionalLight(0xfff5e9,1.18);this.key.castShadow=true;
    this.key.shadow.mapSize.set(1024,1024);this.key.shadow.bias=-.00015;this.key.shadow.normalBias=.12;
    this.scene.add(this.key,this.key.target);
    const rim=new THREE.DirectionalLight(0xfff6ea,.62);rim.position.set(2,2,-3);this.scene.add(rim);
    this.floor=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShadowMaterial({opacity:.105,depthWrite:false}));
    this.floor.rotation.x=-Math.PI/2;this.floor.receiveShadow=true;this.scene.add(this.floor);
    this.contact=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false}));
    this.contact.rotation.x=-Math.PI/2;this.scene.add(this.contact);
    this.grid=new THREE.GridHelper(1,24,0x85978e,0xb6c2b8);
    this.grid.material.transparent=true;this.grid.material.opacity=.16;this.grid.material.depthWrite=false;this.scene.add(this.grid);
    this.traces=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineDashedMaterial({color:0x7e877b,transparent:true,opacity:.7,depthWrite:false}));
    this.traces.frustumCulled=false;this.traces.visible=false;this.scene.add(this.traces);
    this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.shadowMap.enabled=true;
    this.renderer.shadowMap.autoUpdate=false;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.renderer.setClearColor(0x000000,0);this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
    const canvas=this.renderer.domElement;host.appendChild(canvas);
    this.labels=document.createElement('div');this.labels.className='piece-labels';host.appendChild(this.labels);
    this.leaders=document.createElementNS('http://www.w3.org/2000/svg','svg');this.leaders.setAttribute('aria-hidden','true');
    canvas.tabIndex=0;canvas.setAttribute('aria-label','三维公仔。拖动或使用方向键绕公仔旋转，加减键缩放，Home 复位。');
    let drag=null;
    canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,0];canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener('pointermove',e=>{
      if(!drag)return;
      const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=[e.clientX,e.clientY,drag[2]+Math.abs(dx)+Math.abs(dy)];
      if(drag[2]>=3)this.orbit(-dx*.010,dy*.008);
    });
    canvas.addEventListener('pointerup',e=>{
      const tap=drag&&drag[2]<5;drag=null;if(!tap||!this.visibleMeshes)return;
      const b=canvas.getBoundingClientRect(),ray=new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),this.camera);
      const hit=ray.intersectObjects(this.visibleMeshes,true).find(v=>v.object.isMesh&&v.object.userData.id);
      if(hit)this.onPick(hit.object.userData.id);
    });
    canvas.addEventListener('pointercancel',()=>{drag=null});
    canvas.addEventListener('wheel',e=>{e.preventDefault();this.scale(Math.exp(-e.deltaY*.0012))},{passive:false});
    canvas.addEventListener('keydown',e=>{
      const dir={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.13],ArrowDown:[0,-.13]}[e.key];
      if(dir){e.preventDefault();this.orbit(...dir)}
      if(e.key==='+'||e.key==='=')this.scale(1.12);if(e.key==='-')this.scale(.89);
      if(e.key==='Home'){e.preventDefault();this.reset()}
    });
    this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(host);
  }
  orbit(dx,dy){this.view='orbit';this.yaw+=dx;this.pitch=Math.max(-1.40,Math.min(1.40,this.pitch+dy));this.syncView();this.draw()}
  scale(f){this.zoom=Math.max(.5,Math.min(3.5,this.zoom*f));this.draw()}
  syncView(){const input=document.getElementById('cameraView');if(input)input.value=this.view;this.onView?.(this.view)}
  setView(key){
    const heroYaw=({ZIPP:-.39,BOLT:-.39,LUNA:.26,MOKI:-.31})[this.job?.model.id]??.29;
    const seated=/^SOCO-/.test(this.job?.model.id||'');
    const angles={orbit:seated?[.075,.045]:[heroYaw,.095],front:[0,0],right:[-Math.PI/2,0],back:[Math.PI,0],left:[Math.PI/2,0]};
    this.view=Object.hasOwn(angles,key)?key:'orbit';[this.yaw,this.pitch]=angles[this.view];this.zoom=1;
    this.syncView();this.draw();
  }
  reset(){this.setView('orbit')}
  set(job,sections=[]){
    this.job=job;this.sections=sections;this.H=job.params.height;
    this.content.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});this.content.clear();
    this.textures.forEach(t=>t.dispose());this.labels.replaceChildren(this.leaders);
    this.nodes=[];this.lines=[];this.textures=[];this.selected=null;this.peel=false;this.isolate=false;
    this.focusGroups=null;this.exploding=false;this.spread=0;
    const maps=new Map(),load=(surface,detail=false)=>{
      const {key,uri,repeat}=surface;
      if(!uri)return null;
      if(!maps.has(key)){
        const t=new THREE.TextureLoader().load(uri,()=>this.draw());
        t.flipY=false;t.channel=detail?1:0;t.colorSpace=detail?THREE.NoColorSpace:THREE.SRGBColorSpace;
        if(repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;
        t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());maps.set(key,t);this.textures.push(t);
      }
      return maps.get(key);
    };
    for(const p of job.pieces){
      const surface=PanelMaterials.surface(job,p),fabric=PanelMaterials.fabric(job,p);
      const shell=PatternShell.geometry(job,p,surface,fabric),map=load(surface),base=surface.color;
      const material=new THREE.MeshPhysicalMaterial({color:base,map,roughness:fabric?.roughness??1,metalness:0});
      if(fabric){
        material.normalMap=load(fabric,true);material.normalScale.setScalar(fabric.strength);
        material.sheen=1;material.sheenColor.fromArray(fabric.sheen);material.sheenRoughness=fabric.sheenRoughness;
      }
      const mesh=new THREE.Mesh(shell.outer,material);
      mesh.userData={id:p.id,piece:p,map,base};mesh.castShadow=true;mesh.receiveShadow=true;
      mesh.userData.bounds=Object.values(shell).reduce((box,g)=>box.union(g.boundingBox),new THREE.Box3());
      mesh.userData.center=mesh.userData.bounds.getCenter(new THREE.Vector3());
      if(shell.pile){
        const furMaterial=material.clone();furMaterial.normalMap=null;
        const fur=new THREE.Mesh(shell.pile,furMaterial);
        fur.userData.id=p.id;fur.receiveShadow=true;mesh.add(fur);mesh.userData.coat=fur;
      }
      for(const [geometry,edge] of [[shell.inside,false],[shell.rim,true]]){
        if(!geometry.index.count){geometry.dispose();continue}
        const color=new THREE.Color(p.color).lerp(new THREE.Color(edge?0xc5b9a0:0xc8bfae),edge?.26:.49);
        const backing=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:1,side:THREE.FrontSide}));
        backing.userData.id=p.id;backing.castShadow=true;backing.receiveShadow=true;mesh.add(backing);
      }
      const tag=document.createElement('button');tag.type='button';tag.className='piece-tag';tag.dataset.piece=p.id;
      tag.onclick=()=>this.onPick(p.id);this.labels.append(tag);mesh.userData.tag=tag;
      const pos=[];for(const ring of p.rings)for(const [i,k] of ring.entries())pos.push(...p.xyz[k],...p.xyz[ring[(i+1)%ring.length]]);
      const lineGeom=new THREE.BufferGeometry();lineGeom.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      const line=new THREE.LineSegments(lineGeom,new THREE.LineBasicMaterial({color:0x354b44,transparent:true,opacity:.53}));
      mesh.add(line);this.lines.push(line);
      const guides=new THREE.Group();mesh.userData.guides=guides;mesh.add(guides);
      const path=(pts,color)=>{
        if(!pts||pts.length<2)return;
        const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));
        guides.add(new THREE.Line(g,new THREE.LineBasicMaterial({color,depthWrite:false})));
      };
      for(const guide of p.guides||[])path(guide.xyz,'#196f9b');path(p.open?.xyz,'#ce520f');
      this.content.add(mesh);this.nodes.push(mesh);
    }
    this.byId=new Map(this.nodes.map(m=>[m.userData.id,m]));
    this.routes=PatternExplodedLayout.prepare(job,this.nodes);
    this.makeContactShadow();
    this.refresh();
  }
  makeContactShadow(){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
    const ctx=canvas.getContext('2d'),bounds=new THREE.Box3();
    for(const m of this.nodes)bounds.union(m.userData.bounds);
    const mid=bounds.getCenter(new THREE.Vector3()),span=bounds.getSize(new THREE.Vector3());
    const w=span.x+this.H*.38,d=span.z+this.H*.38,ground=bounds.min.y;
    const ellipse=(x,z,rx,rz,opacity)=>{
      ctx.save();ctx.translate((.5+(x-mid.x)/w)*256,(.5+(z-mid.z)/d)*256);
      ctx.scale(256*rx/w,256*rz/d);
      const g=ctx.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'rgba(0,0,0,'+opacity+')');g.addColorStop(.30,'rgba(0,0,0,'+(.86*opacity)+')');
      g.addColorStop(.68,'rgba(0,0,0,'+(.29*opacity)+')');g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
    };
    ellipse(mid.x,mid.z,span.x*.6,span.z*.57,.14);
    for(const [i] of this.job.groups.entries()){
      const pts=this.job.pieces.filter(p=>p.group===i).flatMap(p=>p.xyz);
      const low=pts.reduce((y,q)=>Math.min(y,q[1]),Infinity),lift=low-ground;
      if(lift>this.H*.15)continue;
      const bottom=new THREE.Box3();
      for(const p of pts)if(p[1]<low+.085*this.H)bottom.expandByPoint(new THREE.Vector3(...p));
      const pos=bottom.getCenter(new THREE.Vector3()),size=bottom.getSize(new THREE.Vector3());
      const softness=.027*this.H+.38*lift;
      ellipse(pos.x,pos.z,size.x*.6+softness,size.z*.6+softness,.36*Math.exp(-lift/(.048*this.H)));
    }
    this.contact.material.map?.dispose();
    this.contact.material.map=new THREE.CanvasTexture(canvas);this.contact.material.needsUpdate=true;
    this.contact.position.set(mid.x,ground-.0015*this.H,mid.z);
    this.contact.scale.set(w,d,1);
  }
  refresh(){
    if(!this.job)return;
    for(const [i,mesh] of this.nodes.entries()){
      const {piece:p,tag,map,base}=mesh.userData,active=this.selected===p.id;
      mesh.visible=(!this.focusGroups||this.focusGroups.includes(p.group))&&(!this.isolate||!this.selected||active);
      const texture=this.fabricOnly?null:map;
      if(mesh.material.map!==texture){mesh.material.map=texture;mesh.material.needsUpdate=true}
      mesh.material.color.set(this.fabricOnly?p.color:base);mesh.material.emissive.set(active?'#745024':0);mesh.material.emissiveIntensity=.19;
      if(mesh.userData.coat){
        const fur=mesh.userData.coat.material;
        if(fur.map!==texture){fur.map=texture;fur.needsUpdate=true}
        fur.color.copy(mesh.material.color);fur.emissive.copy(mesh.material.emissive);fur.emissiveIntensity=.19;
      }
      this.lines[i].visible=!!this.showSeams||active;mesh.userData.guides.visible=!!this.showSeams;
      tag.hidden=true;tag.setAttribute('aria-pressed',String(active));
    }
    this.visibleMeshes=this.nodes.filter(n=>n.visible);this.setProgress(this.spread);
  }
  setProgress(value){
    this.spread=Math.min(1,Math.max(0,value));this.bounds=new THREE.Box3();
    const scoped=this.focusGroups?.length===1;
    for(const [i,m] of this.nodes.entries()){
      PatternExplodedLayout.position(m.position,this.routes[i],this.exploding?this.spread:0,scoped);
      if(!this.exploding&&this.peel&&this.selected===m.userData.id)m.position.copy(this.routes[i].local).multiplyScalar(.8);
      if(m.visible)this.bounds.union(m.userData.bounds.clone().translate(m.position));
    }
    if(this.bounds.isEmpty())return;
    this.updatePaths();this.updateGround();this.draw();
  }
  updatePaths(){
    this.traces.visible=this.exploding&&this.showPaths&&this.spread>.02&&!this.isolate;
    if(!this.traces.visible)return;
    const points=[],v=new THREE.Vector3();
    if(this.focusGroups){
      for(const m of this.visibleMeshes){
        const a=m.userData.center;points.push(...a.toArray(),...v.copy(a).add(m.position).toArray());
      }
    }else{
      for(const join of this.job.assembly){
        const pair=join.correspondences?.[0],ends=pair?[pair.child,pair.parent]:join.ends;
        if(!ends?.every(e=>this.byId.has(e.piece)))continue;
        for(const a of ends)points.push(...v.fromArray(a.xyz).add(this.byId.get(a.piece).position).toArray());
      }
    }
    this.traces.geometry.dispose();this.traces.geometry=new THREE.BufferGeometry();
    this.traces.geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));this.traces.computeLineDistances();
    this.traces.material.dashSize=this.H*.016;this.traces.material.gapSize=this.H*.010;
  }
  updateGround(){
    const size=this.bounds.getSize(new THREE.Vector3()),center=this.bounds.getCenter(new THREE.Vector3());
    const radius=Math.max(8,size.length()*.66),h=this.bounds.min.y-this.H*.006;
    this.floor.position.set(center.x,h,center.z);this.grid.position.set(center.x,h-.14,center.z);
    this.floor.scale.setScalar(radius*4);this.grid.scale.setScalar(radius*3.15);
    this.key.target.position.copy(center);this.key.target.updateMatrixWorld();
    this.key.position.copy(center).addScaledVector(new THREE.Vector3(-1.15,1.85,1.65),radius*2);
    Object.assign(this.key.shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:.1,far:radius*9});
    this.key.shadow.camera.updateProjectionMatrix();this.renderer.shadowMap.needsUpdate=true;
  }
  draw(){
    if(!this.visibleMeshes?.length||!this.bounds||this.bounds.isEmpty())return;
    const w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;
    if(this.width!==w||this.height!==h){this.renderer.setSize(w,h,false);this.width=w;this.height=h}
    const ratio=w/h,center=this.bounds.getCenter(new THREE.Vector3());
    const sy=Math.sin(this.yaw),cy=Math.cos(this.yaw),sp=Math.sin(this.pitch),cp=Math.cos(this.pitch);
    const right=new THREE.Vector3(cy,0,-sy),up=new THREE.Vector3(-sy*sp,cp,-cy*sp),direction=new THREE.Vector3(sy*cp,sp,cy*cp);
    const tan=Math.tan(THREE.MathUtils.degToRad(this.perspective.fov)/2),v=new THREE.Vector3();
    let half=1,distance=1,depth=1;
    for(const mesh of this.visibleMeshes){
      const {min,max}=mesh.userData.bounds,points=mesh.userData.piece.xyz;
      const assembled=!this.exploding;
      for(let i=0;i<(assembled?points.length:8);i++){
        if(assembled)v.fromArray(points[i]);else v.set(i&1?max.x:min.x,i&2?max.y:min.y,i&4?max.z:min.z);
        v.add(mesh.position).sub(center);
        const projected=Math.max(Math.abs(v.dot(up)),Math.abs(v.dot(right))/ratio),z=v.dot(direction);
        half=Math.max(half,projected);depth=Math.max(depth,Math.abs(z));distance=Math.max(distance,z+projected/tan*(assembled?1.10:1.13));
      }
    }
    const c=this.view==='orbit'?this.perspective:this.ortho;
    this.camera=c;
    if(c.isPerspectiveCamera){c.aspect=ratio;distance=Math.max(depth+2,distance/this.zoom)}
    else {half=half*1.13/this.zoom;c.left=-half*ratio;c.right=-c.left;c.top=half;c.bottom=-half;distance=this.H+depth*3}
    c.near=Math.max(.025,(distance-depth)*.015);c.far=distance+Math.max(this.H,depth)*9;
    c.position.copy(center).addScaledVector(direction,distance);c.lookAt(center);c.updateProjectionMatrix();c.updateMatrixWorld();
    const aboveGround=this.view==='orbit'&&this.pitch>.055;
    this.floor.visible=this.grid.visible=aboveGround&&this.exploding;
    this.contact.visible=this.view==='orbit'&&this.pitch>=0&&!this.exploding&&!this.isolate;
    this.renderer.render(this.scene,c);this.positionLabels(w,h);
  }
  positionLabels(w,h){
    this.labels.hidden=!this.exploding||this.spread<.12||this.isolate;
    if(this.labels.hidden)return;
    const focus=this.focusGroups, records=new Map(),point=new THREE.Vector3();
    this.leaders.replaceChildren();
    this.leaders.setAttribute('viewBox',`0 0 ${w} ${h}`);
    for(const m of this.visibleMeshes){
      const {tag,piece:p,id}=m.userData;
      const section=this.sections.find(s=>s.groups.includes(p.group));
      const category=focus?id:section?.id??p.group;
      tag.hidden=true;
      if(records.has(category)&&id!==this.selected)continue;
      const name=focus?(id+' '+p.name.split('·').pop().trim()):(section?.name||this.job.groups[p.group].name);
      point.copy(m.userData.center).add(m.position).project(this.camera);
      records.set(category,{tag,name,id,x:(point.x+1)*w/2,y:(1-point.y)*h/2});
    }
    const items=[...records.values()].sort((a,b)=>a.y-b.y);
    if(!items.length)return;
    const columns=[[],[]], left=Math.min(...items.map(a=>a.x)),right=Math.max(...items.map(a=>a.x));
    for(const item of items){
      const center=Math.abs(item.x-w/2)<w*.075;
      const side=center?Number(columns[0].length>columns[1].length):Number(item.x>w/2);
      columns[side].push(item);
    }
    const svgNode=(name,attrs)=>{
      const node=document.createElementNS(this.leaders.namespaceURI,name);
      for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
      this.leaders.append(node);
    };
    for(const [side,col] of columns.entries()){
      const step=Math.min(24,(h-82)/Math.max(1,col.length)), bottom=h-36;
      let previous=30-step;
      for(const a of col){a.top=Math.max(previous+step,Math.min(bottom,a.y));previous=a.top}
      let ceiling=bottom;
      for(let i=col.length-1;i>=0;i--){col[i].top=Math.min(ceiling,col[i].top);ceiling=col[i].top-step}
      for(const a of col){
        const {tag,x,y,name,top}=a;tag.textContent=name;tag.title=name;tag.setAttribute('aria-label',name);
        const wide=Math.min(w*.35,Math.max(44,Array.from(name).reduce((s,c)=>s+(c.charCodeAt(0)>255?12:7.4),15)));
        const edge=side?Math.min(w-wide-5,Math.max(w*.69,right+15)):Math.max(wide+5,Math.min(w*.31,left-15));
        const cx=edge+(side?1:-1)*wide/2, join=edge+(side?-8:8);
        tag.style.left=cx+'px';tag.style.top=(top-9)+'px';tag.style.width=wide+'px';tag.style.maxWidth=wide+'px';tag.hidden=false;
        svgNode('polyline',{points:`${x},${y} ${join},${top} ${edge},${top}`,fill:'none',stroke:'#778879','stroke-width':.8});
        svgNode('circle',{cx:x,cy:y,r:1.7,fill:'#405c45'});
      }
    }
  }
};

;
(() => {
  'use strict';
  const $=id=>document.getElementById(id),html=PatternFiles.xml;
  const socoStudio=document.body.dataset.series==='soco';
  const seated={'01':'下一句你唱','02':'这边有位','05':'给你尝一口','08':'再来一局'};
  let model,job,mode='assembly',viewer,selected='',generation=0,editPoints=[],batchIds=Object.keys(PatternModels),flatFocus=false;
  let sections=[],section=null,motion=0;
  let comparing=false,lastReference='front';
  const library=new Map();
  const number=id=>$(id).value===''?null:Number($(id).value);
  const params=()=>({height:number('height'),sa:number('sa'),depth:number('depth'),density:number('density'),warp:number('warp'),weft:number('weft')});
  const opt=(v,s)=>{const o=document.createElement('option');o.value=v;o.textContent=s;return o};
  const say=(s,bad=false)=>{$('status').textContent=s;$('status').classList.toggle('error',bad)};
  function showReference(){
    const show=comparing&&mode!=='flat'&&!!model?.images?.front;
    $('stage').classList.toggle('is-comparing',show);$('referencePlate').hidden=!show;
    $('refBtn').setAttribute('aria-pressed',String(show));if(!show)return;
    const angle=viewer?.view, side=model.id==='MOKI'?'left':'right';
    if(angle==='front'||(angle==='back'&&model.images.back))lastReference=angle;
    if((angle==='left'||angle==='right')&&model.images.side)lastReference='side';
    if(!model.images[lastReference])lastReference='front';
    const opposite=(angle==='left'||angle==='right')&&angle!==side;
    const label=model.images.side?({front:'正面原图',back:'背面原图',side:(side==='right'?'角色右侧原图':'角色左侧原图')+(opposite?' · 三维为另一侧':'')})[lastReference]:model.id.startsWith('SOCO-')?'坐姿原图':'正面原图';
    const source=globalThis.PatternLookAssets?.[model.id]?.views[lastReference]?.src||model.images[lastReference];
    const img=$('referenceArt');if(img.getAttribute('src')!==source)img.src=source;
    img.alt=model.label+' · '+label;$('referenceCaption').textContent=label;
  }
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
    $('drillDescription').textContent=section?.join||(mode==='explode'?'先分离部件，再沿缝口打开裁片。拖动绕模型旋转，点击部位可查看内部。':'选择部件可筛出对应裁片。');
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
    $('studio').inert=false;
    $('family').textContent=PatternAssets[m.id]?'MAF  /  SPACE PATROL':/^SOCO-(01|02|05|08)$/.test(m.id)?'SOCO  /  10 英寸坐姿毛绒':'自定义设计  /  PATTERN STUDIO';$('title').textContent=m.label;
    $('views').replaceChildren();for(const k of ['front','side','back'])if(m.images?.[k]){const img=new Image();img.src=m.images[k];img.alt=({front:'正面',side:'侧面',back:'背面'})[k];$('views').append(img)}
    $('construction').textContent=m.details||'';$('notes').textContent=m.provenance+'  当前高度与缝份用于首样。';
    const back=$('catalogReturn');
    if(back&&PatternAssets[m.id]){back.hidden=false;back.textContent='看成品效果';back.dataset.lookModel=m.id;back.href='?model='+m.id.toLowerCase()+'#finished'}
    else if(back&&/^SOCO-(01|02|05|08)$/.test(m.id)){back.hidden=false;delete back.dataset.lookModel;back.textContent='返回 SOCO 项目';back.href='../soco/#pose-'+m.id.slice(-2)}
    else if(back)back.hidden=true;
    lastReference='front';refreshVariants();refreshJob();setMode('assembly');enableExport(true);viewer?.reset();say('首样纸样已载入。');
  }
  function refreshVariants(){
    const list=socoStudio?Object.entries(seated).map(([code,name])=>({id:'SOCO-'+code,label:'SOCO '+code+' · '+name,img:'../soco/media/soco-'+code+'-thumb.webp',code})):
      Object.keys(PatternModels).map(id=>({id,label:PatternModels[id].label,img:PatternAssets[id].images.front}));
    for(const [id,{model:m}] of library)if(!list.some(entry=>entry.id===id)&&!PatternAssets[id])list.push({id,label:m.label,img:m.images?.front});
    $('batchDownload').hidden=batchIds.length<2;$('batchDownload').textContent='导出 '+batchIds.length+' 款';
    $('variants').replaceChildren();$('seriesCount').textContent=String(list.length).padStart(2,'0')+' 款';
    for(const it of list){const b=document.createElement('button');b.className='variant'+(it.id===model.id?' current':'');b.setAttribute('aria-pressed',String(it.id===model.id));
      const im=new Image();if(it.img)im.src=it.img;im.alt='';const t=document.createElement('div'),name=document.createElement('b'),small=document.createElement('small');name.textContent=it.label;small.textContent=it.code?'坐姿首样':PatternAssets[it.id]?'三视图':'自定义';t.append(name,small);b.append(im,t);
      b.onclick=()=>{if(it.id===model.id)return;if(it.code){document.dispatchEvent(new CustomEvent('studio:seated',{detail:it.code}));return}
        const saved=library.get(it.id);put(saved?.model||PatternImport.preset(it.id),saved?.params)};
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
    if(viewer){viewer.set(job,sections);viewer.selected=selected||null;syncViewer()}else renderFallback();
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
    $('fillResult').textContent=groupScope.length?groupScope.map(item=>item.kind==='tank-shell'?item.name+' · 敞开下摆，无填充':item.name+' '+item.volumeL.toFixed(3)+' L'+(item.kind==='flat'?' · 薄片':item.fillG==null?'':' · '+item.fillG.toFixed(1)+' g')).join(' / '):'选择部件查看腔体体积。填充密度用同批试样的净填重除以体积。';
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
    cancelAnimationFrame(motion);
    if(viewer&&mode!==next){viewer.isolate=false;viewer.peel=false;viewer.zoom=1}
    mode=next;const isFlat=next==='flat';$('flat').hidden=!isFlat;$('render3d').hidden=isFlat;$('viewTools').hidden=isFlat;$('fallback').hidden=isFlat||!!viewer;$('explodeTools').hidden=next!=='explode';
    $('stage').classList.toggle('is-exploded',next==='explode'&&!!viewer);
    $('stageCaption').textContent={assembly:'三维组装',explode:'部件拆解',flat:'原尺寸纸样索引'}[next];$('gesture').textContent=isFlat?'选择单片查看编号与缝线':'拖动旋转 · 滚轮缩放';
    $('seamLegend').hidden=isFlat||!viewer?.showSeams;
    for(const b of document.querySelectorAll('[data-mode]')){b.classList.toggle('on',b.dataset.mode===next);b.setAttribute('aria-pressed',String(b.dataset.mode===next))}
    if(isFlat)panels();showReference();drawParts();updateInfo();syncViewer();if(viewer)requestAnimationFrame(()=>viewer.draw());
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
  function setSpread(value){
    $('explode').value=Math.round(value);$('expVal').value=$('explode').value+'%';
    $('assemblyMotion').textContent=value>0?'合回原位':'展开部件';
    if(viewer)viewer.setProgress(value/100);
  }
  $('explode').oninput=()=>{cancelAnimationFrame(motion);setSpread(+$('explode').value)};
  $('assemblyMotion').onclick=()=>{
    cancelAnimationFrame(motion);
    const from=+$('explode').value,to=from>0?0:100;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setSpread(to);return}
    const start=performance.now();
    const frame=now=>{
      const t=Math.min(1,(now-start)/820);setSpread(from+(to-from)*t);
      if(t<1)motion=requestAnimationFrame(frame);
    };
    motion=requestAnimationFrame(frame);
  };
  $('cameraView').onchange=()=>viewer?.setView($('cameraView').value);
  $('refBtn').onclick=()=>{
    comparing=!comparing;
    if(comparing&&viewer&&model){
      const side=model.id==='MOKI'?'left':'right',view=viewer.view;
      viewer.setView(view==='back'&&model.images.back?'back':(view==='left'||view==='right')&&model.images.side?side:'front');
    }
    showReference();
  };
  $('pathBtn').onclick=()=>{if(viewer){viewer.showPaths=!viewer.showPaths;$('pathBtn').setAttribute('aria-pressed',String(viewer.showPaths));viewer.updatePaths();viewer.draw()}};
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
  if(viewer)viewer.onView=showReference;
  function routePreset(url=new URL(location.href)){
    const query=url.searchParams.get('model')?.toUpperCase();
    return query&&Object.hasOwn(PatternModels,query)?query:'ZIPP';
  }
  function openProduct(id){
    const stored=library.get(id),preset=PatternModels[id];
    if(stored?.model&&(stored.model.constructionRevision!==preset.constructionRevision||stored.model.geometryRevision!==preset.geometryRevision)){
      const original=stored.model,alias=id+'-import-v'+(original.constructionRevision||1)+'-g'+(original.geometryRevision||1);
      library.set(alias,{model:{...original,id:alias,label:original.label+' · 导入纸样'},params:stored.params});
      put(PatternImport.preset(id));return;
    }
    if(model?.id===id){setMode('assembly');return}
    put(stored?.model||PatternImport.preset(id),stored?.params);
  }
  const catalog=$('resources')||socoStudio;
  if(!socoStudio)put(PatternImport.preset(catalog?routePreset():'ZIPP'));
  if(catalog){
    let pendingLook=null;
    let routeRequest=0;
    function requestedComparison(url){
      if(!url.searchParams.has('compare'))return;
      comparing=url.searchParams.get('compare')==='1';
      if(comparing&&viewer)viewer.setView('front');
      showReference();
    }
    async function routeStudio(url,scroll){
      const request=++routeRequest;
      pendingLook=null;
      const source=/^soco-(01|02|05|08)$/.exec(url.searchParams.get('source')||'')||(socoStudio?['soco-01','01']:null);
      if(source){
        const id=source[1],key='SOCO-'+id,checkpoint=generation;
        try{
          if(!library.has(key)){
            say('正在读取 SOCO '+id+' 的坐姿裁片…');
            const response=await fetch(globalThis.SocoPatternUrls?.[id]||'../soco/patterns/soco-'+id+'.plush.json');
            if(!response.ok)throw Error('SOCO 首样裁片载入失败。');
            const data=await response.json();
            if(data.format!=='muse-plush-project'||data.version!==1||data.model?.id!==key)throw Error('SOCO 款号与项目文件不符。');
            const imported=PatternImport.validateModel(data.model);
            if(request!==routeRequest||generation!==checkpoint)return;
            library.set(key,{model:imported,params:{...data.params,height:254}});
          }
          const item=library.get(key);batchIds=[key];put(item.model,item.params);
          const requested=url.searchParams.get('mode');
          if(requested==='explode'||requested==='flat')setMode(requested);
          requestedComparison(url);
          if(scroll)$('studio').scrollIntoView({block:'start'});
          say('254 mm 坐姿首样。侧深按单张造型图估算，可在“编辑部件”中调整。');
        }catch(e){if(request===routeRequest)say(e.message,true)}
        return;
      }
      openProduct(routePreset(url));
      const requested=url.searchParams.get('mode');setMode(['flat','explode'].includes(requested)?requested:'assembly');
      requestedComparison(url);
      focusSection(url.searchParams.get('section'));
      if(scroll){$('studio').scrollIntoView({block:'start'});$('title').focus({preventScroll:true})}
    }
    document.addEventListener('click',event=>{
      const link=event.target.closest('a[data-view-product],a[data-studio-action]');
      if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();if(location.href!==link.href)history.pushState(null,'',link.href);
      routeStudio(new URL(link.href),true);
    });
    document.addEventListener('studio:seated',e=>{
      if(!socoStudio||!Object.hasOwn(seated,e.detail))return;
      const url=new URL(location.href);url.searchParams.set('source','soco-'+e.detail);url.hash='studio';history.pushState(null,'',url);
      routeStudio(url,true);
    });
    window.addEventListener('popstate',()=>{if(socoStudio||location.hash==='#studio')routeStudio(new URL(location.href),false)});
    document.addEventListener('lookbook:product',e=>{pendingLook=e.detail});
    const visibleStudio=new IntersectionObserver(entries=>{if(pendingLook&&entries.some(e=>e.isIntersecting)){
      const next=pendingLook;pendingLook=null;if(model.id!==next)openProduct(next);
    }},{threshold:.04});visibleStudio.observe($('studio'));
    if(socoStudio||location.hash==='#studio')routeStudio(new URL(location.href),false);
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

