/* Menu keys, controller and frame rate (split from settings.js, loads after it) */
/* keys, mouse, controllers and wheels: src/ui/binds.js */
function doAct(a){
 if(mode==="layout"){if(a==="back")layDone();return}
 if(a==="back"){if(CAPT){CAPT=null;menu("Settings")}else if(mode==="menu"||mode==="title")uiBack();return}
 if(mode==="menu"){if(a==="menu"||a==="inv"&&tab==="Inventory"||a==="map"&&tab==="Map")resume();else if(a==="inv")menu("Inventory");else if(a==="map")menu("Map");else if(a==="prev"||a==="next")menuTab(a==="next"?1:-1);return}
 if(mode!=="play")return;
 if(a==="pump"){pumpBtn();return}if(a==="act")act();else if(a==="menu"){SFX.play("click");menu()}else if(a==="inv")menu("Inventory");else if(a==="map")menu("Map");
 else if(a==="prev"||a==="next"){var n=hotSize();selSlot(((CO.hand||0)+(a==="next"?1:-1)+n)%n)}}
function menuTab(d){var bs=[].slice.call(ui.querySelectorAll(".tabs:not(.sub) .b")).filter(function(b){return !b.classList.contains("x")}),i=bs.findIndex(function(b){return b.classList.contains("p")});
 var b=bs[(i+d+bs.length)%bs.length];if(b)b.click()}

/* ---------- game controller (Gamepad API: Xbox, PlayStation, MFi) ---------- */
var PADHV=0,PADV=null,PADT=false,PADP=[],PADUSE=false;
function pads(){try{return [].slice.call(navigator.getGamepads?navigator.getGamepads():[]).filter(function(p){return p&&p.connected})}catch(e){return []}}
function menuFocus(d){var bs=[].slice.call(ui.querySelectorAll("button:not([disabled]),input,textarea,.row.cli")),i=bs.indexOf(document.activeElement),b=bs[i<0?0:Math.max(0,Math.min(bs.length-1,i+d))];
 if(b){b.focus({preventScroll:true});b.scrollIntoView({block:"nearest"})}}
function padSeen(){if(!PADUSE){PADUSE=true;applyLay()}}
addEventListener("gamepadconnected",function(e){logEv("pad "+e.gamepad.id);if(OPT.ctl!=="touch"&&!isWheel(e.gamepad))toast("🎮 Controller connected");if(mode==="menu"&&tab==="Settings")menu("Settings")});
addEventListener("gamepaddisconnected",function(e){if(e.gamepad){delete PADST[e.gamepad.index+"|"+e.gamepad.id];if(PADI===e.gamepad.index)PADI=null}toast(e.gamepad&&isWheel(e.gamepad)?"🏎️ Wheel disconnected":"🎮 Controller disconnected");PADUSE=false;applyLay()});
document.addEventListener("pointerdown",function(e){if(PADUSE&&e.pointerType!=="mouse"){PADUSE=false;applyLay()}},{capture:true,passive:true});
function camTurn(a){cy-=a*OPT.sens/100*(OPT.inv?-1:1)}
function padRumble(ms,s){var p=padNow(0);try{if(p&&p.vibrationActuator&&OPT.vib)p.vibrationActuator.playEffect("dual-rumble",{duration:ms,strongMagnitude:s,weakMagnitude:s})}catch(e){}}

/* ---------- frame rate counter ---------- */
var FPSC={n:0,t:0};
function fpcTick(dt){if(!OPT.fps)return;FPSC.n++;FPSC.t+=dt;if(FPSC.t>=.5){var f=document.getElementById("fpsc");if(f)f.textContent=Math.round(FPSC.n/FPSC.t)+" fps";FPSC={n:0,t:0}}}
(function(){var f=document.createElement("div");f.id="fpsc";(document.getElementById("root")||document.body).appendChild(f)})();
applyAll();

/* the turn direction applies right away */
var AA9=applyAll;applyAll=function(){AA9.apply(this,arguments);if(typeof rs==="function")rs()};
