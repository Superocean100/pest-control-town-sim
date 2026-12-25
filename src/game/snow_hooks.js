/* How winter joins the rest of the game (split from snow.js, loads after it) */
/* ---------- wrappers around the existing game ---------- */
/* commercial, public and rural properties can buy bare ground / vegetation programs (fence lines, gravel lots, cracks) */
["restaurant","warehouse","mall","hotel","gasstation","office","grocery","school","church","cityhall","library","firestation","hospital","citypark","ballpark","golfclub","campground","marina","fairground","ranch","apartment","farmhouse"].forEach(function(k){var Q=PROP[k];if(Q&&Q.svc&&Q.svc.indexOf("veg")<0)Q.svc.push("veg")});
(function(){
 var lt=landTick,cvT=0;landTick=function(dt){lt(dt);if(season()===3&&CO.snowIn==null)winterWx();snowGearSync();snowFx(dt);driveSnow(dt);
  /* snow sits on every driveway and lot that still needs plowing */
  cvT-=dt;if(cvT<=0){cvT=1;spots.forEach(function(s){if(s.done||s.p!=="plow"||!lawnRect(s))return;var o=SWATH[s.c+"/"+s.p];if(!o||o.s!==s)swathOf(s)})}};
 var ul=updateLawn;updateLawn=function(li){ul(li);var m=LAWNS[li];if(m)updateSnowLawn(m)};
 var tc=tcol;tcol=function(x,z,h,b){var c=tc(x,z,h,b);if(season&&CO&&season()===3&&h>-.25){var k=new T.Color(c).lerp(new T.Color(0xeef2f5),h>30?.95:.9);return k.getHex()}return c};
 var ld=landDone;landDone=function(cu,s,k){ld(cu,s,k);var t=TOOLS[k]||{};
  if(s.p==="aerate"){cu.health=Math.min(100,cu.health+6);cu.aer=CO.day}
  if(s.p==="overseed"){cu.health=Math.min(100,cu.health+(t.seedx?18:10));var cost=Math.round(LOTS[cu.lot].lawn.w*LOTS[cu.lot].lawn.d*.08);CO.money-=cost;ledAdd("Products",-cost);toast("🌱 Seed used: "+money(cost))}};
 var gh=grabHose;grabHose=function(ti,j){if(season()===3){toast("❄️ In winter the hose reels are off. Your tank feeds the de-icer boom: drive over plowed pavement to spray.");SFX.play("buzz");return}gh(ti,j)};
 var ok0=ownKind;ownKind=function(w,tier){var r=ok0(w,tier);if(r)return r;var best=null;allToolSpots().forEach(function(k){var t=TOOLS[k];if(t&&t.also&&t.also.indexOf(w)>=0)best=k});if(best)return best;
  if(w==="plow"&&CO.fleet.some(function(f){return f.plow}))return "truckplow";return null};
 var gj=genJob;genJob=function(c){var j=gj(c);if(c.job0x){j.extra=c.job0x;c.job0x=0}return j}})();

/* beta only: jump to the start of a season to try it (never in the live game) */
function betaSeason(i){if(CHANNEL!=="beta"||coopGuest())return;var st=[1,31,61,91][i],y=Math.floor((CO.day-1)/100)*100;if(!confirm("Beta test: skip to the start of "+SEAS[i].n+"? The day ends now."))return;CO.day=y+st-1;if(CO.day<1)CO.day=y+100+st-1;endDay()}
/* once every file has loaded, so it always lands in the same place on the page */
document.addEventListener("DOMContentLoaded",function(){if(CHANNEL!=="beta"||typeof TABS==="undefined")return;var J=TABS.Jobs;TABS.Jobs=function(){return J.apply(this,arguments)+`<div class="box"><h3>🧪 Beta tester</h3><div class="m">Only in beta. Skip to the start of a season, or add money to try new things.</div><div class="btnrow">${SEAS.map(function(S,i){return `<button class="b" onclick="betaSeason(${i})">${S.e} ${S.n}</button>`}).join("")}</div><div class="btnrow">${[1000,10000,100000,1000000].map(function(v){return `<button class="b" onclick="betaMoney(${v})">💵 +${money(v)}</button>`}).join("")}</div></div>`}});

function betaMoney(v){if(CHANNEL!=="beta"||coopGuest())return;CO.money+=v;ledAdd("Beta test money",v);SFX.play("cash");toast("🧪 Beta test money: +"+money(v));save();menu("Jobs")}
