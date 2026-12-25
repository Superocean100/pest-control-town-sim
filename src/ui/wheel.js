/* Steering wheel and pedals (Logitech G29, G920, G923 and others). The wheel drives; a normal controller plugged in at the same
   time keeps walking, the camera and the menus. Wheels number their axes and buttons differently, so nothing is assumed: a short setup
   (Settings, Controller) asks you to turn, press each pedal and press the buttons you want, and remembers them on this device.
   Saved as OPT.whl = {on, steer:{d,i,l}, gas:{d,k,i,r,f}, brk:{...}, b:{act:{d,i},...}} where d is the device name. */
var WHRE=/wheel|driving force|racing|momo|\bG2[579]\b|\bG9(20|23)\b|046d[^0-9a-z]*(product:?\s*)?c(24f|26[0-9a-f]|29[4589ab])/i;
var WHI={on:false,st:0,thr:0,gas:0,brk:0,hb:0},WHS=null,WHM={},WHB={},WHREV=false,WHBD=false,WHLAST="",NOSP=0;
var WHACT=[["act","ACT (get in or out, talk, inspect)"],["hb","Handbrake (hold)"],["nos","Nitrous (hold)"],["menu","Open or close the menu"],["map","Map"],["camL","Look left (hold)"],["camR","Look right (hold)"],["pump","De-icer pump"],["treat","TREAT (hold)"],["inv","Inventory"],["prev","Hotbar: previous slot"],["next","Hotbar: next slot"],["jump","Jump"],["sprint","Sprint (switch on/off)"],["fp","First person on/off"],["up","Menus: up"],["down","Menus: down"],["ok","Menus: pick"],["back","Menus: back"]];
var WHSTEP=[["steer","Turn the wheel to the LEFT, about a quarter turn"],["gas","Press the GAS pedal all the way down, then let go"],["brk","Press the BRAKE pedal all the way down, then let go"],["b:act","Press the wheel button you want for ACT (get in and out)"],["b:hb","Press the wheel button you want for the HANDBRAKE"],["b:nos","Press the wheel button you want for NITROUS"],["b:menu","Press the wheel button you want for the MENU"]];
/* every other action can go on a wheel button too */
ACTS.forEach(function(a){if(!/^(up|down|left|right|gas|brake|drift|view)$/.test(a.id)&&!WHACT.some(function(q){return q[0]===a.id}))WHACT.push([a.id,a.n])});
ACTS.push({id:"nos",n:"Nitrous (hold, driving)",k:"n",b:11});ACT.nos=ACTS[ACTS.length-1];
(function(){var D0=doAct;doAct=function(a){if(a==="nos")return;return D0(a)}})();
function whDevs(){var w=OPT.whl,o={};if(w)[w.steer,w.gas,w.brk].forEach(function(q){if(q)o[q.d]=1});return o}
function isWheel(p){return WHRE.test(p.id)||!!whDevs()[p.id]}
function whReady(){var w=OPT.whl;return !!(w&&w.steer&&w.gas&&w.brk)}
/* true while this file reads the wheel: it is set up, switched on, plugged in, and the control setup in use listens to wheels */
function whTakes(){var s=OPT.setup||"";return whReady()&&!!OPT.whl.on&&(!s||s==="wheel")&&!!whGet(OPT.whl.steer,pads())}
function whPads(){return pads().filter(isWheel)}
/* a normal controller is any other gamepad */
function ctlPads(){return pads().filter(function(p){return !isWheel(p)})}
function whGet(q,all){for(var i=0;i<all.length;i++)if(all[i].id===q.d)return all[i];return null}
/* browsers report 0 for a pedal nobody has touched yet, which would read as half pressed: wait for its first real value */
function whPedal(q,all){var p=whGet(q,all);if(!p)return 0;if(q.k==="b"){var b=p.buttons[q.i];return b?Math.max(0,Math.min(1,(b.value-q.r)/((q.f-q.r)||1))):0}
 var v=p.axes[q.i],k=q.d+q.i;if(v==null)return 0;if(v!==0)WHM[k]=1;if(!WHM[k])return 0;v=(v-q.r)/((q.f-q.r)||1);return v<.04?0:Math.min(1,(v-.04)/.94)}
