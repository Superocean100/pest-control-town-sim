/* Diesel rigs, car haulers, tow trucks, and how a new truck gets home. Loaded after coopfix.js.
   State lives on the fleet entries, so it saves and syncs in co-op like everything else:
   f.on = uid of the truck carrying or towing this one, or "ship" while it's being delivered (arrives on day f.sd)
   f.tow = uid of the truck this wrecker is pulling · f.trl.cars = [uid,...] on a car hauler, front spot first
   f.left = 1: left at a dealer when its driver drove a new truck home. */
/* ---------- models ---------- */
function rigModel(k,col){var t=TRUCKS[k],M=t.m,g=new T.Group(),L=M.L,W=M.W,hv=M.b==="semi"||M.hv,r=hv?.52:.46,pm=[],pm2=[],dk=darker(col),CH=0xcfd3d6,BK=0x1c1c1c,GL=0xa9d4ea,s,i;
 g.pm=pm;g.pm2=pm2;g.reels=[];g.tankM=[];function B(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)}function P(w,h,d,x,y,z){var m=B(w,h,d,col,x,y,z);pm.push(m);return m}function P2(w,h,d,x,y,z){var m=B(w,h,d,dk,x,y,z);pm2.push(m);return m}
 var ax=hv?[L/2-1,-L/2+1,-L/2+2.15]:[L/2-.95,-L/2+1.25];ax.forEach(function(z,n){[-1,1].forEach(function(q){cyl(r,.3,BK,q*(W/2-.17),r,z,g,"x");cyl(r*.5,.32,0xb8b8b8,q*(W/2-.16),r,z,g,"x");if(n)cyl(r,.3,BK,q*(W/2-.52),r,z,g,"x")})});
 B(W*.45,.26,L*.95,0x2a2a2a,0,r+.16,-.05);var hz=L/2-M.hood/2,ck=L/2-M.hood-M.cab/2,y0=r+(hv?.35:.2),hh=hv?1:.68;
 P(W*(hv?.74:.94),hh,M.hood,0,y0+hh/2,hz);[-1,1].forEach(function(q){if(hv)P2(.42,.5,1.5,q*(W/2-.22),r+.42,L/2-1);B(.3,.2,.06,0xfff3c4,q*W*(hv?.42:.34),r+.55,L/2+.02);B(.12,.12,.06,0xffa020,q*(W/2-.08),r+.35,L/2+.02);B(.08,.42,.14,BK,q*(W/2+.16),y0+hh+.45,L/2-M.hood-.05)});
 B(W+.04,.3,.2,CH,0,r+.05,L/2);var gw=W*(hv?.6:.72);B(gw,hh*.8,.05,M.gr==="cross"?CH:BK,0,y0+hh*.48,L/2+.01);
 if(M.gr==="cross"){B(gw*.96,.08,.08,BK,0,y0+hh*.5,L/2+.03);B(.08,hh*.76,.08,BK,0,y0+hh*.5,L/2+.03)}else if(M.gr==="crate")for(i=-2;i<3;i++)B(.04,hh*.76,.07,CH,i*gw/5.4,y0+hh*.5,L/2+.02);else{for(i=0;i<4;i++)B(gw*.94,.04,.07,CH,0,y0+hh*(.2+i*.19),L/2+.02);if(M.gr==="tok")B(.2,.13,.09,0xb02a2a,0,y0+hh*.6,L/2+.04)}
 var ch=hv?1.75:1.42;P(W*(hv?.92:.96),ch,M.cab,0,y0+ch/2,ck);B(W*.78,ch*.36,.05,GL,0,y0+ch*.76,ck+M.cab/2+.01);[-1,1].forEach(function(q){B(.05,ch*.34,M.cab*(M.crew?.72:.56),GL,q*(W*(hv?.46:.48)+.01),y0+ch*.76,ck);B(.03,.06,.2,CH,q*(W*.47+.02),y0+ch*.48,ck-.3)});
 P2(W*(hv?.93:.97),.16,M.cab+.02,0,y0+.36,ck);if(hv)for(i=-2;i<3;i++)B(.12,.07,.12,0xffa020,i*.36,y0+ch+.03,ck+M.cab/2-.15);
 var bk=ck-M.cab/2;if(M.slp){P(W*.94,2.1,M.slp,0,y0+1.05,bk-M.slp/2);[-1,1].forEach(function(q){B(.05,.35,.5,GL,q*(W*.47+.01),y0+1.35,bk-M.slp/2)});P2(W*.95,.16,M.slp,0,y0+.36,bk-M.slp/2);bk-=M.slp}
 if(hv)[-1,1].forEach(function(q){cyl(.09,2.3,CH,q*(W*.42),y0+1.3,bk-.12,g);cyl(.3,1.15,CH,q*(W/2-.32),r+.12,ck-.1,g,"z")});
 if(M.b==="semi"){fifthWheel(g,-L/2+1.575,r);B(.5,.14,.3,0x2a2a2a,0,r+.12,-L/2-.12);B(W*.9,.05,.9,0x9aa0a4,0,r+.36,bk-.7);[-1,1].forEach(function(q){B(.5,.05,2.4,BK,q*(W/2-.3),r*2+.06,-L/2+1.55);B(.16,.14,.05,0xc0262a,q*.5,r+.25,-L/2-.02)})}
 else{var bl=bk+L/2,bz=(bk-L/2)/2,yb=r+.62;/* wrecker body: side lockers, boom, winch, light bar and a wheel lift */
  [-1,1].forEach(function(q){P(.5,.72,bl,q*(W/2-.25),yb+.1,bz);for(i=0;i<3;i++)B(.02,.5,.03,0x444444,q*(W/2+.005),yb+.1,bk-(i+1)*bl/4);B(.14,.14,.05,0xc0262a,q*(W/2-.15),yb+.1,-L/2-.01)});B(W-1,.1,bl,0x6a6e74,0,yb,bz);
  var bm=B(.34,.34,bl*1.02,0xf2a900,0,yb+.95,bz-.25);bm.rotation.x=.2;B(.6,.7,.5,0x3a3a3a,0,yb+.4,bk-.5);cyl(.2,.7,0x7a7a7a,0,yb+.75,bk-.55,g,"x");B(.05,.9,.05,0x222222,0,yb+.75,-L/2-.38);B(W*.62,.14,.16,0xff9a20,0,y0+ch+.1,ck-.2);
  B(.16,.16,1.1,0x444444,0,r+.05,-L/2-.4);B(1.5,.14,.16,0x444444,0,r+.02,-L/2-.9)}
 return g}
