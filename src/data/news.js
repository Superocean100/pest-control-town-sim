/* Patch notes for the What's new tab. Newest first. Players see the last 10.
   v is the version number without the prefix: beta shows it as b-v, the live beta as LB-v.
   Each patch: {v, date (YYYY-MM-DD), title, items:[...]} — short, plain bullet points. */
var PATCHES=[
 {v:"0.02",date:"2026-12-21",title:"Maps and traffic",items:[
  "🗺️ Bigger, wider map in the menu: zoom in and out, pinch, drag to move around, 📍 centre on me, 🗺️ whole town.",
  "🧭 The minimap follows you and shows you as an arrow pointing the way you face. Tap it to open the big map.",
  "⚙️ Settings → Display: minimap follows me on/off, and minimap zoom (close, medium, far).",
  "⭐ When your GPS target is off the map, a star on the edge points the way.",
  "🚗 Traffic stops for you instead of driving through you, and waits behind other cars.",
  "🧍 You can't walk or drive through cars or people anymore.",
  "💡 Send suggestions and ideas, not just bug reports (Settings → Account, saves & bugs).",
  "🏷️ Your game version is shown at the bottom of Settings and on every report.",
  "🔌 Multiplayer and cloud save now connect through the game's own address."]},
 {v:"0.01",date:"2026-12-21",title:"Open testing begins",items:[
  "👤 Accounts: sign in with a username and password. Your multiplayer stuff and cloud save follow you to any phone.",
  "🎟️ The live beta needs a one-time 5-digit invite code to sign up.",
  "☁️ Cloud save: your company backs up every minute. Restore it from the title screen on a new phone.",
  "🔗 Multiplayer invites are links: tap one to jump straight into a friend's world.",
  "🐞 Report a bug from Menu → Settings → Account, saves & bugs.",
  "🔊 Sound settings: separate volume for master, effects, sprayer, truck engine and button clicks.",
  "🎮 Xbox and Bluetooth controller support with button remapping, and a Touch / Auto / Controller switch.",
  "⌨️ Keyboard keys can be remapped.",
  "🖐️ Move and resize the on-screen buttons, left-handed layout, fixed joystick, see-through buttons and text size.",
  "🎥 Camera turn speed, invert and distance.",
  "🖥️ Graphics quality, view distance, battery saver, frame rate counter and 24-hour clock.",
  "🎒 Block-style hotbar and Inventory with clothing slots and your character.",
  "📰 This What's new tab: the last 10 updates, newest first."]}
];
function patchName(p){return (typeof CHANNEL!=="undefined"&&CHANNEL==="beta"?"b-":"LB-")+p.v}
function patchDate(p){try{return new Date(p.date+"T12:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}catch(e){return p.date}}
function patchHtml(p,open){return `<details class="patch"${open?" open":""}><summary><b>${patchName(p)}</b> · ${p.title}<span class="m"> · ${patchDate(p)}</span></summary><ul>${p.items.map(function(n){return "<li>"+n+"</li>"}).join("")}</ul></details>`}
function newsSeen(){try{return localStorage.getItem("pcs-newsTab")===BUILD}catch(e){return true}}
function newsMark(){try{localStorage.setItem("pcs-newsTab",BUILD)}catch(e){}newsDot()}
function newsDot(){var b=document.getElementById("mb");if(b)b.classList.toggle("dot",!newsSeen())}
function newsTab(){newsMark();var L=PATCHES.slice(0,10);
 return `<div class="box"><h3>📰 What's new</h3><div class="m">You're on <b>${BUILD}</b>. The last ${L.length} update${L.length>1?"s":""}, newest first. Tap one to open it.</div></div>`
  +`<div class="box">${L.map(function(p,i){return patchHtml(p,i===0)}).join("")}</div>`
  +`<div class="box">${row("Found something broken or odd?",btn("🐞 Report a bug",1,"SETPG='Account';menu('Settings')"))}</div>`}
/* shown once after each update, before the title screen */
function newsCheck(){var seen="";try{seen=localStorage.getItem("pcs-news")||""}catch(e){}if(seen===BUILD)return false;try{localStorage.setItem("pcs-news",BUILD)}catch(e){}
 var p=PATCHES[0];if(!p)return false;
 show(`<div class="box"><h2>📰 What's new · ${patchName(p)}</h2><div class="m">${p.title} · ${patchDate(p)}</div><ul>${p.items.map(function(n){return "<li>"+n+"</li>"}).join("")}</ul><div class="btnrow"><button class="b p" onclick="title()">Let's go</button>${PATCHES.length>1?`<button class="b" onclick="newsAll()">Earlier updates</button>`:""}</div></div>`);return true}
function newsAll(){show(`<div class="box"><button class="b" onclick="title()">◀ Back</button></div>`+newsTab())}
TABS.News=newsTab;newsDot();
