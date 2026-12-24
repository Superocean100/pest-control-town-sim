/* Landscaping work (1.0): mowing, trimming, edging, blowing, hedges and tree pruning, yard-waste piles,
   trailers, the four dumps at the edge of town, fuel and blades. */

/* ---------- job generation ---------- */
function lawnEdgePt(L,side){var r=L.lawn;if(!r)return yardPt(L);var t=Math.random()-.5;
 /* side: "front" = the edge nearest the street, else a random side or back edge */
 var fz=L.f>0?1:-1;if(side==="front")return[r.x+t*r.w*.8,r.z+fz*(r.d/2-.3)];
 var e=Math.floor(Math.random()*3);if(e===0)return[r.x-r.w/2+.3,r.z+t*r.d*.8];if(e===1)return[r.x+r.w/2-.3,r.z+t*r.d*.8];return[r.x+t*r.w*.8,r.z-fz*(r.d/2-.3)]}
function landJob(c,L,sv,add,s){
 if(sv==="mow"){if(!L.lawn)return;/* a mowing visit always has mowing to do; somebody calling once has usually let it go */c.gh=Math.max(3.2,c.gh||(c.plan?3.6:3.6+Math.random()*3));
  {var tall=c.gh>5;add("mow",[L.lawn.x,L.lawn.z],tall?"Mow the lawn (tall grass)":null,{lawn:1,hp:tall?1.5:1});
   add("trim",lawnEdgePt(L,"front"),null,{bd:1});add("blow",lawnEdgePt(L,"front"))}
  if(s===2&&Math.random()<.75)add("leaves",[L.lawn.x+.5,L.lawn.z+.5],null,{lawn:1})}
 if(sv==="tree"){var hasBed=L.rocks&&L.rocks.length;
  if(hasBed||Math.random()<.6)shrubPts(L,rint(1,3)).forEach(function(t){add("hedge",[t.x,t.z],"Shape the "+spName(t.k).toLowerCase(),{sp:t.k})});
  var w={cclean:3,craise:2.5,cthin:2,creduce:1},tot=0,k;for(k in w)tot+=w[k];
  for(var j=0,m=rint(1,2);j<m;j++){var r=Math.random()*tot,p="cclean";for(k in w){r-=w[k];if(r<=0){p=k;break}}var tt=lotTrees(L).filter(function(t){return !spShrub(t.k)&&t.k!=="palm"&&t.k!=="cypress"}),tq=tt.length?tt[(j+Math.floor(Math.random()*tt.length))%tt.length]:null;if(tq)add(p,[tq.x,tq.z],null,{sp:tq.k});else add(p,yardPt(L))}}}
function grassGrow(c){if(c.pile>0){c.sat=Math.max(0,c.sat-8);var fee=Math.round(c.pile/100*DUMPFEE*2*100)/100;CO.money-=fee;ledAdd("Dump fees & mulch",-fee);CO.pileMsg=(CO.pileMsg||0)+1;c.pile=0;pileMesh(c)}
 if(c.svc.indexOf("mow")<0)return;c.gh=Math.min(8,(c.gh||3)+(SEAS[season()].grow||.4)*(.8+Math.random()*.6)*7/Math.max(3,c.plan||7))}

