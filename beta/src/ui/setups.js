/* Control setups you switch between in one tap, and the live button test screen (Settings → Button test).
   A setup is a copy of every control setting. The one in use is always the live OPT values; switching puts them away and takes out the other. */
var SUKEYS=["ctl","keyMap","keyMap2","padMap","padMapG","padMapW","whS","padDz","sens","inv","camD","thrLever","fp"];
var SULIST=[["","🔀 Auto"],["wheel","🏎️ Wheel"],["pad","🎮 Controller"],["kbm","⌨️ Keyboard & mouse"]];
function setupName(id){var x=SULIST.filter(function(q){return q[0]===(id||"")})[0];return x?x[1]:"🔀 Auto"}
function setupCopy(){var o={};SUKEYS.forEach(function(k){o[k]=OPT[k]==null?null:JSON.parse(JSON.stringify(OPT[k]))});return o}
function setupUse(id){if(!SULIST.some(function(q){return q[0]===id}))id="";if(id===(OPT.setup||""))return;OPT.setups=OPT.setups||{};OPT.setups[OPT.setup||"auto"]=setupCopy();
 var n=OPT.setups[id||"auto"];if(n)SUKEYS.forEach(function(k){if(k in n)OPT[k]=n[k]==null?null:JSON.parse(JSON.stringify(n[k]))});/* first time: start from what you have now */
 else OPT.ctl=id==="wheel"||id==="pad"?"pad":"auto";
 OPT.setup=id;CAPT=null;keys={};KH={};PADI=null;PADV=null;PADT=false;PADHV=0;if(!id||id==="kbm")PADUSE=false;saveOpt();applyAll();toast("🎛️ Controls: "+setupName(id));if(mode==="menu"&&tab==="Settings")menu("Settings")}
function setupNext(){var i=SULIST.findIndex(function(q){return q[0]===(OPT.setup||"")});setupUse(SULIST[(i+1)%SULIST.length][0])}
/* which devices the setup listens to */
function padAllowed(L){var s=OPT.setup||"";if(testOn())return L;if(WHS)return [];/* the guided wheel setup is listening */if(whTakes())L=ctlPads();if(!s)return L;if(s==="kbm")return [];return L.filter(function(p){return isWheel(p)===(s==="wheel")})}
function setupHtml(){var i=Math.max(0,SULIST.findIndex(function(q){return q[0]===(OPT.setup||"")}));
 return `<div class="box"><h3>🎛️ Control setup</h3><div class="btnrow" style="flex-wrap:wrap">${SULIST.map(function(q,j){return btn(q[1],1,`setupUse('${q[0]}')`,i===j)}).join("")}</div>
 <div class="m">${["Uses whichever you touch last.","Only listens to your steering wheel, plus the keyboard and mouse.","Only listens to your controller, plus the keyboard and mouse.","Ignores controllers and wheels."][i]} Each setup remembers its own buttons, camera and sensitivity.</div>
 <div class="btnrow" style="margin-top:6px">${btn("🧪 Test your buttons",1,"SETPG='Test';CAPT=null;ui.scrollTop=0;menu('Settings')")}</div></div>`}
["Controller","Keyboard"].forEach(function(k){var f=SETP[k];SETP[k]=function(){return setupHtml()+f()}});

