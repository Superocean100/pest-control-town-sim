/* Touch (iPhone) + keyboard input */
var zl=document.getElementById("zl"),zr=document.getElementById("zr"),cd=null;
function pd(el,fn){el.addEventListener("pointerdown",function(e){e.preventDefault();fn(e)},{passive:false})}
pd(zl,function(e){joy={id:e.pointerId,ox:e.clientX,oy:e.clientY,x:0,y:0};zl.setPointerCapture(e.pointerId)});
zl.addEventListener("pointermove",function(e){if(!joy||joy.id!==e.pointerId)return;var x=(e.clientX-joy.ox)/45,y=(e.clientY-joy.oy)/45,m=Math.hypot(x,y);if(m>1){x/=m;y/=m}joy.x=x;joy.y=y});
function ej(e){if(joy&&joy.id===e.pointerId)joy=null}zl.addEventListener("pointerup",ej);zl.addEventListener("pointercancel",ej);
pd(zr,function(e){cd={id:e.pointerId,x:e.clientX};zr.setPointerCapture(e.pointerId)});
zr.addEventListener("pointermove",function(e){if(!cd||cd.id!==e.pointerId)return;cy-=(e.clientX-cd.x)*.008;cd.x=e.clientX;dragT=2});
function ec(e){if(cd&&cd.id===e.pointerId)cd=null}zr.addEventListener("pointerup",ec);zr.addEventListener("pointercancel",ec);
var trb=document.getElementById("tr");pd(trb,function(e){treat=true;trb.className="cb on";trb.setPointerCapture(e.pointerId)});
function et(){treat=false;trb.className="cb"}trb.addEventListener("pointerup",et);trb.addEventListener("pointercancel",et);
pd(document.getElementById("act"),function(){act()});
pd(document.getElementById("mb"),function(){if(mode==="play")menu()});
addEventListener("keydown",function(e){var k=e.key.toLowerCase();keys[k]=true;if(k==="f")act();if(k==="m"&&mode==="play")menu();
 if(k>="1"&&k<="8"){var ks=PK.filter(function(x){return CO.unl[x]});if(ks[+k-1])sel=ks[+k-1]}if(k===" ")e.preventDefault()});
addEventListener("keyup",function(e){keys[e.key.toLowerCase()]=false});
/* iOS: stop pinch-zoom, double-tap zoom and rubber-band scrolling while playing */
["gesturestart","gesturechange"].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault()})});
document.addEventListener("touchmove",function(e){if(mode==="play")e.preventDefault()},{passive:false});
document.addEventListener("contextmenu",function(e){e.preventDefault()});
