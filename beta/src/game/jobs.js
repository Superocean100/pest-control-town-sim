/* Hotspots: what you inspect and treat at a stop. Bugs crawl and some wander off (follow them!),
   weeds wilt as you treat them, area treatments are big rings you stand in. Untreated progress slowly comes back. */
var spg=new T.Group();sc.add(spg);
var mkg=new T.CylinderGeometry(.7,.7,2.4,10,1,true),ringG=new T.RingGeometry(2.6,3.15,32),discG=new T.CylinderGeometry(1.2,1.2,.05,14),coneG=new T.CylinderGeometry(.15,.9,.6,8),pg=new T.IcosahedronGeometry(.13,0);
var bea=new T.Mesh(new T.CylinderGeometry(1,1,80,8,1,true),new T.MeshBasicMaterial({color:0xffe14d,transparent:true,opacity:.35,side:T.DoubleSide}));bea.visible=false;sc.add(bea);
/* GPS arrow: floats over your head (or your truck) and points at the GPS target */
var GARR=(function(){var g=new T.Group(),inr=new T.Group(),m=new T.MeshBasicMaterial({color:0xffe14d,depthTest:false,transparent:true,opacity:.95});
 var ed=new T.MeshBasicMaterial({color:0x1d1d08,depthTest:false,transparent:true,opacity:.7});
 var sh=new T.Mesh(new T.BoxGeometry(.34,.22,.95),m);sh.position.z=.2;var hd=new T.Mesh(new T.ConeGeometry(.55,.85,4),m);hd.rotation.x=-Math.PI/2;hd.rotation.y=Math.PI/4;hd.position.z=-.65;
 var sb=new T.Mesh(new T.BoxGeometry(.46,.3,1.05),ed);sb.position.z=.2;var hb=new T.Mesh(new T.ConeGeometry(.66,1,4),ed);hb.rotation.x=-Math.PI/2;hb.rotation.y=Math.PI/4;hb.position.z=-.68;
 [sb,hb,sh,hd].forEach(function(c,i){c.renderOrder=998+(i>1?1:0);inr.add(c)});inr.rotation.x=.55;g.add(inr);g.visible=false;g.m=m;sc.add(g);return g})();
function gpsArrow(tx,tz,col){if(tx==null){GARR.visible=false;return}var me=drv>=0&&FL[drv]?FL[drv].position:pl.position,dx=tx-me.x,dz=tz-me.z,d=Math.hypot(dx,dz);
 if(d<12){GARR.visible=false;return}GARR.visible=true;GARR.m.color.setHex(col);var hy=drv>=0?(TRUCKS[CO.fleet[drv].t].m.H+2.2):3.4;
 GARR.position.set(me.x,hy+Math.sin(performance.now()/300)*.12,me.z);GARR.rotation.y=Math.atan2(-dx,-dz);var s=drv>=0?2:1.35;GARR.scale.set(s,s,s)}
var PP=[],DY=[],emitT=0,lastT=0;
for(var i=0;i<90;i++){var m=new T.Mesh(pg,new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false}));m.visible=false;sc.add(m);PP.push({m:m,l:0,L:1,v:new T.Vector3(),g:0,gr:0,o:1,st:0})}
function sbox(w,h,d,c,x,y,z,p){var m=new T.Mesh(BG,mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);return m}

