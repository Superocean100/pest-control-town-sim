/* Patch notes for the What's new tab. Newest first. Players see the last 10.
   v is the version number without the prefix: beta shows it as b-v, the live beta as LB-v.
   Each patch: {v, date (YYYY-MM-DD), title, items:[...]} — short, plain bullet points. */
var PATCHES=[
 {v:"0.05",date:"2026-12-22",title:"Throttle, GPS arrow, exit buttons and a save fix",items:[
  "➡️ A GPS arrow floats over your head (or your truck) and points to your GPS job. It hides when you're close.",
  "🎚️ New throttle lever on the right while driving. Slide it up for more speed and it stays where you leave it. The notch is stop; below it is reverse. The stick just steers (pull it all the way back to brake).",
  "🚗 Turn the lever off in Settings → Controls to use the stick for speed instead. It's a real throttle now too: a small push creeps, a full push is top speed. Your speed shows on screen while driving.",
  "🚪 New Exit page at the end of Settings: Save and exit, Exit game, and Exit world (multiplayer).",
  "⚙️ Settings is now the last tab in the menu.",
  "✖ The World created screen has a Cancel world button if you change your mind. The world isn't saved or listed.",
  "✖ The Creating world, Joining, Connecting, Loading and Checking the cloud screens all have a Cancel button, so you're never stuck waiting.",
  "✖ The Restore a backup box on the title screen has a Cancel button.",
  "🐞 Fixed: leaving a multiplayer world could overwrite your solo company with the multiplayer one. Your solo save is now left alone."]},
 {v:"0.04",date:"2026-12-21",title:"Work trucks, spray hoses and product labels",items:[
  "🛻 New truck lineup with early-90s looks: Rancher compact pickup, Hauler 150, 250, 350, 450, 550 and 650, a cargo van, and the Kato cabover spray truck.",
  "🏋️ Every truck has a load limit. Heavy trucks drive a bit slower.",
  "🗄️ Truck storage is split into cabinets, toolboxes and compartments you tap to open. Organize your products in them.",
  "🧺 Open beds: hit something hard and things can bounce out onto the road. Walk over them to pick them back up. Closed cabinets keep things put.",
  "🛢️ Spray trucks have tanks with hose reels. The cabover has 3 tanks and 3 hoses for 3 different mixes. 1 jug of concentrate makes 25 gallons.",
  "🚿 Grab a hose at the truck and spray from up to 30 to 45 m away. Reach trees and shrubs from about 7 m.",
  "🟩 Lawn pre-emergent and fertilizer jobs are full-lawn treatments now: walk the lawn in stripes (6 ft swaths with the hose) until it's covered.",
  "📄 New Labels book in the menu: every product label and pest, with a search bar. Products show their name and active ingredient.",
  "❓ New pests are a mystery: a pest's page and what treats it unlock the first time you clear one. Know your products or do some research!",
  "🐞 Fixed: the Let's go and Back buttons on the What's new and account screens did nothing when tapped.",
  "🔁 Your old trucks became the closest new model. Anything that didn't fit went to your storage room."]},
 {v:"0.03",date:"2026-12-21",title:"Bug fixes from testing",items:[
  "📊 Truck condition and XP bars are back to thin bars instead of big blocks.",
  "👥 No more two customers with the same name.",
  "❌ The Close button stays on screen when you scroll the menu tabs.",
  "💬 Pop-up messages no longer cover the tutorial box.",
  "🔧 Truck repair mini-games fit a sideways phone (instructions on the left, game on the right).",
  "🆕 New companies start with the right products for their first day's jobs, so the first job can always be finished.",
  "🐜 Jobs only include pests you can buy a product for at your level and licenses.",
  "📍 Pest spots no longer spawn on top of each other.",
  "🏁 You get a message when all of today's stops are done.",
  "😴 End day now asks again if stops are still due, so you can't skip a day by accident.",
  "🛒 Buying several at once tells you why some didn't go through (no room or no money).",
  "📦 Missing-product warnings for techs list customer names properly.",
  "👷 Hiring more techs than you have trucks now warns you."]},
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
 show(`<div class="box"><h2>📰 What's new · ${patchName(p)}</h2><div class="m">${p.title} · ${patchDate(p)}</div><ul>${p.items.map(function(n){return "<li>"+n+"</li>"}).join("")}</ul><div class="btnrow"><button class="b p" onclick="window.title()">Let's go</button>${PATCHES.length>1?`<button class="b" onclick="newsAll()">Earlier updates</button>`:""}</div></div>`);return true}
function newsAll(){show(`<div class="box"><button class="b" onclick="window.title()">◀ Back</button></div>`+newsTab())}
TABS.News=newsTab;newsDot();
