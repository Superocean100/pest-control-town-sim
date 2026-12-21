/* In-game phone + office + shop menus (plain DOM, only rebuilt when opened) */
var ui=document.getElementById("ui");
function show(h){ui.innerHTML=h;ui.style.display="block"}
function resume(){ui.style.display="none";mode="play"}
function btn(l,on,fn,p){return `<button class="b${p?" p":""}" ${on?"":"disabled"} onclick="${fn}">${l}</button>`}
function row(a,b){return `<div class="row"><span>${a}</span><span>${b}</span></div>`}
function menu(t){mode="menu";tab=t||tab;var tabs=["Map","Jobs","Fleet","Co.","Debug"];if(nearM(HQM))tabs.push("Office");if(nearM(SUPM))tabs.push("Shop");if(tabs.indexOf(tab)<0)tab="Map";
 var h=`<div class="top"><span>Day ${CO.day} · ${fmt(CO.t)}</span><span>💵 $${Math.round(CO.money)} · ⭐ ${CO.rep}</span></div><div class="tabs">`;
 tabs.forEach(function(x){h+=`<button class="b${x===tab?" p":""}" onclick="menu('${x}')">${x}</button>`});h+=`<button class="b" onclick="resume()">✖ Close</button></div>`;
 h+=(TABS[tab]||TABS.Map)();show(h);if(tab==="Map")drawMap(document.getElementById("fm"),320)}
