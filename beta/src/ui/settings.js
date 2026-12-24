/* Settings: sound levels, movable on-screen controls, game controller (Xbox etc.) and keyboard
   remapping, camera and display options. Everything lives in OPT (src/engine/sfx.js), which is
   saved on this phone and kept when a new company is started. */

/* ---------- actions that can be remapped ---------- */
var ACTS=[
 {id:"up",n:"Walk / drive forward",k:"w"},{id:"down",n:"Walk / drive back",k:"s"},
 {id:"left",n:"Left",k:"a"},{id:"right",n:"Right",k:"d"},
 {id:"camL",n:"Turn camera left",k:"q",b:-1},{id:"camR",n:"Turn camera right",k:"r",b:-1},
 {id:"treat",n:"TREAT (hold)",k:" ",b:7},{id:"act",n:"ACT (talk, inspect, enter)",k:"f",b:0},
 {id:"menu",n:"Open menu",k:"m",b:9},{id:"inv",n:"Inventory",k:"e",b:3},
 {id:"map",n:"Map",k:"tab",b:8},{id:"back",n:"Back / close menu",k:"escape",b:1},
 {id:"prev",n:"Hotbar: previous slot",k:"z",b:4},{id:"next",n:"Hotbar: next slot",k:"c",b:5},{id:"drift",n:"Handbrake / drift (hold, driving)",k:"shift",b:6},{id:"pump",n:"De-icer pump (hauler → rig)",k:"t"}];
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
var ACT=ACTS.reduce(function(o,a){o[a.id]=a;return o},{});
var PADN=["A","B","X","Y","LB","RB","LT","RT","View","Menu","Left stick press","Right stick press","D-pad up","D-pad down","D-pad left","D-pad right","Xbox button"];
var SETPG="Sound",CAPT=null;/* CAPT = {kind:"key"|"pad", id} while waiting for a key/button */

function keyOf(id){return OPT.keyMap&&OPT.keyMap[id]!=null?OPT.keyMap[id]:ACT[id].k}
function padOf(id){return OPT.padMap&&OPT.padMap[id]!=null?OPT.padMap[id]:ACT[id].b==null?-1:ACT[id].b}
function keyName(k){return !k?"—":k===" "?"Space":k==="escape"?"Esc":k==="tab"?"Tab":k.indexOf("arrow")===0?"Arrow "+k.slice(5):k.length===1?k.toUpperCase():k[0].toUpperCase()+k.slice(1)}
function padName(b){return b<0?"—":PADN[b]||"Button "+b}
function actByKey(k){for(var i=0;i<ACTS.length;i++)if(keyOf(ACTS[i].id)===k)return ACTS[i].id;return null}

/* ---------- applying settings ---------- */
var LAYC=[{id:"tr",n:"TREAT"},{id:"act",n:"ACT"},{id:"mb",n:"Menu"},{id:"mm",n:"Minimap"},{id:"bar",n:"Hotbar"},{id:"hud",n:"Money / time"},{id:"stick",n:"Joystick (fixed mode)"}];
function applyLay(){var L=OPT.lay||{};LAYC.forEach(function(c){var el=document.getElementById(c.id);if(!el)return;var o=L[c.id]||{};
  el.style.translate=((o.x||0)*(OPT.lefty?-1:1))+"px "+(o.y||0)+"px";el.style.scale=o.s||1});
 var b=document.body.classList;b.toggle("lefty",!!OPT.lefty);b.toggle("fixstk",!!OPT.fixStk);
 b.toggle("padon",OPT.ctl==="pad"||OPT.ctl==="auto"&&PADUSE);
 var st=document.getElementById("stick");if(st&&!joy){if(OPT.fixStk){st.style.left=st.style.top="";st.style.display="block"}else if(mode!=="layout")st.style.display="none"}
 var r=document.documentElement.style;r.setProperty("--hudA",OPT.hudA/100);r.setProperty("--uis",OPT.uiS/100)}
