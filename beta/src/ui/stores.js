/* Bag (hotbar, pockets, off hand, truck, storage room, outfit) and the five stores. */
var BP=null,SHOPA="ins",SD=null;
function invSummary(a){var o={};invArr(a).forEach(function(x){if(!x)return;var k=x.t?"t:"+x.k:x.k;o[k]=(o[k]||0)+(x.t?1:x.u)});
 var ks=Object.keys(o);return ks.length?ks.map(function(k){return k[1]===":"?TOOLS[k.slice(2)].e+" "+TOOLS[k.slice(2)].n:FORMS[PRs[k].form].e+" "+PRs[k].n+" · "+Math.round(o[k])}).join("<br>"):"Empty"}
/* ---------- 🎒 Inventory: a block-game style panel ----------
   Top: clothing slots, your character, belt/back/off hand, and an info panel.
   Then your pockets grid, then your hotbar row. Below: the truck you're next to and the storage room, like opening a chest.
   Tap an item to pick it up, then tap where it should go (swap or stack). */
var CLSEL=null;
function mcIcon(sl){if(!sl)return "";var c=slotCount(sl),bar="";
 if(!sl.t){var p=PRs[sl.k],f=Math.max(0,Math.min(1,(sl.u-(c-1)*p.size)/p.size));bar=`<i class="mb"><b style="width:${Math.round(f*100)}%;background:${f>.5?"#5ce65c":f>.2?"#e6d65c":"#e65c5c"}"></b></i>`}
 return `<span class="mi">${slotEmoji(sl)}</span>${c>1?`<span class="mc">${c}</span>`:""}${bar}`}
function mcSlot(a,i,extra){var sl=invArr(a)[i],pk=BP&&BP.a===a&&BP.i===i,main=a==="hot"&&i===CO.hand,off=a==="hot"&&i===offSlot();
 return `<button class="mcs${pk?" pk":""}${main?" main":""}${off?" offh":""}${extra||""}" onclick="bagTap('${a}',${i})" title="${slotName(sl).replace(/"/g,"")}">${mcIcon(sl)}</button>`}
function mcLocked(why){return `<button class="mcs lock" onclick="toast('${why}')"><span class="mi">🔒</span></button>`}
function mcGrid(a,cols,min,why){var n=invCap(a),h=`<div class="mcg" style="grid-template-columns:repeat(${cols},1fr)">`;for(var i=0;i<n;i++)h+=mcSlot(a,i);
 for(var j=n;j<min;j++)h+=why?mcLocked(why):`<span></span>`;return h+`</div>`}
function clSlot(s){var k=CO.wear[s],c=CLOTH[k],none=/^no/.test(k);
 return `<button class="mcs cl${CLSEL===s?" pk":""}" onclick="clTap('${s}')" title="${CSLOT[s]}">${none?`<span class="mi ghost">${{belt:"🪢",back:"🎒"}[s]||"➖"}</span>`:`<span class="mi">${c.e}</span>`}${c.pk?`<span class="mc">+${c.pk}</span>`:""}</button>`}
function clTap(s){SFX.play("click");BP=null;CLSEL=CLSEL===s?null:s;menu("Inventory")}
/* your character, drawn with the game's own 3D model */
var PREN=null,PSC,PCAM;
function charShot(){try{if(!PREN){PREN=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});PREN.setPixelRatio(2);PREN.setSize(150,220);PSC=new T.Scene();
  PSC.add(new T.HemisphereLight(0xffffff,0x555555,1.1));var d=new T.DirectionalLight(0xffffff,.7);d.position.set(3,5,6);PSC.add(d);PCAM=new T.PerspectiveCamera(28,150/220,.1,50);PCAM.position.set(0,1.25,6.4);PCAM.lookAt(0,1.12,0)}
 heldMesh();var par=pl.parent,pos=pl.position.clone(),ry=pl.rotation.y,vis=pl.visible;PSC.add(pl);pl.position.set(0,0,0);pl.rotation.y=-.45;pl.visible=true;
 PREN.render(PSC,PCAM);var u=PREN.domElement.toDataURL();par.add(pl);pl.position.copy(pos);pl.rotation.y=ry;pl.visible=vis;return u}catch(e){logEv("charShot "+e.message);return ""}}
