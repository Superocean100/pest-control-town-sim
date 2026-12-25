/* Buying a car (split from carshop.js, loads after it) */
/* ---------- buying a car: the same three ways home as a truck ---------- */
function tshStore(){var s=tshNear(20);return s?{k:"tune",n:TSHN,tsh:s,m:[s.x,s.z+8],L:{x:s.x,z:s.z+6,f:1,prop:s.T0.prop,lot:0}}:null}
(function(){var B0=brandStore;brandStore=function(k){return isCar(k)?tshStore():B0(k)};
 var S0=storeSpot;storeSpot=function(s,k){if(!s.tsh)return S0(s,k);for(var i=0;i<TSP.park.length;i++){var q=[s.tsh.x+TSP.park[i][0],s.tsh.z+TSP.park[i][1]];if(ydEmpty([q[0],q[1],0]))return{p:q,h:0}}return{p:[s.tsh.x+2.6,s.tsh.z+22.5],h:Math.PI/2}};
 var T0=buyTruck;buyTruck=function(k,how){if(isCar(k)){if(hostOnlyBuy()){toast("👑 Only the host can buy sports cars");SFX.play("buzz");return}if(!tshStore()&&!MP.exec){toast("🏁 Sports cars are sold at racetrack tuning shops");return}how=how||"drive"}var n=CO.fleet.length,r=T0(k,how);if(isCar(k)&&CO.fleet.length>n){carX(CO.fleet[n]);CSH.u=truckUid(CO.fleet[n]);save()}return r};
 var J=TABS["Bring it home"];TABS["Bring it home"]=function(){var h=J();return BUYK&&isCar(BUYK)?h.replace("Back to the dealer","Back to the tuning shop").replace("at this dealer first","next to the tuning shop first").replace("Dealer delivery","Shop delivery").replace("The truck you came in","What you came in"):h};
 /* the buttons on foot */
 var A0=actCtx;actCtx=function(){var c=A0(),s;if(drv>=0||RIDE>=0)return c;if(tshAtPc())return{l:"Tune",tsh:1};if((!c||c.look||c.rv)&&tshLook())return{l:"Look",tcar:tshLook()};return c};
 var A1=act;act=function(){if(DYN){dynStop();return}var c=mode==="play"?actCtx():null;if(c&&c.tsh){SFX.play("click");CSH.v=tshCars().length?"tune":"show";menu(TSHN);return}
  if(c&&c.tcar){var q=CARS[c.tcar];SFX.play("click");toast(q.emoji+" <b>"+q.name+"</b>: "+money(q.price)+(CO.lvl<q.level?" · unlocks at level "+q.level:" · buy it at the counter"));return}return A1()};
 var P0=tblTabs;tblTabs=function(){var o=P0();if(tshNear())o.push(TSHN);return o};
 var G0=gearPage;gearPage=function(i){var f=CO.fleet[i];if(!f||!isCar(f.t))return G0(i);var x=carX(f),c=CARS[f.t],p=carPeaks(f,1),S=carSpec(f);
  return `<div class="box"><div class="btnrow">${btn("⬅ All trucks",1,"gearBack()")}</div><h3>${c.emoji} ${c.name} #${i+1}</h3>${carPic(f.t,f.paint,x.kit)}<div class="m">${c.desc}</div>`+row("Condition",Math.round(f.cond)+"%")+bar(f.cond/100,f.cond>60?"#6fcf74":f.cond>30?"#f2a900":"#e0533d")+(f.cond<99?`<div class="btnrow">${btn("🛠️ Tune-up "+money(tuneCost(f)),CO.money>=tuneCost(f),`tuneUp(${i})`,1)}</div>`:"")
   +row("Power (engine)",Math.round(p.hp)+" hp · "+Math.round(p.tq)+" lb-ft")+row("Weight",Math.round(S.kg/.4536).toLocaleString("en-US")+" lb")+row("Body kit",x.kit?carKit(c,x.kit).name:"Stock")+row("Storage",truckUsed(i)+"/"+truckSlots(i)+" slots")+`<div class="m">Body kits, upgrades and tuning are at the tuning shop beside every racetrack.</div>${btn("🏁 GPS to the nearest one",1,"tshGPS()")}</div>`
   +`<div class="box"><h3>💰 Sell this car</h3><div class="m">Pays 50% of the price, plus 50% of the kits and upgrades you bought for it.</div>${btn("Sell for "+money(truckWorth(f)),CO.fleet.length>1,"sellTruck("+i+")")}</div>`}})();