function applyGfx(){var d=window.devicePixelRatio||1,pr={low:1,med:Math.min(d,1.5),high:Math.min(d,2.5)}[OPT.gq]||Math.min(d,1.75);
 ren.setPixelRatio(pr);rs();var k=OPT.draw/100;sc.fog.near=50*k;sc.fog.far=170*k;cam.far=Math.max(230,sc.fog.far+60);cam.updateProjectionMatrix();
 var f=document.getElementById("fpsc");if(f)f.style.display=OPT.fps?"block":"none"}
function applyAll(){applyLay();applyGfx();SFX.vol()}
function setO(k,v,again){OPT[k]=v;saveOpt();applyAll();if(again)menu("Settings")}

/* ---------- settings page ---------- */
function sl(k,label,min,max,step,unit){var v=OPT[k];
 return `<div class="row sld"><span>${label}</span><span class="sv"><button class="b sm" onclick="setO('${k}',Math.max(${min},OPT.${k}-${step}),1)">−</button><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" oninput="setO('${k}',+this.value);this.nextElementSibling.textContent=this.value+'${unit||"%"}'" onchange="SFX.test('chime')"><b>${v}${unit||"%"}</b><button class="b sm" onclick="setO('${k}',Math.min(${max},OPT.${k}+${step}),1)">+</button></span></div>`}
