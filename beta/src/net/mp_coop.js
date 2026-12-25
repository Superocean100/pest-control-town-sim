/* Co-op: the host runs guests' actions; versus scores (split from mp.js, loads after it) */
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

