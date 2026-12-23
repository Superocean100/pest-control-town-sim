/* b-1.0: de-icer haulers. A bulk tank on a trailer that refills a de-icer rig.
   Hitched to the rig truck: tap 🔁 Pump (or T) and it feeds the rig tank, even while you drive.
   On foot: ACT at the hauler grabs its hose (same hose as the spray skids); ACT at a truck with a rig connects it. */
TRAILERS.haul1={n:"SnowEcks 300-gal de-icer hauler",e:"🧊",price:3400,lvl:2,lbs:0,mow:0,tank:300,winter:1,d:"300 gal bulk de-icer tank with a pump and 15 m of hose."};
TRAILERS.haul2={n:"Westerly 600-gal de-icer hauler",e:"🧊",price:6200,lvl:4,lbs:0,mow:0,tank:600,winter:1,d:"600 gal bulk tank, faster pump, 20 m of hose."};
TRAILERS.haul3={n:"Bossman 1,200-gal nurse tank trailer",e:"🧊",price:11800,lvl:6,lbs:0,mow:0,tank:1200,winter:1,d:"1,200 gal tandem-axle nurse tank, the fastest pump, 25 m of hose."};
TRLK=Object.keys(TRAILERS);
var XFER=null,XFERT=0;
function haulT(f){return f&&f.trl&&TRAILERS[f.trl.t]&&TRAILERS[f.trl.t].tank?TRAILERS[f.trl.t]:null}
function haulGPS(T0){return T0.tank>=1200?30:T0.tank>=600?22:15}
function haulHose(T0){return T0.tank>=1200?25:T0.tank>=600?20:15}
function rigTank(f){var s=skidOf(f);return s&&SKIDS[s].rig&&f.tanks&&f.tanks[0]?f.tanks[0]:null}
function deiceLiquids(){return Object.keys(PRs).filter(function(k){var p=PRs[k];return p.form==="liquid"&&p.ok&&p.ok.deice})}
/* buy de-icer by the gallon into the hauler: at your shop or a Supply store */
function haulFill(ti,k,gal){var f=CO.fleet[ti],T0=haulT(f);if(!T0||!PRs[k])return;if(coopGuest()){toast("Only the host can fill haulers in co-op");return}
 if(!(atStorage()||SUPS.some(function(m){return nearM(m,30)}))){toast("Park the hauler at your shop or a Supply store to fill it");return}
 if(f.trl.k&&f.trl.k!==k&&f.trl.g>0){toast("That hauler has "+PRs[f.trl.k].n+" in it. Use it up or drain it first.");return}
 gal=Math.min(gal,T0.tank-(f.trl.g||0));if(gal<1){toast("The hauler is full");return}var c=Math.ceil(gal*prodPrice(k)/MIXG);if(CO.money<c){toast("Not enough money");return}
 CO.money-=c;ledAdd("Snow gear",-c);f.trl.k=k;f.trl.g=(f.trl.g||0)+gal;SFX.play("pour");toast("🧊 "+gal+" gal of "+PRs[k].n+" pumped into the hauler for "+money(c));logEv("haul fill "+k+" "+gal);save();menu(tab)}
function haulDrain(ti){var f=CO.fleet[ti];if(!haulT(f)||!f.trl.g)return;if(!confirm("Drain the hauler? The "+Math.round(f.trl.g)+" gallons are lost."))return;f.trl.g=0;f.trl.k=null;save();menu(tab)}
/* start or stop pumping from a hauler (ti) into a rig (tj) */
function xferStart(ti,tj){var f=CO.fleet[ti],r=CO.fleet[tj],T0=haulT(f),rt=rigTank(r);
 if(!T0){toast("No de-icer hauler on that truck");return}if(!rt){toast("That truck has no de-icer rig");return}if(!f.trl.g){toast("The hauler is empty. Fill it at your shop.");return}
 if(rt.k&&rt.k!==f.trl.k&&rt.g>0){toast("The rig has "+PRs[rt.k].n+" in it: it can't be mixed with "+PRs[f.trl.k].n);return}
 if(rt.g>=tankCaps(r)[0]-.5){toast("The rig tank is already full");return}XFER={a:ti,b:tj};XFERT=0;SFX.play("click");haptic("light");toast("🔁 Pumping "+PRs[f.trl.k].n+" into the rig…")}
