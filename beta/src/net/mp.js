/* Multiplayer: up to 4 players in one town.
   CO-OP: one shared company. The host's phone runs the company and keeps the save; other players send
   their actions to the host and get the company state back. Each player keeps their own pockets, clothes and GPS.
   VERSUS: everyone runs their own company in the same town and competes for the same customers.
   The server (server/ folder, Cloudflare Worker) only passes messages between phones. */
var MP_URL=/^pest-control-sim(-beta)?\.pest-control-mp\.workers\.dev$/.test(location.hostname)?location.origin:"https://pest-control-mp.pest-control-mp.workers.dev";/* the multiplayer server address, set once it is deployed (see server/README.md) */
var MP={on:false,mode:null,code:null,info:null,me:null,ws:null,peers:{},exec:false,toasts:[],rid:1,waiting:{},dirty:false,snapT:0,posT:0,lastPos:"",
 retry:0,sig:"",claims:{},score:{},hostOn:false,ready:false};
var PERS=["inv","wear","closet","hand","pp","tut","_tutT","wp"];
var PCOL=[0xf2a900,0x4aa3ff,0xe0533d,0x9a5cd0];
function mpUrl(){try{return localStorage.getItem("pcs-mpurl")||MP_URL}catch(e){return MP_URL}}
/* Your account (signed in on the game's start page) is your identity: multiplayer stuff and cloud saves are kept under it. */
function mpTok(){var m=document.cookie.match(/(?:^|; )pcsauth=([^;]+)/);return m?m[1]:""}
function mpAcct(){var t=mpTok();if(!t)return null;try{var o=JSON.parse(atob(t.split(".")[0].replace(/-/g,"+").replace(/_/g,"/")));return o&&o.u?o:null}catch(e){return null}}
function mpUser(){var a=mpAcct();return a?(a.n||a.u):""}
function oldPid(){try{return localStorage.getItem("pcs-pid")||""}catch(e){return ""}}
function mpId(){var a=mpAcct();if(a)return "u:"+a.u;var u="";var i=null;try{i=localStorage.getItem("pcs-pid")}catch(e){}if(!i){i="p"+Math.random().toString(36).slice(2,10)+Date.now().toString(36);try{localStorage.setItem("pcs-pid",i)}catch(e){}}return i}
function mpName(){var u=mpUser();if(u)return u;try{return localStorage.getItem("pcs-name")||""}catch(e){return ""}}
function coopGuest(){return MP.on&&MP.mode==="coop"&&MP.me&&!MP.me.host}
function coopHost(){return MP.on&&MP.mode==="coop"&&MP.me&&MP.me.host}
function mpHostId(){return MP.info&&MP.info.hostId}
function persOf(o){var p={};PERS.forEach(function(k){p[k]=o[k]});return p}
function shared(o){var s={};for(var k in o)if(PERS.indexOf(k)<0&&k!=="party")s[k]=o[k];return s}

/* ---------- connection ---------- */
function mpApi(path,body){if(!mpUrl())return Promise.reject(new Error("The multiplayer server isn't set up yet."));return fetch(mpUrl()+path,body?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}:{}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||("HTTP "+r.status));return j})})}
function mpConnect(){var u=mpUrl().replace(/^http/,"ws")+"/api/ws/"+MP.code+"?id="+encodeURIComponent(mpId())+"&name="+encodeURIComponent(mpName()||"Player")+"&tok="+encodeURIComponent(mpTok());
 var ws;try{ws=new WebSocket(u)}catch(e){toast("Can't reach the multiplayer server");return}MP.ws=ws;
 ws.onopen=function(){MP.retry=0;MP.lastMsg=Date.now();logEv("mp open "+MP.code)};
 ws.onmessage=function(e){MP.lastMsg=Date.now();var m;try{m=JSON.parse(e.data)}catch(x){return}try{mpMsg(m)}catch(x){logEv("mp msg "+m.t+" "+x.message)}};
 ws.onclose=function(e){if(MP.ws!==ws)return;MP.ws=null;if(!MP.on)return;if(!MP.me&&!MP.ready){MP.on=false;SAVEKEY=soloKey();mpScreen("Couldn't join. Check the world code, and that you're still signed in (Settings → Account).");return}logEv("mp closed "+e.code);if(e.code===4000)return;
  MP.retry++;if(MP.retry===1)toast("📶 Connection lost. Reconnecting…");setTimeout(function(){if(MP.on&&!MP.ws)mpConnect()},Math.min(10000,1000*MP.retry))}}
