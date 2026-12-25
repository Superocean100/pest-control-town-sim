/* Every action can sit on any keyboard key, mouse button, scroll wheel, controller button, stick, trigger, wheel paddle or pedal.
   Loaded right after settings.js. An action's keyboard/mouse binding is a name ("w", "mouse2", "wheelup"), with a second one in keyMap2.
   A controller binding is a button number, or for axes a short text: "h2+" = axis 2 pushed to the + side,
   "p5+" = a pedal on axis 5 that rests at +1. Numbers from 112 are the D-pad of devices that report it as one axis. */
ACT.camL.b=ACT.camR.b=null;ACT.pump.b=-1;
ACTS.push({id:"gas",n:"Truck: gas pedal",k:"",b:-1},{id:"brake",n:"Truck: brake / reverse",k:"",b:-1},
 {id:"endday",n:"Wrap up the day",k:"",b:-1},{id:"race",n:"Start a race or golf round (when you're at one)",k:"",b:-1},
 {id:"setup",n:"Next control setup (wheel, controller, keyboard)",k:"",b:-1},{id:"view",n:"Switch first person / third person",k:"",b:-1},{id:"photo",n:"Photo mode",k:"",b:-1});
for(var BI=1;BI<=9;BI++)ACTS.push({id:"slot"+BI,n:"Hotbar slot "+BI,k:""+BI,b:-1});
ACTS.forEach(function(a){ACT[a.id]=a});
ACT.prev.k2="wheelup";ACT.next.k2="wheeldown";
var HOLD={up:"w",down:"s",left:"a",right:"d",camL:"q",camR:"r",treat:" "};/* actions that work while held */
var KH={};/* gas and brake held on the keyboard or mouse */

/* ---------- what is on what ---------- */
function keyOf(id){return OPT.keyMap&&OPT.keyMap[id]!=null?OPT.keyMap[id]:ACT[id].k}
function key2Of(id){return OPT.keyMap2&&OPT.keyMap2[id]!=null?OPT.keyMap2[id]:ACT[id].k2||""}
var MOUSEN={mouse0:"Left click",mouse1:"Middle click",mouse2:"Right click",mouse3:"Mouse back button",mouse4:"Mouse forward button",wheelup:"Scroll up",wheeldown:"Scroll down"};
function keyName(k){return !k?"—":MOUSEN[k]||(k===" "?"Space":k==="escape"?"Esc":k==="tab"?"Tab":k.indexOf("arrow")===0?"Arrow "+k.slice(5):k.length===1?k.toUpperCase():k[0].toUpperCase()+k.slice(1))}
function actByKey(k){if(!k)return null;for(var i=0;i<ACTS.length;i++)if(keyOf(ACTS[i].id)===k||key2Of(ACTS[i].id)===k)return ACTS[i].id;return null}
/* wheels and unusual controllers number their buttons differently, so each kind keeps its own map */
var PADKIND="std";
var PADDEF={std:{up:"h1-",down:"h1+",left:"h0-",right:"h0+",camL:"h2-",camR:"h2+"},gen:{up:"h1-",down:"h1+",left:"h0-",right:"h0+",camL:"h2-",camR:"h2+"},wheel:{left:"h0-",right:"h0+",gas:"p2+",brake:"p5+"}};
function padKey(){return PADKIND==="wheel"?"padMapW":PADKIND==="gen"?"padMapG":"padMap"}
function padOf(id){var m=OPT[padKey()];if(m&&m[id]!=null)return m[id];var d=PADDEF[PADKIND][id];return d!=null?d:ACT[id].b==null?-1:ACT[id].b}
function padName(b){if(b===-1||b==null)return "—";
 if(typeof b==="string"){var i=+b.slice(1,-1),s=b.slice(-1);if(b[0]==="p")return PADKIND==="wheel"?"Pedal "+(i+1):"Trigger "+(i+1);
  if(PADKIND==="wheel"&&i===0)return s==="+"?"Wheel right":"Wheel left";
  if(PADKIND==="std"&&i<4)return (i<2?"Left":"Right")+" stick "+[["left","right"],["up","down"]][i%2][s==="+"?1:0];return "Axis "+(i+1)+" "+s}
 if(b>=112)return ["D-pad up","D-pad down","D-pad left","D-pad right"][b-112];return PADKIND==="std"&&PADN[b]||"Button "+(b+1)}
