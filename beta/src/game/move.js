/* Jump and sprint (walking only).
   Jump: J key, X on a controller, or the ⤒ button. Sprint: hold Shift (or the controller's drift trigger), click the left stick,
   or tap 🏃 to switch it on until you stop. Sprinting uses stamina, which refills when you walk or stand. */
var JY=0,JV=0,JYP=0,SPRK=false,SPT=false,SPTM=0,SPTS=0,STAM=1,SPRNOW=false;
ACTS.push({id:"jump",n:"Jump",k:"j",b:2},{id:"sprint",n:"Sprint (switch on/off)",k:"",b:10});ACT.jump=ACTS[ACTS.length-2];ACT.sprint=ACTS[ACTS.length-1];
(function(){var d=ACT.drift;if(d)d.n="Handbrake / drift (hold, driving) · Sprint (hold, walking)"})();
function canJump(){return mode==="play"&&drv<0&&(typeof RIDE==="undefined"||RIDE<0)&&!PFL&&!ONST&&JY===0&&JV===0}
function doJump(){if(!canJump())return;JV=7.2;if(typeof SFX!=="undefined"&&SFX.play)try{SFX.play("step")}catch(e){}}
function sprintToggle(){if(drv>=0)return;SPT=!SPT;if(SPT&&STAM<.15){SPT=false;toast("😮‍💨 Catch your breath first.")}}
var DA0=doAct;doAct=function(a){if(a==="jump"){if(mode==="play")doJump();return}if(a==="sprint"){if(mode==="play")sprintToggle();return}return DA0(a)};
var HBD0=hbKeyDown,HBU0=hbKeyUp;hbKeyDown=function(){if(drv<0){SPRK=true;return}return HBD0()};hbKeyUp=function(){SPRK=false;if(drv<0)return;return HBU0()};
/* faster on foot while sprinting */
var TS0=toolSpeed;toolSpeed=function(){return TS0()*(SPRNOW?1.6:1)};
var JDT=1/60,MT0=moveTick;moveTick=function(dt){JDT=dt;pl.position.y-=JYP;JYP=0;
 var moving=drv<0&&((keys.w||keys.a||keys.s||keys.d)||(joy&&Math.hypot(joy.x,joy.y)>.2)||(PADV&&Math.hypot(PADV.x,PADV.y)>.2));
 var want=drv<0&&(SPRK||SPT||(typeof PADHV!=="undefined"&&PADHV>.5))&&moving;
 /* the sprint button stays on until you have moved and then stood still for a moment */
 if(SPT&&moving)SPTM=1;if(SPT&&!moving&&SPTM){SPTS+=dt;if(SPTS>.8){SPT=false;SPTM=0;SPTS=0}}else SPTS=0;if(!SPT)SPTM=0;
 SPRNOW=want&&STAM>0;if(SPRNOW){STAM=Math.max(0,STAM-.2*dt);if(STAM===0){SPT=false;toast("😮‍💨 Out of breath")}}else STAM=Math.min(1,STAM+(moving?.12:.25)*dt);
 if(drv>=0||(typeof RIDE!=="undefined"&&RIDE>=0)||PFL||ONST){JY=0;JV=0}
 return MT0(dt)};
var WS0=worldSnap;worldSnap=function(){WS0();if(JV!==0||JY>0){var dt=Math.min(.05,JDT);JV-=24*dt;JY+=JV*dt;if(JY<=0){JY=0;JV=0}}
 if(JY>0){pl.position.y+=JY;JYP=JY}};
/* touch buttons: only while walking; hidden when a controller is in use */
function moveBtns(){var j=document.getElementById("jmp"),s=document.getElementById("spr");if(!j)return;var on=mode==="play"&&drv<0&&(typeof RIDE==="undefined"||RIDE<0);
 j.style.display=s.style.display=on?"flex":"none";if(on){s.classList.toggle("on",SPRNOW||SPT);s.style.background="conic-gradient(#e0a020 "+Math.round(STAM*360)+"deg,#5a4a2a 0)"}}
setInterval(moveBtns,120);
(function(){var j=document.getElementById("jmp"),s=document.getElementById("spr");if(!j)return;
 j.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();doJump()});s.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();sprintToggle()})})();
