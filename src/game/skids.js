/* b-1.0: interchangeable spray skids.
   Trucks bigger than the 250 class (utility bodies, stake beds and cabovers with 1,700+ kg payload) carry a removable skid.
   A skid is 1 to 4 tanks plus a closed locker; buy spares at any truck dealer and swap them at your shop.
   The tanks a truck came with are its "factory skid", so nothing is lost. Smaller trucks keep their built-in tank. */
function skidOK(k){var t=TRUCKS[k];return !!t&&!!t.m&&["util","stake","cabover"].indexOf(t.m.b)>=0&&t.kg>=1700}
var SKIDS={
 s1a:{n:"Single 100-gal skid",tanks:[100],lock:2,price:1800},
 s1b:{n:"Single 200-gal skid",tanks:[200],lock:3,price:2800},
 s1c:{n:"Single 300-gal skid",tanks:[300],lock:4,price:3800},
 s2a:{n:"Twin skid 100 + 50",tanks:[100,50],lock:3,price:2600},
 s2b:{n:"Twin skid 200 + 100",tanks:[200,100],lock:4,price:3900},
 s2c:{n:"Twin skid 300 + 200",tanks:[300,200],lock:5,price:5600},
 s3a:{n:"Triple skid 100 + 50 + 50",tanks:[100,50,50],lock:4,price:3600},
 s3b:{n:"Triple skid 200 + 100 + 100",tanks:[200,100,100],lock:5,price:5200},
 s3c:{n:"Triple skid 300 + 200 + 100",tanks:[300,200,100],lock:6,price:7200},
 s4a:{n:"Quad skid 100 + 100 + 50 + 50",tanks:[100,100,50,50],lock:5,price:4800},
 s4b:{n:"Quad skid 200 + 100 + 100 + 50",tanks:[200,100,100,50],lock:6,price:6800},
 s4c:{n:"Quad skid 300 + 200 + 150 + 100",tanks:[300,200,150,100],lock:8,price:9500}};
/* each skid truck's own tanks become a factory skid (no locker) */
Object.keys(TRUCKS).forEach(function(k){if(skidOK(k)&&TRUCKS[k].tanks.length)SKIDS["fac_"+k]={n:"Factory skid ("+TRUCKS[k].tanks.join(" + ")+" gal)",tanks:TRUCKS[k].tanks.slice(),lock:0,price:0,fac:k}});
/* de-icer rigs are skids too */
Object.keys(BOOMS).forEach(function(k){var B=BOOMS[k];SKIDS["rig_"+k]={n:B.n,tanks:[B.tank],lock:0,price:B.price,boom:k,rig:1}});
function boomOf(f){var s=skidOf(f);if(s&&SKIDS[s].boom)return SKIDS[s].boom;return f.boom||null}
function skidGal(s){return SKIDS[s].tanks.reduce(function(a,b){return a+b},0)}
/* a skid fits if its full tanks don't overload the truck */
function skidFits(s,k){return skidOK(k)&&skidGal(s)*GALKG<=TRUCKS[k].kg*1.05}
function skidMinKg(s){return Math.ceil(skidGal(s)*GALKG/1.05/50)*50}
function skidOf(f){if(!skidOK(f.t))return null;if(f.skid===undefined)f.skid=SKIDS["fac_"+f.t]?"fac_"+f.t:null;return f.skid&&SKIDS[f.skid]?f.skid:null}
/* the tank sizes a truck has right now */
function tankCaps(f){if(!f)return [];if(!skidOK(f.t))return TRUCKS[f.t].tanks;var s=skidOf(f);return s?SKIDS[s].tanks:[]}
function skidLock(f){var s=skidOf(f);return s?SKIDS[s].lock:0}
function hoseLen(f){return TRUCKS[f.t].hose||40}
/* swapping: tanks must be empty; the locker's contents stay with the skid */
function skidSwap(ti,si){var f=CO.fleet[ti];if(!f||!skidOK(f.t))return;if(coopGuest()){toast("Only the host can swap skids in co-op");return}
 if(!atStorage()){toast("🏠 Park at your shop to swap skids");return}
 if((f.tanks||[]).some(function(t){return t.g>0})){toast("Drain the tanks first (Inventory → this truck's tanks)");return}
 var nw=si>=0?CO.skids[si]:null;if(nw&&!skidFits(nw.k,f.t)){toast("Too heavy for this truck: needs "+skidMinKg(nw.k)+" kg payload");return}
 if(si>=0)CO.skids.splice(si,1);mountSkid(ti,nw);SFX.play("click");toast(nw?"🛢️ "+SKIDS[nw.k].n+" mounted":"🛢️ Skid taken off and stored at your shop");logEv("skid "+ti+" "+(nw?nw.k:"none"));save();menu(tab)}
/* put a skid (or nothing) on a truck; whatever was on it goes back to your shop, locker contents and all */
function mountSkid(ti,nw){var f=CO.fleet[ti],old=skidOf(f),ln=skidLock(f),st=truckSlots(ti)-ln,items=ln?f.inv.splice(st,ln):[];
 if(old)CO.skids.push({k:old,inv:items});
 f.skid=nw?nw.k:null;if(f.boom&&nw)f.boom=null;if(nw&&SKIDS[nw.k].lock){var add=(nw.inv||[]).slice(0,SKIDS[nw.k].lock);while(add.length<SKIDS[nw.k].lock)add.push(null);f.inv.length=truckSlots(ti)-SKIDS[nw.k].lock;Array.prototype.push.apply(f.inv,add)}
 f.tanks=[];fixTanks(f);resizeInv();refreshTruck(ti)}
