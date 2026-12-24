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

/* ---- spray effects ---- */
function part(){for(var i=0;i<PP.length;i++)if(PP[i].l<=0)return PP[i];return null}
function emit(p,s,dt){var fx=p.fx,ry=pl.rotation.y,fx0=Math.sin(ry),fz0=Math.cos(ry),ox=pl.position.x+fx0*.9+Math.cos(ry)*.35,oz=pl.position.z+fz0*.9-Math.sin(ry)*.35;
 var dx=fx0,dz=fz0,dist=1;if(s){dx=s.x-ox;dz=s.z-oz;dist=Math.max(.5,Math.hypot(dx,dz));dx/=dist;dz/=dist}
 emitT-=dt;var n=fx==="bait"||fx==="trap"?(emitT<=0?1:0):fx==="gran"?1:2;if(fx==="bait"||fx==="trap"){if(emitT<=0)emitT=.3}
 for(var i=0;i<n;i++){var q=part();if(!q)return;q.m.visible=true;q.m.material.color.setHex(fx==="steam"?0xffffff:p.c);q.st=0;
  if(fx==="spray"){q.m.position.set(ox,1.3,oz);q.v.set(dx*7+rand(),rand()*1.2,dz*7+rand());q.L=q.l=.42;q.g=2;q.gr=2;q.o=.85}
  else if(fx==="dust"){q.m.position.set(ox,1.2,oz);q.v.set(dx*3.2+rand()*2,rand()*1.5+.3,dz*3.2+rand()*2);q.L=q.l=.8;q.g=-.2;q.gr=5;q.o=.6}
  else if(fx==="fog"){q.m.position.set(ox,1.2,oz);q.v.set(dx*2.4+rand()*2,rand()+.3,dz*2.4+rand()*2);q.L=q.l=1.6;q.g=-.1;q.gr=8;q.o=.3}
  else if(fx==="steam"){q.m.position.set(ox,1.1,oz);q.v.set(dx*2.6+rand(),1.2+rand(),dz*2.6+rand());q.L=q.l=.7;q.g=-.5;q.gr=6;q.o=.5}
  else if(fx==="gran"){q.m.position.set(ox,1.3,oz);var sp=Math.min(5,dist*1.6);q.v.set(dx*sp+rand()*1.5,2.6,dz*sp+rand()*1.5);q.L=q.l=1;q.g=9;q.gr=-.4;q.o=1;q.st=1}
  else{var a=Math.random()*6.28,r=Math.random()*1.1,tx=s?s.x:ox+dx*1.5,tz=s?s.z:oz+dz*1.5;q.m.position.set(tx+Math.cos(a)*r,.18,tz+Math.sin(a)*r);q.v.set(0,0,0);q.L=q.l=fx==="trap"?2.5:1.6;q.g=0;q.gr=fx==="trap"?1.5:0;q.o=1}}}
function partTick(dt){PP.forEach(function(q){if(q.l<=0)return;q.l-=dt;if(q.l<=0){q.m.visible=false;return}
 q.m.position.addScaledVector(q.v,dt);q.v.y-=q.g*dt;if(q.st&&q.m.position.y<.15){q.m.position.y=.15;q.v.set(0,0,0)}
 var k=1-q.l/q.L,sz=Math.max(.3,1+q.gr*k);q.m.scale.set(sz,sz,sz);q.m.material.opacity=q.o*Math.min(1,q.l/q.L*1.6)})
 for(var i=DY.length-1;i>=0;i--){var d=DY[i];d.t+=dt;d.m.rotation.z=Math.min(Math.PI,d.t*8);d.m.position.y-=dt*.25;if(d.t>1.2){if(d.m.parent)d.m.parent.remove(d.m);DY.splice(i,1)}}}

