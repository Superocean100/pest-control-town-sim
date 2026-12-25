/* Workwear and equipment (split from stores.js, loads after it) */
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

