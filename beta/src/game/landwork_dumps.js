/* Dumps (split from landwork.js, loads after it) */
/* ---------- dumps ---------- */
var DUMPS=[];
function dumpHint(){return DUMPS.length?"they're at the 4 edges of town, 🗑️ on the map":"none on this map"}
function buildDumps(){DUMPS=[];if(GEN<3)return;var E=-170*MS-16,F=170*MS+16,mx=ROADX[Math.floor(ROADX.length/2)],mz=ROADZ[Math.floor(ROADZ.length/2)];
 var names=["North","South","West","East"],G4=GEN>=4;/* with countryside the highway keeps going, so the yard sits beside it */
 [[mx+(G4?34:0),E-(G4?34:22),0],[mx-(G4?34:0),F+(G4?34:22),0],[E-(G4?34:22),mz-(G4?34:0),1],[F+(G4?34:22),mz+(G4?34:0),1]].forEach(function(p,i){var x=p[0],z=p[1],rot=p[2];
  /* road stub out to the yard */
  if(G4){if(rot)WB.add(10,.1,26,0x44464a,x,.06,z+(z<mz?11:-11));else WB.add(26,.1,10,0x44464a,x+(x<mx?11:-11),.06,z)}
  else if(rot)WB.add(24,.1,10,0x44464a,x+(x<0?11:-11),.06,z);else WB.add(10,.1,24,0x44464a,x,.06,z+(z<0?11:-11));
  WB.add(30,.06,30,0x8a8274,x,.05,z);/* gravel pad */
  [[-12,-6],[11,7],[-9,9]].forEach(function(m,j){WB.add(6,2+j*.6,6,j===1?0x6a5a3a:0x5a7a3a,x+m[0],1+j*.3,z+m[1]);col(x+m[0],z+m[1],6,6)});
  for(var a=-15;a<=15;a+=5){[[a,-15],[a,15],[-15,a],[15,a]].forEach(function(q){var gate=G4?(rot?Math.abs(q[0])<4&&Math.abs(q[1])===15&&(z<mz?q[1]===15:q[1]===-15):Math.abs(q[1])<4&&Math.abs(q[0])===15&&(x<mx?q[0]===15:q[0]===-15)):rot?Math.abs(q[1])<4&&Math.abs(q[0])===15&&(x<0?q[0]===15:q[0]===-15):Math.abs(q[0])<4&&Math.abs(q[1])===15&&(z<0?q[1]===15:q[1]===-15);if(!gate){WB.add(.15,1.6,.15,0x777777,x+q[0],.8,z+q[1])}})}
  WB.add(5,2,.3,0x2f6a3a,x+(rot?0:8),3,z+(rot?8:0));GB.add(4,1,.1,0xf0f0d0,x+(rot?0:8),3,z+(rot?8:0)+.2);
  DUMPS.push({n:names[i]+" green waste & landfill",m:[x,z]})})}
function dumpNear(){for(var i=0;i<DUMPS.length;i++)if(nearM(DUMPS[i].m,16))return DUMPS[i];return null}
var DUMPFEE=8,CHIPPAY=10;
function dumpLoad(){var i=truckFor(20);if(i<0||!(CO.fleet[i].dl>0)){toast("🚛 Bring a truck with yard waste on it.");SFX.play("buzz");return}
 var f=CO.fleet[i],lb=f.dl,chip=f.trl&&TRAILERS[f.trl.t].chip,v=Math.round(lb/100*(chip?CHIPPAY:DUMPFEE));f.dl=0;trailerLook(i);
 if(chip){CO.money+=v;toast("🪵 Sold "+Math.round(lb)+" lb of wood chips as mulch: +"+money(v))}else{CO.money-=v;toast("🗑️ Dumped "+Math.round(lb)+" lb of yard waste. Tipping fee −"+money(v))}
 SFX.play(chip?"cash":"drop");haptic("light");save()}

