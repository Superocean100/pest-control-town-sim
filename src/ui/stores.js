var EQSEL={};
/* Bag (hotbar, pockets, off hand, truck, storage room, outfit) and the five stores. */
var BP=null,SHOPA="ins",SD=null;
function invSummary(a){var o={};invArr(a).forEach(function(x){if(!x)return;var k=x.t?"t:"+x.k:x.k;o[k]=(o[k]||0)+(x.t?1:x.u)});
 var ks=Object.keys(o);return ks.length?ks.map(function(k){return k[1]===":"?toolPic(k.slice(2))+" "+TOOLS[k.slice(2)].n:FORMS[PRs[k].form].e+" "+PRs[k].n+" · "+Math.round(o[k])}).join("<br>"):"Empty"}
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
 return `<button class="mcs cl${CLSEL===s?" pk":""}" onclick="clTap('${s}')" title="${c.n}">${none?`<span class="mi ghost">${{belt:"🪢",back:"🎒"}[s]||"➖"}</span>`:`${lookImg(CO.wear[s])}`}${c.pk?`<span class="mc">+${c.pk}</span>`:""}</button>`}
function clTap(s){SFX.play("click");BP=null;CLSEL=CLSEL===s?null:s;menu("Inventory")}
/* your character, drawn with the game's own 3D model */
var PREN=null,PSC,PCAM;
function charShot(){try{if(!PREN){PREN=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});PREN.setPixelRatio(2);/* resizing makes the graphics chip finish all waiting work: skip it when the size is the same */var ss=PREN.setSize.bind(PREN),sw=0,sh=0;PREN.setSize=function(w,h){if(w!==sw||h!==sh){sw=w;sh=h;ss(w,h)}};PSC=new T.Scene();
  PSC.add(new T.HemisphereLight(0xffffff,0x555555,1.1));var d=new T.DirectionalLight(0xffffff,.7);d.position.set(3,5,6);PSC.add(d);PCAM=new T.PerspectiveCamera(28,150/220,.1,50);PCAM.position.set(0,1.25,6.4);PCAM.lookAt(0,1.12,0)}
 heldMesh();var par=pl.parent,pos=pl.position.clone(),ry=pl.rotation.y,vis=pl.visible;PSC.add(pl);pl.position.set(0,0,0);pl.rotation.y=-.45;pl.visible=true;
 PREN.setSize(150,220);PREN.render(PSC,PCAM);var u=PREN.domElement.toDataURL();par.add(pl);pl.position.copy(pos);pl.rotation.y=ry;pl.visible=vis;return u}catch(e){logEv("charShot "+e.message);return ""}}
