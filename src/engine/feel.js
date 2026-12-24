/* Driving feel: truck lean, swinging trailers, crash shake, engine gears. All looks/sound except the trailer,
   which can jackknife. Each part has its own switch in Settings > Driving. */
var FEEL={i:-1,pr:0,rr:0,ltv:0,lh:0,lx:0,lz:0,th:null,jk:0},SHK=0;
function feelTick(dt,i,f,g){if(!g||dt<=0)return;var F=FEEL;if(F.i!==i){F.i=i;F.ltv=tv;F.lh=f.h;F.th=null;F.lx=f.x;F.lz=f.z;F.pr=F.rr=0}
 var yaw=Math.atan2(Math.sin(f.h-F.lh),Math.cos(f.h-F.lh))/dt,aLong=(tv-F.ltv)/dt,aLat=tv*yaw;if(!isFinite(aLong))aLong=0;if(!isFinite(aLat))aLat=0;
 aLong=Math.max(-14,Math.min(14,aLong));aLat=Math.max(-14,Math.min(14,aLat));
 /* body lean: tall, heavy trucks lean more */
 var M=TRUCKS[f.t].m,soft=Math.min(1.6,.6+(M.H||2)*.25+(typeof truckKg==="function"?truckKg(i)/4000:0));
 var tp=OPT.lean?-aLong*.006*soft:0,tr=OPT.lean?aLat*.008*soft:0;F.pr+=(tp-F.pr)*Math.min(1,6*dt);F.rr+=(tr-F.rr)*Math.min(1,5*dt);
 if(g.rotation.order!=="YXZ")g.rotation.order="YXZ";g.rotation.x=Math.max(-.07,Math.min(.07,F.pr));g.rotation.z=Math.max(-.09,Math.min(.09,F.rr));
 /* trailer: hinged at the hitch, follows the truck like a real one (and goes the wrong way if you reverse carelessly) */
 if(g.trlM){var hz=-M.L/2-.6;if(!g.trlP||g.trlP.children[0]!==g.trlM){var pv=new T.Group();pv.position.set(0,0,hz);g.remove(g.trlM);g.trlM.position.set(0,0,-hz);pv.add(g.trlM);g.add(pv);if(g.trlP)g.remove(g.trlP);g.trlP=pv;F.th=null}
  var moved=Math.hypot(f.x-F.lx,f.z-F.lz);if(F.th==null||moved>6)F.th=f.h;
  if(OPT.sway){var Lt=(f.trl&&f.trl.t==="util"?2.4:f.trl&&f.trl.t==="land"?3.6:4.2)/2+1.1,rel=Math.atan2(Math.sin(f.h-F.th),Math.cos(f.h-F.th));
   F.th+=tv/Lt*Math.sin(rel)*dt;/* hard braking while turning shoves the trailer round */if(aLong<-6&&Math.abs(rel)>.15)F.th-=Math.sign(rel)*(-aLong-6)*.02*dt;
   rel=Math.atan2(Math.sin(f.h-F.th),Math.cos(f.h-F.th));if(Math.abs(rel)>1.25){rel=Math.sign(rel)*1.25;F.th=f.h-rel;if(!F.jk){F.jk=1;toast("⚠️ Jackknifed! Pull forward to straighten the trailer.");haptic("medium");SFX.play("thunk");if(Math.abs(tv)>3)tv*=.4}}else if(Math.abs(rel)<.6)F.jk=0;
   g.trlP.rotation.y=-rel}else{F.th=f.h;g.trlP.rotation.y=0}}
 F.ltv=tv;F.lh=f.h;F.lx=f.x;F.lz=f.z}
function feelReset(){FEEL.i=-1}
/* a jolt for the camera; Reduce motion or Camera shake off turns it off */
function feelShake(s){if(OPT.shake&&!OPT.rm)SHK=Math.min(.7,Math.max(SHK,s))}
function feelCam(dt){if(SHK<=0)return;var a=SHK*SHK;cam.position.x+=(Math.random()-.5)*a;cam.position.y+=(Math.random()-.5)*a*.6;cam.position.z+=(Math.random()-.5)*a;SHK=Math.max(0,SHK-dt*1.8)}
/* engine note: rises through each gear and drops on the shift (or one smooth tone) */
var GEARS=[0,3.5,7,11,15.5,20,99];
function engRpm(sp){sp=Math.abs(sp);if(OPT.engS==="smooth")return {f:38+sp*4.5,sh:0};var g=1;while(g<GEARS.length-1&&sp>GEARS[g])g++;var lo=GEARS[g-1],hi=Math.min(GEARS[g],lo+6),fr=Math.min(1,(sp-lo)/Math.max(1,hi-lo));
 var sh=g!==engRpm.g;engRpm.g=g;return {f:42+fr*62+g*3,sh:sh&&sp>1}}