/* ---------- looks ---------- */
function taskLook(s,P,g){var p=s.p;if(isBorder(s))return;/* the border grass itself is drawn by mowing.js */
 if(p==="trim"){for(var i=0;i<7;i++)sbox(.08,.4+Math.random()*.3,.08,0x6aa040,(Math.random()-.5)*1.4,.25,(Math.random()-.5)*.5,g)}
 else if(p==="edge"){sbox(1.8,.12,.3,0x5aa040,0,.12,0,g)}
 else if(p==="blow"){for(var i=0;i<6;i++)sbox(.3,.05,.3,0x8fc060,(Math.random()-.5)*1.6,.09,(Math.random()-.5)*1.2,g)}
 else if(p==="hedge"){var b=sbox(1.4,1,1.1,0x3f8a3a,0,.5,0,g);for(var i=0;i<5;i++)sbox(.12,.4,.12,0x4fa04a,(Math.random()-.5)*1.2,1.15,(Math.random()-.5)*.9,g);s.pe.push({m:b,st:1,plant:1})}
 else if(P.task==="prune"){var big=p==="creduce"||p==="cthin";sbox(.45,big?3:2.2,.45,0x6a4a2a,0,big?1.5:1.1,0,g);sbox(big?3.4:2.6,2,big?3.4:2.6,0x2f7a35,0,big?3.6:2.9,0,g);sbox(1.8,1.3,1.8,0x2f7a35,0,big?5:4.2,0,g);
  /* the limbs you cut: dead (crown cleaning) or low (crown raising) */
  var lc=p==="cclean"?0x7a5a3a:0x3f7a35;for(var i=0;i<3;i++){var a=i*2.1,lb=sbox(1.4,.18,.18,lc,Math.cos(a)*1.2,p==="craise"?1.4:3+i*.4,Math.sin(a)*1.2,g);lb.rotation.y=a;s.pe.push({m:lb,st:1})}}}

/* ---------- doing the work ---------- */
var LANDW=0,LANDTIP={},BDT=0;
function taskTool(){var s=held(),t=toolOf(s);return t&&t.w?{s:s,t:t,k:s.k}:null}
var SHT=0;
function landTreat(near,cu,dt){var P=PE[near.p],ht=taskTool();LANDW-=dt;
 if(!ht||(ht.t.w!==P.task&&!(ht.t.also&&ht.t.also.indexOf(P.task)>=0))){if(LANDW<=0){toast("🧰 "+P.n+" needs a "+TASKW[P.task]+" in your hand."+(P.task==="mow"?" Buy one at 🔧 Equipment.":""));SFX.play("buzz");LANDW=1.8}return false}
 var t=ht.t,s=ht.s;
 if(P.task==="prune"&&t.tier<P.min){if(LANDW<=0){toast("🪚 "+P.n+" needs a "+["","pruning tool","pruning saw","pole saw","chainsaw or a lift","lift"][P.min]+" or better.");SFX.play("buzz");LANDW=1.8}return false}
 if(t.gas){s.f=s.f==null?100:s.f;if(s.f<=0){if(LANDW<=0){toast("⛽ Out of gas. Walk back to your truck to refuel.");SFX.play("buzz");LANDW=2}return false}s.f=Math.max(0,s.f-dt*(t.ride?.9:.6))}
 var rate=t.rate*(1+.1*Math.max(0,CO.lvl-1)*.2);if(t.gas&&/mow|trim|hedge/.test(t.w)){s.b=s.b==null?100:s.b;s.b=Math.max(0,s.b-dt*.25);if(s.b<30){rate*=.6;if(!LANDTIP.dull){LANDTIP.dull=1;toast("🔪 The blade is dull: work is slower. Sharpen it at your storage room.")}}}
 if(P.task==="prune"&&t.rough&&P.min<4&&!near.rough){near.rough=1;cu.sat=Math.max(0,cu.sat-6);toast("⚠️ A chainsaw is too rough for "+P.n.toLowerCase()+". The customer saw big ugly cuts (−satisfaction). Use the right tool.");SFX.play("buzz");haptic("warn")}
 if(P.swath){MWS=t;var cov=swathPaint(near,ht.k,dt);near.prog=cov/SWNEED;near.idle=0;
  if(!LANDTIP[near.p]){LANDTIP[near.p]=1;toast(P.task==="plow"?"❄️ Push the snow in passes. Your "+(t.n||"tool")+" clears a "+Math.round(t.deck/.3048*10)/10+" ft path each pass.":P.task==="aerate"||P.task==="seed"?"🕳️ Walk the lawn in passes. Each pass covers "+Math.round(t.deck/.3048*10)/10+" ft.":P.task==="mow"?"🟩 Mow in stripes. Your "+Math.round(t.deck/.0254)+"\" deck cuts a "+Math.round(t.deck/.3048*10)/10+" ft stripe each pass.":"🍂 Walk the lawn in stripes to blow the leaves into a pile.")}
  if(P.task==="mow"&&!near.sprk&&Math.random()<dt*.004){near.sprk=1;CO.money-=35;ledAdd("Damage repairs",-35);cu.sat=Math.max(0,cu.sat-3);toast("💥 You clipped a sprinkler head! −$35 to fix it.");SFX.play("buzz");haptic("warn")}}
 else if(isBorder(near)){var bc=borderCut(near,t);near.idle=0;MWS=t;if(!LANDTIP.bd){LANDTIP.bd=1;toast("🌿 Keep it running and walk around the edge of the lawn. It trims the tall grass and cuts a clean brown line.")}
  if(bc)BDT=0;else if((BDT=(BDT||0)+dt)>5&&LANDW<=0){LANDW=5;toast("🌿 "+Math.round(Math.min(1,near.prog)*100)+"% edged. Follow the tall grass that's left along the edge.")}}
 else if(isShrub(near)){MWS=t;near.idle=0;near.tk=ht.k;var sc=shrubCut(near,t,rate,dt);if(sc>0){SHT=0}else if((SHT+=dt)>1.6&&LANDW<=0){LANDW=4;toast(sc<0?"✂️ Step up to the bush.":"✂️ This side is done ("+Math.round(near.prog*100)+"%). Walk around to the shaggy side.")}
  if(!LANDTIP.sh){LANDTIP.sh=1;toast("✂️ Hold it and walk around the bush. The blades cut the shaggy growth back to a clean square.")}}
 else{MWS=t;if(Math.hypot(near.x-pl.position.x,near.z-pl.position.z)>.2)pl.rotation.y=Math.atan2(near.x-pl.position.x,near.z-pl.position.z);near.prog+=dt/(6*near.hp)*rate;near.idle=0}
 if(near.prog>=1){if(P.swath)swathClear(near);clearSpot(near,ht.k)}
 if(Math.random()<dt*3)haptic("light");return true}
