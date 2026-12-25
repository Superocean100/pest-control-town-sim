/* Things falling out of an open bed (split from truckgear.js, loads after it) */
/* ---------- things falling out of an open bed ---------- */
var DROPM=[];
function dropItem(it,x,z){CO.drops=CO.drops||[];CO.drops.push({it:it,x:x,z:z,d:CO.day});mkDrop(CO.drops.length-1)}
function mkDrop(i){var d=CO.drops[i],c=d.it.t?0x777777:(PRs[d.it.k]&&PRs[d.it.k].c)||0xcccccc,g=new T.Group();box(.42,.36,.34,c,0,.18,0,g);box(.44,.06,.36,0xffffff,0,.38,0,g);
 g.position.set(d.x,0,d.z);g.rotation.y=Math.random()*3;sc.add(g);DROPM[i]=g}
function buildDrops(){DROPM.forEach(function(g){if(g)sc.remove(g)});DROPM=[];(CO.drops||[]).forEach(function(d,i){mkDrop(i)})}
function spillCheck(i,speed){var f=CO.fleet[i];if(speed<9||Math.random()>.45)return;var oc=truckComps(i).filter(function(c){return c.open}),cand=[];
 oc.forEach(function(c){for(var j=c.a;j<c.a+c.s;j++)if(f.inv[j])cand.push(j)});if(!cand.length)return;var j=R(cand),it=f.inv[j];f.inv[j]=null;
 var bx=f.x-Math.sin(f.h)*(TRUCKS[f.t].m.L/2+1.2)+(Math.random()-.5)*2,bz=f.z-Math.cos(f.h)*(TRUCKS[f.t].m.L/2+1.2)+(Math.random()-.5)*2;dropItem(it,bx,bz);bedLoad(i);
 SFX.play("buzz");haptic("warn");toast("📦 "+slotName(it)+" bounced out of the bed! It's on the road behind you. Closed cabinets keep things put.");logEv("spill "+(it.k||""))}
var DROPW=0;function dropsTick(dt){DROPW-=dt;if(drv>=0||!CO.drops||!CO.drops.length)return;
 for(var i=CO.drops.length-1;i>=0;i--){var d=CO.drops[i];if(Math.hypot(pl.position.x-d.x,pl.position.z-d.z)>1.3)continue;
  var it=d.it,left=addItem(it.t?{t:1,k:it.k}:{k:it.k,u:it.u},["hot","pk"].concat(nearTrucks()));
  if(left>0&&!it.t){it.u=left;if(DROPW<=0){toast("No room to pick that up. Free a slot first.");DROPW=3}continue}if(left>0){if(DROPW<=0){toast("No room to pick that up. Free a slot first.");DROPW=3}continue}
  sc.remove(DROPM[i]);DROPM.splice(i,1);CO.drops.splice(i,1);SFX.play("click");toast("📦 Picked up "+slotName(it));rebar();save()}}

