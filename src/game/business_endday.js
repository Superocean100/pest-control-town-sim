/* The end of the day (split from business.js, loads after it) */
/* ---------- end of the day ---------- */
function nightStart(){treat=false;SFX.spray(false);if(typeof reelIn==="function")reelIn(1);haptic("light");SFX.play("buzz");
 toast(coopGuest()?"🌙 8 PM: closed for the day. The host wraps up the day.":"🌙 8 PM: closed for the day. Jobs are done, stores are still open. Tap 🌙 Wrap up day when you're ready.")}
function wrapUp(){if(coopGuest()){toast("The host wraps up the day");return}if(!afterHours())return;/* only once a night */var eb=document.getElementById("endb");if(eb)eb.style.display="none";endDay()}
function endDay(){var LG=ledger(),LG0=JSON.parse(JSON.stringify(LG||{inc:{},exp:{},m0:CO.money}));logEv("end day "+CO.day+" money "+Math.round(CO.money));SFX.spray(false);SFX.engine(0,false);
 var rep=[],tr=0,ms=0,lost=[],missed=[];
 if(CO.emg)emgFail();
 /* techs, best first, one truck each */
 var okT=techPairs().length,crew=techPairs().map(function(p){return{s:p.s,cap:(typeof stopsNow==="function"?stopsNow(p.s):5)+(CO.eq.gps?1:0)+(CO.eq.disp?1:0)}});
 if(CO.staff.length>okT)rep.push("🔧 "+(CO.staff.length-okT)+" tech(s) had no working truck today");
 CO.cust.slice().forEach(function(c){if(!due(c)||c.done)return;
  var t=crew.filter(function(x){return x.cap>0}).sort(function(a,b){if(typeof techStar==="function")return techStar(b.s,c)-techStar(a.s,c);var ma=a.s.spec==="all"||c.svc.indexOf(a.s.spec)>=0,mb=b.s.spec==="all"||c.svc.indexOf(b.s.spec)>=0;return (mb?1:0)-(ma?1:0)})[0];
  if(t){t.cap--;var r=techDo(t.s,c);if(r.ok){tr+=r.rev;rep.push("✅ "+t.s.name+" finished "+c.name+" (+"+money(r.rev)+")")}
   else{c.sat=Math.max(0,c.sat-8);c.next=CO.day+1;c.job=null;rmSpots(c.id);if(!c.plan)c._drop=1;rep.push("❌ "+t.s.name+" couldn't finish "+c.name+": "+r.why)}}
  else if(season()===3&&!c.emg){ms++;c.sat=Math.max(0,c.sat-2);c.job=null;rmSpots(c.id)}
  else{ms++;c.late=(c.late||0)+1;var hit=lateHit(c.late);c.sat=Math.max(0,c.sat-hit);missed.push(c.name+" (−"+hit+")");if(c.plan&&typeof cliHist==="function")cliHist(c,"⏰ Missed visit (−"+hit+" happiness)");CO.rep=Math.max(0,CO.rep-4);c.next=CO.day+1;c.job=null;rmSpots(c.id);if(!c.plan)c._drop=1;
   if(c.svc.indexOf("lawn")>=0)c.health=Math.max(0,c.health-10)}});
 CO.cust=CO.cust.filter(function(c){return !c._drop});/* missed one-time calls are gone */
 /* unhappy customers leave; the rival poaches the shaky ones */
 CO.cust.slice().forEach(function(c){if(c.sat<25){lost.push("😡 "+c.name+" cancelled (unhappy)");CO.cust=CO.cust.filter(function(x){return x!==c})}
  else if(c.sat<50&&Math.random()<(CO.rival.rep>CO.rep?.25:.1)){lost.push("🥊 "+c.name+" switched to "+CO.rival.n);CO.rival.cust++;CO.cust=CO.cust.filter(function(x){return x!==c})}});
 CO.cust.forEach(function(c){grassGrow(c)});
 CO.cust.forEach(function(c){if(c.svc.indexOf("lawn")>=0)c.health=Math.max(0,c.health-(c.preL>=CO.day?1:3))});
 var rv=CO.rival;rv.rep=Math.max(5,Math.min(95,rv.rep+rint(-2,3)+(rv.rep<CO.rep?1:-1)));rv.cust=Math.max(0,rv.cust+rint(-1,2));
 var w=0;CO.staff.forEach(function(s){w+=s.wage});var rn=rent(),pay=Math.min(CO.debt||0,60);CO.debt=(CO.debt||0)-pay;CO.money+=rn-w-pay;
 var earned=CO.stats.earnDay,day=CO.day,goalsDone=CO.goals.filter(function(g){return g.done}).length;
 CO.day++;CO.t=DAY0;CO.night=0;var ss=season();CO.evt=CO.tmr&&CO.tmr.d===CO.day&&EVT[CO.tmr.e]?CO.tmr.e:EVT.indexOf(R(EVT.filter(function(e){return !e.s||e.s.indexOf(ss)>=0})));winterWx();
 CO.cust.forEach(function(c){c.done=false;c.wrong=0;if(ss===3)c.late=0;if(c.job&&c.job.day!==CO.day)c.job=null});CO.stats.earnDay=0;CO.wp=null;
 genLeads();genCalls();genCands();genGoals();genDeals();spawn();var tb=truckDay(),mt=CO.autoMech?mechMorning():"";morningLoad();save();mode="menu";if(coopHost()){MP.dirty=true;MP.snapT=0;mpNews("🌙 "+(MP.me.name||"The host")+" ended day "+day+". Earned "+money(earned)+".","cash")}
 var nseas=season(day)!==ss?(ss===3?`<p><b>❄️ Winter has arrived!</b> <span class="m">10 days of snow and ice. Pest and lawn work stops: plow driveways and lots, de-ice, shovel walks and salt steps. Plows and de-icer rigs are at the truck dealers, snow tools at the Equipment store, and ice melt at the Supply Store.</span></p>`:`<p><b>${SEAS[ss].e} ${SEAS[ss].n} has arrived!</b> <span class="m">${season(day)===3?"The snow is over. Pest, lawn and yard work is back.":"Different pests and weeds are active now."}</span></p>`):"";
 /* costs charged during the wrap-up itself (yard waste left out, refuels, truck trouble) belong to the day that just ended */
 if(LG){LG0.inc=JSON.parse(JSON.stringify(LG.inc));LG0.exp=JSON.parse(JSON.stringify(LG.exp))}
 var NL=CO.led;if(NL&&NL!==LG&&NL.d===CO.day){["inc","exp"].forEach(function(b){for(var k in NL[b])LG0[b][k]=(LG0[b][k]||0)+NL[b][k]});CO.led={d:CO.day,m0:CO.money,inc:{},exp:{}}}
 var LGH=ledHtml(LG0,{inc:{"Rent income":rn},exp:{"Wages":w,"Loan payments":pay},net:CO.money-LG0.m0});
 show(`<div class="box daysum"><h2>🌙 Day ${day} summary</h2>${LGH}<p class="m">Jobs you finished: ${money(earned)} · Daily goals done: ${goalsDone}/3${ms?" · ⚠️ Missed visits: "+ms+" (reputation and happiness dropped)":""}</p>${missed.length?`<div class="m">⏰ Missed: ${missed.slice(0,8).join(", ")}${missed.length>8?" and "+(missed.length-8)+" more":""}</div>`:""}
 ${rep.length?`<div class="m">${rep.join("<br>")}</div>`:""}${lost.length?`<p>${lost.join("<br>")}</p>`:""}
 ${nseas}<p><b>Day ${CO.day} · ${SEAS[ss].e} ${SEAS[ss].n} (day ${seasonDay()} of ${SEASL[ss]})${ss===3?" · "+wxText():""} · ${EVT[CO.evt].n}</b><br><span class="m">${EVT[CO.evt].t}</span></p>
 <p class="m">📋 ${CO.calls.length+CO.leads.length} new clients called (${CO.leads.length} recurring) · 🥊 ${CO.rival.n}: ⭐${CO.rival.rep}</p>
 ${tb?`<div class="box warn"><b>🔧 Truck trouble:</b> ${tb}</div>`:""}${mt?`<div class="box"><b>🧑‍🔧 Morning repairs:</b> ${mt}</div>`:""}${warnHtml()}<p>Wallet: <b>${money(CO.money)}</b></p><button class="b p w" onclick="resume()">✅ Accept and start day ${CO.day}</button></div>`)}
