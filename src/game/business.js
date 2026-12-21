/* Customers, daily stops, job generation, staff, rival, shop purchases and the end of the day. */

/* ---------- customers ---------- */
function pickSvcs(L){var a=lotSvc(L).filter(function(s){return CO.lic[s]});if(!a.length)return null;
 var s=[R(a)];if(Math.random()<.3){var b=a.filter(function(x){return x!==s[0]});if(b.length)s.push(R(b))}return s}
function priceFor(L,svcs){var m=0;svcs.forEach(function(s){m+=SVC[s].m});if(svcs.length>1)m*=.9;return Math.round(lotPrice(L)*m/5)*5}
function mk(lot,svcs){var L=LOTS[lot],k=lotKey(L),res=(k==="house"||k==="shack"||k==="mansion");
 return{id:"c"+(CO.nid++),lot:lot,prop:k,svc:svcs,plan:R([3,5,7]),next:CO.day,done:false,wrong:0,sat:70,
  name:R(NAMES[k])+(res?" "+PROP[k].n:""),price:priceFor(L,svcs),preL:0,preR:0,bar:0,tr:0,health:L.h0||70,job:null}}
function usedLots(){var u={};CO.cust.forEach(function(c){u[c.lot]=1});CO.leads.forEach(function(c){u[c.lot]=1});CO.calls.forEach(function(c){u[c.lot]=1});for(var i in CO.owned)u[i]=1;return u}
function freeLots(){var u=usedLots(),a=[];for(var i=0;i<LOTS.length;i++)if(!u[i]&&pickSvcs(LOTS[i]))a.push(i);return a.sort(rand)}
/* Contracts (recurring) are picked up at the Office */
function genLeads(){var n=2+(CO.rep>CO.rival.rep?1:0)+(CO.rep>70?1:0)+CO.ads,fr=freeLots();CO.ads=0;CO.leads=[];
 for(var i=0;i<Math.min(n,fr.length);i++){var l=mk(fr[i],pickSvcs(LOTS[fr[i]]));l.plan=R([3,5,7]);l.price=Math.round(l.price*(l.plan>=7?1.1:.95));CO.leads.push(l)}}
/* One-time service calls come in by phone every morning: new stops every day */
function genCalls(){var n=rint(2,4),fr=freeLots();CO.calls=[];
 for(var i=0;i<Math.min(n,fr.length);i++){var l=mk(fr[i],[R(pickSvcs(LOTS[fr[i]]))]);l.plan=0;l.price=Math.round(l.price*1.25);CO.calls.push(l)}}
function acceptCall(i){var l=CO.calls.splice(i,1)[0];if(!l)return;l.next=CO.day;CO.cust.push(l);SFX.play("click");addSpots(l);save();menu("Jobs")}
function acc(i){var l=CO.leads.splice(i,1)[0];if(!l)return;l.next=CO.day+1;CO.cust.push(l);SFX.play("click");save();menu("Office")}
function due(c){return c.next<=CO.day}
function plan(p){return p?"Every "+p+" days":"One-time"}