function tg(k,label,note){return row(label+(note?`<br><span class="m">${note}</span>`:""),btn(OPT[k]?"On":"Off",1,`setO('${k}',${OPT[k]?0:1},1)`,OPT[k]))}
function ch(k,label,opts){return `<div class="row"><span>${label}</span><span class="btnrow">`+opts.map(function(o){return btn(o[1],1,`setO('${k}',${JSON.stringify(o[0]).replace(/"/g,"'")},1)`,OPT[k]===o[0])}).join("")+`</span></div>`}
var SETP={
 Sound:function(){return `<div class="box"><h3>🔊 Sound</h3>`+tg("snd","Sound")+sl("vM","Master volume",0,100,5)+sl("vS","Effects (cash, alerts, level up)",0,100,5)
  +sl("vSp","Sprayer",0,100,5)+sl("vE","Truck engine",0,100,5)+sl("vU","Button clicks",0,100,5)
  +`<div class="btnrow">${btn("▶ Test effects",1,"SFX.test('cash')")}${btn("▶ Test click",1,"SFX.test('click')")}</div><div class="m">On iPhone, sound plays only when the ring/silent switch is not on silent.</div></div>`
  +`<div class="box"><h3>📳 Vibration</h3>`+tg("vib","Vibration","Android phones and controllers that rumble. On iPhone it's a light tap on iOS 18 or newer.")+`</div>`},
 Controls:function(){return ctlSw()+`<div class="box"><h3>🖐️ On-screen controls</h3>`
  +row("<b>Move and resize buttons</b><br><span class='m'>Drag TREAT, ACT, Menu, minimap, hotbar and the money box where you like.</span>",btn("✏️ Edit layout",1,"layEdit()",1))
  +tg("lefty","Left-handed layout","Buttons on the left, joystick on the right.")
  +`<div class="sm" style="margin:-4px 0 8px">Driving physics, trailers, hills and assists are on the 🚚 Driving page.</div>`+tg("thrLever","Throttle lever while driving","On: a lever on the right sets your speed and stays where you leave it. The left stick turns into a steering wheel: slide sideways to steer. Slide the lever to the stop notch to brake. Off: the stick does both.")
  +tg("fixStk","Fixed joystick","Off: the joystick appears where your thumb lands. On: it stays in one place.")
  +sl("hudA","Button see-through",30,100,5)+sl("uiS","Text and menu size",80,140,5)
  +row("Reset button layout",btn("Reset",1,"OPT.lay={};setO('lefty',0,1)"))+`</div>`
  +`<div class="box"><h3>🎥 Camera</h3>`+sl("sens","Camera turn speed",30,250,10)+tg("inv","Invert camera turning")+sl("camD","Camera distance",70,150,5)+`</div>`
  +`<div class="box"><h3>💡 Help while playing</h3>`+tg("hints","Product hints (✓ on the hotbar)")+row("🎓 Tutorial",btn("Restart",1,"CO.tut=0;CO._tutT=0;resume()"))+`</div>`},
 Controller:function(){var c=padNow(0);
  return ctlSw()+`<div class="box"><h3>🎮 Game controller</h3><div class="m">${c?"✅ Connected: "+esc(c.id.slice(0,60)):"No controller found. Pair an Xbox, PlayStation or other Bluetooth controller in your phone's Bluetooth settings, then press any button on it."}</div>`
  +sl("padDz","Stick dead zone",5,40,1)
  +`<div class="m">Left stick moves, right stick turns the camera, D-pad left/right also picks hotbar slots. In menus: D-pad up/down picks a button, A presses it, LB/RB switch tabs, B goes back.</div></div>`
  +`<div class="box"><h3>Button mapping</h3>`+ACTS.filter(function(a){return a.b!=null&&a.b>=0}).map(function(a){var w=CAPT&&CAPT.kind==="pad"&&CAPT.id===a.id;
   return row(a.n,btn(w?"Press a button…":padName(padOf(a.id)),1,`CAPT={kind:'pad',id:'${a.id}'};menu('Settings')`,w))}).join("")
  +row("Reset controller buttons",btn("Reset",1,"OPT.padMap=null;CAPT=null;setO('padDz',OPT.padDz,1)"))+`</div>`},
 Keyboard:function(){return `<div class="box"><h3>⌨️ Keyboard</h3><div class="m">For a Bluetooth keyboard or playing on a computer. Number keys 1–9 always pick hotbar slots.</div>`
  +ACTS.map(function(a){var w=CAPT&&CAPT.kind==="key"&&CAPT.id===a.id;return row(a.n,btn(w?"Press a key…":keyName(keyOf(a.id)),1,`CAPT={kind:'key',id:'${a.id}'};menu('Settings')`,w))}).join("")
  +row("Reset keys",btn("Reset",1,"OPT.keyMap=null;CAPT=null;setO('fps',OPT.fps,1)"))+`</div>`},
 Display:function(){return `<div class="box"><h3>🖥️ Display</h3>`
  +ch("gq","Graphics quality",[["low","Low"],["med","Medium"],["auto","Auto"],["high","High"]])
  +`<div class="m">Lower quality runs smoother and uses less battery.</div>`
  +ch("fcap","Frame rate",[[0,"Match screen"],[30,"30"],[60,"60"],[120,"120"]])
  +`<div class="m">Match screen has no cap: the game runs as fast as your display refreshes (120, 144, 240 Hz monitors). Pick a number to save battery or keep a laptop cooler.</div>`
  +ch("draw","View distance",[[60,"Near"],[80,"Medium"],[100,"Normal"],[130,"Far"]])
  +tg("save30","Battery saver","Draws 30 frames a second instead of 60.")
  +ch("trf","Traffic",[[0,"Off"],[1,"Light"],[2,"Normal"],[3,"Heavy"]])
  +tg("autoGear","Auto-swap seasonal gear","On: when winter starts your shop crew puts de-icer rigs and spare plows on the trucks, and in spring the spray skids go back on. Off: you swap gear from Fleet yourself.")+tg("inCam","Close camera indoors","On: inside a building the camera comes in close behind you and the roof stays on. Off: the roof lifts off and the camera stays high.")
  +tg("fp","First-person view","On: see through your own eyes, and from the driver's seat when you drive. Drag the screen to look around.")
  +tg("mmFollow","Minimap follows me","On: the minimap stays centred on you as you move. Off: it shows the whole town and stays still.")+(OPT.mmFollow?ch("mmSpan","Minimap zoom",[[100,"Close"],[160,"Medium"],[260,"Far"]]):"")
  +ch("rotDir","Phone held upright: turn the game",[[0,"↻ Right"],[1,"↺ Left"]])
  +`<div class="m">📱 On phones the game always stays sideways. On iPhone, also turn on <b>Portrait Orientation Lock</b> in Control Center to stop the turning animation, then pick the way that matches how you hold your phone.</div>`
  +tg("fps","Show frame rate")+tg("clock24","24-hour clock")+`</div>`},
 Driving:function(){return `<div class="box"><h3>🚚 Driving</h3>`
  +ch("drive","Driving",[["real","Semi-realistic"],["easy","Easy grip"]])
  +ch("assist","Driving assists",[["auto","Auto"],["on","On"],["off","Off"]])+`<div class="m">Anti-lock brakes and traction control keep some grip for steering when you brake or floor it. Auto: on with Easy grip, off with Semi-realistic.</div>`
  +tg("sway","Trailer sway","On: trailers swing on the hitch, cut corners and can jackknife (backing up takes skill). Off: trailers stay straight behind the truck.")
  +tg("hills","Hills affect speed","On: slower uphill, faster downhill, longer stops going down.")
  +tg("slosh","Tank slosh","On: a part-full tank sloshes after sharp turns and nudges the truck.")
  +tg("lean","Truck lean","On: trucks lean in turns, dip when braking and squat when you speed up. Looks only.")
  +tg("parkSolid","Solid parked trucks","On: you can bump into your own parked trucks. Off: you drive through them.")
  +ch("engS","Engine sound",[["gears","Gears"],["smooth","Smooth"]])
  +tg("shake","Camera shake","On: the camera jolts when you crash.")+`</div>`},
 Access:function(){return `<div class="box"><h3>♿ Accessibility</h3>`
  +sl("txtS","Text size",80,160,10)
  +tg("cb","Colour-blind mode","On: map and marker colours that are easy to tell apart with red-green or blue-yellow colour blindness, and a ! on customers who need a visit.")
  +tg("rm","Reduce motion","On: no camera shake, no sliding or flashing animations.")
  +ch("lang","Language",[["en","English"],["es","Español"]])+`<div class="m">Español translates menus, buttons and settings. Product and place names stay in English.</div>`
  +ch("cfm","Ask before big purchases",[[0,"Off"],[1000,"Over $1,000"],[5000,"Over $5,000"],[20000,"Over $20,000"]])+`</div>`},
 Account:function(){return TABS._Settings()}};
