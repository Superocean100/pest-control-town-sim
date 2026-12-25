/* Truck cabinets and tanks (split from stores.js, loads after it) */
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