/* finishing a task: grass is short again, yard waste piles up */
function landDone(cu,s,k){var P=PE[s.p],t=TOOLS[k]||{};
 if(s.p==="mow"){cu.gh=2.6;cu.health=Math.min(100,cu.health+2);var lb=Math.round(P.debris*(PROP[LOTS[cu.lot].prop].fl[0]/12)*(t.bag?1:.25));if(t.bag)pileAdd(cu,lb);else if(lb>15)cu.clump=1}
 else if(s.p==="blow"){cu.clump=0}
 else if(P.debris)pileAdd(cu,P.debris)}
function pileAdd(cu,lb){cu.pile=(cu.pile||0)+lb;var L=LOTS[cu.lot];if(cu.ppx==null){var d=lotDoor(L);var p=lw(L,PROP[L.prop].fl[0]/2+3.2,PROP[L.prop].fl[1]/2+2.5);cu.ppx=p[0];cu.ppz=p[1]}pileMesh(cu)}

/* ---------- yard-waste piles ---------- */
var PILEM={};
function pileMesh(cu){var g=PILEM[cu.id];if(!cu.pile||cu.pile<1){if(g){sc.remove(g);delete PILEM[cu.id]}cu.pile=0;return}
 if(!g){g=new T.Group();PILEM[cu.id]=g;sc.add(g)}while(g.children.length)g.remove(g.children[0]);var n=Math.min(6,1+Math.floor(cu.pile/60));
 for(var i=0;i<n;i++)box(.9+Math.random()*.4,.35+Math.random()*.25,.8,i%2?0x6a8a3a:0x7a6a3a,(Math.random()-.5)*1.4,.2+i*.05,(Math.random()-.5)*1.1,g);
 g.position.set(cu.ppx,0,cu.ppz)}
function buildPiles(){for(var k in PILEM)sc.remove(PILEM[k]);PILEM={};CO.cust.forEach(function(c){if(c.pile>0&&c.ppx!=null)pileMesh(c)})}
function pileNear(){var best=null,bd=3.2;CO.cust.forEach(function(c){if(!(c.pile>0)||c.ppx==null)return;var d=Math.hypot(pl.position.x-c.ppx,pl.position.z-c.ppz);if(d<bd){bd=d;best=c}});return best}

