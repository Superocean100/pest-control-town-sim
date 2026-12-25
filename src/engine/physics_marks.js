/* Drift points, tire marks and the handbrake slider (split from physics.js, loads after it) */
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

