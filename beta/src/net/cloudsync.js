/* ☁️ Cloud sync for solo companies.
   The cloud copy is replaced without asking only when it is an older copy of this same game. Otherwise (another
   company, a cloud copy that is further ahead, or one saved from another phone since this one last synced) nothing
   is replaced until the player picks which save to keep.
   Each slot remembers its last sync in "pcs-csync-N": u = account, t = server time of the copy this phone knows,
   pend = fingerprint of the last upload, in case the app closed before the answer came back. */
var CLOUD={t:0,ok:0,busy:false,day:null,live:false,checked:false,conflict:null,chain:Promise.resolve(),pending:null};
function csKey(){return "pcs-csync-"+SLOT}
function csGet(){try{var m=JSON.parse(localStorage.getItem(csKey()));if(m&&m.u===mpAcct().u)return m}catch(e){}return {}}
function csSet(t,pend){try{localStorage.setItem(csKey(),JSON.stringify({u:mpAcct().u,t:t||0,pend:pend||""}))}catch(e){}}
function csHash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return s.length+":"+h}
function csLocal(){try{return localStorage.getItem(SAVEKEY)}catch(e){return null}}
/* j = the server's answer. null when this phone's save may replace the cloud copy, else what the cloud holds */
function cloudDiff(j){var o=null;try{o=j.data&&JSON.parse(j.data)}catch(e){}if(!o||!(o.v>=3)||j.data===csLocal())return null;
 var m=csGet(),k={town:o.town,day:o.day,money:o.money,t:j.t,data:j.data},mine=m.t&&m.t===j.t||m.pend&&m.pend===csHash(j.data);
 if(o.seed!==CO.seed){k.why="other";return k}
 if((o.day||0)>CO.day){k.why="ahead";return k}
 if((m.t||m.pend)&&!mine){k.why="phone";return k}
 return null}
/* one at a time: look at the cloud copy, then replace it if that is safe (or if force is the copy the player agreed to replace) */
function cloudPut(force){var run=function(){if(!mpAcct()||!CO||MP.on||!CLOUD.live)return "off";save();var d=csLocal(),slot=cloudSlot();if(!d)return "off";
  return mpApi("/api/cloud/load",{tok:mpTok(),slot:slot}).then(function(j){
   if(j.t!==force){var k=cloudDiff(j);if(k){CLOUD.conflict=k;return "ask"}}
   CLOUD.conflict=null;if(j.data===d){csSet(j.t);CLOUD.ok=Date.now();return "ok"}
   csSet(j.t,csHash(d));/* this copy was checked just now, or the player chose to replace it */
   return mpApi("/api/cloud/save",{tok:mpTok(),slot:slot,data:d}).then(function(r){csSet(r.t);CLOUD.ok=r.t;return "ok"})})};
 CLOUD.busy=true;var p=CLOUD.chain.then(run,run);CLOUD.chain=p.then(function(){},function(){}).then(function(){CLOUD.busy=false});return p}
function cloudSave(manual){if(!mpAcct()||!CO||MP.on||!CLOUD.live)return;var k=CLOUD.conflict,force;
 if(!manual&&(k||CLOUD.busy))return;
 if(k){if(!confirm("Replace the cloud save ("+(k.town||"")+", day "+k.day+", "+money(k.money)+") with this one?"))return;force=k.t}
 cloudPut(force).then(function(r){if(r==="ask")cloudWarn();if(!manual)return;if(r==="ok")toast("☁️ Saved to the cloud");if(mode==="menu"&&tab==="Settings")menu("Settings")})
 .catch(function(e){if(manual)toast("☁️ Cloud save failed: "+e.message)})}
function cloudWhy(k){return k.why==="other"?"The cloud holds a different company.":k.why==="ahead"?"The cloud save is further ahead than this phone.":"The cloud save was changed from another phone or browser."}
function cloudWarn(){var k=CLOUD.conflict;if(k)toast("☁️ "+cloudWhy(k)+" ("+(k.town||"")+", day "+k.day+") Cloud backup is paused. Save and exit will ask which one to keep.")}
function cloudTick(dt){if(MP.on||!CO||!CLOUD.live||mode==="title"||!mpAcct())return;
 if(!CLOUD.checked){CLOUD.checked=1;cloudCheck();return}if(CLOUD.checked!==2)return;
 CLOUD.t-=dt;if(CLOUD.t<=0||CLOUD.day!==CO.day){CLOUD.t=60;CLOUD.day=CO.day;cloudSave(false)}}
/* when a company opens: warn early if the cloud holds something else */
function cloudCheck(){mpApi("/api/cloud/load",{tok:mpTok(),slot:cloudSlot()}).then(function(j){if(!CO)return;CLOUD.conflict=cloudDiff(j);cloudWarn();CLOUD.checked=2}).catch(function(){CLOUD.checked=0})}