/* a phone can lose its connection without being told (Wi-Fi to cellular, waking from sleep): the socket still looks open but nothing
   arrives. Ping the server every 10 s (it answers "pong"); after 25 s of silence drop that socket and connect again. */
function mpBeat(){if(!MP.on||!MP.ws)return;var now=Date.now(),ws=MP.ws;
 if(ws.readyState===1&&now-(MP.pingT||0)>10000){MP.pingT=now;try{ws.send('{"t":"ping"}')}catch(e){}}
 if((ws.readyState===1||ws.readyState===2)&&MP.lastMsg&&now-MP.lastMsg>25000){logEv("mp silent "+Math.round((now-MP.lastMsg)/1000)+"s, reconnecting");MP.lastMsg=now;
  ws.onclose=ws.onmessage=ws.onerror=null;try{ws.close()}catch(e){}MP.ws=null;MP.retry++;if(MP.retry===1)toast("📶 Connection lost. Reconnecting…");setTimeout(function(){if(MP.on&&!MP.ws)mpConnect()},500)}}
setInterval(mpBeat,2000);document.addEventListener("visibilitychange",function(){if(!document.hidden)mpBeat()});
function mpSend(m){if(MP.ws&&MP.ws.readyState===1){MP.ws.send(JSON.stringify(m));return true}return false}
/* changed your mind on the World created screen: leave, and forget the world so it isn't listed under Your worlds */
function mpCancelWorld(){if(!confirm("Cancel this world? It won't be saved or listed under Your worlds."))return;var c=MP.code;CO=null;mode="title";try{localStorage.removeItem("pcs-mp-"+c);localStorage.removeItem("pcs-mpr-"+c)}catch(e){}mpLeave(1)}
function mpLeave(nosave){if(!nosave)save();/* keep the world's own save, then drop it so the reload can't write it over the solo company */
 CO=null;mode="title";MP.on=false;if(MP.ws){try{MP.ws.close()}catch(e){}}MP.ws=null;for(var k in MP.peers)rmPeer(k);MP.peers={};SAVEKEY=soloKey();location.reload()}