/* ---------- what's wrong at a stop today (procedural every visit) ---------- */
function genJob(c){var L=LOTS[c.lot],list=[],s=season(),E=EVT[CO.evt],day=CO.day;
 function wt(p){var w=SEAS[s].w[p];w=w==null?1:w;if(E.b&&E.b.indexOf(p)>=0)w*=3;if(isNight()&&PE[p].night)w*=2;return w}
 function pickW(arr,mod){var t=0,ws=arr.map(function(p){var w=wt(p)*(mod?mod(p):1);t+=w;return w});if(t<=0)return null;var r=Math.random()*t;for(var i=0;i<arr.length;i++){r-=ws[i];if(r<=0)return arr[i]}return arr[arr.length-1]}
 function add(p,pt,name,o){list.push({p:p,n:name||PE[p].n,x:pt[0],z:pt[1],done:0,hp:(o&&o.hp)||1,lawn:!!(o&&o.lawn)})}
 function jit(st,a){return[st[1]+(Math.random()-.5)*a,st[2]+(Math.random()-.5)*a]}
 var sites=lotSites(L);
 function fromSites(svc,n,mod){var ss=sites.filter(function(st){return st[3].split(" ").some(function(p){return PE[p].svc===svc})}).sort(rand);
  for(var i=0;i<Math.min(n,ss.length);i++){var cand=ss[i][3].split(" ").filter(function(p){return PE[p].svc===svc}),p=pickW(cand,mod);if(p)add(p,jit(ss[i],1.2),ss[i][0])}}
 c.svc.forEach(function(sv){
  if(sv==="pest"){var bar=c.bar>=day;fromSites("pest",rint(2,4)-(bar?1:0),function(p){return bar&&/wasp|spider|scorpion|ant/.test(p)?.35:1});if(!bar)add("barrier",zonePos(L,"barrier"))}
  if(sv==="termite"){var tr=c.tr>=day;if(!tr||Math.random()<.35)fromSites("termite",tr?1:rint(1,2));if(!tr)add("trench",zonePos(L,"trench"))}
  if(sv==="rodent")fromSites("rodent",rint(1,3));
  if(sv==="bedbug")fromSites("bedbug",rint(2,3));
  if(sv==="outdoor"){for(var i=0,n=rint(1,3);i<n;i++){var p=pickW(["mosquito","tick","fireant","flea"]);if(p)add(p,yardPt(L),null,{lawn:!!L.lawn&&p!=="mosquito"})}}
  if(sv==="lawn"&&L.lawn){var pre=c.preL>=day,n=WEEDS[s];if(pre)n=Math.round(n*.25);else if(E.weeds)n*=E.weeds;
   for(var i=0;i<n;i++){var p=pickW(["dandelion","clover","crabgrass","nutsedge"]);if(p)add(p,rectPt(L.lawn),null,{lawn:1})}
   [["grubs",[.15,.4,.45,.05]],["chinch",[0,.35,.1,0]],["brownpatch",[.15,.35,.1,0]]].forEach(function(q){var ch=q[1][s]*(E.b&&E.b.indexOf(q[0])>=0?2:1);if(Math.random()<ch)add(q[0],rectPt(L.lawn,.6),null,{lawn:1})});
   if(c.health<55)add("thin",rectPt(L.lawn,.6),null,{lawn:1});
   if(!pre)add("lawnpre",zonePos(L,"lawnpre"));if(c.health<85)add("feed",zonePos(L,"feed"))}
  if(sv==="rock"&&L.rocks.length){var pre=c.preR>=day,n=rint(2,4)+(s===0?1:0)-(s===3?2:0);if(pre)n=Math.round(n*.25);else if(E.weeds)n*=E.weeds;
   for(var i=0;i<n;i++){var p=pickW(["bedweed","bedweed","bedgrass","ivy"],function(p){return p==="ivy"?.4:1});if(p)add(p,rectPt(R(L.rocks),.85))}
   if(!pre)add("rockpre",zonePos(L,"rockpre"))}});
 if(!list.length){var any=sites.filter(function(st){return st[3]}).sort(rand)[0];if(any){var cand=any[3].split(" ").filter(function(p){return CO.lic[PE[p].svc]});add(cand.length?R(cand):"spider",jit(any,1),any[0])}else add("spider",zonePos(L,"barrier"))}
 return{day:day,list:list}}

/* ---------- finishing a stop ---------- */
function applyZone(c,p){var d=CO.day;
 if(p==="lawnpre"){c.preL=d+21;CO.stats.pre++}else if(p==="rockpre"){c.preR=d+21;CO.stats.pre++}
 else if(p==="barrier")c.bar=d+10;else if(p==="trench")c.tr=d+60;else if(p==="feed")c.health=Math.min(100,c.health+20);
 goalEv("zone");updateLawn(c.lot)}
