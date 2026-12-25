/* Plows and the season change (split from seasongear.js, loads after it) */
/* plows at the shop */
function plowOff(ti){var f=CO.fleet[ti];gearInit();if(!f||!f.plow)return;if(coopGuest()){toast("Only the host can change plows in co-op");return}
 if(!atStorage()&&!remoteOK(ti)){toast("🏠 Drive this truck to your shop, or have the crew do it while you drive another");return}
 CO.plows.push(f.plow);f.plow=null;SFX.play("click");toast("❄️ Plow off #"+(ti+1)+", stored at your shop");save();menu(tab)}
function plowOn(ti,pi){var f=CO.fleet[ti];gearInit();var k=CO.plows[pi];if(!f||!k)return;if(coopGuest()){toast("Only the host can change plows in co-op");return}
 if(!atStorage()&&!remoteOK(ti)){toast("🏠 Drive this truck to your shop, or have the crew do it while you drive another");return}
 if(!plowFits(f,k)){toast("That plow is too heavy for this truck");return}
 CO.plows.splice(pi,1);if(f.plow)CO.plows.push(f.plow);f.plow=k;SFX.play("click");toast("❄️ "+PLOWS[k].n+" mounted on #"+(ti+1));save();menu(tab)}
function buyPlowStock(k){var P=PLOWS[k];gearInit();if(!P||season()!==3||lkd(P))return;if(coopGuest()){toast("Only the host can buy plows in co-op");return}
 if(CO.money<P.price){toast("Not enough money");return}if(typeof bigBuy==="function"&&!bigBuy(P.price,"the "+P.n))return;
 CO.money-=P.price;ledAdd("Snow gear",-P.price);CO.plows.push(k);SFX.play("cash");toast("❄️ "+P.n+" delivered to your shop. Mount it from Fleet, or it goes on a truck that needs one.");save();menu(tab)}

/* the swap itself: winter setup or summer setup for every truck */
function seasonSwap(winter){gearInit();var out=[],miss=[];
 CO.fleet.forEach(function(f,ti){var nm=TRUCKS[f.t].n+" #"+(ti+1),s=skidOf(f);
  if(skidOK(f.t)){
   if(winter&&!(s&&SKIDS[s].rig)){var want=-1;CO.skids.forEach(function(o,si){if(want<0&&SKIDS[o.k].rig&&o.k===f.wrig&&skidFits(o.k,f.t))want=si});
    if(want<0){var best=-1;CO.skids.forEach(function(o,si){if(SKIDS[o.k].rig&&skidFits(o.k,f.t)&&(best<0||skidGal(o.k)>skidGal(CO.skids[best].k)))best=si});want=best}
    if(want>=0){var o=CO.skids.splice(want,1)[0];mountSkid(ti,o);out.push("🧂 "+nm+": "+SKIDS[o.k].n)}}
   if(!winter&&s&&SKIDS[s].rig){var want=-1;CO.skids.forEach(function(o,si){if(want<0&&!SKIDS[o.k].rig&&o.k===f.sskid&&skidFits(o.k,f.t))want=si});
    if(want<0)CO.skids.forEach(function(o,si){if(want<0&&!SKIDS[o.k].rig&&skidFits(o.k,f.t))want=si});
    var o=want>=0?CO.skids.splice(want,1)[0]:null;mountSkid(ti,o);out.push("🛢️ "+nm+": "+(o?SKIDS[o.k].n:"rig stored, no spray skid to put back"))}}
  /* spring: the plow goes back to the shop, and the same truck gets it again next winter */
  if(!winter&&f.plow){CO.plows.push(f.plow);f.wplow=f.plow;out.push("❄️ "+nm+": plow stored at your shop");f.plow=null}
  if(winter&&!f.plow){var bp=CO.plows.indexOf(f.wplow);if(bp>=0&&!plowFits(f,f.wplow))bp=-1;if(bp<0)CO.plows.forEach(function(k,pi){if(plowFits(f,k)&&(bp<0||PLOWS[k].price>PLOWS[CO.plows[bp]].price))bp=pi});
   if(bp>=0){f.plow=CO.plows.splice(bp,1)[0];out.push("❄️ "+nm+": "+PLOWS[f.plow].n)}}
  if(winter&&!f.plow&&!boomOf(f))miss.push(nm)});
 FL.forEach(function(g){if(g)g._sg=null});if(typeof refreshTruck==="function")CO.fleet.forEach(function(f,i){try{refreshTruck(i)}catch(e){}});
 return {out:out,miss:miss}}

/* watch for the season changing (also catches a save loaded in a new season) */
var GSEAS=null;
setInterval(function(){if(typeof CO==="undefined"||!CO||!CO.fleet||(mode!=="play"&&mode!=="menu"))return;if(typeof coopGuest==="function"&&coopGuest())return;
 var ss=season();if(CO._gs===undefined){CO._gs=ss;return}if(CO._gs===ss)return;var wasW=CO._gs===3,isW=ss===3;CO._gs=ss;if(wasW===isW)return;
 if(!OPT.autoGear){toast(isW?"❄️ Winter: swap rigs and plows onto your trucks from Fleet (auto-swap is off in Settings).":"🌱 Spring: put your spray skids back on from Fleet (auto-swap is off in Settings).");return}
 var r=seasonSwap(isW);setTimeout(function(){toast((isW?"❄️ Your crew set the trucks up for winter":"🌱 Your crew set the trucks up for spring")+(r.out.length?": "+r.out.join(" · "):": nothing to swap")
  +(r.miss.length?". ⚠️ No plow or rig on "+r.miss.join(", ")+": buy one at a dealer.":""))},1500);save()},1000);

