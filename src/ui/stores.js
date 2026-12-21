/* Bag (hotbar, pockets, off hand, truck, storage room, outfit) and the five stores. */
var BP=null,SHOPA="ins",SD=null;
function invSummary(a){var o={};invArr(a).forEach(function(x){if(!x)return;var k=x.t?"t:"+x.k:x.k;o[k]=(o[k]||0)+(x.t?1:x.u)});
 var ks=Object.keys(o);return ks.length?ks.map(function(k){return k[1]===":"?TOOLS[k.slice(2)].e+" "+TOOLS[k.slice(2)].n:FORMS[PRs[k].form].e+" "+PRs[k].n+" · "+Math.round(o[k])}).join("<br>"):"Empty"}
function slotTile(a,i){var sl=invArr(a)[i],pk=BP&&BP.a===a&&BP.i===i,hand=a==="hot"&&(i===CO.hand||i===offSlot()),c=slotCount(sl);
 return `<button class="slot${pk?" pk":""}${hand?" hand":""}${sl?"":" empty"}" onclick="bagTap('${a}',${i})"><span class="se">${slotEmoji(sl)}</span><span class="sn">${slotName(sl)}</span>${sl&&!sl.t?`<span class="su">${Math.round(sl.u)}u${c>1?" · ×"+c:""}</span>`:""}${a==="hot"?`<span class="sk">${i+1}</span>`:""}</button>`}
function grid(a,title,note){var n=invCap(a),h=`<div class="box"><h3>${title}</h3>${note?`<div class="m">${note}</div>`:""}<div class="grid">`;for(var i=0;i<n;i++)h+=slotTile(a,i);return h+`</div></div>`}
function bagTruck(){var ti=drv>=0?drv:nearestTruck(8);return ti}
function bagHtml(){resizeInv();var h="",tw=twoHanded(),hs=held(),ti=bagTruck(),stg=atStorage();
 h+=`<div class="box"><h3>✋ Hands</h3><div class="row"><span><b>Main hand:</b> ${hs?slotEmoji(hs)+" "+slotName(hs):"empty"}${hs&&!hs.t&&PRs[hs.k].hands>1?" <span class='deal'>2 hands</span>":""}<br><span class="m">${hs&&!hs.t?PRs[hs.k].m:"Tap a hotbar slot, then Hold."}</span></span></div>
 <div class="row"><span><b>Other hand:</b> ${tw?"busy (your main item needs both hands)":offTool()?TOOLS[offTool()].e+" "+TOOLS[offTool()].n:"empty"}<br><span class="m">Any tool on your hotbar that isn't in your main hand is held in your other hand.</span></span></div></div>`;
 if(BP){var sl=invArr(BP.a)[BP.i];if(sl){h+=`<div class="box sel"><b>${slotEmoji(sl)} ${slotName(sl)}</b> <span class="m">${sl.t?TOOLS[sl.k].d:PRs[sl.k].d+" · "+PRs[sl.k].m+" · treats "+treatsList(sl.k)}</span><div class="m">Now tap another slot to move it there (or swap / stack).</div><div class="btnrow">`
  +(BP.a==="hot"?btn("✋ Hold",1,`CO.hand=${BP.i};BP=null;rebar();menu('Bag')`,1):"")+btn("🗑️ Throw away",1,`if(confirm('Throw away ${slotName(sl).replace(/'/g,"")}?')){invArr('${BP.a}')[${BP.i}]=null;BP=null;rebar();save();menu('Bag')}`)+btn("Cancel",1,"BP=null;menu('Bag')")+`</div></div>`}else BP=null}
 h+=grid("hot","🔢 Hotbar ("+hotSize()+")","2 slots, one per hand. Belts from Workwear add up to 5 more. Tap a slot to pick it up, then tap where it should go.");
 h+=grid("pk","👖 Pockets ("+pocketSize()+")",pocketSize()?"Pockets come from your shirt, pants and backpack.":"No pockets! Buy cargo pants, a vest or a backpack at Workwear.");
 if(ti>=0||stg){h+=`<div class="btnrow">${btn("⟳ Top up hotbar"+(stg?" from storage":" from truck"),1,"topUp()",1)}</div>`}
 if(ti>=0)h+=grid("tr"+ti,"🚚 "+TRUCKS[CO.fleet[ti].t].n+" #"+(ti+1)+" ("+truckSlots(ti)+" slots)");else h+=`<div class="box"><div class="m">🚚 Stand next to one of your trucks to see what's in it.</div></div>`;
 if(stg)h+=grid("st","🏬 Storage room ("+storeSlots()+" slots)","Your techs load up from here each morning.");else h+=`<div class="box"><div class="m">🏬 Your storage room is at the 🏢 Office${CO.bases.some(function(b){return b})?" and your company properties":""}. Shipments from the Supply Store go there.</div></div>`;
 h+=outfitHtml();return h}