function buySkid(k){var s=SKIDS[k];if(!s||s.fac||lkd(s)||CO.money<s.price)return;if(typeof bigBuy==="function"&&!bigBuy(s.price,"the "+s.n))return;CO.money-=s.price;if(typeof ledAdd==="function")ledAdd("Equipment",-s.price);CO.skids.push({k:k,inv:[]});SFX.play("cash");toast("🛢️ "+s.n+" delivered to your shop. Mount it from Fleet.");save();menu(tab)}
function sellSkid(si){var o=CO.skids[si];if(!o)return;var s=SKIDS[o.k],v=Math.round((s.price||1500)*.5);if((o.inv||[]).some(Boolean)){toast("Empty its locker first: mount it, then move the items");return}if(!confirm("Sell the "+s.n+" for "+money(v)+"?"))return;CO.skids.splice(si,1);CO.money+=v;if(typeof ledAdd==="function")ledAdd("Skid sales",v);save();menu(tab)}
/* rebuild a fleet truck's model after a swap */
function refreshTruck(i){if(typeof FL==="undefined"||!FL[i]||typeof mkFleet!=="function")return;var g=FL[i];if(g.parent)g.parent.remove(g);mkFleet(i);if(typeof drv!=="undefined"&&drv===i&&FL[i]){/* keep driving the new model */}}
/* Fleet tab section */
function skidHtml(){var trucks=CO.fleet.map(function(f,i){return skidOK(f.t)?i:-1}).filter(function(i){return i>=0});
 var h=`<div class="box"><h3>🛢️ Spray skids</h3><div class="m">Trucks bigger than the 250 class carry a removable skid: 1 to 4 tanks and a closed locker. Buy skids at any truck dealer, then swap them here while parked at your shop (tanks empty). ${atStorage()?"✅ You're at your shop.":"🏠 Drive to your shop to swap."}</div>`;
 if(!trucks.length)h+=`<div class="m">None of your trucks can take a skid yet (needs a 350-class or bigger utility, stake-bed or cabover truck).</div>`;
 trucks.forEach(function(i){var f=CO.fleet[i],s=skidOf(f);h+=`<div class="row"><span><b>${TRUCKS[f.t].n} #${i+1}</b><br><span class="m">${s?(SKIDS[s].rig?"❄️ ":"")+SKIDS[s].n+(SKIDS[s].lock?" · 🔒 locker "+SKIDS[s].lock+" slots":""):"No skid"} · carries up to ${TRUCKS[f.t].kg} kg</span></span>${s?btn("Take off",1,`skidSwap(${i},-1)`,1):""}</div>`;
  var opts=CO.skids.map(function(o,si){return skidFits(o.k,f.t)?btn("Mount "+SKIDS[o.k].n,1,`skidSwap(${i},${si})`,1):""}).filter(Boolean);if(opts.length)h+=`<div class="btnrow" style="margin:0 0 8px 0">${opts.join(" ")}</div>`});
 h+=`<h3 style="margin-top:10px">At your shop (${CO.skids.length})</h3>`+(CO.skids.length?CO.skids.map(function(o,si){var s=SKIDS[o.k],n=(o.inv||[]).filter(Boolean).length;return row(`${s.rig?"❄️ ":""}${s.n}<br><span class="m">${s.rig?"De-icer rig · ":""}${s.tanks.length} tank${s.tanks.length>1?"s":""} · ${skidGal(o.k)} gal${s.lock?" · 🔒 "+s.lock+"-slot locker"+(n?" ("+n+" items inside)":""):""} · needs ${skidMinKg(o.k)} kg payload</span>`,btn("Sell",1,`sellSkid(${si})`,1))}).join(""):`<div class="m">No spare skids.</div>`);
 return h+`</div>`}
/* dealer aisle */
function skidShopHtml(){var h=`<div class="aisle"><div class="asign">🛢️ Spray skids (fit 350-class trucks and bigger)</div><div class="m" style="padding:0 6px 6px">Pick 1 to 4 tanks and fill each with its own mix. Every skid has a closed locker that keeps spare jugs and bait from bouncing out.</div>`;
 Object.keys(SKIDS).filter(function(k){return !SKIDS[k].fac&&!SKIDS[k].rig}).forEach(function(k){var s=SKIDS[k];h+=`<div class="row tdeal"><span><b>${s.n}</b><br><span class="chips"><i>🛢️ ${s.tanks.length} tank${s.tanks.length>1?"s":""} · ${skidGal(k)} gal</i><i>🔒 ${s.lock}-slot locker</i><i>🏋️ needs ${skidMinKg(k)} kg payload</i></span></span>${lkd(s)?`<span class="m" style="white-space:nowrap">🔒 Level ${s.lvl}</span>`:btn(money(s.price),CO.money>=s.price,`buySkid('${k}')`,1)}</div>`});
 return h+`</div>`}
/* tap a liquid product, then tap a tank: it pours in as much of that slot as fits */
function tankTap(ti,j){if(!BP){MIXSEL=MIXSEL===ti+"/"+j?null:ti+"/"+j;menu("Inventory");return}var sl=invArr(BP.a)[BP.i];if(!sl||sl.t||!PRs[sl.k]||PRs[sl.k].form!=="liquid"){toast("Only liquid concentrates go in a tank");BP=null;menu("Inventory");return}
 var f=CO.fleet[ti],t=f.tanks[j],cap=tankCaps(f)[j],room=Math.floor((cap-t.g)/MIXG),jugs=Math.min(room,Math.floor(sl.u/PRs[sl.k].size));BP=null;if(jugs<1){toast(room<1?"That tank is full":"You need a full jug for each "+MIXG+" gallons");menu("Inventory");return}mixTank(ti,j,sl.k,jugs)}