function ctlSw(){var o=[["touch","📱 Touch screen"],["auto","Auto"],["pad","🎮 Controller"]],i=o.findIndex(function(x){return x[0]===OPT.ctl});
 return `<div class="box"><h3>Control type</h3><div class="seg" style="--i:${i<0?1:i}"><i></i>`+o.map(function(x){return `<button onclick="setO('ctl','${x[0]}',1)" class="${OPT.ctl===x[0]?"on":""}">${x[1]}</button>`}).join("")
  +`</div><div class="m">${OPT.ctl==="touch"?"On-screen buttons only. A connected controller is ignored.":OPT.ctl==="pad"?"Bluetooth controller only. The on-screen buttons are hidden.":"Uses whichever you touch last: the controller hides the on-screen buttons, and they come back when you touch the screen."}</div></div>`}
/* ---------- leaving the game ---------- */
function exitTo(){CO=null;mode="title";SAVEKEY=soloKey();location.reload()}
function exitNoSave(){if(!confirm("Exit without saving? Anything since the last autosave is lost."))return;if(typeof MP!=="undefined"&&MP.on){mpLeave(1);return}exitTo()}
function exitWorld(){if(!(typeof MP!=="undefined"&&MP.on))return;if(!confirm("Leave this multiplayer world? You can rejoin it from 🌐 Multiplayer → Your worlds."))return;mpLeave()}
SETP.Exit=function(){var mp=typeof MP!=="undefined"&&MP.on,guest=mp&&typeof coopGuest==="function"&&coopGuest();
 var R=function(t,d,b){return `<div class="row"><span><b>${t}</b><br><span class="m">${d}</span></span><span>${b}</span></div>`};
 return `<div class="box"><h3>🚪 Exit</h3><div class="m">Your game also saves by itself every minute and at the end of each day.</div>
 ${R("💾 Save and exit","Saves "+(mp?(guest?"your pockets and clothes with the host":"this world"):"your company"+(typeof CLOUD!=="undefined"&&CLOUD.live&&mpAcct()?", syncs it with your cloud save":""))+", then goes to the title screen.",btn("Save and exit",1,"exitSave()",1))}
 ${R("🚪 Exit game","Goes to the title screen without saving first.",btn("Exit game",1,"exitNoSave()"))}
 ${R("🌐 Exit world",mp?"Leave this multiplayer world. You can rejoin it later from 🌐 Multiplayer.":"Only in multiplayer worlds.",btn("Exit world",mp,"exitWorld()"))}</div>`};
