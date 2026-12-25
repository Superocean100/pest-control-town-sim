/* Easter egg: your rival has a shop in every town, and nothing stops you from visiting.
   KEEP THIS OUT of What's new, the help pages, the map and PENDING-CHANGES.md (owner's rule): players find it themselves.
   The rival moves into a building that's already there. The sign, van, guard and furniture are placed when you come near,
   like wardrobes, and are never part of world building, so explored land stays as it is in every world version.
   CO.rvs = {townId:{i:lot number, x, z, t:town name, d:{s,c,v,b: day each thing was last hit}, no: on alert until this day}} */
var RIVCOOL=5,RIVALERT=3,RIVS=null,RIVR=null,RIVT=0,RIVACT=null,RIVASK={},RIVGO=0;
var RIVPICK=["office","storage","autoshop","warehouse","hardware","publicworks","stripmall","furnstore","thrift","gardencenter","lumberyard","laundromat","pharmacy","bookstore","petstore","gym","salon","barber","florist","tattoo","bakery","coffee","pizzeria","taqueria","icecream","diner","restaurant","gasstation","baitshop","motel","dentist","vet","bank","house","townhome","farmhouse","shack","cabin","apartment"];
function rvlProp(L){return L.prop.split("~")[0]}
function rvlUp(x,z){return Math.max(Math.abs(x),Math.abs(z))<=TH||!!(CHK[Math.floor(x/CS)+","+Math.floor(z/CS)]||{}).g}
/* which town you're in: the starting town, or a settlement once you're well inside it */
function rvlTown(){var X=pl.position.x,Z=pl.position.z;if(Math.max(Math.abs(X),Math.abs(Z))<TH)return{id:"home",n:CO.town};
 if(typeof townAt!=="function"||typeof G9ON==="undefined"||!G9ON)return null;var t=townAt(X,Z);return t&&TWd<=.8?{id:t.id||"g"+t.gx+"_"+t.gz,n:t.name,t:t}:null}
/* a building nobody else needs: not a client, not yours, not a store, not a public building */
function rvlFind(w){var u=usedLots(),best=-1,bs=1e9,X=pl.position.x,Z=pl.position.z;LOTI.forEach(function(i){var L=LOTS[i];if(!L||u[i]||w.id==="home"!==i<LOTN)return;var k=rvlProp(L),r=RIVPICK.indexOf(k);if(r<0||!rvlUp(L.x,L.z))return;
  if(w.t&&(townAt(L.x,L.z)!==w.t||TWd>1.3))return;var s=(k==="house"||r>RIVPICK.indexOf("house")?60:0)+r*.25+h2(i,7,TOWN_SEED%1e6)*9+Math.hypot(L.x-X,L.z-Z)*.03;if(s<bs){bs=s;best=i}});return best}
function rvlOk(r){var L=r&&LOTS[r.i];return !!L&&Math.abs(L.x-r.x)<1&&Math.abs(L.z-r.z)<1}
/* co-op: only the host's save changes, so guests ask the host */
function rvlOpen(id,i,x,z,t){if(!CO||!/^[\w-]{1,24}$/.test(String(id)))return;CO.rvs=CO.rvs||{};var o=CO.rvs[id];if(o&&!CO.owned[o.i])return;if(![i,x,z].every(isFinite)||CO.owned[i])return;
 CO.rvs[id]={i:+i,x:+x,z:+z,t:String(t||"").slice(0,40),d:o&&o.d||{},no:o&&o.no||0};mpNow();save()}
function rvlReady(r,k){return !(r.d[k]&&CO.day-r.d[k]<RIVCOOL)&&!(r.no>CO.day)}
/* what you walk away with, or what it costs you */
function rvlDo(id,k){var r=CO&&CO.rvs&&CO.rvs[id];if(!r)return;var V=CO.rival,n;
 if(k==="x"){if(r.no>CO.day)return;r.no=CO.day+RIVALERT;n=Math.min(Math.max(0,Math.floor(CO.money)),Math.max(75,Math.min(2500,Math.round(CO.money*.04))));CO.money-=n;if(n)ledAdd("\"Misunderstandings\"",-n);CO.rep=Math.max(0,CO.rep-4);
  toast("🚨 <b>Caught red-handed!</b> "+V.n+" wants "+money(n)+" to forget about it. Reputation −4");SFX.play("siren");haptic("light");mpNow();save();return}
 if(["s","c","v","b"].indexOf(k)<0||!rvlReady(r,k))return;
 if(k==="s"){resizeInv();var P=PK.filter(function(q){return !lkd(PRs[q])&&prodPrice(q)<=60+CO.lvl*12});if(!P.length)P=PK.filter(function(q){return !lkd(PRs[q])});var q=R(P),w=rint(1,3)*PRs[q].size,left=addItem({k:q,u:w},["hot","pk"]);if(left>=w){toast("🎒 No room in your pockets. Come back with a free slot.");SFX.play("buzz");return}
  toast("🤫 You \"borrowed\" "+Math.max(1,Math.round((w-left)/PRs[q].size))+" × <b>"+PRs[q].n+"</b>");SFX.play("drop")}
 if(k==="c"){n=rint(30,60)+Math.min(60,CO.lvl)*rint(6,14);CO.money+=n;ledAdd("Found money",n);toast("💵 The till was open. +"+money(n));SFX.play("cash")}
 if(k==="v"){n=Math.min(V.cust,rint(1,2));V.cust-=n;CO.ads=(CO.ads||0)+1;toast("🛞 <b>Pssssst.</b> That van isn't going anywhere tomorrow. Their clients will be calling around.");SFX.play("pour")}
 if(k==="b"){n=rint(4,7);V.rep=Math.max(5,V.rep-n);toast("🪳 You opened the roach box. "+V.n+" has a bug problem. Their reputation −"+n);SFX.play("pop")}
 r.d[k]=CO.day;mpNow();rebar();save()}
if(typeof MP_FNS!=="undefined")MP_FNS.push("rvlOpen","rvlDo");
/* the rival's buildings don't call you for service */
var ULRV=usedLots;usedLots=function(){var u=ULRV();for(var k in CO.rvs||{})u[CO.rvs[k].i]=1;return u};

