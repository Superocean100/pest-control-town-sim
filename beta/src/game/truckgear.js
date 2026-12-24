/* Trucks, part 2: early-90s truck models, things bouncing out of open beds,
   spray tanks with hose reels, and lawn swaths (6 ft passes) for full-lawn treatments. */

/* ---------- models ---------- */
var CYLG=null;function cyl(r,len,c,x,y,z,p,axis){if(!CYLG)CYLG=new T.CylinderGeometry(1,1,1,14);var m=new T.Mesh(CYLG,mat(c));m.scale.set(r,len,r);
 if(axis==="x")m.rotation.z=Math.PI/2;else if(axis==="z")m.rotation.x=Math.PI/2;m.position.set(x,y,z);p.add(m);return m}
function darker(c,k){var o=new T.Color(c);o.multiplyScalar(k||.72);return o.getHex()}
function truckModel(k,col,sk){var t=TRUCKS[k]||TRUCKS.rancher,M=t.m,SK=sk===undefined||!skidOK(k)?null:(sk||"none");if(SK&&SK!=="fac_"+k)t=Object.assign({},t,{tanks:[]});g=new T.Group(),L=M.L,W=M.W,r=M.dual?.46:.42,pm=[],pm2=[];g.pm=pm;g.pm2=pm2;g.reels=[];g.tankM=[];
 var CHR=0xcfd3d6,BLK=0x1c1c1c,GL=0xa9d4ea,dk=darker(col);
 function B(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)}
 function P(w,h,d,x,y,z){var m=B(w,h,d,col,x,y,z);pm.push(m);return m}
 function P2(w,h,d,x,y,z){var m=B(w,h,d,dk,x,y,z);pm2.push(m);return m}
 /* wheels: front axle under the hood (or cab for a cabover), rear axle near the back */
 var fz=M.b==="cabover"?L/2-.9:L/2-.85,rz=-L/2+(M.b==="stake"||M.b==="cabover"?1.6:1.2);
 [[fz,0],[rz,M.dual?1:0]].forEach(function(a){[-1,1].forEach(function(s){cyl(r,.3,BLK,s*(W/2-.18),r,a[0],g,"x");cyl(r*.55,.32,0xb8b8b8,s*(W/2-.17),r,a[0],g,"x");
  if(a[1])cyl(r,.3,BLK,s*(W/2-.5),r,a[0],g,"x")})});
 B(W*.62,.22,L*.94,0x2a2a2a,0,r+.08,-.05);
 B(W+.04,.22,.18,CHR,0,r+.12,L/2-.02);B(W*.9,.16,.14,CHR,0,r+.12,-L/2+.05);
 [-1,1].forEach(function(s){B(.16,.14,.05,0xc0262a,s*(W/2-.12),r+.55,-L/2+.02)});
 if(M.b==="cabover"){
  /* flat-nose cab sitting over the front wheels */
  var cz=L/2-.85;P(W,1.25,1.7,0,r+.95,cz);P(W*.98,.75,1.55,0,r+1.95,cz-.03);
  B(W*.86,.6,.05,GL,0,r+1.95,L/2+.01);[-1,1].forEach(function(s){B(.05,.5,.7,GL,s*(W/2+.005),r+1.95,cz+.25);B(.08,.4,.08,BLK,s*(W/2+.15),r+1.9,L/2-.15);
   B(.3,.2,.05,0xfff3c4,s*W*.34,r+.55,L/2+.03);B(.12,.16,.05,0xffa020,s*(W/2-.08),r+.55,L/2+.03)});
  B(W*.6,.32,.05,BLK,0,r+.6,L/2+.02);P2(W+.02,.14,1.72,0,r+1.3,cz);
  /* deck, underbody compartments, tanks, reels, rear locker */
  var d0=cz-.85,dl=d0+L/2,dz=(d0-L/2)/2;B(W,.12,dl,0x6e6e6e,0,r+.75,dz);
  [-1,1].forEach(function(s){var cb=B(.5,.62,dl*.62,0xd5d8da,s*(W/2-.25),r+.35,dz+.1);for(var i=0;i<4;i++)B(.02,.03,dl*.6,0x9aa0a4,s*(W/2+.005),r+.15+i*.14,dz+.1);B(.04,.08,.2,CHR,s*(W/2+.02),r+.55,dz+.1)});
  B(W*.92,1,.6,0xd5d8da,0,r+1.3,d0-.33);B(W*.6,.02,.02,0x9aa0a4,0,r+1.5,d0-.64);
  if(M.tin){var zz=d0-.7;t.tanks.forEach(function(gal,i){var rr=gal>=400?.8:gal>=300?.72:.62;var m=cyl(rr,W*.94,0xc9ccce,0,r+.85+rr,zz-rr,g,"x");g.tankM.push(m);[-1,1].forEach(function(s){cyl(rr+.02,.06,0x777777,s*W*.4,r+.85+rr,zz-rr,g,"x")});B(.5,.06,.5,0x777777,0,r+.85+rr*2,zz-rr);zz-=rr*2+.12})}
  else{tankM(g,t.tanks[0],0,r+.82,d0-1.55,"z");tankM(g,t.tanks[1],-.5,r+.82,-L/2+1.35,"z");tankM(g,t.tanks[2],.5,r+.82,-L/2+1.35,"z")}
  if(t.tanks.length)[-.7,0,.7].forEach(function(x){reel(g,x,r+1.05,-L/2+.35)});else g.bed={x:0,y:r+.81,z:dz-.3,w:W*.85,d:dl*.8}}
 else if(M.b==="van"){
  P(W,.9,M.hood,0,r+.55,L/2-M.hood/2);B(W*.7,.3,.05,BLK,0,r+.6,L/2+.01);
  [-1,1].forEach(function(s){B(.3,.18,.05,0xfff3c4,s*W*.33,r+.62,L/2+.02);B(.08,.3,.12,BLK,s*(W/2+.12),r+1.35,L/2-M.hood-.2)});
  var bl=L-M.hood;P(W,M.H-.45,bl,0,r+(M.H-.45)/2+.12,-L/2+bl/2);B(W*.86,.55,.05,GL,0,r+1.45,L/2-M.hood-.01);
  [-1,1].forEach(function(s){B(.05,.5,.8,GL,s*(W/2+.005),r+1.45,L/2-M.hood-.5)});P2(W+.02,.16,bl,0,r+.85,-L/2+bl/2);
  B(.03,M.H-.6,.03,0x555555,0,r+1.1,-L/2-.005)}
 else if(M.b==="jeep"){
  /* Jepson: flat fenders, seven-slot grille, round lamps, soft top; the Gladius adds a short bed */
  var hd=1.25,hz2=L/2-hd/2;P(W*.82,.6,hd,0,r+.72,hz2);[-1,1].forEach(function(s){B(.32,.08,hd+.4,0x222222,s*(W/2-.12),r+.72,hz2-.1);B(.3,.08,.9,0x222222,s*(W/2-.12),r+.55,-L/2+.8)});
  B(W*.62,.5,.05,BLK,0,r+.75,L/2+.01);for(var i=0;i<7;i++)B(.04,.42,.06,dk,(i-3)*W*.075,r+.75,L/2+.02);[-1,1].forEach(function(s){cyl(.11,.06,0xfff3c4,s*W*.34,r+.82,L/2+.03,g,"z")});
  B(W*.9,.1,.16,BLK,0,r+.32,L/2+.05);var tl=M.bed?2.1:L-hd-.2,tz=L/2-hd-tl/2;P(W,.62,tl,0,r+.82,tz);B(W*.86,.45,.05,GL,0,r+1.42,L/2-hd-.02);
  B(W*.96,.65,tl*.9,0x2a2a2a,0,r+1.48,tz-.05);[-1,1].forEach(function(s){B(.04,.36,tl*.6,GL,s*(W*.48+.01),r+1.45,tz+.05)});P2(W+.02,.12,tl,0,r+.62,tz);
  if(M.bed){var bl3=L-hd-tl,bz3=-L/2+bl3/2;B(W*.92,.08,bl3,0x2e2e2e,0,r+.55,bz3);[-1,1].forEach(function(s){P(.08,.5,bl3,s*W*.46,r+.82,bz3)});P(W*.92,.5,.08,0,r+.82,-L/2+.04);
   if(t.tanks.length){tankM(g,t.tanks[0],0,r+.6,bz3+.1,"x");reel(g,0,r+.6,-L/2+.3)}else g.bed={x:0,y:r+.6,z:bz3,w:W*.8,d:bl3*.85}}
  else{cyl(.36,.24,0x222222,0,r+.9,-L/2-.1,g,"z");if(t.tanks.length){tankM(g,t.tanks[0],0,r+.75,-L/2+.75,"x");reel(g,.45,r+.75,-L/2+.3)}}}
 else{
  /* conventional: long hood, boxy cab */
  var hz=L/2-M.hood/2,cb2=L/2-M.hood-M.cab/2;P(W*.96,.62,M.hood,0,r+.6,hz);
  B(W*.72,.4,.05,BLK,0,r+.62,L/2+.01);
  if(M.gr==="crate"){/* crate grille, a centre bar and square stacked lamps */for(var i=0;i<4;i++)B(.03,.38,.06,CHR,(i-1.5)*W*.16,r+.62,L/2+.015);B(W*.72,.07,.07,CHR,0,r+.64,L/2+.02);B(.16,.1,.07,0xd8b030,0,r+.64,L/2+.03)}
  else if(M.gr==="cross"){/* big-rig crosshair grille that stands up past the hood */B(W*.62,.62,.06,CHR,0,r+.72,L/2+.01);B(W*.58,.06,.08,CHR,0,r+.72,L/2+.03);B(.07,.58,.08,CHR,0,r+.72,L/2+.03);for(var i=0;i<2;i++)[-1,1].forEach(function(s){B(.03,.5,.07,0x777777,s*W*(.08+i*.1),r+.72,L/2+.02)})}
  else if(M.gr==="tok"){B(W*.76,.44,.05,CHR,0,r+.62,L/2+.008);B(W*.7,.38,.06,BLK,0,r+.62,L/2+.012);for(var i=0;i<3;i++)B(W*.66,.025,.07,0x9a9a9a,0,r+.5+i*.12,L/2+.02);B(.22,.16,.08,CHR,0,r+.63,L/2+.035);B(.12,.08,.09,0xb02a2a,0,r+.63,L/2+.04)}
  else for(var i=0;i<3;i++)B(W*.7,.03,.06,CHR,0,r+.5+i*.12,L/2+.015);
  [-1,1].forEach(function(s){if(M.gr==="crate"){B(.3,.12,.06,0xfff3c4,s*W*.36,r+.74,L/2+.02);B(.3,.1,.06,0xfff3c4,s*W*.36,r+.6,L/2+.02)}else B(.34,.2,.06,0xfff3c4,s*W*.34,r+.68,L/2+.02);B(.12,.2,.06,0xffa020,s*(W/2-.06),r+.68,L/2+.02);B(.08,.3,.14,BLK,s*(W/2+.14),r+1.45,L/2-M.hood-.1)});
  P(W,.8,M.cab,0,r+.65,cb2);P(W*.94,.7,M.cab*.86,0,r+1.4,cb2-.05);B(W*.84,.5,.05,GL,0,r+1.42,L/2-M.hood-.04);
  [-1,1].forEach(function(s){if(M.crew){/* crew cab: front and rear door windows, and a door seam */B(.05,.46,M.cab*.36,GL,s*(W*.47+.005),r+1.42,cb2+M.cab*.24);B(.05,.46,M.cab*.32,GL,s*(W*.47+.005),r+1.42,cb2-M.cab*.2);B(.02,.75,.03,0x333333,s*(W/2+.005),r+.85,cb2+.02)}else B(.05,.46,M.cab*.55,GL,s*(W*.47+.005),r+1.42,cb2+.05)});P2(W*.97,.14,M.hood+M.cab,0,r+.42,L/2-(M.hood+M.cab)/2);
  var b0=L/2-M.hood-M.cab,bl2=b0+L/2,bz=(b0-L/2)/2;
  if(M.b==="pickup"){B(W*.94,.08,bl2,0x2e2e2e,0,r+.5,bz);[-1,1].forEach(function(s){P(.08,.55,bl2,s*W*.47,r+.8,bz);P2(.09,.12,bl2,s*W*.47,r+.6,bz)});
   P(W*.94,.55,.08,0,r+.8,b0-.04);P(W*.94,.55,.08,0,r+.8,-L/2+.04);if(M.box)B(W*.94,.32,.45,0xc9c9c9,0,r+1.22,b0-.3);g.bed={x:0,y:r+.6,z:bz+(M.box?-.25:0),w:W*.8,d:bl2*(M.box?.6:.85)}}
  else if(M.b==="util"){var cw=.55;[-1,1].forEach(function(s){P(cw,.9,bl2,s*(W/2-cw/2),r+.98,bz);var nd=bl2>2.6?3:2;
    for(var i=1;i<nd;i++)B(.02,.84,.03,0x444444,s*(W/2+.005),r+.98,b0-i*bl2/nd);for(var j=0;j<nd;j++)B(.03,.06,.16,CHR,s*(W/2+.02),r+1.2,b0-(j+.5)*bl2/nd)});
   B(W-cw*2,.08,bl2,0x2e2e2e,0,r+.6,bz);P(W-cw*2,.4,.06,0,r+.75,-L/2+.03);
   if(t.tanks.length){tankM(g,t.tanks[0],0,r+.95,bz+.15,"z");reel(g,0,r+.95,-L/2+.45)}else g.bed={x:0,y:r+.65,z:bz,w:W-cw*2-.1,d:bl2*.85}}
  else{/* stake bed with underbody toolboxes */
   B(W,.14,bl2,0x7a5534,0,r+.7,bz);if(!t.tanks.length)g.bed={x:0,y:r+.77,z:bz,w:W*.9,d:bl2*.9};for(var q=0;q<5;q++)[-1,1].forEach(function(s){B(.07,.6,.07,0x4a3520,s*(W/2-.04),r+1.05,b0-.1-q*(bl2-.2)/4)});
   [-1,1].forEach(function(s){B(.06,.08,bl2,0x4a3520,s*(W/2-.04),r+1.3,bz)});
   [-1,1].forEach(function(s){B(.5,.45,1.5,0xd5d8da,s*(W/2-.3),r+.32,b0-1.1);B(.04,.06,.2,CHR,s*(W/2-.03),r+.42,b0-1.1)});
   tankM(g,t.tanks[0],-.48,r+.8,bz+.6,"z");tankM(g,t.tanks[1],.55,r+.8,bz+.4,"z");if(t.tanks.length)[-.5,.5].forEach(function(x){reel(g,x,r+1.05,-L/2+.4)})}}
 if(SK&&SK!=="none"&&SK!=="fac_"+k&&SKIDS[SK]&&g.bed)skidM(g,SKIDS[SK],M);
 return g}
