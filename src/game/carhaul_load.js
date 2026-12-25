/* Loading, unloading and towing (split from carhaul.js, loads after it) */
/* ---------- loading and unloading ---------- */
function mpNow(){if(typeof MP!=="undefined"&&MP.on&&!coopGuest())MP.dirty=true}
function setOn(ci,u){mpNow();var c=CO.fleet[ci];c.on=u;delete c.left}
function setOff(ci){mpNow();var c=CO.fleet[ci],g=FL[ci];delete c.on;delete c.sd;if(g){g.visible=true;g.scale.set(1,1,1);g.rotation.set(0,c.h||0,0)}}
function carLoad(ci,hi){var c=CO.fleet[ci],f=CO.fleet[hi];if(!c||!f||c.on!=null||ci===hi)return;truckUid(c);truckUid(f);var w=loadWhy(f,c.t,c.trl);if(w){toast("🛻 "+w+".");SFX.play("buzz");return}
 f.trl.cars=f.trl.cars||[];f.trl.cars.push(c.uid);setOn(ci,f.uid);SFX.play("drop");haptic("success");toast("🛻 "+TRUCKS[c.t].n+" loaded and strapped down ("+f.trl.cars.length+"/"+carT(f).cars+", "+carsLb(f).toLocaleString("en-US")+" lb)");logEv("car load "+c.t);save()}
function carUnload(hi){var f=CO.fleet[hi];if(!f||!f.trl||!f.trl.cars||!f.trl.cars.length)return;var s=atOwn(f.x,f.z);if(!s){toast("🏢 Unload at one of your own shops");return}
 var n=0,L=f.trl.cars.slice().reverse();L.forEach(function(u){var i=byUid(u);f.trl.cars=f.trl.cars.filter(function(q){return q!==u});if(i<0)return;setOff(i);ydPark(i,f.x,f.z,s.id);n++});SFX.play("drop");haptic("success");toast("🅿️ "+n+" truck"+(n>1?"s":"")+" unloaded and parked");save()}
/* the ramp at the back of a hauler */
function haulAxis(i){var f=CO.fleet[i],g=FL[i],a=(f.h||0)+(g&&g.trlM?g.trlM.rotation.y:0),hz=hitchZ(f),s=Math.sin(f.h||0),c=Math.cos(f.h||0);return{x:f.x+s*hz,z:f.z+c*hz,a:a}}
function rampAt(i){var q=carT(CO.fleet[i]);if(!q)return null;var A=haulAxis(i),L=DECK[q.cars].L+1.4;return[A.x-Math.sin(A.a)*L,A.z-Math.cos(A.a)*L]}
var RAMPT=0;
function rampNear(){if(drv<0||Math.abs(tv)>2.5)return -1;var me=CO.fleet[drv];for(var i=0;i<CO.fleet.length;i++){var f=CO.fleet[i];if(i===drv||f.on!=null||!carT(f)||MP.on&&peerDriving(i))continue;var r=rampAt(i),b=TRUCKS[me.t].m.L/2;if(Math.hypot(r[0]-me.x,r[1]-me.z)<b+3.4){var w=loadWhy(f,me.t,me.trl);if(!w)return i;if(performance.now()-RAMPT>9000){RAMPT=performance.now();toast("🛻 "+w+".")}}}return -1}
function unloadNear(){var me=pl.position;for(var i=0;i<CO.fleet.length;i++){var f=CO.fleet[i];if(!f.trl||!f.trl.cars||!f.trl.cars.length||f.on!=null)continue;if(drv>=0?i!==drv||Math.abs(tv)>1.5:MP.on&&peerDriving(i))continue;
  if(!atOwn(f.x,f.z))continue;if(drv===i)return i;var A=haulAxis(i),L=DECK[carT(f).cars].L,dx=me.x-A.x,dz=me.z-A.z,al=-(dx*Math.sin(A.a)+dz*Math.cos(A.a)),ac=Math.abs(dx*Math.cos(A.a)-dz*Math.sin(A.a));if(al>-1&&al<L+3&&ac<3.4)return i}return -1}

/* ---------- towing ---------- */
function towWhy(w,k){var lim=TRUCKS[w.t].wreck,lb=truckLb(k);return lb>lim?"Too heavy for this wrecker: "+lb.toLocaleString("en-US")+" lb, and it tows "+lim.toLocaleString("en-US")+" lb":""}
function towHook(ci,wi){var c=CO.fleet[ci],w=CO.fleet[wi];if(!c||!w||ci===wi||c.on!=null||w.tow||!TRUCKS[w.t].wreck)return;truckUid(c);truckUid(w);var y=towWhy(w,c.t);if(!y&&carT(c)&&(c.trl.cars||[]).length)y="Unload its car hauler first";if(!y&&semiT(c))y="It can't be towed with a semi-trailer on. The tow service on the Fleet page can bring both";if(y){toast("🪝 "+y+".");SFX.play("buzz");return}
 w.tow=c.uid;setOn(ci,w.uid);SFX.play("drop");haptic("success");toast("🪝 "+TRUCKS[c.t].n+" hooked up. Tow it to one of your shops and unhook it there.");logEv("tow "+c.t);save()}
