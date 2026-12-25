/* Player model (dressed by your outfit, holding your main-hand item), fleet meshes, walking + driving */
var pl=new T.Group(),legL,legR;sc.add(pl);
var PM={};
PM.torso=box(.7,.9,.4,0x3b6ea5,0,1.2,0,pl);legL=box(.3,.8,.3,0x2a3a5a,-.2,.4,0,pl);legR=box(.3,.8,.3,0x2a3a5a,.2,.4,0,pl);
var hd=new T.Mesh(new T.IcosahedronGeometry(.28,0),mat(0xe0b090));hd.position.set(0,1.9,0);pl.add(hd);
PM.hat=box(.6,.18,.6,0xffffff,0,2.15,0,pl);PM.bill=box(.4,.06,.3,0xffffff,0,2.1,.35,pl);
PM.pack=box(.55,.7,.3,0x3a5a8a,0,1.25,-.35,pl);PM.belt=box(.74,.12,.44,0x7a5230,0,.82,0,pl);PM.vest=box(.74,.6,.44,0x8a6a3a,0,1.3,0,pl);
PM.boots=[box(.34,.3,.42,0x5a3a1a,-.2,.15,.04,pl),box(.34,.3,.42,0x5a3a1a,.2,.15,.04,pl)];
PM.hand=new T.Group();PM.hand.position.set(.45,1.05,.3);pl.add(PM.hand);PM.off=new T.Group();PM.off.position.set(-.45,1.05,.3);pl.add(PM.off);
function setM(m,c){m.material=mat(c)}
function dress(){var w=CO.wear,top=CLOTH[w.top],lg=CLOTH[w.legs];setM(PM.torso,lg.full?lg.c:top.c);setM(legL,lg.c);setM(legR,lg.c);
 PM.vest.visible=!lg.full&&(w.top==="vest"||w.top==="hivis");if(PM.vest.visible)setM(PM.vest,top.c);
 PM.pack.visible=w.back!=="noback";if(PM.pack.visible)setM(PM.pack,CLOTH[w.back].c);
 PM.belt.visible=w.belt!=="nobelt";if(PM.belt.visible)setM(PM.belt,CLOTH[w.belt].c);
 setM(PM.hat,CLOTH[w.head].c);PM.bill.visible=w.head==="cap";setM(PM.bill,CLOTH[w.head].c);
 PM.boots.forEach(function(b){b.visible=w.feet!=="sneak";setM(b,w.feet==="rubber"?0x2a5a2a:0x5a3a1a)})}
/* the thing in your hand changes shape with what it is */
var _heldK=null,_offK=null;
function heldMesh(){var s=held(),k=s?(s.t?"t"+s.k:s.k):null,ok=offTool();
 if(k!==_heldK){_heldK=k;while(PM.hand.children.length)PM.hand.remove(PM.hand.children[0]);dress();
  var om=pl.getObjectByName("mowerM");if(om)pl.remove(om);
  if(s&&s.t){if(!toolMesh(s,PM.hand,pl))box(.15,.15,.45,0x333333,0,0,.15,PM.hand)}
  else if(s){var p=PRs[s.k],c=p.c,f=p.form;
   if(f==="gran"){box(.7,.35,.5,c,-.45,-.55,.7,PM.hand);box(.08,.7,.08,0x333333,-.45,-.2,.4,PM.hand);box(.9,.06,.06,0x333333,-.45,.15,.35,PM.hand)}
   else if(f==="fog"||f==="steam"){box(.2,.2,.7,0x555555,-.45,0,.35,PM.hand);PM.pack.visible=true;setM(PM.pack,f==="steam"?0xdddddd:0x2f7d32)}
   else if(f==="liquid"){box(.08,.08,.8,0x333333,0,0,.4,PM.hand);box(.3,.45,.3,c,.05,-.35,-.05,PM.hand)}
   else if(f==="aero"||f==="foam"){box(.18,.4,.18,c,0,0,.1,PM.hand)}
   else if(f==="dust"){box(.25,.25,.25,c,0,0,.15,PM.hand);box(.06,.06,.4,0x333333,0,0,.45,PM.hand)}
   else box(.35,.25,.3,c,0,0,.15,PM.hand)}}
 if(ok!==_offK){_offK=ok;while(PM.off.children.length)PM.off.remove(PM.off.children[0]);if(ok)box(.12,.12,.4,ok==="uv"?0x7a3ac0:0x333333,0,0,.15,PM.off)}}
