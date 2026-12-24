/* Co-op: everything a guest does for the company has to run on the host's phone, or the next update from
   the host wipes it. The newer buttons (trailers, skids, training, gifts, prizes...) were missing from that list. */
MP_FNS.push("buyTrailer","buySkid","sellSkid","trainSvc","cliGift","cliPlan","cliOffer","cliVisitToday","cliDrop","mowerLoad","mowerUnload","dumpLoad","drainTank","mpPileUp","mpPrize","mpSetLogo","mpCoName","mpTankUse");
/* your own route, golf card and race records are yours, not the host's */
["route","routeDay","golf","races"].forEach(function(k){if(PERS.indexOf(k)<0)PERS.push(k)});

/* "are you sure?" is asked on the phone of whoever tapped the button, never on the host's */
var CPQ={buyTruck:function(k){var t=TRUCKS[k];return !t||bigBuy(t.price,"the "+t.n)},buyTool:function(k){var t=TOOLS[k];return !t||bigBuy(t.price,"the "+t.n)},
 buyLot:function(i){return !LOTS[i]||bigBuy(lotBuy(LOTS[i]),lotTitle(LOTS[i]))},buyBase:function(i){var B=BASES[i%3];return bigBuy(B.price,B.n||"this property")},
 buyBranch:function(id){var B=CO.brs&&CO.brs[id];return !B||bigBuy(brPrice(B),"the "+B.town+" branch")},
 buyTrailer:function(i,k){var t=TRAILERS[k];return !t||bigBuy(t.price,"the "+t.n)},buySkid:function(k){var s=SKIDS[k];return !s||bigBuy(s.price,"the "+s.n)},
 sellSkid:function(i){var o=CO.skids[i];return !!o&&confirm("Sell the "+SKIDS[o.k].n+" for "+money(Math.round((SKIDS[o.k].price||1500)*.5))+"?")},
 cliDrop:function(id){var c=custById(id);return !!c&&confirm("End service for "+c.name+"? They'll be removed from your clients.")},
 drainTank:function(ti,j){var t=CO.fleet[ti].tanks[j];return !!t&&confirm("Drain and rinse tank "+(j+1)+"? The "+Math.round(t.g)+" gallons of mix are lost.")}};
var MCL1=mpCall;mpCall=function(fn,args){if(CPQ[fn]&&MP.hostOn&&!CPQ[fn].apply(null,args||[]))return;return MCL1.apply(this,arguments)};
var MEX1=mpExec;mpExec=function(m){var c=window.confirm;window.confirm=function(){return true};try{return MEX1(m)}finally{window.confirm=c}};

/* yard waste piles */
function mpPileUp(id){var c=custById(id);if(c&&c.pile>0)loadPile(c)}
var LPL1=loadPile;loadPile=function(cu){if(coopGuest()&&!MP.exec){window.mpPileUp(cu.id);return}return LPL1(cu)};

/* golf and race prizes go into the shared company money */
function mpPrize(a,cat,x){a=Math.max(0,Math.min(1000,Math.round(+a||0)));x=Math.max(0,Math.min(60,Math.round(+x||0)));if(a){CO.money+=a;ledAdd(String(cat).slice(0,24),a);var p=MP.peers[MP.who];if(p)MP.exec=false,toast("🏆 "+p.name+" won "+money(a)+" for the company"),MP.exec=true}if(x)addXP(x);save()}
function prizeWrap(fn){return function(){if(!coopGuest())return fn.apply(this,arguments);var L=ledAdd,X=addXP,a=0,c="Prizes",x=0,m=CO.money;ledAdd=function(k,v){c=k;a+=v};addXP=function(n){x+=n};
 try{fn.apply(this,arguments)}finally{ledAdd=L;addXP=X;CO.money=m}if(a||x)window.mpPrize(a,c,x)}}
golfEnd=prizeWrap(golfEnd);raceEnd=prizeWrap(raceEnd);