/* ---------- messages ---------- */
function mpMsg(m){
 if(m.t==="info"){MP.info=m.info;MP.me=m.you;MP.peers={};m.players.forEach(function(p){if(p.id!==MP.me.id)addPeer(p)});MP.hostOn=MP.me.host||!!MP.peers[mpHostId()];
  if(coopGuest()){if(MP.hostOn)mpSend({t:"hello",to:mpHostId(),old:oldPid()});else if(!MP.ready)mpWait()}
  if(MP.ready&&MP.mode==="versus")mpClaimSend();if(MP.needLoad){MP.needLoad=false;mpSend({t:"load"});MP.loadT=setTimeout(function(){mpLoaded(null)},8000)}return}
 if(m.t==="join"){addPeer(m.p);toast("👋 "+m.p.name+" joined");if(m.p.id===mpHostId()){MP.hostOn=true;if(coopGuest())mpSend({t:"hello",to:mpHostId(),old:oldPid()})}
  if(coopHost())MP.dirty=true;if(MP.mode==="versus")mpClaimSend();MP.posT=0;return}
 /* a player who reconnects gets a "join" for the new connection, and the server's "leave" for the old one can arrive after it:
    only let someone go if nothing more comes from them for a few seconds */
 if(m.t==="leave"){var p=MP.peers[m.id];if(p){p.gone=Date.now();setTimeout(function(){var q=MP.peers[m.id];if(q&&q.gone&&Date.now()-q.gone>=3500)mpGone(m.id)},3600)}else if(m.id===mpHostId())mpGone(m.id);return}
 if(m.from&&MP.peers[m.from]){MP.peers[m.from].gone=0;MP.peers[m.from].heard=Date.now()}
 if(m.t==="p"){var q=MP.peers[m.from];if(q)peerPos(q,m);return}
 if(m.t==="claim"){MP.claims[m.from]=m.lots||[];MP.score[m.from]=m.s;if(typeof mpSettle==="function")mpSettle(m.from,m);return}
 if(m.t==="saved"){clearTimeout(MP.loadT);mpLoaded(m.data);return}
 if(m.t==="stored"){MP.bkOK=Date.now();return}
 if(m.t==="chat"){var q2=MP.peers[m.from];toast("💬 <b>"+(q2?q2.name:"?")+":</b> "+String(m.s).replace(/</g,"&lt;"));return}
 /* co-op, host side */
 if(coopHost()){
  if(m.t==="hello"){CO.party=CO.party||{};if(!CO.party[m.from]&&m.old&&CO.party[m.old]){CO.party[m.from]=CO.party[m.old];delete CO.party[m.old]}var pr=CO.party[m.from];if(!pr){pr=starterPers();CO.party[m.from]=pr}pr.name=(MP.peers[m.from]||{}).name;
   mpSend({t:"snap",to:m.from,full:1,co:shared(CO),pers:persOf(pr)});return}
  if(m.t==="call"){mpExec(m);return}
  if(m.t==="pers"){CO.party=CO.party||{};var pp=CO.party[m.from]||{};PERS.forEach(function(k){if(k in m.pers)pp[k]=m.pers[k]});pp.name=(MP.peers[m.from]||{}).name;CO.party[m.from]=pp;return}}
 /* co-op, guest side */
 if(coopGuest()){
  if(m.t==="snap"){mpApply(m);return}
  if(m.t==="ret"){var w=MP.waiting[m.rid];delete MP.waiting[m.rid];if(m.pers)PERS.forEach(function(k){if(k in m.pers&&k!=="pp"&&k!=="tut"&&k!=="_tutT")CO[k]=m.pers[k]});
   (m.toasts||[]).forEach(function(s){if(s.indexOf("✅")!==0)toast(s)});if(m.sfx)SFX.play(m.sfx);resizeInv();rebar();if(mode==="menu"&&!MG&&w)menu(tab);return}
  if(m.t==="news"){toast(m.s);if(m.sfx)SFX.play(m.sfx);return}}}

/* ---------- co-op: host runs guests' actions ---------- */
var MP_FNS=["buyProd","buyTool","buyCloth","buyShelf","buyBase","buyLic","equip","buyTruck","paintTruck","buyLot","paintLot","hire","fire","train","acc","acceptCall","runAds","loan","mechFix","mechAll","mechAutoSet","tuneUp","truckFixed","invMove","topUp","mpClear","mpWrong","mpDrive"];
function starterPers(){var p={wear:{top:"tee",legs:"jeans",belt:"nobelt",back:"noback",head:"cap",feet:"sneak"},closet:{tee:1,jeans:1,nobelt:1,noback:1,cap:1,sneak:1},
 inv:{hot:[{k:"B",u:100},{t:1,k:"flash"}],pk:[null,null]},hand:0,pp:null,tut:-1,_tutT:0,wp:null};return p}
/* calls, leads and candidates are picked by their place in a list, and the host's list can differ from the guest's
   (two players tapping at once, or a list that changed since the guest's last update): send the item's id and find it again on the host */