function mkFleet(i){var f=CO.fleet[i],g=truckModel(f.t,PAINT[f.paint],isCar(f.t)?carLook(f):skidOK(f.t)?(skidOf(f)||"none"):undefined);sc.add(g);g.position.set(f.x,0,f.z);g.rotation.y=f.h;setTimeout(function(){trailerLook(i)},0);
 g.mk=box(.6,.6,.6,0xff3030,0,3.6,0,g);g.mk.material=new T.MeshBasicMaterial({color:0xff3030});g.mk.position.y=TRUCKS[f.t].m.H+1.6;g.mk.visible=!!f.prob;FL[i]=g;bedLoad(i)}
function clearFleet(){FL.forEach(function(g){sc.remove(g)});FL=[]}
function applyPaint(i){var c=PAINT[CO.fleet[i].paint];FL[i].pm.forEach(function(m){m.material=mat(c)});(FL[i].pm2||[]).forEach(function(m){m.material=mat(darker(c))})}
function nearestTruck(r){var bi=-1,bd=99;CO.fleet.forEach(function(f,i){var d=Math.hypot(pl.position.x-f.x,pl.position.z-f.z)-Math.max(0,TRUCKS[f.t].m.L/2-2.3);if(d<r&&d<bd){bd=d;bi=i}});return bi}
function gearTruck(){return drv>=0?drv:nearestTruck(8)}
function nearM(m,r){return !!m&&Math.hypot(pl.position.x-m[0],pl.position.z-m[1])<(r||7)}
function inspR(){var o=offTool();return Math.max(3.4,o&&TOOLS[o].look||0,CLOTH[CO.wear.head].look||0)}
/* PFL = which floor you're on (0 ground, 1 upstairs). Stairs are inside two-story homes. */
var PFL=0,FLH=2.72;
function stairNear(){for(var i=0;i<BL.length;i++){var b=BL[i];if(b&&b.stair&&Math.hypot(pl.position.x-b.stair.x,pl.position.z-b.stair.z)<1.9)return b}return null}
/* PLY = height of the floor you stand on. Houses: 0 or FLH. Office towers: lobby 0, floor k at 2.95 + (k-1)*3.2 */
var PLY=0;function FYs(k){return k<=1?k*FLH:2.95+(k-1)*3.2}function towerY(k){return k<1?0:2.95+(k-1)*3.2}
function setFloor(n){PFL=n;PLY=n*FLH;pl.position.y=PLY;SFX.play("latch");haptic("light")}
/* walk up and down the stairs: step onto the bottom step (or the top one from upstairs) and your height follows the steps */
var ONST=null,STAIRH=0;
function stairWalk(){if(drv>=0||RIDE>=0){ONST=null;return}var px=pl.position.x,pz=pl.position.z,hit=null,t=0;
 for(var i=0;i<BL.length;i++){var b=BL[i],s=b&&b.stair;if(!s||Math.abs(px-s.x)>3||Math.abs(pz-s.z)>3)continue;var ax=s.ax||"z",u=((ax==="x"?px-s.x:pz-s.z))*(s.f||1),v=ax==="x"?pz-s.z:px-s.x;
  if(Math.abs(v)<.7&&u>-1.45&&u<1.45){hit=b;t=Math.max(0,Math.min(1,(u+1.375)/2.75));break}}
 if(hit&&!ONST){if(PFL===0&&t<.35||PFL===1&&t>.65)ONST=hit}
 if(ONST&&hit===ONST){STAIRH=t*FLH;pl.position.y=STAIRH;var nf=t>.5?1:0;if(nf!==PFL){PFL=nf;haptic("light")}return}
 if(ONST){/* stepped off: land on whichever floor you were nearer */PFL=pl.position.y>FLH/2?1:0;PLY=PFL*FLH;pl.position.y=PLY;ONST=null}}
