/* Riding along and the action button (split from player.js, loads after it) */
/* co-op: ride along in a friend's truck (RIDE = the truck you sit in) */
var RIDE=-1;
function rideTick(){if(RIDE<0)return false;var g=FL[RIDE];if(!g||!MP.on||!peerDriving(RIDE)){hopOut();return false}
 pl.position.set(g.position.x,0,g.position.z);pl.visible=false;return true}
function hopOut(){if(RIDE<0)return;var g=FL[RIDE];RIDE=-1;pl.visible=true;if(g){pl.position.set(g.position.x+Math.cos(g.rotation.y)*2.6,0,g.position.z-Math.sin(g.rotation.y)*2.6)}SFX.play("door");toast("🚪 Hopped out")}
function actCtx(){if(RIDE>=0)return{l:"Hop out",unride:1};if(drv>=0)return "Exit";var best=null,d0=inspR();
 spots.forEach(function(s){var d=Math.hypot(pl.position.x-s.x,pl.position.z-s.z);if(!s.done&&!s.i&&(s.it.fl||0)===PFL&&d<d0){d0=d;best=s}});
 if(best)return{s:best,l:"Inspect"};var eb=elevNear();if(eb)return{l:"Elevator",elev:eb};var sb=stairNear();if(sb)return{l:PFL?"Down":"Up",stair:sb};
 var pc=pileNear();if(pc)return{l:"Load",pile:pc};var dp=dumpNear();if(dp&&truckFor(20)>=0&&CO.fleet[truckFor(20)].dl>0)return{l:"Dump",dump:dp};
 if(HOSE&&HOSE.haul){var rj=nearestTruck(6);if(rj>=0&&rigTank(CO.fleet[rj]))return{l:"Connect",hconn:rj}}else{var hn=haulNear();if(hn>=0)return{l:"Hose",hgrab:hn}}
 var tn=trailerNear();if(tn>=0){var ht=toolOf(held());if(ht&&ht.w==="mow"&&(ht.big||CO.fleet[tn].trl.mow.length<TRAILERS[CO.fleet[tn].trl.t].mow))return{l:"Load",mload:tn};if(!ht&&CO.fleet[tn].trl.mow.length)return{l:"Unload",munload:tn}}if(nearM(HQM))return "Office";if(SUPS.some(function(m){return nearM(m)}))return "Shop";
 var st=storeAt();if(st)return{l:st.n.split(" ")[0],store:st};
 if(atStorage())return{l:"Storage",tab:"Inventory"};
 var ti=nearestTruck(4.5);if(ti>=0&&MP.on&&MP.mode==="coop"&&peerDriving(ti))return{l:"Ride",ride:ti};if(ti>=0)return CO.fleet[ti].prob?{l:"Repair",fix:ti}:"Drive";return null}
function act(){var c=actCtx();if(!c||mode!=="play")return;if(c.elev){elevMenu(c.elev);return}
 if(c.s){if(isNight()&&!hasLight()){toast("🔦 Too dark to inspect. Hold a flashlight in your off hand or wear a headlamp.");SFX.play("buzz");return}
  c.s.i=true;c.s.it.i=1;inspectLook(c.s);SFX.play("inspect");haptic("light");toast((plHas(c.s.p)?pestImg(c.s.p,"pestsm"):PE[c.s.p].e)+" <b>"+c.s.n+"</b>: "+PE[c.s.p].t);rebar();return}
 if(c.unride){hopOut();return}
 if(c.ride!=null){if(!bigOnBoard(c.ride))return;RIDE=c.ride;reelIn(1);SFX.play("door");toast("🚙 Riding along. Tap Hop out when you get there.");return}
 if(c.pile){loadPile(c.pile);return}
 if(c.dump){dumpLoad();return}
 if(c.hgrab!=null){haulGrab(c.hgrab);return}if(c.hconn!=null){haulConnect(c.hconn);return}if(c.mload!=null){mowerLoad(c.mload);return}
 if(c.munload!=null){mowerUnload(c.munload);return}
 if(c.stair){setFloor(PFL?0:1);toast(PFL?"⬆️ Upstairs":"⬇️ Downstairs");return}
 if(c.fix!=null){startFix(c.fix);return}
 if(c.store){menu(c.store.n);return}
 if(c.tab){menu(c.tab);return}
 if(c==="Exit"){var f=CO.fleet[drv];tv=0;if(typeof levReset==="function")levReset();pl.visible=true;pl.position.set(f.x+Math.cos(f.h)*(TRUCKS[f.t].m.W/2+1.6),0,f.z-Math.sin(f.h)*(TRUCKS[f.t].m.W/2+1.6));push(pl.position,.55);drv=-1;SFX.engine(0,false);SFX.play("door");rebar();save();return}
 if(c==="Drive"){if(!bigOnBoard(nearestTruck(4.5)))return;logEv("enter truck");reelIn(1);drv=nearestTruck(4.5);tv=0;if(typeof levReset==="function")levReset();pl.visible=false;SFX.play("door");return}
 menu(c)}