var TMH=truckModel;truckModel=function(k,col,sk){var t=TRUCKS[k];return t&&(t.m.b==="semi"||t.m.b==="wreck")?rigModel(k,col):TMH(k,col,sk)};

/* ---------- who's who ---------- */
function haulOnly(f){var t=f&&TRUCKS[f.t];return !!(t&&(t.rig||t.wreck))}
function carT(f){var q=f&&f.trl&&TRAILERS[f.trl.t];return q&&q.cars?q:null}
function byUid(u){for(var i=0;i<CO.fleet.length;i++)if(CO.fleet[i].uid===u)return i;return -1}
/* "hand": the shop hand is out with it (the wrecker, or the truck on its hook) */
function shipping(f){return f.on==="ship"||f.on==="hand"}
function atOwn(x,z,r){var S=ownShops();for(var i=0;i<S.length;i++)if(Math.max(Math.abs(S[i].L.x-x),Math.abs(S[i].L.z-z))<(r||60))return S[i];return null}
function ownDist(x,z){return ownShops().reduce(function(m,s){return Math.min(m,Math.hypot(s.L.x-x,s.L.z-z))},1e9)}
/* deck spots: z back from the hitch, height, tilt. Trucks are drawn a little smaller when a deck is short, like the rest of the town's scale */
var DECK={1:{L:7.4,S:6.9,ax:4.6,p:[[-4.1,.72]]},2:{L:13,S:6.2,ax:8.6,p:[[-3.9,.78],[-10.1,.78]]},3:{L:17.4,S:5.6,ax:13,gn:1,p:[[-3.6,1.15],[-9.2,.8],[-14.8,.8]]},
 4:{L:18,S:5.3,ax:13.2,up:1,p:[[-3.4,2.75,.05],[-5.2,.72],[-10.6,.72],[-16,.72]]},6:{L:18.6,S:5.4,ax:13.4,up:3,p:[[-3.4,2.95],[-8.9,2.95],[-14.5,2.95],[-4.7,.7],[-10.2,.7],[-15.7,.7]]},
 8:{L:23.6,S:5.3,ax:17.4,up:4,p:[[-3.3,2.95],[-8.7,2.95],[-14.1,2.95],[-19.5,2.95],[-4.6,.7],[-10,.7],[-15.4,.7],[-20.8,.7]]}};