/* every button on a device by number. A wheel's D-pad usually arrives as one odd axis: far outside -1 to 1 at rest, then eight steps from
   up (-1) clockwise. It becomes buttons 100 up, 101 right, 102 down, 103 left (110 and so on for a second one). */
var WHHAT={},WHDP=["up","right","down","left"];
function whBtns(p){var o={};p.buttons.forEach(function(b,j){o[j]=b.pressed||b.value>.5});var n=0;p.axes.forEach(function(v,i){var k=p.id+i;if(Math.abs(v)>1.05)WHHAT[k]=1;if(!WHHAT[k])return;var on=Math.abs(v)<=1.02,s=on?Math.round((v+1)*3.5):-1;for(var d=0;d<4;d++){var q=(s-d*2+8)%8;o[100+n*10+d]=on&&(q===0||q===1||q===7)}n++});return o}
function whBtnOn(q,all){var p=q&&whGet(q,all);return !!p&&!!whBtns(p)[q.i]}
/* the G29 button names that are confirmed (SDL controller database); the rest show their number */
var WHG29=["✕ Cross","◻ Square","○ Circle","△ Triangle","Right paddle","Left paddle"];
function whName(d,i){return i>=100?"D-pad "+WHDP[i%10]:/G29|c24f/i.test(d)&&WHG29[i]?WHG29[i]:"Button "+(i+1)}

function wheelTick(dt){var all=pads(),w=OPT.whl,I=WHI,i;I.on=false;
 for(i=0;i<all.length;i++)if(isWheel(all[i])){var bs=whBtns(all[i]);for(var j in bs)if(bs[j])WHLAST=whName(all[i].id,+j)}
 if(WHS){whSetup(all);return}
 if(!whTakes()){WHB={};I.st=I.thr=I.gas=I.brk=I.hb=0;whShow();return}
 var v=whGet(w.steer,all).axes[w.steer.i]||0,r=(OPT.whR||40)/100;v=Math.abs(v)<.008?0:v;I.st=Math.max(-1,Math.min(1,(w.steer.l<0?v:-v)/r));
 I.gas=whPedal(w.gas,all);I.brk=whPedal(w.brk,all);I.hb=whBtnOn(w.b.hb,all)?1:0;I.on=true;
 /* the brake stops you and holds you there; let go and press it again to back up */
 if(I.brk>.06){if(!WHBD){WHBD=true;WHREV=tv<.5}}else{WHBD=false}
 I.thr=I.brk>.06?(WHREV||tv>.6?-Math.max(.1,I.brk):0):Math.pow(I.gas,{soft:1,even:.625,quick:.45}[OPT.whG]||.625);if(I.gas<.02&&I.brk<=.06)I.thr=0;
 if(testOn()){whShow();return}/* the button test only looks */
 if((Math.abs(I.st)>.25||I.gas>.2||I.brk>.2)&&OPT.ctl!=="touch")padSeen();
 if(mode==="play"&&drv>=0){if(LEV)levReset();if(I.hb)PADHV=1}
 if(mode==="play"){if(whBtnOn(w.b.camL,all))camTurn(-2.2*dt);if(whBtnOn(w.b.camR,all))camTurn(2.2*dt)}
 if(whBtnOn(w.b.nos,all))NOSP=1;if(whBtnOn(w.b.treat,all))PADT=true;
 WHACT.forEach(function(q){var a=q[0],on=whBtnOn(w.b[a],all);if(on&&!WHB[a])whDo(a);WHB[a]=on});whShow()}
(function(){var P0=padTick;padTick=function(dt){PADHV=0;NOSP=0;P0(dt);wheelTick(dt)}})();