function infoPanel(){var tw=twoHanded(),hs=held();
 if(CLSEL){var own=Object.keys(CLOTH).filter(function(k){return CLOTH[k].s===CLSEL&&CO.closet[k]}),cur=CLOTH[CO.wear[CLSEL]];
  return `<div class="mct">${CSLOT[CLSEL]}: ${cur.e} ${cur.n}</div><div class="mcd">${cur.d||""}</div><div class="mcg" style="grid-template-columns:repeat(5,1fr)">`+own.map(function(k){var c=CLOTH[k];
   return `<button class="mcs${CO.wear[CLSEL]===k?" main":""}" onclick="wear('${k}');menu('Inventory')" title="${c.n}"><span class="mi">${c.e}</span>${c.pk?`<span class="mc">+${c.pk}</span>`:""}</button>`}).join("")+`</div><div class="mcd">Tap to wear. Buy more at 👕 Workwear.</div>`}
 if(BP){var sl=invArr(BP.a)[BP.i];if(sl){var p=sl.t?null:PRs[sl.k];
  return `<div class="mct">${slotEmoji(sl)} ${slotName(sl)}</div><div class="mcd">${sl.t?TOOLS[sl.k].d:Math.round(sl.u)+" units"+(slotCount(sl)>1?" in "+slotCount(sl)+" containers":"")+(p.hands>1?" · 🙌 needs both hands":"")+"<br><b>Active ingredient:</b> "+p.d}</div>${sl.t?"":`<div class="btnrow">${btn("📄 Label",1,`lbOpen('p','${sl.k}')`)}</div>`}
  <div class="mcd"><b>Tap another slot to move it.</b></div><div class="btnrow">${BP.a==="hot"?btn("✋ Hold",1,`CO.hand=${BP.i};BP=null;rebar();menu('Inventory')`,1):""}${btn("🗑️",1,`bagThrow()`)}${btn("Cancel",1,"BP=null;menu('Inventory')")}</div>`}BP=null}
 return `<div class="mct">✋ Main hand</div><div class="mcd">${hs?slotEmoji(hs)+" "+slotName(hs)+(hs&&!hs.t&&PRs[hs.k].hands>1?" 🙌":""):"Empty: tap a hotbar slot"}</div>
 <div class="mct">🤚 Other hand</div><div class="mcd">${tw?"Busy: your main item needs both hands":offTool()?toolPic(offTool())+" "+TOOLS[offTool()].n:"Empty. A tool on your hotbar goes here."}</div>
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
 if(ti>=0)h+=truckPanel(ti);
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
 {var mi=invArr(BP.a)[BP.i],di=invArr(a)[i];if(!canPut(a,mi)||(di&&!canPut(BP.a,di))){var tt=TOOLS[(canPut(a,mi)?di:mi).k]||{};toast(tt.big?"🚜 "+tt.n+" is too big for that. Keep it in your hands, the storage room or a trailer.":"🎒 "+tt.n+" won't fit in your pockets.");SFX.play("buzz");BP=null;menu("Inventory");return}}
 if(!kgOK(BP.a,BP.i,a,i)){toast("🏋️ Too heavy: that truck is at its load limit ("+TRUCKS[CO.fleet[+(a.slice(0,2)==="tr"?a:BP.a).slice(2)].t].kg+" kg)");SFX.play("buzz");BP=null;menu("Inventory");return}
 if(coopGuest()&&(isShared(a)||isShared(BP.a)))invMove(BP.a,BP.i,a,i);else mvLocal(BP.a,BP.i,a,i);
 BP=null;rebar();save();if(a.slice(0,2)==="tr"||BP===null)CO.fleet.forEach(function(f,k){bedLoad(k)});menu("Inventory")}
/* moving into a truck: does the weight still fit? (swaps count both ways) */
function kgOK(sa,si,da,di){var it=invArr(sa)[si],sl=invArr(da)[di];if(sa===da)return true;
 function chk(a,inKg,outKg){if(a.slice(0,2)!=="tr")return true;return inKg-outKg<=truckRoomKg(+a.slice(2))+1e-6}
 var same=sl&&!sl.t&&!it.t&&sl.k===it.k,mv=same?Math.min(slotMax(sl)-sl.u,it.u)*unitKg(it.k):slotKg(it),back=same?0:slotKg(sl);
 return chk(da,mv,back)&&chk(sa,back,mv)}
function mvLocal(sa,si,da,di){var src=invArr(sa),it=src[si],arr=invArr(da),sl=arr[di];
 if(sl&&!sl.t&&!it.t&&sl.k===it.k){var room=slotMax(sl)-sl.u,mv=Math.min(room,it.u);sl.u+=mv;it.u-=mv;if(it.u<=.5)src[si]=null}else{arr[di]=it;src[si]=sl||null}}
function topUp(){var from=[];if(atStorage())from.push("st");var ti=bagTruck();if(ti>=0)from.push("tr"+ti);var got=0;
 CO.inv.hot.forEach(function(sl){if(!sl||sl.t)return;var room=slotMax(sl)-sl.u;if(room<1)return;var avail=0;from.forEach(function(a){avail+=countIn(a,sl.k)});var mv=Math.min(room,avail);if(mv>0){useFrom(from,sl.k,mv);sl.u+=mv;got+=mv}});
 toast(got?"⟳ Hotbar topped up":"Nothing to top up with here");SFX.play(got?"pop":"buzz");rebar();save();menu("Inventory")}

/* ---------- 🧪 Supply Store: aisles of shelves ---------- */
function pkgClass(f){return {liquid:"jug",gran:"bag",mulch:"bag",bait:"box",dust:"can",aero:"can",foam:"can",trap:"box",device:"kit",fog:"tank",steam:"tank"}[f]}
function shopHtml(){var e=EVT[CO.evt],h=`<div class="box store"><h3>🧪 Supply Store</h3><div class="m">Purchases go into your hotbar, then pockets, then a truck parked outside. Or ship them to your storage room (+$10 each) for your techs.${e.sale?" <b>Sale today: 20% off everything!</b>":""}</div>`;
 if(SHOPA==="ice"&&season()!==3)SHOPA="ins";h+=`<div class="tabs">`+Object.keys(AISLES).filter(function(a){return a!=="ice"||season()===3}).map(function(a,i){return `<button class="b${a===SHOPA?" p":""}" onclick="SHOPA='${a}';SD=null;menu('Shop')">${i+1}. ${AISLES[a]}</button>`}).join("")+`</div></div>`;
 if(SD&&PRs[SD])h+=prodSheet(SD);
 var ks=PK.filter(function(k){return PRs[k].ais===SHOPA}).sort(function(a,b){return PRs[a].lvl-PRs[b].lvl||PRs[a].jug-PRs[b].jug});
 h+=`<div class="aisle"><div class="asign">Aisle ${Object.keys(AISLES).indexOf(SHOPA)+1} · ${AISLES[SHOPA]}</div>`;
 for(var r=0;r<ks.length;r+=4){h+=`<div class="shelf">`+ks.slice(r,r+4).map(function(k){var p=PRs[k],ok=canBuyP(k),dl=CO.deals[k];
   return `<button class="pkg ${pkgClass(p.form)}${ok?"":" lock"}${SD===k?" pick":""}" onclick="SD='${k}';menu('Shop')"><span class="box3d" style="background:${hex(p.c)}"><span class="lab">${p.n}<small>${p.d}</small></span></span>${dl?`<span class="stk">-${Math.round((1-dl)*100)}%</span>`:""}<span class="tag">${ok?money(prodPrice(k)):"🔒"}</span></button>`}).join("")+`</div><div class="board"></div>`}
 return h+`</div>`}
function prodSheet(k){var p=PRs[k],F=FORMS[p.form],ok=canBuyP(k),pr=prodPrice(k),have=carried(k),st=stockAll(k);
 var why=!CO.lic[p.lic]?"Needs the "+LIC[p.lic].n+" license (Office)":lkd(p)?"Unlocks at level "+p.lvl:"";
 return `<div class="box sheet"><div class="row"><span><b style="font-size:1.1em">${typeof picHtml==="function"?picHtml(k):F.e} ${p.n}</b><br><span class="m">${p.d} · ${F.n} (${p.size} units)</span></span><button class="b" onclick="SD=null;menu('Shop')">✖</button></div>
 <div class="btnrow">${btn("📄 Read the label",1,`lbOpen('p','${k}')`)}</div><div class="m">You carry ${Math.round(have)} units · trucks + storage ${Math.round(st)} units</div>
 ${ok?`<div class="btnrow">${btn("Buy 1 · "+money(pr),CO.money>=pr,`buyProd('${k}',1)`,1)}${btn("Buy "+F.stack+" · "+money(pr*F.stack),CO.money>=pr*F.stack,`buyProd('${k}',${F.stack})`)}${btn("📦 Ship to storage · "+money(pr+10),CO.money>=pr+10,`buyProd('${k}',1,1)`)}</div>`:`<p class="m">🔒 ${why}</p>`}</div>`}

/* ---------- 👕 Workwear ---------- */
function wearHtml(){var h=`<div class="box store"><h3>👕 Workwear</h3><div class="m">More pockets = more products on you. Pants and jumpsuits hold the most; a belt adds hotbar slots.</div></div>`;
 Object.keys(CSLOT).forEach(function(slt){h+=`<div class="aisle"><div class="asign">${CSLOT[slt]}</div><div class="rack">`;
  Object.keys(CLOTH).filter(function(k){return CLOTH[k].s===slt}).forEach(function(k){var c=CLOTH[k],own=CO.closet[k],on=CO.wear[slt]===k,lk=lkd(c);
   h+=`<div class="cloth${on?" on":""}"><span class="ce" style="${c.c!=null?"background:"+hex(c.c):""}">${c.e}</span><b>${c.n}</b><span class="m">${c.pk?c.pk+" pockets · ":""}${c.hot?"+"+c.hot+" hotbar · ":""}${c.d}</span>`
   +(on?`<span class="m">Wearing ✅</span>`:own?btn("Wear",1,`wear('${k}')`,1):lk?`<span class="m">🔒 Level ${c.lvl}</span>`:btn(c.price?money(c.price):"Free",CO.money>=c.price,`buyCloth('${k}')`,1))+`</div>`});h+=`</div></div>`});return h}

/* ---------- 🔧 Equipment ---------- */
function equipHtml(){var h=`<div class="box store"><h3>🔧 Equipment</h3><div class="m">Tools go in your hotbar or pockets. Keep one on your hotbar (not in your main hand) and your other hand uses it.</div></div><div class="aisle"><div class="asign">Hand tools</div><div class="rack">`;
 /* one card per model; pick the brand from a list (same job, different price, speed and colour) */
 function toolCard(root){var grp=TK.filter(function(x){return (TOOLS[x].base||x)===root});if(!grp.length)return "";var k=EQSEL[root]&&TOOLS[EQSEL[root]]?EQSEL[root]:grp[0],t=TOOLS[k],lk=lkd(t),stat=t.sp?" · "+Math.round(t.sp*100)+"% faster "+(t.f==="liquid"?"spraying":t.f==="dust"?"dusting":"granules")+" on your hotbar":t.rate?" · speed "+t.rate:"";
  var sel=grp.length>1?`<select class="brsel" onchange="EQSEL['${root}']=this.value;menu(tab)">${grp.map(function(x){var T0=TOOLS[x];return `<option value="${x}"${x===k?" selected":""}>${T0.brand?(EQB[T0.brand]||SPRAYB[T0.brand]).n:"Store brand"} · ${money(T0.price)}${T0.rate?" · "+T0.rate+"×":T0.sp?" · +"+Math.round(T0.sp*100)+"%":""}</option>`}).join("")}</select>`:"";
  return `<div class="cloth"><span class="ce tl">${toolPic(k,"tpic")}</span><b>${t.n}</b>${sel}<span class="m">${t.d}${t.deck?" · "+Math.round(t.deck/.0254)+"\" deck":""}${t.big?" · needs a trailer":""}${stat}${hasTool(k)||ownTool(k)?" · you have one":""}</span>${lk?`<span class="m">🔒 Level ${t.lvl}</span>`:btn(money(t.price),CO.money>=t.price,`buyTool('${k}')`,1)}</div>`}
 function roots(rx){var o=[];TK.forEach(function(k){var t=TOOLS[k];if(rx?rx.test(t.w||""):!t.w){var r=t.base||k;if(o.indexOf(r)<0)o.push(r)}});return o}
 roots(null).forEach(function(k){h+=toolCard(k)});
 var GRX={spray:/^(bpk|dst|gsp)$/,mow:/^mow$/,trim:/trim|edge|blow/,hedge:/hedge|prune/,aer:/aerate|seed/,snow:/^(walk|plow)$/};
 [["spray","🎒 Sprayers, dusters & spreaders"],["mow","🚜 Mowers"],["trim","🛠️ Trimmers, edgers & blowers"],["hedge","🌳 Shrub & tree tools"],["aer","🕳️ Aerators & seeders"],["snow","❄️ Snow tools (winter only)"]].forEach(function(g){h+=`</div></div><div class="aisle"><div class="asign">${g[1]}</div><div class="rack">`;
  if(g[0]==="snow"&&season()!==3){h+=`<div class="m" style="padding:6px">Shovels and snow blowers are back in stock when winter comes.</div>`;return}
  roots(GRX[g[0]]).forEach(function(k){h+=toolCard(k)})});
 h+=`</div></div><div class="aisle"><div class="asign">Rigs & upgrades</div><div class="rack">`;
 for(var k in EQUIP){var E=EQUIP[k],own=CO.eq[k]>=E.max,lk=lkd(E);h+=`<div class="cloth"><span class="ce">${E.e}</span><b>${E.n}</b><span class="m">${E.d}</span>${own?`<span class="m">Installed ✅</span>`:lk?`<span class="m">🔒 Level ${E.lvl}</span>`:btn(money(E.c),CO.money>=E.c,`equip('${k}')`,1)}</div>`}
 h+=`</div></div><div class="aisle"><div class="asign">Truck storage (+8 slots each)</div>`;
 h+=CO.fleet.map(function(f,i){return row(`🚚 ${TRUCKS[f.t].n} #${i+1}<br><span class="m">${truckSlots(i)} slots</span>`,(function(){var U=TUPG.steps[f.shelf||0];return !U?`<span class="m">All installed ✅</span>`:lkd(U)?`<span class="m">🔒 ${U.n}: level ${U.lvl}</span>`:btn(U.e+" "+U.n+" · "+money(U.c),CO.money>=U.c,`buyShelf(${i})`,1)})())}).join("");
 return h+`</div>`}