function semiT(f){var q=f&&f.trl&&TRAILERS[f.trl.t];return !!(q&&q.minc>=7)}
/* where the trailer pivots, from the middle of the truck: the kingpin sits in the fifth wheel over the rear axles, a gooseneck ball
   sits in the bed, everything else hooks up behind the bumper, and a towed truck hangs off the wheel lift */
function hitchZ(f){var M=TRUCKS[f.t].m,q=carT(f);if(f.tow)return -M.L/2-.95;if(M.b==="semi"&&(semiT(f)||q&&DECK[q.cars].gn))return -M.L/2+1.575;return -M.L/2+(q&&DECK[q.cars].gn?1:-.35)}
/* the truck half: a greased plate with ramps, a throat for the pin and locking jaws. The trailer half: the plate under the nose with a 2-inch kingpin (drawn a little thicker), and landing legs */
function fifthWheel(g,z,r){var y=r+.44,BK=0x26282a,ST=0x8d9296;[-1,1].forEach(function(q){box(.12,.26,.5,0x3a3d40,q*.42,y-.16,z,g);box(.4,.09,.62,BK,q*.3,y,z-.12,g);var rp=box(.3,.07,.42,BK,q*.34,y-.05,z-.6,g);rp.rotation.x=-.28;box(.1,.1,.16,ST,q*.1,y,z-.02,g)});box(1,.09,.42,BK,0,y,z+.34,g);box(.5,.04,.05,0xc0262a,.62,y-.06,z+.1,g)}
function coupler(t,W){var y=1.02;box(W*.5,.08,2,0x55595e,0,y+.06,-.35,t);cyl(.055,.2,0xd5d9dc,0,y-.06,0,t);cyl(.1,.05,0xd5d9dc,0,y-.15,0,t);
 [-1,1].forEach(function(q){box(.16,.62,.16,0x3a3d40,q*.62,.86,-2.75,t);box(.09,.2,.09,0x9aa0a4,q*.62,.5,-2.75,t);box(.34,.05,.34,0x55595e,q*.62,.4,-2.75,t);box(.12,.12,.06,q>0?0xc0262a:0x2a5a9a,q*.3,y+.28,.62,t)});box(1.3,.08,.08,0x3a3d40,0,.95,-2.75,t)}
var TLH=trailerLook;trailerLook=function(i){var f=CO.fleet[i],q=carT(f),g=FL[i];if(g)g.axl=null;if(!q){if(g&&f&&f.trl&&TRAILERS[f.trl.t].gal)return tankerLook(i);TLH(i);/* hang it on its hitch so it can turn */if(g&&g.trlM){var tm=g.trlM,pv=new T.Group(),z0=hitchZ(f);g.remove(tm);pv.position.z=z0;tm.position.z=-z0;pv.add(tm);g.add(pv);g.trlM=pv}return}if(!g)return;if(g.trlM){g.remove(g.trlM);g.trlM=null}
 var D=DECK[q.cars],t=new T.Group(),n=q.cars,W=2.45,FR=0x4a4e54,DK=0x6d7176,YL=0xf2a900,j;function B(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,t)}
 function deck(z0,z1,y,c){var d=z0-z1,m=(z0+z1)/2;[-1,1].forEach(function(s){B(.62,.08,d,c||DK,s*.86,y-.05,m);B(.1,.2,d,FR,s*(W/2),y-.05,m)});for(var a=0;a<=d;a+=1.6)B(W,.08,.14,FR,0,y-.12,z0-a)}
 if(n<3){B(.14,.14,1.1,FR,0,.5,-.35);deck(-.8,-D.L,D.p[0][1])}
 else{if(D.up){coupler(t,W);[-1,1].forEach(function(s){B(.14,.5,.14,FR,s*(W/2-.25),.95,-1.75)})}else{B(.9,.16,1.6,FR,0,1.2,-.3);cyl(.08,.5,0x9aa0a4,0,1,0,t)}deck(D.up?-1.7:-.4,-D.L,D.up?.7:.8);if(!D.up)deck(-.4,-6,1.15);
  if(D.up){var ue=D.up===1?-6.2:-D.L+.2;deck(-.6,ue,D.p[0][1]);for(j=-.8;j>=ue-.1;j-=(-.8-ue)/Math.max(1,D.up))[-1,1].forEach(function(s){B(.13,2.35,.13,FR,s*(W/2),1.75,j)})}}
 [-1,1].forEach(function(s){for(j=0;j<(n>2?2:n);j++){cyl(.4,.26,0x1c1c1c,s*(W/2-.1),.4,-D.ax+(j-.5*(n>1?1:0))*.95,t,"x");cyl(.2,.28,0xb8b8b8,s*(W/2-.09),.4,-D.ax+(j-.5*(n>1?1:0))*.95,t,"x")}B(.16,.14,.05,0xc0262a,s*(W/2-.15),.62,-D.L-.02);var rp=B(.6,.07,1.7,YL,s*.86,.36,-D.L-.75);rp.rotation.x=-.42});
 t.position.z=hitchZ(f);g.add(t);g.trlM=t};

