/* What fits on what, weights (split from carhaul.js, loads after it) */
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