function settingsTab(){if(!SETP[SETPG]||SETPG==="Exit"&&!COLIVE)SETPG="Sound";
 return `<div class="tabs sub">`+[["Sound","🔊 Sound"],["Controls","🖐️ Controls"],["Controller","🎮 Controller"],["Keyboard","⌨️ Keyboard"],["Display","🖥️ Display"],["Driving","🚚 Driving"],["Access","♿ Accessibility"],["Account","👤 Account, saves & bugs"],["Exit","🚪 Exit"]].filter(function(p){return COLIVE||p[0]!=="Exit"})
  .map(function(p){return `<button class="b${SETPG===p[0]?" p":""}" onclick="SETPG='${p[0]}';CAPT=null;ui.scrollTop=0;menu('Settings')">${p[1]}</button>`}).join("")+`</div>`
  +SETP[SETPG]()+`<div class="box">${row("Put every setting back to default",btn("Reset all settings",1,"if(confirm('Reset all settings?')){resetOpt()}"))}</div><div class="ver">Pest Control Town Sim · <b>${BUILD}</b> · ${CHANNEL==="beta"?"Beta (test build)":"Live beta"}</div>`}
function resetOpt(){var keep={};OPT=JSON.parse(OPT_DEF);saveOpt();applyAll();CAPT=null;menu("Settings")}
var OPT_DEF=JSON.stringify({rotDir:0,inCam:1,snd:1,vib:1,hints:1,vM:80,vS:100,vSp:100,vE:100,vU:100,sens:100,inv:0,camD:100,fp:0,fixStk:0,thrLever:1,drive:"real",lefty:0,hudA:100,uiS:100,lay:{},gq:"auto",draw:100,fps:0,fcap:0,save30:0,clock24:0,mmFollow:1,mmSpan:160,ctl:"auto",padDz:18,padMap:null,keyMap:null,calm:0,lean:1,sway:1,hills:1,slosh:1,assist:"auto",engS:"gears",shake:1,parkSolid:1,txtS:100,cb:0,rm:0,lang:"en",cfm:5000});
TABS._Settings=TABS.Settings;TABS.Settings=settingsTab;

/* ---------- layout editor ---------- */
var LAYSEL=null,LAYD=null;
function layEdit(){mode="layout";ui.classList.remove("ttl"),ui.style.display="none";document.body.classList.add("lay");LAYSEL=null;
 var p=document.getElementById("layp");if(!p){p=document.createElement("div");p.id="layp";(document.getElementById("root")||document.body).appendChild(p)}layPanel();}
function layPanel(){var p=document.getElementById("layp"),c=LAYSEL&&LAYC.filter(function(x){return x.id===LAYSEL})[0],o=c&&((OPT.lay||{})[c.id]||{});
 p.innerHTML=`<b>✏️ Edit layout</b> <span class="m">Drag a control to move it.</span>`+(c?`<div class="lrow">${c.n}: <button class="b sm" onclick="layS(-.1)">− smaller</button><b>${Math.round((o.s||1)*100)}%</b><button class="b sm" onclick="layS(.1)">+ bigger</button><button class="b sm" onclick="layR()">Reset</button></div>`:`<div class="lrow m">Tap a control to resize it.</div>`)
  +`<div class="lrow"><button class="b" onclick="OPT.lay={};saveOpt();applyLay();layPanel()">Reset all</button><button class="b p" onclick="layDone()">✔ Done</button></div>`;
 document.querySelectorAll(".laysel").forEach(function(e){e.classList.remove("laysel")});if(c)document.getElementById(c.id).classList.add("laysel")}
