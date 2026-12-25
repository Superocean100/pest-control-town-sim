/* Stairs and elevators (split from player.js, loads after it) */
/* PFL = which floor you're on (0 ground, 1 upstairs). Stairs are inside two-story homes. */
var PFL=0,FLH=2.72;
function stairNear(){for(var i=0;i<BL.length;i++){var b=BL[i];if(b&&b.stair&&Math.hypot(pl.position.x-b.stair.x,pl.position.z-b.stair.z)<1.9)return b}return null}
/* PLY = height of the floor you stand on. Houses: 0 or FLH. Office towers: lobby 0, floor k at 2.95 + (k-1)*3.2 */
var PLY=0;function FYs(k){return k<=1?k*FLH:2.95+(k-1)*3.2}function towerY(k){return k<1?0:2.95+(k-1)*3.2}
function setFloor(n){PFL=n;PLY=n*FLH;pl.position.y=PLY;SFX.play("latch");haptic("light")}
/* walk up and down the stairs: step onto the bottom step (or the top one from upstairs) and your height follows the steps */
var ONST=null,STAIRH=0;
function stairWalk(){if(drv>=0||RIDE>=0){ONST=null;return}var px=pl.position.x,pz=pl.position.z,hit=null,t=0;
 for(var i=0;i<BL.length;i++){var b=BL[i],s=b&&b.stair;if(!s||Math.abs(px-s.x)>3||Math.abs(pz-s.z)>3)continue;var ax=s.ax||"z",u=((ax==="x"?px-s.x:pz-s.z))*(s.f||1),v=ax==="x"?pz-s.z:px-s.x;
  if(Math.abs(v)<.7&&u>-1.45&&u<1.45){hit=b;t=Math.max(0,Math.min(1,(u+1.375)/2.75));break}}
 if(hit&&!ONST){if(PFL===0&&t<.35||PFL===1&&t>.65)ONST=hit}
 if(ONST&&hit===ONST){STAIRH=t*FLH;pl.position.y=STAIRH;var nf=t>.5?1:0;if(nf!==PFL){PFL=nf;haptic("light")}return}
 if(ONST){/* stepped off: land on whichever floor you were nearer */PFL=pl.position.y>FLH/2?1:0;PLY=PFL*FLH;pl.position.y=PLY;ONST=null}}
function floorTick(){stairWalk();if(ONST)return;if(!PFL)return;var b=null;for(var i=0;i<BL.length;i++){var q=BL[i];if(q&&(q.st2||q.nf>1)&&Math.abs(pl.position.x-q.x)<q.hw+.3&&Math.abs(pl.position.z-q.z)<q.hd+.3){b=q;break}}if(!b){PFL=0;PLY=0;pl.position.y=0;towerSlab(null)}}
/* office towers: the elevator, and a floor + ceiling drawn on the storey you're on */
function elevNear(){if(drv>=0)return null;for(var i=0;i<BL.length;i++){var b=BL[i];if(b&&b.elev&&Math.hypot(pl.position.x-b.elev.x,pl.position.z-b.elev.z)<1.6)return b}return null}
function elevMenu(b){var h=`<div class="box"><h3>🛗 Elevator</h3><div class="m">You're ${PFL?"on floor "+PFL:"in the lobby"}. Pick a floor.</div><div class="elevg">`;
 for(var k=0;k<b.nf;k++){var jobs=spots.filter(function(s){return !s.done&&(s.it.fl||0)===k&&Math.hypot(s.x-b.x,s.z-b.z)<b.r}).length;h+=`<button class="b${k===PFL?" p":""}" onclick="goFloor(${BL.indexOf(b)},${k})">${k?k:"L"}${jobs?" 🐛":""}</button>`}
 show(h+`</div><button class="b g w" onclick="resume()">✖ Close</button></div>`);mode="menu"}
function goFloor(i,k){var b=BL[i];if(!b)return resume();PFL=k;PLY=towerY(k);pl.position.set(b.elev.x,PLY,b.elev.z);towerSlab(k?b:null);SFX.play("latch");haptic("light");resume();toast(k?"🛗 Floor "+k:"🛗 Lobby")}
var TSLAB=null;function towerSlab(b){if(TSLAB){ROOT.remove(TSLAB);TSLAB.geometry.dispose();TSLAB=null}if(!b||!PFL)return;var B=new Batch(),y=towerY(PFL),W=b.tw,D=b.td;
 B.add(W-.1,.2,D-.1,0x8d8a84,b.x,y-.1,b.z);B.add(W-.1,.15,D-.1,0xe8e6e0,b.x,y+3.0,b.z);B.add(2,2.5,.2,0x8a8f99,b.elev.x,y+1.25,b.elev.z-1*(b.f||1));TSLAB=B.mesh(ROOT)}
