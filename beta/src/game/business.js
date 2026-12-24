/* Customers, daily stops, job generation, staff, rival, shop purchases and the end of the day. */

/* ---------- customers ---------- */
function pickSvcs(L,first){var a=lotSvc(L).filter(function(s){return CO.lic[s]});if(!a.length)return null;var f=first||svcNext(a);
 return[f].concat(svcOrder(a.filter(function(s){return s!==f})).slice(0,svcWant()-1))}
/* how many services one client signs up for */
function svcWant(){var crew=MP.on&&MP.mode==="coop"?Object.keys(MP.peers).length:0;/* co-op: more stops have work for everyone */
 return 1+(Math.random()<(crew?.75:.3)?1:0)+(crew>=1&&Math.random()<.35?1:0)+(crew>=3&&Math.random()<.3?1:0)}
/* Every service you're licensed for turns up about equally often. CO.sm counts how many new clients asked for each one, and the ones
   asked for least come first (with a little luck, so it isn't a fixed order). A new license starts level with the lowest, so its
   first jobs show up right away. Snow contracts are only offered from fall on. */
function svcLic(){return Object.keys(SVC).filter(function(k){return CO.lic[k]&&(k!=="snow"||season()>=2)})}
function svcSeen(l){var m=CO.sm=CO.sm||{},lo=1e9;l.svc.forEach(function(s){m[s]=(m[s]||0)+1});var a=svcLic();a.forEach(function(k){lo=Math.min(lo,m[k]||0)});if(lo>0&&lo<1e9)for(var k in m)m[k]=Math.max(0,m[k]-lo)}
function svcOrder(a){var m=CO.sm||{};return a.map(function(k){return[k,(m[k]||0)+Math.random()*1.8]}).sort(function(p,q){return p[1]-q[1]}).map(function(p){return p[0]})}
function svcNext(a){return svcOrder(a)[0]}
/* the next new client: the service whose turn it is, at a free property that can take it. Takes the lot out of the list. */
function svcLot(fr){var o=svcOrder(svcLic());for(var i=0;i<o.length;i++)for(var j=0;j<fr.length;j++)if(lotSvc(LOTS[fr[j]]).indexOf(o[i])>=0)return{lot:fr.splice(j,1)[0],s:o[i]};return null}
function priceFor(L,svcs){var m=0;svcs.forEach(function(s){m+=SVC[s].m});if(svcs.length>1)m*=.9;return Math.round(lotPrice(L)*m/5)*5}
function mk(lot,svcs){var L=LOTS[lot],k=lotKey(L),res=(k==="house"||k==="shack"||k==="mansion");
 return{id:"c"+(CO.nid++),lot:lot,prop:k,svc:svcs,plan:R([3,5,7]),next:CO.day,done:false,wrong:0,sat:70,
  name:uniqName(k,res,lot),price:priceFor(L,svcs),preL:0,preR:0,bar:0,tr:0,health:L.h0||70,job:null}}