/* ---------- weights ---------- */
function carsLb(f){return ((f.trl&&f.trl.cars)||[]).reduce(function(n,u){var i=byUid(u);return n+(i>=0?truckLb(CO.fleet[i].t):0)},0)}
/* why truck type k can't go on hauler f, or "" */
function loadWhy(f,k,trl){var q=carT(f);if(!q)return "That truck has no car hauler";var n=(f.trl.cars||[]).length,t=TRUCKS[k],lb=truckLb(k);
 if(t.rig||t.wreck)return "A "+(t.rig?"diesel rig":"tow truck")+" is too long for a car hauler. A heavy wrecker can tow it";if(trl)return "Its trailer has to come off first: trade it in or drive it home";
 if(n>=q.cars)return "The "+q.n+" is full ("+n+"/"+q.cars+")";if(carsLb(f)+lb>q.cap)return "Too heavy: that would be "+(carsLb(f)+lb).toLocaleString("en-US")+" lb on a "+q.cap.toLocaleString("en-US")+" lb trailer";
 if(q.minc2&&lb>4500&&towClass(f.t)<q.minc2)return "The "+TRUCKS[f.t].n+" can only pull a compact on this trailer. A full-size truck needs a "+TOWN_N[q.minc2]+" or bigger";return ""}
function pullOK(k,tk){var q=TRAILERS[tk];return !q.minc||!TRUCKS[k].wreck&&towClass(k)>=q.minc}
/* 0 (nothing) to 1 (as much as this truck should pull) */
function haulFrac(i){var f=CO.fleet[i];if(!f)return 0;var w=0;if(f.tow){var j=byUid(f.tow);if(j>=0)w=truckLb(CO.fleet[j].t)}if(f.trl)w+=trlKg(f)*2.205;if(!w)return 0;
 var cap=[5000,12000,14000,19000,24000,32000,38000,95000][towClass(f.t)]*Math.min(1.25,Math.max(.8,(TRUCKS[f.t].kg||3000)/(towClass(f.t)>6?9000:TRUCKS[f.t].kg||3000)));return Math.min(1,w/cap)}
var HAULF=0;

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
var TLB=truckLabel;truckLabel=function(f,i){return TLB(f,i)+(f.on==="hand"?" (out with the shop hand)":shipping(f)?" (arriving tomorrow)":f.on!=null?" (being hauled)":haulOnly(f)?" (hauling only)":"")};

/* ---------- every frame: carried and towed trucks follow ---------- */
function hitchYaw(g,f,ax){var s=Math.sin(g.rotation.y),c=Math.cos(g.rotation.y),hz=hitchZ(f),hx=g.position.x+s*hz,z=g.position.z+c*hz,A=g.axl,d;
 if(A)d=Math.hypot(A[0]-hx,A[1]-z);if(!A||A[2]!==ax||Math.abs(d-ax)>4||d<.5)A=g.axl=[hx-s*ax,z-c*ax,ax];d=Math.hypot(A[0]-hx,A[1]-z);A[0]=hx+(A[0]-hx)/d*ax;A[1]=z+(A[1]-z)/d*ax;
 var y=Math.atan2(hx-A[0],z-A[1]),r=y-g.rotation.y;while(r>Math.PI)r-=2*Math.PI;while(r<-Math.PI)r+=2*Math.PI;if(Math.abs(r)>1.25){r=1.25*Math.sign(r);y=g.rotation.y+r;A[0]=hx-Math.sin(y)*ax;A[1]=z-Math.cos(y)*ax}return{x:hx,z:z,y:y,r:r}}