function finishCust(c,tech){var mult=1,E=EVT[CO.evt];
 if(E.pay&&E.pay.indexOf(c.prop)>=0)mult*=1.25;if(E.paySvc&&c.svc.some(function(s){return E.paySvc.indexOf(s)>=0}))mult*=1.25;
 var night=!tech&&isNight();if(night)mult*=1.2;
 var rev=Math.round(c.price*mult*(tech?.8:1+(CO.rep-50)/200)),perfect=!tech&&c.wrong===0,tip=perfect&&c.sat>=60?Math.round(rev*.15):0;
 if(c.emg)rev=Math.round(rev*1.5);
 var weedy=c.job?c.job.list.filter(function(i){return PE[i.p].weed}).length:0,preOn=(c.svc.indexOf("lawn")>=0&&c.preL>=CO.day)||(c.svc.indexOf("rock")>=0&&c.preR>=CO.day);
 if(tech)c.sat=Math.min(100,c.sat+(tech.skill-3)*3+2);else c.sat=Math.min(100,c.sat+(perfect?8:3)+(preOn&&weedy<=1?5:0));
 if(c.svc.indexOf("lawn")>=0)c.health=Math.min(100,c.health+6);
 logEv("job done "+c.name+" +$"+(rev+tip)+(tech?" (tech "+tech.name+")":"")+" wrong "+c.wrong);
 CO.money+=rev+tip;CO.stats.jobs++;CO.stats.earned+=rev+tip;CO.stats.earnDay+=rev+tip;goalEv("earn",null,rev+tip);
 if(!tech){CO.rep=Math.min(100,CO.rep+(perfect?3:1));addXP(perfect?30:20);goalEv("job");if(perfect){CO.stats.perfect++;goalEv("perfect")}if(night){CO.stats.night++;goalEv("night")}}
 if(c.emg){CO.stats.emg++;addXP(40);goalEv("emg");CO.emg=null}
 c.done=true;c.job=null;if(c.plan)c.next=CO.day+c.plan;else CO.cust=CO.cust.filter(function(x){return x!==c});
 if(CO.wp===c.id)CO.wp=null;rmSpots(c.id);updateLawn(c.lot);return rev+tip}

/* ---------- emergencies pop up during the day ---------- */
function emgTick(){if(CO.emg||CO.t>1230||CO.tut>=0&&CO.tut<6)return;
 if(Math.random()>.0007)return;/* checked every frame: roughly 1-2 per day */
 var opts=EMG.filter(function(e){return CO.lic[e.svc]});if(!opts.length)return;var e=R(opts);
 var lots=[];for(var i=0;i<LOTS.length;i++){if(CO.owned[i]||CO.cust.some(function(c){return c.lot===i&&due(c)&&!c.done}))continue;if(lotSvc(LOTS[i]).indexOf(e.svc)>=0)lots.push(i)}if(!lots.length)return;
 var li=R(lots),c=mk(li,[e.svc]),L=LOTS[li];c.plan=0;c.next=CO.day;c.emg={until:CO.t+150,n:e.n};c.price=Math.round(lotPrice(L)*2.2/5)*5;
 var ex=CO.cust.find(function(x){return x.lot===li});if(ex){c.name=ex.name}
 var st=lotSites(L).filter(function(s){return s[3].indexOf(e.p)>=0})[0],pt=PE[e.p].lawn?rectPt(L.lawn||{x:L.x,z:L.z,w:4,d:4}):PE[e.p].rock?rectPt(L.rocks[0]):st?[st[1],st[2]]:yardPt(L);
 c.job={day:CO.day,list:[{p:e.p,n:e.n,x:pt[0],z:pt[1],done:0,hp:2.5,lawn:!!PE[e.p].lawn}]};
 CO.cust=CO.cust.filter(function(x){return !(x.lot===li&&x.plan===0)});CO.cust.push(c);CO.emg=c.id;if(!CO.wp)CO.wp=c.id;
 logEv("emergency "+e.n);SFX.play("siren");haptic("warn");toast("🚨 EMERGENCY: "+e.n+" at "+c.name+"!<br>2½ hours · pays "+money(c.price*1.5));addSpots(c)}