/* ---- per-frame hotspot logic ---- */
/* Pick the hotspot you're working on: nearest, but prefer one your selected product treats, and single spots over area rings */
function nearSpot(){var best=null,bd=99;if(drv>=0||jobsClosed())return null;var hk=curK();spots.forEach(function(s){if(s.done||(s.it.fl||0)!==PFL)return;if(PE[s.p].after&&spots.some(function(q){return q.c===s.c&&q.p===PE[s.p].after&&!q.done}))return;var d=Math.hypot(pl.position.x-s.x,pl.position.z-s.z),
  r=HOSE?(PE[s.p].svc==="tree"?7:4.5):s.zone?3.1:3.4;
  /* lawn-wide jobs: anywhere on that lawn counts */
  if(isSwath(s)){var R0=lawnRect(s);if(Math.abs(pl.position.x-R0.x)<R0.w/2+.6&&Math.abs(pl.position.z-R0.z)<R0.d/2+.6)d=Math.min(d,2.9);else if(d>=r)return}else if(isBorder(s)){var bd0=borderPt(s);if(bd0<1.9)d=Math.min(d,bd0+.6);else if(d>=r)return}else if(d>=r)return;
 var tw=toolOf(held()),sc2=d+(s.zone?1.2:0)-(s.i&&hk&&PE[s.p].ok[hk]?2.5:0)-(tw&&tw.w&&(PE[s.p].task===tw.w||tw.also&&tw.also.indexOf(PE[s.p].task)>=0)?3:0);if(sc2<bd){bd=sc2;best=s}});return best}
/* what you're spraying with: the hose's tank mix, or the product in your hand */
function curK(){if(HOSE){var t=hoseTank();return t&&t.g>0?t.k:null}return heldP()}
/* how fast your setup treats this spot: equipment, clothes and the off-hand tool all help */
function speedMul(k,sp){var p=PRs[k],P=PE[sp.p],m=1+.4*CO.eq.pow,w=CO.wear,o=offTool();m*=1+gearSp(p.form,sp);
 if(CO.eq.hose&&sp.zone&&(P.svc==="lawn"||P.svc==="rock"))m*=1.3;
 var hb=CLOTH[w.head].bonus;if(hb&&hb[sp.p])m*=1+hb[sp.p];var hf=CLOTH[w.head].fx;if(hf&&hf[p.form])m*=1+hf[p.form];
 if(CLOTH[w.feet].lawn&&(P.lawn||P.rock||sp.zone&&(P.svc==="lawn"||P.svc==="rock")))m*=1+CLOTH[w.feet].lawn;
 if(o==="meter"&&/termite|carpant|drywood|powderpost/.test(sp.p))m*=1.3;
 if(o==="uv"&&/scorpion|spider|cricket/.test(sp.p))m*=1.3;
 if(o==="pole"&&(/wasp|hornet|carpbee/.test(sp.p)||P.svc==="bird"))m*=1.3;
 if(o==="snare"&&P.svc==="wild")m*=1.3;return m*gearMul(k,sp)}