function floorTick(){stairWalk();if(ONST)return;if(!PFL)return;var b=null;for(var i=0;i<BL.length;i++){var q=BL[i];if(q&&(q.st2||q.nf>1)&&Math.abs(pl.position.x-q.x)<q.hw+.3&&Math.abs(pl.position.z-q.z)<q.hd+.3){b=q;break}}if(!b){PFL=0;PLY=0;pl.position.y=0;towerSlab(null)}}
/* office towers: the elevator, and a floor + ceiling drawn on the storey you're on */
function elevNear(){if(drv>=0)return null;for(var i=0;i<BL.length;i++){var b=BL[i];if(b&&b.elev&&Math.hypot(pl.position.x-b.elev.x,pl.position.z-b.elev.z)<1.6)return b}return null}
function elevMenu(b){var h=`<div class="box"><h3>🛗 Elevator</h3><div class="m">You're ${PFL?"on floor "+PFL:"in the lobby"}. Pick a floor.</div><div class="elevg">`;
 for(var k=0;k<b.nf;k++){var jobs=spots.filter(function(s){return !s.done&&(s.it.fl||0)===k&&Math.hypot(s.x-b.x,s.z-b.z)<b.r}).length;h+=`<button class="b${k===PFL?" p":""}" onclick="goFloor(${BL.indexOf(b)},${k})">${k?k:"L"}${jobs?" 🐛":""}</button>`}
 show(h+`</div><button class="b g w" onclick="resume()">✖ Close</button></div>`);mode="menu"}
function goFloor(i,k){var b=BL[i];if(!b)return resume();PFL=k;PLY=towerY(k);pl.position.set(b.elev.x,PLY,b.elev.z);towerSlab(k?b:null);SFX.play("latch");haptic("light");resume();toast(k?"🛗 Floor "+k:"🛗 Lobby")}
var TSLAB=null;function towerSlab(b){if(TSLAB){ROOT.remove(TSLAB);TSLAB.geometry.dispose();TSLAB=null}if(!b||!PFL)return;var B=new Batch(),y=towerY(PFL),W=b.tw,D=b.td;
 B.add(W-.1,.2,D-.1,0x8d8a84,b.x,y-.1,b.z);B.add(W-.1,.15,D-.1,0xe8e6e0,b.x,y+3.0,b.z);B.add(2,2.5,.2,0x8a8f99,b.elev.x,y+1.25,b.elev.z-1*(b.f||1));TSLAB=B.mesh(ROOT)}
/* co-op: ride along in a friend's truck (RIDE = the truck you sit in) */
var RIDE=-1;
function rideTick(){if(RIDE<0)return false;var g=FL[RIDE];if(!g||!MP.on||!peerDriving(RIDE)){hopOut();return false}
 pl.position.set(g.position.x,0,g.position.z);pl.visible=false;return true}
