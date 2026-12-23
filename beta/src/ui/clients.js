/* b-1.0: 👥 Clients tab. Every client has a page: their property, services, schedule and history,
   with GPS routing and account actions. Very happy recurring clients sometimes add a service on their own. */
var CSELC=null;
function planPrice(c){var p=priceFor(LOTS[c.lot],c.svc);return c.plan?Math.round(p*(c.plan>=7?1.1:.95)):Math.round(p*1.25)}
function cliOK(c){return c&&LOTS[c.lot]}
function cliExtra(c){if(!cliOK(c))return [];return lotSvc(LOTS[c.lot]).filter(function(s){return CO.lic[s]&&SVC[s]&&c.svc.indexOf(s)<0})}
function cliHist(c,t){c.hist=c.hist||[];c.hist.unshift({d:CO.day,t:t});if(c.hist.length>12)c.hist.length=12}
/* nightly: a delighted recurring client occasionally signs up for more (about once a month for the happiest) */
function clientsNight(){if(!CO||coopGuest()||season()===3)return;var n=0;CO.cust.forEach(function(c){if(!c.plan||!cliOK(c)||c.sat<85||(c.ups||0)>CO.day-14||n>=2)return;
 var ch=.02+(c.sat-85)*.003;if(Math.random()>ch)return;var a=cliExtra(c);if(!a.length)return;var s=R(a),old=c.price;c.svc.push(s);c.price=planPrice(c);c.ups=CO.day;c.upNew=1;n++;
 cliHist(c,"😄 Added "+SVC[s].n+" on their own (+"+money(c.price-old)+" a visit)");CO.cliNew=(CO.cliNew||0)+1;
 if(typeof logEv==="function")logEv("upsell "+c.name+" "+s);toast("😄 "+c.name+" loves your work and added "+SVC[s].n+"! (+"+money(c.price-old)+" a visit)")});}
(function(){var E0=window.endDay;window.endDay=function(){try{clientsNight()}catch(e){}return E0.apply(this,arguments)}})();
function cliGo(id){var c=custById(id);if(!c)return;gps(id)}
function cliVisitToday(id){var c=custById(id);if(!c||!c.plan)return;if(due(c)){toast("They're already due today");return}c.next=CO.day;c.done=false;rmSpots(c.id);addSpots(c);cliHist(c,"📅 Visit moved up to today");SFX.play("click");toast("📅 "+c.name+" is on today's route");save();menu(tab)}
function cliPlan(id,p){var c=custById(id);if(!c||!c.plan||c.plan===p)return;var old=c.price;c.plan=p;c.price=planPrice(c);cliHist(c,"🔁 Now every "+p+" days ("+money(c.price)+" a visit)");if(p<old)c.sat=Math.min(100,c.sat+1);SFX.play("click");save();menu(tab)}
function cliOffer(id,s){var c=custById(id);if(!c||c.svc.indexOf(s)>=0)return;if((c.offd||-99)>CO.day-7){toast("You asked them recently. Give it a week.");return}
 var yes=c.sat>=80||Math.random()<Math.max(0,(c.sat-45)/45);if(!yes){c.offd=CO.day;c.sat=Math.max(0,c.sat-2);cliHist(c,"🙅 Said no to "+SVC[s].n);toast("🙅 "+c.name+" said not right now. Keep them happy and ask again later.");save();menu(tab);return}
 var old=c.price;c.svc.push(s);c.price=planPrice(c);cliHist(c,"🤝 Agreed to add "+SVC[s].n+" (+"+money(c.price-old)+" a visit)");SFX.play("cash");haptic("success");toast("🤝 "+c.name+" added "+SVC[s].n+"!");if(c.job&&due(c)){c.job=null;rmSpots(c.id);addSpots(c)}save();menu(tab)}