function xferStop(m){if(!XFER)return;XFER=null;if(m)toast(m);rebar()}
function pumpBtn(){if(XFER){xferStop("⏹️ Pump stopped");return}if(drv<0){toast("Grab the hauler hose with ACT, or drive the truck that tows it");return}var f=CO.fleet[drv];if(haulT(f)&&rigTank(f)){xferStart(drv,drv);return}toast("This truck needs both a de-icer rig and a hauler to pump while driving")}
function xferTick(dt){var b=document.getElementById("pump");if(b){var f0=drv>=0?CO.fleet[drv]:null,sh=mode==="play"&&(XFER||f0&&haulT(f0)&&rigTank(f0));b.style.display=sh?"flex":"none";if(sh){b.classList.toggle("on",!!XFER);b.classList.toggle("indrv",drv>=0)}}
 if(!XFER||mode!=="play"&&mode!=="menu")return;var f=CO.fleet[XFER.a],r=CO.fleet[XFER.b];if(!f||!r||!haulT(f)||!rigTank(r)){xferStop();return}
 if(XFER.a!==XFER.b&&Math.hypot(f.x-r.x,f.z-r.z)>haulHose(haulT(f))+TRUCKS[f.t].m.L){xferStop("🧵 The hose pulled off: the trucks moved too far apart");return}
 var rt=rigTank(r),cap=tankCaps(r)[0],q=Math.min(haulGPS(haulT(f))*dt,f.trl.g,cap-rt.g);rt.k=f.trl.k;rt.g+=q;f.trl.g-=q;if(f.trl.g<=.01){f.trl.g=0;f.trl.k=null}
 XFERT+=dt;if(XFERT>1.5){XFERT=0;SFX.play("pour")}
 if(rt.g>=cap-.01)xferStop("✅ Rig tank full: "+Math.round(rt.g)+" gal");else if(!f.trl.g)xferStop("🧊 The hauler is empty");}
/* on foot: grab the hauler hose and carry it to a rig */
function haulNear(){if(drv>=0)return -1;var best=-1,d0=7;CO.fleet.forEach(function(f,i){if(!haulT(f))return;var L=TRUCKS[f.t].m.L,bx=f.x-Math.sin(f.h)*(L/2+2.5),bz=f.z-Math.cos(f.h)*(L/2+2.5),d=Math.hypot(pl.position.x-bx,pl.position.z-bz);if(d<d0){d0=d;best=i}});return best}
function haulGrab(ti){var f=CO.fleet[ti];if(!f.trl.g){toast("The hauler is empty. Fill it at your shop.");return}if(HOSE)reelIn(1);HOSE={ti:ti,j:0,haul:1};HOSETIP=0;SFX.play("click");toast("🧵 Hauler hose out ("+haulHose(haulT(f))+" m). Walk to a truck with a de-icer rig and press ACT to connect.")}
function haulConnect(tj){var a=HOSE.ti;reelIn(1);if(a===tj&&!rigTank(CO.fleet[tj])){toast("That truck has no de-icer rig");return}xferStart(a,tj)}
/* Fleet page: hauler gauges and bulk fill */
function haulHtml(){var rows=CO.fleet.map(function(f,i){var T0=haulT(f);if(!T0)return "";var g=Math.round(f.trl.g||0),pct=Math.round(g/T0.tank*100),here=atStorage()||SUPS.some(function(m){return nearM(m,30)});
  var fills=deiceLiquids().map(function(k){if(f.trl.k&&f.trl.k!==k&&g>0)return "";var need=T0.tank-g,c=Math.ceil(need*prodPrice(k)/MIXG);return need<1?"":btn("Fill: "+PRs[k].n+" · "+money(c),here&&CO.money>=c,`haulFill(${i},'${k}',${need})`,1)}).join("");
  return `<div class="box"><b>🧊 ${T0.n}</b> on ${TRUCKS[f.t].n} #${i+1}<div class="tkbar"><span style="width:${pct}%"></span></div><span class="m">${g} / ${T0.tank} gal${f.trl.k?" of "+PRs[f.trl.k].n:" · empty"} · pumps ${haulGPS(T0)} gal/s · ${haulHose(T0)} m hose</span>
  <div class="btnrow">${fills||'<span class="m">Full</span>'}${g?btn("Drain",1,`haulDrain(${i})`):""}</div>${here?"":`<div class="m">Park at your shop or a Supply store to fill it.</div>`}
  <div class="m">To refill a rig: tow the hauler with the rig truck and tap 🔁 Pump (key T) while driving, or walk to the hauler, press ACT to grab its hose, then ACT at any truck with a rig.</div></div>`}).join("");
 return rows?`<h3>🧊 De-icer haulers</h3>`+rows:""}