function hopOut(){if(RIDE<0)return;var g=FL[RIDE];RIDE=-1;pl.visible=true;if(g){pl.position.set(g.position.x+Math.cos(g.rotation.y)*2.6,0,g.position.z-Math.sin(g.rotation.y)*2.6)}SFX.play("door");toast("🚪 Hopped out")}
function actCtx(){if(RIDE>=0)return{l:"Hop out",unride:1};if(drv>=0)return "Exit";var best=null,d0=inspR();
 spots.forEach(function(s){var d=Math.hypot(pl.position.x-s.x,pl.position.z-s.z);if(!s.done&&!s.i&&(s.it.fl||0)===PFL&&d<d0){d0=d;best=s}});
 if(best)return{s:best,l:"Inspect"};var eb=elevNear();if(eb)return{l:"Elevator",elev:eb};var sb=stairNear();if(sb)return{l:PFL?"Down":"Up",stair:sb};
 var pc=pileNear();if(pc)return{l:"Load",pile:pc};var dp=dumpNear();if(dp&&truckFor(20)>=0&&CO.fleet[truckFor(20)].dl>0)return{l:"Dump",dump:dp};
 if(HOSE&&HOSE.haul){var rj=nearestTruck(6);if(rj>=0&&rigTank(CO.fleet[rj]))return{l:"Connect",hconn:rj}}else{var hn=haulNear();if(hn>=0)return{l:"Hose",hgrab:hn}}
 var tn=trailerNear();if(tn>=0){var ht=toolOf(held());if(ht&&ht.w==="mow"&&(ht.big||CO.fleet[tn].trl.mow.length<TRAILERS[CO.fleet[tn].trl.t].mow))return{l:"Load",mload:tn};if(!ht&&CO.fleet[tn].trl.mow.length)return{l:"Unload",munload:tn}}if(nearM(HQM))return "Office";if(SUPS.some(function(m){return nearM(m)}))return "Shop";
 var st=storeAt();if(st)return{l:st.n.split(" ")[0],store:st};
 if(atStorage())return{l:"Storage",tab:"Inventory"};
 var ti=nearestTruck(4.5);if(ti>=0&&MP.on&&MP.mode==="coop"&&peerDriving(ti))return{l:"Ride",ride:ti};if(ti>=0)return CO.fleet[ti].prob?{l:"Repair",fix:ti}:"Drive";return null}
function act(){var c=actCtx();if(!c||mode!=="play")return;if(c.elev){elevMenu(c.elev);return}
 if(c.s){if(isNight()&&!hasLight()){toast("🔦 Too dark to inspect. Hold a flashlight in your off hand or wear a headlamp.");SFX.play("buzz");return}
  c.s.i=true;c.s.it.i=1;inspectLook(c.s);SFX.play("inspect");haptic("light");toast((plHas(c.s.p)?pestImg(c.s.p,"pestsm"):PE[c.s.p].e)+" <b>"+c.s.n+"</b>: "+PE[c.s.p].t);rebar();return}
 if(c.unride){hopOut();return}
 if(c.ride!=null){if(!bigOnBoard(c.ride))return;RIDE=c.ride;reelIn(1);SFX.play("door");toast("🚙 Riding along. Tap Hop out when you get there.");return}
 if(c.pile){loadPile(c.pile);return}
 if(c.dump){dumpLoad();return}
 if(c.hgrab!=null){haulGrab(c.hgrab);return}if(c.hconn!=null){haulConnect(c.hconn);return}if(c.mload!=null){mowerLoad(c.mload);return}
 if(c.munload!=null){mowerUnload(c.munload);return}
 if(c.stair){setFloor(PFL?0:1);toast(PFL?"⬆️ Upstairs":"⬇️ Downstairs");return}
 if(c.fix!=null){startFix(c.fix);return}
 if(c.store){menu(c.store.n);return}
 if(c.tab){menu(c.tab);return}
 if(c==="Exit"){var f=CO.fleet[drv];tv=0;if(typeof levReset==="function")levReset();pl.visible=true;pl.position.set(f.x+Math.cos(f.h)*(TRUCKS[f.t].m.W/2+1.6),0,f.z-Math.sin(f.h)*(TRUCKS[f.t].m.W/2+1.6));push(pl.position,.55);drv=-1;SFX.engine(0,false);SFX.play("door");rebar();save();return}
 if(c==="Drive"){if(!bigOnBoard(nearestTruck(4.5)))return;logEv("enter truck");reelIn(1);drv=nearestTruck(4.5);tv=0;if(typeof levReset==="function")levReset();pl.visible=false;SFX.play("door");return}
 menu(c)}
