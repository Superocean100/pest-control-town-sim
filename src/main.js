/* Boot + main loop */
function begin(){logEv("begin day "+CO.day);document.getElementById("game").style.display="block";clearFleet();CO.fleet.forEach(function(f,i){mkFleet(i)});
 for(var i in CO.owned)if(CO.owned[i].c)recolor(BL[LOTS[i].bi],CO.owned[i].c);
 pl.position.set(CO.pp[0],0,CO.pp[1]);pl.visible=true;drv=-1;cy=Math.PI;rebar();spawn();mode="play";ui.style.display="none"}
function title(){var has=false;try{has=!!localStorage.getItem("pcs5")}catch(e){}
 show(`<div class="box"><h2>🪲 Pest Control Town Sim</h2><p>Run your own pest company. Walk, hop in a truck, drive to customers, inspect hotspots and treat them with the right product. Grow your fleet, hire techs and buy property.</p>
 <p class="m">Left thumb moves/drives · drag right side to turn the camera · ACT interacts · hold TREAT to spray · 📱 Menu has your map, jobs and fleet. Keys: WASD, Q/E, F act, Space treat, M menu, 1-8 products.</p>
 <p class="m">Product use is simplified for gameplay. In real life always follow the label.</p>`+(has?`<button class="b p w" onclick="cont()">Continue</button>`:"")+`<button class="b w" onclick="newG()">New company</button></div>`)}
function cont(){try{CO=JSON.parse(localStorage.getItem("pcs5"));if(!CO||CO.v!==2)throw 0}catch(e){fresh()}begin()}
function newG(){fresh();begin()}
var last=0;
function loop(t){var dt=Math.min(.05,(t-last)/1000||0);last=t;frame++;var fx=pl.position.x,fz=pl.position.z;
 npcTick(dt,fx,fz);buildingsTick(dt,fx,fz);
 if(mode==="play"){fpsTick(dt);CO.t+=dt*1.6;moveTick(dt);jobTick(dt);if(CO.t>=1080)endDay();
  if(frame%4===0)hudTick();if(frame%10===0)drawMap(document.getElementById("mm"),220)}
 if(tmr>0){tmr-=dt;if(tmr<=0)document.getElementById("toast").style.display="none"}
 camUpd();ren.render(sc,cam);requestAnimationFrame(loop)}
buildTown();makeNpcs();fresh();pl.position.set(CO.pp[0],0,CO.pp[1]);title();requestAnimationFrame(loop);
