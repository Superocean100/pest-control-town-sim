/* Your account and cloud saves (split from mp.js, loads after it) */
/* ---------- 👤 your account ---------- */
var USERNEXT=null;
function userScreen(next){mode="title";USERNEXT=next||title;
 show(`<div class="box"><h2>👤 Your account</h2><p>Signed in as <b>${mpUser()||"nobody"}</b>.</p><p class="m">Your account keeps your multiplayer stuff and your ☁️ cloud save. To use a different account, sign out and sign in again. Forgot a password? The game's owner can reset it.</p>
 <button class="b w" onclick="signOut()">Sign out</button><button class="b p w" onclick="USERNEXT()">Back</button></div>`)}
function signOut(){if(!confirm("Sign out? Your company on this phone stays here."))return;try{save()}catch(e){}location.href="/auth/logout"}
/* ---------- ☁️ cloud save for your solo company ---------- */
function cloudSlot(){return "solo-"+CHANNEL+(SLOT>1?"-"+SLOT:"")}
function cloudHtml(){if(!mpAcct())return `<div class="box"><h3>☁️ Cloud save</h3><div class="m">Sign in to back up your company online.</div></div>`;
 if(CLOUD.conflict&&!MP.on){var k=CLOUD.conflict;return `<div class="box warn"><h3>☁️ Cloud save paused</h3><div class="m">${cloudWhy(k)} It has <b>${k.town||"a company"}, day ${k.day}, ${money(k.money)}</b> (saved ${new Date(k.t).toLocaleString()}). To keep it safe, this phone isn't syncing until you choose.</div><div class="btnrow">${btn("Keep this phone's save",1,"cloudSave(true)")}${btn("Use the cloud save",1,"save();window.title();cloudRestore()",1)}</div></div>`}
 if(MP.on)return `<div class="box"><h3>☁️ Cloud save</h3><div class="m">You're in a multiplayer world. It backs up to the server automatically under <b>${mpUser()}</b>${MP.bkOK?" (last: "+new Date(MP.bkOK).toLocaleTimeString()+")":""}${coopGuest()?". Your pockets and clothes are saved in the host's company":""}.</div></div>`;
 return `<div class="box"><h3>☁️ Cloud save</h3><div class="m">Your company backs up automatically every minute and at the end of each day, under <b>${mpUser()}</b>. On a new phone, sign in with the same account, then tap ☁️ Restore on the title screen.<br>${CLOUD.ok?"Last backup: "+new Date(CLOUD.ok).toLocaleTimeString():"No backup yet this session."}</div><div class="btnrow">${btn("☁️ Back up now",1,"cloudSave(true)",1)}${btn("Restore from cloud",1,"save();window.title();cloudRestore()")}</div></div>`}
function mpHostBtn(md){if(!mpCheckName())return;
 /* up to 3 multiplayer worlds you host: making a 4th replaces the oldest */
 var hw=mpRecent().filter(function(r){return r.host});if(hw.length>=3){var old=hw[hw.length-1];if(!confirm("You already host 3 multiplayer worlds. Remove the oldest ("+(old.town||old.code)+", day "+(old.day||1)+") to make room?"))return;try{localStorage.removeItem("pcs-mp-"+old.code);localStorage.removeItem("pcs-mpr-"+old.code)}catch(e){}}show(`<div class="box"><h2>Creating world…</h2><div class="btnrow"><button class="b" onclick="mpLeave(1)">✖ Cancel</button></div></div>`);
 buildTown(seedOf(SETSEED),{ms:SETMS,gen:SETWT||4});
 mpApi("/api/new",{mode:md,seed:TOWN_SEED,ms:SETMS,gen:SETWT||4,id:mpId(),name:mpName()}).then(function(j){
  MP.code=j.code;MP.mode=md;MP.info=j.info;MP.on=true;SAVEKEY="pcs-mp-"+j.code;fresh(TOWN_SEED);CO.ms=SETMS;CO.gen=SETWT||4;CO.mp={code:j.code,mode:md};
  if(md==="coop")CO.party={};MP.ready=true;begin();save();mpRemember();mpConnect();
  show(`<div class="box"><h2>🌐 World created</h2><p>Tell your friend this code:</p><p style="font:800 44px monospace;letter-spacing:6px;text-align:center">${j.code}</p>
  <p class="m">They open the game → 🌐 Multiplayer → type the code → Join. ${md==="coop"?"You're the host: keep the game open while they play.":""}</p><div class="btnrow">${btn("📤 Share code",1,`shareText('Join my Pest Control Town Sim world! Code: ${j.code} · '+location.origin+'/?join=${j.code}')`)}${btn("Start playing",1,"resume()",1)}${btn("✖ Cancel world",1,"mpCancelWorld()")}</div></div>`)})
 .catch(function(e){mpScreen("Couldn't create the world: "+e.message)})}