function haulTick(){if(!CO||!CO.fleet)return;HAULF=drv>=0?haulFrac(drv):0;for(var i=0;i<CO.fleet.length;i++){var f=CO.fleet[i],g=FL[i];if(!g)continue;
  if(shipping(f)){g.visible=false;g.hld=1;continue}
  if(f.on==null&&g.hld){g.hld=0;g.visible=true;g.scale.set(1,1,1);g.rotation.set(0,f.h||0,0);g.position.set(f.x,gYat(f.x,f.z),f.z);g.axl=null}
  if(f.on!=null&&byUid(f.on)<0){setOff(i);continue}
  var q=carT(f);if(g.trlM&&f.trl&&f.on==null&&!f.tow){var H=trlYaw(i,g,f);g.trlM.rotation.y=H.r;}if(q&&g.trlM&&f.on==null){var D=DECK[q.cars];
   (f.trl.cars||[]).forEach(function(u,n){var j=byUid(u),c=FL[j],P=D.p[n];if(!c||!P)return;var M=TRUCKS[CO.fleet[j].t].m,s=Math.min(1,(D.S-.35)/M.L,D.up?1.95/M.H:1);place(j,c,H,P[0],g.position.y+P[1],P[2]||0,s)})}
  if(f.tow){var j=byUid(f.tow);if(j<0)f.tow=null;else if(FL[j]){var L=TRUCKS[CO.fleet[j].t].m.L,K=trlYaw(i,g,f);place(j,FL[j],K,-L/2,g.position.y+L*.062,-.125,1)}}}
 function place(j,c,H,dz,y,p,s){var x=H.x+Math.sin(H.y)*dz,z=H.z+Math.cos(H.y)*dz,F=CO.fleet[j];c.visible=true;c.hld=1;c.position.set(x,y,z);c.rotation.order="YXZ";c.rotation.set(p,H.y,0);c.scale.set(s,s,s);F.x=x;F.z=z;F.h=H.y}}
document.addEventListener("DOMContentLoaded",function(){var CUH=camUpd;camUpd=function(){try{haulTick()}catch(e){}return CUH.apply(this,arguments)}});

/* ---------- buying: three ways home ---------- */
function brandStore(k){var br=TRUCKS[k].br||"halstead",b=null,bd=1e9;STORES.forEach(function(s){if(DLB[s.k]!==br)return;var d=Math.hypot(s.L.x-pl.position.x,s.L.z-pl.position.z);if(d<bd){bd=d;b=s}});return b}
function atStore(s,r){return CO.fleet.filter(function(f){return f.on==null&&Math.hypot(f.x-s.L.x,f.z-s.L.z)<(r||65)})}
function dlvFee(k,s){if(!s)return 0;var d=ownDist(s.L.x,s.L.z),c=(120+d*.1)*(haulOnly({t:k})?1.6:1);return Math.round(c/10)*10}
/* with no truck of your own here, delivery never costs more than you have left, so nobody gets stuck */
function dlvCost(k,s){var c=dlvFee(k,s);return s&&!atStore(s).length?Math.max(0,Math.min(c,Math.floor(CO.money-TRUCKS[k].price))):c}
function hostOnlyBuy(){if(!MP.on||MP.mode!=="coop")return false;return coopGuest()||!!MP.who}
var BUYK=null;
function truckGo(k,how){var s=brandStore(k);window.buyTruck(k,how);if(coopGuest())menu(s?s.n:"Fleet")}
function truckAsk(k){var t=TRUCKS[k];if(!t)return;if(haulOnly({t:k})&&hostOnlyBuy()){toast("👑 Only the host can buy rigs, haulers and tow trucks");SFX.play("buzz");return}BUYK=k;SFX.play("click");menu("Bring it home")}
TABS["Bring it home"]=function(){var k=BUYK,t=TRUCKS[k];if(!t)return "";var s=brandStore(k),fee=dlvCost(k,s),full=dlvFee(k,s),near=s?atStore(s):[],H=near.filter(function(f){return carT(f)}),ok=CO.money>=t.price&&CO.fleet.length<garageCap()&&!lkd(t),back=btn("⬅ Back to the dealer",1,`menu('${s?s.n:"Fleet"}')`);
 var h=`<div class="box"><div class="row">${back}<span></span></div><h3>${t.e} ${t.n}</h3><div class="m">${t.d}</div>${row("Price",money(t.price))}${row("You have",money(CO.money))}${row("Truck slots",CO.fleet.length+"/"+garageCap())}</div><div class="box"><h3>How does it get home?</h3>`;
 function opt(n,d,b){h+=`<div class="row"><span><b>${n}</b><br><span class="m">${d}</span></span>${b}</div>`}
 opt("🔑 Drive it home","It'll be parked outside, keys in hand. The truck you came in stays here: come back for it, or a tech brings it home overnight.",btn("Buy · "+money(t.price),ok,`truckGo('${k}','drive')`,1));
 var hw=H.map(function(f){return{f:f,w:loadWhy(f,k)}}),go=hw.filter(function(q){return !q.w})[0];
 opt("🚛 Load it on your hauler",go?"Goes on the "+carT(go.f).n+" behind your "+TRUCKS[go.f.t].n+".":hw.length?hw[0].w+".":"Park one of your car haulers at this dealer first.",btn("Buy · "+money(t.price),ok&&!!go,`truckGo('${k}','load')`,1));
 opt("🚚 Dealer delivery","Parked at your shop tomorrow morning. Delivery: "+(fee?money(fee):"free")+(fee<full?" (reduced, so you're never stuck without a ride)":"")+".",btn("Buy · "+money(t.price+fee),ok&&CO.money>=t.price+fee,`truckGo('${k}','ship')`,1));
 return h+`${ok?"":`<div class="m">${lkd(t)?"🔒 Unlocks at level "+t.lvl+".":CO.fleet.length>=garageCap()?"🏢 Every truck slot is taken. Buy another shop at Real estate.":"💸 Not enough money."}</div>`}</div>`};
