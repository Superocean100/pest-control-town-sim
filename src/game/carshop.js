/* "Boost & Body", the tuning shop at every racetrack: car showroom, body kits, upgrades, a tuning computer and a rolling-road dyno.
   Like the trucks on dealer lots, it's placed when you come near and is never part of world building, so no world's land changes.
   It stands in the strip beside the grandstand, always inside one chunk, open side facing the track (+z). */
var TSH={},TSHR=null,TSHT=0,TSHN="Tuning shop",TSW=24,TSD=11;
function tshPlace(T0){if(T0._ts)return T0._ts;var g=trackGates(T0)[0],s=[[32,0],[160,0]].map(function(q){var b=99;g.forEach(function(d){b=Math.min(b,Math.abs(d-q[0]))});return[q[0],b]}),x=s[1][1]>=s[0][1]?160:32;return T0._ts={x:T0.x0+x,z:T0.z0+5.5,key:T0.key,T0:T0}}
/* spots around the shop, from the middle of its back wall */
var TSP={dyno:[-6.6,5.4],pc:[1.7,3.3],show:[8,5.6],out:[9.6,17],park:[[2.6,17],[-1.4,17.4],[-11.6,17.4]]};
function tshBuild(s){var g=new T.Group(),B=new Batch(),R0=new Batch(),X=s.x,Z=s.z,W=TSW,D=TSD,H=4.8,WL=0xd9dce0,DK=0x2b2f36,RD=0xc23a2b,i;g.position.set(X,0,Z);
 B.add(W+1,.1,D+.6,0x8f949a,0,.05,D/2);B.add(W+1,.07,12.5,0x4a4d52,0,.04,D+6.4);[-9.8,-3.4].forEach(function(x){B.add(.14,.02,11.5,0xf2c230,x,.09,D+6)});[.6,4.6].forEach(function(x){B.add(.12,.02,6,0xf4f4f4,x,.09,D+6)});
 function wall(w,h,d,c,x,y,z,k){B.add(w,h,d,c,x,y,z);if(k)col(X+x,Z+z,w,d)}
 wall(W,H,.3,WL,0,H/2,.15,1);wall(.3,H,D,WL,-W/2+.15,H/2,D/2,1);wall(.3,H,D,WL,W/2-.15,H/2,D/2,1);wall(.24,H,6.4,WL,-1,H/2,3.4,1);wall(.5,H,.5,DK,-1,H/2,D-.3,1);B.add(W,.7,.3,RD,0,.4,.34);
 B.add(W+.3,1.5,.4,DK,0,H+.1,D);B.add(W+.3,.14,.46,RD,0,H-.6,D);
 /* dyno: steel plate, two pairs of drums, tie-down rails, fan and a wall screen */
 var y=.1,dx=TSP.dyno[0],dz=TSP.dyno[1];B.add(3.6,.05,6.6,0x6d7278,dx,y+.01,dz);[-1.32,1.32].forEach(function(o){B.add(2.7,.03,1.05,0x1a1c1f,dx,y+.04,dz+o)});[-1,1].forEach(function(q){B.add(.12,.12,6.6,0xf2c230,dx+q*1.86,y+.06,dz)});
 wall(1.5,1.5,.5,0x3a3f46,dx,.85,1,1);B.add(2.4,1.3,.08,0x15181c,dx,3.1,.36);GSET(g,dx,3.1,.41);
 /* tool boxes, tire racks, a lift post look and kit parts on the wall */
 wall(1.5,1.15,.6,RD,-10.6,.68,.7,1);B.add(1.4,.04,.62,0xe8e8e8,-10.6,1.27,.7);[.35,.65,.95].forEach(function(q){B.add(1.3,.03,.02,0x222222,-10.6,q,1.01)});wall(2,.12,.6,0x555a60,-2.7,1.3,.65,0);wall(2,.12,.6,0x555a60,-2.7,2.3,.65,1);
 for(i=0;i<8;i++){cyl(.34,.24,0x1c1c1c,-3.4+(i%4)*.45,i<4?1.7:2.7,.66,g,"x");cyl(.19,.25,0xb8bcc0,-3.4+(i%4)*.45,i<4?1.7:2.7,.66,g,"x")}
 [[0xd23a2a,3.4],[0x2a6fd6,6.4],[0xf2a900,9.4]].forEach(function(q,n){B.add(1.8,.34,.16,q[0],q[1],3.1,.4);B.add(1.5,.06,.34,q[0],q[1],3.75,.5);[-.6,.6].forEach(function(o){B.add(.06,.3,.1,DK,q[1]+o,3.6,.42)})});
 /* counter with the tuning computer */
 var cx=TSP.pc[0],cz=1.9;wall(2.6,1.05,.9,DK,cx,.62,cz,1);B.add(2.7,.07,1,0xe8e8e8,cx,1.17,cz);B.add(.95,.6,.06,0x15181c,cx-.3,1.66,cz-.1);B.add(.1,.2,.1,0x333333,cx-.3,1.28,cz-.1);B.add(.8,.03,.26,0x333333,cx-.3,1.22,cz+.26);B.add(.86,.5,.02,0x3987e5,cx-.3,1.66,cz-.06);B.add(.5,.03,.02,0xffffff,cx-.35,1.55,cz-.045);
 var mn=hndMan(2);if(mn.bx)mn.bx.visible=false;mn.position.set(cx+.6,.1,1);g.add(mn);
 /* turntable for the car on show */
 cyl(3,.12,0x3a3f46,TSP.show[0],.16,TSP.show[1],g);cyl(3.04,.05,RD,TSP.show[0],.13,TSP.show[1],g);
 B.mesh(g);R0.add(W+.4,.25,D+.4,0x4a4f57,0,H+.1,D/2);R0.add(W-1,.08,.2,0xfff6d8,0,H-.1,D*.35);R0.add(W-1,.08,.2,0xfff6d8,0,H-.1,D*.7);s.roof=R0.mesh(g);
 g.add(tshSign("BOOST & BODY","TUNING · BODY KITS · DYNO",W*.62,1.36,0,H+.12,D+.22));
 var ks=CARK.slice().sort(function(a,b){return CARS[a].price-CARS[b].price}),n=Math.floor(h2(s.T0.gx,s.T0.gz,wsd()+2210)*ks.length);
 s.cars=[[ks[n%ks.length],TSP.show[0],TSP.show[1],.6,.22,4.6],[ks[(n+1)%ks.length],TSP.out[0],TSP.out[1],Math.PI,.09,4.4]];if(ks.length<2)s.cars.length=1;
 var BR=PAINT.filter(function(c){return (c>>16&255)+(c>>8&255)+(c&255)>300});s.cars.forEach(function(q,j){var o=new T.Mesh(dlGeo(q[0],BR[(Math.floor(h2(s.T0.gx,s.T0.gz,wsd()+2211)*97)+j*3)%BR.length]),BMAT);o.position.set(q[1],q[4],q[2]);o.rotation.y=q[3];g.add(o);col(X+q[1],Z+q[2],j?2.1:4.2,j?4.7:4.2)});s.g=g;return s}
