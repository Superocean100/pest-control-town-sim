/* Pressing keys and mouse buttons (split from binds.js, loads after it) */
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

