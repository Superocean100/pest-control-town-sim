/* Applying settings (split from settings.js, loads after it) */
/* ---------- applying settings ---------- */
var LAYC=[{id:"tr",n:"TREAT"},{id:"act",n:"ACT"},{id:"mb",n:"Menu"},{id:"mm",n:"Minimap"},{id:"bar",n:"Hotbar"},{id:"hud",n:"Money / time"},{id:"stick",n:"Joystick (fixed mode)"}];
function applyLay(){var L=OPT.lay||{};LAYC.forEach(function(c){var el=document.getElementById(c.id);if(!el)return;var o=L[c.id]||{};
  el.style.translate=((o.x||0)*(OPT.lefty?-1:1))+"px "+(o.y||0)+"px";el.style.scale=o.s||1});
 var b=document.body.classList;b.toggle("lefty",!!OPT.lefty);b.toggle("fixstk",!!OPT.fixStk);
 b.toggle("padon",OPT.ctl==="pad"||OPT.ctl==="auto"&&PADUSE);
 var st=document.getElementById("stick");if(st&&!joy){if(OPT.fixStk){st.style.left=st.style.top="";st.style.display="block"}else if(mode!=="layout")st.style.display="none"}
 var r=document.documentElement.style;r.setProperty("--hudA",OPT.hudA/100);r.setProperty("--uis",OPT.uiS/100)}
function applyGfx(){var d=window.devicePixelRatio||1,pr={low:1,med:Math.min(d,1.5),high:Math.min(d,2.5)}[OPT.gq]||Math.min(d,1.75);
 ren.setPixelRatio(pr);rs();var k=OPT.draw/100;sc.fog.near=50*k;sc.fog.far=170*k;cam.far=Math.max(230,sc.fog.far+60);cam.updateProjectionMatrix();
 var f=document.getElementById("fpsc");if(f)f.style.display=OPT.fps?"block":"none"}
function applyAll(){applyLay();applyGfx();SFX.vol()}
function setO(k,v,again){OPT[k]=v;saveOpt();applyAll();if(again)menu("Settings")}