var MP_KEYED={acceptCall:"calls",acc:"leads",hire:"cands"};
function mpExec(m){if(MP_FNS.indexOf(m.fn)<0||typeof window[m.fn]!=="function")return;
 if(m.key!=null&&MP_KEYED[m.fn]){var kl=CO[MP_KEYED[m.fn]]||[],ki=kl.findIndex(function(x){return x&&x.id===m.key});
  if(ki<0){mpSend({t:"ret",to:m.from,rid:m.rid,toasts:[m.fn==="hire"?"👷 Someone already hired that tech":"📋 Someone already took that one"]});MP.dirty=true;return}m.args=[ki].concat((m.args||[]).slice(1))}var keep=persOf(CO),pr=CO.party&&CO.party[m.from]||starterPers();
 PERS.forEach(function(k){CO[k]=m.pers&&k in m.pers?m.pers[k]:pr[k]});ensurePers(CO);var ox=pl.position.x,oz=pl.position.z;if(m.pos){pl.position.x=m.pos[0];pl.position.z=m.pos[1]}
 MP.exec=true;MP.toasts=[];MP.sfx=null;MP.who=m.from;try{window[m.fn].apply(null,m.args||[])}catch(e){logEv("mp exec "+m.fn+" "+e.message)}MP.exec=false;MP.who=null;
 var back=persOf(CO);PERS.forEach(function(k){CO[k]=keep[k]});pl.position.x=ox;pl.position.z=oz;
 CO.party=CO.party||{};back.name=(MP.peers[m.from]||{}).name;CO.party[m.from]=back;
 mpSend({t:"ret",to:m.from,rid:m.rid,pers:back,toasts:MP.toasts,sfx:MP.sfx});resizeInv();rebar();MP.dirty=true;save()}
function ensurePers(o){o.wear=o.wear||{top:"tee",legs:"jeans",belt:"nobelt",back:"noback",head:"cap",feet:"sneak"};o.closet=o.closet||{tee:1,jeans:1,nobelt:1,noback:1,cap:1,sneak:1};o.inv=o.inv||{hot:[],pk:[]};o.hand=o.hand||0}
/* guests: company actions go to the host */
function mpCall(fn,args){if(!MP.hostOn){toast("The host is offline. Company actions wait until they're back.");return}
 var rid=MP.rid++,key=null;if(MP_KEYED[fn]){var it=(CO[MP_KEYED[fn]]||[])[args[0]];if(!it){toast("📋 That one is gone already");return}key=it.id}
 MP.waiting[rid]=1;mpSend({t:"call",to:mpHostId(),fn:fn,args:args,key:key,rid:rid,pers:persOf(CO),pos:[pl.position.x,pl.position.z]})}
function mpWrapAll(){MP_FNS.concat(["endDay"]).forEach(function(n){var f=window[n];if(typeof f!=="function"||f._mp)return;
 var w=function(){if(coopGuest()&&!MP.exec){if(n==="endDay"){toast("Only the host can end the day");return}mpCall(n,[].slice.call(arguments));return}return f.apply(this,arguments)};w._mp=1;window[n]=w})}
/* a guest cleared a hotspot: the host applies it to the company */
function mpClear(cid,idx,k,ns){var c=custById(cid);if(!c||!c.job||!c.job.list[idx]||c.job.list[idx].done)return;var it=c.job.list[idx],s=spots.find(function(x){return x.it===it});
 if(!s){s={c:cid,it:it,p:it.p,n:it.n,x:it.x,z:it.z,done:false,pe:[],m:{visible:true},g:new T.Group(),zone:!!PE[it.p].zone};}
 s.ns=ns;var _sel=s;clearSpot(_sel,k,true)}
