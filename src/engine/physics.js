/* Driving physics with planck.js (a JavaScript port of Box2D), seen from above: x stays x, z becomes y.
   Your truck is a real body with weight. Each axle has tire grip that can give out, so you can
   slide and drift (hold DRIFT for the handbrake, or floor it in a rear-wheel-drive truck).
   Walls, trees and props near you are streamed in as solid bodies, and so are nearby traffic cars:
   hit one and it gets shoved, spins or ends up in the grass, then drives itself back to its lane.
   Bodies use angle = -heading, so the body's +y is the truck's forward direction (sin h, cos h). */
var HBA=0,HBL=0,HBG=0,HBKT=0,HBS=0,PSCN=0,PW=null,PV=null,TB=null,TBI=-1,TBK="",PHSC={},PST=0,PCLA=null,LV=0,STEER=0,HB=false,HBK=false,HBT=false,TVL=0;
var PHIT=0,PHITB=null,DRS=0,DRT=0,DRC=0,DRMAX=0,DRSURF=1,SKT=0;
function physOn(){return typeof planck!=="undefined"}
function physInit(){if(PW||!physOn())return;PV=planck.Vec2;PW=new planck.World({gravity:PV(0,0)});
 PW.on("post-solve",function(c,imp){var a=c.getFixtureA().getBody(),b=c.getFixtureB().getBody(),n=imp.normalImpulses[0]||0;
  if(a===TB||b===TB){PHIT+=n;PHITB=a===TB?b:a}else if(TRB&&(a===TRB||b===TRB))PHIT+=n*.3;
  [a,b].forEach(function(o){var u=o.getUserData();if(u&&u.car&&n>1400*1.5)u.q.knock=Math.max(u.q.knock||0,n)})})}

/* bigger trucks have the bigger engines: top speed goes up with size and price; brands keep a small edge */
(function(){if(typeof TRUCKS==="undefined")return;var ks=Object.keys(TRUCKS).filter(function(k){return TRUCKS[k].m&&TRUCKS[k].price}),p0=1e9,p1=0;
 ks.forEach(function(k){p0=Math.min(p0,TRUCKS[k].price);p1=Math.max(p1,TRUCKS[k].price)});
 ks.forEach(function(k){var t=TRUCKS[k],fr=Math.sqrt(Math.max(0,(t.price-p0)/Math.max(1,p1-p0))),br=/^c[0-9]/.test(k)?.5:/^(dakar|r[0-9])/.test(k)?-.3:0;t.spd0=t.spd;t.spd=Math.round((14+5.5*fr+br)*10)/10})})();

/* the truck's weight: its own build (bigger trucks weigh more) plus what's loaded in it */
function truckMass(i){var f=CO.fleet[i],M=TRUCKS[f.t].m;return 1300+M.L*M.W*M.H*55+(TRUCKS[f.t].kg||0)*.35+(typeof truckKg==="function"?truckKg(i):0)}
function tireMu(){var easy=OPT&&OPT.drive==="easy";return (easy?2.3:1.3)*(typeof GRIP!=="undefined"?GRIP:1)*DRSURF}
function physTruck(i){physInit();var f=CO.fleet[i],key=i+":"+f.t;if(TB&&TBK===key)return TB;physDrop();
 var M=TRUCKS[f.t].m,m=truckMass(i);TB=PW.createBody({type:"dynamic",position:PV(f.x,f.z),angle:-f.h,linearDamping:.02,angularDamping:.6,bullet:true});
 TB.createFixture(planck.Box(M.W/2,M.L/2),{density:1,friction:.35,restitution:.12,filterCategoryBits:1,filterMaskBits:0xffff});TB.setMassData({mass:m,center:PV(0,0),I:m*(M.L*M.L+M.W*M.W)/12});
 TB.setLinearVelocity(PV(Math.sin(f.h)*tv,Math.cos(f.h)*tv));TBI=i;TBK=key;TB.mk=m;LV=0;STEER=0;return TB}
function physDrop(){trlDrop();if(TB&&PW)PW.destroyBody(TB);TB=null;TBI=-1;TBK="";LV=0;DRS=0;drHud(0)}

