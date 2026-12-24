/* Techs: a 1-5 star rating for every service, a daily stop limit you can upgrade (5 → 20),
   and a crew size set by your garage space. Loaded after business.js and menus.js. */
function techSvcs(){return Object.keys(SVC)}
var TSVE={pest:"🐜",termite:"🪵",lawn:"🌱",rock:"🪨",rodent:"🐀",bird:"🐦",wild:"🦝",outdoor:"🦟",bedbug:"🛏️",mow:"🚜",tree:"🌳",snow:"❄️",veg:"🚧"};
/* 5 stats, rolled once when a tech applies. Each service's star rating comes from its stat;
   Customer care earns tips and reputation instead. */
var TSTATS=[{k:"bug",n:"Bug know-how",e:"🐜",svc:["pest","termite","bedbug","outdoor"]},{k:"crit",n:"Critter handling",e:"🐀",svc:["rodent","wild","bird"]},
 {k:"turf",n:"Turf & plants",e:"🌱",svc:["lawn","rock","veg","tree"]},{k:"gear",n:"Equipment",e:"🚜",svc:["mow","snow"]},{k:"care",n:"Customer care",e:"🤝",svc:[]}];
function tstatOf(svc){for(var i=0;i<4;i++)if(TSTATS[i].svc.indexOf(svc)>=0)return TSTATS[i].k;return "bug"}
function techRollSx(sk,spec){var sx={},sg=spec&&spec!=="all"&&spec!=="none"?tstatOf(spec):null;TSTATS.forEach(function(t){var v=t.k==="care"?rint(1,5):spec==="all"?sk+rint(-1,0):t.k===sg?sk+rint(1,2):sk+rint(-1,1);sx[t.k]=Math.max(1,Math.min(5,v))});return sx}
/* older techs: work their stats out from the old per-service stars */
function techSxFrom(st){var sx={};TSTATS.forEach(function(t){if(t.k==="care"){sx.care=3;return}var v=t.svc.map(function(k){return st[k]||1}),a=v.reduce(function(p,q){return p+q},0)/v.length;sx[t.k]=Math.max(1,Math.min(5,Math.round(a)))});return sx}
function techRoll(sk,spec){var sx=techRollSx(sk,spec),st={};techSvcs().forEach(function(k){st[k]=sx[tstatOf(k)]});return st}
function techAvg(s){var st=s.st||{},ks=techSvcs(),t=0;ks.forEach(function(k){t+=st[k]||1});return t/ks.length}
function techStar(s,c){var st=s.st||{},v=c.svc.map(function(k){return st[k]||1});return v.length?v.reduce(function(a,b){return a+b},0)/v.length:techAvg(s)}
function techFix(s){if(!s.sx)s.sx=s.st?techSxFrom(s.st):techRollSx(s.skill||2,s.spec||"all");s.st={};techSvcs().forEach(function(k){s.st[k]=s.sx[tstatOf(k)]||1});s.skill=Math.max(1,Math.min(5,Math.round(techAvg(s))));return s}
/* stops per tech per day */
function stopsNow(t){if(t)return Math.max(5,Math.min(20,t.stops||5));var m=5;(CO.staff||[]).forEach(function(x){m=Math.max(m,stopsNow(x))});return m}
/* each extra stop raises that tech's daily pay (paid every day with wages), more for each stop */
function stopsCost(t){var n=stopsNow(t);return n>=20?0:stopsRaise(t,n)}
function stopsRaise(t,n){return Math.round(25*Math.pow(1.08,n-5))}
function buyStops(id){var t=CO.staff.find(function(x){return x.id===id});if(!t||coopGuest())return;var n=stopsNow(t);if(n>=20)return;var r=stopsRaise(t,n);
 if(!confirm(t.name+": +1 stop a day for +"+money(r)+"/day pay?"))return;t.stops=n+1;t.wage+=r;t.stopPay=(t.stopPay||0)+r;SFX.play("level");toast("🗓️ "+t.name+" now does "+t.stops+" stops a day · pay "+money(t.wage)+"/day");save();menu(tab)}
