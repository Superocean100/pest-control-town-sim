/* Boot + main loop */
/* a save moved from the old GitHub link arrives in the address (#move=PCS4:...) */
(function(){var h=location.hash;if(h.indexOf("#move=")!==0)return;var c=decodeURIComponent(h.slice(6));try{history.replaceState(null,"",location.pathname)}catch(e){}
 var had=false;try{had=!!localStorage.getItem(SAVEKEY)}catch(e){}if(!had||confirm("Replace the company on this phone with the one you moved?")){if(importCode(c))setTimeout(function(){toast("📦 Your company moved over!")},1500)}})();
var BOOT=loadSave();
function moveSave(){var c=BOOT?exportCode():"";location.href=HOME_URL[CHANNEL]+(c?"#move="+encodeURIComponent(c):"")}
function begin(){COLIVE=true;CLOUD.live=true;logEv("begin day "+CO.day+" seed "+CO.seed+" ms "+MS+" gen "+GEN);ensure(CO);needLots();/* a friend joining co-op for the first time has no spot yet: start outside the office */if(!CO.pp)CO.pp=lw(HQ,-14,PROP.hq.fl[1]/2+12);while(CO.bases.length<BASEL.length)CO.bases.push(0);resizeInv();dress();_heldK=null;document.getElementById("game").style.display="block";clearFleet();CO.fleet.forEach(function(f,i){mkFleet(i)});reelIn(1);swathReset();buildDrops();buildPiles();
 for(var i in CO.owned)if(CO.owned[i].c)recolor(BL[LOTS[i].bi],CO.owned[i].c);
 pl.position.set(CO.pp[0],0,CO.pp[1]);pl.visible=true;drv=-1;cy=CO.pp?Math.atan2(CO.pp[0]-HQ.x,CO.pp[1]-HQ.z):Math.PI;spawn();fleetMarks();updateBaseSigns();rebar();mode="play";ui.classList.remove("ttl"),ui.style.display="none"}
function title(){mode="title";var old=false;try{old=!!localStorage.getItem("pcs5")}catch(e){}
 var moved=/github\.io$/.test(location.hostname)?`<div class="box warn"><h3>🚚 The game has moved!</h3><p>Tap below to open the new home${BOOT?" and bring your company with you":""}. Then add the new page to your Home Screen (Share → Add to Home Screen) and delete this old icon.</p><button class="b p w" onclick="moveSave()">Move to the new home${BOOT?" with my save":""}</button></div>`:"";
 ttlMain(moved)}
function cont(){CO=BOOT;if(TOWN_SEED!==CO.seed||MS!==(CO.ms||1)||GEN!==(CO.gen||1))buildTown(CO.seed,{ms:CO.ms||1,gen:CO.gen||1});if(!CO.opt)CO.opt=1;SFX.unlock();begin();if(CO.tut>=0&&CO.tut<TUT.length)toast("Welcome back!")}
/* New world: pick the map size. Each step up adds another Supply Store and shopping district (with 3 more company properties). */
var SETMS=1;
function setup(){mode="title";SETWT=17;var n=SETMS;show(`<div class="box setup"><h2>🌎 New world</h2><label>Town &amp; city size: <b>${n}×</b></label>
 <input type="range" min="1" max="10" step="1" value="${n}" oninput="SETMS=+this.value;setup()">${n>5?`<div class="m" style="color:#e0a030">⚠️ Above 5× the biggest cities get very large, with many tall towers. They may lag on older phones or slower devices.</div>`:""}
 <div class="m">♾️ Every world is endless: drive any direction and new suburbs, city centres, farms, orchards, lakes, wooded mountains with log cabins, golf courses and shops keep appearing. You'll also come across other towns and cities, each with its own name, streets, shops and town square, and some with airports, rivers and docks nearby. Town &amp; city size sets how big they get: at high sizes, big cities have downtowns full of tall towers. The town you start in grows up to 3×.</div>
 <label>World seed <span class="m">(blank = random)</span></label><input id="seedin" class="seedin" value="${SETSEED.replace(/"/g,"")}" placeholder="e.g. 12345 or bugtown" oninput="SETSEED=this.value" maxlength="24">
 <div class="m">${n===1?"Classic town (about 9-16 blocks).":n===2?"Twice as wide: about 4× the area. ":"Three times as wide: about 9× the area. Best on newer phones. "}</div>
 <p>Every town gets:<br>🧪 ${n} Supply Store${n>1?"s":""} (products)<br>👕 ${n} Workwear store${n>1?"s":""} (clothes & belts)<br>🔧 ${n} Equipment store${n>1?"s":""}<br>🚚 ${n} Truck dealer${n>1?"s":""}<br>🏡 ${n} Real estate office${n>1?"s":""}<br>🏭 ${3*n} company properties to buy (3 sizes)</p>
 <p class="m">Towns are randomly generated: homes, apartments, farms, shops, hotels, schools, churches, city hall, hospitals, city parks and sports fields, all with their own pests, lawns and trees.</p>
 <button class="b p w" onclick="newG(SETMS)">Create world</button><button class="b w" onclick="window.title()">Back</button></div>`)}