/* solid things near the truck: the same boxes the game already uses for walls, trees and props */
function physStatics(x,z){if(typeof clSync==="function")clSync();if(PCLA!==CL){for(var k in PHSC)PW.destroyBody(PHSC[k].b);PHSC={};PCLA=CL}
 PST++;var r=3,gx=Math.floor(x/16),gz=Math.floor(z/16);
 for(var a=gx-r;a<=gx+r;a++)for(var b=gz-r;b<=gz+r;b++){var cell=CLG[a*65536+b];if(!cell)continue;for(var i=0;i<cell.length;i++){var c=cell[i];if(!c.pid)c.pid=++PSCN;
   var e=PHSC[c.pid];if(e){e.s=PST;continue}if(c[2]<.05||c[3]<.05)continue;var bd=PW.createBody({position:PV(c[0],c[1])});bd.createFixture(planck.Box(c[2],c[3]),{friction:.4,restitution:.1,filterCategoryBits:2,filterMaskBits:0xffff});PHSC[c.pid]={b:bd,s:PST}}}
 /* your own parked trucks are solid too */
 if(OPT.parkSolid&&CO&&CO.fleet)CO.fleet.forEach(function(q,j){if(j===drv||q.on!=null||typeof RIDE!=="undefined"&&j===RIDE)return;if(Math.abs(q.x-x)>60||Math.abs(q.z-z)>60)return;var key="f"+j,M=TRUCKS[q.t].m,e=PHSC[key];
  if(e&&(Math.abs(e.x-q.x)>.05||Math.abs(e.z-q.z)>.05||e.h!==q.h||e.t!==q.t)){PW.destroyBody(e.b);e=null;delete PHSC[key]}
  if(e){e.s=PST;return}var bd=PW.createBody({position:PV(q.x,q.z),angle:-q.h});bd.createFixture(planck.Box(M.W/2,M.L/2),{friction:.4,restitution:.1,filterCategoryBits:2,filterMaskBits:0xffff});PHSC[key]={b:bd,s:PST,x:q.x,z:q.z,h:q.h,t:q.t}});
 trlStatics(x,z);
 for(var k in PHSC){if(PHSC[k].s!==PST){PW.destroyBody(PHSC[k].b);delete PHSC[k]}}}
function physAssist(){var a=OPT.assist||"auto";return a==="on"||(a==="auto"&&OPT.drive==="easy")}
/* hills: gravity pulls you down a slope (slower up, faster down, longer stops downhill) */
function physHill(f){if(!OPT.hills||typeof gH!=="function"||!TB)return;var fw=TB.getWorldVector(PV(0,1)),p=TB.getPosition(),d=2;
 var s=(gH(p.x+fw.x*d,p.y+fw.y*d)-gH(p.x-fw.x*d,p.y-fw.y*d))/(2*d);if(!isFinite(s)||Math.abs(s)<.004)return;s=Math.max(-.35,Math.min(.35,s));
 var F=-TB.mk*9.8*s;TB.applyForceToCenter(PV(fw.x*F,fw.y*F),true)}
/* a part-full tank sloshes: after a sharp turn the liquid keeps going and nudges the truck */
var SLO=0,SLV=0;
function physSlosh(h,f){if(!OPT.slosh||!TB)return;var lq=0,cap=0,TT=tankCaps(f);(f.tanks||[]).forEach(function(t,j){lq+=(t&&t.g)||0;cap+=TT[j]||0});if(lq<5){SLO=SLV=0;return}
 var fill=cap?lq/cap:.5,k=4*fill*(1-fill);if(k<.05)return;
 var fw=TB.getWorldVector(PV(0,1)),rt=PV(fw.y,-fw.x),v=TB.getLinearVelocity(),lat=(v.x*rt.x+v.y*rt.y),aLat=TB.getAngularVelocity()*(v.x*fw.x+v.y*fw.y);
 SLV+=(-aLat*.8-SLO*5)*h;SLV*=1-2.2*h;SLO+=SLV*h;var mL=lq*3.8,F=SLO*mL*14*k;TB.applyForceToCenter(PV(rt.x*F,rt.y*F),true)}

