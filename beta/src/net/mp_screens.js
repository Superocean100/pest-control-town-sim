/* Multiplayer screens (split from mp.js, loads after it) */
/* ---------- screens ---------- */
function mpScreen(err){mode="title";var nm=mpName(),rec=mpRecent();
 show(`<div class="box setup"><h2>🌐 Multiplayer</h2><p class="m">Up to 4 players. Everyone needs the game open with an internet connection.</p>${err?`<p style="color:#e0533d"><b>${err}</b></p>`:""}
 <div class="row"><span>Playing as <b>${nm}</b><br><span class="m">Your stuff in every world is saved under this username.</span></span>${btn("Account",1,"userScreen(mpScreen)")}</div>
 <h3>Join a friend</h3><div class="btnrow"><input id="mpc" class="ta" style="height:44px;font:20px monospace;text-transform:uppercase" maxlength="5" placeholder="CODE">${btn("Join",1,"mpJoinBtn()",1)}</div>
 <h3>Host a new world</h3><div class="seg">${btn("🤝 Co-op: one shared company",1,"mpHostBtn('coop')",1)}${btn("🥊 Versus: everyone runs their own company",1,"mpHostBtn('versus')")}</div>
 <div class="m">Town &amp; city size for a new world: <b>${SETMS}×</b> <input type="range" min="1" max="10" value="${SETMS}" style="width:50%" oninput="SETMS=+this.value;mpSaveName();mpScreen()"></div>${SETMS>5?`<div class="m" style="color:#e0a030">⚠️ Above 5× big cities may lag on older phones.</div>`:""}
 <p class="m">Co-op: the host's phone runs the company and keeps the save, so the host has to be playing for others to join. Each player has their own pockets and clothes. Versus: everyone's company is saved on their own phone; you compete for the same customers.</p>
 ${rec.length?`<h3>Your worlds</h3>`+rec.map(function(r){return row(`<b>${r.code}</b> · ${r.mode==="coop"?"🤝 Co-op":"🥊 Versus"}${r.host?" (host)":""}<br><span class="m">${r.town||""}${r.day?" · day "+r.day:""}</span>`,btn("Play",1,`mpRejoin('${r.code}')`,1))}).join(""):""}
 <button class="b w" onclick="window.title()">Back</button></div>`)}
function mpSaveName(){}
function mpRecent(){var o=[];try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf("pcs-mpr-")===0){var r=JSON.parse(localStorage.getItem(k));if(r)o.push(r)}}}catch(e){}return o.sort(function(a,b){return (b.t||0)-(a.t||0)})}
function mpRemember(extra){var r={code:MP.code,mode:MP.mode,host:!!(MP.me&&MP.me.host),town:CO&&CO.town,day:CO&&CO.day,t:Date.now()};for(var k in extra)r[k]=extra[k];try{localStorage.setItem("pcs-mpr-"+MP.code,JSON.stringify(r))}catch(e){}}
function mpCheckName(){if(!mpAcct()){toast("Sign in first");return false}return true}
