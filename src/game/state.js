/* Company state, save/load, small helpers. No rendering code in here. */
var CO,sel=null,mode="title",/* nothing saves until a company is started or continued */tab="Map",spots=[],drv=-1,cy=0,tt=0,dragT=0,treat=false,joy=null,keys={},near=null,lastW=0,FL=[],tv=0,frame=0,TQ=[],tmr=0;
var DAY0=420,OPEN=480,DAY1=1320,WORKEND=1200;
/* three solo save slots: slot 1 keeps the old key so existing saves stay where they are */
var SLOT=1;try{SLOT=Math.max(1,Math.min(3,+localStorage.getItem("pcs-slot")||1))}catch(e){}
function slotKey(n){return n>1?"pcs6-"+n:"pcs6"}function soloKey(){return slotKey(SLOT)}
var SAVEKEY=soloKey();
/* a save that is missing the basics would crash on Continue: set it aside (kept under "<key>-damaged", nothing is deleted) and treat the slot as empty */
function saveOK(s,key){if(!s||!(s.v>=3))return false;var ok=isFinite(s.day)&&isFinite(s.money)&&isFinite(s.seed)&&Array.isArray(s.cust)&&Array.isArray(s.fleet)&&s.fleet.length>0;
 if(!ok&&key){try{var raw=localStorage.getItem(key),k=key+"-damaged",i=2;while(localStorage.getItem(k)!=null&&localStorage.getItem(k)!==raw)k=key+"-damaged"+i++;if(raw!=null){localStorage.setItem(k,raw);if(localStorage.getItem(k)===raw)localStorage.removeItem(key)}}catch(e){}logEv("damaged save set aside: "+key)}return ok}
function slotInfo(n){try{var s=JSON.parse(localStorage.getItem(slotKey(n)));if(s&&s.v>=3&&saveOK(s,slotKey(n)))return {town:s.town||"",day:s.day,money:s.money,lvl:s.lvl,gen:s.gen}}catch(e){}return null}
function useSlot(n){SLOT=n;try{localStorage.setItem("pcs-slot",n)}catch(e){}SAVEKEY=soloKey();BOOT=loadSave()}
function slotPlay(n){useSlot(n);if(BOOT)cont();else setup()}
function slotNew(n){if(slotInfo(n)&&!confirm("Start a new world in slot "+n+"? The company saved there will be replaced."))return;useSlot(n);BOOT=null;setup()}
function slotDel(n){if(!confirm("Delete the company in slot "+n+"? This can't be undone (a cloud save, if you have one, stays)."))return;try{localStorage.removeItem(slotKey(n))}catch(e){}if(SLOT===n)BOOT=null;title()}
function rand(){return Math.random()-.5}
function season(d){var y=((d||CO.day)-1)%100;return y<30?0:y<60?1:y<90?2:3}/* spring, summer, fall 30 days; winter 10 */
function lotKey(L){return L.u?L.u.n:(PROP[L.prop].base||L.prop)}
function lotPrice(L){return L.u?L.u.price:PROP[L.prop].price}
function lotBuy(L){return L.u?L.u.buy:PROP[L.prop].buy}
function lotTitle(L){return L.u?L.u.t:PROP[L.prop].n}
function lotEmoji(L){return L.u?{food:"🍔",pet:"🐶",grocery:"🛒",clothing:"👕"}[L.u.n]:PROP[L.prop].e}
function lotDist(L){return L.dn}
function lotSvc(L){var a=(L.u?L.u.svc:PROP[L.prop].svc).slice();if(L.lawn&&a.indexOf("mow")<0)a.push("mow");if((L.lawn||L.rocks&&L.rocks.length)&&a.indexOf("tree")<0)a.push("tree");return a}
function em(c){return lotEmoji(LOTS[c.lot])}
function custById(id){return CO.cust.find(function(x){return x.id===id})}
function isNight(){return CO.t>=1140}
/* after 9 PM the clock stops: no more jobs until you wrap up the day, but stores stay open */
function afterHours(){return !!CO&&CO.t>=WORKEND}
/* 7-8 AM is prep time: stock up and get ready, jobs open at 8 */
function prepHour(){return !!CO&&CO.t<OPEN}
function jobsClosed(){return afterHours()||prepHour()}
function openNow(){if(!CO||!prepHour()||coopGuest())return;CO.t=OPEN;toast("☀️ Open for business! Jobs are open until 8 PM.");if(coopHost()){MP.dirty=true;MP.snapT=0}}
function fmt(t){t=Math.floor(t);var h=Math.floor(t/60),m=t%60;if(OPT.clock24)return (h%24)+":"+(m<10?"0":"")+m;return ((h+11)%12+1)+":"+(m<10?"0":"")+m+(h>=12&&h<24?"pm":"am")}
function money(n){return "$"+Math.round(n).toLocaleString()}
function svcIcons(c){return c.svc.map(function(s){return LIC[s].e}).join("")}
function satFace(s){return s>=80?"😄":s>=60?"🙂":s>=40?"😐":s>=25?"😟":"😡"}
function canBuyP(k){var p=PRs[k];if(p.ais==="ice"&&season()!==3)return false;return (CO.lic[p.lic]||p.lic==="snow")&&!lkd(p)}
function prodPrice(k){var e=EVT[CO.evt];return Math.round(PRs[k].jug*(CO.deals[k]||1)*(e.sale||1))}
function toast(s){if(typeof MP!=="undefined"&&MP.exec){MP.toasts.push(s);return}if(TQ.length&&TQ[TQ.length-1]===s)return;TQ.push(s);if(TQ.length>4)TQ.shift();if(tmr<=0)nextToast()}
function nextToast(){var e=document.getElementById("toast");if(!TQ.length){e.style.display="none";return}e.innerHTML=TQ.shift();e.style.display="block";tmr=TQ.length?1.6:2.4}
function toastTick(dt){if(tmr>0){tmr-=dt;if(tmr<=0)nextToast()}}
function newSeed(){return (Math.random()*1e9)|0}

