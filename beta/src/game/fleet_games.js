/* Repair mini-games (split from fleet.js, loads after it) */
/* ---------- repair mini-games (shown in the menu overlay) ---------- */
var MG=null;
function startFix(i){var f=CO.fleet[i];if(!f||!f.prob)return;mode="menu";SFX.spray(false);SFX.engine(0,false);
 MG={i:i,k:f.prob,g:TPROB[f.prob].g,step:0,tries:0,t0:performance.now(),v:0,dir:1,hits:0,miss:0,hold:false,order:null,raf:0};
 if(MG.g==="seq")MG.order=shuf5();if(MG.g==="cables")MG.order=[0,1,2,3].sort(rand);
 mgDraw();mgLoop()}
function shuf5(){return [1,2,3,4,5].sort(rand)}
function truckFixed(i){var f=CO.fleet[i];if(!f||!f.prob)return;f.prob=null;f.cond=Math.min(100,f.cond+10);CO.stats.fixes=(CO.stats.fixes||0)+1;addXP(15);fleetMarks();save()}
function mgEnd(ok){var f=CO.fleet[MG.i];cancelAnimationFrame(MG.raf);
 if(ok){var c0=f.cond;truckFixed(MG.i);if(coopGuest())f.cond=Math.min(100,c0+10);SFX.play("level");haptic("success");
  show(`<div class="box"><h2>🔧 Fixed!</h2><p>${TRUCKS[f.t].n} #${MG.i+1} is running again. +15 XP. Condition ${Math.round(f.cond)}%.</p><button class="b p w" onclick="MG=null;resume()">Back to work</button></div>`);save()}
 else{SFX.play("buzz");haptic("warn");show(`<div class="box"><h2>Not quite…</h2><p>${TPROB[MG.k].t}</p><button class="b p w" onclick="startFix(${MG.i})">Try again</button><button class="b w" onclick="MG=null;menu('Fleet')">Call a mechanic instead</button><button class="b w" onclick="MG=null;resume()">Later</button></div>`)}
 MG.done=1}
function mgTap(x){if(!MG||MG.done)return;var g=MG.g;SFX.play("click");
 if(g==="seq"){var want=MG.step%5+1;if(x===want){MG.step++;haptic("light");if(MG.step===5){MG.order=shuf5();toast("Tire swapped! Now tighten them: 1 → 5")}if(MG.step>=10)return mgEnd(true)}else{MG.step=Math.floor(MG.step/5)*5;MG.tries++;SFX.play("buzz");if(MG.tries>=3)return mgEnd(false)}}
 else if(g==="cables"){if(x===MG.step){MG.step++;haptic("light");if(MG.step>=4)return mgEnd(true)}else{MG.step=0;MG.tries++;SFX.play("buzz");toast("⚡ Spark! Start over: follow the order");if(MG.tries>=3)return mgEnd(false)}}
 else if(g==="mash"){MG.hits++;haptic("light");if(MG.hits>=22)return mgEnd(true)}
 else if(g==="timing"){if(MG.v>.42&&MG.v<.58){MG.hits++;haptic("light");if(MG.hits>=3)return mgEnd(true)}else{MG.miss++;SFX.play("buzz");if(MG.miss>=3)return mgEnd(false)}}
 mgDraw()}
function mgHold(on){if(!MG||MG.done||MG.g!=="fill")return;if(on){MG.hold=true;return}
 if(MG.hold){MG.hold=false;if(MG.v>=.7&&MG.v<=.85)return mgEnd(true);MG.tries++;SFX.play("buzz");toast(MG.v>.85?"Too much! It spilled. Drain and retry":"Not full enough");MG.v=0;if(MG.tries>=3)return mgEnd(false);mgDraw()}}
