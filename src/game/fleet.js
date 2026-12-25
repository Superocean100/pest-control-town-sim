/* Truck wear and breakdowns, repair mini-games, techs loading up at the storage room, and the warning system. */

/* ---------- daily truck trouble ----------
   About a 30% chance each morning that one truck has a problem. Well-kept trucks (condition over 80) drop that to 20%,
   neglected ones (under 40) raise it to 45%. Driving wears trucks down; a dealer tune-up restores them. */
function truckDay(){var out="";CO.fleet.forEach(function(f){f.cond=Math.max(0,f.cond-1.5-(f.odo||0)/400);f.odo=0});
 if(CO.day<3)return out;
 var ok=CO.fleet.filter(function(f){return !f.prob});if(!ok.length)return out;
 var avg=0;ok.forEach(function(f){avg+=f.cond});avg/=ok.length;var ch=avg>80?.2:avg<40?.45:.3,rl=0;ok.forEach(function(f){rl+=(TRUCKS[f.t]&&TRUCKS[f.t].rel)||1});ch*=rl/ok.length;
 if(Math.random()<ch){var t=0;function wt(f){return (110-f.cond)*((TRUCKS[f.t]&&TRUCKS[f.t].rel)||1)}ok.forEach(function(f){t+=wt(f)});var r=Math.random()*t,f=ok[0];for(var i=0;i<ok.length;i++){r-=wt(ok[i]);if(r<=0){f=ok[i];break}}
  var k=R(TPK);f.prob=k;var i2=CO.fleet.indexOf(f);logEv("truck "+i2+" problem "+k);
  out=TPROB[k].e+" "+TRUCKS[f.t].n+" #"+(i2+1)+": <b>"+TPROB[k].n+"</b>. Walk up to it and tap REPAIR to fix it yourself, or pay the Truck dealer's mechanic."}
 return out}
function probCost(f){return TPROB[f.prob].cost}
/* mechanic: at the dealer, or called out anywhere for a $100 tow */
function mechFix(i,tow){var f=CO.fleet[i];if(!f||!f.prob)return;var c=probCost(f)+(tow?100:0);if(CO.money<c){toast("Not enough money");return}
 CO.money-=c;logEv("mechanic fixed "+f.prob+" truck "+i);f.prob=null;f.cond=Math.max(f.cond,70);fleetMarks();SFX.play("cash");toast("🔧 Mechanic fixed "+TRUCKS[f.t].n+" #"+(i+1));save();menu(tab)}
function tuneUp(i){var f=CO.fleet[i],c=tuneCost(f);if(!f||CO.money<c||f.cond>=99)return;CO.money-=c;f.cond=100;SFX.play("cash");toast("🛠️ Tune-up done: condition 100%");save();menu(tab)}
function tuneCost(f){return Math.round((100-f.cond)*4+40)}
function fleetMarks(){FL.forEach(function(g,i){if(g&&g.mk)g.mk.visible=!!CO.fleet[i].prob})}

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

/* ---------- techs ---------- */
/* Each morning techs walk from the storage room to their trucks, loading what today's stops need */
var TW=[];
function storageSpot(){for(var i=BASES.length-1;i>=0;i--)if(CO.bases[i])return BASEL[i].m;return HQM}
function morningLoad(){TW.forEach(function(w){sc.remove(w.g)});TW=[];CO.techLog=[];
 var PR0=techPairs(),trucks=PR0.map(function(p){return p.ti});if(!CO.staff.length||!trucks.length)return;
 var crew=PR0.map(function(p){return p.s}),need={};
 CO.cust.forEach(function(c){if(!due(c)||c.done||!c.job)return;c.job.list.forEach(function(it){if(it.done)return;var best=null,bt=99;for(var k in PE[it.p].ok){if(stockAll(k)>=20&&PE[it.p].ok[k]<bt){bt=PE[it.p].ok[k];best=k}}if(best)need[best]=(need[best]||0)+20})});
 var ti=0;Object.keys(need).forEach(function(k){var have=0;trucks.forEach(function(t){have+=countIn("tr"+t,k)});var want=need[k]-have,inSt=countIn("st",k);if(want<=0||inSt<=0)return;
  var mv=Math.min(want,inSt),t=trucks[ti++%crew.length],left=addItem({k:k,u:mv},["tr"+t]);useFrom(["st"],k,mv-left);
  if(mv-left>0)CO.techLog.push(crew[(ti-1)%crew.length].name+" loaded "+Math.round(mv-left)+" units of "+PRs[k].n)});
 var st=storageSpot();crew.forEach(function(s,j){var f=CO.fleet[trucks[j]],g=person(0xf2a900,sc,{job:"tech"});box(.5,.4,.4,0x9a6a3a,0,1.3,.4,g);
  g.position.set(st[0],0,st[1]);TW.push({g:g,a:[st[0],st[1]],b:[f.x,f.z],d:j*8})})}
function techTick(){if(!TW.length||afterHours())return;var t=CO.t-DAY0;TW.forEach(function(w){var k=Math.max(0,Math.min(1,(t-w.d)/45));
 w.g.visible=k<1&&t>=w.d-20;var x=w.a[0]+(w.b[0]-w.a[0])*k,z=w.a[1]+(w.b[1]-w.a[1])*k;w.g.position.set(x,0,z);w.g.rotation.y=Math.atan2(w.b[0]-w.a[0],w.b[1]-w.a[1]);w.g.children[2].rotation.x=Math.sin(t*3)*.4})}