function mpWrong(cid){var c=custById(cid);if(c){c.wrong++;c.sat=Math.max(0,c.sat-4)}}
/* state from the host */
function jobSig(){return CO.cust.filter(function(c){return due(c)&&!c.done}).map(function(c){return c.id+":"+(c.job?c.job.day+c.job.list.map(function(i){return i.done?1:0}).join(""):"-")}).join("|")}
function mpApply(m){var sidx=spots.map(function(x){var c=custById(x.c);return c&&c.job?c.job.list.indexOf(x.it):-1}),oldI={};
 CO.cust.forEach(function(c){if(c.job)oldI[c.id+"/"+c.job.day]=c.job.list.map(function(i){return i.i?1:0})});var mine=persOf(CO),drvT=drv,keepF=drv>=0&&CO.fleet[drv]?{x:CO.fleet[drv].x,z:CO.fleet[drv].z,h:CO.fleet[drv].h}:null,day0=CO.day,nf0=CO.fleet.length,paints=CO.fleet.map(function(f){return f.paint+f.t+(isCar(f.t)?carLook(f):"")});
 var s=m.co;for(var k in s)CO[k]=s[k];if(m.full&&m.pers){PERS.forEach(function(k){CO[k]=m.pers[k]})}else PERS.forEach(function(k){CO[k]=mine[k]});ensure(CO);ensurePers(CO);needLots();CO.tut=-1;
 CO.cust.forEach(function(c){var o=c.job&&oldI[c.id+"/"+c.job.day];if(o)c.job.list.forEach(function(i,j){if(o[j])i.i=1})});
 spots.forEach(function(x,j){var c=custById(x.c);if(c&&c.job&&sidx[j]>=0&&c.job.list[sidx[j]])x.it=c.job.list[sidx[j]]});
 if(keepF&&CO.fleet[drvT]){CO.fleet[drvT].x=keepF.x;CO.fleet[drvT].z=keepF.z;CO.fleet[drvT].h=keepF.h}
 if(!MP.ready){MP.ready=true;ui.classList.remove("ttl"),ui.style.display="none";begin();toast("🤝 Joined "+(MP.info.hostName||"the host")+"'s company");return}
 if(CO.fleet.length!==nf0||CO.fleet.some(function(f,i){return paints[i]!==f.paint+f.t+(isCar(f.t)?carLook(f):"")})){clearFleet();CO.fleet.forEach(function(f,i){mkFleet(i)})}
 else CO.fleet.forEach(function(f,i){if(i===drv||peerDriving(i))return;var g=FL[i];if(g){g.position.set(f.x,0,f.z);g.rotation.y=f.h}});
 fleetMarks();updateBaseSigns();resizeInv();
 var sg=jobSig();if(sg!==MP.sig){MP.sig=sg;spawn();spots.forEach(function(s2){if(s2.i)inspectLook(s2)})}
 if(CO.day!==day0)toast("🌅 Day "+CO.day+" · "+SEAS[season()].e+" "+SEAS[season()].n+" · "+EVT[CO.evt].n)}
function mpWait(){show(`<div class="box"><h2>⏳ Waiting for the host</h2><p>${MP.info.hostName||"The host"} runs this co-op company on their phone. As soon as they open the game, you'll join.</p><p class="m">World code: <b>${MP.code}</b></p><button class="b w" onclick="mpLeave()">Leave</button></div>`)}

/* ---------- versus: claimed customers and scores ---------- */
function mpClaimSend(){if(!MP.on||MP.mode!=="versus"||!CO)return;var lots=CO.cust.map(function(c){return c.lot}).concat(CO.calls.map(function(c){return c.lot}),CO.leads.map(function(c){return c.lot}),Object.keys(CO.owned).map(Number));
 mpSend({t:"claim",lots:lots,cu:CO.cust.filter(function(c){return !c.emg}).map(function(c){return c.lot}).concat(Object.keys(CO.owned).map(Number)),s:{money:Math.round(CO.money),rep:CO.rep,jobs:CO.stats.jobs,lvl:CO.lvl,cust:CO.cust.filter(function(c){return c.plan}).length,day:CO.day}})}