function bagTap(a,i){var arr=invArr(a),sl=arr[i];SFX.play("click");
 if(!BP){if(sl)BP={a:a,i:i};else if(a==="hot"){CO.hand=i;rebar()}menu("Bag");return}
 if(BP.a===a&&BP.i===i){BP=null;menu("Bag");return}
 var src=invArr(BP.a),it=src[BP.i];if(!it){BP=null;menu("Bag");return}
 if(sl&&!sl.t&&!it.t&&sl.k===it.k){var room=slotMax(sl)-sl.u,mv=Math.min(room,it.u);sl.u+=mv;it.u-=mv;if(it.u<=.5)src[BP.i]=null}
 else{arr[i]=it;src[BP.i]=sl||null}
 BP=null;rebar();save();menu("Bag")}
function topUp(){var from=[];if(atStorage())from.push("st");var ti=bagTruck();if(ti>=0)from.push("tr"+ti);var got=0;
 CO.inv.hot.forEach(function(sl){if(!sl||sl.t)return;var room=slotMax(sl)-sl.u;if(room<1)return;var avail=0;from.forEach(function(a){avail+=countIn(a,sl.k)});var mv=Math.min(room,avail);if(mv>0){useFrom(from,sl.k,mv);sl.u+=mv;got+=mv}});
 toast(got?"⟳ Hotbar topped up":"Nothing to top up with here");SFX.play(got?"pop":"buzz");rebar();save();menu("Bag")}
function outfitHtml(){var h=`<div class="box"><h3>👕 Outfit</h3><div class="m">Change clothes any time. Buy more at Workwear.</div>`;
 Object.keys(CSLOT).forEach(function(slt){var own=Object.keys(CLOTH).filter(function(k){return CLOTH[k].s===slt&&CO.closet[k]});
  h+=`<div class="row" style="display:block"><b>${CSLOT[slt]}</b><div class="chips">`+own.map(function(k){var c=CLOTH[k],on=CO.wear[slt]===k;return `<button class="b${on?" p":""}" onclick="wear('${k}')">${c.e} ${c.n}</button>`}).join("")+`</div></div>`});
 return h+`</div>`}

/* ---------- 🧪 Supply Store: aisles of shelves ---------- */
function pkgClass(f){return {liquid:"jug",gran:"bag",bait:"box",dust:"can",aero:"can",foam:"can",trap:"box",device:"kit",fog:"tank",steam:"tank"}[f]}
function shopHtml(){var e=EVT[CO.evt],h=`<div class="box store"><h3>🧪 Supply Store</h3><div class="m">Purchases go into your hotbar, then pockets, then a truck parked outside. Or ship them to your storage room (+$10 each) for your techs.${e.sale?" <b>Sale today: 20% off everything!</b>":""}</div>`;
 h+=`<div class="tabs">`+Object.keys(AISLES).map(function(a,i){return `<button class="b${a===SHOPA?" p":""}" onclick="SHOPA='${a}';SD=null;menu('Shop')">${i+1}. ${AISLES[a]}</button>`}).join("")+`</div></div>`;
 if(SD&&PRs[SD])h+=prodSheet(SD);
 var ks=PK.filter(function(k){return PRs[k].ais===SHOPA}).sort(function(a,b){return PRs[a].lvl-PRs[b].lvl||PRs[a].jug-PRs[b].jug});
 h+=`<div class="aisle"><div class="asign">Aisle ${Object.keys(AISLES).indexOf(SHOPA)+1} · ${AISLES[SHOPA]}</div>`;
 for(var r=0;r<ks.length;r+=4){h+=`<div class="shelf">`+ks.slice(r,r+4).map(function(k){var p=PRs[k],ok=canBuyP(k),dl=CO.deals[k];
   return `<button class="pkg ${pkgClass(p.form)}${ok?"":" lock"}${SD===k?" pick":""}" onclick="SD='${k}';menu('Shop')"><span class="box3d" style="background:${hex(p.c)}"><span class="lab">${p.n}</span></span>${dl?`<span class="stk">-${Math.round((1-dl)*100)}%</span>`:""}<span class="tag">${ok?money(prodPrice(k)):"🔒"}</span></button>`}).join("")+`</div><div class="board"></div>`}
 return h+`</div>`}