var SWTIP=0;function jobTick(dt){
 spots.forEach(function(s){if(s.g)s.g.visible=(s.it.fl||0)===PFL||s.done});hoseTick(dt);hoseHud(dt);dropsTick(dt);near=nearSpot();var did=false,hold=treat||keys[" "]||PADT,hs=held(),hk=curK(),tk=hoseTank();lastW-=dt;
 if(HOSE&&hold&&(!tk||tk.g<=0)&&lastW<=0){toast("🛢️ This tank is empty. Mix more at the truck (📦 Inventory next to it).");lastW=2}
 if(near&&hold){var cu=custById(near.c);
  if(PE[near.p].task){landTreat(near,cu,dt)}
  else if(!near.i){if(lastW<=0){toast("Inspect it first (tap INSPECT)");lastW=1.6}}
  else if(!hk){if(HOSE){}else if(lastW<=0){toast(hs?"That's a tool. Pick a product on your hotbar.":"Your hand is empty. Tap a product on your hotbar.");lastW=1.6}}
  else{var p=PRs[hk],ok=PE[near.p].ok[hk];
   {var sw=isSwath(near);did=true;if(!sw)pl.rotation.y=Math.atan2(near.x-pl.position.x,near.z-pl.position.z);
    var p0=near.prog||0,nr0=near;SWADD=0;
    if(HOSE){}
    else{hs.u=Math.max(0,hs.u-p.r*dt);if(hs.u<=0){CO.inv.hot[CO.hand]=null;toast("🫙 "+p.n+" is used up");SFX.play("buzz");rebar()}}
    if(ok&&tooCold(hk)){did=false;if(lastW<=0){toast("🥶 "+p.n+" doesn't work at "+CO.temp+"°F. Use calcium or magnesium chloride.");SFX.play("buzz");lastW=2}}
    else if(ok&&sw){var cov=swathPaint(near,hk,dt);near.prog=cov/SWNEED;near.idle=0;if(!SWTIP){SWTIP=1;toast("🟩 Walk the lawn in stripes: each pass covers a "+(HOSE?"6":swathWidth(hk)>2?"8":"4")+" ft swath. Covered: watch the job bar.")}if(near.prog>=1){swathClear(near);clearSpot(near,hk)}}
    else if(ok){near.prog+=dt/(ok*near.hp)*speedMul(hk,near)*(HOSE?1.5:1)*(HOSE||p.form==="liquid"?nozSpd(near):1);near.idle=0;near.scat=1;if(p.ns&&near.lawn)near.ns=1;if(near.prog>=1)clearSpot(near,hk)}
    else{if(lastW<=0){logEv("WRONG product "+hk+" on "+near.p);toast("✋ "+p.n+" doesn't work on "+PE[near.p].n.toLowerCase()+"."+(pestKnown(near.p)?" Check its page in 📄 Labels.":" Try another product."));SFX.play("buzz");haptic("warn");lastW=1.6;
     if(!near.wc&&cu){near.wc=1;if(coopGuest())mpCall("mpWrong",[cu.id]);else{cu.wrong++;cu.sat=Math.max(0,cu.sat-4)}}}}
    if(HOSE&&tk&&did){var gu=ok?hoseUse(sw,SWADD,(nr0.prog||0)-p0,nr0):.3*dt;tk.g=Math.max(0,tk.g-gu);if(tk.g<=0){toast("🛢️ Tank "+(HOSE.j+1)+" is empty");SFX.play("buzz")}}}}}
 else if(hold&&drv<0&&lastW<=0){toast("Walk up to a glowing hotspot to treat it");lastW=2}
 SFX.spray(did,did?(HOSE?"spray":PRs[hk].fx):null);if(did)emit(HOSE?Object.assign({},PRs[hk],{fx:"spray"}):PRs[hk],near&&!isSwath(near)?near:null,dt);
 partTick(dt);
 spots.forEach(function(s,i){if(s.done)return;var P=PE[s.p];s.idle+=dt;
  if(s.zone){s.m.material.opacity=.4+.2*Math.sin(tt*.6+i);s.m.scale.setScalar(1-s.prog*.3)}else s.m.material.opacity=.25+.15*Math.sin(tt*.6+i);
  /* progress fades back if you stop treating */
  if(s.idle>3&&s.prog>0&&!s.zone)s.prog=Math.max(0,s.prog-.05*dt);
  /* wanderers: follow them! they scatter faster when sprayed */
  if(P.mob&&!s.zone){s.turn-=dt;if(s.turn<=0){var a=Math.random()*6.28;s.vx=Math.cos(a);s.vz=Math.sin(a);s.turn=1+Math.random()*2}
   var dx=s.x-s.ox,dz=s.z-s.oz,dd=Math.hypot(dx,dz);if(dd>3){s.vx=-dx/dd;s.vz=-dz/dd}var sp=(s.scat?1.4:.45)*(1-s.prog*.5);s.x+=s.vx*sp*dt;s.z+=s.vz*sp*dt;s.g.position.set(s.x,FYs(s.it.fl||0),s.z)}
  if(s.idle>.5)s.scat=0;
  var f=Math.max(.15,1-s.prog*.85);
  s.pe.forEach(function(q){if(q.dr){q.m.geometry.setDrawRange(0,s.prog>0?Math.ceil(q.dr*Math.max(0,1-s.prog)/3)*3:Infinity);return}
   if(q.plant){q.m.scale.set(q.bs.x*(.6+.4*f),q.bs.y*f,q.bs.z*(.6+.4*f));return}
   if(q.patch){q.m.scale.set(q.bs.x*f,1,q.bs.z*f);return}if(q.st)return;
   q.a+=q.s*dt*(1-s.prog*.6)*(s.scat?2.5:1);var r=q.r*(s.scat?1.5:1)+.2*Math.sin(q.a*3);
   if(q.fx){q.m.position.set(Math.cos(q.a)*q.r,.5+.15*Math.sin(tt+q.a),Math.sin(q.a)*q.r);q.m.rotation.y+=dt*2;return}
   q.m.position.set(Math.cos(q.a)*r,q.fly?q.h+.3*Math.sin(q.a*2):q.m.position.y,Math.sin(q.a)*r);q.m.rotation.y=-q.a;
   if(!q.fly)q.m.scale.copy(q.bs).multiplyScalar(f)})})}