/* one button does one thing, except that a driving action may share with TREAT, jump or sprint, which only work on foot */
var BDRV={gas:1,brake:1,nos:1},BFOOT={treat:1,jump:1,sprint:1};
function canShare(a,b){return !!(BDRV[a]&&BFOOT[b]||BDRV[b]&&BFOOT[a])}
function bindKey(id,alt,k){OPT.keyMap=OPT.keyMap||{};OPT.keyMap2=OPT.keyMap2||{};
 if(k)ACTS.forEach(function(x){if(canShare(x.id,id))return;if(keyOf(x.id)===k)OPT.keyMap[x.id]="";if(key2Of(x.id)===k)OPT.keyMap2[x.id]=""});
 OPT[alt?"keyMap2":"keyMap"][id]=k;saveOpt();CAPT=null;keys={};KH={};menu("Settings")}
function bindPad(id,b){var K=padKey();OPT[K]=OPT[K]||{};if(b!==-1)ACTS.forEach(function(x){if(x.id!==id&&!canShare(x.id,id)&&padOf(x.id)===b)OPT[K][x.id]=-1});OPT[K][id]=b;saveOpt();CAPT=null;menu("Settings")}
function bindClear(){if(!CAPT)return;if(CAPT.kind==="pad")bindPad(CAPT.id,-1);else bindKey(CAPT.id,CAPT.alt,"")}

/* ---------- the two settings pages ---------- */
var CLRB='<button class="b sm" data-clr="1" onclick="bindClear()">✖ Clear</button>';
SETP.Controller=function(){var c=padNow(0),W=PADKIND==="wheel";
 return ctlSw()+`<div class="box"><h3>🎮 Controller or steering wheel</h3><div class="m">${c?"✅ Connected: "+esc(c.id.slice(0,60)):"No controller found. Pair an Xbox, PlayStation or other controller by Bluetooth, or plug in a controller or wheel, then press any button on it."}</div>`
 +(W?sl("whS","Wheel steering strength",100,500,25)+`<div class="m">Higher: the truck turns more for the same turn of the wheel. If the pedals are swapped, set them again below.</div>`:sl("padDz","Stick dead zone",5,40,1))
 +`<div class="m">In menus: D-pad up/down picks a button, ${W?"button 1":"A"} presses it.</div></div>`
 +`<div class="box"><h3>Button mapping</h3><div class="m">Tap an action, then press the button, trigger, stick or pedal you want for it. ${W?"Let go of the pedals first.":""}</div>`
 +ACTS.map(function(a){var w=CAPT&&CAPT.kind==="pad"&&CAPT.id===a.id;
  return `<div class="row"><span>${a.n}</span><span class="btnrow">${w?CLRB:""}${btn(w?"Press a button…":padName(padOf(a.id)),1,`CAPT={kind:'pad',id:'${a.id}'};menu('Settings')`,w)}</span></div>`}).join("")
 +row("Reset controller buttons",btn("Reset",1,"OPT[padKey()]=null;CAPT=null;setO('padDz',OPT.padDz,1)"))+`</div>`};
SETP.Keyboard=function(){var one=function(a,alt){var w=CAPT&&CAPT.kind==="key"&&CAPT.id===a.id&&!!CAPT.alt===!!alt;
  return btn(w?"Press a key or click…":keyName(alt?key2Of(a.id):keyOf(a.id)),1,`CAPT={kind:'key',id:'${a.id}',alt:${alt?1:0}};menu('Settings')`,w)};
 return `<div class="box"><h3>⌨️ Keyboard and mouse</h3><div class="m">Every action has two places. Tap one, then press a key, click a mouse button (side buttons work too) or scroll. Esc cancels.</div>`
 +ACTS.map(function(a){var w=CAPT&&CAPT.kind==="key"&&CAPT.id===a.id;return `<div class="row"><span>${a.n}</span><span class="btnrow" style="flex-wrap:wrap;justify-content:flex-end">${w?CLRB:""}${one(a,0)}${one(a,1)}</span></div>`}).join("")
 +row("Reset keys and mouse",btn("Reset",1,"OPT.keyMap=null;OPT.keyMap2=null;CAPT=null;setO('fps',OPT.fps,1)"))+`</div>`};
