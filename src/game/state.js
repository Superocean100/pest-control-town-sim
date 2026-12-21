/* Company state, save/load, small helpers. No rendering code in here. */
var CO,sel=null,mode="menu",tab="Map",spots=[],drv=-1,cy=0,tt=0,dragT=0,treat=false,joy=null,keys={},near=null,lastW=0,FL=[],tv=0,frame=0,TQ=[],tmr=0;
var DAY0=480,DAY1=1320,SAVEKEY="pcs6";
function rand(){return Math.random()-.5}
function season(d){return Math.floor(((d||CO.day)-1)/7)%4}
function lotKey(L){return L.u?L.u.n:L.prop}
function lotPrice(L){return L.u?L.u.price:PROP[L.prop].price}
function lotBuy(L){return L.u?L.u.buy:PROP[L.prop].buy}
function lotTitle(L){return L.u?L.u.t:PROP[L.prop].n}
function lotEmoji(L){return L.u?{food:"🍔",pet:"🐶",grocery:"🛒",clothing:"👕"}[L.u.n]:PROP[L.prop].e}
function lotDist(L){return L.dn}
function lotSvc(L){return L.u?L.u.svc:PROP[L.prop].svc}
function em(c){return lotEmoji(LOTS[c.lot])}
function custById(id){return CO.cust.find(function(x){return x.id===id})}
function isNight(){return CO.t>=1140}
function fmt(t){t=Math.floor(t);var h=Math.floor(t/60),m=t%60;return ((h+11)%12+1)+":"+(m<10?"0":"")+m+(h>=12&&h<24?"pm":"am")}
function money(n){return "$"+Math.round(n).toLocaleString()}
function svcIcons(c){return c.svc.map(function(s){return LIC[s].e}).join("")}
function satFace(s){return s>=80?"😄":s>=60?"🙂":s>=40?"😐":s>=25?"😟":"😡"}
function beltSize(){return 4+CO.eq.belt}
function capP(){return 100+50*CO.eq.tank}
function tstock(i){var s=0,st=CO.fleet[i].stock;for(var k in st)s+=st[k];return s}
function tcap(i){return TRUCKS[CO.fleet[i].t].cap}
function stockAll(k){var s=0;CO.fleet.forEach(function(f){s+=f.stock[k]||0});return s}
function useStock(k,n){CO.fleet.forEach(function(f){var t=Math.min(n,f.stock[k]||0);if(t>0){f.stock[k]-=t;n-=t}})}
function canBuyP(k){var p=PRs[k];return CO.lic[p.lic]&&CO.lvl>=p.lvl}
function prodPrice(k){var e=EVT[CO.evt];return Math.round(PRs[k].jug*(CO.deals[k]||1)*(e.sale||1))}
function toast(s){if(TQ.length&&TQ[TQ.length-1]===s)return;TQ.push(s);if(TQ.length>4)TQ.shift();if(tmr<=0)nextToast()}
function nextToast(){var e=document.getElementById("toast");if(!TQ.length){e.style.display="none";return}e.innerHTML=TQ.shift();e.style.display="block";tmr=TQ.length?1.6:2.4}
function toastTick(dt){if(tmr>0){tmr-=dt;if(tmr<=0)nextToast()}}
function newSeed(){return (Math.random()*1e9)|0}

function fresh(seed){
 var s=slot(0);
 CO={v:3,seed:seed,town:TOWN_NAME,day:1,t:DAY0,money:600,rep:50,nid:1,xp:0,lvl:1,
  lic:{pest:1,termite:1},belt:["B","P","WF","T"],pack:{B:100,P:100,WF:100,T:100},eq:{pow:0,tank:0,belt:0,boots:0},
  cust:[],leads:[],calls:[],staff:[],cands:[],owned:{},debt:0,evt:0,ads:0,deals:{},wp:null,emg:null,
  stats:{jobs:0,earned:0,perfect:0,spots:0,pre:0,emg:0,night:0,earnDay:0},ach:{},goals:[],tut:0,_tutT:0,
  rival:{n:R(RIVALS),rep:45,cust:14},
  fleet:[{t:"pickup",paint:0,stock:{B:200,P:100,WF:100,T:100,GB:100},x:s[0],z:s[1],h:slotH()}],
  pp:lw(HQ,-14,PROP.hq.fl[1]/2+12),news:[]};
 /* three starter customers, nearest to HQ first */
 var order=LOTS.map(function(L,i){return i}).sort(function(a,b){return Math.hypot(LOTS[a].x-HQ.x,LOTS[a].z-HQ.z)-Math.hypot(LOTS[b].x-HQ.x,LOTS[b].z-HQ.z)});
 var n=0;for(var i=0;i<order.length&&n<3;i++){var sv=pickSvcs(LOTS[order[i]]);if(!sv||LOTS[order[i]].u&&n===0)continue;var c=mk(order[i],sv);c.next=1;CO.cust.push(c);n++}
 genLeads();genCalls();genCands();genGoals();genDeals()}
function save(){if(!CO||mode==="title")return;try{CO.pp=[pl.position.x,pl.position.z];localStorage.setItem(SAVEKEY,JSON.stringify(CO))}catch(e){logEv("save fail "+e.message)}}
function loadSave(){try{var s=JSON.parse(localStorage.getItem(SAVEKEY));if(s&&s.v===3)return s}catch(e){}return null}
/* Export / import: the save as a text code you can keep in Notes or send to yourself */
function exportCode(){save();var j=localStorage.getItem(SAVEKEY)||"";return "PCS3:"+btoa(unescape(encodeURIComponent(j)))}
function importCode(txt){try{txt=(txt||"").trim();if(txt.indexOf("PCS3:")!==0)throw 0;var j=decodeURIComponent(escape(atob(txt.slice(5)))),o=JSON.parse(j);if(!o||o.v!==3)throw 0;
 localStorage.setItem(SAVEKEY,j);return true}catch(e){return false}}
