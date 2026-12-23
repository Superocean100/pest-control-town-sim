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
function stopsNow(){return Math.max(5,Math.min(20,CO.stops||5))}
function stopsCost(){var n=stopsNow();return n>=20?0:Math.round(600*Math.pow(1.55,n-5))}
function buyStops(){var c=stopsCost();if(!c||CO.money<c||coopGuest())return;if(typeof bigBuy==="function"&&!bigBuy(c,"the stops-per-day upgrade"))return;CO.money-=c;ledAdd("Crew upgrades",-c);CO.stops=stopsNow()+1;SFX.play("level");toast("🗓️ Every tech can now do "+CO.stops+" stops a day");save();menu(tab)}
/* garages hold your crew */
function techCap(){return garageCap()}
/* training: raise one stat by a star (it raises every service under it) */
function trainCost(v){return 300*v}
function trainSvc(id,k){var s=CO.staff.find(function(x){return x.id===id});if(!s)return;techFix(s);var g=TSTATS.some(function(t){return t.k===k})?k:tstatOf(k),v=s.sx[g]||1;if(v>=5)return;var cost=trainCost(v);if(CO.money<cost)return;CO.money-=cost;ledAdd("Tech training",-cost);s.sx[g]=v+1;s.wage+=6;techFix(s);SFX.play("level");save();menu(tab)}
function starRow(s){techFix(s);return TSTATS.map(function(t){var v=s.sx[t.k]||1,sv=t.svc.length?t.svc.filter(function(k){return SVC[k]}).map(function(k){return TSVE[k]||""}).join(""):"tips & reputation";
 return `<span class="tstar" title="${t.n}: ${t.svc.length?t.svc.filter(function(k){return SVC[k]}).map(function(k){return SVC[k].n}).join(", "):"tips and reputation"}">${t.e} <b>${t.n}</b> ${"★".repeat(v)}<span class="m">${"★".repeat(5-v)} ${sv}</span></span>`}).join("<br>")}
(function(){
 /* new candidates carry a star sheet; wages follow their average */
 var gc=genCands;genCands=function(){gc();(CO.cands||[]).forEach(function(c){if(!c.sx){c.sx=techRollSx(c.skill,c.spec);techFix(c);c.wage=35+Math.round(techAvg(c)*16)+rint(0,10)}})};
 hireMax=function(){return techCap()};
 var hi=hire;hire=function(i){if(CO.staff.length>=techCap()){toast("🏠 Your garages hold "+techCap()+" techs. Buy a bigger property to grow your crew.");SFX.play("buzz");return}var c=CO.cands[i];if(c)techFix(c);var n0=CO.staff.length;hi(i);if(CO.staff.length>n0){}};
 /* jobs a tech does: success depends on their stars for that customer's services */
 var td=techDo;techDo=function(tech,c){techFix(tech);var sk=tech.skill,sp=tech.spec;tech.skill=Math.round(techStar(tech,c)*10)/10;tech.spec="none";var r;try{r=td(tech,c)}finally{tech.skill=sk;tech.spec=sp}
  /* customer care: friendly techs earn tips and good word of mouth */
  if(r&&r.ok&&tech.sx){var cr=tech.sx.care||3,tip=cr>2?Math.round((r.rev||0)*.04*(cr-2)):0;if(tip>0){CO.money+=tip;ledAdd("Tips",tip);r.rev=(r.rev||0)+tip}if(cr>=4&&Math.random()<.12*(cr-3))CO.rep=(CO.rep||0)+1;if(cr<=1&&Math.random()<.15)CO.rep=Math.max(0,(CO.rep||0)-1)}
  return r};
 /* the crew page: stars for every service, train any of them, the stops upgrade */
 var CR=TABS.Crew;if(CR)TABS.Crew=function(){var h=CR.apply(this,arguments);
  var up=`<div class="box"><h3>🗓️ Stops per tech per day: ${stopsNow()}</h3><div class="m">Every tech starts with 5 stops a day. Each extra stop costs more than the last (up to 20).</div>${stopsNow()<20?btn("+1 stop · "+money(stopsCost()),CO.money>=stopsCost()&&!coopGuest(),"buyStops()"):'<b>Maxed out!</b>'}<div class="m">Crew: ${CO.staff.length}/${techCap()} (your garages hold ${techCap()} techs)</div></div>`;
  var sheet=CO.staff.length?`<div class="box"><h3>⭐ Crew skills</h3>${CO.staff.map(function(s){techFix(s);return `<div class="row" style="display:block"><b>${s.name}</b> <span class="m">avg ${techAvg(s).toFixed(1)}★ · ${money(s.wage)}/day</span><div style="line-height:1.7">${starRow(s)}</div><details><summary class="m">Train a skill</summary>${TSTATS.filter(function(t){return (s.sx[t.k]||1)<5}).map(function(t){var v=s.sx[t.k]||1;return btn(t.e+" "+t.n+" → "+(v+1)+"★ · "+money(trainCost(v)),CO.money>=trainCost(v),`trainSvc('${s.id}','${t.k}')`,1)}).join(" ")}</details></div>`}).join("")}</div>`:"";
  return up+sheet+h}})();