function fresh(seed){
 var s=slot(0);
 CO={v:4,seed:seed,town:TOWN_NAME,day:1,t:OPEN,money:600,rep:50,nid:1,xp:0,lvl:1,
  lic:{pest:1},eq:{},hand:0,
  cust:[],skids:[],leads:[],calls:[],staff:[],cands:[],owned:{},debt:0,evt:0,ads:0,deals:{},wp:null,emg:null,
  stats:{jobs:0,earned:0,perfect:0,spots:0,pre:0,emg:0,night:0,earnDay:0,fixes:0},ach:{},goals:[],tut:0,_tutT:0,
  rival:{n:R(RIVALS),rep:45,cust:14},
  fleet:[{t:"rancher",tanks:[],paint:0,x:s[0],z:s[1],h:slotH(),cond:100,prob:null}],
  pp:lw(HQ,-14,PROP.hq.fl[1]/2+12),news:[]};
 ensure(CO);resizeInv();
 /* starter kit that came with the company */
 CO.inv.hot[0]={k:"B",u:100};CO.inv.hot[1]={t:1,k:"flash"};CO.inv.pk[0]={k:"RG",u:60};CO.inv.pk[1]={k:"WF",u:40};
 addItem({k:"WF",u:80},["tr0"]);addItem({k:"T",u:100},["tr0"]);addItem({k:"GB",u:120},["tr0"]);addItem({k:"BA",u:60},["tr0"]);addItem({k:"T",u:100},["st"]);addItem({k:"PA",u:80},["st"]);
 /* three starter customers, nearest to HQ first */
 var order=LOTI.filter(function(i){return LOTS[i]}).sort(function(a,b){return Math.hypot(LOTS[a].x-HQ.x,LOTS[a].z-HQ.z)-Math.hypot(LOTS[b].x-HQ.x,LOTS[b].z-HQ.z)});
 /* versus: skip houses other players' companies already have, and start further out for later players */
 var taken=typeof mpClaimed==="function"?mpClaimed():{},skip=typeof MP!=="undefined"&&MP.on&&MP.mode==="versus"&&MP.me?MP.me.slot*3:0;
 /* you start with no clients: day 1 brings 3 one-time calls close to the shop (so you can learn on them) and 2 contract leads */
 var first=[];var n=0;for(var i=0;i<order.length&&n<3;i++){var sv=pickSvcs(LOTS[order[i]]);if(!sv||LOTS[order[i]].u&&n===0||taken[order[i]])continue;if(skip>0){skip--;continue}var c=mk(order[i],[sv[0]]);c.plan=0;c.price=Math.round(c.price*1.25);first.push(c);n++}
 /* day 1: roll the starter customers' first jobs now, and make sure the starter truck carries a product
    for every pest on them, so a new player can finish their first job (the tutorial asks for it) */
 first.forEach(function(c){c.job=genJob(c);c.job.list.forEach(function(it){var ks=Object.keys(PE[it.p].ok);
  if(ks.some(function(k){return stockAll(k)>0}))return;var k=ks.filter(canBuyP).sort(function(a,b){return PE[it.p].ok[a]-PE[it.p].ok[b]})[0]||ks.sort(function(a,b){return PRs[a].lvl-PRs[b].lvl})[0];if(k)addItem({k:k,u:60},["tr0","st"])})});
 CO._nl=2;genLeads();CO.leads=CO.leads.filter(function(l){return !first.some(function(c){return c.lot===l.lot})}).slice(0,2);CO.calls=first;genCands();genGoals();genDeals()}
var COLIVE=false;/* a company is loaded (set in begin) */
function save(){if(!CO||!COLIVE||mode==="title")return;if(typeof MP!=="undefined"&&(MP.exec||coopGuest()))return;try{CO.pp=[pl.position.x,pl.position.z];localStorage.setItem(SAVEKEY,JSON.stringify(CO))}catch(e){logEv("save fail "+e.message)}}
function loadSave(){try{var s=JSON.parse(localStorage.getItem(SAVEKEY));if(s&&s.v>=3&&saveOK(s,SAVEKEY))return migrate(s)}catch(e){logEv("load fail "+e.message)}return null}
/* Export / import: the save as a text code you can keep in Notes or send to yourself */
function exportCode(){save();var j=localStorage.getItem(SAVEKEY)||"";return "PCS4:"+btoa(unescape(encodeURIComponent(j)))}
function importCode(txt){try{txt=(txt||"").trim();if(!/^PCS\d:/.test(txt))throw 0;var j=decodeURIComponent(escape(atob(txt.slice(5)))),o=JSON.parse(j);if(!o||!(o.v>=3))throw 0;
 localStorage.setItem(SAVEKEY,j);return true}catch(e){return false}}