var STB=settingsTab;settingsTab=function(){return STB().replace("⌨️ Keyboard<","⌨️ Keyboard & mouse<")};TABS.Settings=settingsTab;

/* ---------- pressing and letting go, whatever it came from ---------- */
function golfOn(){return typeof GOLFG!=="undefined"&&!!GOLFG}
function bindDown(id){
 if(golfOn()&&mode==="play"){if(id==="act"||id==="treat")golfSwing();else if(id==="next"||id==="prev")golfClub();else if(id==="back")golfQuit();else if(HOLD[id])keys[HOLD[id]]=true;return}
 if(id==="drift"){hbKeyDown();return}if(BDRV[id]){KH[id]=1;return}if(HOLD[id]){keys[HOLD[id]]=true;return}doAct(id)}
function bindUp(id){if(id==="drift")hbKeyUp();if(BDRV[id])KH[id]=0;if(HOLD[id])keys[HOLD[id]]=false}
var DAB=doAct;doAct=function(a){
 if(a.indexOf("slot")===0){if(mode==="play")selSlot(+a.slice(4)-1);return}
 if(a==="endday"||a==="race"){if(mode==="play")(a==="race"?["rcb","gfb"]:["endb"]).some(function(i){var e=document.getElementById(i);if(e&&getComputedStyle(e).display!=="none"){e.click();return true}});return}
 if(a==="setup"){if(mode==="play")setupNext();return}
 if(a==="view"){if(mode==="play")setO("fp",OPT.fp?0:1);return}
 if(a==="photo"){if(mode==="play"){if(document.body.classList.contains("photo"))photoOff();else photoMode()}return}
 return DAB(a)};
function keyCode(e){var k=e.key.toLowerCase(),m=/^(Digit|Numpad)(\d)$/.exec(e.code||"");/* sprinting holds Shift, which turns 1 into ! */
 if(m&&e.shiftKey&&!/^\d$/.test(k)&&!actByKey(k))k=m[2];return k}