/* a bought skid on the deck: frame, tanks side by side or 2 by 2, a closed aluminium locker at the front, one reel per tank */
function skidM(g,S,M){var b=g.bed,y=b.y,n=S.tanks.length,fz=b.z+b.d/2,bk=b.z-b.d/2;box(b.w*.98,.1,b.d,0x3a3a3a,b.x,y+.05,b.z,g);
 if(S.lock)box(b.w*.96,.55,.55,0xd5d8da,b.x,y+.38,fz-.3,g);var z0=fz-(S.lock?.65:.1),rows=n>2?2:1,cols=n>1?2:1,len=Math.min(1.7,(z0-bk-.5)/rows-.1);
 S.tanks.forEach(function(gal,i){var c=i%cols,rw=Math.floor(i/cols),x=cols>1?(c?1:-1)*b.w*.24:0,z=z0-len/2-rw*(len+.1),rad=Math.min(cols>1?b.w*.22:b.w*.36,gal>=300?.58:gal>=200?.5:gal>=100?.4:.32),m=cyl(rad,len,0xf1efe4,x,y+.1+rad,z,g,"z");g.tankM.push(m)});
 if(S.boom){/* de-icer rig: pump at the back of the tank, boom across the rear bumper with nozzles */var B=BOOMS[S.boom],ry=.5;box(.5,.35,.4,0x2a2a2a,b.x,y+.25,bk+.25,g);box(B.w,.1,.1,0x8a8a8a,0,ry,-M.L/2-.38,g);box(.1,.4,.1,0x555555,-.5,ry+.2,-M.L/2-.25,g);box(.1,.4,.1,0x555555,.5,ry+.2,-M.L/2-.25,g);
  for(var x=-B.w/2+.2;x<=B.w/2;x+=.45)box(.06,.12,.06,0x2a6aaa,x,ry-.1,-M.L/2-.38,g);if(B.w>3.2)[-1,1].forEach(function(s){box(.08,.08,.5,0x8a8a8a,s*B.w/2,ry,-M.L/2-.2,g)})}
 else S.tanks.forEach(function(gal,i){reel(g,(i-(n-1)/2)*Math.min(.62,b.w/n),y+.15,bk+.3)});g.bed=null}