function prodSheet(k){var p=PRs[k],F=FORMS[p.form],ok=canBuyP(k),pr=prodPrice(k),have=carried(k),st=stockAll(k);
 var why=!CO.lic[p.lic]?"Needs the "+LIC[p.lic].n+" license (Office)":CO.lvl<p.lvl?"Unlocks at level "+p.lvl:"";
 return `<div class="box sheet"><div class="row"><span><b style="font-size:1.1em">${F.e} ${p.n}</b><br><span class="m">${p.d} · ${F.n} (${p.size} units)</span></span><button class="b" onclick="SD=null;menu('Shop')">✖</button></div>
 <div class="m">How: ${p.m}${p.hands>1?" · <b>needs both hands</b>":""}${p.ns?" · ⚠️ <b>non-selective: kills grass too</b>":""}${p.dur?" · protects "+p.dur+" days":""}<br>Treats: ${Object.keys(p.ok).map(function(q){return PE[q]?PE[q].e+" "+PE[q].n:q}).join(", ")}<br>You carry ${Math.round(have)} units · trucks + storage ${Math.round(st)} units</div>
 ${ok?`<div class="btnrow">${btn("Buy 1 · "+money(pr),CO.money>=pr,`buyProd('${k}',1)`,1)}${btn("Buy "+F.stack+" · "+money(pr*F.stack),CO.money>=pr*F.stack,`buyProd('${k}',${F.stack})`)}${btn("📦 Ship to storage · "+money(pr+10),CO.money>=pr+10,`buyProd('${k}',1,1)`)}</div>`:`<p class="m">🔒 ${why}</p>`}</div>`}

/* ---------- 👕 Workwear ---------- */
function wearHtml(){var h=`<div class="box store"><h3>👕 Workwear</h3><div class="m">More pockets = more products on you. Pants and jumpsuits hold the most; a belt adds hotbar slots.</div></div>`;
 Object.keys(CSLOT).forEach(function(slt){h+=`<div class="aisle"><div class="asign">${CSLOT[slt]}</div><div class="rack">`;
  Object.keys(CLOTH).filter(function(k){return CLOTH[k].s===slt}).forEach(function(k){var c=CLOTH[k],own=CO.closet[k],on=CO.wear[slt]===k,lk=CO.lvl<(c.lvl||1);
   h+=`<div class="cloth${on?" on":""}"><span class="ce" style="${c.c!=null?"background:"+hex(c.c):""}">${c.e}</span><b>${c.n}</b><span class="m">${c.pk?c.pk+" pockets · ":""}${c.hot?"+"+c.hot+" hotbar · ":""}${c.d}</span>`
   +(on?`<span class="m">Wearing ✅</span>`:own?btn("Wear",1,`wear('${k}')`,1):lk?`<span class="m">🔒 Level ${c.lvl}</span>`:btn(c.price?money(c.price):"Free",CO.money>=c.price,`buyCloth('${k}')`,1))+`</div>`});h+=`</div></div>`});return h}

/* ---------- 🔧 Equipment ---------- */
function equipHtml(){var h=`<div class="box store"><h3>🔧 Equipment</h3><div class="m">Tools go in your hotbar or pockets. Keep one on your hotbar (not in your main hand) and your other hand uses it.</div></div><div class="aisle"><div class="asign">Hand tools</div><div class="rack">`;
 TK.forEach(function(k){var t=TOOLS[k],lk=CO.lvl<t.lvl;h+=`<div class="cloth"><span class="ce">${t.e}</span><b>${t.n}</b><span class="m">${t.d}${hasTool(k)?" · you have one":""}</span>${lk?`<span class="m">🔒 Level ${t.lvl}</span>`:btn(money(t.price),CO.money>=t.price,`buyTool('${k}')`,1)}</div>`});
 h+=`</div></div><div class="aisle"><div class="asign">Rigs & upgrades</div><div class="rack">`;
 for(var k in EQUIP){var E=EQUIP[k],own=CO.eq[k]>=E.max,lk=CO.lvl<E.lvl;h+=`<div class="cloth"><span class="ce">${E.e}</span><b>${E.n}</b><span class="m">${E.d}</span>${own?`<span class="m">Installed ✅</span>`:lk?`<span class="m">🔒 Level ${E.lvl}</span>`:btn(money(E.c),CO.money>=E.c,`equip('${k}')`,1)}</div>`}
 h+=`</div></div><div class="aisle"><div class="asign">Truck shelving</div>`;
 h+=CO.fleet.map(function(f,i){return row(`🚚 ${TRUCKS[f.t].n} #${i+1}<br><span class="m">${truckSlots(i)} slots</span>`,f.shelf?`<span class="m">Installed ✅</span>`:btn(money(TUPG.shelf.c)+" · +8 slots",CO.money>=TUPG.shelf.c,`buyShelf(${i})`,1))}).join("");
 return h+`</div>`}

