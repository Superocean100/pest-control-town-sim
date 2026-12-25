/* The Supply Store (split from stores.js, loads after it) */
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