function infoPanel(){var tw=twoHanded(),hs=held();
 if(CLSEL){var own=Object.keys(CLOTH).filter(function(k){return CLOTH[k].s===CLSEL&&CO.closet[k]}),cur=CLOTH[CO.wear[CLSEL]];
  return `<div class="mct">${CSLOT[CLSEL]}: ${cur.e} ${cur.n}</div><div class="mcd">${cur.d||""}</div><div class="mcg" style="grid-template-columns:repeat(5,1fr)">`+own.map(function(k){var c=CLOTH[k];
   return `<button class="mcs${CO.wear[CLSEL]===k?" main":""}" onclick="wear('${k}');menu('Inventory')" title="${c.n}"><span class="mi">${c.e}</span>${c.pk?`<span class="mc">+${c.pk}</span>`:""}</button>`}).join("")+`</div><div class="mcd">Tap to wear. Buy more at 👕 Workwear.</div>`}
 if(BP){var sl=invArr(BP.a)[BP.i];if(sl){var p=sl.t?null:PRs[sl.k];
  return `<div class="mct">${slotEmoji(sl)} ${slotName(sl)}</div><div class="mcd">${sl.t?TOOLS[sl.k].d:Math.round(sl.u)+" units"+(slotCount(sl)>1?" in "+slotCount(sl)+" containers":"")+(p.hands>1?" · 🙌 needs both hands":"")+"<br>"+p.d+"<br>Treats: "+treatsList(sl.k)}</div>
  <div class="mcd"><b>Tap another slot to move it.</b></div><div class="btnrow">${BP.a==="hot"?btn("✋ Hold",1,`CO.hand=${BP.i};BP=null;rebar();menu('Inventory')`,1):""}${btn("🗑️",1,`bagThrow()`)}${btn("Cancel",1,"BP=null;menu('Inventory')")}</div>`}BP=null}
 return `<div class="mct">✋ Main hand</div><div class="mcd">${hs?slotEmoji(hs)+" "+slotName(hs)+(hs&&!hs.t&&PRs[hs.k].hands>1?" 🙌":""):"Empty: tap a hotbar slot"}</div>
 <div class="mct">🤚 Other hand</div><div class="mcd">${tw?"Busy: your main item needs both hands":offTool()?TOOLS[offTool()].e+" "+TOOLS[offTool()].n:"Empty. A tool on your hotbar goes here."}</div>
 <div class="mcd">Tap an item, then tap where it goes. Tap a clothing slot to change clothes.</div>`}