function layGet(id){OPT.lay=OPT.lay||{};return OPT.lay[id]=OPT.lay[id]||{x:0,y:0,s:1}}
function layS(d){var o=layGet(LAYSEL);o.s=Math.max(.6,Math.min(1.8,Math.round(((o.s||1)+d)*10)/10));saveOpt();applyLay();layPanel()}
function layR(){delete OPT.lay[LAYSEL];saveOpt();applyLay();layPanel()}
function layDone(){document.body.classList.remove("lay");var p=document.getElementById("layp");if(p)p.remove();LAYSEL=null;
 document.querySelectorAll(".laysel").forEach(function(e){e.classList.remove("laysel")});if(!OPT.fixStk)document.getElementById("stick").style.display="none";saveOpt();menu("Settings")}
document.addEventListener("pointerdown",function(e){if(mode!=="layout")return;if(e.target.closest&&e.target.closest("#layp"))return;
 var hit=null;LAYC.forEach(function(c){var el=document.getElementById(c.id);if(el&&(el===e.target||el.contains(e.target)))hit=c.id});
 if(!hit){var best=1e12;LAYC.forEach(function(c){var el=document.getElementById(c.id);if(!el)return;var r=el.getBoundingClientRect(),ar=r.width*r.height;
  if(ar>0&&ar<best&&e.clientX>=r.left-8&&e.clientX<=r.right+8&&e.clientY>=r.top-8&&e.clientY<=r.bottom+8){best=ar;hit=c.id}})}
 e.preventDefault();e.stopImmediatePropagation();if(!hit)return;LAYSEL=hit;var q=LP(e),o=layGet(hit);LAYD={id:e.pointerId,x:q.x,y:q.y,ox:o.x,oy:o.y};layPanel()},{capture:true,passive:false});
document.addEventListener("pointermove",function(e){if(mode!=="layout"||!LAYD||LAYD.id!==e.pointerId)return;e.preventDefault();e.stopImmediatePropagation();
 var q=LP(e),o=layGet(LAYSEL),m=OPT.lefty?-1:1;o.x=Math.round(LAYD.ox+(q.x-LAYD.x)*m);o.y=Math.round(LAYD.oy+(q.y-LAYD.y));applyLay()},{capture:true,passive:false});
document.addEventListener("pointerup",function(e){if(mode!=="layout"||!LAYD)return;LAYD=null;saveOpt();e.stopImmediatePropagation()},{capture:true});

/* ---------- keyboard ---------- */
function keyDown(e){var k=e.key.toLowerCase();var tg=e.target&&e.target.tagName;if((tg==="INPUT"||tg==="TEXTAREA")&&!CAPT)return;
 if(CAPT&&CAPT.kind==="key"){e.preventDefault();if(k!=="escape"||CAPT.id==="back"){OPT.keyMap=OPT.keyMap||{};
   for(var a in OPT.keyMap)if(OPT.keyMap[a]===k)delete OPT.keyMap[a];/* a key does one thing */
   ACTS.forEach(function(x){if(x.id!==CAPT.id&&keyOf(x.id)===k)OPT.keyMap[x.id]="";});OPT.keyMap[CAPT.id]=k;saveOpt()}CAPT=null;menu("Settings");return}
 if(k===" "||k==="tab"||k.indexOf("arrow")===0)if(mode==="play"||k==="tab")e.preventDefault();
 if(e.repeat&&mode!=="play")return;
 if(k>="1"&&k<="9"&&mode==="play"){selSlot(+k-1);return}
 var a=actByKey(k);if(!a)return;if(a==="drift"){if(!e.repeat)hbKeyDown();return}if(ACT[a].k.length===1&&"wsadqr ".indexOf(ACT[a].k)>=0){keys[ACT[a].k]=true;return}if(!e.repeat)doAct(a)}