var CABLES=["🔴 Red clamp → DEAD battery +","🔴 Red clamp → GOOD battery +","⚫ Black clamp → GOOD battery −","⚫ Black clamp → bare metal on the dead truck"];
function mgDraw(){if(!MG||MG.done)return;var P=TPROB[MG.k],f=CO.fleet[MG.i],el=(performance.now()-MG.t0)/1000,h=`<div class="box mg"><h2>${P.e} ${P.n}</h2><div class="m">${TRUCKS[f.t].n} #${MG.i+1} · ${P.t}</div>`;
 if(MG.g==="seq"){var ph=MG.step<5?"Loosen":"Tighten",want=MG.step%5+1;h+=`<p><b>${ph}</b> the lug nuts in number order. Next: <b>${want}</b></p><div class="wheel">`;
  MG.order.forEach(function(n,i){var a=-Math.PI/2+i*2*Math.PI/5,x=50+34*Math.cos(a),y=50+34*Math.sin(a),done=n<want;h+=`<button class="nut${done?" ok":""}" style="left:${x}%;top:${y}%" onpointerdown="mgTap(${n})">${n}</button>`});h+=`</div>`}
 else if(MG.g==="cables"){h+=`<p>Connect in this order (step ${MG.step+1}/4):</p><ol class="m">${CABLES.map(function(c,i){return `<li${i<MG.step?" style='text-decoration:line-through'":""}>${c}</li>`}).join("")}</ol><div class="btngrid">`;
  MG.order.forEach(function(i){h+=`<button class="b${i<MG.step?" p":""}" onpointerdown="mgTap(${i})">${CABLES[i].split("→")[1]}</button>`});h+=`</div>`}
 else if(MG.g==="fill"){h+=`<p>Hold to pour coolant. Let go in the <b style="color:#2f9d4a">green band</b>.</p><div class="tankg"><i id="mgv" style="height:${MG.v*100}%"></i><b></b></div><button class="b p w big" onpointerdown="mgHold(true)" onpointerup="mgHold(false)" onpointerleave="mgHold(false)">HOLD TO POUR</button>`}
 else if(MG.g==="mash"){var left=Math.max(0,7-el);h+=`<p>Pump the hand primer as fast as you can! <b>${MG.hits}/22</b> · ${left.toFixed(1)}s</p>${bar(MG.hits/22,"#4aa3ff")}<button class="b p w big" onpointerdown="mgTap(0)">PUMP!</button>`}
 else if(MG.g==="timing"){h+=`<p>Tap when the needle is in the green. Hits <b>${MG.hits}/3</b> · misses ${MG.miss}/3</p><div class="tim"><b></b><i id="mgv" style="left:${MG.v*100}%"></i></div><button class="b p w big" onpointerdown="mgTap(0)">NOW!</button>`}
 h+=`<button class="b w" onclick="MG.done=1;cancelAnimationFrame(MG.raf);MG=null;resume()">Give up for now</button></div>`;show(h)
 /* sideways phones: instructions on the left, the game itself on the right */
 var bx=ui.querySelector(".mg");if(bx){var L=document.createElement("div"),G=document.createElement("div");L.className="mgl";G.className="mgr";
  [].slice.call(bx.children).forEach(function(e){(e.matches(".wheel,.btngrid,.tankg,.tim,button.big,.g")?G:L).appendChild(e)});bx.appendChild(L);bx.appendChild(G)}}
function mgLoop(){if(!MG||MG.done)return;var el=(performance.now()-MG.t0)/1000;
 if(MG.g==="fill"&&MG.hold){MG.v=Math.min(1.05,MG.v+.006+MG.v*.012);var e=document.getElementById("mgv");if(e)e.style.height=Math.min(100,MG.v*100)+"%";if(MG.v>=1.05){MG.hold=false;mgHold(false)}}
 if(MG.g==="timing"){MG.v+=MG.dir*(.011+MG.hits*.004);if(MG.v>1){MG.v=1;MG.dir=-1}if(MG.v<0){MG.v=0;MG.dir=1}var e2=document.getElementById("mgv");if(e2)e2.style.left=MG.v*100+"%"}
 if(MG.g==="mash"&&el>7)return mgEnd(false);
 if(MG.g==="mash"&&Math.floor(el*10)!==MG._d){MG._d=Math.floor(el*10);mgDraw()}
 MG.raf=requestAnimationFrame(mgLoop)}