/* ---------- trailers and loads ---------- */
function bedLbs(f){var t=TRUCKS[f.t];return t.van?150:t.kg>=2000?600:300}
function loadCap(f){return bedLbs(f)+(f.trl?Math.round(TRAILERS[f.trl.t].lbs*(TRUCKS[f.t].tow||1)):0)}
function truckFor(r){var bi=-1,bd=r||16;CO.fleet.forEach(function(f,i){var d=Math.hypot(pl.position.x-f.x,pl.position.z-f.z);if(d<bd){bd=d;bi=i}});return bi}
function loadPile(cu){var i=truckFor(24);if(i<0){toast("🚚 Park a truck (or truck and trailer) next to the pile to load it.");SFX.play("buzz");return}
 var f=CO.fleet[i],room=loadCap(f)-(f.dl||0);if(room<=0){toast("🚛 Truck #"+(i+1)+" is full ("+loadCap(f)+" lb). Take it to a dump ("+dumpHint()+").");SFX.play("buzz");return}
 var mv=Math.min(room,cu.pile);f.dl=(f.dl||0)+mv;cu.pile-=mv;pileMesh(cu);trailerLook(i);SFX.play("drop");haptic("light");
 toast("🍂 Loaded "+Math.round(mv)+" lb of yard waste on truck #"+(i+1)+" ("+Math.round(f.dl)+"/"+loadCap(f)+" lb)"+(cu.pile>0?". "+Math.round(cu.pile)+" lb still in the pile.":""));save()}
function buyTrailer(i,k){var f=CO.fleet[i],T0=TRAILERS[k];if(!f||!T0||CO.money<T0.price||lkd(T0))return;if(typeof bigBuy==="function"&&!bigBuy(T0.price,"the "+T0.n))return;
 if(f.trl&&f.trl.mow&&f.trl.mow.length){toast("Unload the mowers from the old trailer first");return}
 var old=f.trl;CO.money-=T0.price;if(old)CO.money+=Math.round(TRAILERS[old.t].price*.5);f.trl={t:k,mow:[]};if(T0.tank){f.trl.g=0;f.trl.k=null}if(XFER&&XFER.a===i)xferStop();f.dl=Math.min(f.dl||0,loadCap(f));trailerLook(i);SFX.play("cash");
 toast("🛒 "+T0.n+" hitched to truck #"+(i+1)+(old?" (old trailer traded in for "+money(Math.round(TRAILERS[old.t].price*.5))+")":""));save();menu(tab)}