function keyUp(e){var tg=e.target&&e.target.tagName;if(tg==="INPUT"||tg==="TEXTAREA")return;var a=actByKey(e.key.toLowerCase());if(a==="drift")hbKeyUp();if(a&&"wsadqr ".indexOf(ACT[a].k)>=0)keys[ACT[a].k]=false}
function doAct(a){
 if(mode==="layout"){if(a==="back")layDone();return}
 if(a==="back"){if(CAPT){CAPT=null;menu("Settings")}else if(mode==="menu"||mode==="title")uiBack();return}
 if(mode==="menu"){if(a==="menu"||a==="inv"&&tab==="Inventory"||a==="map"&&tab==="Map")resume();else if(a==="inv")menu("Inventory");else if(a==="map")menu("Map");else if(a==="prev"||a==="next")menuTab(a==="next"?1:-1);return}
 if(mode!=="play")return;
 if(a==="pump"){pumpBtn();return}if(a==="act")act();else if(a==="menu"){SFX.play("click");menu()}else if(a==="inv")menu("Inventory");else if(a==="map")menu("Map");
 else if(a==="prev"||a==="next"){var n=hotSize();selSlot(((CO.hand||0)+(a==="next"?1:-1)+n)%n)}}
function menuTab(d){var bs=[].slice.call(ui.querySelectorAll(".tabs:not(.sub) .b")).filter(function(b){return !b.classList.contains("x")}),i=bs.findIndex(function(b){return b.classList.contains("p")});
 var b=bs[(i+d+bs.length)%bs.length];if(b)b.click()}

/* ---------- game controller (Gamepad API: Xbox, PlayStation, MFi) ---------- */
var PADHV=0,PADV=null,PADT=false,PADP=[],PADUSE=false;
function pads(){try{return [].slice.call(navigator.getGamepads?navigator.getGamepads():[]).filter(function(p){return p&&p.connected})}catch(e){return []}}
/* Steering wheels: axis 0 is the wheel and the other axes are pedals, which rest at full (1), not at 0. They must never be read as sticks. */
function isWheel(p){return /wheel|racing|driving force|\bG(25|27|29|920|923)\b|Vendor: 046d Product: c2(4f|6[0-9a-f]|9[0-9a-f])|046d-c2(4f|6[0-9a-f]|9[0-9a-f])/i.test(p.id||"")}
/* PADST: what we know about each connected device. ok[i] = axis i has been seen near the middle, so it is a stick and not a pedal or trigger; off[i] = it stayed pinned, so ignore it */
var PADST={},PADI=null;
function padSt(p){var k=p.index+"|"+p.id;return PADST[k]||(PADST[k]={ok:[],off:[],pin:[],was:[],ax0:p.axes[0]||0,wheel:isWheel(p)})}
/* the device in use: the last one with a button pressed or a stick moved, so a wheel left plugged in doesn't block a controller */
function padNow(dt){var L=pads();L.forEach(function(p){var S=padSt(p),used=false;
  p.buttons.forEach(function(b,i){var n=!!b&&(b.pressed||b.value>.5);if(n&&!S.was[i])used=true;S.was[i]=n});
  p.axes.forEach(function(v,i){if(Math.abs(v)<.5)S.ok[i]=true;
   if(p.mapping!=="standard"&&i>1){S.pin[i]=Math.abs(v)>.9?(S.pin[i]||0)+(dt||0):0;if(S.pin[i]>3)S.off[i]=true}});
  if(S.wheel){if(Math.abs((p.axes[0]||0)-S.ax0)>.08){used=true;S.ax0=p.axes[0]||0}}
  else if([0,1,2].some(function(i){return S.ok[i]&&!S.off[i]&&Math.abs(p.axes[i]||0)>.5}))used=true;
  if(used&&PADI!==p.index){PADI=p.index;PADP=p.buttons.map(function(){return false})}});
 return L.filter(function(p){return p.index===PADI})[0]||L.filter(function(p){return !padSt(p).wheel})[0]||L[0]}