/* an open patch by the dealer to leave a truck on */
function storeSpot(s,k){var L=s.L,P=PROP[L.prop],hd=P.fl[1]/2,M=TRUCKS[k].m,C=[],a,b;for(a=-9;a<=9;a++)for(b=-7;b<=7;b++){var w=lw(L,a*3.5,b*4);C.push([w[0],w[1],Math.hypot(a*3.5,b*4-hd-5)])}C.sort(function(p,q){return p[2]-q[2]});var fr=ydCtx({id:"_",t:0,L:L,fl:P.fl,found:s.found},1);
 for(a=0;a<C.length;a++)if(fr(C[a][0],C[a][1],M.W/2+.4,M.L/2+.4)&&ydEmpty(C[a]))return{p:[C[a][0],C[a][1]],h:L.f>0?0:Math.PI};var f=lw(L,0,hd+(P.yd||5)/2);return{p:f,h:L.f>0?0:Math.PI}}
var BTH=buyTruck;buyTruck=function(k,how){if(!how)return haulOnly({t:k})&&hostOnlyBuy()?undefined:BTH(k);var t=TRUCKS[k];if(!t||lkd(t)||CO.fleet.length>=garageCap())return;
 if(haulOnly({t:k})&&hostOnlyBuy()){toast("👑 Only the host can buy rigs, haulers and tow trucks");return}
 var s=brandStore(k),fee=how==="ship"?dlvCost(k,s):0,H=null;if(CO.money<t.price+fee)return buyNo("💸 Not enough money: you need "+money(t.price+fee)+".");
 if(how==="load"){H=s&&atStore(s).filter(function(f){return carT(f)&&!loadWhy(f,k)})[0];if(!H)return buyNo("🚛 No hauler here with room for it.")}
 logEv("buy truck "+k+" "+how);CO.money-=t.price+fee;if(fee)ledAdd("Delivery",-fee);var sp=how==="drive"&&s?storeSpot(s,k):{p:s?[s.L.x,s.L.z]:slot(0),h:0},n=CO.fleet.length;
 CO.fleet.push({t:k,paint:typeof DPC==="number"&&PAINT[DPC]!=null?DPC:0,inv:[],x:sp.p[0],z:sp.p[1],h:sp.h,cond:100,prob:null,odo:0,tanks:[],skid:null});var f=CO.fleet[n];truckUid(f);fixTanks(f);resizeInv();
 if(how==="ship"){f.on="ship";f.sd=CO.day+1}mkFleet(n);SFX.play("cash");haptic("success");
 if(how==="drive"){var o=s?atStore(s).filter(function(q){return q!==f&&!q.prob&&!(MP.on&&peerDriving(CO.fleet.indexOf(q)))}):[];o.forEach(function(q){q.left=1});toast("🔑 Your "+t.n+" is parked outside the "+(s?s.n:"dealer")+". Drive it home!"+(o.length&&CO.staff.length?" A tech brings your other truck home tonight.":""))}
 else if(how==="load"){carLoad(n,CO.fleet.indexOf(H))}
 else toast("🚚 "+t.n+" bought. It'll be at your shop tomorrow morning.");
 save();if(!MP.exec)menu(s?s.n:"Fleet")};