/* ---------- techs who can't work because their truck is broken ---------- */
function techsIdle(){if(!CO.staff.length)return [];var on=techPairs().map(function(p){return p.s});return CO.staff.filter(function(s){return on.indexOf(s)<0})}
/* broken trucks the mechanic can reach, cheapest repair first */
function brokenTrucks(){return CO.fleet.map(function(f,i){return i}).filter(function(i){var f=CO.fleet[i];return f.prob&&TPROB[f.prob]&&f.on==null&&!(typeof isCar==="function"&&isCar(f.t))}).sort(function(a,b){return probCost(CO.fleet[a])-probCost(CO.fleet[b])})}
function mechAllList(){return brokenTrucks().slice(0,techsIdle().length)}
function mechAllCost(){return mechAllList().reduce(function(t,i){return t+probCost(CO.fleet[i])+100},0)}/* same price as calling the mechanic out to each one */
function mechAll(){var L=mechAllList(),c=mechAllCost();if(!L.length)return;if(CO.money<c){toast("Not enough money");return}
 CO.money-=c;L.forEach(function(i){var f=CO.fleet[i];logEv("mechanic fixed "+f.prob+" truck "+i);f.prob=null;f.cond=Math.max(f.cond,70)});fleetMarks();_wn=null;SFX.play("cash");toast("🔧 Mechanic fixed "+L.length+" truck"+(L.length>1?"s":"")+"."+(techsIdle().length?"":" Your techs can work today."));save()}
function mechAllBtn(b){var r=b.closest(".row"),sum=!!ui.querySelector(".daysum");mechAll();/* the day summary must stay open: it has the button that starts the day */
 if(!sum)menu(tab);else if(r)r.textContent=typeof coopGuest==="function"&&coopGuest()||!techsIdle().length||!brokenTrucks().length?"🔧 The mechanic is on it.":"👷 Some techs still have no working truck."}

/* automatic repairs (CO.autoMech, off unless you turn it on): each morning the mechanic fixes the trucks your techs need, cheapest first, as long as there's money */
function mechMorning(){var L=mechAllList();brokenTrucks().forEach(function(i){var u=CO.fleet[i].uid;if(L.indexOf(i)<0&&u!=null&&CO.staff.some(function(s){return s.tk===u}))L.push(i)});
 if(!CO.staff.length||!L.length)return "";var ok=[],no=0,sum=0;L.forEach(function(i){var f=CO.fleet[i],c=probCost(f)+100;if(CO.money<c){no++;return}CO.money-=c;sum+=c;logEv("morning repair "+f.prob+" truck "+i);ok.push(TRUCKS[f.t].n+" #"+(i+1));f.prob=null;f.cond=Math.max(f.cond,70)});
 fleetMarks();_wn=null;return (ok.length?"The mechanic fixed "+ok.join(", ")+" for "+money(sum)+". ":"")+(no?"Not enough money to fix "+no+" more.":"")}
function mechAutoSet(v){CO.autoMech=v?1:0;save();if(mode==="menu")menu(tab)}

/* ---------- warnings ---------- */
function warnings(){var w=[];
 CO.fleet.forEach(function(f,i){if(f.prob)w.push("🔧 "+TRUCKS[f.t].n+" #"+(i+1)+": "+TPROB[f.prob].n+". Tap REPAIR at the truck or pay the dealer's mechanic.");
  else if(f.cond<40)w.push("🛠️ "+TRUCKS[f.t].n+" #"+(i+1)+" is worn out ("+Math.round(f.cond)+"%). Get a tune-up at the Truck dealer.")});
 var idle=techsIdle();if(idle.length){var br=brokenTrucks(),nm=idle.slice(0,3).map(function(s){return s.name}).join(", ")+(idle.length>3?" +"+(idle.length-3)+" more":""),fx=Math.min(br.length,idle.length),cost=mechAllCost();
  w.unshift("👷 <b>"+nm+" can't work: no working truck.</b> "+(fx?(br.length===1?"1 truck is":br.length+" trucks are")+" broken down. ":"")+(idle.length>br.length?"You need "+(idle.length-br.length)+" more truck"+(idle.length-br.length>1?"s":"")+" for everyone to work. ":"")
   +(fx?'<div class="btnrow" style="margin-top:6px">'+btn("🔧 Send the mechanic to fix "+(fx>1?fx+" trucks":"it")+" · "+money(cost),CO.money>=cost,"mechAllBtn(this)",1)+"</div>":""))}
 if(CO.staff.length){var miss={};CO.cust.forEach(function(c){if(!due(c)||c.done||!c.job)return;c.job.list.forEach(function(it){if(it.done||PE[it.p].zone)return;
   var any=Object.keys(PE[it.p].ok).some(function(k){return stockAll(k)>=20});if(!any){var b=Object.keys(PE[it.p].ok).filter(canBuyP).sort(function(a,b2){return PE[it.p].ok[a]-PE[it.p].ok[b2]})[0];
    var m=miss[it.p]||(miss[it.p]={who:[],buy:b});if(m.who.indexOf(c.name)<0)m.who.push(c.name)}})});
  for(var p in miss){var m=miss[p],who=m.who.slice(0,2).join(", ")+(m.who.length>2?" +"+(m.who.length-2)+" more":"");
   w.push("📦 Techs have nothing in storage or trucks for "+PE[p].e+" "+PE[p].n.toLowerCase()+" ("+who+")."+(m.buy?" Buy "+PRs[m.buy].n+" and put it in storage or their truck.":" Needs a license."))}}
 return w}
function warnHtml(){var w=warnings();return w.length?`<div class="box warn"><h3>⚠️ Warnings (${w.length})</h3>${w.map(function(x){return `<div class="row" style="display:block">${x}</div>`}).join("")}</div>`:""}
