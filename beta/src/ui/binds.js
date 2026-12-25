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