/* the dealer's own page: the price opens the choice, rigs and wreckers say what they do */
var DLH=dealerHtml;dealerHtml=function(br){var h=DLH(br).replace(/buyTruck\('(\w+)'\)/g,"truckAsk('$1')");for(var k in TRUCKS){var t=TRUCKS[k];if(!t.rig&&!t.wreck)continue;h=h.split("<b>"+t.e+" "+t.n+"</b>").join("<b>"+t.e+" "+t.n+"</b><br><i class='hl'>"+(t.rig?"Hauling only: no tanks, jobs or techs":"Tows up to "+t.wreck.toLocaleString("en-US")+" lb")+"</i>")}
 for(k in TRAILERS){var q=TRAILERS[k];if(q.gal)h=h.split(q.n+": "+q.d).join(q.n+": "+q.d+" <b>"+pullsWith(k)+".</b>");if(q.cars)h=h.split(q.n+": "+q.d).join(q.n+": "+q.d+" Holds "+q.cars+" · up to "+q.cap.toLocaleString("en-US")+" lb. <b>"+pullsWith(k)+".</b>")}return h};
var BTRH=buyTrailer;buyTrailer=function(i,k){var f=CO.fleet[i],q=TRAILERS[k];if(!f||!q)return;if((q.cars||q.gal)&&hostOnlyBuy()){toast("👑 Only the host can buy rigs, haulers and tow trucks");return}
 if(f.on!=null)return buyNo("That truck is being hauled or delivered right now.");if(TRUCKS[f.t].wreck)return buyNo("🪝 Tow trucks don't pull trailers.");if(f.trl&&(f.trl.cars||[]).length)return buyNo("🛻 Unload the trucks from the old hauler first.");
 if(f.trl&&tnkGal(f)>=1)return buyNo("🛢️ Pump out or drain the old tanker first.");if(!pullOK(f.t,k))return buyNo("🛻 The "+TRUCKS[f.t].n+" can't pull that. "+pullsWith(k)+".");BTRH(i,k);if(q.gal&&f.trl&&f.trl.t===k){f.trl.tk=f.trl.tk||[];while(f.trl.tk.length<q.cmp)f.trl.tk.push({k:null,g:0});save()}if(q.cars&&f.trl&&f.trl.t===k){f.trl.cars=f.trl.cars||[];save()}};
var SLTH=sellTruck;sellTruck=function(i){var f=CO.fleet[i],w="";if(f){if(f.on!=null)w=f.on==="hand"?"Your shop hand is out with it":shipping(f)?"It's still on its way to you":"It's being hauled right now: unload it first";else if(f.tow)w="Unhook the truck it's towing first";else if(f.trl&&(f.trl.cars||[]).length)w="Unload its car hauler first"}if(w){toast("🚚 "+w);SFX.play("buzz");return}return SLTH(i)};

/* ---------- overnight ---------- */
function nightTrucks(){var out=[],tk=CO.staff.length;CO.fleet.forEach(function(f,i){if(shipping(f)&&f.sd<=CO.day){setOff(i);ydPark(i,HQ.x,HQ.z);out.push("🚚 "+TRUCKS[f.t].n+" arrived at your shop")}
  else if(f.left&&f.on==null&&i!==drv&&!(MP.on&&peerDriving(i))&&!f.prob&&tk>0){if(atOwn(f.x,f.z)){delete f.left;return}tk--;delete f.left;ydPark(i,HQ.x,HQ.z);out.push("🔑 A tech brought your "+TRUCKS[f.t].n+" home")}});return out}
(function(){var ed=endDay;endDay=function(){var r=ed.apply(this,arguments);if(!coopGuest()&&CO){var o=[];try{o=nightTrucks()}catch(e){logEv("night trucks "+e.message)}if(o.length){o.forEach(function(q){toast(q)});save()}}return r}})();
var ENCH=ensure;ensure=function(s){var r=ENCH.apply(this,arguments);if(s&&s.fleet){var U={};s.fleet.forEach(function(f){if(f.uid)U[f.uid]=f});s.fleet.forEach(function(f){if(f.trl&&TRAILERS[f.trl.t]&&TRAILERS[f.trl.t].cars)f.trl.cars=(f.trl.cars||[]).filter(function(u){return U[u]&&U[u].on===f.uid});if(f.tow&&!(U[f.tow]&&U[f.tow].on===f.uid))f.tow=null});
  s.fleet.forEach(function(f){if(f.on!=null&&f.on!=="ship"&&f.on!=="hand"){var h=U[f.on];if(!h||!(h.tow===f.uid||h.trl&&(h.trl.cars||[]).indexOf(f.uid)>=0))delete f.on}})}return r};