/* company name and logo */
function mpSetLogo(s){CO.logo=typeof s==="string"?s.slice(0,2000):null;LOGOURL="";LOGOTEX=null;save();logoTrucks()}
function mpCoName(n){n=String(n).replace(/[<>&"]/g,"").replace(/\s+/g," ").trim().slice(0,32);if(n){CO.cname=n;save()}}
var LGC1=logoClose;logoClose=function(keep){if(!coopGuest())return LGC1(keep);if(keep){window.mpSetLogo(LOGOBUF.some(function(v){return v})?logoStr(LOGOBUF):null);toast("🎨 Logo sent to the host's company")}LOGOED=false;menu("Company")};
var CRN1=coRename;coRename=function(){if(!coopGuest())return CRN1();var n=prompt("Company name",coName());if(n&&n.trim())window.mpCoName(n)};

/* product a guest sprays from a truck tank comes out of the host's tank too */
var GTK={},GTT=0;
function mpTankUse(ti,j,g){var f=CO.fleet[ti],t=f&&f.tanks&&f.tanks[j];if(!t||!(g>0))return;t.g=Math.max(0,t.g-g);save()}
var JBT1=jobTick;jobTick=function(dt){if(!coopGuest()||!HOSE)return JBT1.apply(this,arguments);var ti=HOSE.ti,j=HOSE.j,f=CO.fleet[ti],t=f&&f.tanks&&f.tanks[j],g0=t?t.g:0;
 var r=JBT1.apply(this,arguments);if(t&&t.g<g0)GTK[ti+"/"+j]=(GTK[ti+"/"+j]||0)+g0-t.g;return r};
setInterval(function(){if(!coopGuest()||!MP.hostOn)return;for(var k in GTK){if(GTK[k]>0){var q=k.split("/");window.mpTankUse(+q[0],+q[1],+GTK[k].toFixed(2))}delete GTK[k]}},1000);

/* the hauler pump and drain stay with the host, like filling it */
["haulGrab","haulDrain","xferStart"].forEach(function(n){var f=window[n];if(typeof f!=="function")return;window[n]=function(){if(coopGuest()){toast("Only the host can pump de-icer in co-op");SFX.play("buzz");return}return f.apply(this,arguments)}});

/* a guest sees new trailers, mowers on them and logos right away */
var MAP1=mpApply;mpApply=function(m){var sig=function(f){return JSON.stringify([f.trl&&f.trl.t,f.trl&&f.trl.mow,f.dl>0,f.on])},a=CO&&CO.fleet?CO.fleet.map(sig):[],l=CO&&CO.logo;MAP1(m);
 CO.fleet.forEach(function(f,i){if(a[i]!==undefined&&a[i]!==sig(f)&&FL[i])trailerLook(i)});if(l!==CO.logo){LOGOURL="";LOGOTEX=null;logoTrucks()}};

/* Versus: two companies can't keep the same client. A signed client beats a call; if both have it the same way,
   the player whose id sorts first keeps it. New calls and sign-ups are shared right away instead of every 5 seconds. */
function mpSettle(from,m){if(!MP.on||MP.mode!=="versus"||!CO||!MP.me||!m.cu)return;var C={},A={},first=String(MP.me.id)<String(from),lost=[],n=CO.leads.length+CO.calls.length;
 m.cu.forEach(function(l){C[l]=1});(m.lots||[]).forEach(function(l){A[l]=1});
 var keep=function(l){return !(C[l.lot]||(A[l.lot]&&!first))};CO.leads=CO.leads.filter(keep);CO.calls=CO.calls.filter(keep);
 if(!first)CO.cust=CO.cust.filter(function(c){if(!C[c.lot]||c.emg||CO.owned[c.lot])return true;lost.push(c);return false});
 lost.forEach(function(c){rmSpots(c.id);if(CO.wp===c.id)CO.wp=null});
 if(lost.length){var p=MP.peers[from];toast("🥊 "+lost[0].name+(lost.length>1?" and "+(lost.length-1)+" more":"")+" signed with "+((p&&p.name)||"the other company")+" first");updateSigns();save()}
 if((lost.length||n!==CO.leads.length+CO.calls.length)&&mode==="menu"&&(tab==="Jobs"||tab==="Clients"))menu(tab)}
["genCalls","acc","acceptCall"].forEach(function(n){var f=window[n];window[n]=function(){var r=f.apply(this,arguments);if(MP.on&&MP.mode==="versus")MP.claimT=0;return r}});

/* The job spots get rebuilt whenever the host's company changes. Keep the spot you're working on (inspected, half treated,
   swaths already sprayed) instead of starting it over. */
var SPN1=spawn;spawn=function(){var old=spots.filter(function(s){return !s.done&&(s.prog>0||s.i||s.sw)});SPN1.apply(this,arguments);
 old.forEach(function(s){for(var i=0;i<spots.length;i++)if(spots[i].c===s.c&&spots[i].it===s.it){spg.remove(spots[i].g);spots[i]=s;spg.add(s.g);return}})};