/* ---------- 🚚 Truck dealer ---------- */
var DPC=0;function dealerHtml(br){br=br||"halstead";var B0=BRANDS[br];var h=`<div class="box store"><h3>${B0.e} ${B0.n}</h3><div class="m">${{halstead:"Balanced all-rounders: Rancher, Hauler and Workhorse.",chevrel:"Quicker, lighter trucks, plus Kato cabovers and the tin-can tanker.",ramsey:"Heavy payloads and diesel muscle, plus Jepson 4×4s that tow.",tokara:"Japanese-style imports: small cabovers and the most reliable trucks you can buy (far fewer breakdowns)."}[br]} ${br==="tokara"&&GEN<8?"In this town the main dealer sells Tokara imports; newer worlds have a Tokara dealership.":"Other brands have their own dealers in the shopping district."}</div><div class="row"><span>🎨 Colour for a new truck: <b>${PAINTN[DPC]||""}</b></span></div><div class="swr">${PAINT.map(function(c,pi){return `<button class="sw${pi===DPC?" on":""}" title="${PAINTN[pi]||""}" style="background:${hex(c)}" onclick="DPC=${pi};menu(tab)"></button>`}).join("")}</div><div class="m">${slotLine()}. More room comes with company properties at 🏡 Real estate.</div></div><div class="aisle"><div class="asign">New trucks</div>`;
 Object.keys(TRUCKS).filter(function(k){return (TRUCKS[k].br||"halstead")===br}).sort(function(a,b){return TRUCKS[a].price-TRUCKS[b].price}).forEach(function(k){var t=TRUCKS[k],sl=t.comps.reduce(function(n,c){return n+c.s},0),lk=lkd(t);
  h+=`<div class="row tdeal"><span><b>${t.e} ${t.n}</b><br><span class="m">${t.d}</span><br><span class="chips">`
   +`<i>🏋️ ${t.kg} kg load</i><i>📦 ${sl} slots</i><i>${t.comps.filter(function(c){return !c.open}).map(function(c){return c.n}).filter(function(n){return n!=="Cab"}).length?"🔒 "+t.comps.filter(function(c){return !c.open&&c.n!=="Cab"}).map(function(c){return c.n.toLowerCase()}).join(", "):"open bed only"}</i>`
   +(skidOK(k)?`<i>🛢️ Bare bed: takes any spray skid (sold separately)</i>`:t.tanks.length?`<i>🛢️ ${t.tanks.join(" + ")} gal · ${t.tanks.length} hose${t.tanks.length>1?"s":""}</i>`:"")+`<i>🏁 top speed ${t.spd}</i>`+(t.tow?`<i>🔗 tows ${Math.round((t.tow-1)*100)}% more</i>`:"")+(t.rel?`<i>🔧 ${Math.round((1-t.rel)*100)}% fewer breakdowns</i>`:"")+`</span></span>`
   +(lk?`<span class="m" style="white-space:nowrap">🔒 Level ${t.lvl}</span>`:btn(money(t.price),CO.money>=t.price&&CO.fleet.length<garageCap(),`buyTruck('${k}')`,1))+`</div>`});
 h+=`</div>`+skidShopHtml()+`<div class="aisle"><div class="asign">🛒 Trailers (one per truck)</div>`;
 CO.fleet.forEach(function(f,i){if(isCar(f.t))return;h+=`<div class="row" style="display:block"><b>${TRUCKS[f.t].n} #${i+1}</b> · ${f.trl?TRAILERS[f.trl.t].e+" "+TRAILERS[f.trl.t].n:"no trailer"} · hauls ${loadCap(f)} lb${f.dl?" ("+Math.round(f.dl)+" lb on now)":""}<div class="btnrow" style="flex-wrap:wrap">`
  +TRLK.map(function(k){var T0=TRAILERS[k];if(T0.winter&&season()!==3&&!(f.trl&&f.trl.t===k))return "";if(f.trl&&f.trl.t===k)return `<span class="m">${T0.e} ${T0.n} ✅</span>`;return lkd(T0)?`<span class="m">🔒 ${T0.n}: level ${T0.lvl}</span>`:btn(T0.e+" "+T0.n+" · "+money(T0.price),CO.money>=T0.price,`buyTrailer(${i},'${k}')`)}).join("")+`</div><div class="m">${TRLK.filter(function(k){return !TRAILERS[k].winter||season()===3}).map(function(k){return TRAILERS[k].n+": "+TRAILERS[k].d}).join("<br>")}</div></div>`});
 h+=`</div>`+plowAisle()+`<div class="aisle"><div class="asign">Service bay</div>`;
 CO.fleet.forEach(function(f,i){var sw=PAINT.map(function(c,pi){return `<button class="sw" ${CO.money<150?"disabled":""} style="background:${hex(c)}" onclick="paintTruck(${i},${pi})"></button>`}).join("");
  h+=`<div class="row" style="display:block"><b>${TRUCKS[f.t].n} #${i+1}</b> · condition ${Math.round(f.cond)}%${bar(f.cond/100,f.cond>60?"#6fcf74":f.cond>30?"#f2a900":"#e0533d")}<div class="btnrow">`
  +(f.prob?btn("🔧 Fix "+TPROB[f.prob].n+" · "+money(probCost(f)),CO.money>=probCost(f),`mechFix(${i},0)`,1):"")+btn(f.cond>=99?"Tuned up ✅":"🛠️ Tune-up · "+money(tuneCost(f)),f.cond<99&&CO.money>=tuneCost(f),`tuneUp(${i})`)+`</div>${isCar(f.t)&&CARS[f.t].fixed?"":`<div class="m">Paint ($150)</div>${sw}`}</div>`});
 return h+`<div class="m" style="padding:8px">Worn trucks break down more often (about 3 in 10 days on average; more when worn, fewer when tuned up).</div></div>`}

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