/* one step of tire forces: front axle steers, rear axle drives; each tire grips up to its limit and slides past it */
function tireStep(h,f,thr,st,max){var M=TRUCKS[f.t].m,m=TB.mk,a=M.L*.33,mu=tireMu(),N=m*9.8/2,fw=TB.getWorldVector(PV(0,1)),rt=PV(fw.y,-fw.x),v=TB.getLinearVelocity(),vF=v.x*fw.x+v.y*fw.y,sp=Math.abs(vF);
 var tgtS=st*.6/(1+sp/(OPT&&OPT.drive==="easy"?24:15));STEER+=(tgtS-STEER)*Math.min(1,9*h);
 var cs=Math.cos(STEER),sn=Math.sin(STEER),fd=PV(fw.x*cs-fw.y*sn,fw.x*sn+fw.y*cs),fl=PV(fd.y,-fd.x);
 /* engine and brakes: the stick or lever sets the speed you want; the truck gets there as fast as its weight and grip allow */
 var Fe=0,Fb=0,pw=(1-.25*Math.min(1,(m-2500)/9000))*(TRB?(TRUCKS[f.t].rig?1.5:1):1-.45*HAULF),bk=0;max*=1-.22*HAULF;
 if(Math.abs(thr)<.08){Fb=sp>.2?m*(sp>3?1.3:3):0}
 else{var tgt=thr>0?Math.pow(thr,1.6)*max:-Math.pow(-thr,1.6)*6,brk=(vF>.6&&thr<0)||(vF<-.6&&thr>0);
  if(brk){bk=1;Fb=m*14*(typeof WHI!=="undefined"&&WHI.on&&WHI.brk>.06&&vF>0?Math.max(.1,Math.pow(WHI.brk,1.25)):1)*(TRB?1:1-.4*HAULF)}else{var err=tgt-vF;if(err*Math.sign(tgt||1)>0)Fe=Math.sign(err)*Math.min(Math.abs(err)*m*3,m*(tgt<0?5:8.5*pw));else Fb=Math.min(Math.abs(err)*m*2,m*5)}}
 /* rear tires: drive force plus whatever grip is left for cornering (friction circle); the handbrake locks them */
 var mr=mu*(N+TNG),mf=mu*N,Flr=Fe,Flf=0;if(Fb){var bs=-Math.sign(vF)*Fb;Flr+=bs*.45;Flf=bs*.55}
 if(HB){Flr=Fe*(1-.4*HBA)-Math.sign(vF)*Math.min(mr*.22*HBA,Math.abs(vF)*m*2);if(HBA>.5)Flf=0}
 /* assists: anti-lock brakes and traction control keep some grip for steering */
 if(physAssist()&&!HB){var cap=.72;Flr=Math.max(-mr*cap,Math.min(mr*cap,Flr));Flf=Math.max(-mf*cap,Math.min(mf*cap,Flf))}
 Flr=Math.max(-mr,Math.min(mr,Flr));Flf=Math.max(-mf,Math.min(mf,Flf));
 var Lr=Math.sqrt(Math.max(0,mr*mr-Flr*Flr))*(1-.78*HBA),Lf=Math.sqrt(Math.max(0,mf*mf-Flf*Flf));
 var pf=TB.getWorldPoint(PV(0,a)),pr=TB.getWorldPoint(PV(0,-a)),vf=TB.getLinearVelocityFromWorldPoint(pf),vr=TB.getLinearVelocityFromWorldPoint(pr);
 var latf=vf.x*fl.x+vf.y*fl.y,latr=vr.x*rt.x+vr.y*rt.y,nf=-latf*m/2/h*.9,nr=-latr*m/2/h*.9,slipR=Math.abs(nr)>Lr*1.02;
 nf=Math.max(-Lf,Math.min(Lf,nf));nr=Math.max(-Lr,Math.min(Lr,nr));
 TB.applyForce(PV(fl.x*nf+fd.x*Flf,fl.y*nf+fd.y*Flf),pf,true);TB.applyForce(PV(rt.x*nr+fw.x*Flr,rt.y*nr+fw.y*Flr),pr,true);
 TB.applyForceToCenter(PV(-fw.x*vF*sp*m*.0016,-fw.y*vF*sp*m*.0016),true);
 return {bk:Math.max(bk,HB?HBA*.6:0),slipR:slipR&&sp>4,vF:vF,vL:v.x*rt.x+v.y*rt.y,pr:pr,rt:rt}}