function emgFail(){var c=custById(CO.emg);CO.emg=null;if(!c)return;CO.cust=CO.cust.filter(function(x){return x!==c});rmSpots(c.id);if(CO.wp===c.id)CO.wp=null;
 CO.rep=Math.max(0,CO.rep-3);toast("⌛ Too late for "+c.name+". Reputation −3");SFX.play("buzz");updateSigns()}

/* ---------- staff ---------- */
function genCands(){CO.cands=[];var mx=CO.lvl>=4?5:4;for(var i=0;i<3;i++){var sk=rint(1,mx),sp=Math.random()<.4?"all":R(LK.filter(function(k){return CO.lic[k]}));
 CO.cands.push({id:"t"+(CO.nid++),name:R(TECHN),skill:sk,spec:sp,wage:40+sk*15+rint(0,10)})}}
function hire(i){var c=CO.cands[i];if(!c||CO.money<c.wage*3||CO.staff.length>=8)return;CO.money-=c.wage*3;CO.staff.push(c);CO.cands.splice(i,1);logEv("hire "+c.name);SFX.play("cash");save();menu("Office")}
function fire(id){CO.staff=CO.staff.filter(function(s){return s.id!==id});save();menu("Crew")}
function train(id){var s=CO.staff.find(function(x){return x.id===id});if(!s||s.skill>=5)return;var cost=150*s.skill;if(CO.money<cost)return;CO.money-=cost;s.skill++;s.wage+=12;SFX.play("level");save();menu("Crew")}
function stars(n){return "★".repeat(n)+"☆".repeat(5-n)}
/* A tech works one stop: needs the right products in the fleet's trucks */
function techDo(tech,c){if(!c.job||c.job.day!==CO.day)c.job=genJob(c);var miss=[],zones=[];
 c.job.list.forEach(function(it){if(it.done)return;var best=null,bt=99;for(var k in PE[it.p].ok){if(stockAll(k)>=20&&PE[it.p].ok[k]<bt){bt=PE[it.p].ok[k];best=k}}
  if(best){useStock(best,20);if(PE[it.p].zone)zones.push(it.p)}else if(!PE[it.p].zone)miss.push(PE[it.p].n)});
 var ch=.55+.08*tech.skill+(tech.spec==="all"||c.svc.indexOf(tech.spec)>=0?.1:0);
 zones.forEach(function(z){applyZone(c,z)});
 if(miss.length)return{ok:0,why:"no product for "+miss.slice(0,2).join(", ")};
 if(Math.random()>ch)return{ok:0,why:"couldn't find all the activity"};
 return{ok:1,rev:finishCust(c,tech)}}

/* ---------- rival ---------- */
function runAds(){if(CO.money<300)return;CO.money-=300;CO.ads+=2;CO.rival.rep=Math.max(5,CO.rival.rep-3);toast("📣 Ads booked: 2 extra leads tomorrow");SFX.play("cash");save();menu("Office")}

/* ---------- shop ---------- */
function buyProd(k,ti,n){var f=CO.fleet[ti],pr=prodPrice(k),b=0;if(!f||!canBuyP(k))return;
 for(var i=0;i<n;i++){if(CO.money<pr||tstock(ti)+100>tcap(ti))break;CO.money-=pr;f.stock[k]=(f.stock[k]||0)+100;b++}
 if(b){SFX.play("cash");logEv("buy "+b+"x "+k)}else toast(CO.money<pr?"Not enough money":"Truck is full");save();menu("Shop")}
function sellBack(k,ti){var f=CO.fleet[ti];if(!f||(f.stock[k]||0)<100)return;f.stock[k]-=100;CO.money+=Math.round(PRs[k].jug*.5);save();menu("Shop")}
function buyLic(k){var l=LIC[k];if(CO.lic[k]||CO.money<l.cost||CO.lvl<l.lvl)return;CO.money-=l.cost;CO.lic[k]=1;logEv("license "+k);SFX.play("level");haptic("success");
 toast("📜 "+l.n+" license! New "+l.n.toLowerCase()+" customers will start calling.");genDeals();save();menu("Office")}