function bagTruck(){var ti=drv>=0?drv:nearestTruck(8);return ti}
function bagHtml(){resizeInv();var ti=bagTruck(),stg=atStorage(),os=offSlot(),oh=os>=0?CO.inv.hot[os]:null,pic=charShot();
 var h=`<div class="mcp"><div class="mctop">
  <div class="mccol">${["head","top","legs","feet"].map(clSlot).join("")}</div>
  <div class="mcch">${pic?`<img src="${pic}" alt="">`:""}</div>
  <div class="mccol">${clSlot("belt")}${clSlot("back")}<span></span><div class="mcs offs${twoHanded()?" busy":""}" title="Other hand">${oh?mcIcon(oh):`<span class="mi ghost">${twoHanded()?"🙌":"🤚"}</span>`}</div></div>
  <div class="mcinfo">${infoPanel()}</div></div>
  <div class="mcl">Pockets (${pocketSize()})</div>${mcGrid("pk",10,Math.max(10,Math.ceil(pocketSize()/10)*10),"Wear clothes with more pockets. Buy them at Workwear.")}
  <div class="mcl">Hotbar (${hotSize()})</div>${mcGrid("hot",10,7,"Wear a belt for more hotbar slots. Buy one at Workwear.")}</div>`;
 if(ti>=0||stg)h+=`<div class="btnrow">${btn("⟳ Top up hotbar"+(stg?" from storage":" from truck"),1,"topUp()",1)}</div>`;
 if(ti>=0)h+=`<div class="mcp"><div class="mcl">🚚 ${TRUCKS[CO.fleet[ti].t].n} #${ti+1} (${truckSlots(ti)} slots)</div>${mcGrid("tr"+ti,10,0)}</div>`;
 else h+=`<div class="box"><div class="m">🚚 Stand next to one of your trucks to open it.</div></div>`;
 if(stg)h+=`<div class="mcp"><div class="mcl">🏬 Storage room (${storeSlots()} slots). Your techs load up from here.</div>${mcGrid("st",10,0)}</div>`;
 else h+=`<div class="box"><div class="m">🏬 Your storage room is at the 🏢 Office${CO.bases.some(function(b){return b})?" and your company properties":""}.</div></div>`;
 return h}
function isShared(a){return a==="st"||a.slice(0,2)==="tr"}
/* move one slot onto another (swap or stack). da=null throws it away. Shared containers go through the co-op host. */
function invMove(sa,si,da,di){var src=invArr(sa),it=src[si];if(!it)return;if(da==null){src[si]=null;return}var arr=invArr(da),sl=arr[di];
 if(sl&&!sl.t&&!it.t&&sl.k===it.k){var room=slotMax(sl)-sl.u,mv=Math.min(room,it.u);sl.u+=mv;it.u-=mv;if(it.u<=.5)src[si]=null}else{arr[di]=it;src[si]=sl||null}}
function bagThrow(){var sl=BP&&invArr(BP.a)[BP.i];if(!sl||!confirm("Throw away "+slotName(sl)+"?"))return;var a=BP.a,i=BP.i;BP=null;
 if(coopGuest()&&isShared(a))invMove(a,i,null,0);else invArr(a)[i]=null;rebar();save();menu("Inventory")}
function bagTap(a,i){var arr=invArr(a),sl=arr[i];SFX.play("click");CLSEL=null;
 if(!BP){if(sl)BP={a:a,i:i};else if(a==="hot"){CO.hand=i;rebar()}menu("Inventory");return}
 if(BP.a===a&&BP.i===i){if(a==="hot"){CO.hand=i;rebar()}BP=null;menu("Inventory");return}
 if(!invArr(BP.a)[BP.i]){BP=null;menu("Inventory");return}
 if(coopGuest()&&(isShared(a)||isShared(BP.a)))invMove(BP.a,BP.i,a,i);else mvLocal(BP.a,BP.i,a,i);
 BP=null;rebar();save();menu("Inventory")}
function mvLocal(sa,si,da,di){var src=invArr(sa),it=src[si],arr=invArr(da),sl=arr[di];
 if(sl&&!sl.t&&!it.t&&sl.k===it.k){var room=slotMax(sl)-sl.u,mv=Math.min(room,it.u);sl.u+=mv;it.u-=mv;if(it.u<=.5)src[si]=null}else{arr[di]=it;src[si]=sl||null}}
function topUp(){var from=[];if(atStorage())from.push("st");var ti=bagTruck();if(ti>=0)from.push("tr"+ti);var got=0;
 CO.inv.hot.forEach(function(sl){if(!sl||sl.t)return;var room=slotMax(sl)-sl.u;if(room<1)return;var avail=0;from.forEach(function(a){avail+=countIn(a,sl.k)});var mv=Math.min(room,avail);if(mv>0){useFrom(from,sl.k,mv);sl.u+=mv;got+=mv}});
 toast(got?"⟳ Hotbar topped up":"Nothing to top up with here");SFX.play(got?"pop":"buzz");rebar();save();menu("Inventory")}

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
