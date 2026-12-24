/* Patch notes for the What's new tab. Newest first. Players see the last 10.
   v is the version number without the prefix: beta shows it as b-v, the live beta as LB-v.
   Each patch: {v, date (YYYY-MM-DD), title, items:[...]} — short, plain bullet points. */
var PATCHES=[
 {v:"1.0",date:"2026-12-24",title:"Pest Control 1.0: endless worlds, lawn and snow work, real driving",items:[
  "🗺️ Worlds you already have now get the newest content in places you haven't explored yet. Everywhere you've been stays exactly the same.",
  "🌳 No more trees growing inside buildings.",
  "📍 \"New place found\" now shows when you get there, not before.",
  "🚚 Truck dealers now park their trucks outside, so you can walk up and look before you buy. Tap Look for the name and price.",
  "⛩️ Tokara dealers you find out in the world are open for business.",
  "🗺️ New worlds: all four truck brands turn up evenly, and the Tokara store in the starting town no longer overlaps a company building.",
  "⏰ Clients judge you on accurate work and being on time, not on how often you visit. Missed visits cost happiness and reputation, more each day, and late clients are marked in Jobs.",
  "⭐ Training a tech always adds a star to a skill. The old Train button that only raised their pay is gone.",
  "🚨 Emergency calls come at the same rate on every device.",
  "🧾 Undoing a truck or skid sale takes it back out of the money summary.",
  "📋 Tap any customer in New clients or Jobs to open their info sheet: customer and property, job description, and potential sales areas. Client pages have it too.",
  "📞 New recurring customers tell you what they're calling about before you accept.",
  "📱 Phones and tablets stay locked sideways, and the picture no longer flips upside down when you hold the phone the other way.",
  "☁️ Save and exit now syncs your company with your cloud save by itself. If the cloud holds a different save, you see both and pick which one to keep.",
  "🔄 If you open the game right as an update comes out, it reloads itself instead of breaking.",
  "💾 Your save is safer: changing the button layout from the title screen could replace your company with a blank one. That can't happen anymore.",
  "◀ Back buttons work on every page. Close stays on screen while you scroll, a Back button sits beside it, and lists stay where you left them.",
  "🌍 Worlds always build the same from their seed, including new games started after another world and friends joining multiplayer.",
  "📶 Offline play works again from the Home Screen app, and text no longer grows by itself on iPhone.",
  "🔧 Latest fixes: the game fills the whole iPhone screen, works better when the phone is held upright, and the frame rate counter sits in the top right corner.",
  "🤝 Co-op: everything a friend does for your company now sticks, including trailers, skids, tech training, client gifts, yard waste, the company name and logo, and golf and race prizes. Half-done treatments no longer start over.",
  "🛩️ Ending the day can no longer crash because of a client at an airport control tower, and reputation stops at 100. In versus, two companies can no longer sign the same client.",
  "🏁 Races give the place you really finished in, rivals steer around you, and golf putting is easier to judge.",
  "🚚 You can sell a truck, new trucks no longer park inside each other, de-icer haulers can be filled, and in spring plows go back to the shop until winter.",
  "📷 The camera stays out of buildings, it no longer snows or rains indoors, and five missing sounds are in.",
  "🌍 Endless worlds: every new world keeps going in every direction, loaded in chunks around you. Type a seed to share the exact same world with a friend.",
  "🗺️ Explored land never changes: land, roads, buildings and trees stay exactly the same when you come back. Jobs, pests, weather and traffic still change.",
  "🏙️ Towns and cities out in the world, each with its own name, welcome sign, shops and customers. The Town & city size slider (1×–10×) makes big cities with skylines of tall towers.",
  "🌄 Countryside with suburbs, farms and crop fields, forests, lakes, rivers with bridges and boats, mountains and log cabins.",
  "🛣️ Curved 4-lane highways between towns, winding country roads that turn to gravel and dirt out of town, one-way streets and traffic lights downtown.",
  "🚗 Traffic everywhere: cars on highways, country roads and town streets that brake, stop at red lights and get shoved if you hit them.",
  "✈️ Airports in 3 sizes, government sites, power-line rights of way, rest areas, weigh stations, marinas, campgrounds, fairgrounds and racetracks. Every place can be a client.",
  "⛳ 9-hole golf courses near almost every town. Play a round (and race friends for the best score), or treat the course once your reputation is 60+.",
  "🏁 Racetracks: 3-lap races against 3 drivers or a 60-second drift challenge, with a prize for your first finish each day.",
  "🏠 Houses with their own room layouts, second stories with real stairs, pitched roofs and furniture. Office towers have elevators.",
  "🕗 A real workday: a prep hour, then 8 AM–8 PM (about 10 real minutes). At night jobs stop but stores stay open, and an end-of-day summary shows your profit or loss.",
  "📋 New companies start with just a truck. Up to 5 new clients call each morning, one-time jobs and recurring plans mixed.",
  "👥 Clients tab: each client's property, services, schedule and history, with GPS, visit today, change frequency, offer a service or send a thank-you gift. Happy clients sometimes add a service on their own.",
  "👷 Techs have 5 stats (bugs, critters, turf, equipment, customer care), their own stops per day (5–20, more stops means more pay), a truck you choose, and finish jobs anywhere in the world.",
  "🏢 Branch offices for sale in every town add garage space for more trucks and techs. Rental properties need upkeep and pay more when kept up.",
  "🚜 Lawn mowing with 10 mowers, plus weed eating, edging, blowing, hedge trimming, 4 kinds of tree pruning and fall leaf cleanups. Trailers, green-waste dumps and wood chips.",
  "🕳️ Aeration and overseeding, bare ground and vegetation management, mulch beds, and rodent work inside, outside and in lawns (moles, voles, gophers).",
  "📅 Longer seasons (30 days each) and a 10-day winter of snow work: 15 plows, 10 de-icer rigs, shovels, snow blowers and ice melt that depends on the cold. De-icer haulers refill your rig on the road.",
  "🌧️ Rain days with a soft rain sound, and slippery roads in rain, snow and ice.",
  "🚚 Real driving physics: weight, momentum and grip, drifting with a handbrake slider, trailers that swing and jackknife, hills, tank slosh and body lean. Bigger trucks are faster but heavier.",
  "🎚️ Throttle lever plus a steering wheel on the left; Easy grip or Semi-realistic driving, and a Driving settings page for every extra.",
  "🛻 4 truck brands, each from a compact pickup to a 6500 medium-duty, with their own dealers, 16 colours, crew cabs for 4 players and a tin-can tanker.",
  "🛢️ Interchangeable spray skids with 1–4 tanks and a locker, spray nozzles (fan, cone, stream) and realistic spray use based on what you cover.",
  "🔧 About 300 brand-name tools with parody names, new backpack sprayers, dusters and spreaders.",
  "🧴 New pictures for every product, drawn from its real container (wasp spray is a can now, not a fire extinguisher).",
  "🏢 Company page with stats and a pixel logo editor; your logo shows on your truck doors.",
  "🏆 107 new achievements deep into the late game.",
  "🎬 New title screen with a truck on display, 3 save slots and up to 3 hosted multiplayer worlds.",
  "🧭 Plan route button for the day's stops, a missing-products warning, a compass and street names on the minimap, undo for firing a tech or selling a skid, and a save icon.",
  "📸 Photo mode (hides the screen buttons; on iPhone press and hold the picture to save it).",
  "👀 First-person view, frame rate setting (up to your screen's refresh rate), an Accessibility page (text size, colour-blind mode, reduce motion, Spanish menus) and always-sideways on iPhone.",
  "🏃 Jump and sprint when walking.",
  "⚡ Faster world building and joining, smoother driving into new areas, and many bug fixes, including a Supply store job that broke your money."]},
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
function newsAll(){show(`<div class="box nback"><button class="b" onclick="window.title()">◀ Back</button></div>`+newsTab())}
TABS.News=newsTab;newsDot();