function whDo(a){if(/^(hb|nos|camL|camR|treat)$/.test(a))return;if(a==="up"||a==="down"){if(mode!=="play")menuFocus(a==="up"?-1:1);return}if(a==="ok"){var e=document.activeElement;if(mode!=="play"&&e&&ui.contains(e))e.click();return}
 if(a==="fp"){if(mode==="play")setO("fp",OPT.fp?0:1);return}doAct(a)}

/* ---------- setup ---------- */
function whStart(one){WHS={one:one||null,n:0,o:one?null:{on:1,b:{}},c:null,btn:null};SFX.play("click");menu("Settings")}
function whCancel(){WHS=null;menu("Settings")}
function whSkip(){if(!WHS)return;WHS.one?whCancel():whNext()}
function whNext(){WHS.c=null;WHS.btn=null;WHS.n++;SFX.play("latch");if(WHS.one||WHS.n>=WHSTEP.length){if(!WHS.one){OPT.whl=WHS.o;toast("🏎️ Wheel is ready. Get in a truck and drive")}WHS=null;saveOpt();WHB={};WHACT.forEach(function(a){WHB[a[0]]=true})}menu("Settings")}
function whSetup(all){if(mode!=="menu"||tab!=="Settings"||SETPG!=="Controller"){WHS=null;return}var S=WHS,step=S.one?"b:"+S.one:WHSTEP[S.n][0],o=S.o||OPT.whl;
 if(step[1]===":"){var id=step.slice(2),hit=null,now={};all.forEach(function(p){if(!isWheel(p)&&!(o.steer&&o.steer.d===p.id))return;var bs=whBtns(p);Object.keys(bs).forEach(function(j){j=+j;var k=p.id+"|"+j,on=bs[j];if([o.gas,o.brk].some(function(q){return q&&q.k==="b"&&q.d===p.id&&q.i===j}))return;now[k]=on;if(on&&S.btn&&!S.btn[k])hit={d:p.id,i:j}})});S.btn=now;
  if(hit){for(var a in o.b)if(o.b[a]&&o.b[a].d===hit.d&&o.b[a].i===hit.i)delete o.b[a];o.b[id]=hit;whNext()}return}
 var first=!S.c,C=S.c=S.c||{},best=null;all.forEach(function(p){function see(k,i,v){var key=p.id+"|"+k+i,q=C[key];if(!q){C[key]={s:v,p:v,w:k==="a"&&v===0,bad:Math.abs(v)>1.05};return}
   if(q.w){if(v===0)return;q.w=false;q.s=q.p=v;if(Math.abs(v)>1.05)q.bad=true;return}if(Math.abs(v)>1.05)q.bad=true;if(q.bad)return;if(Math.abs(v-q.s)>Math.abs(q.p-q.s))q.p=v;var far=Math.abs(q.p-q.s);
   if(step==="steer"){if(k==="a"&&Math.abs(v-q.s)>.12&&(!best||Math.abs(v-q.s)>best.far))best={far:Math.abs(v-q.s),q:{d:p.id,i:i,l:Math.sign(v-q.s)}};return}
   if(k==="a"&&o.steer.d===p.id&&o.steer.i===i)return;if(step==="brk"&&o.gas.d===p.id&&o.gas.k===k&&o.gas.i===i&&(k==="b"||Math.sign(q.p-q.s)===Math.sign(o.gas.f-o.gas.r)))return;
   if(far>.5&&Math.abs(v-q.s)<far*.2&&(!best||far>best.far))best={far:far,q:{d:p.id,k:k,i:i,r:q.s,f:q.p}}}
  p.axes.forEach(function(v,i){see("a",i,v)});p.buttons.forEach(function(b,i){see("b",i,b.value||(b.pressed?1:0))})});
 if(first||!best)return;o[step]=best.q;whNext()}

