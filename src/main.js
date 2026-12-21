/* Boot + main loop */
var BOOT=loadSave();
function begin(){logEv("begin day "+CO.day+" seed "+CO.seed);document.getElementById("game").style.display="block";clearFleet();CO.fleet.forEach(function(f,i){mkFleet(i)});
 for(var i in CO.owned)if(CO.owned[i].c)recolor(BL[LOTS[i].bi],CO.owned[i].c);
 pl.position.set(CO.pp[0],0,CO.pp[1]);pl.visible=true;drv=-1;cy=CO.pp?Math.atan2(CO.pp[0]-HQ.x,CO.pp[1]-HQ.z):Math.PI;rebar();spawn();mode="play";ui.style.display="none"}
function title(){mode="title";var old=false;try{old=!!localStorage.getItem("pcs5")}catch(e){}
 show(`<div class="box"><h2>🪲 Pest Control Town Sim</h2><p>Run your own pest control and lawn care company in a town that's different every time. Inspect and treat pests, kill weeds, lay down pre-emergents, manage your products, trucks and crew, and beat the rival company.</p>
 <p class="m">Left side: move / drive · right side: look around · ACT interacts · hold TREAT to apply · 📱 Menu has jobs, gear, the field guide and settings.<br>Keys: WASD, Q/E, F act, Space treat, M menu, 1-6 products.</p>
 <p class="m">Product use is simplified for gameplay. In real life always follow the label.</p>`
 +(BOOT?`<button class="b p w" onclick="cont()">Continue: Day ${BOOT.day} · ${BOOT.town||""}</button>`:"")+`<button class="b${BOOT?"":" p"} w" onclick="${BOOT?"if(confirm('Start over in a new town? Your current company will be replaced.'))":""}newG()">🆕 New company</button>`
 +`<button class="b w" onclick="document.getElementById('impb').style.display='block'">📥 Restore a backup</button><div id="impb" style="display:none"><textarea id="imp" class="ta" placeholder="Paste a PCS3: code here"></textarea>${btn("Load save",1,"doImport()",1)}</div>`
 +(old&&!BOOT?`<p class="m">This is a big new version with randomly generated towns, so saves from the first version can't be loaded.</p>`:"")+`</div>`)}
function cont(){CO=BOOT;if(TOWN_SEED!==CO.seed)buildTown(CO.seed);if(!CO.opt)CO.opt=1;SFX.unlock();begin();if(CO.tut>=0&&CO.tut<TUT.length)toast("Welcome back!")}
function newG(){buildTown(newSeed());fresh(TOWN_SEED);SFX.unlock();begin();save();toast("🏙️ Welcome to "+CO.town+"!")}
var last=0;
function loop(t){var dt=Math.min(.05,(t-last)/1000||0);last=t;frame++;var fx=pl.position.x,fz=pl.position.z;
 try{
 npcTick(dt,fx,fz);buildingsTick(dt,fx,fz);
 if(mode==="play"){fpsTick(dt);CO.t+=dt*1.6;moveTick(dt);jobTick(dt);emgTick();achTick(dt);tutTick(dt);
  if(CO.emg){var e=custById(CO.emg);if(!e||CO.t>e.emg.until)emgFail()}
  if(CO.t>=DAY1)endDay();
  if(frame%4===0)hudTick();if(frame%10===0)drawMap(document.getElementById("mm"),220)}
 toastTick(dt);skyTick(CO?CO.t:600);
 }catch(e){if(frame%60===0)logEv("LOOP "+e.message)}
 camUpd();ren.render(sc,cam);requestAnimationFrame(loop)}
buildTown(BOOT?BOOT.seed:newSeed());fresh(TOWN_SEED);CO.t=600;pl.position.set(HQ.x,0,HQ.z+30*HQ.f);cy=HQ.f>0?0:Math.PI;title();requestAnimationFrame(loop);