/* ---------- save and exit ---------- */
function exitSave(){if(MP.on){mpLeave();return}save();if(!CLOUD.live||!mpAcct()){exitTo();return}
 mode="menu";show(`<div class="box"><h2>☁️ Saving and syncing…</h2><p>Your company is saved on this phone. Updating your cloud save now.</p></div>`);
 var done=false,fin=function(r){if(done)return;done=true;if(r==="ask"){cloudAsk();return}csNote(r==="ok"?"☁️ Saved and synced to the cloud":r==="off"?"💾 Saved":"💾 Saved on this phone. The cloud couldn't be reached, so it will sync next time you play.");exitTo()};
 setTimeout(function(){fin("fail")},8000);cloudPut().then(fin,function(){fin("fail")})}
function cloudAsk(){var k=CLOUD.conflict,R=function(t,a,when,w,b,d,p){return `<div class="csc"><b>${t}</b><div>${a.town||"Company"} · Day ${a.day} · ${money(a.money)}</div><div class="m">Saved ${when}</div><button class="b${p?" p":""} w" onclick="cloudPick('${w}')">${b}<br><small>${d}</small></button></div>`};mode="menu";
 show(`<div class="box warn csask"><h2>☁️ Your saves are different</h2><p>${cloudWhy(k)} Which one do you want to keep?</p>
 <div class="csr">${R("📱 This phone",CO,"just now","phone","Keep this phone's save","Replaces the cloud save",1)}${R("☁️ Cloud",k,new Date(k.t).toLocaleString(),"cloud","Keep the cloud save","Replaces the save on this phone")}</div>
 <div class="btnrow"><button class="b" onclick="resume()">◀ Back to the game</button><button class="b" onclick="cloudPick('both')">Exit without syncing</button></div></div>`);ui.scrollTop=0}
function cloudPick(w){var k=CLOUD.conflict;if(!k){exitSave();return}
 if(w==="both"){save();csNote("💾 Saved on this phone. The cloud save wasn't changed.");exitTo();return}
 if(w==="cloud"){try{localStorage.setItem(SAVEKEY,k.data)}catch(e){toast("This phone is out of space, so nothing was changed");return}csSet(k.t);csNote("☁️ Now using your cloud save: day "+k.day);exitTo();return}
 show(`<div class="box"><h2>☁️ Updating your cloud save…</h2></div>`);
 var done=false,fin=function(r){if(done)return;done=true;if(r==="ask"){cloudAsk();return}csNote(r==="ok"?"☁️ Saved and synced to the cloud":"💾 Saved on this phone. The cloud couldn't be reached, so the cloud save wasn't changed.");exitTo()};
 setTimeout(function(){fin("fail")},8000);cloudPut(k.t).then(fin,function(){fin("fail")})}
/* a message to show on the title screen after the page reloads */
function csNote(s){try{sessionStorage.setItem("pcs-note",s)}catch(e){}}
setTimeout(function(){try{var s=sessionStorage.getItem("pcs-note");if(s){sessionStorage.removeItem("pcs-note");toast(s)}}catch(e){}},900);

/* ---------- restore from the title screen ---------- */
function cloudRestore(){if(!mpAcct()){toast("Sign in first");return}show(`<div class="box"><h2>☁️ Checking the cloud…</h2><div class="btnrow"><button class="b" onclick="window.title()">✖ Cancel</button></div></div>`);
 mpApi("/api/cloud/load",{tok:mpTok(),slot:cloudSlot()}).then(function(j){var o=null;try{o=j.data&&JSON.parse(j.data)}catch(e){}
  if(!o||!(o.v>=3)){show(`<div class="box"><h2>☁️ No cloud save yet</h2><p>There's no ${CHANNEL==="beta"?"beta ":""}company saved under <b>${mpUser()}</b>.</p><button class="b p w" onclick="window.title()">OK</button></div>`);return}
  show(`<div class="box"><h2>☁️ Cloud save found</h2><p><b>${o.town||""}</b> · Day ${o.day} · ${money(o.money)}<br><span class="m">Saved ${new Date(j.t).toLocaleString()}</span></p>
  ${BOOT?`<p style="color:#e0533d">This replaces the company on this phone (Day ${BOOT.day}).</p>`:""}<button class="b p w" onclick="cloudUse()">Use this save</button><button class="b w" onclick="window.title()">Cancel</button></div>`);CLOUD.pending={data:j.data,t:j.t}})
 .catch(function(e){show(`<div class="box"><h2>☁️ Couldn't reach the cloud</h2><p>${e.message}</p><button class="b p w" onclick="window.title()">OK</button></div>`)})}
function cloudUse(){try{localStorage.setItem(SAVEKEY,CLOUD.pending.data);csSet(CLOUD.pending.t)}catch(e){}CO=null;location.reload()}