/* called every frame while you drive; returns where the truck is now */
function physDrive(dt,f,thr,st,max){var b=physTruck(drv),pos=b.getPosition();
 /* something else moved the truck (a hill that's too steep, snow, a teleport): follow it */
 var ex=Math.hypot(pos.x-f.x,pos.y-f.z);if(ex>.05||Math.abs(Math.atan2(Math.sin(-b.getAngle()-f.h),Math.cos(-b.getAngle()-f.h)))>.02){b.setTransform(PV(f.x,f.z),-f.h);if(ex>3||tv===0)b.setLinearVelocity(PV(0,0));trlFollow(ex)}
 trlBody(f);
 if(TVL&&Math.abs(tv)<Math.abs(TVL)-.3){var k=Math.abs(tv)/Math.max(.01,Math.abs(TVL)),lv=b.getLinearVelocity();b.setLinearVelocity(PV(lv.x*k,lv.y*k));trlSlow(k)}
 hbTick(dt);HB=HBA>.02;DRSURF=typeof trackGrip==="function"?trackGrip(f.x,f.z):1;
 physStatics(f.x,f.z);
 var n=Math.min(5,Math.max(1,Math.ceil(dt*60))),h=dt/n,r;PHIT=0;PHITB=null;
 for(var i=0;i<n;i++){trafficPhys(h,f.x,f.z);r=tireStep(h,f,thr,st,max);physHill(f);physSlosh(h,f);trlStep(h,f,r);PW.step(h,TRB?14:8,TRB?8:3)}
 trlAfter();pos=b.getPosition();var vv=b.getLinearVelocity(),fw=b.getWorldVector(PV(0,1));tv=vv.x*fw.x+vv.y*fw.y;LV=vv.x*fw.y-vv.y*fw.x;tv=Math.max(-7,tv);TVL=tv;
 f.h=-b.getAngle();
 /* a crash: how hard you hit decides the damage */
 var dv=PHIT/b.mk;if(dv>3.5){haptic(dv>7?"medium":"light");f.cond=Math.max(0,f.cond-Math.min(6,dv*.25));SFX.play("thunk");if(dv>7)SFX.play("pop");if(typeof feelShake==="function")feelShake(Math.min(.7,dv*.06));if(typeof spillCheck==="function")spillCheck(drv,dv*2);if(DRS>0){toast("💥 Drift lost");DRS=0;DRT=0}}
 physDrift(dt,r,f);if(typeof raceTick==="function")raceTick(dt,pos.x,pos.y);
 var L=typeof LIM!=="undefined"?LIM:1e9;if(Math.abs(pos.x)>L||Math.abs(pos.y)>L){var cx=Math.max(-L,Math.min(L,pos.x)),cz=Math.max(-L,Math.min(L,pos.y));b.setTransform(PV(cx,cz),b.getAngle());b.setLinearVelocity(PV(0,0));tv=0;pos=b.getPosition()}
 return {x:pos.x,z:pos.y}}

/* drift points: slide sideways at speed and they add up; straighten out to bank them */
function physDrift(dt,r,f){var ang=Math.abs(Math.atan2(r.vL,Math.abs(r.vF)+.01)),on=r.slipR&&Math.abs(r.vF)>5&&ang>.18;
 if(on){DRT=0;DRS+=Math.abs(r.vL)*dt*12*(1+Math.min(2,ang))*(typeof raceDriftMult==="function"?raceDriftMult():1);drHud(DRS);SKT-=dt;if(SKT<=0){SKT=.04;skidMark(r.pr,r.rt,f)}}
 else if(DRS>0){DRT+=dt;if(DRT>.8){var s=Math.round(DRS);DRS=0;DRT=0;drHud(0);if(s>=60){DRC++;if(CO){CO.stats=CO.stats||{};CO.stats.drift=(CO.stats.drift||0)+s;if(s>(CO.stats.bestDrift||0)){CO.stats.bestDrift=s;toast("🌀 Drift: <b>"+s+"</b> points. New best!")}else toast("🌀 Drift: <b>"+s+"</b> points")}if(typeof addXP==="function")addXP(Math.min(15,Math.round(s/60)));if(typeof raceDriftBank==="function")raceDriftBank(s)}}}}
function drHud(s){var e=document.getElementById("drs");if(!e)return;if(s>0){e.style.display="block";e.textContent="🌀 DRIFT "+Math.round(s)}else e.style.display="none"}

/* tire marks and smoke (one mesh each, so they cost almost nothing to draw) */
var SKM=null,SKN=0,SMK=null,SMKD=[];
function skidInit(){if(SKM)return;var g=new T.PlaneGeometry(.35,.7);g.rotateX(-Math.PI/2);SKM=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x1c1c1c,transparent:true,opacity:.55,depthWrite:false}),360);SKM.count=0;SKM.frustumCulled=false;sc.add(SKM);
 var s=new T.SphereGeometry(.5,6,4);SMK=new T.InstancedMesh(s,new T.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.45,depthWrite:false}),40);SMK.count=40;SMK.frustumCulled=false;sc.add(SMK);for(var i=0;i<40;i++)SMKD.push({t:0,x:0,y:-50,z:0});}
