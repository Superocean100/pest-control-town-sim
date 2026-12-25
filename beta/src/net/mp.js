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