function tankM(g,gal,x,y,z,ax){if(!gal)return;var r=gal>=300?.6:gal>=200?.52:.4,len=gal>=300?2.1:gal>=200?1.7:1.1;
 var m=cyl(r,len,0xf1efe4,x,y+r,z,g,ax);g.tankM.push(m);[-1,1].forEach(function(s){box(r*2.05,.06,.08,0x555555,x,y+r,z+s*len*.35,g)})}
function reel(g,x,y,z){var d=cyl(.26,.34,0xc0392b,x,y+.26,z,g,"x"),d2=cyl(.12,.36,0x2a2a2a,x,y+.26,z,g,"x");(g.reelMs=g.reelMs||[]).push(d,d2);g.reels.push(new T.Vector3(x,y+.3,z-.1))}

/* items you can see in an open bed (just a few boxes so it looks loaded) */
function bedLoad(i){var g=FL[i],f=CO.fleet[i];if(!g||!g.bed)return;if(g.load){g.remove(g.load)}var L0=new T.Group(),c=truckComps(i).filter(function(c){return c.open})[0];g.load=L0;g.add(L0);if(!c)return;
 var items=f.inv.slice(c.a,c.a+c.s).filter(Boolean).slice(0,8),b=g.bed;items.forEach(function(s,j){var col=s.t?0x777777:PRs[s.k].c||0xcccccc,xx=b.x-b.w/2+.25+(j%3)*(b.w-.5)/2,zz=b.z+b.d/2-.3-Math.floor(j/3)*.55;
  box(.38,.34,.32,col,xx,b.y+.17,zz,L0)})}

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

