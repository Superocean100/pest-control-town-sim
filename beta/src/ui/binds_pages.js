/* The two settings pages (split from binds.js, loads after it) */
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

