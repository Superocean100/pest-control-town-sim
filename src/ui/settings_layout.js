/* Moving the on-screen buttons (split from settings.js, loads after it) */
/* ---------- layout editor ---------- */
var LAYSEL=null,LAYD=null;
function layEdit(){mode="layout";ui.classList.remove("ttl"),ui.style.display="none";document.body.classList.add("lay");LAYSEL=null;
 var p=document.getElementById("layp");if(!p){p=document.createElement("div");p.id="layp";(document.getElementById("root")||document.body).appendChild(p)}layPanel();}
function layPanel(){var p=document.getElementById("layp"),c=LAYSEL&&LAYC.filter(function(x){return x.id===LAYSEL})[0],o=c&&((OPT.lay||{})[c.id]||{});
 p.innerHTML=`<b>✏️ Edit layout</b> <span class="m">Drag a control to move it.</span>`+(c?`<div class="lrow">${c.n}: <button class="b sm" onclick="layS(-.1)">− smaller</button><b>${Math.round((o.s||1)*100)}%</b><button class="b sm" onclick="layS(.1)">+ bigger</button><button class="b sm" onclick="layR()">Reset</button></div>`:`<div class="lrow m">Tap a control to resize it.</div>`)
  +`<div class="lrow"><button class="b" onclick="OPT.lay={};saveOpt();applyLay();layPanel()">Reset all</button><button class="b p" onclick="layDone()">✔ Done</button></div>`;
 document.querySelectorAll(".laysel").forEach(function(e){e.classList.remove("laysel")});if(c)document.getElementById(c.id).classList.add("laysel")}
function layGet(id){OPT.lay=OPT.lay||{};return OPT.lay[id]=OPT.lay[id]||{x:0,y:0,s:1}}
function layS(d){var o=layGet(LAYSEL);o.s=Math.max(.6,Math.min(1.8,Math.round(((o.s||1)+d)*10)/10));saveOpt();applyLay();layPanel()}
function layR(){delete OPT.lay[LAYSEL];saveOpt();applyLay();layPanel()}
function layDone(){document.body.classList.remove("lay");var p=document.getElementById("layp");if(p)p.remove();LAYSEL=null;
 document.querySelectorAll(".laysel").forEach(function(e){e.classList.remove("laysel")});if(!OPT.fixStk)document.getElementById("stick").style.display="none";saveOpt();menu("Settings")}
document.addEventListener("pointerdown",function(e){if(mode!=="layout")return;if(e.target.closest&&e.target.closest("#layp"))return;
 var hit=null;LAYC.forEach(function(c){var el=document.getElementById(c.id);if(el&&(el===e.target||el.contains(e.target)))hit=c.id});
 if(!hit){var best=1e12;LAYC.forEach(function(c){var el=document.getElementById(c.id);if(!el)return;var r=el.getBoundingClientRect(),ar=r.width*r.height;
  if(ar>0&&ar<best&&e.clientX>=r.left-8&&e.clientX<=r.right+8&&e.clientY>=r.top-8&&e.clientY<=r.bottom+8){best=ar;hit=c.id}})}
 e.preventDefault();e.stopImmediatePropagation();if(!hit)return;LAYSEL=hit;var q=LP(e),o=layGet(hit);LAYD={id:e.pointerId,x:q.x,y:q.y,ox:o.x,oy:o.y};layPanel()},{capture:true,passive:false});
document.addEventListener("pointermove",function(e){if(mode!=="layout"||!LAYD||LAYD.id!==e.pointerId)return;e.preventDefault();e.stopImmediatePropagation();
 var q=LP(e),o=layGet(LAYSEL),m=OPT.lefty?-1:1;o.x=Math.round(LAYD.ox+(q.x-LAYD.x)*m);o.y=Math.round(LAYD.oy+(q.y-LAYD.y));applyLay()},{capture:true,passive:false});
document.addEventListener("pointerup",function(e){if(mode!=="layout"||!LAYD)return;LAYD=null;saveOpt();e.stopImmediatePropagation()},{capture:true});