/* the dyno's wall screen shows the last run */
function GSET(g,x,y,z){var cv=document.createElement("canvas");cv.width=384;cv.height=208;var tx=new T.CanvasTexture(cv),m=new T.Mesh(new T.PlaneGeometry(2.3,1.24),new T.MeshBasicMaterial({map:tx}));m.position.set(x,y,z);g.add(m);g.scr={cv:cv,tx:tx};dynDraw(cv,null)}
function tshSign(a,b,w,h,x,y,z){var cv=document.createElement("canvas");cv.width=1024;cv.height=Math.round(1024*h/w);var c=cv.getContext("2d");c.fillStyle="#1c2026";c.fillRect(0,0,cv.width,cv.height);c.textAlign="center";c.fillStyle="#fff";c.font="italic 900 "+Math.round(cv.height*.56)+"px system-ui,sans-serif";c.fillText(a,512,cv.height*.58);c.fillStyle="#f2c230";c.font="700 "+Math.round(cv.height*.24)+"px system-ui,sans-serif";c.fillText(b,512,cv.height*.88);
 var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}));m.position.set(x,y,z);return m}
function tshTick(dt){TSHT-=dt;if(TSHT>0)return;TSHT=.2;if(TSHR!==ROOT){TSHR=ROOT;TSH={}}if(typeof countryOn!=="function"||!countryOn()||!CARK.length)return;var X=pl.position.x,Z=pl.position.z,gx=Math.floor(X/TRS),gz=Math.floor(Z/TRS),a,b;
 for(a=-1;a<=1;a++)for(b=-1;b<=1;b++){var T0=trkCell(gx+a,gz+b);if(!T0)continue;var s=TSH[T0.key],p=s||tshPlace(T0),d=Math.max(Math.abs(p.x-X),Math.abs(p.z-Z));if(!s&&d<150){s=TSH[T0.key]=tshBuild({x:p.x,z:p.z,key:p.key,T0:T0});ROOT.add(s.g);s.on=1}}
 for(var k in TSH){s=TSH[k];d=Math.max(Math.abs(s.x-X),Math.abs(s.z-Z));if(s.on&&d>210){ROOT.remove(s.g);s.on=0}else if(!s.on&&d<170){ROOT.add(s.g);s.on=1}if(s.on)s.roof.visible=!(Math.abs(X-s.x)<TSW/2&&Z>s.z&&Z<s.z+TSD+1)}
 var w=CO.wpP;if(w&&w[2]==="tsh"&&Math.hypot(w[0]-X,w[1]-Z)<30)CO.wpP=null}