/* ---------- spray tanks and hoses ---------- */
var HOSE=null,HOSEL=null,HOSEW=0,HOSETIP=0;
function tankName(f,j){var t=f.tanks[j];return "Tank "+(j+1)+" ("+tankCaps(f)[j]+" gal)"+(t.k&&t.g>0?": "+PRs[t.k].n+" mix, "+Math.round(t.g)+" gal":": empty")}
/* liquid products you can mix from here: hotbar, pockets, this truck, and the storage room if you're at it */
function mixSrc(ti){var a=["hot","pk","tr"+ti];if(atStorage())a.push("st");return a}
function mixOpts(ti){var have={};mixSrc(ti).forEach(function(a){invArr(a).slice(0,invCap(a)).forEach(function(s){if(s&&!s.t&&PRs[s.k].form==="liquid")have[s.k]=(have[s.k]||0)+s.u})});return have}
/* 1 jug of concentrate makes 25 gallons of spray mix */
var MIXG=25;
function mixTank(ti,j,k,jugs){var f=CO.fleet[ti],t=f.tanks[j],cap=tankCaps(f)[j];if(!t||!PRs[k])return;if(coopGuest()){toast("Only the host can mix tanks in co-op");return}
 if(t.k&&t.k!==k&&t.g>0){toast("That tank has a different mix in it. Drain it first.");return}
 var room=Math.floor((cap-t.g)/MIXG);jugs=Math.min(jugs,room);if(jugs<1){toast("That tank is full");return}
 var kgRoom=truckRoomKg(ti);jugs=Math.min(jugs,Math.floor((kgRoom+jugs*FORMKG.liquid)/(MIXG*GALKG)));if(jugs<1){toast("Too heavy: this truck is at its load limit");return}
 var need=jugs*PRs[k].size,have=mixOpts(ti)[k]||0;if(have<need){jugs=Math.floor(have/PRs[k].size);need=jugs*PRs[k].size}if(jugs<1){toast("You need a full jug of "+PRs[k].n+" for each 25 gallons");return}
 useFrom(mixSrc(ti),k,need);t.k=k;t.g+=jugs*MIXG;SFX.play("pour");haptic("light");toast("🛢️ Mixed "+jugs*MIXG+" gal of "+PRs[k].n+" in tank "+(j+1));logEv("mix "+k+" "+jugs+" tank "+j);rebar();save();menu("Inventory")}