function mpClaimed(){var o={};if(!MP.on||MP.mode!=="versus")return o;for(var id in MP.claims)if(MP.peers[id])MP.claims[id].forEach(function(l){o[l]=id});return o}

/* ---------- other players in the world ---------- */
function nameTag(s,c){var cv=document.createElement("canvas");cv.width=256;cv.height=64;var g=cv.getContext("2d");g.fillStyle="rgba(0,0,0,.55)";g.fillRect(0,8,256,48);g.fillStyle=hex(c);g.fillRect(0,8,12,48);
 g.font="bold 34px sans-serif";g.fillStyle="#fff";g.textAlign="center";g.fillText(s,134,44);var sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),depthTest:false}));sp.scale.set(2.6,.65,1);sp.renderOrder=5;return sp}
function addPeer(p){if(MP.peers[p.id])rmPeer(p.id);var c=PCOL[p.slot||0],g=new T.Group();box(.7,.9,.4,c,0,1.2,0,g);box(.3,.8,.3,0x2a3a5a,-.2,.4,0,g);box(.3,.8,.3,0x2a3a5a,.2,.4,0,g);box(.5,.5,.5,0xe0b090,0,1.85,0,g);box(.6,.18,.6,c,0,2.15,0,g);
 var tag=nameTag(p.name+(p.host?" ★":""),c);tag.position.y=2.9;g.add(tag);g.visible=false;sc.add(g);MP.peers[p.id]={id:p.id,name:p.name,slot:p.slot,host:p.host,g:g,tx:0,tz:0,r:0,d:-1,t:null,seen:0}}
function mpGone(id){var p=MP.peers[id];if(p){MP.lost=MP.lost||{};MP.lost[id]={name:p.name,t:Date.now()};toast("👋 "+p.name+" left");rmPeer(id)}if(id===mpHostId()){MP.hostOn=false;if(coopGuest())toast("The host left. Their phone runs the company, so wait for them to come back.")}}
function rmPeer(id){var p=MP.peers[id];if(!p)return;sc.remove(p.g);if(p.t)sc.remove(p.t);delete MP.peers[id];delete MP.claims[id]}
function peerDriving(i){for(var k in MP.peers)if(MP.peers[k].d===i)return true;return false}
function peerPos(q,m){q.tx=m.x;q.tz=m.z;q.r=m.r;q.d=m.d;q.rd=m.rd;q.seen=performance.now();if(!q.g.visible){q.g.position.set(m.x,0,m.z);q.g.visible=true}
 if(MP.mode==="coop"){if(m.d>=0&&FL[m.d]&&m.d!==drv){var f=CO.fleet[m.d];if(f){f.x=m.x;f.z=m.z;f.h=m.h}FL[m.d].position.set(m.x,0,m.z);FL[m.d].rotation.y=m.h}}
 else{if(m.d>=0){if(!q.t||q.tt!==m.tt+m.pc+(m.sk||"")){if(q.t)sc.remove(q.t);q.t=truckModel(TRUCKS[m.tt]?m.tt:(TRUCK_OLD[m.tt]||"rancher"),PAINT[m.pc]||0xffffff,m.sk?m.sk:undefined);sc.add(q.t);q.t.add(nameTag(q.name,PCOL[q.slot||0]));q.t.children[q.t.children.length-1].position.y=4.4;q.tt=m.tt+m.pc+(m.sk||"")}
  q.t.visible=true;q.t.position.set(m.x,0,m.z);q.t.rotation.y=m.h}else if(q.t)q.t.visible=false}}