function dropStop(id){var t=CO.staff.find(function(x){return x.id===id});if(!t||coopGuest())return;var n=stopsNow(t);if(n<=5)return;var r=stopsRaise(t,n-1),paid=Math.min(r,t.stopPay||0);t.stops=n-1;t.wage=Math.max(20,t.wage-paid);t.stopPay=Math.max(0,(t.stopPay||0)-paid);toast("🗓️ "+t.name+" back to "+t.stops+" stops a day · pay "+money(t.wage)+"/day");save();menu(tab)}
/* garages hold your crew */
function techCap(){return garageCap()}
/* training: raise one stat by a star (it raises every service under it) */
function trainCost(v){return 300*v}
function trainSvc(id,k){var s=CO.staff.find(function(x){return x.id===id});if(!s)return;techFix(s);var g=TSTATS.some(function(t){return t.k===k})?k:tstatOf(k),v=s.sx[g]||1;if(v>=5)return;var cost=trainCost(v);if(CO.money<cost)return buyNo("💸 Not enough money: you need "+money(cost)+".");CO.money-=cost;ledAdd("Tech training",-cost);s.sx[g]=v+1;s.wage+=6;techFix(s);SFX.play("level");save();menu(tab)}
function starRow(s){techFix(s);return TSTATS.map(function(t){var v=s.sx[t.k]||1,sv=t.svc.length?t.svc.filter(function(k){return SVC[k]}).map(function(k){return TSVE[k]||""}).join(""):"tips & reputation";
 return `<span class="tstar" title="${t.n}: ${t.svc.length?t.svc.filter(function(k){return SVC[k]}).map(function(k){return SVC[k].n}).join(", "):"tips and reputation"}">${t.e} <b>${t.n}</b> ${"★".repeat(v)}<span class="m">${"★".repeat(5-v)} ${sv}</span></span>`}).join("<br>")}