function drainTank(ti,j){var t=CO.fleet[ti].tanks[j];if(!t||!t.g)return;if(!confirm("Drain and rinse tank "+(j+1)+"? The "+Math.round(t.g)+" gallons of mix are lost."))return;t.g=0;t.k=null;SFX.play("pour");save();menu("Inventory")}
function grabHose(ti,j){var f=CO.fleet[ti],t=f.tanks[j];if(skidOf(f)&&SKIDS[skidOf(f)].rig){toast("❄️ A de-icer rig sprays from its rear boom: drive over plowed pavement");return}if(!t||!t.g){toast("Mix something in that tank first");return}HOSE={ti:ti,j:j};HOSETIP=0;SFX.play("click");(function(){var c=near&&near.c?near.c:(spots.find(function(s){return !s.done})||{}).c;if(c){var g=custGal(c);if(g>0)setTimeout(function(){toast("🛢️ About "+g+" gal of mix left to spray at this stop · "+NOZZLES[noz()].e+" "+NOZZLES[noz()].n+" tip")},900)}})();haptic("light");logEv("grab hose "+ti+"/"+j);
 resume();toast("🚿 Hose from tank "+(j+1)+": "+PRs[t.k].n+". Hold TREAT to spray. Up to "+TRUCKS[f.t].hose+" m from the truck. Walk lawns in stripes: each pass sprays a 6 ft swath.")}