function mpJoinBtn(){if(!mpCheckName())return;var c=(document.getElementById("mpc").value||"").trim().toUpperCase();if(!/^[A-Z0-9]{5}$/.test(c)){toast("Codes are 5 letters/numbers");return}mpJoin(c)}
function mpRejoin(c){mpJoin(c)}
function mpJoin(code){show(`<div class="box"><h2>Joining ${code}…</h2><div class="btnrow"><button class="b" onclick="mpLeave(1)">✖ Cancel</button></div></div>`);
 mpApi("/api/room/"+code).then(function(j){var I=j.info;MP.code=code;MP.mode=I.mode;MP.info=I;MP.on=true;MP.ready=false;
  if(TOWN_SEED!==I.seed||MS!==I.ms||GEN!==I.gen)buildTown(I.seed,{ms:I.ms,gen:I.gen});
  var mine=I.hostId===mpId();
  if(I.mode==="versus"||mine){SAVEKEY="pcs-mp-"+code;var s=loadSave();if(s){CO=s}
   else{MP.needLoad=true;mpConnect();show(`<div class="box"><h2>Loading your company…</h2><p class="m">Checking the cloud backup for <b>${mpName()}</b>.</p><div class="btnrow"><button class="b" onclick="mpLeave(1)">✖ Cancel</button></div></div>`);return}
   MP.ready=true;begin();save();mpRemember({town:CO.town,day:CO.day});mpConnect();toast(I.mode==="versus"?"🥊 Versus world "+code+": win the town's customers!":"🤝 Your co-op company is open")}
  else{SAVEKEY="pcs-mpguest";fresh(TOWN_SEED);mpRemember({town:"",day:0});mpConnect();show(`<div class="box"><h2>Connecting…</h2><div class="btnrow"><button class="b" onclick="mpLeave(1)">✖ Cancel</button></div></div>`)}})
 .catch(function(e){MP.on=false;mpScreen(e.message==="Failed to fetch"?"Can't reach the multiplayer server. Check your internet.":e.message)})}
/* the world's cloud backup answered: carry on with your saved company, or start a new one */
function mpLoaded(d){if(MP.ready)return;var I=MP.info,mine=I.hostId===mpId(),o=null;try{o=d&&JSON.parse(d)}catch(e){}if(o&&o.v>=3)o=migrate(o);else o=null;
 if(o){CO=o;MP.ready=true;ui.classList.remove("ttl"),ui.style.display="none";begin();save();mpRemember({town:CO.town,day:CO.day});if(MP.mode==="versus")mpClaimSend();toast("☁️ Welcome back, "+mpName()+"! Your company was restored.");return}
 if(MP.mode==="versus"&&!mine){setTimeout(vsFresh,1500);return}
 fresh(TOWN_SEED);CO.ms=I.ms;CO.gen=I.gen;CO.mp={code:MP.code,mode:I.mode};if(I.mode==="coop")CO.party={};MP.ready=true;ui.classList.remove("ttl"),ui.style.display="none";begin();save();mpRemember({town:CO.town,day:CO.day})}
