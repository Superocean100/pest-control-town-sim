/* Daily money ledger: every purchase and payment is recorded by category so the end-of-day
   summary can show income, expenses and profit. Wraps the money functions; "Other" covers the rest. */
var LEDCAT={hire:"Hiring bonuses",train:"Tech training",runAds:"Marketing",buyProd:"Products",buyTool:"Tools",buyCloth:"Clothes & belts",
 buyShelf:"Truck upgrades",paintTruck:"Truck upgrades",buyBase:"Property",buyLot:"Property",paintLot:"Property",buyLic:"Licenses",equip:"Equipment",
 buyTruck:"Trucks",loan:"Loan",tuneUp:"Repairs & tune-ups",mechFix:"Repairs & tune-ups",mechAll:"Repairs & tune-ups",mechMorning:"Repairs & tune-ups",sellProd:"Products sold",sellTruck:"Trucks sold",sellLot:"Property sold",buyTrailer:"Trailers",dumpLoad:"Dump fees & mulch"};
function ledger(){if(!CO)return null;var L=CO.led;if(!L||L.d!==CO.day){L=CO.led={d:CO.day,m0:CO.money,inc:{},exp:{}}}return L}
/* LEDIN counts money already recorded inside the action that is running, so an action that
   pays a reward or fee inside another (a goal reward inside a finished job) is counted once */
var LEDIN=0;
function ledAdd(cat,amt){if(!CO||!amt)return;LEDIN+=amt;ledRec(cat,amt)}
function ledRec(cat,amt){if(!CO||!amt)return;/* first money change of a new day: the day started before it */if(!CO.led||CO.led.d!==CO.day)CO.led={d:CO.day,m0:CO.money-amt,inc:{},exp:{}};var L=ledger();if(!L||!amt)return;var b=amt>0?L.inc:L.exp;b[cat]=Math.round(((b[cat]||0)+Math.abs(amt))*100)/100}
/* undo a sale: take it back out of today's income instead of adding a made-up expense */
function ledBack(cat,amt){if(!CO||!amt)return;var L=CO.led;if(!L||L.d!==CO.day||(L.inc[cat]||0)<amt)return ledAdd(cat,-amt);LEDIN-=amt;L.inc[cat]=Math.round((L.inc[cat]-amt)*100)/100;if(L.inc[cat]<.01)delete L.inc[cat]}
function ledWrap(){Object.keys(LEDCAT).forEach(function(n){var f=window[n];if(typeof f!=="function"||f._led)return;
 var w=function(){return ledRun(LEDCAT[n],f,this,arguments)};w._led=1;window[n]=w})
 /* jobs: you vs your techs */
 var fc=window.finishCust;if(fc&&!fc._led){var w2=function(c,tech){return ledRun(tech?"Tech jobs":"Your jobs",fc,this,arguments)};w2._led=1;window.finishCust=w2}
 ["addXP","goalEv","achTick"].forEach(function(n){var f=window[n];if(typeof f!=="function"||f._led)return;var w=function(){return ledRun("Goals & rewards",f,this,arguments)};w._led=1;window[n]=w})}
function ledRun(cat,f,self,args){if(!CO)return f.apply(self,args);var m=CO.money,p=LEDIN;LEDIN=0;
 try{return f.apply(self,args)}finally{var d=CO?CO.money-m:0,own=Math.round((d-LEDIN)*100)/100;LEDIN=p+d;if(own)ledRec(cat,own)}}
ledWrap();
function ledSum(o){var t=0;for(var k in o)t+=o[k];return t}
/* the summary card: rows of income and expenses, net profit */
function ledHtml(L,extra){var inc=Object.assign({},L.inc),exp=Object.assign({},L.exp);extra=extra||{};
 for(var k in extra.inc||{})if(extra.inc[k])inc[k]=(inc[k]||0)+extra.inc[k];for(var k2 in extra.exp||{})if(extra.exp[k2])exp[k2]=(exp[k2]||0)+extra.exp[k2];
 var net=extra.net!=null?extra.net:null,ti=ledSum(inc),te=ledSum(exp),oth=net==null?0:Math.round((net-(ti-te))*100)/100;
 if(Math.abs(oth)>=1){if(oth>0)inc.Other=(inc.Other||0)+oth;else exp.Other=(exp.Other||0)-oth;ti=ledSum(inc);te=ledSum(exp)}
 function rows(o,sg){var ks=Object.keys(o).filter(function(k){return o[k]>=.5}).sort(function(a,b){return o[b]-o[a]});
  return ks.length?ks.map(function(k){return `<div class="lrow"><span>${k}</span><b>${sg}${money(o[k])}</b></div>`}).join(""):`<div class="lrow m"><span>Nothing today</span><b>—</b></div>`}
 var p=ti-te;
 return `<div class="ledg"><div class="lcol"><h4>💵 Income</h4>${rows(inc,"+")}<div class="lrow tot"><span>Total income</span><b>+${money(ti)}</b></div></div>
  <div class="lcol"><h4>🧾 Expenses</h4>${rows(exp,"−")}<div class="lrow tot"><span>Total expenses</span><b>−${money(te)}</b></div></div></div>
  <div class="lprofit ${p>=0?"up":"down"}">${p>=0?"📈 Profit":"📉 Loss"} today: <b>${p>=0?"+":"−"}${money(Math.abs(p))}</b></div>`}
