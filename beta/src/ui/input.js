/* Touch (iPhone) + keyboard input */
var zl=document.getElementById("zl"),zr=document.getElementById("zr"),cd=null;
function pd(el,fn){el.addEventListener("pointerdown",function(e){e.preventDefault();fn(e)},{passive:false})}
pd(zl,function(e){var q=LP(e);if(OPT.fixStk){var r=document.getElementById("stick").getBoundingClientRect(),c={clientX:r.left+r.width/2,clientY:r.top+r.height/2};q=LP(c)}
 joy={id:e.pointerId,ox:q.x,oy:q.y,x:0,y:0};zl.setPointerCapture(e.pointerId);if(!OPT.fixStk)showStick(q.x,q.y)});
zl.addEventListener("pointermove",function(e){if(!joy||joy.id!==e.pointerId)return;var q=LP(e),x=(q.x-joy.ox)/45,y=(q.y-joy.oy)/45,m=Math.hypot(x,y);if(m>1){x/=m;y/=m}joy.x=x;joy.y=y;
 if(drv>=0){/* steering wheel: only sideways counts, the wheel turns up to 120 degrees */joy.x=Math.max(-1,Math.min(1,(q.x-joy.ox)/45));joy.y=0;document.getElementById("knob").style.transform="rotate("+(joy.x*120)+"deg)"}
 else document.getElementById("knob").style.transform="translate("+(x*34)+"px,"+(y*34)+"px)"});
function ej(e){if(joy&&joy.id===e.pointerId){joy=null;document.getElementById("knob").style.transform="";if(!OPT.fixStk)document.getElementById("stick").style.display="none"}}zl.addEventListener("pointerup",ej);zl.addEventListener("pointercancel",ej);
function showStick(x,y){var s=document.getElementById("stick");s.style.display="block";s.style.left=(x-45)+"px";s.style.top=(y-45)+"px";document.getElementById("knob").style.transform=""}
pd(zr,function(e){cd={id:e.pointerId,x:LP(e).x};zr.setPointerCapture(e.pointerId)});
zr.addEventListener("pointermove",function(e){if(!cd||cd.id!==e.pointerId)return;var q=LP(e).x;camTurn((q-cd.x)*.008);cd.x=q;dragT=2});
function ec(e){if(cd&&cd.id===e.pointerId)cd=null}zr.addEventListener("pointerup",ec);zr.addEventListener("pointercancel",ec);
var trb=document.getElementById("tr");pd(trb,function(e){treat=true;trb.className="cb on";trb.setPointerCapture(e.pointerId)});
function et(){treat=false;trb.className="cb"}trb.addEventListener("pointerup",et);trb.addEventListener("pointercancel",et);
pd(document.getElementById("act"),function(){act()});
/* tap the minimap to open the big map centred on you */
pd(document.getElementById("mm"),function(){if(mode==="play"){SFX.play("click");MAPV={cx:pl.position.x,cz:pl.position.z,z:3};menu("Map")}});
pd(document.getElementById("mb"),function(){if(mode==="play"){SFX.play("click");menu()}});
/* keys go through the remappable key map in src/ui/settings.js */
addEventListener("keydown",function(e){keyDown(e)});addEventListener("keyup",function(e){keyUp(e)});
addEventListener("blur",function(){keys={}});
/* iOS: sound can only start after a tap */
["pointerdown","touchend","click","keydown"].forEach(function(n){document.addEventListener(n,function(){SFX.unlock()},{capture:true,passive:true})});
/* save when the app is closed or switched away from */
document.addEventListener("visibilitychange",function(){if(document.hidden){save();SFX.suspend();treat=false;joy=null}else{if(SFX.wake)SFX.wake();else SFX.resume()}});
addEventListener("pagehide",save);
/* iOS: stop pinch-zoom, double-tap zoom and rubber-band scrolling while playing */
["gesturestart","gesturechange"].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault()})});
document.addEventListener("touchmove",function(e){if(mode==="play")e.preventDefault()},{passive:false});
document.addEventListener("contextmenu",function(e){e.preventDefault()});

/* throttle lever: drag up for more speed, down past the notch for reverse. It stays where you let go. */
var LEV=0;(function(){var tl=document.getElementById("thtrack");if(!tl)return;var id=null;
 function at(e){var r=tl.getBoundingClientRect(),y=(e.clientY-r.top)/r.height;/* top 0 → 1.0, notch at 78% → 0, bottom → -0.35 */
  var v=y<=.78?(.78-y)/.78:-(y-.78)/.22*.35;v=Math.max(-.35,Math.min(1,v));if(Math.abs(v)<.05)v=0;LEV=v;levDraw()}
 tl.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();id=e.pointerId;tl.setPointerCapture(id);at(e)});
 tl.addEventListener("pointermove",function(e){if(e.pointerId===id)at(e)});
 function up(e){if(e.pointerId===id){id=null;if(LEV!==0&&Math.abs(LEV)<.08){LEV=0;levDraw()}}}tl.addEventListener("pointerup",up);tl.addEventListener("pointercancel",up)})();
function levDraw(){var k=document.getElementById("thknob"),f=document.getElementById("thfill");if(!k)return;var y=LEV>=0?.78-LEV*.78:.78+(-LEV/.35)*.22;k.style.top=(y*100)+"%";
 f.style.top=(Math.min(y,.78)*100)+"%";f.style.height=(Math.abs(y-.78)*100)+"%";f.style.background=LEV<0?"#ff8a65":"#7ee08a"}
function levReset(){LEV=0;levDraw()}