var SKO=new T.Object3D();
function skidMark(pr,rt,f){skidInit();var M=TRUCKS[f.t].m,w=M.W*.42;[1,-1].forEach(function(e){var x=pr.x+rt.x*w*e,z=pr.y+rt.y*w*e,y=(typeof gH==="function"?gH(x,z):0)+.04;
  SKO.position.set(x,y,z);SKO.rotation.set(0,f.h,0);SKO.scale.set(1,1,1);SKO.updateMatrix();SKM.setMatrixAt(SKN%360,SKO.matrix);SKN++});SKM.count=Math.min(360,SKN);SKM.instanceMatrix.needsUpdate=true;
 var p=SMKD[SKN%40];p.t=1;p.x=pr.x;p.z=pr.y;p.y=.4}
function smokeTick(dt){if(!SMK)return;for(var i=0;i<SMKD.length;i++){var p=SMKD[i];if(p.t>0){p.t-=dt;p.y+=dt*.9}var s=p.t>0?.4+(1-p.t)*1.4:0;SKO.position.set(p.x,p.y,p.z);SKO.rotation.set(0,0,0);SKO.scale.set(s,s,s);SKO.updateMatrix();SMK.setMatrixAt(i,SKO.matrix)}SMK.instanceMatrix.needsUpdate=true}
function skidClear(){SKN=0;if(SKM)SKM.count=0}

/* the handbrake slider shows while you drive: pull the knob up for more, let go and it springs back to 0.
   Push the knob sideways while holding it to lock it at that level; tap it to unlock. */
function hbBtn(on){var e=document.getElementById("hb");if(e)e.style.display=on&&!(OPT&&OPT.ctl==="pad")?"block":"none";if(!on){HBTV=0;HBL=0;HBS=0;HBK=false;var k=document.getElementById("hb");if(k)k.classList.remove("lk")}}
(function(){var e=document.getElementById("hb");if(!e)return;var tr=e.querySelector(".hbtrack"),dn=false,x0=0,lk=false;
 function set(ev){var r=LR(tr),q=LP(ev),v=1-(q.y-r.top)/r.height;HBTV=Math.max(0,Math.min(1,v));if(q.x-x0>22&&!lk&&HBTV>.05){lk=true;e.classList.add("lk");haptic("light")}}
 e.addEventListener("pointerdown",function(ev){ev.preventDefault();if(lk){lk=false;e.classList.remove("lk");HBTV=0;return}dn=true;x0=LP(ev).x;e.setPointerCapture&&e.setPointerCapture(ev.pointerId);set(ev)});
 e.addEventListener("pointermove",function(ev){if(dn&&!lk)set(ev)});
 function up(){dn=false;if(!lk)HBTV=0}e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up)})();

/* ---------- traffic as physics bodies ----------
   Cars near you are solid and have weight. Normally each one is steered along its lane; when it
   gets hit hard it loses control (spins, slides, can end up in the grass), sits for a few seconds,
   then drives itself back onto its lane and carries on. Cars stuck behind it wait. */