/* world seeds: a number is used as it is, words are turned into a number (like Minecraft) */
var SETWT=17,SETSEED="";
function seedOf(s){s=(s||"").trim();if(!s)return newSeed();if(/^-?\d{1,9}$/.test(s))return parseInt(s,10)|0;var h=0;for(var i=0;i<s.length;i++)h=(Math.imul(31,h)+s.charCodeAt(i))|0;return h}
function newG(ms){ms=ms||1;var gn=SETWT||4;buildTown(seedOf(SETSEED),{ms:ms,gen:gn});fresh(TOWN_SEED);CO.ms=ms;CO.gen=gn;SFX.unlock();begin();save();toast("🏙️ Welcome to "+CO.town+"!")}
var last=0;
function loop(t){if(OPT.fcap>0&&last&&t-last<1000/OPT.fcap-1.5){requestAnimationFrame(loop);return}var dt=Math.min(.05,(t-last)/1000||0);last=t;frame++;fpcTick(dt);var fx=pl.position.x,fz=pl.position.z;
 try{
 npcTick(dt,fx,fz);buildingsTick(dt,fx,fz);
 if(mode==="play"){fpsTick(dt);CO.t+=dt*1.2;floorTick();landTick(dt);/* the 12-hour workday lasts about 10 real minutes */var wasPrep=CO.t<OPEN;moveTick(dt);worldSnap();chunkTick(dt);dealerLots(dt);if(frame%120===0)needLots();jobTick(dt);nozHud();xferTick(dt);techTick();heldMesh();if(!coopGuest()){emgTick(dt);achTick(dt);tutTick(dt);
  if(CO.emg){var e=custById(CO.emg);if(!e||CO.t>e.emg.until)emgFail()}
  if(wasPrep&&CO.t>=OPEN)toast("☀️ 8 AM: you're open for business!");ledger();if(CO.t>=WORKEND){CO.t=WORKEND;if(!CO.night){CO.night=1;nightStart()}}}
  if(frame%4===0)hudTick();if(frame%5===0)drawMini()}
 padTick(dt);toastTick(dt);skyTick(CO?CO.t:600);mpTick(dt);if(frame%30===0)cloudTick(.5);
 }catch(e){if(frame%60===0)logEv("LOOP "+e.message+" @"+String(e.stack||"").split("\n").slice(1,3).join(" <"))}
 if(mode==="title"){ttlRender(dt)}else{if(TTL){TTL=null}camUpd();if(!OPT.save30||frame%2===0)ren.render(sc,cam)}requestAnimationFrame(loop)}
mpWrapAll();buildTown(BOOT?BOOT.seed:newSeed(),BOOT?{ms:BOOT.ms||1,gen:BOOT.gen||1}:{ms:1,gen:2});fresh(TOWN_SEED);CO.t=600;pl.position.set(HQ.x,0,HQ.z+30*HQ.f);cy=HQ.f>0?0:Math.PI;if(!joinLink()&&!newsCheck())title();requestAnimationFrame(loop);
