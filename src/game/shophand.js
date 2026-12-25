/* Shop hands: every shop you own (the office, company properties, branches) can have one helper with a company van. They belong to the
   shop, not to a player. They don't take customer stops. They never buy
   anything: they pick up what you bought from the stores' pickup tables (pickup.js), bring things out to you, fix trucks, tow them home,
   haul yard waste to the dump and pull the service trailer to top up tanks.
   - CO.hnds: {shop id: {h: hand or null, u: {tr: service trailer, ms: maintenance shop}, p: where the van and the maintenance shop stand}}.
     hand = {name, wage, sk:{drv,fix,load,tow}, xp:{...}, q:[job], au:{...}, st:{...}, log:[]}. CO.hndC: people to hire, shared by all shops.
   - HS is the shop the code below works for. hndIn(shop id, fn) sets it; hndAt(shop id, name, ...) does that for a button (and for co-op guests).
     hH() = this shop's hand, hUp() = its upgrades, hShop() = the shop.
   - A job: {id, t:"run"|"fix"|"tune"|"fill"|"care"|"haul"|"tow", to:"me"|"st"|truck uid|"p:"+client id (yard waste), it:[{k,u}|{t:1,k}], cost,
     key: pickup table (run), w: uid of the wrecker (tow), legs:[{n,m,at?,take?,do?,fin?,bk?,x?,z?}], i, t0}. at = follow the target, take = clear
     the table, do = the work itself (sets got), fin = the towed truck is home, bk = after the part you're waiting for.
     While a wrecker is out, it and the truck on its hook have f.on = "hand" (hidden, can't be driven).
     Every leg lasts m game minutes on the day clock. What isn't finished when you wrap up the day is worked out with the hours left. */
var HNDLV=5,HNDCAP=5,HNDSK=[
 {k:"drv",e:"🚐",n:"Driving",t:"Gets there faster.",f:function(v){return Math.round((v-1)*15)+"% quicker on the road"}},
 {k:"fix",e:"🔧",n:"Repairs",t:"Fixes trucks faster and wastes fewer parts.",f:function(v){return "parts cost "+Math.round(hndPart(v)*100)+"% of the mechanic's price"}},
 {k:"load",e:"📦",n:"Loading",t:"Carries more and loads up quicker.",f:function(v){return "up to "+hndRoom(v)+" packs a trip"}},
 {k:"tow",e:"🪝",n:"Hauling",t:"Bigger loads of yard waste, and quicker with a tow hook.",f:function(v){return "hauls "+hndLbs(v)+" lb of yard waste a trip"}}];
var HNDU={tr:{e:"🛞",n:"Service trailer",c:3200,lvl:10,t:"A 500-gallon tank, fuel cans and a blade grinder behind the van. The hand can top up spray tanks and tankers wherever they're parked, and refuel and sharpen your equipment on site."},
 ms:{e:"🏚️",n:"Maintenance shop",c:7500,lvl:14,t:"A covered bay with a lift, tool chest and tire rack at the shop. Repairs there take half the time, and each night the hand services the most worn trucks parked there for free."}};
function hndPart(v){return .62-.06*v}
function hndRoom(v){return 6+v*4}
function hndLbs(v){return 300+v*200}
var HS="hq",HNDFN=["hndHire","hndFire","hndTrain","hndBuyU","hndAuto","hndPickup","hndBring","hndFix","hndFill","hndHaul","hndTow","hndCancel","hndCare","hndSelf","hndSpotSave"];
function hRec(){CO.hnds=CO.hnds||{};return CO.hnds[HS]||(CO.hnds[HS]={h:null,u:{},p:null})}
function hH(){var r=CO.hnds&&CO.hnds[HS];return r&&r.h||null}
function hUp(){var r=CO.hnds&&CO.hnds[HS];return r&&r.u||{}}
function hShop(){return ownShops().filter(function(s){return s.id===HS})[0]||null}
function hndIn(id,fn){var o=HS;HS=id;try{return fn()}finally{HS=o}}
function hndAt(id,fn){var a=[].slice.call(arguments,2);if(HNDFN.indexOf(fn)<0||!ownShops().some(function(s){return s.id===id}))return;return hndIn(id,function(){return window[fn].apply(null,a)})}
/* ids of the shops that have a hand, and every job on every list */
function hndAll(){return ownShops().map(function(s){return s.id}).filter(function(id){return CO.hnds&&CO.hnds[id]&&CO.hnds[id].h})}
function hndJobs(){return hndAll().reduce(function(a,id){return a.concat(CO.hnds[id].h.q)},[])}
/* who to send: room on their list, and the least waiting plus driving */
function hndBest(p,ok){var b=null,bd=1e9;hndAll().forEach(function(id){hndIn(id,function(){var H=hH();if(H.q.length>=HNDCAP||ok&&!ok(H))return;var d=hndMin(hndDist(hndHome(),p))+H.q.reduce(function(m,j){return m+hndEta(j)+12},0);if(d<bd){bd=d;b=id}})});return b}
function hndShopN(s){var n=pcShopN(s),k=ownShops().filter(function(q){return pcShopN(q)===n});return k.length>1?n+" "+(k.map(function(q){return q.id}).indexOf(s.id)+1):n}
function hndBtn(id,txt,call,go){return btn(txt,1,"hndAt('"+id+"',"+call+")",go==null?1:go)}
function hndSendBtn(key){var id=hndBest(tblXZ(key));return id?hndBtn(id,"Send "+esc(CO.hnds[id].h.name),`'hndPickup','${key}','st'`):""}
function hndTowBtn(i){var f=CO.fleet[i],id=f&&!hndTowWhy(i)&&hndBest([f.x,f.z]);return id?hndBtn(id,"🧰 Send "+esc(CO.hnds[id].h.name),`'hndTow',${i}`):""}
/* is this spot at the hand's own shop? */
function hndHere(x,z){var s=hShop();return !!s&&Math.max(Math.abs(s.L.x-x),Math.abs(s.L.z-z))<60}
function hndLvl(k){return hH()&&hH().sk[k]||1}
function hndMps(){return 13+13*.15*(hndLvl("drv")-1)}
function hndMin(m){return Math.max(2,m*1.25/hndMps()*1.2)}/* metres of road to game minutes (the clock runs 1.2 minutes a second) */
function hndDist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function hndHome(){var s=hShop();return s?[s.L.x,s.L.z]:HQ?[HQ.x,HQ.z]:[0,0]}
function hndMe(){return drv>=0&&CO.fleet[drv]?[CO.fleet[drv].x,CO.fleet[drv].z]:[pl.position.x,pl.position.z]}
function hndSay(s){if(!hH())return;var L=hH().log=hH().log||[];L.unshift({d:CO.day,t:s});if(L.length>14)L.length=14}
function hndUp(k,n){var H=hH();if(!H||H.sk[k]>=5)return;H.xp[k]=(H.xp[k]||0)+n;var need=hndNeed(H.sk[k]);if(H.xp[k]>=need){H.xp[k]-=need;H.sk[k]++;var S=HNDSK.filter(function(s){return s.k===k})[0];toast("⭐ "+H.name+" got better at "+S.n.toLowerCase()+": "+H.sk[k]+"★");SFX.play("level");hndSay("⭐ "+S.n+" is now "+H.sk[k]+"★")}}
function hndNeed(v){return 8*v}
function hndNo(m){toast(m);SFX.play("buzz");return false}
