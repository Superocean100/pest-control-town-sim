/* In-game phone + Office + Shop menus (plain DOM, only rebuilt when opened or changed) */
var ui=document.getElementById("ui"),shopCat="all";
function show(h){var y=ui.style.display==="block"?ui.scrollTop:0;ui.innerHTML=h;ui.style.display="block";ui.scrollTop=y}
function resume(){ui.style.display="none";mode="play";SFX.play("click")}
function btn(l,on,fn,p){return `<button class="b${p?" p":""}" ${on?"":"disabled"} onclick="${fn}">${l}</button>`}
function row(a,b){return `<div class="row"><span>${a}</span><span>${b}</span></div>`}
function bar(p,c){return `<div class="g big"><i style="width:${Math.round(Math.max(0,Math.min(1,p))*100)}%;background:${c||"#6fcf74"}"></i></div>`}
function menu(t){if(typeof MP!=="undefined"&&MP.exec)return;if(t==="Bag")t="Inventory";if(t&&t!==tab)ui.scrollTop=0;mode="menu";tab=t||tab;SFX.spray(false);SFX.engine(0,false);
 var tabs=["Map","Jobs","Inventory","Fleet","Crew","Company","Goals","Guide","Labels","News","Settings"];if(MP.on)tabs.splice(1,0,"Party");if(nearM(HQM))tabs.splice(0,0,"Office");if(SUPS.some(function(m){return nearM(m)}))tabs.splice(0,0,"Shop");
 var st=storeAt();if(st)tabs.splice(0,0,st.n);if(tabs.indexOf(tab)<0)tab="Map";if(tab!=="Inventory"){BP=null;CLSEL=null}
 var h=`<div class="top"><span>Day ${CO.day} · ${fmt(CO.t)} · ${SEAS[season()].e}</span><span>💵 ${money(CO.money)} · ⭐ ${CO.rep} · Lv ${CO.lvl}</span></div><div class="tabs">`;
 h+=`<button class="b x" onclick="resume()">✖ Close</button>`;
 tabs.forEach(function(x){var nw=x==="News";h+=`<button class="b${x===tab?" p":""}${nw&&!newsSeen()?" dot":""}" onclick="menu('${x}')">${nw?"📰 What's new":x}</button>`});h+=`</div>`;
 h+=(TABS[tab]||TABS.Map)();show(h);rebar();ui.querySelectorAll(".tabs .b.p").forEach(function(b){var t=b.parentNode;t.scrollLeft=b.offsetLeft-t.clientWidth/2+b.offsetWidth/2});if(tab==="Map"){drawBig();mapHook()}}