/* ---------- 🚚 Truck dealer ---------- */
function dealerHtml(){var h=`<div class="box store"><h3>🚚 Truck dealer</h3><div class="m">Garage: ${CO.fleet.length}/${garageCap()} trucks. More garage space comes with company properties at 🏡 Real estate.</div></div><div class="aisle"><div class="asign">New trucks</div>`;
 Object.keys(TRUCKS).forEach(function(k){var t=TRUCKS[k];h+=row(`<b>${t.n}</b><br><span class="m">${t.slots} storage slots · top speed ${t.spd}</span>`,btn(money(t.price),CO.money>=t.price&&CO.fleet.length<garageCap(),`buyTruck('${k}')`,1))});
 h+=`</div><div class="aisle"><div class="asign">Service bay</div>`;
 CO.fleet.forEach(function(f,i){var sw=PAINT.map(function(c,pi){return `<button class="sw" ${CO.money<150?"disabled":""} style="background:${hex(c)}" onclick="paintTruck(${i},${pi})"></button>`}).join("");
  h+=`<div class="row" style="display:block"><b>${TRUCKS[f.t].n} #${i+1}</b> · condition ${Math.round(f.cond)}%${bar(f.cond/100,f.cond>60?"#6fcf74":f.cond>30?"#f2a900":"#e0533d")}<div class="btnrow">`
  +(f.prob?btn("🔧 Fix "+TPROB[f.prob].n+" · "+money(probCost(f)),CO.money>=probCost(f),`mechFix(${i},0)`,1):"")+btn(f.cond>=99?"Tuned up ✅":"🛠️ Tune-up · "+money(tuneCost(f)),f.cond<99&&CO.money>=tuneCost(f),`tuneUp(${i})`)+`</div><div class="m">Paint ($150)</div>${sw}</div>`});
 return h+`<div class="m" style="padding:8px">Worn trucks break down more often (about 3 in 10 days on average; more when worn, fewer when tuned up).</div></div>`}

/* ---------- 🏡 Real estate ---------- */
function realtyHtml(){var h=`<div class="box store"><h3>🏡 Real estate</h3><div class="m">Company properties add garage space and storage-room shelves. Rental properties pay you rent every day.</div></div><div class="aisle"><div class="asign">Company properties</div>`;
 BASEL.forEach(function(L,i){var B=BASES[L.i],own=CO.bases[i],lk=CO.lvl<B.lvl;
  h+=row(`${B.e} <b>${B.n}</b>${BASEL.length>3?" ("+(Math.floor(i/3)+1)+")":""}<br><span class="m">${B.gar} garage spaces · ${B.sl} storage slots · ${blockOf(L)}</span>`,own?`<span class="m">Yours ✅</span>`:lk?`<span class="m">🔒 Level ${B.lvl}</span>`:btn(money(B.price),CO.money>=B.price,`buyBase(${i})`,1))});
 h+=`</div><div class="aisle"><div class="asign">Rental properties</div>`;
 LOTS.map(function(L,i){return i}).filter(function(i){return !CO.owned[i]&&lotBuy(LOTS[i])>0}).sort(function(a,b){return lotBuy(LOTS[a])-lotBuy(LOTS[b])}).slice(0,14).forEach(function(i){var L=LOTS[i];h+=row(`${lotEmoji(L)} ${lotTitle(L)}<br><span class="m">${lotDist(L)} · +${money(lotBuy(L)*.012)}/day</span>`,btn(money(lotBuy(L)),CO.money>=lotBuy(L),`buyLot(${i})`))});
 return h+`<div class="m" style="padding:8px">You own ${Object.keys(CO.owned).length} rental(s).</div></div>`}
function blockOf(L){var b=BLOCKS.find(function(b){return L.x>=b.x0-2&&L.x<=b.x1+2&&L.z>=b.z0-2&&L.z<=b.z1+2});return b?b.name:""}