MP_FNS.push("carLoad","carUnload","towHook","towDrop","towService");CPQ.buyTruck=function(k,how){var t=TRUCKS[k];return !t||!!how||bigBuy(t.price,"the "+t.n)};
/* Fleet page: a tow service for trucks stuck far from home */
var FLTCH=TABS.Fleet;TABS.Fleet=function(){var h=FLTCH.apply(this,arguments),far=CO.fleet.map(function(f,i){if(shipping(f))return `<div class="row"><span>🚚 <b>${TRUCKS[f.t].n} #${i+1}</b><br><span class="m">${f.on==="hand"?"Out with your shop hand":"On its way: at your shop tomorrow morning"}</span></span></div>`;if(f.on!=null){var o=byUid(f.on);return `<div class="row"><span>🛻 <b>${TRUCKS[f.t].n} #${i+1}</b><br><span class="m">${o>=0?"On the "+TRUCKS[CO.fleet[o].t].n+" #"+(o+1):""}. Unload it at your shop.</span></span></div>`}
  if(i===drv||ownDist(f.x,f.z)<120)return "";var c=towFee(f);return `<div class="row"><span>${f.prob?"🔧":"📍"} <b>${TRUCKS[f.t].n} #${i+1}</b>${f.prob?" · broken down":""}<br><span class="m">${(ownDist(f.x,f.z)/1609).toFixed(1)} miles from your nearest shop. Tow it with your own wrecker, or have it brought home by tomorrow.</span></span>${CO.hnd&&!hndTowWhy(i)?btn("🧰 Send "+esc(CO.hnd.name),1,`hndTow(${i})`,1):""}${btn("🪝 Tow service · "+money(c),CO.money>=c,`towService(${i})`,1)}</div>`}).join("");
 return far?h+`<div class="box"><h3>📍 Trucks away from the shop</h3>${far}</div>`:h};

/* rigs and wreckers don't take plows */
var PLFH=plowFits;plowFits=function(f,k){return haulOnly(f)?false:PLFH(f,k)};
/* boxed in at a crowded shop? The truck is brought round to an open spot when you get in */
function wayOut(x,z,h,L,skip){var s=Math.sin(h),c=Math.cos(h),d,i;for(d=L/2+1;d<L/2+11;d+=1.5){var px=x+s*d,pz=z+c*d;for(i=0;i<CL.length;i++){var q=CL[i];if(Math.abs(px-q[0])<q[2]+1.2&&Math.abs(pz-q[1])<q[3]+1.2)return false}
  for(i=0;i<CO.fleet.length;i++){var f=CO.fleet[i];if(i===skip||f.on!=null)continue;var a=f.h||0,dx=px-f.x,dz=pz-f.z,M=TRUCKS[f.t].m;if(Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<M.L/2+1&&Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<M.W/2+1.1)return false}}return true}
function pullOut(i){var f=CO.fleet[i],s=f&&atOwn(f.x,f.z,75);if(!s||f.trl||f.tow||f.prob)return false;var M=TRUCKS[f.t].m;if(wayOut(f.x,f.z,f.h||0,M.L,i)||wayOut(f.x,f.z,(f.h||0)+Math.PI,M.L,i))return false;
 var fr=ydCtx(s,1),L=s.L,hd=s.fl[1]/2,C=[],a,b;for(a=-12;a<=12;a++)for(b=-3;b<=7;b++){var w=lw(L,a*3,hd+4+b*3);C.push([w[0],w[1],Math.hypot(w[0]-f.x,w[1]-f.z)])}C.sort(function(p,q){return p[2]-q[2]});
 for(a=0;a<C.length;a++)for(b=0;b<2;b++){var q=C[a],h=(L.f>0?0:Math.PI)+(b?Math.PI:0);if(fr(q[0],q[1],M.W/2+.3,M.L/2+.3)&&ydEmpty(q,i)&&wayOut(q[0],q[1],h,M.L,i)){f.x=q[0];f.z=q[1];f.h=h;var g=FL[i];if(g){g.position.set(f.x,gYat(f.x,f.z),f.z);g.rotation.y=h}pl.position.x=f.x;pl.position.z=f.z;toast("🔑 It was boxed in, so it's been pulled out front for you");return true}}return false}
var ACTPO=act;act=function(){var d=drv,r=ACTPO.apply(this,arguments);if(d<0&&drv>=0)try{pullOut(drv)}catch(e){logEv("pull out "+e.message)}return r};