(function(){
 /* new candidates carry a star sheet; wages follow their average */
 var gc=genCands;genCands=function(){gc();(CO.cands||[]).forEach(function(c){if(!c.sx){c.sx=techRollSx(c.skill,c.spec);techFix(c);c.wage=35+Math.round(techAvg(c)*16)+rint(0,10)}})};
 hireMax=function(){return techCap()};
 var hi=hire;hire=function(i){if(CO.staff.length>=techCap()){toast("🏠 Your shops hold "+techCap()+" techs. Buy another shop at Real estate to grow your crew.");SFX.play("buzz");return}var c=CO.cands[i];if(c)techFix(c);var n0=CO.staff.length;hi(i);if(CO.staff.length>n0){}};
 /* jobs a tech does: success depends on their stars for that customer's services */
 var td=techDo;techDo=function(tech,c){techFix(tech);var sk=tech.skill,sp=tech.spec;tech.skill=Math.round(techStar(tech,c)*10)/10;tech.spec="none";var r;try{r=td(tech,c)}finally{tech.skill=sk;tech.spec=sp}
  /* customer care: friendly techs earn tips and good word of mouth */
  if(r&&r.ok&&tech.sx){var cr=tech.sx.care||3,tip=cr>2?Math.round((r.rev||0)*.04*(cr-2)):0;if(tip>0){CO.money+=tip;ledAdd("Tips",tip);r.rev=(r.rev||0)+tip}if(cr>=4&&Math.random()<.12*(cr-3))CO.rep=Math.min(100,(CO.rep||0)+1);if(cr<=1&&Math.random()<.15)CO.rep=Math.max(0,(CO.rep||0)-1)}
  return r};
 /* the crew page: stars for every service, train any of them, the stops upgrade */
 var CR=TABS.Crew;if(CR)TABS.Crew=function(){var h=CR.apply(this,arguments);
  var up=`<div class="box"><h3>🗓️ Stops per day</h3><div class="m">Every tech starts with 5 stops a day. Each extra stop raises that tech&#39;s daily pay, and every stop costs more than the last (up to 20). Drop a stop any time to lower their pay again.</div>${CO.staff.length?CO.staff.map(function(t){var n=stopsNow(t);return row(`<b>${t.name}</b> · ${n} stops · ${money(t.wage)}/day${t.stopPay?` <span class="m">(+${money(t.stopPay)} for extra stops)</span>`:""}`,(n<20?btn("+1 stop · +"+money(stopsCost(t))+"/day",!coopGuest(),`buyStops('${t.id}')`,1):'<b>Maxed out!</b>')+(n>5?" "+btn("−1",!coopGuest(),`dropStop('${t.id}')`,1):""))}).join(""):'<div class="m">Hire a tech to upgrade their stops.</div>'}<div class="m">Crew: ${CO.staff.length}/${techCap()} (your garages hold ${techCap()} techs)</div></div>`;
  var sheet=CO.staff.length?`<div class="box"><h3>⭐ Crew skills</h3>${CO.staff.map(function(s){techFix(s);return `<div class="row" style="display:block"><b>${s.name}</b> <span class="m">avg ${techAvg(s).toFixed(1)}★ · ${money(s.wage)}/day</span><div style="line-height:1.7">${starRow(s)}</div><details><summary class="m">Train a skill</summary>${TSTATS.filter(function(t){return (s.sx[t.k]||1)<5}).map(function(t){var v=s.sx[t.k]||1;return btn(t.e+" "+t.n+" → "+(v+1)+"★ · "+money(trainCost(v)),CO.money>=trainCost(v),`trainSvc('${s.id}','${t.k}')`,1)}).join(" ")}</details></div>`}).join("")}</div>`:"";
  return up+sheet+h}})();

/* ---------- each tech's truck: pick one in their profile, or leave it on Auto ----------
   Trucks get a lasting id (sold trucks and new ones don't shuffle the choices). Each morning techs with a chosen truck take it;
   if it's broken down they borrow a free one. Everyone on Auto gets the remaining trucks, best techs first. */
var TKN=0;function truckUid(f){if(!f.uid){var m=0;CO.fleet.forEach(function(g){if(g.uid>m)m=g.uid});f.uid=m+1}return f.uid}
function techPairs(){var used={},out=[],left=[];CO.fleet.forEach(truckUid);
 var ok=function(i){var f=CO.fleet[i];return f&&!f.prob&&!used[i]};
 var crew=CO.staff.slice().sort(function(a,b){return b.skill-a.skill});
 crew.forEach(function(s){if(!s.tk){left.push(s);return}var i=CO.fleet.findIndex(function(f){return f.uid===s.tk});if(i>=0&&ok(i)){used[i]=1;out.push({s:s,ti:i})}else left.push(s)});
 /* free trucks: not anyone's chosen truck first, then any that are still free */
 var mine={};CO.staff.forEach(function(s){if(s.tk)mine[s.tk]=1});
 var free=CO.fleet.map(function(f,i){return i}).filter(function(i){return ok(i)}).sort(function(a,b){return (mine[CO.fleet[a].uid]?1:0)-(mine[CO.fleet[b].uid]?1:0)});
 left.forEach(function(s){var i=free.shift();if(i!=null&&ok(i)){used[i]=1;out.push({s:s,ti:i,lent:!!s.tk})}});return out}
function techTruckOf(s){var p=techPairs().filter(function(q){return q.s===s})[0];return p?p.ti:-1}
function setTechTruck(id,v){if(typeof coopGuest==="function"&&coopGuest())return;var s=CO.staff.filter(function(t){return t.id===id})[0];if(!s)return;v=+v||0;
 if(v){CO.staff.forEach(function(t){if(t!==s&&t.tk===v){t.tk=0;toast("🚚 "+t.name+" moved to Auto.")}})}s.tk=v;save();menu("Crew")}