/* the shop you're at (inside or on its apron) */
function tshNear(m){for(var k in TSH){var s=TSH[k];if(s.on&&Math.abs(pl.position.x-s.x)<TSW/2+(m||4)&&pl.position.z>s.z-3&&pl.position.z<s.z+TSD+13+(m||4))return s}return null}
function tshAtPc(){if(drv>=0||RIDE>=0||PFL)return null;var s=tshNear(1);return s&&Math.hypot(pl.position.x-s.x-TSP.pc[0],pl.position.z-s.z-TSP.pc[1])<2.4?s:null}
function tshLook(){if(drv>=0)return null;var s=tshNear(1);if(!s||!s.cars)return null;for(var i=0;i<s.cars.length;i++)if(Math.hypot(pl.position.x-s.x-s.cars[i][1],pl.position.z-s.z-s.cars[i][2])<4.2)return s.cars[i][0];return null}
function tshOnDyno(){var f=carOn();if(!f)return null;var s=tshNear(1);if(!s)return null;return Math.abs(f.x-s.x-TSP.dyno[0])<1.5&&Math.abs(f.z-s.z-TSP.dyno[1])<1.9&&Math.abs(Math.sin(f.h))<.35?s:null}
/* your cars parked at the shop */
function tshCars(){var s=tshNear();return s?CO.fleet.map(function(f,i){return i}).filter(function(i){var f=CO.fleet[i];return isCar(f.t)&&f.on==null&&Math.abs(f.x-s.x)<TSW/2+14&&Math.abs(f.z-s.z-9)<26}):[]}
function nearestTrack(){if(!CO||typeof trkCell!=="function"||!countryOn())return null;var gx=Math.floor(pl.position.x/TRS),gz=Math.floor(pl.position.z/TRS),b=null,bd=1e9;for(var r=0;r<16;r++){if(b&&(r-1)*TRS>bd)break;for(var a=-r;a<=r;a++)for(var c=-r;c<=r;c++){if(Math.max(Math.abs(a),Math.abs(c))!==r)continue;var T0=trkCell(gx+a,gz+c);if(!T0)continue;var d=Math.hypot(T0.X-pl.position.x,T0.Z-pl.position.z);if(d<bd){bd=d;b=T0}}}return b?{T0:b,d:bd}:null}
function tshGPS(){var n=nearestTrack();if(!n){toast("🏁 No racetrack nearby. Drive further out and try again.");return}var p=tshPlace(n.T0);CO.wp=null;CO.wpP=[p.x,p.z+18,"tsh"];resume();toast("🏁 GPS set: "+TRKI[n.T0.t].n+" and its tuning shop, "+Math.round(n.d)+" m away. Follow the blue arrow.")}