function moveTick(dt){if(rideTick())return;
 var mx=(keys.d?1:0)-(keys.a?1:0),my=(keys.s?1:0)-(keys.w?1:0);if(joy){mx+=joy.x;my+=joy.y}if(PADV){mx+=PADV.x;my+=PADV.y}
 var mg=Math.hypot(mx,my);if(mg>1){mx/=mg;my/=mg;mg=1}
 if(keys.q)camTurn(-1.8*dt);if(keys.r)camTurn(1.8*dt);/* + looks right, like dragging right or pushing the right stick right */
 GRIP=typeof gripNow==="function"&&CO?gripNow():1;if(drv>=0){var f=CO.fleet[drv],g=FL[drv],thr=OPT.thrLever&&!(keys.w||keys.s||(PADV&&Math.abs(PADV.y)>.15))?(LEV<0?LEV/.35:LEV):-my,WH=WHI.on&&!keys.w&&!keys.s&&!keys.a&&!keys.d&&!KH.gas&&!KH.brake,max=TRUCKS[f.t].spd*(f.cond<30?.8:1)*(1-.08*Math.min(1,truckKg(drv)/TRUCKS[f.t].kg));/* throttle: how far you push sets the speed you're aiming for (gentle at the start of the stick), so you can creep along or cruise */
  if(WH){thr=WHI.thr;mx=WHI.st}
  if(physOn()){var p=physDrive(dt,f,thr,mx,max);THR=thr}else{
  if(Math.abs(thr)<.08){tv*=1-1.4*dt;if(Math.abs(tv)<.15)tv=0}
  else{var tgt=thr>0?Math.pow(thr,1.6)*max:-Math.pow(-thr,1.6)*6,brk=(tv>.5&&thr<0)||(tv<-.5&&thr>0),acc=(brk?30:(Math.abs(tgt)>Math.abs(tv)?13:9))*Math.max(.35,GRIP);
   tv+=Math.max(-acc*dt,Math.min(acc*dt,tgt-tv))}
  tv=Math.max(-6,Math.min(max,tv));THR=thr;
  f.h-=mx*1.7*dt*Math.min(1,Math.abs(tv)/6)*(tv>=0?1:-1);/* grip: on wet roads, snow and ice the truck keeps sliding the way it was going and turns slowly into the new heading */
  if(DRI!==drv||DRH==null){DRI=drv;DRH=f.h}var dd=Math.atan2(Math.sin(f.h-DRH),Math.cos(f.h-DRH));DRH+=dd*Math.min(1,(1.2+20*GRIP*GRIP)*dt);if(GRIP<.9&&Math.abs(dd)>.18&&Math.abs(tv)>5){tv*=1-Math.min(.5,Math.abs(dd)*.5*dt);if(SKIDT<=0){haptic("light");SKIDT=1.2}}SKIDT-=dt;
  var mh=tv>=0?DRH:f.h,p={x:f.x+Math.sin(mh)*tv*dt,z:f.z+Math.cos(mh)*tv*dt};if(truckPush(f,p)){if(Math.abs(tv)>8){haptic("light");f.cond=Math.max(0,f.cond-.5);SFX.play("thunk");spillCheck(drv,Math.abs(tv))}tv*=.5}}
  f.odo=(f.odo||0)+Math.abs(tv)*dt;f.x=p.x;f.z=p.z;g.position.set(f.x,0,f.z);g.rotation.y=f.h;if(typeof feelTick==="function")feelTick(dt,drv,f,g);pl.position.set(f.x,0,f.z);SFX.engine(tv,true);
  dragT-=dt;if(dragT<=0){var df=Math.atan2(Math.sin(f.h+Math.PI-cy),Math.cos(f.h+Math.PI-cy));cy+=df*Math.min(1,3*dt)}return}
 var dx=mx*Math.cos(cy)+my*Math.sin(cy),dz=-mx*Math.sin(cy)+my*Math.cos(cy);
 if(mg>.1){var sp=5.2*(1+wornSum("spd"))*toolSpeed()*dt;pl.position.x+=dx*sp;pl.position.z+=dz*sp;var ty=Math.atan2(dx,dz),df=Math.atan2(Math.sin(ty-pl.rotation.y),Math.cos(ty-pl.rotation.y));pl.rotation.y+=df*Math.min(1,12*dt);tt+=dt*10}
 legL.rotation.x=Math.sin(tt)*.7*mg;legR.rotation.x=-Math.sin(tt)*.7*mg;push(pl.position,.55)}
