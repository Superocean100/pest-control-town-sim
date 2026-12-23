/* b-1.0: title screen. A camera slowly circles one of the nicer trucks parked at a shop at golden hour,
   with a column of big buttons over it. Each button opens its own page. */
var TTL=null,TTLA=0,TTLP="main";
var TTLTIPS=["Now with drifting!","Read the label!","Pre-emergents first!","Six-foot swaths!","Mind the voles!","Bring a de-icer rig!","Every chunk, a new street!","Four techs, one crew cab!","Wasps under the eaves!","Fan, cone or pin stream?","Snow season is plow season!","Ninety-ninety-one style!"];
function ttlScene(){var S=new T.Scene(),rnd=Math.random;S.background=new T.Color(0xf2c49a);S.fog=new T.Fog(0xf2c49a,30,95);
 S.add(new T.HemisphereLight(0xfff1dc,0x6a7a50,.75));var d=new T.DirectionalLight(0xffd8a8,.8);d.position.set(-30,22,18);S.add(d);
 function bx(w,h,dp,c,x,y,z,ry){var m=new T.Mesh(new T.BoxGeometry(w,h,dp),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);if(ry)m.rotation.y=ry;S.add(m);return m}
 var g=new T.Mesh(new T.CircleGeometry(120,40),new T.MeshLambertMaterial({color:0x6f9a4a}));g.rotation.x=-Math.PI/2;S.add(g);
 bx(16,.06,12,0x8c8f93,0,.03,0);for(var i=-2;i<=2;i++)bx(.12,.07,4.5,0xeeeeee,i*3.2,.05,-2.5);
 /* the company shop behind the lot */
 bx(16,4.6,7,0xd9cfb8,0,2.3,-19);bx(16.6,.5,7.6,0x3d5a80,0,4.85,-19);[-5,0,5].forEach(function(x){bx(3.4,3.2,.1,0x6b6f73,x,1.6,-15.45)});bx(6,1,.2,0xc0392b,0,3.9,-15.4);bx(16,.06,6,0x8c8f93,0,.03,-12);
 /* fence, trees, power poles and a few houses far off */
 for(var x=-20;x<=20;x+=2.5){bx(.15,1,.15,0xe8e2d2,x,.5,15);}bx(40,.12,.08,0xe8e2d2,0,.85,15);
 for(var k=0;k<34;k++){var a=k/34*Math.PI*2+rnd()*.15,r=22+rnd()*30,tx=Math.cos(a)*r,tz=Math.sin(a)*r,h=2+rnd()*3;bx(.4,h,.4,0x6b4a2b,tx,h/2,tz);bx(2.4+rnd(),2.2+rnd()*1.5,2.4+rnd(),[0x3f7a35,0x4f8a3b,0x5f9940][k%3],tx,h+1,tz)}
 for(var q=0;q<6;q++){var a2=q/6*Math.PI*2+.4,r2=40+rnd()*12;bx(7,3.5,6,[0xe7dcc8,0xb7c7d6,0xd8b89a,0xc9d4b5][q%4],Math.cos(a2)*r2,1.75,Math.sin(a2)*r2,a2);bx(7.6,.4,6.6,0x5a4636,Math.cos(a2)*r2,3.7,Math.sin(a2)*r2,a2)}
 /* the truck: a random pick from the nicer ones, with a skid */
 var picks=[["h550","s3a"],["c5500","s2b"],["r5500","s3b"],["t_d5500","s4a"],["tincan",null],["h450","s2a"],["c4500","s3a"]].filter(function(p){return TRUCKS[p[0]]&&(!p[1]||SKIDS[p[1]])}),p=picks[Math.floor(rnd()*picks.length)]||["h150",null];
 var col=PAINT[[2,3,6,7,9,10,12][Math.floor(rnd()*7)]]||PAINT[0],tm;try{tm=truckModel(p[0],col,p[1]||undefined)}catch(e){tm=truckModel("h150",col)}tm.rotation.y=.5;S.add(tm);
 var C=new T.PerspectiveCamera(42,innerWidth/innerHeight,.3,300);TTL={S:S,C:C,L:TRUCKS[p[0]].m.L||6,n:TRUCKS[p[0]].n};TTLA=rnd()*6}
function ttlRender(dt){if(!TTL)ttlScene();TTLA+=dt*.12;var C=TTL.C,R=Math.max(9,TTL.L*1.6),w=innerWidth,h=innerHeight;C.aspect=w/h;
 /* wide screens: the menu sits on the right, so frame the truck in the left part of the view */
 if(w>h*1.15&&mode==="title"&&ui.classList.contains("ttl"))C.setViewOffset(w,h,w*.2,0,w,h);else C.clearViewOffset();C.updateProjectionMatrix();
 C.position.set(Math.cos(TTLA)*R,2.6+Math.sin(TTLA*.6)*.5,Math.sin(TTLA)*R);C.lookAt(0,1.3,0);ren.render(TTL.S,C)}
