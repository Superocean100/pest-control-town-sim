/* Techs: a 1-5 star rating for every service, a daily stop limit you can upgrade (5 → 20),
   and a crew size set by your garage space. Loaded after business.js and menus.js. */
function techSvcs(){return Object.keys(SVC)}
var TSVE={pest:"🐜",termite:"🪵",lawn:"🌱",rock:"🪨",rodent:"🐀",bird:"🐦",wild:"🦝",outdoor:"🦟",bedbug:"🛏️",mow:"🚜",tree:"🌳",snow:"❄️",veg:"🚧"};
/* make the star sheet for a tech (spec gets a boost; everything else varies around their overall level) */
function techRoll(sk,spec){var st={};techSvcs().forEach(function(k){var v=sk+rint(-1,1);if(spec==="all")v=sk+rint(-1,0);else if(k===spec)v=sk+rint(1,2);st[k]=Math.max(1,Math.min(5,v))});return st}
function techAvg(s){var st=s.st||{},ks=techSvcs(),t=0;ks.forEach(function(k){t+=st[k]||1});return t/ks.length}
function techStar(s,c){var st=s.st||{},v=c.svc.map(function(k){return st[k]||1});return v.length?v.reduce(function(a,b){return a+b},0)/v.length:techAvg(s)}
function techFix(s){if(!s.st)s.st=techRoll(s.skill||2,s.spec||"all");s.skill=Math.max(1,Math.min(5,Math.round(techAvg(s))));return s}
/* stops per tech per day */
function stopsNow(){return Math.max(5,Math.min(20,CO.stops||5))}
function stopsCost(){var n=stopsNow();return n>=20?0:Math.round(600*Math.pow(1.55,n-5))}
function buyStops(){var c=stopsCost();if(!c||CO.money<c||coopGuest())return;if(typeof bigBuy==="function"&&!bigBuy(c,"the stops-per-day upgrade"))return;CO.money-=c;ledAdd("Crew upgrades",-c);CO.stops=stopsNow()+1;SFX.play("level");toast("🗓️ Every tech can now do "+CO.stops+" stops a day");save();menu(tab)}
/* garages hold your crew */
function techCap(){return garageCap()}
/* training: raise one service by a star */
function trainSvc(id,k){var s=CO.staff.find(function(x){return x.id===id});if(!s)return;techFix(s);var v=s.st[k]||1;if(v>=5)return;var cost=150*v;if(CO.money<cost)return;CO.money-=cost;ledAdd("Tech training",-cost);s.st[k]=v+1;s.wage+=4;techFix(s);SFX.play("level");save();menu(tab)}
function starRow(s){techFix(s);return techSvcs().map(function(k){var v=s.st[k]||1;return `<span class="tstar" title="${SVC[k].n}">${TSVE[k]||"•"}${"★".repeat(v)}<span class="m">${"★".repeat(5-v)}</span></span>`}).join(" ")}
(function(){
 /* new candidates carry a star sheet; wages follow their average */
 var gc=genCands;genCands=function(){gc();(CO.cands||[]).forEach(function(c){if(!c.st){c.st=techRoll(c.skill,c.spec);techFix(c);c.wage=35+Math.round(techAvg(c)*16)+rint(0,10)}})};
 hireMax=function(){return techCap()};
 var hi=hire;hire=function(i){if(CO.staff.length>=techCap()){toast("🏠 Your garages hold "+techCap()+" techs. Buy a bigger property to grow your crew.");SFX.play("buzz");return}var c=CO.cands[i];if(c)techFix(c);var n0=CO.staff.length;hi(i);if(CO.staff.length>n0){}};
 /* jobs a tech does: success depends on their stars for that customer's services */
 var td=techDo;techDo=function(tech,c){techFix(tech);var sk=tech.skill,sp=tech.spec;tech.skill=Math.round(techStar(tech,c)*10)/10;tech.spec="none";try{return td(tech,c)}finally{tech.skill=sk;tech.spec=sp}};
 /* the crew page: stars for every service, train any of them, the stops upgrade */
 var CR=TABS.Crew;if(CR)TABS.Crew=function(){var h=CR.apply(this,arguments);
  var up=`<div class="box"><h3>🗓️ Stops per tech per day: ${stopsNow()}</h3><div class="m">Every tech starts with 5 stops a day. Each extra stop costs more than the last (up to 20).</div>${stopsNow()<20?btn("+1 stop · "+money(stopsCost()),CO.money>=stopsCost()&&!coopGuest(),"buyStops()"):'<b>Maxed out!</b>'}<div class="m">Crew: ${CO.staff.length}/${techCap()} (your garages hold ${techCap()} techs)</div></div>`;
  var sheet=CO.staff.length?`<div class="box"><h3>⭐ Crew skills</h3>${CO.staff.map(function(s){techFix(s);return `<div class="row" style="display:block"><b>${s.name}</b> <span class="m">avg ${techAvg(s).toFixed(1)}★ · ${money(s.wage)}/day</span><div style="line-height:1.7">${starRow(s)}</div><details><summary class="m">Train a skill</summary>${techSvcs().filter(function(k){return (s.st[k]||1)<5}).map(function(k){var v=s.st[k]||1;return btn((TSVE[k]||"")+" "+SVC[k].n+" → "+(v+1)+"★ · "+money(150*v),CO.money>=150*v,`trainSvc('${s.id}','${k}')`,1)}).join(" ")}</details></div>`}).join("")}</div>`:"";
  return up+sheet+h}})();
