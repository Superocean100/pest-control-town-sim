/* Winter gear on trucks (split from snow.js, loads after it) */
/* ---------- winter gear on trucks ---------- */
function plowFits(f,k){return TRUCKS[f.t].kg>=PLOWS[k].kg}
function buyPlow(ti,k){var f=CO.fleet[ti],P=PLOWS[k];if(!f||!P||season()!==3||lkd(P))return;if(!plowFits(f,k)){toast("That plow is too heavy for this truck");return}
 var tr=f.plow?Math.round(PLOWS[f.plow].price*.3):0;if(CO.money+tr<P.price){toast("Not enough money");return}if(typeof bigBuy==="function"&&!bigBuy(P.price-tr,"the "+P.n))return;
 CO.money-=P.price-tr;ledAdd("Snow gear",-(P.price-tr));f.plow=k;SFX.play("cash");haptic("success");toast("❄️ "+P.n+" mounted on "+TRUCKS[f.t].n+" #"+(ti+1)+(tr?" (old plow traded in for "+money(tr)+")":"")+". Drive over a snowy driveway or lot to plow it.");logEv("buy plow "+k+" truck "+ti);save();menu(tab)}
function buyBoom(ti,k){var f=CO.fleet[ti],B=BOOMS[k];if(!f||!B||season()!==3||lkd(B))return;if(coopGuest()){toast("Only the host can buy rigs in co-op");return}
 if(!skidOK(f.t)){toast("De-icer rigs need a 350-class or bigger truck");return}if(!skidFits("rig_"+k,f.t)){toast("Too heavy: the full "+B.tank+"-gal tank needs "+skidMinKg("rig_"+k)+" kg payload");return}
 if((f.tanks||[]).some(function(t){return t.g>0})){toast("Drain this truck's tanks first, so its skid can come off");return}
 if(CO.money<B.price){toast("Not enough money");return}if(typeof bigBuy==="function"&&!bigBuy(B.price,"the "+B.n))return;
 CO.money-=B.price;ledAdd("Snow gear",-B.price);var had=skidOf(f);mountSkid(ti,{k:"rig_"+k,inv:[]});SFX.play("cash");haptic("success");
 toast("🧂 "+B.n+" mounted on "+TRUCKS[f.t].n+" #"+(ti+1)+(had?" (its old skid went back to your shop)":"")+". Mix a liquid de-icer in its "+B.tank+"-gal tank, then drive over plowed pavement.");logEv("buy rig "+k+" truck "+ti);save();menu(tab)}
function plowAisle(){if(season()!==3)return `<div class="aisle"><div class="asign">❄️ Snow plows & brine booms</div><div class="m" style="padding:6px">Back in stock when winter comes. Winter lasts 10 days after fall.</div></div>`;
 var h=`<div class="aisle"><div class="asign">❄️ Snow plows (winter only)</div><div class="m" style="padding:4px 6px">Pick a plow, then tap the truck to mount it on. Heavy blades need heavy trucks. Your old plow is traded in for 30%.</div>`;
 PLK.forEach(function(k){var P=PLOWS[k],lk=lkd(P);h+=`<div class="row tdeal"><span><b>${P.n}</b><br><span class="m">${P.type} · ${P.d}</span><br><span class="chips"><i>↔️ ${Math.round(P.w/.3048*10)/10} ft pass</i><i>🏁 ${Math.round(P.spd*2.237)} mph plowing</i><i>🏋️ truck load ${P.kg}+ kg</i>${P.v?"<i>💪 deep snow</i>":""}${P.box?"<i>📦 no spill</i>":""}</span></span><span class="btnrow">`
  +(lk?`<span class="m">🔒 Level ${P.lvl}</span>`:CO.fleet.map(function(f,i){return f.plow===k?`<span class="m">#${i+1} ✅</span>`:plowFits(f,k)?btn(money(P.price)+" → #"+(i+1),CO.money>=P.price-(f.plow?PLOWS[f.plow].price*.3:0),`buyPlow(${i},'${k}')`,1):""}).join(""))+`</span></div>`});
 h+=`</div><div class="aisle"><div class="asign">🧂 Liquid de-icer rigs (winter only, 350-class trucks and bigger)</div><div class="m" style="padding:4px 6px">Each rig is a complete system: its own tank, pump and a boom on the rear bumper. It mounts in place of your spray skid, which goes back to your shop (swap it back in spring from Fleet). Mix brine, magnesium chloride or calcium chloride in the rig tank and drive over plowed pavement.</div>`;
 BMK.forEach(function(k){var B=BOOMS[k],lk=lkd(B);h+=`<div class="row tdeal"><span><b>${B.n}</b><br><span class="m">${B.d}</span><br><span class="chips"><i>↔️ ${Math.round(B.w/.3048)} ft spray</i><i>🛢️ ${B.tank}-gal tank</i><i>💧 ${B.gpa} gal / 100 m²</i><i>🏋️ needs ${skidMinKg("rig_"+k)} kg payload</i></span></span><span class="btnrow">`
  +(lk?`<span class="m">🔒 Level ${B.lvl}</span>`:CO.fleet.map(function(f,i){return !skidFits("rig_"+k,f.t)?"":boomOf(f)===k?`<span class="m">#${i+1} ✅</span>`:btn(money(B.price)+" → #"+(i+1),CO.money>=B.price,`buyBoom(${i},'${k}')`,1)}).join("")||`<span class="m">Needs a 350-class or bigger truck that can carry it</span>`)+`</span></div>`});
 return h+`</div>`}
/* blade on the front, boom on the back, reels hidden: only in winter */
function snowGearSync(){var w=season()===3;FL.forEach(function(g,i){var f=CO.fleet[i];if(!g||!f)return;var sig=(w?"w":"s")+(f.plow||"")+"/"+(f.boom||"")+"/"+(f.skid||"");if(g._sg===sig)return;g._sg=sig;
 if(g._sgm){g.remove(g._sgm);g._sgm=null}(g.reelMs||[]).forEach(function(m){m.visible=!w});if(!w)return;var M=TRUCKS[f.t].m,G=new T.Group();g._sgm=G;g.add(G);
 if(f.plow){var P=PLOWS[f.plow],bl=box(P.w,.75,.18,P.col,0,.55,M.L/2+.75,G);if(P.v){bl.scale.x=P.w/2+.05;bl.position.x=-P.w/4;bl.rotation.y=-.25;var b2=box(P.w/2+.05,.75,.18,P.col,P.w/4,.55,M.L/2+.75,G);b2.rotation.y=.25}
  if(P.box){box(.12,.75,.9,P.col,-P.w/2,.55,M.L/2+.4,G);box(.12,.75,.9,P.col,P.w/2,.55,M.L/2+.4,G)}box(.5,.3,.6,0x333333,0,.55,M.L/2+.35,G);box(.08,.9,.08,0x222222,-.6,.9,M.L/2+.3,G);box(.08,.9,.08,0x222222,.6,.9,M.L/2+.3,G)}
 if(f.boom&&!(skidOf(f)&&SKIDS[skidOf(f)].rig)){var B=BOOMS[f.boom];box(B.w,.1,.1,0x777777,0,.55,-M.L/2-.35,G);box(.12,.5,.12,0x555555,0,.8,-M.L/2-.25,G);for(var x=-B.w/2+.2;x<=B.w/2;x+=.45)box(.06,.12,.06,0x2a6aaa,x,.46,-M.L/2-.35,G)}})}