function genDeals(){CO.deals={};var ks=PK.filter(canBuyP).sort(rand);ks.slice(0,3).forEach(function(k){CO.deals[k]=R([.7,.75,.8,.85])})}
function equip(k){var E=EQUIP[k];if(CO.money<E.c||CO.eq[k]>=E.max)return;CO.money-=E.c;CO.eq[k]++;if(k==="belt")rebar();SFX.play("cash");save();menu("Shop")}
var EQUIP={pow:{n:"Power sprayer",d:"Treat 40% faster",c:350,max:1},tank:{n:"Bigger tanks",d:"+50% product in your sprayer",c:250,max:2},
 belt:{n:"Tool belt",d:"Carry 1 more product",c:300,max:2},boots:{n:"Work boots",d:"Walk 25% faster",c:200,max:1}};
function hireMax(){return 8}
function buyTruck(k){var t=TRUCKS[k];if(CO.money<t.price||CO.fleet.length>=8)return;logEv("buy truck "+k);CO.money-=t.price;var s=slot(CO.fleet.length);
 CO.fleet.push({t:k,paint:0,stock:{},x:s[0],z:s[1],h:slotH()});mkFleet(CO.fleet.length-1);SFX.play("cash");save();menu("Office")}
function paintTruck(i,p){if(CO.money<150)return;CO.money-=150;CO.fleet[i].paint=p;applyPaint(i);save();menu("Fleet")}
function buyLot(i){var L=LOTS[i],p=lotBuy(L);if(CO.money<p||CO.owned[i])return;logEv("buy property "+lotTitle(L)+" "+lotDist(L));CO.money-=p;CO.owned[i]={c:null};
 CO.cust.filter(function(c){return c.lot===i}).forEach(function(c){rmSpots(c.id)});CO.cust=CO.cust.filter(function(c){return c.lot!==i});
 CO.leads=CO.leads.filter(function(c){return c.lot!==i});CO.calls=CO.calls.filter(function(c){return c.lot!==i});CO.rep=Math.min(100,CO.rep+2);SFX.play("cash");spawn();save();menu("Office")}
function paintLot(i,ci){if(CO.money<100||!CO.owned[i])return;CO.money-=100;CO.owned[i].c=CLRS[ci];recolor(BL[LOTS[i].bi],CLRS[ci]);save();menu("Company")}
function rent(){var r=0;for(var i in CO.owned)r+=Math.round(lotBuy(LOTS[i])*.012);return r}
function loan(){if((CO.debt||0)>0||CO.money>=300)return;CO.money+=500;CO.debt=550;save();menu("Office")}
function gps(id){CO.wp=id;resume();toast("GPS set. Follow the yellow beacon")}