/* ---------- the truck: cabinets you open, load limit, spray tanks ---------- */
var CABO={},MIXSEL=null;
function cabTog(ti,ci){var k=CO.fleet[ti].t+"/"+ti+"/"+ci;CABO[k]=!CABO[k];SFX.play(CABO[k]?"latch":"thunk");haptic("light");CABJ=k;menu("Inventory")}
var CABJ=null;
function truckPanel(ti){var f=CO.fleet[ti],T0=TRUCKS[f.t],kg=truckKg(ti),fr=kg/T0.kg,cs=truckComps(ti),a="tr"+ti;
 var h=`<div class="mcp truckp"><div class="tph"><span class="tpe">${modelImg("v:"+f.t,"vpic sm",T0.e)}</span><div><b>${T0.n} #${ti+1}</b><div class="tpm">Load ${Math.round(kg)} / ${T0.kg} kg${fr>.85?" · heavy, slower":""}</div>
  <i class="tpbar"><b style="width:${Math.min(100,Math.round(fr*100))}%;background:${fr>.92?"#e0533d":fr>.7?"#f2a900":"#5ce65c"}"></b></i></div></div><div class="cabs">`;
 cs.forEach(function(c,ci){var key=f.t+"/"+ti+"/"+ci,op=c.open||CABO[key],items=f.inv.slice(c.a,c.a+c.s).filter(Boolean).length,just=CABJ===key;
  h+=`<div class="cab${c.open?" bed":""}${op?" on":""}${just?" anim":""}"><button class="cabh" ${c.open?"":`onclick="cabTog(${ti},${ci})"`}><span>${c.open?"🧺":op?"🔓":"🔒"} ${c.n}</span><span class="m">${items}/${c.s}${c.open?" · open bed":""}</span></button>`;
  if(op){h+=`<div class="cabin">`+(c.open?`<div class="cabw">⚠️ Open bed: things can bounce out if you hit something hard.</div>`:"")+`<div class="mcg" style="grid-template-columns:repeat(${Math.min(8,Math.max(4,c.s))},1fr)">`;for(var i=c.a;i<c.a+c.s;i++)h+=mcSlot(a,i);h+=`</div></div>`}
  else h+=`<div class="cabdoor"><i></i><i></i></div>`;h+=`</div>`});
 h+=`</div>`;CABJ=null;
 var TC=tankCaps(f);if(skidOK(f.t)&&!TC.length)h+=`<div class="mcl">🛢️ No spray skid on this truck</div><div class="m">Mount one from Fleet while parked at your shop. Buy skids at any truck dealer.</div>`;
 if(TC.length){var opts=mixOpts(ti);h+=`<div class="mcl">🛢️ ${skidOf(f)?SKIDS[skidOf(f)].n:"Spray tanks"} · 🧵 ${hoseLen(f)} m hose${TC.length>1?"s":""}</div>${BP&&invArr(BP.a)[BP.i]&&!invArr(BP.a)[BP.i].t&&PRs[invArr(BP.a)[BP.i].k]&&PRs[invArr(BP.a)[BP.i].k].form==="liquid"?`<div class="cabw">👇 Tap a tank to pour this jug in</div>`:""}<div class="tanks">`;
  f.tanks.forEach(function(t,j){var cap=TC[j],fl=t.g/cap,pc=t.k?"#"+(PRs[t.k].c||0x4aa3ff).toString(16).padStart(6,"0"):"#9ad";
   h+=`<div class="tank"><div class="tkg" onclick="tankTap(${ti},${j})" style="cursor:pointer"><b style="height:${Math.round(fl*100)}%;background:${pc}"></b><span>${Math.round(t.g)}<br>gal</span></div><div class="tki"><b>Tank ${j+1}</b> · ${cap} gal · fills with ${Math.floor(cap/MIXG)} jugs<br><span class="m">${t.k&&t.g>0?PRs[t.k].n+" mix":"Empty"}</span><div class="btnrow">`
    +btn("🚿 Grab hose",t.g>0,`grabHose(${ti},${j})`,1)+btn("➕ Mix",1,`MIXSEL=MIXSEL==='${ti}/${j}'?null:'${ti}/${j}';menu('Inventory')`)+(t.g>0?btn("Drain",1,`drainTank(${ti},${j})`):"")+`</div>`;
   if(MIXSEL===ti+"/"+j){var ks=Object.keys(opts).filter(function(k){return !t.k||t.g<=0||k===t.k});h+=`<div class="mixl"><div class="m">1 jug of concentrate makes ${MIXG} gal of mix. ${atStorage()?"Using products from your hotbar, pockets, this truck and the storage room.":"Using products from your hotbar, pockets and this truck."}</div>`
    +(ks.length?ks.map(function(k){var jugs=Math.floor(opts[k]/PRs[k].size),room=Math.floor((cap-t.g)/MIXG),mx=Math.min(jugs,room);return `<div class="row"><span>${PRs[k].n}<br><span class="m">${jugs} jug${jugs===1?"":"s"} on hand</span></span><span class="btnrow">${btn("+1 jug",mx>=1,`mixTank(${ti},${j},'${k}',1)`,1)}${btn("Fill ("+mx+")",mx>=1,`mixTank(${ti},${j},'${k}',${mx})`,1)}</span></div>`}).join(""):`<div class="m">No liquid products here${t.k&&t.g>0?" that match this tank":""}. Buy jugs at the Supply Store, or bring them from storage.</div>`)+`</div>`}
   h+=`</div></div>`});h+=`</div>`}
 return h+`</div>`}
