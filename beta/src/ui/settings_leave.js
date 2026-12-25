/* Leaving the game (split from settings.js, loads after it) */
/* ---------- leaving the game ---------- */
function exitTo(){CO=null;mode="title";SAVEKEY=soloKey();location.reload()}
function exitNoSave(){if(!confirm("Exit without saving? Anything since the last autosave is lost."))return;if(typeof MP!=="undefined"&&MP.on){mpLeave(1);return}exitTo()}
function exitWorld(){if(!(typeof MP!=="undefined"&&MP.on))return;if(!confirm("Leave this multiplayer world? You can rejoin it from 🌐 Multiplayer → Your worlds."))return;mpLeave()}
SETP.Exit=function(){var mp=typeof MP!=="undefined"&&MP.on,guest=mp&&typeof coopGuest==="function"&&coopGuest();
 var R=function(t,d,b){return `<div class="row"><span><b>${t}</b><br><span class="m">${d}</span></span><span>${b}</span></div>`};
 return `<div class="box"><h3>🚪 Exit</h3><div class="m">Your game also saves by itself every minute and at the end of each day.</div>
 ${R("💾 Save and exit","Saves "+(mp?(guest?"your pockets and clothes with the host":"this world"):"your company"+(typeof CLOUD!=="undefined"&&CLOUD.live&&mpAcct()?", syncs it with your cloud save":""))+", then goes to the title screen.",btn("Save and exit",1,"exitSave()",1))}
 ${R("🚪 Exit game","Goes to the title screen without saving first.",btn("Exit game",1,"exitNoSave()"))}
 ${R("🌐 Exit world",mp?"Leave this multiplayer world. You can rejoin it later from 🌐 Multiplayer.":"Only in multiplayer worlds.",btn("Exit world",mp,"exitWorld()"))}</div>`};
function settingsTab(){if(!SETP[SETPG]||SETPG==="Exit"&&!COLIVE)SETPG="Sound";
 return `<div class="tabs sub">`+[["Sound","🔊 Sound"],["Controls","🖐️ Controls"],["Controller","🎮 Controller"],["Keyboard","⌨️ Keyboard"],["Display","🖥️ Display"],["Driving","🚚 Driving"],["Access","♿ Accessibility"],["Account","👤 Account, saves & bugs"],["Exit","🚪 Exit"]].filter(function(p){return COLIVE||p[0]!=="Exit"})
  .map(function(p){return `<button class="b${SETPG===p[0]?" p":""}" onclick="SETPG='${p[0]}';CAPT=null;ui.scrollTop=0;menu('Settings')">${p[1]}</button>`}).join("")+`</div>`
  +SETP[SETPG]()+`<div class="box">${row("Put every setting back to default",btn("Reset all settings",1,"if(confirm('Reset all settings?')){resetOpt()}"))}</div><div class="ver">Pest Control Town Sim · <b>${BUILD}</b> · ${CHANNEL==="beta"?"Beta (test build)":"Live beta"}</div>`}
function resetOpt(){var keep={};OPT=JSON.parse(OPT_DEF);saveOpt();applyAll();CAPT=null;menu("Settings")}
var OPT_DEF=JSON.stringify({rotDir:0,inCam:1,snd:1,vib:1,hints:1,vM:80,vS:100,vSp:100,vE:100,vU:100,sens:100,inv:0,camD:100,fp:0,fixStk:0,thrLever:1,drive:"real",lefty:0,hudA:100,uiS:100,lay:{},gq:"auto",draw:100,fps:0,fcap:0,save30:0,clock24:0,mmFollow:1,mmSpan:160,ctl:"auto",padDz:18,whS:200,padMap:null,padMapG:null,padMapW:null,setup:"",setups:null,keyMap:null,keyMap2:null,calm:0,lean:1,sway:1,hills:1,slosh:1,assist:"auto",engS:"gears",shake:1,parkSolid:1,txtS:100,cb:0,rm:0,lang:"en",cfm:5000});
TABS._Settings=TABS.Settings;TABS.Settings=settingsTab;