function peersTick(dt){for(var k in MP.peers){var q=MP.peers[k],g=q.g;if(performance.now()-q.seen>8000){g.visible=false;if(q.t)q.t.visible=false;continue}
 g.visible=q.d<0&&!q.rd;if(q.d>=0||q.rd)continue;var dx=q.tx-g.position.x,dz=q.tz-g.position.z,dd=Math.hypot(dx,dz);if(dd>20){g.position.set(q.tx,0,q.tz)}else{g.position.x+=dx*Math.min(1,dt*8);g.position.z+=dz*Math.min(1,dt*8)}
 g.rotation.y=q.r;var w=Math.min(1,dd*2);g.children[1].rotation.x=Math.sin(performance.now()/90)*.7*w;g.children[2].rotation.x=-Math.sin(performance.now()/90)*.7*w}}

/* ---------- connection light: you first, then each friend ----------
   green = fine, yellow = quiet for a while, red = reconnecting or gone. Everyone sends at least one message every 2 seconds or so. */
function mpLights(){var now=Date.now(),o=[],open=MP.ws&&MP.ws.readyState===1,quiet=MP.lastMsg?now-MP.lastMsg:0;
 o.push({me:1,name:"You",s:!open?2:quiet>14000?1:0,w:!open?"reconnecting":quiet>14000?"weak signal":""});
 if(open)for(var id in MP.peers){var p=MP.peers[id],q=now-(p.heard||(p.heard=now));o.push({name:p.name,s:p.gone||q>12000?2:q>6000?1:0,w:p.gone||q>12000?"reconnecting":q>6000?"weak signal":""})}
 for(var k in MP.lost||{}){if(MP.peers[k]||now-MP.lost[k].t>30000){delete MP.lost[k];continue}if(open)o.push({name:MP.lost[k].name,s:2,w:"left or lost connection"})}return o}
function mpLightHtml(){if(!MP.on)return "";return "<br><small class='mpl'>"+mpLights().map(function(l){return ["🟢","🟡","🔴"][l.s]+" "+esc(l.name)+(l.w?" ("+l.w+")":"")}).join(" · ")+"</small>"}

/* ---------- every frame ---------- */
function mpTick(dt){if(!MP.on)return;peersTick(dt);if(!MP.ready||!CO)return;
 MP.posT-=dt;if(MP.posT<=0){var f=drv>=0?CO.fleet[drv]:null,m={t:"p",x:+pl.position.x.toFixed(2),z:+pl.position.z.toFixed(2),r:+pl.rotation.y.toFixed(2),d:drv,rd:RIDE>=0?1:0,h:f?+f.h.toFixed(2):0,lk:lookStr(),tt:f?f.t:"",pc:f?f.paint:0,sk:f&&isCar(f.t)?carLook(f):f&&skidOK(f.t)?(skidOf(f)||"none"):""},s=JSON.stringify(m);
  if(s!==MP.lastPos||MP.posT<-2){mpSend(m);MP.lastPos=s;MP.posT=.16}else MP.posT=Math.max(MP.posT,-2.1)}
 if(coopHost()){MP.snapT-=dt;if((MP.dirty&&MP.snapT<3)||MP.snapT<=0){MP.dirty=false;MP.snapT=4;if(Object.keys(MP.peers).length)mpSend({t:"snap",co:shared(CO)})}}
 if(coopGuest()){MP.snapT-=dt;if(MP.snapT<=0){MP.snapT=8;mpSend({t:"pers",to:mpHostId(),pers:persOf(CO)})}if(CO.t>WORKEND)CO.t=WORKEND}
 MP.bkT=(MP.bkT==null?20:MP.bkT)-dt;if(MP.bkT<=0||MP.bkDay!==CO.day){MP.bkT=60;MP.bkDay=CO.day;mpBackup()}
 if(MP.mode==="versus"){MP.claimT=(MP.claimT||0)-dt;if(MP.claimT<=0){MP.claimT=5;mpClaimSend()}}}
/* big moments the host shares with everyone in co-op */
function mpNews(s,sfx){if(coopHost()&&!MP.exec)mpSend({t:"news",s:s,sfx:sfx})}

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