/* ---------- end of the day ---------- */
function endDay(){logEv("end day "+CO.day+" money "+Math.round(CO.money));SFX.spray(false);SFX.engine(0,false);
 var rep=[],tr=0,ms=0,lost=[];
 if(CO.emg)emgFail();
 /* techs, best first, one truck each */
 var crew=CO.staff.slice().sort(function(a,b){return b.skill-a.skill}).slice(0,CO.fleet.length).map(function(s){return{s:s,cap:1+(s.skill>=3?1:0)+(s.skill>=5?1:0)}});
 CO.cust.slice().forEach(function(c){if(!due(c)||c.done)return;
  var t=crew.filter(function(x){return x.cap>0}).sort(function(a,b){var ma=a.s.spec==="all"||c.svc.indexOf(a.s.spec)>=0,mb=b.s.spec==="all"||c.svc.indexOf(b.s.spec)>=0;return (mb?1:0)-(ma?1:0)})[0];
  if(t){t.cap--;var r=techDo(t.s,c);if(r.ok){tr+=r.rev;rep.push("✅ "+t.s.name+" finished "+c.name+" (+"+money(r.rev)+")")}
   else{c.sat=Math.max(0,c.sat-8);c.next=CO.day+1;c.job=null;rmSpots(c.id);if(!c.plan)c._drop=1;rep.push("❌ "+t.s.name+" couldn't finish "+c.name+": "+r.why)}}
  else{ms++;c.sat=Math.max(0,c.sat-15);CO.rep=Math.max(0,CO.rep-4);c.next=CO.day+1;c.job=null;rmSpots(c.id);if(!c.plan)c._drop=1;
   if(c.svc.indexOf("lawn")>=0)c.health=Math.max(0,c.health-10)}});
 CO.cust=CO.cust.filter(function(c){return !c._drop});/* missed one-time calls are gone */
 /* unhappy customers leave; the rival poaches the shaky ones */
 CO.cust.slice().forEach(function(c){if(c.sat<25){lost.push("😡 "+c.name+" cancelled (unhappy)");CO.cust=CO.cust.filter(function(x){return x!==c})}
  else if(c.sat<50&&Math.random()<(CO.rival.rep>CO.rep?.25:.1)){lost.push("🥊 "+c.name+" switched to "+CO.rival.n);CO.rival.cust++;CO.cust=CO.cust.filter(function(x){return x!==c})}});
 CO.cust.forEach(function(c){if(c.svc.indexOf("lawn")>=0)c.health=Math.max(0,c.health-(c.preL>=CO.day?1:3))});
 var rv=CO.rival;rv.rep=Math.max(5,Math.min(95,rv.rep+rint(-2,3)+(rv.rep<CO.rep?1:-1)));rv.cust=Math.max(0,rv.cust+rint(-1,2));
 var w=0;CO.staff.forEach(function(s){w+=s.wage});var rn=rent(),pay=Math.min(CO.debt||0,60);CO.debt=(CO.debt||0)-pay;CO.money+=rn-w-pay;
 var earned=CO.stats.earnDay,day=CO.day,goalsDone=CO.goals.filter(function(g){return g.done}).length;
 CO.day++;CO.t=DAY0;var ss=season();CO.evt=EVT.indexOf(R(EVT.filter(function(e){return !e.s||e.s.indexOf(ss)>=0})));
 CO.cust.forEach(function(c){c.done=false;c.wrong=0;if(c.job&&c.job.day!==CO.day)c.job=null});CO.stats.earnDay=0;CO.wp=null;
 genLeads();genCalls();genCands();genGoals();genDeals();spawn();save();mode="menu";
 var nseas=season(day)!==ss?`<p><b>${SEAS[ss].e} ${SEAS[ss].n} has arrived!</b> <span class="m">Different pests and weeds are active now.</span></p>`:"";
 show(`<div class="box"><h2>Day ${day} complete</h2><p>You earned: <b>${money(earned)}</b><br>Tech revenue: ${money(tr)}<br>Wages: −${money(w)}<br>Rent income: +${money(rn)}${pay?"<br>Loan payment: −"+money(pay):""}${ms?"<br>Missed visits: "+ms+" (reputation and satisfaction dropped)":""}<br>Daily goals done: ${goalsDone}/3</p>
 ${rep.length?`<div class="m">${rep.join("<br>")}</div>`:""}${lost.length?`<p>${lost.join("<br>")}</p>`:""}
 ${nseas}<p><b>Day ${CO.day} · ${SEAS[ss].e} ${SEAS[ss].n} · ${EVT[CO.evt].n}</b><br><span class="m">${EVT[CO.evt].t}</span></p>
 <p class="m">📞 ${CO.calls.length} new service calls · 🏢 ${CO.leads.length} contract leads at the Office · 🥊 ${CO.rival.n}: ⭐${CO.rival.rep}</p>
 <p>Wallet: <b>${money(CO.money)}</b></p><button class="b p w" onclick="resume()">Start day ${CO.day}</button></div>`)}
