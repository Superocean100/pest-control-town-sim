/* Doing yard work (split from landwork.js, loads after it) */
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
var SHHT=0;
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
 else if(isShrub(near)){MWS=t;near.idle=0;near.tk=ht.k;var sc=shrubCut(near,t,rate,dt);if(sc>0){SHHT=0}else if((SHHT+=dt)>1.6&&LANDW<=0){LANDW=4;toast(sc<0?"✂️ Step up to the bush.":"✂️ This side is done ("+Math.round(near.prog*100)+"%). Walk around to the shaggy side.")}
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