function reelIn(q){if(!HOSE)return;HOSE=null;if(HOSEL){sc.remove(HOSEL);HOSEL=null}if(!q){SFX.play("click");toast("🧵 Hose reeled in")}rebar()}
function hoseTank(){if(!HOSE||HOSE.haul)return null;var f=CO.fleet[HOSE.ti];return f&&f.tanks?f.tanks[HOSE.j]:null}
function hoseReelPt(){var f=CO.fleet[HOSE.ti],g=FL[HOSE.ti];if(!g)return null;if(HOSE.haul){var L=TRUCKS[f.t].m.L+5;return new T.Vector3(f.x-Math.sin(f.h)*L/2,1,f.z-Math.cos(f.h)*L/2)}var r=g.reels[Math.min(HOSE.j,g.reels.length-1)]||new T.Vector3(0,1,-TRUCKS[f.t].m.L/2);var v=r.clone();v.applyAxisAngle(new T.Vector3(0,1,0),f.h);v.x+=f.x;v.z+=f.z;return v}
function hoseTick(dt){if(!HOSE)return;var f=CO.fleet[HOSE.ti];if(!f||drv>=0||mode!=="play"&&mode!=="menu"){reelIn(1);return}
 var a=hoseReelPt();if(!a){reelIn(1);return}var len=HOSE.haul&&haulT(f)?haulHose(haulT(f)):TRUCKS[f.t].hose||30,dx=pl.position.x-a.x,dz=pl.position.z-a.z,d=Math.hypot(dx,dz);
 if(d>len){pl.position.x=a.x+dx/d*len;pl.position.z=a.z+dz/d*len;HOSEW-=dt;if(HOSEW<=0){toast("🧵 That's all the hose there is ("+len+" m)");HOSEW=4}}
 /* draw the hose sagging along the ground */
 var ry=pl.rotation.y,hx=pl.position.x+Math.sin(ry)*.45+Math.cos(ry)*.3,hz=pl.position.z+Math.cos(ry)*.45-Math.sin(ry)*.3,n=24,pts=[];
 for(var i=0;i<=n;i++){var u=i/n,y=(1-u)*a.y+u*1.05;y=Math.max(.04,y-Math.sin(u*Math.PI)*Math.min(a.y,1.2));pts.push(a.x+(hx-a.x)*u,y,a.z+(hz-a.z)*u)}
 if(!HOSEL){HOSEL=new T.Group();HOSEL.segs=[];var hm=new T.MeshLambertMaterial({color:0x2f9d4a});if(!CYLG)CYLG=new T.CylinderGeometry(1,1,1,14);
  for(var q=0;q<n;q++){var sm=new T.Mesh(CYLG,hm);HOSEL.add(sm);HOSEL.segs.push(sm)}sc.add(HOSEL)}
 var up=new T.Vector3(0,1,0),A=new T.Vector3(),Bv=new T.Vector3(),D=new T.Vector3();
 for(var j=0;j<n;j++){A.set(pts[j*3],pts[j*3+1],pts[j*3+2]);Bv.set(pts[j*3+3],pts[j*3+4],pts[j*3+5]);D.subVectors(Bv,A);var ln=D.length()||.001,sm=HOSEL.segs[j];
  sm.position.copy(A).addScaledVector(D,.5);sm.scale.set(.045,ln,.045);sm.quaternion.setFromUnitVectors(up,D.divideScalar(ln))}}

