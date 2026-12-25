/* Gauges, rivals and nitrous (split from cars.js, loads after it) */
/* ---------- gauges: gear, revs and speed (as fast as the real car would be going) ---------- */
function carHud(){var e=document.getElementById("tach");if(!e)return;var f=mode==="play"&&carOn();if(!f){if(e.style.display!=="none")e.style.display="none";if(CARR.wh){CARR.wh=0;SFX.whine&&SFX.whine(0)}return}
 if(e.style.display!=="flex"){e.style.display="flex";e.innerHTML='<b class="tg"></b><span class="tkb"><i></i></span><span class="ts"></span>'}var S=carSpec(f),R=CARS[f.t].engine.redlineRpm,q=CARR.rpm/R,mph=Math.round(Math.abs(tv)*S.q*2.237);
 e.children[0].textContent=tv<-.4?"R":Math.abs(tv)<.3&&!(typeof DYN!=="undefined"&&DYN)?"N":CARR.g;var b=e.children[1].firstChild;b.style.width=Math.round(Math.min(1,q)*100)+"%";b.style.background=q>.9?"#e0533d":"#f2a900";e.children[2].textContent=(typeof DYN!=="undefined"&&DYN?Math.round(CARR.rpm)+" rpm":mph+" mph");
 if(CARS[f.t].engine.intake==="turbo"&&SFX.whine){SFX.whine(CARR.b*Math.max(0,q-.2));CARR.wh=1}}
/* first person: the driver's own seat */
(function(){var F0=camFP;camFP=function(){var f=carOn();if(!f)return F0();var c=CARS[f.t].camera,y=(pl.position.y||0)+c.y,s=Math.sin(f.h),k=Math.cos(f.h),x=f.x+s*c.z+k*c.x,z=f.z+k*c.z-s*c.x;cam.position.set(x,y,z);cam.lookAt(x+s*10,y-.25,z+k*10)}})();

/* racetrack rivals bring sports cars when you do: as quick as your car was new, plus part of what you've added since */
function carRival(f,I){var S=carSpec(f),B=carSpec({t:f.t,cx:{own:{},kit:"",up:{},tn:{}},cond:100}),q=.35,mix=function(a,b){return a+(b-a)*q},mu=mix(B.mu*(I.g<.9?B.dirt:1),S.mu*(I.g<.9?S.dirt:1));return{v:mix(B.top,S.top)*.99,c:(I.g<.9?9.6:13)*mu/1.2,a:5.8*mix(1,Math.pow(carPeaks(f,1).hp/CARS[f.t].engine.hp,.6))}}
function carRivalMesh(i){var k=CARK[(i+Math.floor(Math.random()*CARK.length))%CARK.length],K=CARS[k].kits,kt=K.length&&Math.random()<.6?K[Math.floor(Math.random()*K.length)].id:"",g=new T.Group();g.add(truckModel(k,RACECOL[i],kt+"|0"));sc.add(g);return g}

/* nitrous: a 60 hp shot that comes with some kits. Hold the button at full throttle above 2,500 rpm. The bottle lasts about 12 seconds
   and is refilled overnight, or for free at a tuning shop. */
var CNOS={car_fjord_pocus:"widebody"},NOSB=0,NOSK=0,NOSON=0,NOSL=12;
function carHasNos(f){return !!f&&isCar(f.t)&&!!CNOS[f.t]&&carX(f).kit===CNOS[f.t]}
function carNosLeft(f){var x=carX(f);return x.nd===CO.day?Math.max(0,1-(x.nu||0)):1}
function carNosTick(f,thr,h){NOSON=0;if(!(NOSB||NOSK||NOSP)||thr<.7||CARR.rpm<2500||!carHasNos(f))return 0;var l=carNosLeft(f);if(l<=0)return 0;var x=carX(f);if(x.nd!==CO.day){x.nd=CO.day;x.nu=0}x.nu=Math.min(1,x.nu+h/NOSL);NOSON=1;return Math.min(85,60*5252/CARR.rpm)}
function nosHud(dt){var e=document.getElementById("nosb");if(!e)return;var f=mode==="play"&&carOn(),on=f&&carHasNos(f);if(e.style.display!==(on?"flex":"none")){e.style.display=on?"flex":"none";if(!on)NOSB=0}if(!on)return;var l=carNosLeft(f);if(l<1&&Math.abs(tv)<1&&typeof tshNear==="function"&&tshNear(1)){carX(f).nu=0;toast("🧴 Nitrous bottle refilled");SFX.play("latch");l=1}
 e.firstChild.style.height=Math.round(l*100)+"%";e.classList.toggle("on",!!NOSON);if(NOSON){NOSS-=dt;if(NOSS<=0){NOSS=.32;SFX.blow&&SFX.blow(.45)}if(l<=0)toast("🧴 The nitrous bottle is empty. It's refilled overnight or at a tuning shop")}if(Math.abs(tv)<.1)NOSON=0}
var NOSS=0;
(function(){var e=document.getElementById("nosb");if(e){var up=function(){NOSB=0};e.addEventListener("pointerdown",function(v){v.preventDefault();NOSB=1;try{e.setPointerCapture(v.pointerId)}catch(x){}haptic("medium")});["pointerup","pointercancel","lostpointercapture"].forEach(function(n){e.addEventListener(n,up)});e.addEventListener("contextmenu",function(v){v.preventDefault()})}
 addEventListener("keydown",function(v){if(v.key&&v.key.toLowerCase()===keyOf("nos")&&!/INPUT|TEXTAREA/.test(v.target&&v.target.tagName||""))NOSK=1});addEventListener("keyup",function(v){if(v.key&&v.key.toLowerCase()===keyOf("nos"))NOSK=0});addEventListener("blur",function(){NOSB=NOSK=0})})();
