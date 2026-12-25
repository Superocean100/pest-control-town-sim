/* Truck wear and breakdowns, repair mini-games, techs loading up at the storage room, and the warning system. */

/* ---------- daily truck trouble ----------
   About a 30% chance each morning that one truck has a problem. Well-kept trucks (condition over 80) drop that to 20%,
   neglected ones (under 40) raise it to 45%. Driving wears trucks down; a dealer tune-up restores them. */
function truckDay(){var out="";CO.fleet.forEach(function(f){f.cond=Math.max(0,f.cond-1.5-(f.odo||0)/400);f.odo=0});
 if(CO.day<3)return out;
 var ok=CO.fleet.filter(function(f){return !f.prob});if(!ok.length)return out;
 var avg=0;ok.forEach(function(f){avg+=f.cond});avg/=ok.length;var ch=avg>80?.2:avg<40?.45:.3,rl=0;ok.forEach(function(f){rl+=(TRUCKS[f.t]&&TRUCKS[f.t].rel)||1});ch*=rl/ok.length;
 if(Math.random()<ch){var t=0;function wt(f){return (110-f.cond)*((TRUCKS[f.t]&&TRUCKS[f.t].rel)||1)}ok.forEach(function(f){t+=wt(f)});var r=Math.random()*t,f=ok[0];for(var i=0;i<ok.length;i++){r-=wt(ok[i]);if(r<=0){f=ok[i];break}}
  var k=R(TPK);f.prob=k;var i2=CO.fleet.indexOf(f);logEv("truck "+i2+" problem "+k);
  out=TPROB[k].e+" "+TRUCKS[f.t].n+" #"+(i2+1)+": <b>"+TPROB[k].n+"</b>. Walk up to it and tap REPAIR to fix it yourself, or pay the Truck dealer's mechanic."}
 return out}
function probCost(f){return TPROB[f.prob].cost}
/* mechanic: at the dealer, or called out anywhere for a $100 tow */
function mechFix(i,tow){var f=CO.fleet[i];if(!f||!f.prob)return;var c=probCost(f)+(tow?100:0);if(CO.money<c){toast("Not enough money");return}
 CO.money-=c;logEv("mechanic fixed "+f.prob+" truck "+i);f.prob=null;f.cond=Math.max(f.cond,70);fleetMarks();SFX.play("cash");toast("🔧 Mechanic fixed "+TRUCKS[f.t].n+" #"+(i+1));save();menu(tab)}
function tuneUp(i){var f=CO.fleet[i],c=tuneCost(f);if(!f||CO.money<c||f.cond>=99)return;CO.money-=c;f.cond=100;SFX.play("cash");toast("🛠️ Tune-up done: condition 100%");save();menu(tab)}
function tuneCost(f){return Math.round((100-f.cond)*4+40)}
function fleetMarks(){FL.forEach(function(g,i){if(g&&g.mk)g.mk.visible=!!CO.fleet[i].prob})}