/* ---------- lawn swaths ---------- */
/* a lawn-wide job (pre-emergent, fertilizer) is done when you've covered most of the lawn in passes */
var SWATH={};var SWC=.5,SWNEED=.85;
function lawnRect(s){var c=custById(s.c),L=c&&LOTS[c.lot];if(L&&PE[s.p].pave)return L.pave||null;return L&&L.lawn?L.lawn:null}
function isSwath(s){return !!(s&&s.zone&&(PE[s.p].svc==="lawn"||PE[s.p].swath)&&lawnRect(s))}
function swathOf(s){var key=s.c+"/"+s.p;if(SWATH[key]&&SWATH[key].s===s)return SWATH[key];if(SWATH[key])sc.remove(SWATH[key].m);var R0=lawnRect(s),nx=Math.max(2,Math.round(R0.w/SWC)),nz=Math.max(2,Math.round(R0.d/SWC)),
  cv=document.createElement("canvas");cv.width=nx;cv.height=nz;var cx=cv.getContext("2d"),grid=new Uint8Array(nx*nz),tot=0;
 /* cells under buildings don't count */
 for(var zi=0;zi<nz;zi++)for(var xi=0;xi<nx;xi++){var x=R0.x-R0.w/2+(xi+.5)*SWC,z=R0.z-R0.d/2+(zi+.5)*SWC;if(CL.some(function(q){return Math.abs(x-q[0])<q[2]&&Math.abs(z-q[1])<q[3]}))grid[zi*nx+xi]=2;else tot++}
 var tx=new T.CanvasTexture(cv);tx.magFilter=T.NearestFilter;tx.minFilter=T.LinearFilter;
 var m=new T.Mesh(new T.PlaneGeometry(R0.w,R0.d),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(R0.x,.15,R0.z);sc.add(m);
 if(PE[s.p].snow==="cover"){cx.fillStyle="#f4f7fa";cx.fillRect(0,0,nx,nz);tx.needsUpdate=true}
 var o={s:s,R:R0,nx:nx,nz:nz,grid:grid,tot:Math.max(1,tot),done:0,cx:cx,tx:tx,m:m,dirty:0};SWATH[key]=o;return o}
function swathWidth(k){if(TOOLS[k])return TOOLS[k].deck||2.4;if(HOSE)return 1.83*nozW();var f=PRs[k].form;return f==="gran"?2.44:f==="fog"?1.5:f==="liquid"?1.22*Math.max(.5,nozW()):1.22}
var SWADD=0;function swathPaint(s,k,dt){var o=swathOf(s),w=swathWidth(k),ry=pl.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry),px=pl.position.x,pz=pl.position.z,gr=!!(PRs[k]&&PRs[k].form==="gran"),added=0,mw=TOOLS[k]&&TOOLS[k].w==="mow";
 var col=PE[s.p].snow?"rgba(70,110,170,.35)":mw?(Math.abs(fz)>=Math.abs(fx)?(fz>0?"rgba(170,230,140,.55)":"rgba(40,110,40,.5)"):(fx>0?"rgba(170,230,140,.55)":"rgba(40,110,40,.5)")):TOOLS[k]?"rgba(120,170,80,.45)":gr?"rgba(235,235,215,.55)":"rgba(20,80,30,.42)";o.cx.fillStyle=col;
 for(var a=.3;a<=1.5;a+=.3)for(var b=-w/2;b<=w/2+1e-6;b+=SWC*.8){var x=px+fx*a+fz*b,z=pz+fz*a-fx*b,xi=Math.floor((x-(o.R.x-o.R.w/2))/SWC),zi=Math.floor((z-(o.R.z-o.R.d/2))/SWC);
  if(xi<0||zi<0||xi>=o.nx||zi>=o.nz)continue;var id=zi*o.nx+xi;if(o.grid[id])continue;o.grid[id]=1;o.done++;added++;SWADD++;if(PE[s.p].snow==="cover")o.cx.clearRect(xi,zi,1,1);else o.cx.fillRect(xi,zi,1,1)}
 if(added){o.tx.needsUpdate=true}return o.done/o.tot}