function padTick(dt){var p=padNow(dt);PADV=null;PADT=false;PADHV=0;if(!p||OPT.ctl==="touch")return;
 var S=padSt(p),dz=OPT.padDz/100,ax=function(i){if(!S.ok[i]||S.off[i]||S.wheel&&(i>0||drv<0))return 0;var v=p.axes[i]||0;return Math.abs(v)<dz?0:(v-Math.sign(v)*dz)/(1-dz)},pr=function(i){var b=p.buttons[i];return !!b&&(b.pressed||b.value>.5)};
 var now=p.buttons.map(function(b,i){return pr(i)}),was=PADP;PADP=now;var down=function(i){return now[i]&&!was[i]};
 if(now.some(Boolean)||Math.abs(ax(0))>.4||Math.abs(ax(1))>.4)padSeen();
 if(CAPT&&CAPT.kind==="pad"){for(var i=0;i<now.length;i++)if(down(i)){OPT.padMap=OPT.padMap||{};var id=CAPT.id;
   ACTS.forEach(function(x){if(x.id!==id&&padOf(x.id)===i)OPT.padMap[x.id]=-1});OPT.padMap[id]=i;saveOpt();CAPT=null;menu("Settings");break}return}
 var lx=ax(0),ly=ax(1),rx=ax(2);
 if(mode==="play"){if(lx||ly)PADV={x:lx,y:ly};if(rx)camTurn(rx*2.6*dt);PADT=padOf("treat")>=0&&now[padOf("treat")];PADHV=padOf("drift")>=0&&p.buttons[padOf("drift")]?p.buttons[padOf("drift")].value||(now[padOf("drift")]?1:0):0;
  if(down(14))doAct("prev");if(down(15))doAct("next")}
 else if(mode==="menu"){if(down(12)||down(13))menuFocus(down(13)?1:-1);if(Math.abs(ly)>.2||Math.abs(ax(3))>.2)ui.scrollTop+=(ly+ax(3))*700*dt;
  if(down(0)&&document.activeElement&&ui.contains(document.activeElement)){document.activeElement.click();return}}
 ACTS.forEach(function(a){var b=padOf(a.id);if(b>=0&&a.id!=="treat"&&down(b))doAct(a.id)})}
function menuFocus(d){var bs=[].slice.call(ui.querySelectorAll("button:not([disabled]),input,textarea,.row.cli")),i=bs.indexOf(document.activeElement),b=bs[i<0?0:Math.max(0,Math.min(bs.length-1,i+d))];
 if(b){b.focus({preventScroll:true});b.scrollIntoView({block:"nearest"})}}
function padSeen(){if(!PADUSE){PADUSE=true;applyLay()}}
addEventListener("gamepadconnected",function(e){logEv("pad "+e.gamepad.id);if(OPT.ctl!=="touch")toast("🎮 Controller connected");if(mode==="menu"&&tab==="Settings")menu("Settings")});
addEventListener("gamepaddisconnected",function(e){if(e.gamepad){delete PADST[e.gamepad.index+"|"+e.gamepad.id];if(PADI===e.gamepad.index)PADI=null}toast("🎮 Controller disconnected");PADUSE=false;applyLay()});
document.addEventListener("pointerdown",function(e){if(PADUSE&&e.pointerType!=="mouse"){PADUSE=false;applyLay()}},{capture:true,passive:true});
function camTurn(a){cy-=a*OPT.sens/100*(OPT.inv?-1:1)}
function padRumble(ms,s){var p=padNow(0);try{if(p&&p.vibrationActuator&&OPT.vib)p.vibrationActuator.playEffect("dual-rumble",{duration:ms,strongMagnitude:s,weakMagnitude:s})}catch(e){}}

/* ---------- frame rate counter ---------- */
var FPC={n:0,t:0};
function fpcTick(dt){if(!OPT.fps)return;FPC.n++;FPC.t+=dt;if(FPC.t>=.5){var f=document.getElementById("fpsc");if(f)f.textContent=Math.round(FPC.n/FPC.t)+" fps";FPC={n:0,t:0}}}
(function(){var f=document.createElement("div");f.id="fpsc";(document.getElementById("root")||document.body).appendChild(f)})();
applyAll();

/* the turn direction applies right away */
var AA9=applyAll;applyAll=function(){AA9.apply(this,arguments);if(typeof rs==="function")rs()};
