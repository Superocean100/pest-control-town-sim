/* Techs and the rival (split from business.js, loads after it) */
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