function towDrop(wi){var w=CO.fleet[wi];if(!w||!w.tow)return;var s=atOwn(w.x,w.z),i=byUid(w.tow);if(!s){toast("🏢 Unhook at one of your own shops");return}w.tow=null;if(i>=0){setOff(i);ydPark(i,w.x,w.z,s.id);toast("🅿️ "+TRUCKS[CO.fleet[i].t].n+" unhooked and parked"+(CO.fleet[i].prob?". Fix it here, or have the mechanic do it":""))}SFX.play("drop");save()}
function towNear(){if(drv<0||Math.abs(tv)>2)return -1;var w=CO.fleet[drv];if(!TRUCKS[w.t].wreck||w.tow||w.trl)return -1;var home=!!atOwn(w.x,w.z),b=-1,bd=99;CO.fleet.forEach(function(f,i){if(i===drv||f.on!=null||MP.on&&peerDriving(i)||home&&!f.prob)return;var d=Math.hypot(f.x-w.x,f.z-w.z)-TRUCKS[f.t].m.L/2-TRUCKS[w.t].m.L/2;if(d<4&&d<bd){bd=d;b=i}});return b}
function towFee(f){return Math.round((100+ownDist(f.x,f.z)*.12)/10)*10}
function towService(i){var f=CO.fleet[i];if(!f||f.on!=null||i===drv)return;if(MP.on&&peerDriving(i)){toast("Someone is driving that truck");return}var c=towFee(f);if(CO.money<c)return buyNo("💸 Not enough money: you need "+money(c)+".");
 CO.money-=c;ledAdd("Towing",-c);f.on="ship";f.sd=CO.day+1;SFX.play("cash");toast("🪝 Tow service is on the way. "+TRUCKS[f.t].n+" will be at your shop tomorrow morning.");logEv("tow service "+c);save();if(mode==="menu")menu(tab)}

/* ---------- buttons on foot and at the wheel ---------- */
var ACTXCH=actCtx;actCtx=function(){var c=ACTXCH(),i;if(drv>=0&&c==="Exit"){if((i=unloadNear())>=0)return{l:"Unload",cun:i};var f=CO.fleet[drv];if(f.tow&&Math.abs(tv)<2&&atOwn(f.x,f.z))return{l:"Unhook",tun:drv};if((i=rampNear())>=0)return{l:"Load",cld:i};if((i=towNear())>=0)return{l:"Tow",tow:i};return c}
 if(drv<0&&RIDE<0&&(!c||c==="Drive"||c.look)&&(i=unloadNear())>=0)return{l:"Unload",cun:i};return c};
function stepOut(){var A=actCtx;actCtx=function(){return "Exit"};try{ACTH0()}finally{actCtx=A}}
var ACTH0=act;act=function(){var c=mode==="play"?actCtx():null;if(!c||typeof c!=="object")return ACTH0();
 if(c.cun!=null){window.carUnload(c.cun);return}if(c.tun!=null){window.towDrop(c.tun);return}if(c.tow!=null){window.towHook(c.tow,drv);return}
 if(c.cld!=null){var me=drv;stepOut();window.carLoad(me,c.cld);return}return ACTH0()};
/* a truck on a hauler, on a hook or out for delivery can't be driven, worked or loaded */
function offBoard(fn,also){return function(r){var F=CO.fleet,h=[],i,o;for(i=0;i<F.length;i++)if(F[i].on!=null||also&&also(F[i])){h.push([i,F[i].x,F[i].z]);F[i].x=1e7;F[i].z=1e7}try{o=fn.apply(this,arguments)}finally{h.forEach(function(q){F[q[0]].x=q[1];F[q[0]].z=q[2]})}return o}}
nearestTruck=offBoard(nearestTruck);truckFor=offBoard(truckFor,function(f){return haulOnly(f)&&(!f.trl||semiT(f))||!!carT(f)});
var BLB=bedLbs;bedLbs=function(f){return haulOnly(f)?0:BLB(f)};
var TPH=techPairs;techPairs=function(){var F=CO.fleet,h=[];F.forEach(function(f){if((f.on!=null||haulOnly(f)||carT(f)&&(f.trl.cars||[]).length)&&!f.prob){f.prob="_";h.push(f)}});try{return TPH()}finally{h.forEach(function(f){f.prob=null})}};
var TLB=truckLabel;truckLabel=function(f,i){return TLB(f,i)+(f.on==="hand"?" (out with a shop hand)":shipping(f)?" (arriving tomorrow)":f.on!=null?" (being hauled)":haulOnly(f)?" (hauling only)":"")};