function keyDown(e){if(typeof testOn==="function"&&testOn()&&!CAPT){testKey(e);return}var k=keyCode(e),tg=e.target&&e.target.tagName;if((tg==="INPUT"||tg==="TEXTAREA")&&!CAPT)return;
 if(CAPT&&CAPT.kind==="key"){e.preventDefault();if(e.repeat)return;if(k==="escape"&&CAPT.id!=="back"){CAPT=null;menu("Settings")}else bindKey(CAPT.id,CAPT.alt,k);return}
 if(k===" "||k==="tab"||k.indexOf("arrow")===0)if(mode==="play"||k==="tab")e.preventDefault();
 if(e.repeat)return;var a=actByKey(k);if(!a)return;if(mode==="play"&&/^f\d+$|^\/$|^'$|^backspace$/.test(k))e.preventDefault();
 bindShared(k,true)}
function bindShared(k,dn){ACTS.forEach(function(x){if(keyOf(x.id)!==k&&key2Of(x.id)!==k)return;if(dn&&(BDRV[x.id]&&drv<0||BFOOT[x.id]&&drv>=0&&!golfOn()))return;(dn?bindDown:bindUp)(x.id)})}
function keyUp(e){var tg=e.target&&e.target.tagName;if(tg==="INPUT"||tg==="TEXTAREA")return;bindShared(keyCode(e),false)}
addEventListener("blur",function(){KH={};MB=0;SPRK=false});

/* ---------- mouse buttons and scroll ---------- */
var MB=0,MBIT=[1,4,2,8,16],MWH=0,MWT=0,MSWAL=-1;/* MB = mouse buttons that are down (the browser's bit order) */
function onHud(e){return !(e.target&&e.target.closest)||!!e.target.closest("button,input,textarea,a,.cb,#ui,#bar,#hb,#thl,#mm,#toast,#pho,#phv,#layp")}
function mouseDown(i,e){var k="mouse"+i;if(mode==="play"){if(i===0&&onHud(e))return;bindShared(k,true)}
 else if(typeof testOn==="function"&&testOn()){testSay(k)}
 else if(i>0){var a=actByKey(k);if(a==="back"||a==="menu"||a==="map"||a==="inv")doAct(a)}}
function mouseBits(e,b){var was=MB;MB=b;for(var i=0;i<5;i++){var d=MBIT[i];if(b&d&&!(was&d))mouseDown(i,e);else if(!(b&d)&&was&d)bindShared("mouse"+i,false)}}
addEventListener("pointerdown",function(e){MSWAL=-1;if(e.pointerType!=="mouse")return;
 if(CAPT&&CAPT.kind==="key"&&!(e.target.closest&&e.target.closest("[data-clr]"))){e.preventDefault();e.stopImmediatePropagation();MSWAL=e.button;MB=e.buttons;bindKey(CAPT.id,CAPT.alt,"mouse"+e.button);return}
 mouseBits(e,e.buttons);
 if(mode==="play"&&!onHud(e)&&actByKey("mouse"+e.button)){if(e.button===0)e.preventDefault();e.stopImmediatePropagation()}},{capture:true,passive:false});
addEventListener("pointermove",function(e){if(e.pointerType==="mouse"&&e.buttons!==MB)mouseBits(e,e.buttons)},{capture:true,passive:true});
addEventListener("pointerup",function(e){if(e.pointerType==="mouse")mouseBits(e,e.buttons)},{capture:true,passive:true});
addEventListener("pointercancel",function(e){if(e.pointerType==="mouse")mouseBits(e,0)},{capture:true,passive:true});
/* the click that picked a mouse button must not press whatever is under it; side buttons must not leave the game */
addEventListener("click",function(e){if(MSWAL===0){MSWAL=-1;if(!e.detail)return;/* a click made by code or the keyboard */e.preventDefault();e.stopImmediatePropagation()}},true);
["mousedown","mouseup","auxclick"].forEach(function(n){addEventListener(n,function(e){if(e.button>2&&(typeof testOn==="function"&&testOn()||MSWAL===e.button||actByKey("mouse"+e.button))||e.button===1&&mode==="play")e.preventDefault()},{capture:true,passive:false})});
addEventListener("wheel",function(e){if(!e.deltaY)return;var k=e.deltaY<0?"wheelup":"wheeldown";
 if(CAPT&&CAPT.kind==="key"){e.preventDefault();e.stopImmediatePropagation();bindKey(CAPT.id,CAPT.alt,k);MWT=performance.now()+400;return}
 if(performance.now()<MWT-90&&mode!=="play"){e.preventDefault();return}
 if(mode!=="play"||onHud(e)&&!e.target.closest("#bar"))return;var a=actByKey(k);if(!a)return;e.preventDefault();
 /* trackpads send lots of tiny scrolls: count them up to one notch */
 var d=e.deltaMode?e.deltaY*30:e.deltaY,t=performance.now();if(MWH*d<0)MWH=0;MWH+=d;if(Math.abs(MWH)<50||t-MWT<90)return;MWH=0;MWT=t;
 bindShared(k,true);setTimeout(function(){bindShared(k,false)},160)},{capture:true,passive:false});

/* ---------- controllers, wheels and pedals ---------- */
/* a wheel that went through the guided setup (wheel.js) is read there; until then it is read here with sensible defaults */
/* PADST: what we know about each device. ok[i] = axis i has been near the middle, so it is a stick and not a pedal;
   off[i] = it stayed pinned, so never treat it as a stick; rest[i+sign] = the pedal has been seen let go; hat = the axis that is a D-pad */
var PADST={},PADI=null;
function padSt(p){var k=p.index+"|"+p.id;return PADST[k]||(PADST[k]={ok:[],off:[],pin:[],was:[],rest:{},on:{},hat:-1,ax0:p.axes[0]||0,wheel:isWheel(p),kind:isWheel(p)?"wheel":p.mapping==="standard"?"std":"gen"})}
function padNow(dt){var L=typeof padAllowed==="function"?padAllowed(pads()):pads();L.forEach(function(p){var S=padSt(p),used=false;
  p.buttons.forEach(function(b,i){var n=!!b&&(b.pressed||b.value>.5);if(n&&!S.was[i])used=true;S.was[i]=n});
  p.axes.forEach(function(v,i){if(Math.abs(v)<.5)S.ok[i]=true;if(v>.85&&v<=1.01)S.rest[i+"+"]=true;if(v<-.85)S.rest[i+"-"]=true;if(S.kind!=="std"&&Math.abs(v)>1.01){S.hat=i;S.off[i]=true}
   if(S.kind!=="std"&&i>1){S.pin[i]=Math.abs(v)>.9?(S.pin[i]||0)+(dt||0):0;if(S.pin[i]>3)S.off[i]=true}});
  if(S.wheel){if(Math.abs((p.axes[0]||0)-S.ax0)>.08){used=true;S.ax0=p.axes[0]||0}}
  else if([0,1,2].some(function(i){return S.ok[i]&&!S.off[i]&&Math.abs(p.axes[i]||0)>.5}))used=true;
  if(used&&PADI!==p.index){PADI=p.index;S.on={};PADP=p.buttons.map(function(){return false})}});
 var c=L.filter(function(p){return p.index===PADI})[0]||L.filter(function(p){return !padSt(p).wheel})[0]||L[0];if(c)PADKIND=padSt(c).kind;else if(whTakes())PADKIND="std";return c}
/* which way a one-axis D-pad points: 8 steps from -1 (up) round to 1, and more than 1 when let go */
function hatBtn(p,S,b){if(S.hat<0)return false;var v=p.axes[S.hat];if(!(v>=-1.01&&v<=1.01))return false;var d=Math.round((v+1)*3.5);return [d===7||d<=1,d>=3&&d<=5,d>=5&&d<=7,d>=1&&d<=3][b-112]}
/* how far a binding is pressed, 0 to 1 */
function padAmt(p,S,b){if(b===-1||b==null)return 0;
 if(typeof b==="number"){if(b>=112)return hatBtn(p,S,b)?1:0;var q=p.buttons[b];return q?Math.max(q.value||0,q.pressed?1:0):0}
 var i=+b.slice(1,-1),s=b.slice(-1)==="+"?1:-1,v=p.axes[i]||0;
 if(b[0]==="p"){if(!S.rest[b.slice(1)])return 0;v=(s-v)/(2*s);return v<.06?0:Math.min(1,(v-.06)/.88)}
 if(!S.ok[i]||S.off[i])return 0;v*=s;
 if(S.wheel&&i===0){v=(v-.01)*(OPT.whS||200)/100;return v<=0?0:Math.min(1,v)}
 var dz=OPT.padDz/100;return v<dz?0:Math.min(1,(v-dz)/(1-dz))}
/* waiting for a press: any button, D-pad direction, stick or pedal that moves from where it was */
function padCapture(p,S){var C=CAPT,woke=S.kind==="std"||p.axes.filter(function(v){return v!==0}).length>1;/* a wheel reports all zeros until it wakes up, then its pedals jump to where they rest */
 if(!C.base||C.pad!==p.index||woke&&!C.woke){C.base=p.axes.slice();C.b0=p.buttons.map(function(b){return b.pressed||b.value>.5});C.pad=p.index;C.woke=woke;return}
 for(var i=0;i<p.buttons.length;i++){var n=p.buttons[i].pressed||p.buttons[i].value>.5;if(n&&!C.b0[i]){bindPad(C.id,i);return}C.b0[i]=n}
 for(var h=112;h<116;h++)if(hatBtn(p,S,h)){if(C.hat){bindPad(C.id,h);return}}
 C.hat=S.hat>=0&&!(Math.abs(p.axes[S.hat])<=1.01)||C.hat;
 for(var a=0;a<p.axes.length;a++){if(a===S.hat)continue;var v=p.axes[a],o=C.base[a];
  if(Math.abs(o)>.8){if(Math.abs(v-o)>.7){S.rest[a+(o>0?"+":"-")]=true;bindPad(C.id,"p"+a+(o>0?"+":"-"));return}}
  else if(Math.abs(v-o)>(S.wheel&&a===0?.15:.6)){bindPad(C.id,"h"+a+(v>o?"+":"-"));return}}}
function padTick(dt){var p=padNow(dt),gas=KH.gas||0,brk=KH.brake||0,nos=KH.nos||0,mx=0,my=0;PADV=null;PADT=false;PADHV=0;
 if(typeof testOn==="function"&&testOn()){testTick(p,dt);return}
 if(p&&OPT.ctl!=="touch"){var S=padSt(p),amt=function(id){return padAmt(p,S,padOf(id))};
  if(CAPT&&CAPT.kind==="pad"){padSeen();padCapture(p,S);if(!CAPT){/* the button just picked is still down: it must be let go before it does anything */S.on={};ACTS.forEach(function(a){var b=padOf(a.id);if(b!==-1&&padAmt(p,S,b)>.5)S.on[b]=1});for(var q=0;q<116;q++)if(padAmt(p,S,q)>.5)S.on["f"+q]=1}return}
  var was=S.on,on=S.on={},hit=[];
  ACTS.forEach(function(a){var b=padOf(a.id);if(b!==-1&&padAmt(p,S,b)>.5){on[b]=1;if(!was[b])hit.push(a.id)}});
  var fix=function(i){var n=padAmt(p,S,i)>.5,k="f"+i;if(n)on[k]=1;return n&&!was[k]},free=function(i){return !ACTS.some(function(a){return padOf(a.id)===i})};
  var hat=S.kind==="std"?12:112,dU=fix(hat),dD=fix(hat+1),dL=fix(hat+2),dR=fix(hat+3),ok=fix(0);
  var F=drv<0,L=amt("left"),R=amt("right");if(S.wheel&&F){if(String(padOf("left")).slice(0,2)==="h0")L=0;if(String(padOf("right")).slice(0,2)==="h0")R=0}
  mx=R-L;my=amt("down")-amt("up");if(!F){gas=Math.max(gas,amt("gas"));brk=Math.max(brk,amt("brake"));nos=Math.max(nos,amt("nos"))}
  if(hit.length||ok||dU||dD||Math.abs(mx)>.4||Math.abs(my)>.4||gas>.4||brk>.4)padSeen();
  if(mode==="play"){var c=amt("camR")-amt("camL");if(c)camTurn(c*2.6*dt);PADT=F&&amt("treat")>.5;PADHV=amt("drift");
   if(dL&&free(hat+2))hit.push("prev");if(dR&&free(hat+3))hit.push("next")}
  else if(mode==="menu"){if(dU||dD)menuFocus(dD?1:-1);
   if(!S.wheel){var st=function(i){return padAmt(p,S,"h"+i+"+")-padAmt(p,S,"h"+i+"-")},y=st(1)+(S.kind==="std"?st(3):0);if(Math.abs(y)>.2)ui.scrollTop+=y*700*dt}
   if(ok&&document.activeElement&&ui.contains(document.activeElement)){document.activeElement.click();return}}
  hit.forEach(function(id){if(golfOn()&&mode==="play"){if(!HOLD[id]||id==="treat")bindDown(id);return}if(!HOLD[id]&&!BDRV[id]&&id!=="drift"&&!(BFOOT[id]&&!F))doAct(id)})}
 if(mode!=="play")return;if(drv>=0){my+=brk-gas;NOSP=nos>.5?1:0}
 if(golfOn()){var g=mx+(GKEY.l||GKEY.r?0:(keys.d?1:0)-(keys.a?1:0));if(g)golfAim(-g*1.4*dt);return}
 if(mx||my)PADV={x:Math.max(-1,Math.min(1,mx)),y:Math.max(-1,Math.min(1,my))}}
