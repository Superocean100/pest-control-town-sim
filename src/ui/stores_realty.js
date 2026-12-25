/* Real estate (split from stores.js, loads after it) */
/* ---------- 🏡 Real estate ---------- */
function realtyHtml(){var h=`<div class="box store"><h3>🏡 Real estate</h3><div class="m">Company properties add room for trucks and techs, plus storage-room shelves. ${slotLine()}. Rental properties pay you rent every day.</div></div><div class="aisle"><div class="asign">Company properties</div>`;
 BASEL.forEach(function(L,i){var B=BASES[L.i],own=CO.bases[i],lk=lkd(B);
  h+=row(`${B.e} <b>${B.n}</b>${BASEL.length>3?" ("+(Math.floor(i/3)+1)+")":""}<br><span class="m">+${B.trk} trucks · +${B.tch} techs · ${B.sl} storage slots · ${blockOf(L)}</span>`,own?`<span class="m">Yours ✅</span>`:lk?`<span class="m">🔒 Level ${B.lvl}</span>`:btn(money(B.price),CO.money>=B.price,`buyBase(${i})`,1))});
 h+=`</div><div class="aisle"><div class="asign">Rental properties</div>`;
 /* every home and business ever found is listed: nearest first, filter by kind, show more as you need */
 var RES={house:1,shack:1,mansion:1,townhome:1,apartment:1,farmhouse:1,ranch:1,cabin:1,lodge:1},all=LOTI.filter(function(i){var L=LOTS[i];if(!L||CO.owned[i]||!(lotBuy(L)>0))return false;var r=!!RES[(L.prop||"").split("~")[0]];return RFLT==="all"||(RFLT==="home")===r}),px=pl.position.x,pz=pl.position.z;
 all.sort(function(a,b){return Math.hypot(LOTS[a].x-px,LOTS[a].z-pz)-Math.hypot(LOTS[b].x-px,LOTS[b].z-pz)});
 h+=`<div class="m" style="padding:4px 8px">${all.length} for sale, nearest first. New homes and businesses join the list as you explore.</div><div class="btnrow" style="padding:0 8px">${[["all","All"],["home","🏠 Homes"],["biz","🏢 Businesses"]].map(function(o){return `<button class="b${RFLT===o[0]?" p":""}" onclick="RFLT='${o[0]}';RLIM=20;menu(tab)">${o[1]}</button>`}).join("")}</div>`;
 all.slice(0,RLIM).forEach(function(i){var L=LOTS[i];h+=row(`${lotEmoji(L)} ${lotTitle(L)}<br><span class="m">${lotDist(L)} · +${money(rentBase(i))}–${money(Math.round(rentBase(i)*1.5))}/day</span>`,btn(money(lotBuy(L)),CO.money>=lotBuy(L),`buyLot(${i})`))});
 if(all.length>RLIM)h+=`<div style="padding:8px">${btn("Show 20 more",1,"RLIM+=20;menu(tab)")}</div>`;
 return h+`<div class="m" style="padding:8px">You own ${Object.keys(CO.owned).length} rental(s).</div></div>`}
var RFLT="all",RLIM=20;
function blockOf(L){var b=BLOCKS.find(function(b){return L.x>=b.x0-2&&L.x<=b.x1+2&&L.z>=b.z0-2&&L.z<=b.z1+2});return b?b.name:""}