/* every minute (and each new day) your world save is backed up to the server under your username */
function mpBackup(){if(!MP.ready||coopGuest()||!CO)return;save();var d=JSON.stringify(CO);if(d.length<1030000)mpSend({t:"store",data:d})}
/* a new versus company starts once we know which customers the others already have */
function vsFresh(){var I=MP.info;fresh(TOWN_SEED);CO.ms=I.ms;CO.gen=I.gen;CO.mp={code:MP.code,mode:"versus"};MP.ready=true;ui.classList.remove("ttl"),ui.style.display="none";begin();save();mpRemember({town:CO.town,day:CO.day});mpClaimSend();toast("🥊 Versus world "+MP.code+": win the town's customers!")}
/* in-game Party tab */
function partyHtml(){if(!MP.on)return `<div class="box"><h3>🌐 Multiplayer</h3><p class="m">You're playing solo. Multiplayer worlds are started from the title screen.</p></div>`;
 var ps=[{id:MP.me.id,name:MP.me.name+" (you)",slot:MP.me.slot,host:MP.me.host}].concat(Object.keys(MP.peers).map(function(k){return MP.peers[k]}));
 var h=`<div class="box"><h3>🌐 ${MP.mode==="coop"?"🤝 Co-op":"🥊 Versus"} · code <span style="font-family:monospace;letter-spacing:3px">${MP.code}</span></h3><div class="btnrow">${btn("📤 Invite",1,`shareText('Join my Pest Control Town Sim world! Code: ${MP.code} · '+location.origin+'/?join=${MP.code}')`)}${btn("Leave world",1,"if(confirm('Leave this multiplayer world?')){save();mpLeave()}")}</div><div class="m">${MP.ws&&MP.ws.readyState===1?"🟢 Connected":"🔴 Reconnecting…"}</div></div>`;
 h+=`<div class="box"><h3>Players (${ps.length}/4)</h3>`+ps.map(function(p){var s=MP.mode==="versus"?(p.id===MP.me.id?{money:CO.money,rep:CO.rep,jobs:CO.stats.jobs,lvl:CO.lvl,cust:CO.cust.filter(function(c){return c.plan}).length,day:CO.day}:MP.score[p.id]):null;
  return row(`<b style="color:${hex(PCOL[p.slot||0])}">●</b> <b>${p.name}</b>${p.host?" ★ host":""}`+(s?`<br><span class="m">Lv ${s.lvl} · ⭐ ${s.rep} · ${money(s.money)} · ${s.jobs} jobs · ${s.cust} contracts · day ${s.day}</span>`:""),
  p.id!==MP.me.id?btn("📍 Find",1,`gpsPeer('${p.id}')`):"")}).join("")+`</div>`;
 h+=`<div class="box"><h3>💬 Quick chat</h3><div class="chips">`+["👋 Hi!","🙌 Nice!","🆘 Help!","🚚 Need a ride","📦 Restock time","😴 End the day?"].map(function(s){return `<button class="b" onclick="mpSend({t:'chat',s:'${s}'});toast('💬 Sent')">${s}</button>`}).join("")+`</div></div>`;
 if(MP.mode==="coop")h+=`<div class="box"><div class="m">${MP.me.host?"You're the host. Your phone runs the company: customers, money, trucks and techs. Keep the game open while friends play.":"Money, customers, trucks and the storage room are shared. Your pockets, clothes and GPS are your own. Only the host can end the day."}</div></div>`;
 else h+=`<div class="box"><div class="m">Each player runs their own company. A house can only be one company's customer, so grab the good ones first!</div></div>`;
 return h}
function gpsPeer(id){var q=MP.peers[id];if(!q)return;CO.wpP=[q.tx,q.tz];resume();toast("📍 Showing "+q.name+" on your map")}

/* ---------- 🐞 bug reports (show up on the owner's admin page) ---------- */
/* bug reports and suggestions: both go to the owner's admin page with the version and the technical log */
var BUGK="bug";
function bugHtml(){var b=BUGK==="bug";return `<div class="box"><h3>🐞 Report a bug · 💡 Suggest an idea</h3>
 <div class="seg" style="--i:${b?0:1};--n:2"><i></i><button class="${b?"on":""}" onclick="BUGK='bug';bugKeep();menu('Settings')">🐞 Bug</button><button class="${b?"":"on"}" onclick="BUGK='idea';bugKeep();menu('Settings')">💡 Suggestion</button></div>
 <div class="m">${b?"Tell us what happened and what you were doing.":"Ideas, recommendations, things you'd change or add. Anything goes."} Sent with your username and your game version <b>${BUILD}</b>${b?" plus the game's technical log":""}.</div>
 <textarea id="bugt" class="ta" maxlength="2000" placeholder="${b?"e.g. My truck disappeared after I parked at the Office":"e.g. It would be cool to have a ladder for roof jobs"}">${esc(BUGT)}</textarea>${btn(b?"Send bug report":"Send suggestion",1,"sendBug()",1)}</div>`}
var BUGT="";function bugKeep(){var e=document.getElementById("bugt");if(e)BUGT=e.value}
function sendBug(){var e=document.getElementById("bugt"),t=e&&e.value.trim();if(!t){toast(BUGK==="bug"?"Write what happened first":"Write your idea first");return}if(!mpAcct()){toast("Sign in first");return}
 var idea=BUGK==="idea";mpApi("/api/report",{tok:mpTok(),text:(idea?"💡 SUGGESTION: ":"🐞 BUG: ")+t,log:idea?"(suggestion, no log)":logReport(),build:BUILD,ch:CHANNEL}).then(function(){toast(idea?"💡 Thanks for the idea!":"🐞 Thanks! Your report was sent.");e.value="";BUGT=""}).catch(function(x){toast("Couldn't send: "+x.message)})}
/* ---------- 📰 what's new (shown once after an update) ---------- */
/* What's new lives in src/data/news.js */
/* a ?join=CODE link opens that multiplayer world */
function joinLink(){var m=location.search.match(/[?&]join=([A-Za-z0-9]{5})/);if(!m)return false;try{history.replaceState(null,"",location.pathname+location.hash)}catch(e){}var c=m[1].toUpperCase();
 show(`<div class="box"><h2>🌐 Join world ${c}?</h2><p>You were invited to a multiplayer world.</p><button class="b p w" onclick="SFX.unlock();mpJoin('${c}')">Join</button><button class="b w" onclick="window.title()">Not now</button></div>`);return true}
