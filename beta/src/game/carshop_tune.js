/* Kits, upgrades and tuning (split from carshop.js, loads after it) */
/* ---------- kits, upgrades and tuning (the host's phone does the change in co-op) ---------- */
function carDo(u,what,a,b){var i=byUid(u),f=CO.fleet[i];if(!f||!isCar(f.t))return;var c=CARS[f.t],x=carX(f),K,cost;
 if(what==="kit+"||what==="up"){if(hostOnlyBuy()){toast("👑 Only the host can buy kits and upgrades");SFX.play("buzz");return}}
 if(what==="kit+"){K=carKit(c,a);if(!K||x.own[a])return;if(CO.money<K.price)return buyNo("💸 Not enough money: you need "+money(K.price)+".");CO.money-=K.price;ledAdd("Car parts",-K.price);x.own[a]=1;x.kit=a;SFX.play("level");toast("🏎️ "+K.name+" kit fitted to the "+c.name);logEv("kit "+f.t+" "+a)}
 else if(what==="kit"){if(a&&!x.own[a])return;x.kit=a||"";SFX.play("latch")}
 else if(what==="up"){var n=x.up[a]||0;if(!CUP[a]||n>=CUP[a].p.length)return;cost=carUpCost(c,a,n);if(CO.money<cost)return buyNo("💸 Not enough money: you need "+money(cost)+".");CO.money-=cost;ledAdd("Car parts",-cost);x.up[a]=n+1;SFX.play("level");toast(CUP[a].e+" "+CUP[a].n+" upgraded on the "+c.name);logEv("carup "+f.t+" "+a+x.up[a])}
 else if(what==="tune"){if(a==="e85"){if((x.up.eng||0)<2)return;x.tn.e85=b?1:0}else if(a==="reset")x.tn={};else if(CTN[a]&&isFinite(b)&&carTuneOK(f,a))x.tn[a]=Math.round(Math.max(CTN[a].min,Math.min(CTN[a].max,+b))*100)/100}
 else if(what==="dyno"&&a&&a.length===4){x.dy=a.map(function(q){return Math.round(+q)||0})}else return;
 if(what!=="dyno"){if(what!=="tune"||a==="ride"||a==="reset")refreshTruck(i);if(i===drv)physDrop()}save();if(mode==="menu"&&!MP.exec)menu(tab)}
MP_FNS.push("carDo");CPQ.carDo=function(u,what,a){var f=CO.fleet[byUid(u)];if(!f||!isCar(f.t))return true;var c=CARS[f.t],K=what==="kit+"&&carKit(c,a);if(K)return bigBuy(K.price,"the "+K.name+" kit");if(what==="up"&&CUP[a]&&(carX(f).up[a]||0)<CUP[a].p.length)return bigBuy(carUpCost(c,a,carX(f).up[a]||0),CUP[a].n.toLowerCase()+" upgrade");return true};
/* bought here and now (not through a friend's phone): ask first */
function carBuy(u,what,a){if(!coopGuest()&&!CPQ.carDo(u,what,a))return;window.carDo(u,what,a)}