function probSummary(c){if(!c.job)return "";var o={};c.job.list.forEach(function(i){if(i.done)return;o[i.p]=(o[i.p]||0)+1});return Object.keys(o).map(function(p){return PE[p].e+(o[p]>1?"×"+o[p]:"")}).join(" ")}
function custRow(c,right){var L=LOTS[c.lot];return `<div class="row"><span>${em(c)} <b>${c.name}</b> ${svcIcons(c)} ${satFace(c.sat)}<br><span class="m">${lotDist(L)} · ${money(c.price)} · ${plan(c.plan)}</span>${c.job?`<br><span class="m">Reported: ${probSummary(c)}</span>`:""}</span>${right}</div>`}
var TABS={
Map:function(){return `<div class="mapw"><canvas id="fm" width="1800" height="900" style="border-radius:10px;touch-action:none;display:block"></canvas><div class="mapb"><button onclick="mapZoom(1.5)" title="Zoom in">＋</button><button onclick="mapZoom(1/1.5)" title="Zoom out">－</button><button onclick="mapMe()" title="Centre on me">📍</button><button onclick="mapAll()" title="Whole town">🗺️</button><b id="mapz"></b></div></div><div class="box"><p class="m">Drag the map to move around. Pinch or use ＋ and － to zoom.</p><p class="m">🟥 due today · 🟦 customer · 🟩 yours · ⬜ not a customer · 🟨 outline = new call · ★ GPS · 🏢 Office · 🧪 Supply Store<br>${CO.town}</p></div>`},
Jobs:function(){var d=CO.cust.filter(function(c){return due(c)&&!c.done}),u=CO.cust.filter(function(c){return !due(c)||c.done}),e=EVT[CO.evt],s=SEAS[season()];
 var h=warnHtml()+`<div class="box"><h3>${s.e} ${s.n} · 📰 ${e.n}</h3><div class="m">${e.t}</div></div>`;
 var em2=CO.emg&&custById(CO.emg);if(em2)h+=`<div class="box warn"><h3>🚨 ${em2.emg.n}</h3>${custRow(em2,btn("GPS",1,`gps('${em2.id}')`,1))}<div class="m">${Math.max(0,Math.round(em2.emg.until-CO.t))} minutes left · pays 1.5×</div></div>`;
 h+=`<div class="box"><h3>Due today (${d.filter(function(c){return !c.emg}).length})</h3>`+(d.filter(function(c){return !c.emg}).map(function(c){return custRow(c,btn("GPS",1,`gps('${c.id}')`))}).join("")||`<div class="m">Nothing due. Accept a call below or pick up contracts at the Office.</div>`)+`</div>`;
 h+=`<div class="box"><h3>📞 New calls today</h3><div class="m">One-time jobs. They pay extra, but only today.</div>`+(CO.calls.map(function(c,i){return custRow(c,btn("Accept",1,`acceptCall(${i})`,1))}).join("")||`<div class="m">No more calls today.</div>`)+`</div>`;
 h+=`<button class="b w" id="edb" onclick="endDayAsk(this)">😴 End day now</button>`;
 h+=`<div class="box"><h3>Upcoming</h3>`+(u.map(function(c){return row(em(c)+" "+c.name+" "+svcIcons(c)+" "+satFace(c.sat),`<span class="m">Day ${c.next}</span>`)}).join("")||`<div class="m">None</div>`)+`</div>`;return h},
Inventory:function(){return bagHtml()},
Party:function(){return partyHtml()},
Fleet:function(){return CO.fleet.map(function(f,i){var T0=TRUCKS[f.t],used=truckUsed(i),cap=truckSlots(i);
  return `<div class="box${f.prob?" warn":""}"><h3>🚚 ${T0.n} #${i+1}${i===drv?" (driving)":""}</h3>`+row("Condition",`${Math.round(f.cond)}%`)+bar(f.cond/100,f.cond>60?"#6fcf74":f.cond>30?"#f2a900":"#e0533d")
  +(f.prob?`<p><b>${TPROB[f.prob].e} ${TPROB[f.prob].n}</b><br><span class="m">${TPROB[f.prob].t}</span></p><div class="btnrow">${btn("🔧 Fix it myself",nearestTruck(5)===i,`startFix(${i})`,1)}${btn("📞 Mechanic + tow "+money(probCost(f)+100),CO.money>=probCost(f)+100,`mechFix(${i},1)`)}</div><div class="m">Walk up to the truck to fix it yourself for free.</div>`:"")
  +row("Storage",used+"/"+cap+" slots"+(f.shelf?" (shelving)":""))+`<div class="m">${invSummary("tr"+i)}</div></div>`}).join("")
 +`<div class="box"><div class="m">Garage: ${CO.fleet.length}/${garageCap()} trucks. Buy company properties at 🏡 Real estate for more garage space. Techs use products from your trucks and storage room.</div></div>`},
Crew:function(){var w=0;CO.staff.forEach(function(s){w+=s.wage});
 return warnHtml()+(CO.techLog&&CO.techLog.length?`<div class="box"><h3>📦 This morning at the storage room</h3><div class="m">${CO.techLog.join("<br>")}</div></div>`:"")+`<div class="box"><h3>👷 Technicians (${CO.staff.length})</h3><div class="m">Each morning techs walk to the storage room and load what today's stops need. At the end of the day they visit stops you didn't finish. Each needs a working truck (${CO.fleet.filter(function(f){return !f.prob}).length} of ${CO.fleet.length}). ★3 techs do 2 stops, ★5 do 3. Wages: ${money(w)}/day.</div>`
 +(CO.staff.map(function(s,i){return `<div class="row"><span><b>${s.name}</b> <span class="star">${stars(s.skill)}</span><br><span class="m">${SPECN[s.spec]} · ${money(s.wage)}/day${i>=CO.fleet.length?" · ⚠️ no truck":""}</span></span><span>${btn("Train "+money(150*s.skill),s.skill<5&&CO.money>=150*s.skill,`train('${s.id}')`,1)} ${btn("Fire",1,`if(confirm('Fire ${s.name}?'))fire('${s.id}')`)}</span></div>`}).join("")||`<div class="m">No technicians yet. Hire them at the 🏢 Office.</div>`)+`</div>`},
Company:function(){var own=Object.keys(CO.owned),rv=CO.rival;
 return `<div class="box"><h3>${CO.town} Pest Co.</h3>`+row("Level",CO.lvl+" ("+CO.xp+"/"+lvlNeed(CO.lvl)+" XP)")+row("Customers",CO.cust.filter(function(c){return c.plan}).length+" on contract")+row("Technicians",CO.staff.length)+row("Trucks",CO.fleet.length+"/8")+row("Reputation",CO.rep)
 +row("Jobs done",CO.stats.jobs)+row("Perfect jobs",CO.stats.perfect)+row("Pre-emergents applied",CO.stats.pre)+row("Total earned",money(CO.stats.earned))+((CO.debt||0)>0?row("Loan debt",money(CO.debt)):"")+row("Daily rent income","+"+money(rent()))+`</div>`
 +`<div class="box"><h3>🥊 Rival: ${rv.n}</h3>`+row("Their reputation","⭐ "+rv.rep+(rv.rep>CO.rep?" (ahead of you)":""))+row("Their customers",rv.cust)+`<div class="m">Unhappy customers (😟 or worse) may switch to them. Beat their reputation to get more leads. Ads at the Office knock them down.</div></div>`
 +`<div class="box"><h3>Customers</h3>`+(CO.cust.filter(function(c){return c.plan}).map(function(c){var t=[];if(c.preL>=CO.day)t.push("🛡️ lawn pre "+(c.preL-CO.day)+"d");if(c.preR>=CO.day)t.push("🛡️ bed pre "+(c.preR-CO.day)+"d");if(c.bar>=CO.day)t.push("barrier "+(c.bar-CO.day)+"d");if(c.tr>=CO.day)t.push("trench "+(c.tr-CO.day)+"d");if(c.svc.indexOf("lawn")>=0)t.push("lawn "+Math.round(c.health)+"%");
  return row(em(c)+" "+c.name+" "+svcIcons(c)+"<br><span class='m'>"+(t.join(" · ")||"no protection active")+"</span>",satFace(c.sat)+" "+Math.round(c.sat))}).join("")||`<div class="m">No contract customers yet.</div>`)+`</div>`
 +`<div class="box"><h3>My properties</h3>`+(own.map(function(i){var L=LOTS[i],sw=CLRS.map(function(c,ci){return `<button class="sw" ${CO.money<100?"disabled":""} style="background:${hex(c)}" onclick="paintLot(${i},${ci})"></button>`}).join("");
  return `<div class="row" style="display:block">${lotEmoji(L)} <b>${lotTitle(L)}</b> <span class="m">${lotDist(L)} · +${money(lotBuy(L)*.012)}/day</span><div class="m">Repaint walls ($100)</div>${sw}</div>`}).join("")||`<div class="m">You don’t own any yet. Buy one at the Office.</div>`)+`</div>`},
Goals:function(){return `<div class="box"><h3>Level ${CO.lvl}</h3>${bar(CO.xp/lvlNeed(CO.lvl),"#f2a900")}<div class="m">${CO.xp}/${lvlNeed(CO.lvl)} XP. Earn XP by clearing hotspots and finishing jobs. Levels unlock licenses and products.</div></div>`
 +`<div class="box"><h3>🎯 Today's goals</h3>`+CO.goals.map(function(g){return `<div class="row" style="display:block">${g.done?"✅":"⬜"} ${g.t} <span class="m">· reward ${money(g.rw)}</span>${bar(g.p/g.n)}</div>`}).join("")+`</div>`
 +`<div class="box"><h3>🏆 Achievements (${Object.keys(CO.ach).length}/${ACH.length})</h3>`+ACH.map(function(a){var d=CO.ach[a.id];return `<div class="row"><span>${d?a.e:"🔒"} <b>${a.n}</b><br><span class="m">${a.d}</span></span><span class="m">${d?"Day "+d:money(a.rw)}</span></div>`}).join("")+`</div>`},
Guide:function(){var h=`<div class="box"><h3>📖 Field guide</h3><div class="m">What treats what, for the pests you have treated. A new pest stays a mystery until you clear one on a job. Faster = better match. 🔒 = needs a license or level. In real life always follow the product label; this is simplified for the game.</div></div>`;
 LK.forEach(function(sv){h+=`<div class="box"><h3>${LIC[sv].e} ${LIC[sv].n}${CO.lic[sv]?"":" 🔒"}</h3>`;
  PEK.filter(function(p){return PE[p].svc===sv}).forEach(function(p){var P=PE[p],ks=Object.keys(P.ok).sort(function(a,b){return P.ok[a]-P.ok[b]});
   h+=`<div class="row" style="display:block"><b>${P.e} ${P.n}</b><div class="m">${P.t}</div><div class="chips">`+(pestKnown(p)?ks.map(function(k){return `<span class="chip${canBuyP(k)?"":" lock"}">${canBuyP(k)?"":"🔒 "}${PRs[k].n}${PRs[k].ns&&P.lawn?" ⚠️kills grass":""} · ${P.ok[k]}s</span>`}).join(""):`<span class="chip lock">❓ Treat one on a job to learn what works</span>`)+`</div></div>`});h+=`</div>`});return h},
Settings:function(){return bugHtml()+`<div class="box"><h3>👤 Account</h3>${row("<b>"+(mpUser()||"not signed in")+"</b><br><span class='m'>Your ID for multiplayer and cloud save.</span>",btn("Account",1,"userScreen(function(){menu('Settings')})"))}</div>`+cloudHtml()
 +`<div class="box"><h3>💾 Back up your save</h3><div class="m">Copy this code and keep it somewhere safe (Notes, email to yourself). Deleting the app from your Home Screen deletes your save.</div>
 <textarea id="exp" readonly class="ta" onclick="this.select()">${exportCode()}</textarea><div class="btnrow">${btn("📋 Copy",1,"copyText(document.getElementById('exp').value)",1)}${btn("📤 Share",1,"shareText(document.getElementById('exp').value)")}</div></div>`
 +`<div class="box"><h3>📥 Restore a save</h3><textarea id="imp" class="ta" placeholder="Paste a PCS4: code here"></textarea>${btn("Load save",1,"doImport()",1)}</div>`
 +`<div class="box"><h3>🆕 New company</h3><div class="m">Starts over in a brand-new random town. Your current company is replaced (back it up first).</div>${btn("Start a new company",1,"if(confirm('Replace your current company with a new one?'))setup()")}</div>`
 +`<div class="box"><h3>🐞 Debug log</h3><div class="m">If something breaks, tap Copy and paste it to Claude.</div><div class="btnrow">${btn("📋 Copy",1,"copyLog()",1)}${btn("📤 Share",1,"shareLog()")}</div><textarea id="logta" readonly class="ta" style="height:30vh">${logReport().replace(/</g,"&lt;")}</textarea></div>`},
Office:function(){var h=`<div class="box"><h3>📜 Licenses</h3><div class="m">Each license brings a new kind of customer and unlocks its products.</div>`;
 LK.forEach(function(k){var l=LIC[k];h+=`<div class="row"><span>${l.e} <b>${l.n}</b><br><span class="m">${CO.lvl<l.lvl?"Needs level "+l.lvl:SVC[k].n+" customers"}</span></span>`+(CO.lic[k]?`<span class="m">Licensed ✅</span>`:btn(money(l.cost),CO.money>=l.cost&&CO.lvl>=l.lvl,`buyLic('${k}')`,1))+`</div>`});
 h+=`</div><div class="box"><h3>🤝 Contract leads</h3><div class="m">Recurring customers. First visit tomorrow.</div>`+(CO.leads.map(function(l,i){return custRow(l,btn("Accept",1,`acc(${i})`,1))}).join("")||`<div class="m">No leads today. Better reputation (and ads) bring more.</div>`)+`</div>`;
 h+=`<div class="box"><h3>👷 Hire technicians</h3><div class="m">Signing bonus = 3 days' wages. Max 8.</div>`+CO.cands.map(function(c,i){return `<div class="row"><span><b>${c.name}</b> <span class="star">${stars(c.skill)}</span><br><span class="m">${SPECN[c.spec]} · ${money(c.wage)}/day</span></span>${btn("Hire "+money(c.wage*3),CO.money>=c.wage*3&&CO.staff.length<8,`hire(${i})`,1)}</div>`}).join("")+`<div class="m">New applicants every morning.</div></div>`;
 h+=`<div class="box"><h3>📣 Marketing</h3><div class="row"><span>Ad campaign<br><span class="m">+2 leads tomorrow · rival −3 reputation</span></span>${btn("$300",CO.money>=300,"runAds()",1)}</div></div>`;
 h+=`<div class="box"><h3>🏦 Bank</h3><div class="row"><span>Emergency loan<br><span class="m">+$500 now · repay $550 at $60/day · only when under $300</span></span>${btn("Borrow",(CO.debt||0)===0&&CO.money<300,"loan()")}</div>`+((CO.debt||0)>0?row("Debt remaining",money(CO.debt)):"")+`</div>`;
 h+=`<div class="box"><div class="m">🚚 Trucks are sold at the Truck dealer and 🏡 properties at Real estate, in the shopping district (⭐ on the map).</div></div>`;return h+`<button class="b w" onclick="endDay()">😴 End day</button>`},
Shop:function(){return shopHtml()},
"Workwear":function(){return wearHtml()},
"Equipment":function(){return equipHtml()},
"Truck dealer":function(){return dealerHtml()},
"Real estate":function(){return realtyHtml()}};
function treatsList(k){return Object.keys(PRs[k].ok).map(function(p){return PE[p].e}).join(" ")}
function copyText(t){function fb(){var ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast("📋 Copied")}catch(e){toast("Select the text and copy it")}ta.remove()}
 try{navigator.clipboard.writeText(t).then(function(){toast("📋 Copied")},fb)}catch(e){fb()}}
function shareText(t){try{navigator.share({title:"Pest Control save",text:t}).catch(function(){})}catch(e){copyText(t)}}
function doImport(){var t=document.getElementById("imp").value;if(importCode(t)){location.reload()}else toast("That code didn't work. It should start with PCS4: (or PCS3:)")}

/* ending the day early by mistake loses today's stops: ask once more if any are left */
var EDA=0;function endDayAsk(b){var left=CO.cust.filter(function(c){return due(c)&&!c.done}).length;
 if(!left||Date.now()-EDA<4000){EDA=0;endDay();return}EDA=Date.now();b.textContent="⚠️ "+left+" stop"+(left>1?"s":"")+" still due. Tap again to end the day";b.classList.add("warnb");
 setTimeout(function(){if(b.isConnected&&Date.now()-EDA>=3900){b.textContent="😴 End day now";b.classList.remove("warnb")}},4000)}
