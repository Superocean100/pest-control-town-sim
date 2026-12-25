/* The equipment pages (split from seasongear.js, loads after it) */
/* Fleet page: plows and the seasonal setup, under the skids */
var SKH0=skidHtml;skidHtml=function(){gearInit();var h=SKH0().replace("then swap them here while parked at your shop (tanks empty).","then swap them here from anywhere: your shop crew does it, and product left in a tank stays in it.")
  .replace(/ (✅ You're at your shop\.|🏠 Drive to your shop to swap\.)/,"");
 var g=`<div class="box"><h3>❄️ Plows & seasonal setup</h3><div class="m">Each truck remembers its spray skid and its de-icer rig. ${OPT.autoGear?"When winter starts your crew swaps in the rigs and puts spare plows on trucks that need one; in spring the plows come off and the spray skids go back on.":"Auto-swap is off (Settings → Display): swap gear here yourself."}</div>`;
 CO.fleet.forEach(function(f,i){var s=skidOf(f);g+=`<div class="row"><span><b>${TRUCKS[f.t].n} #${i+1}</b><br><span class="m">❄️ ${f.plow?PLOWS[f.plow].n:"no plow"} · summer: ${f.sskid&&SKIDS[f.sskid]?SKIDS[f.sskid].n:(s&&!SKIDS[s].rig?SKIDS[s].n:"—")} · winter: ${f.wrig&&SKIDS[f.wrig]?SKIDS[f.wrig].n:"—"}</span></span>${f.plow?btn("Plow off",1,`plowOff(${i})`,1):""}</div>`;
  var opts=CO.plows.map(function(k,pi){return plowFits(f,k)?btn("Mount "+PLOWS[k].n,1,`plowOn(${i},${pi})`,1):""}).filter(Boolean);if(opts.length)g+=`<div class="btnrow" style="margin:0 0 8px 0">${opts.join(" ")}</div>`});
 g+=`<h3 style="margin-top:10px">Plows at your shop (${CO.plows.length})</h3>`+(CO.plows.length?CO.plows.map(function(k){return `<div class="m">❄️ ${PLOWS[k].n}</div>`}).join(""):`<div class="m">No spare plows. Buy them at a dealer in winter ("📦 To shop").</div>`);
 return h+g+`</div>`};

/* dealer aisle: buy a plow into stock as well as straight onto a truck */
var PLA0=plowAisle;plowAisle=function(){var h=PLA0();if(season()!==3)return h;
 PLK.forEach(function(k){var P=PLOWS[k];if(lkd(P))return;var tag="<b>"+P.n+"</b>",i=h.indexOf(tag);if(i<0)return;var j=h.indexOf('<span class="btnrow">',i);if(j<0)return;j+='<span class="btnrow">'.length;
  h=h.slice(0,j)+btn("📦 To shop "+money(P.price),CO.money>=P.price,`buyPlowStock('${k}')`,1)+h.slice(j)});return h};

/* ---------- per-truck equipment page (Menu → Fleet → ⚙️ Equipment), usable from anywhere ---------- */
var GTI=-1;
function gearOpen(i){GTI=i;menu("Fleet")}
function gearBack(){GTI=-1;menu("Fleet")}
/* buy a skid at the dealer price and have it mounted straight onto this truck */
function buySkidOn(ti,k){var f=CO.fleet[ti],s=SKIDS[k];if(!f||!s||s.fac||s.rig||lkd(s))return;if(coopGuest()){toast("Only the host can buy skids in co-op");return}if(!skidFits(k,f.t)){toast("Too heavy for this truck");return}
 if(CO.money<s.price){toast("Not enough money");return}if(typeof bigBuy==="function"&&!bigBuy(s.price,"the "+s.n))return;CO.money-=s.price;if(typeof ledAdd==="function")ledAdd("Equipment",-s.price);
 var had=skidOf(f);mountSkid(ti,{k:k,inv:[]});SFX.play("cash");haptic("success");toast("🛢️ "+s.n+" delivered and mounted on #"+(ti+1)+(had?" (the old skid went to your shop)":""));logEv("buy skid on "+ti+" "+k);save();menu(tab)}
function gearPage(i){var f=CO.fleet[i];if(!f){GTI=-1;return TABS.Fleet()}var T0=TRUCKS[f.t],s=skidOf(f),w=season()===3;gearInit();
 var h=`<div class="box"><div class="btnrow">${btn("⬅ All trucks",1,"gearBack()")}</div><h3>⚙️ ${T0.n} #${i+1}</h3><div class="m">Changes here are done by your shop crew, wherever you are. Carries up to ${T0.kg} kg.</div>`
  +row("Condition",`${Math.round(f.cond)}%`)+bar(f.cond/100,f.cond>60?"#6fcf74":f.cond>30?"#f2a900":"#e0533d")
  +(f.cond<99?`<div class="btnrow">${btn("🛠️ Tune-up "+money(tuneCost(f)),CO.money>=tuneCost(f),`tuneUp(${i})`,1)}</div>`:"")+`</div>`;
 /* spray skid */
 if(skidOK(f.t)){h+=`<div class="box"><h3>🛢️ Spray skid${w?" / de-icer rig":""}</h3>`+row("On the truck",s?(SKIDS[s].rig?"❄️ ":"")+SKIDS[s].n+` <span class="m">(${SKIDS[s].tanks.length} tank${SKIDS[s].tanks.length>1?"s":""}, ${skidGal(s)} gal)</span>`:"Nothing")
   +(s?`<div class="btnrow">${btn("Take off → shop",1,`skidSwap(${i},-1)`,1)}</div>`:"");
  var st=CO.skids.map(function(o,si){return skidFits(o.k,f.t)?btn("Mount "+(SKIDS[o.k].rig?"❄️ ":"")+SKIDS[o.k].n,1,`skidSwap(${i},${si})`,1):""}).filter(Boolean);
  h+=`<div class="m" style="margin-top:6px">From your shop:</div>`+(st.length?`<div class="btnrow">${st.join(" ")}</div>`:`<div class="m">Nothing at your shop fits this truck.</div>`);
  h+=`<div class="m" style="margin-top:6px">Buy new, mounted straight on (the old one goes to your shop):</div>`;
  Object.keys(SKIDS).filter(function(k){return !SKIDS[k].fac&&!SKIDS[k].rig}).forEach(function(k){var S=SKIDS[k],fit=skidFits(k,f.t);
   h+=`<div class="row tdeal"><span><b>${S.n}</b>${s===k?" ✅":""}<br><span class="chips"><i>🛢️ ${S.tanks.length} tank${S.tanks.length>1?"s":""} · ${skidGal(k)} gal</i><i>🔒 ${S.lock}-slot locker</i>${fit?"":`<i>🏋️ needs ${skidMinKg(k)} kg</i>`}</span></span>${fit?btn(money(S.price),CO.money>=S.price&&s!==k,`buySkidOn(${i},'${k}')`,1):`<span class="m">Too heavy</span>`}</div>`});
  if(w)BMK.forEach(function(k){var B=BOOMS[k],fit=skidFits("rig_"+k,f.t),lk=lkd(B);
   h+=`<div class="row tdeal"><span><b>❄️ ${B.n}</b>${boomOf(f)===k?" ✅":""}<br><span class="chips"><i>↔️ ${Math.round(B.w/.3048)} ft spray</i><i>🛢️ ${B.tank}-gal tank</i></span></span>${lk?`<span class="m">🔒 Level ${B.lvl}</span>`:fit?btn(money(B.price),CO.money>=B.price&&boomOf(f)!==k,`buyBoom(${i},'${k}')`,1):`<span class="m">Too heavy</span>`}</div>`});
  h+=`</div>`}
 else h+=`<div class="box"><div class="m">🛢️ This truck is too small for a spray skid (needs a 350-class or bigger truck).</div></div>`;
 /* plow */
 h+=`<div class="box"><h3>❄️ Snow plow</h3>`+row("On the truck",f.plow?PLOWS[f.plow].n:"None")+(f.plow?`<div class="btnrow">${btn("Take off → shop",1,`plowOff(${i})`,1)}</div>`:"");
 var ps=CO.plows.map(function(k,pi){return plowFits(f,k)?btn("Mount "+PLOWS[k].n,1,`plowOn(${i},${pi})`,1):""}).filter(Boolean);
 h+=`<div class="m" style="margin-top:6px">From your shop:</div>`+(ps.length?`<div class="btnrow">${ps.join(" ")}</div>`:`<div class="m">No spare plows that fit.</div>`);
 if(w){h+=`<div class="m" style="margin-top:6px">Buy new (your old plow is traded in for 30%):</div>`;PLK.forEach(function(k){var P=PLOWS[k],fit=plowFits(f,k),lk=lkd(P),tr=f.plow?Math.round(PLOWS[f.plow].price*.3):0;
  h+=`<div class="row tdeal"><span><b>${P.n}</b>${f.plow===k?" ✅":""}<br><span class="chips"><i>↔️ ${Math.round(P.w/.3048*10)/10} ft</i><i>🏁 ${Math.round(P.spd*2.237)} mph</i><i>🏋️ ${P.kg}+ kg</i></span></span>${lk?`<span class="m">🔒 Level ${P.lvl}</span>`:fit?btn(money(P.price-tr),CO.money>=P.price-tr&&f.plow!==k,`buyPlow(${i},'${k}')`,1):`<span class="m">Too heavy</span>`}</div>`})}
 else h+=`<div class="m" style="margin-top:6px">New plows and de-icer rigs are sold in winter.</div>`;
 return h+`</div>`}
var FLT0=TABS.Fleet;TABS.Fleet=function(){if(GTI>=0&&CO.fleet[GTI])return gearPage(GTI);GTI=-1;
 return FLT0().replace(/(<h3>🚚 [^<]*<\/h3>)/g,function(m,a,off,all){var n=(a.match(/#(\d+)/)||[])[1];return n?a+`<div class="btnrow" style="margin:2px 0 6px">${btn("⚙️ Equipment & upgrades",1,`gearOpen(${n-1})`,1)}</div>`:a})};
/* leaving the Fleet tab closes a truck's equipment page */
var MNU0=menu;menu=function(t){if(t!=="Fleet")GTI=-1;return MNU0.apply(this,arguments)};