function trailerLook(i){var g=FL[i],f=CO.fleet[i];if(!g)return;if(g.trlM){g.remove(g.trlM);g.trlM=null}if(!f.trl)return;
 var T0=TRAILERS[f.trl.t],L=TRUCKS[f.t].m.L,t=new T.Group(),len=f.trl.t==="util"?2.4:f.trl.t==="land"?3.6:4.2,w=f.trl.t==="util"?1.6:2,z0=-L/2-.6-len/2;
 box(.12,.12,1.2,0x333333,0,.45,-L/2-.3,t);/* tongue */
 if(T0.tank){var ln2=T0.tank>=1200?5:T0.tank>=600?4.2:3.4,rr=T0.tank>=1200?.85:T0.tank>=600?.72:.6,zz=-L/2-.6-ln2/2;box(1.9,.14,ln2,0x444444,0,.55,zz,t);cyl(rr,ln2*.82,0xdfe4e8,0,.65+rr,zz,t,"z");
  cyl(rr+.03,.08,0x7a7a7a,0,.65+rr,zz+ln2*.38,t,"z");cyl(rr+.03,.08,0x7a7a7a,0,.65+rr,zz-ln2*.38,t,"z");box(.5,.4,.5,0x2a6aaa,0,1.4+rr*2-.6,zz+ln2*.25,t);box(.6,.5,.4,0x222222,.5,.85,zz-ln2/2+.3,t);cyl(.26,.34,0xc0392b,-.5,1.05,zz-ln2/2+.3,t,"x");
  if(T0.tank>=1200)[-1,1].forEach(function(sd){cyl(.34,.25,0x222222,sd*1.1,.34,zz+.6,t,"x")});[-1,1].forEach(function(sd){cyl(.34,.25,0x222222,sd*1.1,.34,zz-.2,t,"x")});g.add(t);g.trlM=t;return}
 if(f.trl.t==="enc"){box(w,1.9,len,0xe8e8e8,0,1.4,z0,t)}else if(f.trl.t==="chip"){box(1.4,1.2,1.6,0xd8a020,0,1,z0+.4,t);box(.5,.5,1.6,0xd8a020,0,1.9,z0-.6,t);box(.3,.3,1.4,0x555555,0,2.3,z0+.9,t)}
 else{box(w,.12,len,0x555555,0,.55,z0,t);box(.06,f.trl.t==="dump"?.9:.4,len,0x555555,-w/2,.8,z0,t);box(.06,f.trl.t==="dump"?.9:.4,len,0x555555,w/2,.8,z0,t);
  if(f.trl.t!=="dump")box(w,.9,.06,0x555555,0,1,z0-len/2,t);else box(w,.9,.06,0x555555,0,.95,z0-len/2,t)}
 [-1,1].forEach(function(sd){cyl(.34,.25,0x222222,sd*(w/2+.15),.34,z0,t,"x")});
 /* the load and the mowers you can see */
 var fill=Math.min(1,(f.dl||0)/Math.max(1,loadCap(f)));if(fill>.02&&f.trl.t!=="enc"&&f.trl.t!=="chip")box(w*.9,.9*fill,len*.85,0x6a7a3a,0,.6+.45*fill,z0,t);
 if((f.trl.mow||[]).length){var ts=trlSpots(f);f.trl.mow.forEach(function(k,j){if(f.trl.t!=="enc"&&ts[j])mowOnTrl(k,ts[j],t)})}
 g.add(t);g.trlM=t}

/* mowers on and off the trailer */
function trailerNear(){var i=truckFor(8);return i>=0&&CO.fleet[i].trl?i:-1}
function mowerLoad(i){var f=CO.fleet[i],s=held(),t=toolOf(s);if(!t||!(t.big||t.w==="mow"))return false;if(f.trl.mow.length>=TRAILERS[f.trl.t].mow){toast("No mower spot left on that trailer");SFX.play("buzz");return true}
 f.trl.mow.push(s.k);CO.inv.hot[CO.hand]=null;rebar();trailerLook(i);SFX.play("latch");toast("🚜 "+t.n+" strapped onto the trailer");save();return true}
function mowerUnload(i){var f=CO.fleet[i];if(!f.trl||!f.trl.mow.length)return false;var k=f.trl.mow[f.trl.mow.length-1],h=CO.inv.hot;
 if(h[CO.hand]){var fr=-1;for(var j=0;j<hotSize();j++)if(!h[j]){fr=j;break}if(fr<0){toast("Free a hotbar slot to take the mower off");return true}CO.hand=fr}
 f.trl.mow.pop();h[CO.hand]={t:1,k:k};rebar();trailerLook(i);SFX.play("latch");toast("🚜 "+TOOLS[k].n+" off the trailer. You're holding it.");save();return true}
/* getting in a truck while holding a big mower: strap it on first */
function bigOnBoard(i){var s=held(),t=toolOf(s);if(!t||!t.big)return true;var f=CO.fleet[i];
 if(f.trl&&f.trl.mow.length<TRAILERS[f.trl.t].mow){f.trl.mow.push(s.k);CO.inv.hot[CO.hand]=null;rebar();trailerLook(i);toast("🚜 "+t.n+" loaded on the trailer");return true}
 toast("🚜 "+t.n+" doesn't fit in the cab. Hitch a trailer with a free mower spot (🚚 Truck dealer), or park it in the storage room.");SFX.play("buzz");return false}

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