/* customer names: no two customers, leads or calls share a name (adds a street number when the list runs out) */
var FAMX="Abbott,Adler,Ahmed,Archer,Barrett,Bianchi,Blackwood,Bowen,Brennan,Calloway,Cardenas,Castillo,Chavez,Cho,Cohen,Crawford,Dalton,Delgado,Diaz,Donovan,Duarte,Ellison,Espinoza,Farrell,Fischer,Fletcher,Flores,Fraser,Gallagher,Gibson,Goldberg,Grant,Gupta,Hale,Hansen,Harper,Hassan,Hernandez,Holloway,Ibarra,Ito,Jankowski,Jensen,Joshi,Keller,Khan,Kaplan,Lam,Larsen,Lindqvist,Lopez,Maddox,Malone,Marchetti,Mbeki,McKenna,Mendoza,Mercer,Nakamura,Navarro,Novak,Obrien,Olsen,Ortega,Osei,Park,Pereira,Petrov,Quinn,Ramos,Reyes,Romano,Russo,Salazar,Santos,Schmidt,Serrano,Shah,Singh,Sokolov,Sullivan,Suzuki,Tanaka,Thornton,Torres,Tran,Tucker,Ueda,Vargas,Vega,Walsh,Watkins,Weber,Yamada,Yates,Zamora,Zhang,Zielinski".replace("Obrien","O’Brien").split(",");/* more family names for homes */
function uniqName(k,res,lot){var used={};CO.cust.concat(CO.leads||[],CO.calls||[]).forEach(function(c){if(c.name)used[c.name]=1});
 var pool=(res?NAMES[k].concat(FAMX):NAMES[k]).map(function(n){return n+(res?" "+PROP[k].n:"")}).filter(function(n){return !used[n]});
 /* family names: one nobody has yet ("Dunn House" and "Dunn Shack" are both Dunn), or at least not one from the neighborhood */
 if(res&&pool.length){var L=LOTS[lot],fam={},near={},cut=function(n,p){return PROP[p]&&n.slice(-PROP[p].n.length-1)===" "+PROP[p].n?n.slice(0,-PROP[p].n.length-1):n.replace(/ #\d+$/,"")};
  CO.cust.concat(CO.leads||[],CO.calls||[]).forEach(function(c){if(!c.name||["house","shack","mansion"].indexOf(c.prop)<0)return;var f=cut(c.name,c.prop),l=LOTS[c.lot];fam[f]=1;if(L&&l&&Math.hypot(l.x-L.x,l.z-L.z)<150)near[f]=1});
  var A=pool.filter(function(n){return !fam[cut(n,k)]}),B=pool.filter(function(n){return !near[cut(n,k)]});if(A.length)pool=A;else if(B.length)pool=B}
 if(pool.length)return R(pool);var n=R(NAMES[k])+(res?" "+PROP[k].n:"");return n+" #"+(100+lot)}
function usedLots(){var u={};CO.cust.forEach(function(c){u[c.lot]=1});CO.leads.forEach(function(c){u[c.lot]=1});CO.calls.forEach(function(c){u[c.lot]=1});for(var i in CO.owned)u[i]=1;var cl=typeof mpClaimed==="function"?mpClaimed():{};for(var j in cl)u[j]=1;return u}
function freeLots(){var u=usedLots(),a=[];LOTI.forEach(function(i){if(LOTS[i]&&!u[i]&&pickSvcs(LOTS[i]))a.push(i)});return a.sort(rand)}
/* Contracts (recurring) are picked up at the Office */
/* 5 new jobs a day, a random mix of recurring contracts and one-time calls. A good reputation and ads tip the mix toward contracts. */
var NEWJOBS=5;
function genLeads(){var n=Math.min(4,rint(1,2)+(CO.rep>CO.rival.rep?1:0)+(CO.rep>70?1:0)+(CO.ads?1:0)),fr=freeLots(),q;CO.ads=0;CO.leads=[];CO._nl=n;
 while(CO.leads.length<n&&(q=svcLot(fr))){var l=mk(q.lot,pickSvcs(LOTS[q.lot],q.s));svcSeen(l);l.plan=R([3,5,7]);l.price=Math.round(l.price*(l.plan>=7?1.1:.95));CO.leads.push(l)}}
/* One-time service calls come in by phone every morning: new stops every day */
function genCalls(){var n=NEWJOBS-(CO._nl!=null?CO._nl:2),fr=freeLots().filter(function(i){return !CO.leads.some(function(l){return l.lot===i})});CO.calls=[];var q;
 while(CO.calls.length<n&&(q=svcLot(fr))){var l=mk(q.lot,[q.s]);svcSeen(l);l.plan=0;l.price=Math.round(l.price*1.25);CO.calls.push(l)}}
function acceptCall(i){var l=CO.calls.splice(i,1)[0];if(!l)return;l.next=CO.day;l.hist=[{d:CO.day,t:"📞 Called in for a one-time visit"}];CO.cust.push(l);SFX.play("click");addSpots(l);toast("✅ "+l.name+": one-time, due today");save();menu(tab)}
function acc(i){var l=CO.leads.splice(i,1)[0];if(!l)return;l.next=CO.day+1;l.hist=[{d:CO.day,t:"✍️ Signed up: every "+l.plan+" days"}];CO.cust.push(l);SFX.play("click");toast("✅ "+l.name+": every "+l.plan+" days, first visit tomorrow");save();menu(tab)}
function due(c){if(season()===3&&!c.emg)return snowDue(c);return c.next<=CO.day}
function plan(p){return p?"Every "+p+" days":"One-time"}

/* ---------- what's wrong at a stop today (procedural every visit) ---------- */
function genJob(c){var L=LOTS[c.lot],list=[],s=season(),E=EVT[CO.evt],day=CO.day;
 function wt(p){var w=SEAS[s].w[p];w=w==null?1:w;if(!pestOpen(p))return 0;/* only what you can treat at your level */if(PE[p].task)return w;if(E.b&&E.b.indexOf(p)>=0)w*=3;if(isNight()&&PE[p].night)w*=2;return w}
 function pickW(arr,mod){var t=0,ws=arr.map(function(p){var w=wt(p)*(mod?mod(p):1);t+=w;return w});if(t<=0)return null;var r=Math.random()*t;for(var i=0;i<arr.length;i++){r-=ws[i];if(r<=0)return arr[i]}return arr[arr.length-1]}
 function add(p,pt,name,o){if(!pestOpen(p))return;pt=[pt[0],pt[1]];for(var t=0;t<6;t++){var cl=list.some(function(q){return Math.hypot(q.x-pt[0],q.z-pt[1])<(PE[p].zone||PE[q.p].zone?1.2:2.6)});if(!cl)break;var an=Math.random()*6.283;pt[0]+=Math.cos(an)*1.6;pt[1]+=Math.sin(an)*1.6}list.push({p:p,n:name||PE[p].n,x:pt[0],z:pt[1],done:0,hp:(o&&o.hp)||1,lawn:!!(o&&o.lawn),fl:(o&&o.fl)||0});if(o&&o.bd)list[list.length-1].bd=1;if(o&&o.sp)list[list.length-1].sp=o.sp}
 function jit(st,a){return[st[1]+(Math.random()-.5)*a,st[2]+(Math.random()-.5)*a]}
 var sites=lotSites(L);
 function fromSites(svc,n,mod){var ss=sites.filter(function(st){return sitePests(st[3]).some(function(p){return PE[p].svc===svc})}).sort(rand);
  for(var i=0;i<Math.min(n,ss.length);i++){var cand=sitePests(ss[i][3]).filter(function(p){return PE[p].svc===svc&&!PE[p].at}),p=pickW(cand,mod);if(p)add(p,jit(ss[i],1.2),ss[i][0],{fl:ss[i][4]||0})}}
 /* outside pests: lawn, yard or under the eaves */
 function atPt(at){if(at==="lawn")return L.lawn?rectPt(L.lawn,.7):yardPt(L);if(at==="eave"){var ev=sites.filter(function(st){return /wasp/.test(st[3])});if(ev.length)return jit(R(ev),1.4)}return yardPt(L)}
 function outside(svc,n){var pool=PEK.filter(function(p){return PE[p].svc===svc&&PE[p].at&&!(PE[p].at==="lawn"&&!L.lawn&&PE[p].k==="mound")});
  for(var i=0;i<n;i++){var p=pickW(pool);if(p)add(p,atPt(PE[p].at),null,{lawn:PE[p].at==="lawn"&&!!L.lawn})}}
 function pool(f){return PEK.filter(function(p){return f(PE[p])})}
 if(s===3&&!c.emg)snowJob(c,L,add);else c.svc.forEach(function(sv){extraJob(c,L,sv,add,s,day);
  if(sv==="pest"){var bar=c.bar>=day;fromSites("pest",rint(2,4)-(bar?1:0),function(p){return bar&&/wasp|spider|scorpion|ant/.test(p)?.35:1});if(Math.random()<.2*wt("yellowjacket"))outside("pest",1);if(!bar)add("barrier",zonePos(L,"barrier"))}
  if(sv==="termite"){var tr=c.tr>=day;if(!tr||Math.random()<.35)fromSites("termite",tr?1:rint(1,2));if(!tr)add("trench",zonePos(L,"trench"))}
  if(sv==="rodent")fromSites("rodent",rint(1,3));
  if(sv==="bedbug")fromSites("bedbug",rint(2,3));
  if(sv==="wild")outside("wild",rint(1,2));
  if(sv==="bird")outside("bird",rint(1,2));
  if(sv==="mow"||sv==="tree")landJob(c,L,sv,add,s);
  /* what's eating or infecting the trees and shrubs today */
  if(sv==="tree"){var tp=pool(function(P){return P.svc==="tree"&&P.k==="tree"}),had={},on={};for(var i=0,n=rint(1,3);i<n;i++){var p=pickW(tp,function(q){return had[q]?0:hostWt(L,q)});if(p){var ht=hostPick(L,p,on);had[p]=1;on[ht.k]=1;add(p,[ht.x,ht.z],PE[p].n+" on the "+spName(ht.k).toLowerCase(),{sp:ht.k})}}}
  if(sv==="outdoor"){for(var i=0,n=rint(1,3);i<n;i++){var p=pickW(["mosquito","tick","fireant","flea","chigger","noseeum","harvestant"]);if(p)add(p,yardPt(L),null,{lawn:!!L.lawn&&p!=="mosquito"})}}
  if(sv==="lawn"&&L.lawn){var pre=c.preL>=day,n=WEEDS[s];if(pre)n=Math.round(n*.25);else if(E.weeds)n*=E.weeds;
   var wp=pool(function(P){return P.lawn&&P.weed});for(var i=0;i<n;i++){var p=pickW(wp);if(p)add(p,rectPt(L.lawn),null,{lawn:1})}
   /* a longer list of diseases doesn't mean a sicker lawn: about one patch a visit, whatever is going round */
   var pp=pool(function(P){return P.lawn&&P.k==="patch"}).filter(function(p){return p!=="thin"}),pw=0;pp.forEach(function(p){pw+=wt(p)});var ps=Math.min(1,12/Math.max(1,pw));
   pp.forEach(function(p){var ch=Math.min(.45,.1*ps*wt(p))*(p==="moss"&&c.health<50?2:1);if(Math.random()<ch)add(p,rectPt(L.lawn,.6),null,{lawn:1})});
   if(c.health<55)add("thin",rectPt(L.lawn,.6),null,{lawn:1});
   if(!pre)add("lawnpre",zonePos(L,"lawnpre"));if(c.health<85)add("feed",zonePos(L,"feed"))}
  if(sv==="rock"&&L.rocks.length){var pre=c.preR>=day,n=rint(2,4)+(s===0?1:0)-(s===3?2:0);if(pre)n=Math.round(n*.25);else if(E.weeds)n*=E.weeds;if(mulFresh(c.lot))n=Math.round(n*.6);/* fresh mulch smothers weeds */
   for(var i=0;i<n;i++){var p=pickW(["bedweed","bedweed","bedgrass","ivy","bermuda","thistle","vines","bindweed","horsetail","kudzu"],function(p){return p==="ivy"||p==="horsetail"||p==="kudzu"?.4:p==="bedweed"?1:.6});if(p){var bd=R(L.rocks);add(p==="bedweed"&&bedMulch(bd)?"mulchweed":p,rectPt(bd,.85))}}
   if(!pre)add("rockpre",zonePos(L,"rockpre"))}});
 if(!list.length){var any=sites.filter(function(st){return st[3]}).sort(rand)[0];if(any){var cand=sitePests(any[3]).filter(function(p){return CO.lic[PE[p].svc]&&pestOpen(p)});add(cand.length?R(cand):"spider",jit(any,1),any[0],{fl:any[4]||0})}else add("spider",zonePos(L,"barrier"))}
 return{day:day,list:list}}

/* ---------- finishing a stop ---------- */
function applyZone(c,p,k){var d=CO.day,du=k&&PRs[k]&&PRs[k].dur;
 if(p==="lawnpre"){c.preL=d+(du||21);CO.stats.pre++}else if(p==="rockpre"){c.preR=d+(du||21);CO.stats.pre++}
 else if(p==="barrier")c.bar=d+10;else if(p==="rodstn")c.rst=d+(du||30);else if(p==="bareground"){c.preV=d+(du||60);CO.stats.pre++}else if(p==="trench")c.tr=d+(du||60);else if(p==="feed")c.health=Math.min(100,c.health+20);
 goalEv("zone");updateLawn(c.lot)}
/* days in a row this client's visit was missed (snow work has its own daily schedule) */
function lateDays(c){return !c||c.emg||season()===3?0:c.late||0}
function lateHit(n){return Math.min(25,10+5*n)}/* happiness lost: 15 the first missed day, then 20, then 25 */
function finishCust(c,tech){var late=lateDays(c);var mult=1,E=EVT[CO.evt];
 if(E.pay&&E.pay.indexOf(c.prop)>=0)mult*=1.25;if(E.paySvc&&c.svc.some(function(s){return E.paySvc.indexOf(s)>=0}))mult*=1.25;
 var night=!tech&&isNight();if(night)mult*=1.2;
 var rev=Math.round(jobBase(c)*mult*(tech?.8:1+(CO.rep-50)/200)),perfect=!tech&&c.wrong===0,tip=perfect&&!late&&c.sat>=60?Math.round(rev*.15):0;
 if(c.emg)rev=Math.round(rev*1.5);
 var weedy=c.job?c.job.list.filter(function(i){return PE[i.p].weed}).length:0,preOn=(c.svc.indexOf("lawn")>=0&&c.preL>=CO.day)||(c.svc.indexOf("rock")>=0&&c.preR>=CO.day);
 var gain=tech?(tech.skill-3)*3+2:(perfect?8:3)+(preOn&&weedy<=1?5:0)+wornSum("sat")+(CO.eq.tab?3:0);
 if(late&&gain>0)gain/=2;/* a late visit wins back only half */c.sat=Math.max(0,Math.min(100,c.sat+gain));
 if(late&&c.plan&&typeof cliHist==="function")cliHist(c,"⏰ Visited "+late+" day"+(late>1?"s":"")+" late");c.late=0;
 if(c.svc.indexOf("lawn")>=0)c.health=Math.min(100,c.health+6);
 logEv("job done "+c.name+" +$"+(rev+tip)+(tech?" (tech "+tech.name+")":"")+" wrong "+c.wrong);
 CO.money+=rev+tip;CO.stats.jobs++;CO.stats.earned+=rev+tip;CO.stats.earnDay+=rev+tip;goalEv("earn",null,rev+tip);
 if(!tech){CO.rep=Math.min(100,CO.rep+(perfect&&!late?3:1));addXP(perfect?30:20);goalEv("job");if(perfect){CO.stats.perfect++;goalEv("perfect")}if(night){CO.stats.night++;goalEv("night")}}
 if(tech)addXP(4);/* crews earn the company a little XP too */
 if(c.emg){CO.stats.emg++;addXP(40);goalEv("emg");CO.emg=null}
 c.done=true;c.job=null;if(c.plan)c.next=CO.day+c.plan;else CO.cust=CO.cust.filter(function(x){return x!==c});
 if(CO.wp===c.id)CO.wp=null;rmSpots(c.id);updateLawn(c.lot);return rev+tip}

/* ---------- emergencies pop up during the day ---------- */
function emgTick(dt){if(season()===3||CO.emg||CO.t>WORKEND-150||CO.t<OPEN||CO.tut>=0&&CO.tut<6)return;
 if(Math.random()>=1-Math.pow(1-.0007,dt*60))return;/* by game time, not by frame: the same odds at 30, 60 or 120 fps */
 var opts=EMG.filter(function(e){return CO.lic[e.svc]&&pestOpen(e.p)});if(!opts.length)return;var e=R(opts);
 var lots=[];LOTI.forEach(function(i){if(!LOTS[i]||CO.owned[i]||CO.cust.some(function(c){return c.lot===i&&due(c)&&!c.done}))return;if(lotSvc(LOTS[i]).indexOf(e.svc)>=0)lots.push(i)});if(!lots.length)return;
 var li=R(lots),c=mk(li,[e.svc]),L=LOTS[li];c.plan=0;c.next=CO.day;c.emg={until:CO.t+150,n:e.n};c.price=Math.round(lotPrice(L)*2.2/5)*5;
 var ex=CO.cust.find(function(x){return x.lot===li});if(ex){c.name=ex.name}
 var st=lotSites(L).filter(function(s){return !s[4]&&s[3].indexOf(e.p)>=0})[0],pt=PE[e.p].lawn?rectPt(L.lawn||{x:L.x,z:L.z,w:4,d:4}):PE[e.p].rock?rectPt(L.rocks[0]):st?[st[1],st[2]]:yardPt(L);
 c.job={day:CO.day,list:[{p:e.p,n:e.n,x:pt[0],z:pt[1],done:0,hp:2.5,lawn:!!PE[e.p].lawn}]};
 CO.cust=CO.cust.filter(function(x){return !(x.lot===li&&x.plan===0)});CO.cust.push(c);CO.emg=c.id;if(!CO.wp)CO.wp=c.id;
 logEv("emergency "+e.n);SFX.play("siren");haptic("warn");toast("🚨 EMERGENCY: "+e.n+" at "+c.name+"!<br>2½ hours · pays "+money(c.price*1.5));addSpots(c)}
function emgFail(){var c=custById(CO.emg);CO.emg=null;if(!c)return;CO.cust=CO.cust.filter(function(x){return x!==c});rmSpots(c.id);if(CO.wp===c.id)CO.wp=null;
 CO.rep=Math.max(0,CO.rep-3);toast("⌛ Too late for "+c.name+". Reputation −3");SFX.play("buzz");updateSigns()}

/* ---------- staff ---------- */
function genCands(){CO.cands=[];var mx=CO.lvl>=15?5:4;for(var i=0;i<3;i++){var sk=rint(1,mx),sp=Math.random()<.4?"all":R(LK.filter(function(k){return CO.lic[k]}));
 CO.cands.push({id:"t"+(CO.nid++),name:R(TECHN),skill:sk,spec:sp,wage:40+sk*15+rint(0,10)})}}
function hire(i){var c=CO.cands[i];if(!c||CO.money<c.wage*3||CO.staff.length>=hireMax())return;CO.money-=c.wage*3;CO.staff.push(c);CO.cands.splice(i,1);logEv("hire "+c.name);SFX.play("cash");if(CO.staff.length>CO.fleet.length)toast("👷 "+c.name+" hired. Heads up: you have more techs than trucks, so someone will sit out. Buy a truck at the 🚚 Truck dealer.");save();menu("Office")}
function fire(id){CO.staff=CO.staff.filter(function(s){return s.id!==id});save();menu("Crew")}
/* the old one-star Train is gone (skills are worked out from the five stats now): train the tech's weakest work stat instead */
function train(id){var s=CO.staff.find(function(x){return x.id===id});if(!s)return;techFix(s);var k=TSTATS.filter(function(t){return t.svc.length}).sort(function(a,b){return (s.sx[a.k]||1)-(s.sx[b.k]||1)})[0].k;trainSvc(id,k)}
function stars(n){return "★".repeat(n)+"☆".repeat(5-n)}
/* A tech works one stop: needs the right products in the fleet's trucks */
function techDo(tech,c){if(!c.job||c.job.day!==CO.day)c.job=genJob(c);var miss=[],need=[],zones=[],use=[],plan={},land=[];
 /* plan first: if anything is missing the tech can't finish, so nothing gets used up for a job that fails */
 c.job.list.forEach(function(it){if(it.done)return;if(PE[it.p].task){var tk=ownKind(PE[it.p].task,PE[it.p].min||0);if(!tk)need.push(TASKW[PE[it.p].task]);else land.push([it,tk]);return}var best=null,bt=99;for(var k in PE[it.p].ok){if(stockAll(k)-(plan[k]||0)>=20&&PE[it.p].ok[k]<bt){bt=PE[it.p].ok[k];best=k}}
  if(best){plan[best]=(plan[best]||0)+20;use.push(best);if(PE[it.p].zone)zones.push([it.p,best])}else if(!PE[it.p].zone)miss.push(PE[it.p].n)});
 if(!miss.length&&!need.length){use.forEach(function(k){useStock(k,20)});land.forEach(function(a){techLand(c,a[0],a[1])})}else zones=[];
 var ch=.55+.08*tech.skill+(tech.spec==="all"||c.svc.indexOf(tech.spec)>=0?.1:0);
 zones.forEach(function(z){applyZone(c,z[0],z[1])});
 var uq=function(a){return a.filter(function(x,i){return a.indexOf(x)===i}).slice(0,2)};
 if(miss.length||need.length)return{ok:0,why:[miss.length?"no product for "+uq(miss).join(" or "):"",need.length?"no "+uq(need).join(" or ")+" to use":""].filter(Boolean).join(", ")};
 if(Math.random()>ch)return{ok:0,why:"couldn't find all the activity"};
 return{ok:1,rev:finishCust(c,tech)}}

/* ---------- rival ---------- */
function runAds(){if(CO.money<300)return buyNo("💸 Not enough money: you need "+money(300)+".");CO.money-=300;CO.ads+=2;CO.rival.rep=Math.max(5,CO.rival.rep-3);toast("📣 Ads booked: 2 extra leads tomorrow");SFX.play("cash");save();menu("Office")}

/* ---------- stores ---------- */
/* Products go into your hotbar, then pockets, then a truck parked at the store. "Ship" sends them to your storage room instead. */
function nearTrucks(){var a=[];CO.fleet.forEach(function(f,i){if(Math.hypot(pl.position.x-f.x,pl.position.z-f.z)<30)a.push("tr"+i)});return a}
function buyProd(k,n,ship){var pr=prodPrice(k)+(ship?10:0),b=0,P=PRs[k];if(!canBuyP(k))return;resizeInv();
 for(var i=0;i<n;i++){if(CO.money<pr)break;var left=addItem({k:k,u:P.size},ship?["st"]:["hot","pk"].concat(nearTrucks()));
  if(left>0){if(left<P.size){/* partly fit: undo */useFrom(ship?["st"]:["hot","pk"].concat(nearTrucks()),k,P.size-left)}break}CO.money-=pr;b++}
 if(b){SFX.play("cash");logEv("buy "+b+"x "+k+(ship?" ship":""));toast("🛒 Bought "+b+" × "+P.n+(ship?" (shipped to your storage room)":"")+(b<n?(CO.money<pr?". Ran out of money for the rest.":". No room for the rest."):""))}
 else toast(CO.money<pr?"Not enough money":ship?"Your storage room is full":"No room: your hotbar, pockets and nearby truck are full");rebar();save();menu(tab)}
function buyNo(m){toast(m);SFX.play("buzz");haptic("light")}
function buyTool(k){var t=TOOLS[k];if(lkd(t))return buyNo("🔒 Unlocks at level "+t.lvl+".");if(CO.money<t.price)return buyNo("💸 Not enough money: you need "+money(t.price)+".");if(!bigBuy(t.price,"the "+t.n))return;resizeInv();if(addItem({t:1,k:k},["hot","pk"].concat(nearTrucks(),["st"]))>0){toast(t.big?"No room: free a hotbar slot or a storage room shelf.":"No room for it. Free up a slot first.");return}
 CO.money-=t.price;SFX.play("cash");toast("🛒 "+t.e+" "+t.n+" bought");rebar();save();menu(tab)}
function buyCloth(k){var c=CLOTH[k];if(CO.closet[k]||CO.money<c.price||lkd(c))return;CO.money-=c.price;CO.closet[k]=1;SFX.play("cash");toast("🛍️ "+c.n+" bought. Put it on below or in 🎒 Bag → Outfit.");save();menu(tab)}
/* changing clothes can't strand items: those slots must be empty first */
function wear(k){var c=CLOTH[k];if(!CO.closet[k])return;var old=CO.wear[c.s];CO.wear[c.s]=k;var h=hotSize(),p=pocketSize();
 var bad=CO.inv.hot.slice(h).some(function(x){return x})||CO.inv.pk.slice(p).some(function(x){return x});
 if(bad){CO.wear[c.s]=old;toast("Empty the pockets / hotbar slots you'd lose first");SFX.play("buzz");return}
 CO.inv.hot.length=Math.min(CO.inv.hot.length,h);CO.inv.pk.length=Math.min(CO.inv.pk.length,p);if(CO.hand>=h)CO.hand=0;resizeInv();dress();SFX.play("click");rebar();save();menu(tab)}
function buyShelf(ti){var f=CO.fleet[ti];var U=f&&TUPG.steps[f.shelf||0];if(!U||lkd(U)||CO.money<U.c)return;CO.money-=U.c;f.shelf=(f.shelf||0)+1;resizeInv();SFX.play("cash");toast(U.e+" "+U.n+" installed in "+TRUCKS[f.t].n+" #"+(ti+1));save();menu(tab)}
function buyBase(i){var B=BASES[i%3];if(CO.bases[i]||CO.money<B.price||lkd(B))return;if(!bigBuy(B.price,B.n||"this property"))return;CO.money-=B.price;CO.bases[i]=1;resizeInv();updateBaseSigns();SFX.play("level");haptic("success");
 logEv("buy base "+i);toast("🔑 "+B.e+" "+B.n+" is yours! +"+B.trk+" truck slots, +"+B.tch+" tech slots, +"+B.sl+" storage slots");save();menu(tab)}
function buyLic(k){var l=LIC[k];if(CO.lic[k]||CO.money<l.cost||lkd(l))return;if(!bigBuy(l.cost,(l.n||"this")+" license"))return;CO.money-=l.cost;CO.lic[k]=1;logEv("license "+k);SFX.play("level");haptic("success");
 toast("📜 "+l.n+" license! New "+l.n.toLowerCase()+" customers will start calling.");genDeals();save();menu("Office")}
function genDeals(){CO.deals={};var ks=PK.filter(canBuyP).sort(rand);ks.slice(0,4).forEach(function(k){CO.deals[k]=R([.7,.75,.8,.85])})}
function equip(k){var E=EQUIP[k];if(lkd(E))return buyNo("🔒 Unlocks at level "+E.lvl+".");if(CO.eq[k]>=E.max)return buyNo("✅ You already have the most you can use.");if(CO.money<E.c)return buyNo("💸 Not enough money: you need "+money(E.c)+".");CO.money-=E.c;CO.eq[k]++;SFX.play("cash");toast(E.e+" "+E.n+" installed");save();menu(tab)}
function hireMax(){return 8}
function bigBuy(p,what){var lim=OPT.cfm==null?5000:OPT.cfm;return !lim||p<lim||confirm("Buy "+what+" for $"+Math.round(p).toLocaleString()+"?")}
function buyTruck(k){var t=TRUCKS[k];if(!t||CO.money<t.price||CO.fleet.length>=garageCap()||lkd(t))return;if(!bigBuy(t.price,"the "+t.n))return;logEv("buy truck "+k);CO.money-=t.price;var s=parkSpot(CO.fleet.length);
 CO.fleet.push({t:k,paint:typeof DPC==="number"&&PAINT[DPC]!=null?DPC:0,inv:[],x:s.p[0],z:s.p[1],h:s.h,cond:100,prob:null,odo:0,tanks:[],skid:null});fixTanks(CO.fleet[CO.fleet.length-1]);resizeInv();mkFleet(CO.fleet.length-1);SFX.play("cash");toast("🚚 New "+t.n+" parked in your garage"+(skidOK(k)?". It comes with a bare bed: buy a spray skid at any dealer and mount it in Fleet":""));save();menu(tab)}
function paintTruck(i,p){if(CO.money<150)return buyNo("💸 Not enough money: you need "+money(150)+".");CO.money-=150;CO.fleet[i].paint=p;applyPaint(i);save();menu(tab)}
function buyLot(i){var L=LOTS[i],p=lotBuy(L);if(CO.owned[i])return;if(CO.money<p)return buyNo("💸 Not enough money: you need "+money(p)+".");if(!bigBuy(p,lotTitle(L)))return;logEv("buy property "+lotTitle(L)+" "+lotDist(L));CO.money-=p;CO.owned[i]={c:null};
 CO.cust.filter(function(c){return c.lot===i}).forEach(function(c){rmSpots(c.id)});CO.cust=CO.cust.filter(function(c){return c.lot!==i});
 CO.leads=CO.leads.filter(function(c){return c.lot!==i});CO.calls=CO.calls.filter(function(c){return c.lot!==i});CO.rep=Math.min(100,CO.rep+2);SFX.play("cash");spawn();save();menu(tab)}
function paintLot(i,ci){if(!CO.owned[i])return;if(CO.money<100)return buyNo("💸 Not enough money: you need "+money(100)+".");CO.money-=100;CO.owned[i].c=CLRS[ci];recolor(BL[LOTS[i].bi],CLRS[ci]);save();menu("Company")}
function rent(){var r=0;for(var i in CO.owned)r+=Math.round(lotBuy(LOTS[i])*.012);return r}
function loan(){if((CO.debt||0)>0||CO.money>=300)return;CO.money+=500;CO.debt=550;save();menu("Office")}
function gps(id){CO.wp=id;resume();toast("GPS set. Follow the yellow beacon")}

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
 genLeads();genCalls();genCands();genGoals();genDeals();spawn();var tb=truckDay();morningLoad();save();mode="menu";if(coopHost()){MP.dirty=true;MP.snapT=0;mpNews("🌙 "+(MP.me.name||"The host")+" ended day "+day+". Earned "+money(earned)+".","cash")}
 var nseas=season(day)!==ss?(ss===3?`<p><b>❄️ Winter has arrived!</b> <span class="m">10 days of snow and ice. Pest and lawn work stops: plow driveways and lots, de-ice, shovel walks and salt steps. Plows and de-icer rigs are at the truck dealers, snow tools at the Equipment store, and ice melt at the Supply Store.</span></p>`:`<p><b>${SEAS[ss].e} ${SEAS[ss].n} has arrived!</b> <span class="m">${season(day)===3?"The snow is over. Pest, lawn and yard work is back.":"Different pests and weeds are active now."}</span></p>`):"";
 /* costs charged during the wrap-up itself (yard waste left out, refuels, truck trouble) belong to the day that just ended */
 if(LG){LG0.inc=JSON.parse(JSON.stringify(LG.inc));LG0.exp=JSON.parse(JSON.stringify(LG.exp))}
 var NL=CO.led;if(NL&&NL!==LG&&NL.d===CO.day){["inc","exp"].forEach(function(b){for(var k in NL[b])LG0[b][k]=(LG0[b][k]||0)+NL[b][k]});CO.led={d:CO.day,m0:CO.money,inc:{},exp:{}}}
 var LGH=ledHtml(LG0,{inc:{"Rent income":rn},exp:{"Wages":w,"Loan payments":pay},net:CO.money-LG0.m0});
 show(`<div class="box daysum"><h2>🌙 Day ${day} summary</h2>${LGH}<p class="m">Jobs you finished: ${money(earned)} · Daily goals done: ${goalsDone}/3${ms?" · ⚠️ Missed visits: "+ms+" (reputation and happiness dropped)":""}</p>${missed.length?`<div class="m">⏰ Missed: ${missed.slice(0,8).join(", ")}${missed.length>8?" and "+(missed.length-8)+" more":""}</div>`:""}
 ${rep.length?`<div class="m">${rep.join("<br>")}</div>`:""}${lost.length?`<p>${lost.join("<br>")}</p>`:""}
 ${nseas}<p><b>Day ${CO.day} · ${SEAS[ss].e} ${SEAS[ss].n} (day ${seasonDay()} of ${SEASL[ss]})${ss===3?" · "+wxText():""} · ${EVT[CO.evt].n}</b><br><span class="m">${EVT[CO.evt].t}</span></p>
 <p class="m">📋 ${CO.calls.length+CO.leads.length} new clients called (${CO.leads.length} recurring) · 🥊 ${CO.rival.n}: ⭐${CO.rival.rep}</p>
 ${tb?`<div class="box warn"><b>🔧 Truck trouble:</b> ${tb}</div>`:""}${warnHtml()}<p>Wallet: <b>${money(CO.money)}</b></p><button class="b p w" onclick="resume()">✅ Accept and start day ${CO.day}</button></div>`)}
