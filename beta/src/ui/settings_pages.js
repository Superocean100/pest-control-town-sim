/* The settings pages (split from settings.js, loads after it) */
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
