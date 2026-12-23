/* Rental properties: they cost 5-10x the old price and pay 2-3x the old rent, and each one has an
   upkeep level. A well kept property pays up to +50%; upkeep slips a little every day. */
function lotH(L){var h=Math.abs(Math.round(L.x*73856093)^Math.round(L.z*19349663));return (h%10007)/10007}
var lotBuy0=lotBuy;
lotBuy=function(L){var b=lotBuy0(L);return b>0?Math.round(b*(5+lotH(L)*5)/50)*50:b};
function rentBase(i){var L=LOTS[i];if(!L)return 0;var b=lotBuy0(L);return Math.round(b*.012*(2+((lotH(L)*7)%1)))}
function upk(i){var o=CO.owned[i];if(!o)return 0;if(o.m==null)o.m=100;return o.m}
function rentOf(i){return Math.round(rentBase(i)*(1+.5*upk(i)/100))}
rent=function(){var r=0;for(var i in CO.owned)if(LOTS[i])r+=rentOf(i);return r};
function upkCost(i){return Math.max(10,Math.round((100-upk(i))/100*1.5*rentBase(i)))}
function maintain(i){if(coopGuest())return;var c=upkCost(i);if(upk(i)>=100||CO.money<c)return;CO.money-=c;ledAdd("Property upkeep",-c);CO.owned[i].m=100;SFX.play("cash");toast("🔧 "+lotTitle(LOTS[i])+" is in top shape");save();menu(tab)}
function maintainAll(){if(coopGuest())return;var n=0;for(var i in CO.owned){if(upk(i)<100&&CO.money>=upkCost(i)){var c=upkCost(i);CO.money-=c;ledAdd("Property upkeep",-c);CO.owned[i].m=100;n++}}if(n){SFX.play("cash");toast("🔧 Fixed up "+n+" propert"+(n>1?"ies":"y"))}save();menu(tab)}
(function(){var ed=endDay;endDay=function(){var r=ed.apply(this,arguments);for(var i in CO.owned){var o=CO.owned[i];o.m=Math.max(0,upk(i)-rint(4,8))}return r};
 var rh=realtyHtml;realtyHtml=function(){var h=rh();var ks=Object.keys(CO.owned).filter(function(i){return LOTS[i]});if(!ks.length)return h;
  var lo=ks.filter(function(i){return upk(i)<60}).length;
  return h+`<div class="aisle"><div class="asign">Your rentals: upkeep</div><div class="m" style="padding:4px 8px">Well kept properties pay up to 50% more. Upkeep drops a little every day.${lo?" ⚠️ "+lo+" need attention.":""}</div>`+ks.map(function(i){var m=upk(i);return row(`${lotEmoji(LOTS[i])} ${lotTitle(LOTS[i])}<br><span class="m">Upkeep ${m}% · +${money(rentOf(i))}/day (max ${money(Math.round(rentBase(i)*1.5))})</span><i class="tpbar"><b style="width:${m}%;background:${m<40?"#e0533d":m<70?"#f2a900":"#5ce65c"}"></b></i>`,m>=100?`<span class="m">✅</span>`:btn("🔧 "+money(upkCost(i)),CO.money>=upkCost(i),`maintain(${i})`,1))}).join("")+`<div style="padding:8px">${btn("🔧 Maintain all",1,"maintainAll()")}</div></div>`}})();
