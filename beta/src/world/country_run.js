/* Loading land around you, ground height (split from country.js, loads after it) */
/* ---------- running it ---------- */
function countryInit(){CHK={};LOTN=LOTS.length;LOTI=[];for(var i=0;i<LOTN;i++)if(LOTS[i])LOTI.push(i);CREG="";if(!countryOn())return;
 var t0=performance.now(),R2=TH+192,n=0;for(var cx=Math.floor(-R2/CS);cx<Math.ceil(R2/CS);cx++)for(var cz=Math.floor(-R2/CS);cz<Math.ceil(R2/CS);cz++)if(chunkIn(cx,cz)){chunkBuild(cx,cz,false);n++}
 logEv("country "+n+" chunks "+(LOTI.length-LOTN)+" lots "+Math.round(performance.now()-t0)+"ms")}
/* make sure every lot a save or the host talks about exists */
function lotIdxNeed(i){if(i==null||i<LOTN||LOTS[i])return;var c=unspiral(Math.floor((i-LOTN)/24));if(chunkIn(c[0],c[1]))chunkBuild(c[0],c[1],false)}
function needLots(){if(!countryOn()||!CO)return;(CO.cust||[]).forEach(function(c){lotIdxNeed(c.lot)});(CO.leads||[]).forEach(function(c){lotIdxNeed(c.lot)});(CO.calls||[]).forEach(function(c){lotIdxNeed(c.lot)});
 for(var k in (CO.owned||{}))lotIdxNeed(+k)}
function chunkTick(dt){if(!countryOn())return;CTT-=dt;if(CTT>0)return;CTT=.2;var px=pl.position.x,pz=pl.position.z,pcx=Math.floor(px/CS),pcz=Math.floor(pz/CS),t0=performance.now(),want=[];
 for(var dx=-2;dx<=2;dx++)for(var dz=-2;dz<=2;dz++){var cx=pcx+dx,cz=pcz+dz;if(!chunkIn(cx,cz))continue;var C=CHK[cx+","+cz];if(!C||!C.g)want.push([dx*dx+dz*dz,cx,cz])}
 want.sort(function(a,b){return a[0]-b[0]});/* one area per pass keeps frames smooth; only a gap right next to you builds extra at once */for(var i=0;i<want.length;i++){if(i>0&&(want[i][0]>2||performance.now()-t0>9))break;chunkBuild(want[i][1],want[i][2],true)}if(want.length>1)CTT=.08
 for(var k in CHK){var C=CHK[k];if(C.g&&(Math.abs(C.cx-pcx)>3||Math.abs(C.cz-pcz)>3))chunkDrop(C)}
 if(Math.max(Math.abs(px),Math.abs(pz))>=TH){var rn=regionName(pcx,pcz);if(rn!==CREG){CREG=rn;var b=bio(px,pz);toast((BIOE[b.t]||"🏘️")+" "+rn)}}else if(CREG){CREG="";toast("🏙️ "+TOWN_NAME)}}

/* keep people and trucks on the ground; too steep or too deep to drive stops the truck */
var SNAP={},SNAPT=0;
function snapObj(id,o,isTruck){var h=gH(o.x,o.z),p=SNAP[id];
 if(p&&isTruck){var d=Math.hypot(o.x-p.x,o.z-p.z);if(d>.01&&d<8&&((h-p.h)/d>.9||h<-.55)){o.x=p.x;o.z=p.z;h=p.h;return {h:h,blocked:1}}}
 if(p&&!isTruck){var d=Math.hypot(o.x-p.x,o.z-p.z);if(d>.01&&d<8&&(h-p.h)/d>1.4){o.x=p.x;o.z=p.z;h=p.h;return {h:h,blocked:1}}}
 SNAP[id]={x:o.x,z:o.z,h:h};return {h:h}}
function worldSnap(){if(!countryOn())return;
 if(drv>=0){var f=CO.fleet[drv],r=snapObj("d"+drv,f,true);if(r.blocked){tv=0;FL[drv].position.x=f.x;FL[drv].position.z=f.z;pl.position.x=f.x;pl.position.z=f.z;if(performance.now()-SNAPT>2500){SNAPT=performance.now();toast("⛰️ Too steep (or too deep) for the truck")}}FL[drv].position.y=r.h;pl.position.y=r.h}
 else if(typeof RIDE==="undefined"||RIDE<0){var r=snapObj("p",pl.position,false);pl.position.y=Math.max(-.7,r.h)+(typeof PFL!=="undefined"?(typeof ONST!=="undefined"&&ONST?STAIRH:typeof PLY!=="undefined"?PLY:PFL*FLH):0)}
 for(var i=0;i<CO.fleet.length;i++)if(i!==drv&&FL[i]){FL[i].position.y=gH(FL[i].position.x,FL[i].position.z)}
 if(typeof MP!=="undefined"&&MP.peers)for(var k in MP.peers){var q=MP.peers[k];if(q.g.visible)q.g.position.y=gH(q.g.position.x,q.g.position.z);if(q.t&&q.t.visible)q.t.position.y=gH(q.t.position.x,q.t.position.z)}}