function swathClear(s){var key=s.c+"/"+s.p,o=SWATH[key];if(!o)return;delete SWATH[key];var m=o.m;setTimeout(function(){sc.remove(m)},60000)}
function swathReset(){for(var k in SWATH){sc.remove(SWATH[k].m)}SWATH={}}

/* the hose chip above the hotbar: which tank, what's in it, how much is left */
var HHT=0;function hoseHud(dt){var el=document.getElementById("hoseb");if(!HOSE||mode!=="play"){if(el)el.style.display="none";return}
 if(!el){el=document.createElement("div");el.id="hoseb";document.getElementById("game").appendChild(el)}HHT-=dt;if(HHT>0&&el.style.display==="flex")return;HHT=.25;
 var f=CO.fleet[HOSE.ti],t=f.tanks[HOSE.j],cap=tankCaps(f)[HOSE.j],a=hoseReelPt(),d=a?Math.hypot(pl.position.x-a.x,pl.position.z-a.z):0;
 el.style.display="flex";var hs=el.querySelector("span");if(!hs){el.innerHTML=`<span></span><button onclick="reelIn()">Reel in</button>`;hs=el.querySelector("span")}var ht=`🚿 <b>Tank ${HOSE.j+1}</b> · ${t.k&&t.g>0?PRs[t.k].n:"empty"} · ${Math.round(t.g)}/${cap} gal · 🧵 ${Math.round(d)}/${TRUCKS[f.t].hose} m`;if(hs._t!==ht){hs._t=ht;hs.innerHTML=ht}}