function cliGift(id){var c=custById(id);if(!c)return;if((c.gift||-99)>CO.day-14){toast("You sent a thank-you recently");return}if(CO.money<50){toast("Not enough money");return}CO.money-=50;ledAdd("Marketing",-50);c.gift=CO.day;c.sat=Math.min(100,c.sat+8);cliHist(c,"🎁 Thank-you card and a gift card");SFX.play("cash");toast("🎁 "+c.name+" appreciated that");save();menu(tab)}
function cliDrop(id){var c=custById(id);if(!c)return;if(!confirm("End service for "+c.name+"? They'll be removed from your clients."))return;rmSpots(c.id);if(CO.wp===c.id)CO.wp=null;CO.cust=CO.cust.filter(function(x){return x!==c});CSELC=null;toast("👋 "+c.name+" is no longer a client");save();menu(tab)}
function cliOpen(id){CSELC=id;var c=custById(id);if(c)c.upNew=0;ui.scrollTop=0;menu("Clients")}
function cliProt(c){var t=[];if(c.preL>=CO.day)t.push("🛡️ lawn pre-emergent "+(c.preL-CO.day)+" days");if(c.preR>=CO.day)t.push("🛡️ bed pre-emergent "+(c.preR-CO.day)+" days");if(c.bar>=CO.day)t.push("🧱 barrier "+(c.bar-CO.day)+" days");if(c.tr>=CO.day)t.push("🪵 termite trench "+(c.tr-CO.day)+" days");return t}
TABS.Clients=function(){CO.cliNew=0;var cs=CO.cust.filter(cliOK);
 if(CSELC){var c=custById(CSELC);if(!c){CSELC=null}else{var L=LOTS[c.lot],nx=c.plan?(due(c)?"Due today":"Next visit in "+(c.next-CO.day)+" day"+(c.next-CO.day===1?"":"s")+" (day "+c.next+")"):"One-time visit",ex=cliExtra(c),pr=cliProt(c);
  return `<div class="box"><button class="b" onclick="CSELC=null;menu('Clients')">◀ All clients</button></div>
  <div class="box"><h3>${em(c)} ${c.name}</h3><div class="m">${lotTitle(L)} · ${lotDist(L)}</div>
  ${row("Happiness",satFace(c.sat)+" "+Math.round(c.sat)+" / 100")}${row("Services",c.svc.map(function(s){return LIC[s].e+" "+SVC[s].n}).join("<br>"))}
  ${row("Plan",c.plan?"Every "+c.plan+" days":"One-time")}${row("Price",money(c.price)+" a visit")}${row("Schedule",nx)}
  ${c.svc.indexOf("lawn")>=0?row("Lawn health",Math.round(c.health)+"%"):""}${pr.length?row("Protection",pr.join("<br>")):""}
  <div class="btnrow">${btn("📍 Route me there",1,`cliGo('${c.id}')`,1)}${c.plan&&!due(c)?btn("📅 Do a visit today",1,`cliVisitToday('${c.id}')`):""}${btn("🎁 Thank-you gift · $50",CO.money>=50&&(c.gift||-99)<=CO.day-14,`cliGift('${c.id}')`)}</div></div>
  ${c.plan?`<div class="box"><h3>🔁 Visit frequency</h3><div class="btnrow">${[3,5,7].map(function(p){return btn("Every "+p+" days",c.plan!==p,`cliPlan('${c.id}',${p})`,c.plan===p)}).join("")}</div><div class="m">Weekly visits cost them a little more per visit; more frequent visits keep pests and weeds down.</div></div>`:""}
  ${ex.length&&c.plan?`<div class="box"><h3>➕ Offer another service</h3>${ex.map(function(s){var t=c.svc.concat([s]),np=Math.round(priceFor(L,t)*(c.plan>=7?1.1:.95));return row(LIC[s].e+" "+SVC[s].n+"<br><span class='m'>+"+money(np-c.price)+" a visit</span>",btn("Offer",(c.offd||-99)<=CO.day-7,`cliOffer('${c.id}','${s}')`))}).join("")}<div class="m">Happy clients (🙂 and better) usually say yes. If they say no, wait a week before asking again.</div></div>`:""}
  <div class="box"><h3>📜 History</h3>${(c.hist||[]).map(function(h){return row(h.t,"Day "+h.d)}).join("")||'<div class="m">Nothing yet.</div>'}</div>
  <div class="box"><button class="b" onclick="cliDrop('${c.id}')">❌ End service</button></div>`}}
 var rec=cs.filter(function(c){return c.plan}),one=cs.filter(function(c){return !c.plan});
 function li(c){var nx=c.plan?(due(c)?"<b>due today</b>":"in "+(c.next-CO.day)+"d"):"today";return `<div class="row cli" onclick="cliOpen('${c.id}')"><span>${em(c)} <b>${c.name}</b>${c.upNew?' <span class="tag">NEW SERVICE</span>':""}<br><span class="m">${svcIcons(c)} · ${money(c.price)} a visit${c.plan?" every "+c.plan+"d":""} · ${nx}</span></span><span>${satFace(c.sat)} ${Math.round(c.sat)} ›</span></div>`}
 var tot=rec.reduce(function(a,c){return a+c.price/c.plan},0);
 return `<div class="box"><h3>👥 Clients</h3><div class="m">${rec.length} recurring · ${money(Math.round(rec.reduce(function(a,c){return a+c.price},0)))} if every client were serviced once (each visit pays its full price)${(function(){var d=CO.cust.filter(function(c){return c.plan&&c.next<=CO.day});return d.length?" · <b>"+d.length+" due today: "+money(d.reduce(function(a,c){return a+c.price},0))+"</b>":""})()}${one.length?" · "+one.length+" one-time today":""}. Tap a client to see their property, services and history.</div></div>`
  +(rec.length?`<div class="box"><h3>🔁 Recurring</h3>${rec.sort(function(a,b){return a.name<b.name?-1:1}).map(li).join("")}</div>`:`<div class="box"><div class="m">No recurring clients yet. Accept recurring offers in 📋 New clients.</div></div>`)
  +(one.length?`<div class="box"><h3>📌 One-time</h3>${one.map(li).join("")}</div>`:"")};
