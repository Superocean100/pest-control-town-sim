/* Trailers and loads (split from landwork.js, loads after it) */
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