function truckLabel(f,i){return "#"+(i+1)+" "+TRUCKS[f.t].n+(f.prob?" (broken down)":"")}
var TPF=null;function techProfile(id){TPF=id;menu("Crew")}
function techProfileHtml(s){techFix(s);var ti=techTruckOf(s),cur=ti>=0?CO.fleet[ti]:null;
 var opts=`<option value="0"${s.tk?"":" selected"}>Auto: any free truck</option>`+CO.fleet.map(function(f,i){var u=truckUid(f),who=CO.staff.filter(function(t){return t!==s&&t.tk===u})[0];
   return `<option value="${u}"${s.tk===u?" selected":""}>${truckLabel(f,i)}${who?" · now "+who.name:""}</option>`}).join("");
 return `<div class="box"><div class="row">${btn("⬅ Crew",1,"TPF=null;menu('Crew')")}<span></span></div><h3>👷 ${s.name} <span class="star">${stars(s.skill)}</span></h3>
  <div class="m">${SPECN[s.spec]||""} · ${money(s.wage)}/day · ${stopsNow(s)} stops a day · avg skill ${techAvg(s).toFixed(1)}★</div>
  <h3 style="margin-top:10px">🚚 Assigned truck</h3><select class="tksel" onchange="setTechTruck('${s.id}',this.value)" ${typeof coopGuest==="function"&&coopGuest()?"disabled":""}>${opts}</select>
  <div class="m" style="margin-top:6px">${cur?"Today: "+truckLabel(cur,ti)+(s.tk&&cur.uid!==s.tk?" (borrowed: their own truck is broken down or gone)":""):"⚠️ No working truck free today. Buy one at the 🚚 Truck dealer or fix a broken one."}</div>
  ${cur?`<div class="row">${btn("⚙️ Truck equipment",1,`TPF=null;menu('Fleet');gearOpen(${ti})`,1)}<span></span></div>`:""}
  <h3 style="margin-top:10px">⭐ Skills</h3><div style="line-height:1.7">${starRow(s)}</div>
  <div class="row">${btn("Stops: +1 · +"+money(stopsCost(s))+"/day",stopsNow(s)<20&&!coopGuest(),`buyStops('${s.id}')`,1)} ${btn("Fire",1,`if(confirm('Fire ${s.name}?')){TPF=null;fire('${s.id}')}`)}</div></div>`}
(function(){var CR2=TABS.Crew;TABS.Crew=function(){var s=TPF&&CO.staff.filter(function(t){return t.id===TPF})[0];if(s)return techProfileHtml(s);TPF=null;
 var h=CR2.apply(this,arguments),pr=techPairs();
 var list=CO.staff.length?`<div class="box"><h3>🚚 Who drives what</h3>${CO.staff.map(function(s){var p=pr.filter(function(q){return q.s===s})[0];
   return row(`<b>${s.name}</b> · ${p?truckLabel(CO.fleet[p.ti],p.ti)+(s.tk?"":" <span class='m'>(Auto)</span>"):"⚠️ no truck today"}`,btn("👤 Profile",1,`techProfile('${s.id}')`,1))}).join("")}<div class="m">Open a tech's profile to pick their truck.</div>${row("<b>🧑‍🔧 Automatic repairs</b><br><span class='m'>Every morning the mechanic fixes your techs' broken trucks for the repair cost + $100 each.</span>",btn(CO.autoMech?"On":"Off",1,`mechAutoSet(${CO.autoMech?0:1})`,CO.autoMech))}</div>`:"";
 var W=warnHtml();return W&&h.indexOf(W)>=0?W+list+h.split(W).join(""):list+h};/* warnings stay on top */
 var MN=menu;menu=function(t){if(t!=="Crew")TPF=null;return MN.apply(this,arguments)}})();