function makeSpot(c,it){var P=PE[it.p],g=new T.Group(),s={c:c.id,it:it,p:it.p,n:it.n,x:it.x,z:it.z,ox:it.x,oz:it.z,i:!!(P.zone||P.task||P.snow||it.i),prog:0,done:false,pe:[],hp:it.hp||1,
  zone:!!P.zone,lawn:it.lawn,vx:0,vz:0,turn:0,idle:9,scat:0,g:g};
 g.position.set(s.x,FYs(it.fl||0),s.z);spg.add(g);
 if(s.zone){s.m=new T.Mesh(ringG,new T.MeshBasicMaterial({color:P.c,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false}));s.m.rotation.x=-Math.PI/2;s.m.position.y=.22;g.add(s.m);
  for(var i=0;i<3;i++){var q={a:i*2.1,r:2.85,s:.5,fx:1};q.m=sbox(.35,.35,.35,P.c,0,.5,0,g);s.pe.push(q)}}
 else{s.m=new T.Mesh(mkg,new T.MeshBasicMaterial({color:s.hp>1?0xff3030:0xff9a2e,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}));s.m.position.y=1.3;if(s.hp>1)s.m.scale.set(1.4,1.3,1.4);g.add(s.m)}
 var n=Math.round((P.big?2:6)*(s.hp>1?1.6:1));
 if(typeof pestLook==="function"&&P.k!=="task"&&pestLook(s,P,g,n)){}
 else if(P.k==="bug"||P.k==="mound"){if(P.k==="mound"){var mo=new T.Mesh(coneG,mat(0x9a6a3a));mo.position.y=.3;g.add(mo);s.pe.push({m:mo,fx:1,st:1})}
  for(var i=0;i<n;i++){var q={a:Math.random()*6.28,r:.3+Math.random()*.9,s:.6+Math.random()};q.m=P.big?sbox(.45,.3,.8,P.c,0,.2,0,g):sbox(.22,.12,.34,P.c,0,.12,0,g);s.pe.push(q)}}
 else if(P.k==="fly"){if(P.nest){var ne=sbox(.7,it.p==="hornet"?1.3:.9,.7,0x9a9080,0,2.4,0,g);s.pe.push({m:ne,fx:1,st:1})}
  for(var i=0;i<n+2;i++){var q={a:Math.random()*6.28,r:.4+Math.random()*.9,s:1.5+Math.random()*2,h:1+Math.random()*1.6,fly:1};q.m=P.big?sbox(.45,.25,.5,P.c,0,1.5,0,g):sbox(.16,.1,.16,P.c,0,1.5,0,g);s.pe.push(q)}}
 else if(P.k==="plant"){var tall=P.tall,wide=P.wide;
  for(var i=0;i<(it.p==="ivy"||it.p==="vines"?1:4);i++){var a=Math.random()*6.28,r=Math.random()*.9,wg=new T.Group();wg.position.set(Math.cos(a)*r,.12,Math.sin(a)*r);g.add(wg);
   if(it.p==="ivy"||it.p==="vines"){for(var j=0;j<6;j++)sbox(.35,.3,.08,j%2?0x2a7a2a:0x3a8a2a,(j%2-.5)*.4,.2+j*.26,0,wg)}
   else{var h=tall?.5:.35;sbox(.1,h,.1,0x4a9a3a,0,h/2,0,wg);sbox(wide?.45:.28,.12,wide?.45:.28,P.c,0,h+.04,0,wg)}
   s.pe.push({m:wg,st:1,plant:1})}}
 else if(P.k==="tree"){sbox(.4,2,.4,0x6a4a2a,0,1,0,g);var cc=it.p==="chlorosis"?0xb8c040:0x2f7a35;sbox(2.4,1.8,2.4,cc,0,2.8,0,g);sbox(1.6,1.2,1.6,cc,0,4,0,g);
  for(var i=0;i<n+2;i++){var q={a:Math.random()*6.28,r:1+Math.random()*.4,s:.15+Math.random()*.2,h:2.2+Math.random()*2,fly:1};q.m=sbox(.26,.2,.26,P.c,0,2.5,0,g);s.pe.push(q)}}
 else if(P.k==="task"){taskLook(s,P,g)}
 else if(P.k==="patch"){var d=new T.Mesh(discG,mat(P.c));d.position.y=.15;d.scale.set(1+Math.random()*.4,1,1+Math.random()*.4);g.add(d);s.pe.push({m:d,st:1,patch:1});
  if(/grubs|chinch|armyworm|webworm|billbug/.test(it.p))for(var i=0;i<4;i++){var q={a:Math.random()*6.28,r:.3+Math.random()*.6,s:.3};q.m=sbox(.14,.08,.22,it.p==="grubs"?0xf4eedd:it.p==="armyworm"||it.p==="webworm"?0x6a7a3a:0x222222,0,.2,0,g);s.pe.push(q)}}
 s.pe.forEach(function(q){q.bs=q.m.scale.clone()});spots.push(s);return s}
function inspectLook(s){if(!s.zone)s.m.material.color.setHex(s.hp>1?0xff3030:PE[s.p].c)}
function rmSpots(id){spots=spots.filter(function(s){if(s.c===id){spg.remove(s.g);return false}return true})}
function addSpots(c){if(!due(c)||c.done)return;if(!c.job||c.job.day!==CO.day){if(coopGuest())return;c.job=genJob(c)}c.job.list.forEach(function(it){if(!it.done)makeSpot(c,it)});updateSigns()}
function spawn(){spots.forEach(function(s){spg.remove(s.g)});spots=[];while(spg.children.length)spg.remove(spg.children[0]);DY=[];
 CO.cust.forEach(function(c){if(!due(c)||c.done)return;if(!c.job||c.job.day!==CO.day){if(coopGuest())return;c.job=genJob(c)}c.job.list.forEach(function(it){if(!it.done)makeSpot(c,it)})});
 updateSigns();updateLawns()}
function updateSigns(){LOTI.forEach(function(i){var S=SIGNS[i];if(!S)return;var c=CO.cust.find(function(x){return x.lot===i});
 S.material.color.setHex(CO.owned[i]?0x2f9d4a:!c?0x9a9a9a:c.emg?0xff2020:(due(c)&&!c.done)?0xd9534f:0x3b82d9)})}
var _lc1=new T.Color(0xa89048),_lc2=new T.Color(0x3f9a32);
function updateLawn(li){var m=LAWNS[li];if(!m)return;var c=CO.cust.find(function(x){return x.lot===li&&x.svc.indexOf("lawn")>=0}),h=c?c.health:LOTS[li].h0;
 m.material.color.copy(_lc1).lerp(_lc2,Math.max(0,Math.min(1,h/100)))}
function updateLawns(){for(var i in LAWNS)updateLawn(+i)}