var TABS={
Map:function(){return `<div class="box"><canvas id="fm" width="320" height="320" style="width:100%;border-radius:10px"></canvas><p class="m">Red = due today · Blue = customer · Green = yours · Grey = available · ★ = GPS</p></div>`},
Jobs:function(){var d=CO.cust.filter(function(c){return due(c)&&!c.done}),u=CO.cust.filter(function(c){return !due(c)||c.done}),e=EVT[CO.evt];
 return `<div class="box"><h3>📰 ${e.n}</h3><div class="m">${e.t}</div></div><div class="box"><h3>Due today</h3>`+(d.map(function(c){var L=LOTS[c.lot];return `<div class="row"><span>${em(c)} ${c.name}<br><span class="m">${lotDist(L)} · $${c.price} · ${plan(c.plan)}</span></span>${btn("GPS",1,`gps('${c.id}')`)}</div>`}).join("")||`<div class="m">Nothing due.</div>`)
 +`</div><button class="b w" onclick="endDay()">😴 End day now</button><div class="box"><h3>Upcoming</h3>`+(u.map(function(c){return row(em(c)+" "+c.name,`<span class="m">Day ${c.next}</span>`)}).join("")||`<div class="m">None</div>`)+`</div>`},
Fleet:function(){return CO.fleet.map(function(f,i){var T0=TRUCKS[f.t],sw=PAINT.map(function(c,pi){return `<button class="sw" ${CO.money<150?"disabled":""} style="background:#${c.toString(16).padStart(6,"0")}" onclick="paintTruck(${i},${pi})"></button>`}).join("");
  return `<div class="box"><h3>🚚 ${T0.n} #${i+1}</h3><div class="m">Storage ${Math.round(tstock(i))}/${T0.cap} · top speed ${T0.spd}</div>`
  +PK.filter(function(k){return CO.unl[k]}).map(function(k){return row(PRs[k].n,Math.round(f.stock[k]))}).join("")+`<div class="m" style="margin-top:6px">Paint ($150)</div>${sw}</div>`}).join("")
 +`<div class="box"><div class="m">Walk up to a truck to reload your sprayer. Park near the Supply Store to restock it.</div></div>`},
"Co.":function(){var own=Object.keys(CO.owned);
 return `<div class="box"><h3>Company</h3>`+row("Technicians",CO.staff+" (working: "+Math.min(CO.staff,CO.fleet.length)+")")+row("Trucks",CO.fleet.length+"/8")+row("Reputation",CO.rep)+row("Jobs done",CO.stats.jobs)+row("Total earned","$"+CO.stats.earned)+((CO.debt||0)>0?row("Loan debt","$"+CO.debt):"")+row("Daily wages","−$"+60*CO.staff)+row("Daily rent income","+$"+rent())
 +`<p class="m">Techs need a truck each. They service up to 2 due customers per day for 80% pay.</p></div><div class="box"><h3>My properties</h3>`
 +(own.map(function(i){var L=LOTS[i],sw=CLRS.map(function(c,ci){return `<button class="sw" ${CO.money<100?"disabled":""} style="background:#${c.toString(16).padStart(6,"0")}" onclick="paintLot(${i},${ci})"></button>`}).join("");
  return `<div class="row" style="display:block">${lotEmoji(L)} <b>${lotTitle(L)}</b> <span class="m">${lotDist(L)} · +$${Math.round(lotBuy(L)*.012)}/day</span><div class="m">Repaint walls ($100)</div>${sw}</div>`}).join("")||`<div class="m">You don’t own any yet. Buy one at the Office.</div>`)+`</div>`},
Debug:function(){return `<div class="box"><h3>Debug log</h3><div class="m">Tap Copy or Share, then paste it to Claude.</div><div style="display:flex;gap:6px;margin:8px 0">${btn("📋 Copy",1,"copyLog()",1)}${btn("📤 Share",1,"shareLog()")}${btn("Refresh",1,"menu('Debug')")}</div><textarea id="logta" readonly style="width:100%;height:46vh;font:11px monospace;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:8px">${logReport().replace(/</g,"&lt;")}</textarea></div>`},
Office:function(){var h=`<div class="box"><h3>New leads</h3>`+(CO.leads.map(function(l,i){return `<div class="row"><span>${em(l)} ${l.name}<br><span class="m">${lotDist(LOTS[l.lot])} · ${plan(l.plan)} · $${l.price}</span></span>${btn("Accept",1,`acc(${i})`,1)}</div>`}).join("")||`<div class="m">No leads today.</div>`)+`</div>`;
 h+=`<div class="box"><h3>Bank</h3><div class="row"><span>Emergency loan<br><span class="m">+$500 now · repay $550 at $60/day · only when under $300</span></span>${btn("Borrow",(CO.debt||0)===0&&CO.money<300,"loan()")}</div>`+((CO.debt||0)>0?row("Debt remaining","$"+CO.debt):"")+`</div>`;
 h+=`<div class="box"><h3>Staff & fleet</h3><div class="row"><span>Hire technician<br><span class="m">$250 · $60/day · needs a truck</span></span>${btn("Hire",CO.money>=250&&CO.staff<6,"hire()",1)}</div>`;
 Object.keys(TRUCKS).filter(function(k){return TRUCKS[k].price}).forEach(function(k){var t=TRUCKS[k];h+=`<div class="row"><span>${t.n}<br><span class="m">Storage ${t.cap} · speed ${t.spd}</span></span>${btn("$"+t.price,CO.money>=t.price&&CO.fleet.length<8,`buyTruck('${k}')`)}</div>`});
 h+=`<div class="m">Garage ${CO.fleet.length}/8</div></div><div class="box"><h3>Real estate</h3><div class="m">Owned properties pay rent each day and can be repainted.</div>`;
 LOTS.forEach(function(L,i){h+=`<div class="row"><span>${lotEmoji(L)} ${lotTitle(L)}<br><span class="m">${lotDist(L)}</span></span>`+(CO.owned[i]?`<span class="m">Owned ✅</span>`:btn("$"+lotBuy(L),CO.money>=lotBuy(L),`buyLot(${i})`))+`</div>`});
 return h+`</div><button class="b w" onclick="endDay()">End day</button>`},
Shop:function(){var ti=nearestTruck(26),h=`<div class="box"><h3>Supply store</h3>`;
 if(ti<0)return h+`<div class="m">Drive a truck close to the store to load products into it.</div></div>`;
 var f=CO.fleet[ti];h+=`<div class="m">Loading into ${TRUCKS[f.t].n} #${ti+1} (${Math.round(tstock(ti))}/${tcap(ti)}). Each jug = 100 units.</div>`;
 h+=btn("⚡ Auto-fill truck evenly (keeps $150)",1,`autoStock(${ti})`,1);
 PK.forEach(function(k){var p=PRs[k];h+=`<div class="row"><span><b>${p.n}</b><br><span class="m">${p.d} · ${p.m}</span></span>`+(CO.unl[k]?btn("Jug $"+p.jug,CO.money>=p.jug&&tstock(ti)+100<=tcap(ti),`buyProd('${k}',${ti})`):btn("Unlock $"+p.unl,CO.money>=p.unl,`unlProd('${k}')`,1))+`</div>`});
 return h+`</div><div class="box"><h3>Equipment</h3>`+row("Power sprayer ($350)",btn("Buy",CO.eq.pow<1&&CO.money>=350,"equip('pow')",1))+row("Bigger tank +50% ($250) Lv"+CO.eq.tank,btn("Buy",CO.eq.tank<2&&CO.money>=250,"equip('tank')",1))+`</div>`}};