function ttlShow(h){show(h);ui.classList.add("ttl");ui.scrollTop=0}
function ttlBack(){return `<button class="tb tbk" onclick="title()">◀ Back</button>`}
function ttlLogo(){var tip=TTLTIPS[Math.floor(Math.random()*TTLTIPS.length)];
 return `<div class="tlogo"><div class="tl1">PEST CONTROL</div><div class="tl2">TOWN SIM</div><div class="tsplash">${tip}</div></div>`}
function ttlFoot(){return `<div class="tfoot"><span>${BUILD}</span><span>${mpUser()?"👤 "+mpUser():"not signed in"}</span><span>Product use is simplified for gameplay. In real life, always follow the label.</span></div>`}
function ttlMain(moved){TTLP="main";var any=[1,2,3].some(function(n){return slotInfo(n)}),last=slotInfo(SLOT);
 ttlShow(moved+`<div class="tmenu">${ttlLogo()}
 ${last?`<button class="tb tbp" onclick="slotPlay(${SLOT})">▶ Continue<small>${last.town||"Company"} · Day ${last.day} · ${money(last.money)}</small></button>`:""}
 <button class="tb${last?"":" tbp"}" onclick="ttlPage('play')">🏠 ${any?"Single player":"New game"}</button>
 <button class="tb" onclick="SFX.unlock();mpScreen()">🌐 Multiplayer</button>
 <div class="trow"><button class="tb" onclick="ttlPage('set')">⚙️ Settings</button><button class="tb" onclick="ttlPage('how')">❓ How to play</button></div>
 <div class="trow"><button class="tb" onclick="newsAll()">📰 What's new</button><button class="tb" onclick="ttlPage('saves')">☁️ Saves</button></div>
 <button class="tb tbs" onclick="userScreen(title)">👤 ${mpUser()?"Account":"Sign in"}</button></div>`+ttlFoot())}
function ttlPage(p){TTLP=p;SFX.unlock();
 if(p==="play")ttlShow(`<div class="tmenu wide">${ttlBack()}<div class="tph">🏠 Your companies</div>${[1,2,3].map(function(n){var I=slotInfo(n);return `<div class="tslot${n===SLOT?" cur":""}"><div><b>Slot ${n}</b><br>${I?`${I.town||"Company"} · Day ${I.day} · ${money(I.money)} · Lv ${I.lvl||1}`:'<span class="m">Empty</span>'}</div><div class="btnrow">${I?`<button class="tb tbp sm" onclick="slotPlay(${n})">▶ Play</button>`:""}<button class="tb sm" onclick="slotNew(${n})">🆕 New world</button>${I?`<button class="tb sm" onclick="slotDel(${n});ttlPage('play')">🗑️</button>`:""}</div></div>`}).join("")}<p class="tnote">Multiplayer worlds are kept separately (up to 3 you host). Cloud saves keep one copy per slot.</p></div>`);
 else if(p==="how")ttlShow(`<div class="tmenu wide">${ttlBack()}<div class="tph">❓ How to play</div><div class="tcard"><p>Run your own pest control and lawn care company in a world that never ends. Take calls in 📋 New clients, inspect and treat pests, kill weeds, lay down pre-emergents, and manage your products, trucks and crew.</p>
  <p><b>Touch:</b> left side moves or drives · right side looks around · ACT interacts · hold TREAT to apply · 🔫 switches nozzles · 🎒 opens your pockets · 📱 Menu has jobs, stores, the field guide and settings.</p>
  <p><b>Keys:</b> WASD move, Q/R turn, F act, Space treat, E bag, M menu, 1–7 hotbar. Controllers work too. Change any key or button in Settings.</p></div></div>`);
 else if(p==="saves")ttlShow(`<div class="tmenu wide">${ttlBack()}<div class="tph">☁️ Saves & backups</div><div class="tcard">
  <button class="tb" onclick="cloudRestore()">☁️ Restore from cloud</button><button class="tb" onclick="document.getElementById('impb').style.display='block'">📥 Restore a backup code</button>
  <div id="impb" style="display:none"><textarea id="imp" class="ta" placeholder="Paste your backup code here"></textarea><div class="btnrow">${btn("Load save",1,"doImport()",1)}${btn("✖ Cancel",1,"document.getElementById('impb').style.display='none'")}</div></div>
  <p class="tnote">To make a backup code, open your company, then Menu → Settings → Account, saves & bugs.</p></div></div>`);
 else if(p==="set"){try{ttlShow(`<div class="tmenu wide">${ttlBack()}<div class="tph">⚙️ Settings</div><div class="tcard">${settingsTab()}</div></div>`)}catch(e){toast("Settings open from inside a company");title()}}}
/* settings pages call menu('Settings') to redraw: keep that on the title screen */
(function(){var M0=window.menu;window.menu=function(t){if(mode==="title"&&t==="Settings"){ttlPage("set");return}return M0.apply(this,arguments)}})();
