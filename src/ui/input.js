/* Touch (iPhone) + keyboard input */
var zl=document.getElementById("zl"),zr=document.getElementById("zr"),cd=null;
function pd(el,fn){el.addEventListener("pointerdown",function(e){e.preventDefault();fn(e)},{passive:false})}
pd(zl,function(e){var q=LP(e);joy={id:e.pointerId,ox:q.x,oy:q.y,x:0,y:0};zl.setPointerCapture(e.pointerId);showStick(q.x,q.y)});
zl.addEventListener("pointermove",function(e){if(!joy||joy.id!==e.pointerId)return;var q=LP(e),x=(q.x-joy.ox)/45,y=(q.y-joy.oy)/45,m=Math.hypot(x,y);if(m>1){x/=m;y/=m}joy.x=x;joy.y=y;
 document.getElementById("knob").style.transform="translate("+(x*34)+"px,"+(y*34)+"px)"});
function ej(e){if(joy&&joy.id===e.pointerId){joy=null;document.getElementById("stick").style.display="none"}}zl.addEventListener("pointerup",ej);zl.addEventListener("pointercancel",ej);
function showStick(x,y){var s=document.getElementById("stick");s.style.display="block";s.style.left=(x-45)+"px";s.style.top=(y-45)+"px";document.getElementById("knob").style.transform=""}
pd(zr,function(e){cd={id:e.pointerId,x:LP(e).x};zr.setPointerCapture(e.pointerId)});
zr.addEventListener("pointermove",function(e){if(!cd||cd.id!==e.pointerId)return;var q=LP(e).x;cy-=(q-cd.x)*.008;cd.x=q;dragT=2});
function ec(e){if(cd&&cd.id===e.pointerId)cd=null}zr.addEventListener("pointerup",ec);zr.addEventListener("pointercancel",ec);
var trb=document.getElementById("tr");pd(trb,function(e){treat=true;trb.className="cb on";trb.setPointerCapture(e.pointerId)});
function et(){treat=false;trb.className="cb"}trb.addEventListener("pointerup",et);trb.addEventListener("pointercancel",et);
pd(document.getElementById("act"),function(){act()});
pd(document.getElementById("mb"),function(){if(mode==="play"){SFX.play("click");menu()}});
addEventListener("keydown",function(e){var k=e.key.toLowerCase();keys[k]=true;if(k==="f")act();if(k==="m"&&mode==="play")menu();if(k==="e"&&mode==="play")menu("Inventory");
 if(k>="1"&&k<="9"&&mode==="play")selSlot(+k-1);if(k===" ")e.preventDefault()});
addEventListener("keyup",function(e){keys[e.key.toLowerCase()]=false});
/* iOS: sound can only start after a tap */
["pointerdown","touchend","click","keydown"].forEach(function(n){document.addEventListener(n,function(){SFX.unlock()},{capture:true,passive:true})});
/* save when the app is closed or switched away from */
document.addEventListener("visibilitychange",function(){if(document.hidden){save();SFX.suspend();treat=false;joy=null}else SFX.resume()});
addEventListener("pagehide",save);
/* iOS: stop pinch-zoom, double-tap zoom and rubber-band scrolling while playing */
["gesturestart","gesturechange"].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault()})});
document.addEventListener("touchmove",function(e){if(mode==="play")e.preventDefault()},{passive:false});
document.addEventListener("contextmenu",function(e){e.preventDefault()});