/* ---------- the settings box ---------- */
function whShow(){var e=document.getElementById("whlive");if(!e)return;var I=WHI,p=function(v){return Math.round(v*100)};e.children[0].firstChild.style.left=(50+I.st*46)+"%";e.children[1].firstChild.style.width=p(I.gas)+"%";e.children[2].firstChild.style.width=p(I.brk)+"%";e.children[3].textContent=WHLAST?"Last wheel button pressed: "+WHLAST:"Press any wheel button to see its name here"}
function whHtml(){var W=whPads(),w=OPT.whl,h='<div class="box"><h3>🏎️ Steering wheel and pedals</h3>';
 if(WHS){var t=WHS.one?"Press the wheel button you want for: "+WHACT.filter(function(a){return a[0]===WHS.one})[0][1]:WHSTEP[WHS.n][1],opt=WHS.one||WHS.n>2;
  return h+(WHS.one?"":'<div class="m">Step '+(WHS.n+1)+" of "+WHSTEP.length+"</div>")+'<div class="whq">'+t+'</div><div class="btnrow">'+(opt&&!WHS.one?btn("Skip this one",1,"whSkip()"):"")+btn("Cancel",1,"whCancel()")+"</div></div>"}
 h+='<div class="m">'+(W.length?"✅ Connected: "+W.map(function(p){return esc(p.id.slice(0,60))}).join(", "):"No wheel found. Plug it in by USB and press any button on it. Use a computer: phones usually can't read a wheel. If it shows up as an Xbox controller, close Steam first.")+"</div>";
 h+='<div class="m">The wheel drives. A normal controller connected at the same time walks, turns the camera and works the menus.</div>';
 if(!whReady())return h+row("<b>Set up your wheel</b><br><span class='m'>Takes under a minute: turn it, press each pedal, pick your buttons.</span>",btn("Set up",pads().length>0,"whStart()",1))+"</div>";
 h+=row("Use the wheel for driving",btn(w.on?"On":"Off",1,"OPT.whl.on=OPT.whl.on?0:1;saveOpt();menu('Settings')",w.on));
 h+='<div id="whlive"><div class="wst"><i></i></div><div class="wpd"><i></i><b>GAS</b></div><div class="wpd br"><i></i><b>BRAKE</b></div><div class="m"></div></div>';
 h+=sl("whR","Wheel turn for full steering",15,100,5)+ch("whG","Gas pedal",[["soft","Gentle"],["even","Even"],["quick","Quick"]])+'<div class="m">How far you press sets how fast you go: with Even, half way down is about half speed. The brake works the same way, from a light squeeze to a hard stop.</div><div class="m">Steering, lower: quicker steering with less turning. The brake holds you when you stop. Let go and press it again to back up. Gears shift by themselves, so the clutch and shifter aren\'t used, and browsers can\'t do force feedback.</div></div>';
 h+='<div class="box"><h3>🏎️ Wheel buttons</h3>'+WHACT.map(function(a){var q=w.b[a[0]];return row(a[1],"<span class='btnrow'>"+(q?btn("Clear",1,"delete OPT.whl.b['"+a[0]+"'];saveOpt();menu('Settings')"):"")+btn(q?whName(q.d,q.i):"Not set",1,"whStart('"+a[0]+"')")+"</span>")}).join("");
 return h+row("Set the wheel up again",btn("Start over",1,"whStart()"))+"</div>"}
(function(){var C0=SETP.Controller;SETP.Controller=function(){return whHtml()+C0()};
 addEventListener("gamepadconnected",function(e){if(!isWheel(e.gamepad))return;toast(whReady()?"🏎️ Wheel connected. It drives, your controller walks":"🏎️ Wheel found. Set it up in Settings, Controller")});
 addEventListener("gamepaddisconnected",function(e){if(isWheel(e.gamepad)){WHM={};WHB={}}});if(OPT.whR==null)OPT.whR=40;if(!OPT.whG)OPT.whG="even";OPT_DEF=OPT_DEF.replace('"padDz":18','"padDz":18,"whR":40,"whG":"even"')})();