function laneXZ(q){var x=q.a==="x"?q.p:q.c-q.l,z=q.a==="x"?q.c+q.l:q.p,h=q.a==="x"?(q.d>0?Math.PI/2:-Math.PI/2):(q.d>0?0:Math.PI);return {x:x,z:z,h:h}}
function carDrop(q){if(q.b&&PW)PW.destroyBody(q.b);q.b=null;q.st=0;q.rc=0}
function trafficPhys(dt,fx,fz){if(!physOn()||typeof cars==="undefined")return;physInit();dt=Math.max(dt,1/240);
 for(var i=0;i<cars.length;i++){var q=cars[i],t=laneXZ(q),bd=q.b,bp=bd?bd.getPosition():null,d=Math.hypot(t.x-fx,t.z-fz);
  if(!(d<45||(bd&&(q.st>0||q.rc)&&Math.hypot(bp.x-fx,bp.y-fz)<80))){if(bd)carDrop(q);continue}
  if(!bd){bd=q.b=PW.createBody({type:"dynamic",position:PV(t.x,t.z),angle:-t.h,linearDamping:.3,angularDamping:1.2});bd.createFixture(planck.Box(1,2.1),{density:1,friction:.45,restitution:.15,filterCategoryBits:4,filterMaskBits:1});
   var cm=q.s>=10?1900:1350;bd.setMassData({mass:cm,center:PV(0,0),I:cm*(17.6+4)/12});bd.setUserData({car:1,q:q});q.st=0;q.rc=0;bp=bd.getPosition()}
  var a=-bd.getAngle(),dx=t.x-bp.x,dz=t.z-bp.y,dist=Math.hypot(dx,dz),da=Math.atan2(Math.sin(t.h-a),Math.cos(t.h-a));
  if(!q.st&&!q.rc&&(q.knock||dist>1.4||Math.abs(da)>.45)){q.st=2.5+Math.random()*1.5;carMask(bd,0xffff);if(typeof haptic==="function"&&q.knock>4000)haptic("light")}q.knock=0;
  if(q.st>0){q.st-=dt;bd.setLinearDamping(1.1);bd.setAngularDamping(2);if(q.st<=0){q.st=0;q.rc=1;q.p=q.a==="x"?bp.x:bp.y}continue}
  /* the driver steers with forces, like a real car: it holds its lane but a heavier truck can still shove it */
  bd.setLinearDamping(.1);bd.setAngularDamping(.5);var m=bd.getMass(),I=bd.getInertia(),v=bd.getLinearVelocity(),w0=bd.getAngularVelocity(),tvx,tvz;
  if(q.rc){t=laneXZ(q);dx=t.x-bp.x;dz=t.z-bp.y;dist=Math.hypot(dx,dz)||1;var sp=Math.min(4,dist*1.2);tvx=dx/dist*sp;tvz=dz/dist*sp;if(dist<.4&&Math.abs(da)<.12){q.rc=0;carMask(bd,1)}}
  else{var lv=q.d*(q.v||0);tvx=q.a==="x"?lv:0;tvz=q.a==="x"?0:lv}
  var kp=q.rc?0:9,fx2=m*(kp*dx+5*(tvx-v.x)),fz2=m*(kp*dz+5*(tvz-v.y)),fm=Math.hypot(fx2,fz2),cap=m*9;if(fm>cap){fx2*=cap/fm;fz2*=cap/fm}
  bd.applyForceToCenter(PV(fx2,fz2),true);var tq=I*(-da*14-w0*6),tc=I*12;bd.applyTorque(Math.max(-tc,Math.min(tc,tq)),true)}}
/* on foot nothing else steps the world, so knocked cars keep sliding and recovering */
function trafficFoot(dt){if(!PW||drv>=0||typeof cars==="undefined")return;var any=false;for(var i=0;i<cars.length;i++)if(cars[i].b){any=true;break}if(!any)return;
 var n=Math.min(4,Math.max(1,Math.ceil(dt*60))),h=dt/n;for(var i=0;i<n;i++){trafficPhys(h,pl.position.x,pl.position.z);PW.step(h,6,2)}}

/* a car driving normally only bumps your truck; once it's knocked loose it also hits walls, props and other loose cars */
function carMask(bd,m){var fx=bd.getFixtureList();if(fx)fx.setFilterData({groupIndex:0,categoryBits:4,maskBits:m})}

/* handbrake amount 0-1 from the touch slider, the keyboard or a controller trigger.
   Keyboard: hold to build it up, let go and it eases off; tap again within a moment to lock it at that level (tap again to release). */
function hbTick(dt){var pad=typeof PADHV!=="undefined"?PADHV:0,k=0;
 if(HBK){HBKT+=dt;HBS=Math.min(1,HBS+dt*1.1);HBG=0}else if(HBS>0&&!HBL){HBG+=dt;if(HBG>.35){HBS=Math.max(0,HBS-dt*4)}}
 if(HBL&&!HBK)k=HBL;else k=HBS;
 HBA=Math.max(k,HBTV||0,pad);var e=document.getElementById("hbfill");if(e)e.style.height=Math.round(HBA*100)+"%"}
function hbKeyDown(){if(HBK)return;if(HBL){HBL=0;HBS=0;HBU=1;toast("🅿️ Handbrake released");return}HBK=true;HBPress=performance.now()}
function hbKeyUp(){if(HBU){HBU=0;return}if(!HBK)return;HBK=false;var held=(performance.now()-HBPress)/1000;
 if(held<.2&&HBLAST>.05&&performance.now()-HBREL<500){HBL=HBLAST;HBS=HBLAST;toast("🔒 Handbrake locked at "+Math.round(HBL*100)+"%. Tap again to release.");return}
 HBLAST=HBS;HBREL=performance.now();HBG=.0001}
var HBTV=0,HBU=0,HBPress=0,HBLAST=0,HBREL=0;