var THR=0;
/* first person: the camera sits at your eyes (or the driver's seat) and looks the way you face */
function camFP(){var t=pl.position;if(drv>=0){var f=CO.fleet[drv],M=TRUCKS[f.t].m,fz=M.b==="cabover"?M.L/2-.7:M.L/2-(M.hood||0)-.55,fx=-.35;
  var ex=f.x+Math.sin(f.h)*fz+Math.cos(f.h)*fx,ez=f.z+Math.cos(f.h)*fz-Math.sin(f.h)*fx;cam.position.set(ex,(t.y||0)+1.85,ez);cam.lookAt(ex+Math.sin(f.h)*10,(t.y||0)+1.5,ez+Math.cos(f.h)*10);return}
 var a=cy+Math.PI;cam.position.set(t.x,t.y+1.62,t.z);cam.lookAt(t.x+Math.sin(a)*10,t.y+1.2,t.z+Math.cos(a)*10)}
var FPHID=-1;
var DRH=null,DRI=-2,SKIDT=0,GRIP=1;
function camUpd(){var hid=OPT.fp&&drv>=0?drv:-1;if(hid!==FPHID){if(FPHID>=0&&FL[FPHID])FL[FPHID].visible=true;FPHID=hid}if(hid>=0&&FL[hid])FL[hid].visible=false;/* every frame: a co-op update or a repaint can swap in a new model */
 if(OPT.fp){camFP();if(pl.visible&&drv<0&&RIDE<0)pl.visible=false;return}else if(!pl.visible&&drv<0&&RIDE<0)pl.visible=true;var t=pl.position,k=OPT.camD/100;if(OPT.inCam&&drv<0&&RIDE<0&&camIn(t,k))return;var cr=carOn(),d=(cr?8.8:drv>=0?11*Math.max(1,camLen(drv)/5):7.5)*k,hh=(cr?3.9:drv>=0?5.5+camUp(drv):5)*(.4+.6*k);cam.position.set(t.x+Math.sin(cy)*d,hh+t.y,t.z+Math.cos(cy)*d);cam.lookAt(t.x,1.5+t.y,t.z);if(typeof feelCam==="function")feelCam(1/60)}
/* pick a hotbar slot to hold */
function selSlot(i){if(i<0||i>=hotSize())return;CO.hand=i;SFX.play("click");rebar()}

/* long trucks collide at the front and the back, not just the middle */
function truckPush(f,p){var M=TRUCKS[f.t].m,r=M.W*.6,o=Math.max(0,M.L/2-r),sx=Math.sin(f.h)*o,sz=Math.cos(f.h)*o,hit=false;
 for(var k=0;k<2;k++){[1,-1].forEach(function(e){var q={x:p.x+sx*e,z:p.z+sz*e};if(push(q,r)){hit=true;p.x+=q.x-(p.x+sx*e);p.z+=q.z-(p.z+sz*e)}})}return hit}

/* indoor camera: when you're inside a building the camera comes in close behind you, below the ceiling, and stops at walls */
var CAMIN=null;
function inBld(x,z){for(var i=0;i<BL.length;i++){var b=BL[i];if(b&&Math.abs(x-b.x)<b.hw-.05&&Math.abs(z-b.z)<b.hd-.05)return b}return null}
function wallAt(b,x,z,y){for(var i=0;i<b.wl.length;i++){var w=b.wl[i];if(Math.abs(x-w[0])<w[3]/2+.15&&Math.abs(z-w[2])<w[5]/2+.15&&(y==null||PFL>0||y<w[1]+w[4]/2))return true}return false}
function camIn(t,k){var b=inBld(t.x,t.z);if(!b){if(CAMIN){CAMIN=null}return false}CAMIN=b;var want=Math.max(1.6,2.8*k),sx=Math.sin(cy),sz=Math.cos(cy),d=.3;
 while(d<want){var nx=t.x+sx*(d+.25),nz=t.z+sz*(d+.25);if(Math.abs(nx-b.x)>b.hw-.35||Math.abs(nz-b.z)>b.hd-.35||wallAt(b,nx,nz))break;d+=.2}
 var y=t.y+2.05;cam.position.set(t.x+sx*d,y,t.z+sz*d);cam.lookAt(t.x,t.y+1.25,t.z);return true}
