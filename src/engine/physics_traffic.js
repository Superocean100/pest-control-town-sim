/* Traffic you can bump (split from physics.js, loads after it) */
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