/* ---------- fuel and blades ---------- */
var FUELT=0;
function landTick(dt){FUELT-=dt;if(FUELT>0||!CO)return;FUELT=1;
 if(drv<0&&truckFor(7)>=0){var cost=0;["hot","pk"].forEach(function(a){invArr(a).forEach(function(s){var t=toolOf(s);if(t&&t.gas&&s.f!=null&&s.f<99){cost+=(100-s.f)*.04;s.f=100}})});
  if(cost>.5){cost=Math.round(cost*100)/100;CO.money-=cost;ledAdd("Fuel & blades",-cost);toast("⛽ Refueled your equipment: −"+money(cost))}}
 if(atStorage()){var n=0;["hot","pk","st"].forEach(function(a){invArr(a).forEach(function(s){var t=toolOf(s);if(t&&s.b!=null&&s.b<60){s.b=100;n++}})});if(n){CO.money-=10*n;ledAdd("Fuel & blades",-10*n);toast("🔪 Sharpened "+n+" blade"+(n>1?"s":"")+": −"+money(10*n))}}}

/* ---------- mower you're holding: speed and look ---------- */
function toolSpeed(){var t=toolOf(held());return t&&t.spd?t.spd:1}
function toolMesh(s,hand,root){var t=toolOf(s);if(!t||!t.w)return false;
 if(t.w==="mow"){var g=new T.Group();g.name="mowerM";if(t.ride){box(1.3,.35,1.5,t.c||0xd84a2a,0,.45,.3,g);box(.6,.5,.6,0x222222,0,.75,-.1,g);box(1.5,.15,.9,0x333333,0,.25,1.1,g);
   [[-.6,-.4],[.6,-.4]].forEach(function(w){cyl(.3,.2,0x222222,w[0],.3,w[1],g,"x")})}else{box(.6,.3,.7,t.c||(t.k==="mow1"?0x4a7a3a:0xd84a2a),0,.25,1,g);box(.05,.8,.05,0x333333,-.25,.6,.5,g);box(.05,.8,.05,0x333333,.25,.6,.5,g);box(.6,.05,.05,0x333333,0,1,.35,g);if(t.bag)box(.5,.4,.4,0x2a4a2a,0,.4,.45,g)}
  root.add(g);return true}
 var c=t.c||(t.w==="blow"?0xd84a2a:t.w==="hedge"?0xe0a020:t.w==="prune"?0x8a6a3a:0xd84a2a);
 if(t.w==="bpk"){box(.45,.6,.3,c,0,.2,-.35,hand);box(.04,.04,.9,0x333333,0,-.1,.4,hand);return true}
 if(t.w==="trim"||t.w==="edge"||t.k==="prun3"){box(.06,.06,1.6,0x444444,0,-.2,.7,hand);box(.25,.2,.3,c,0,0,-.1,hand)}
 else if(t.w==="blow"){box(.3,.3,.4,c,0,0,0,hand);box(.12,.12,.9,0x333333,0,-.2,.5,hand)}
 else if(t.w==="hedge"){box(.2,.2,.4,c,0,0,0,hand);box(.08,.02,1,0xcccccc,0,0,.6,hand)}
 else box(.2,.15,.6,c,0,0,.25,hand);return true}

/* ---------- owning tools (for techs and the store) ---------- */
function allToolSpots(){var a=[];["hot","pk","st"].forEach(function(p){invArr(p).forEach(function(s){if(s&&s.t)a.push(s.k)})});
 CO.fleet.forEach(function(f){(f.inv||[]).forEach(function(s){if(s&&s.t)a.push(s.k)});if(f.trl)(f.trl.mow||[]).forEach(function(k){a.push(k)})});return a}
function ownTool(k){return allToolSpots().indexOf(k)>=0}
function ownKind(w,tier){var best=null;allToolSpots().forEach(function(k){var t=TOOLS[k];if(t&&t.w===w&&(t.tier||9)>=tier&&(!best||t.rate>TOOLS[best].rate))best=k});return best}
/* a tech does the yard work: grass is cut, the yard waste gets hauled (dump fee) */
function techLand(c,it,k){var P=PE[it.p],t=TOOLS[k];it.done=1;if(it.p==="mow"){c.gh=2.6;c.health=Math.min(100,c.health+2)}
 if(P.debris&&(it.p!=="mow"||t.bag)){var fee=Math.round(P.debris/100*DUMPFEE*100)/100;CO.money-=fee;ledAdd("Dump fees & mulch",-fee)}}
