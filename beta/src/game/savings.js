/* Savings interest: every 30 days the bank pays a share of the cash you kept, from 2% (0 reputation) to 10% (100 reputation).
   It's worked out on your average end-of-day cash for the month (loans taken off), so what you keep all month is what counts.
   CO.sv = {s: sum of daily cash, n: days counted} */
var SVDAYS=30;
function savRate(){return .02+.08*Math.max(0,Math.min(100,CO.rep||0))/100}
function savNight(){var v=CO.sv||(CO.sv={s:0,n:0});v.s+=Math.max(0,CO.money-(CO.debt||0));v.n++;if(v.n<SVDAYS)return;
 var avg=v.s/v.n,r=savRate(),p=Math.round(avg*r);CO.sv={s:0,n:0};if(p<=0)return;CO.money+=p;ledAdd("Savings interest",p);logEv("savings +"+p);
 setTimeout(function(){toast("🏦 Savings paid "+(r*100).toFixed(1)+"% this month: +"+money(p));SFX.play("cash")},1200)}
function savHtml(){var v=CO.sv||{s:0,n:0},now=Math.max(0,CO.money-(CO.debt||0)),left=SVDAYS-v.n,avg=(v.s+now*left)/SVDAYS,r=savRate();
 return `<div class="box"><h3>🏦 Savings</h3>`+row("Interest this month",(r*100).toFixed(1)+"%")+row("Next payout","in "+left+" day"+(left===1?"":"s")+" · about "+money(Math.round(avg*r)))+`<div class="m">Every 30 days you earn 2% to 10% of the cash you kept, on average, that month. A better reputation pays a higher rate.</div></div>`}
(function(){var ed=endDay;endDay=function(){try{if(!(typeof coopGuest==="function"&&coopGuest()))savNight()}catch(e){logEv("savings "+e.message)}return ed.apply(this,arguments)};
 var C0=TABS.Company;TABS.Company=function(){var h=C0.apply(this,arguments),a=h.indexOf('<div class="box"><h3>🥊');return a<0?h+savHtml():h.slice(0,a)+savHtml()+h.slice(a)}})();