function clearSpot(s,k,remote){logEv("spot cleared "+s.n+" ("+s.p+") with "+k);if(!PE[s.p].task)dexSee(s.p);s.done=true;s.it.done=1;s.m.visible=false;
 if(coopGuest()&&!remote){var gc=custById(s.c);s.pe.forEach(function(q){DY.push({m:q.m,t:0})});SFX.play("chime");haptic("light");toast("✅ "+s.n+" cleared");if(gc&&gc.job)mpCall("mpClear",[s.c,gc.job.list.indexOf(s.it),k,s.ns?1:0]);return}
 s.pe.forEach(function(q){if(q.st&&!q.plant&&!q.patch){q.m.visible=false;return}DY.push({m:q.m,t:0})});
 if(PRs[k]&&PRs[k].fx==="trap"){sbox(.5,.15,.3,0x8a6a4a,0,.1,0,s.g)}
 var cu=custById(s.c),P=PE[s.p];
 if(cu&&P.task)landDone(cu,s,k);
 if(cu){if(P.task){}else if(P.zone)applyZone(cu,s.p,k);else if(P.lawn){cu.health=Math.min(100,cu.health+3)}
  if(s.ns){cu.health=Math.max(0,cu.health-15);cu.sat=Math.max(0,cu.sat-10);toast("☠️ "+PRs[k].n+" killed the grass around that weed! Use a selective product on lawns.");SFX.play("buzz");haptic("warn")}
  updateLawn(cu.lot)}
 CO.stats.spots++;addXP(Math.round(5*(1+((P.lvl||1)-1)/15)));goalEv("spot",P.svc);SFX.play("chime");haptic("light");toast("✅ "+s.n+" cleared");
 if(cu&&cu.job&&cu.job.list.every(function(i){return i.done})){var lt=lateDays(cu),rv=finishCust(cu,false);toast("🎉 "+cu.name+" complete! +"+money(rv)+(lt?"<br>⏰ "+lt+" day"+(lt>1?"s":"")+" late: no tip, and they're only half as pleased":cu.wrong===0&&cu.sat>=60?" (tip included)":""));SFX.play("cash");haptic("success");updateSigns();save();if(!coopGuest()&&!CO.cust.some(function(c){return due(c)&&!c.done}))setTimeout(function(){toast("🏁 All of today's stops are done! Restock, take new calls, or end the day from 📱 Menu → Jobs.")},2600)}}

/* spray gear on your hotbar (backpack sprayers, dusters, granule spreaders) speeds up that kind of product */
function gearSp(form,sp){var best=0,h=CO.inv.hot;for(var i=0;i<hotSize();i++){var x=h[i];if(!x||!x.t)continue;var t=TOOLS[x.k];if(!t||!t.sp)continue;
 var f=t.f==="liquid"?(form==="liquid"||form==="fog"):t.f===form;if(!f)continue;var v=t.sp*(t.mos&&sp&&/mosq/.test(sp.p)?1.5:1);if(v>best)best=v}return best}