/* ---------- button test: shows what every wheel, pedal, stick, button, key and mouse button does, without doing it ---------- */
var TSIG="",THOLD=0,TLAST="";
function testOn(){return mode==="menu"&&tab==="Settings"&&SETPG==="Test"&&!CAPT&&!!document.getElementById("tst")}
function testActs(b,p){if(p&&whTakes()&&isWheel(p)){b=typeof b==="number"?b<112?b:[100,102,103,101][b-112]:null;return WHACT.filter(function(a){var q=OPT.whl.b[a[0]];return q&&q.d===p.id&&q.i===b}).map(function(a){return a[1].replace(/ \(.*$/,"")}).join(" / ")}return ACTS.filter(function(a){return padOf(a.id)===b}).map(function(a){return a.n.replace(/ \(.*$/,"")}).join(" / ")}
function testSay(k){var a=ACTS.filter(function(x){return keyOf(x.id)===k||key2Of(x.id)===k}).map(function(x){return x.n});TLAST=`<b>${esc(keyName(k))}</b>: ${a.length?a.join(" / "):"not used for anything"}`;var e=document.getElementById("tkey");if(e)e.innerHTML=TLAST}
function testKey(e){e.preventDefault();if(e.repeat)return;var k=keyCode(e);if(k==="escape"){testExit();return}testSay(k)}
function testExit(){SETPG="Controller";THOLD=0;menu("Settings")}
addEventListener("wheel",function(e){if(e.deltaY&&testOn())testSay(e.deltaY<0?"wheelup":"wheeldown")},{capture:true,passive:true});
SETP.Test=function(){TSIG="";return `<div id="tst"><div class="box"><h3>🧪 Button test</h3><div class="m">Press anything: it lights up here and shows what it does. Nothing happens in the game while this page is open. To leave, tap a button above, press Esc, or hold any controller button for 3 seconds.</div></div>
 <div class="box"><h3>🎮 Wheel or controller</h3><div id="tpad" class="m">Press a button on your wheel or controller.</div></div>
 <div class="box"><h3>⌨️ Keyboard and mouse</h3><div id="tkey">${TLAST||"Press a key, click a side button or scroll."}</div></div></div>`};
function testBar(id,n){return `<div class="tsr"><span>${n}</span><span class="tsb"><i id="${id}"></i></span><b id="${id}v"></b></div>`}
function testBuild(p,S){var h=`<div class="m">${esc(p.id.slice(0,70))}${OPT.ctl==="touch"?" · ⚠️ Control type is set to Touch screen, so the game ignores it":""}</div>`;
 if(S.wheel)h+=`<div class="tsw"><div id="twh"><svg viewBox="0 0 100 100" width="96" height="96"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width="10"/><path d="M50 50H12M50 50H88M50 50V88" stroke="currentColor" stroke-width="10"/><circle cx="50" cy="50" r="13" fill="currentColor"/><path d="M45 3h10v10H45z" fill="#2f7fd0"/></svg></div></div>`;
 h+=`<h4>What the game gets</h4>`+testBar("tst0","Steering / left-right")+testBar("tst1",S.wheel?"Gas":"Forward")+testBar("tst2",S.wheel?"Brake":"Back")+testBar("tst3","Handbrake");
 h+=`<h4>Every axis (sticks, triggers, pedals)</h4>`+p.axes.map(function(v,i){return testBar("tax"+i,`Axis ${i+1}<br><span class="m" id="tan${i}"></span>`)}).join("");
 h+=`<h4>Buttons</h4><div class="tsg">${p.buttons.map(function(b,i){return `<span id="tbt${i}"><b>${padName(i)}</b><br>${testActs(i,p)||"—"}</span>`}).join("")}${S.kind==="std"?"":[112,113,114,115].map(function(i){return `<span id="tbt${i}"><b>${padName(i)}</b><br>${testActs(i,p)||"—"}</span>`}).join("")}</div>`;
 document.getElementById("tpad").innerHTML=h}
function testSet(id,from,to,txt){var e=document.getElementById(id);if(!e)return;var a=Math.max(0,Math.min(1,Math.min(from,to))),b=Math.max(0,Math.min(1,Math.max(from,to)));e.style.left=a*100+"%";e.style.width=(b-a)*100+"%";document.getElementById(id+"v").textContent=txt}
function testTick(p,dt){PADV=null;PADT=false;PADHV=0;if(!p){if(TSIG){TSIG="";document.getElementById("tpad").textContent="Press a button on your wheel or controller."}return}
 var S=padSt(p),sig=p.index+p.id+p.axes.length+"/"+p.buttons.length;if(sig!==TSIG){testBuild(p,S);TSIG=sig}
 var amt=function(id){return padAmt(p,S,padOf(id))},pc=function(v){return Math.round(v*100)+"%"},x=amt("right")-amt("left"),g=Math.max(amt("up"),amt("gas")),k=Math.max(amt("down"),amt("brake")),hb=amt("drift");if(whTakes()&&isWheel(p)){x=WHI.st;g=WHI.gas;k=WHI.brk;hb=WHI.hb}
 testSet("tst0",.5,.5+x/2,x?pc(Math.abs(x))+(x<0?" left":" right"):"centre");testSet("tst1",0,g,pc(g));testSet("tst2",0,k,pc(k));testSet("tst3",0,hb,pc(hb));
 var w=document.getElementById("twh");if(w)w.style.transform="rotate("+Math.round((p.axes[0]||0)*450)+"deg)";
 p.axes.forEach(function(v,i){var n=document.getElementById("tan"+i),ped=S.rest[i+"+"]&&!S.ok[i]||S.off[i]||ACTS.some(function(a){return padOf(a.id)==="p"+i+"+"||padOf(a.id)==="p"+i+"-"}),t=[];
  ["h"+i+"-","h"+i+"+","p"+i+"+","p"+i+"-"].forEach(function(b){var q=testActs(b,p);if(q)t.push(q)});if(whTakes()){var w=OPT.whl;[["steer","Steering"],["gas","Gas"],["brk","Brake"]].forEach(function(q){q=[w[q[0]],q[1]];if(q[0].d===p.id&&q[0].i===i&&q[0].k!=="b")t.push(q[1])})}
  if(n)n.textContent=(i===S.hat?"D-pad":S.wheel&&i===0?"Wheel":ped?"Pedal or trigger":"Stick")+(t.length?": "+t.join(" · "):": not used");
  testSet("tax"+i,i===S.hat?0:ped?0:.5,i===S.hat?0:ped?(1-v)/2:(v+1)/2,v>1.01||v<-1.01?"let go":v.toFixed(2))});
 var held=false;for(var i=0;i<116;i++){if(i===p.buttons.length&&i<112)i=112;var e=document.getElementById("tbt"+i),on=padAmt(p,S,i)>.5;if(on&&i<112)held=true;if(e&&e._on!==on){e._on=on;e.className=on?"on":""}}
 if(!held)THOLD=0;else if(!THOLD)THOLD=performance.now();if(held&&performance.now()-THOLD>3000)testExitPad(p,S)}
/* the button held to leave must be let go before it does anything */
function testExitPad(p,S){S.on={};for(var q=0;q<116;q++)if(padAmt(p,S,q)>.5){S.on[q]=1;S.on["f"+q]=1}testExit()}
var STT=settingsTab;settingsTab=function(){return STT().replace(/(<button[^>]*SETPG='Display')/,'<button class="b'+(SETPG==="Test"?" p":"")+'" onclick="SETPG=\'Test\';CAPT=null;ui.scrollTop=0;menu(\'Settings\')">🧪 Button test</button>$1')};
TABS.Settings=settingsTab;
