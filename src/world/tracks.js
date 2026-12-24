/* Racetracks: rare properties out in the countryside. Each one takes a 2x2 block of chunks (128 m square)
   with no road through it: a grandstand building along the top edge (a normal customer you can treat)
   and the track below it. While you're there in a truck, stop on the start line and tap RACE.
   Four kinds: an oval speedway, a twisty kart circuit, a dirt oval (loose and slidey) and a figure-8 drift park.
   Placement only uses the world seed and the block position, so it is the same in any exploring order.
   Older worlds (GEN<7) only get tracks very far out (1.6 km+), where nobody has been yet; new worlds get them closer. */
var TRKC={},TRKT=["speedway","kartpark","dirttrack","driftpark"],TRS=192,TRC=3;
var TRKI={speedway:{w:12,g:1,surf:0x3a3a3e,laps:3,n:"Speedway"},kartpark:{w:9,g:1,surf:0x3e3e44,laps:3,n:"Kart circuit"},dirttrack:{w:12,g:.62,surf:0x8a6a44,laps:3,n:"Dirt oval"},driftpark:{w:14,g:.92,surf:0x404048,laps:0,n:"Drift park"}};
/* tracks live on a grid of 192 m cells (3x3 chunks). A cell far enough out, flat and dry may hold one.
   Roads that would cross the cell end at its edge, like a road running into the track's parking. */
function trkCell(gx,gz){var key=gx+","+gz;if(key in TRKC)return TRKC[key];var T0=null,x0=gx*TRS,z0=gz*TRS,X=x0+TRS/2,Z=z0+TRS/2,mid=Math.max(Math.abs(X),Math.abs(Z)),near=GEN>=7?TH+300:1600;TRKC[key]=null;
 var lim=typeof LIM!=="undefined"&&LIM?LIM:1e9,inside=Math.max(Math.abs(x0),Math.abs(x0+TRS),Math.abs(z0),Math.abs(z0+TRS))<=lim-8;
 if(countryOn()&&inside&&mid>=near&&h2(gx,gz,wsd()+91)<.22){var ok=true;for(var i=0;i<=8&&ok;i++)for(var j=0;j<=8&&ok;j++){var x=x0+i*TRS/8,z=z0+j*TRS/8,b=bio(x,z);if(b.t==="mtn"||b.t==="lake"||!flatAt(x,z)||Math.abs(gH(x,z))>.05)ok=false}
  if(ok){var t=TRKT[Math.floor(h2(gx,gz,wsd()+92)*4)];T0={gx:gx,gz:gz,X:X,Z:Z,x0:x0,z0:z0,x1:x0+TRS,z1:z0+TRS,t:t,key:key,prop:t,cx:Math.floor(X/CS),cz:Math.floor((z0+8)/CS)}}}
 TRKC[key]=T0;return T0}
function tracksNear(cx,cz){var T0=trkCell(Math.floor(cx/TRC),Math.floor(cz/TRC));return T0?[T0]:[]}
function trackAt(cx,cz){return tracksNear(cx,cz)[0]||null}
function trackAtXZ(x,z){if(typeof countryOn!=="function"||!countryOn())return null;return trkCell(Math.floor(x/TRS),Math.floor(z/TRS))}
function trackCut(x,z){var T0=trackAtXZ(x,z);return !!T0}
function trackHit(a,b,c,d){if(typeof countryOn!=="function"||!countryOn())return false;var cs=[[a,b],[c,d],[a,d],[c,b]];for(var i=0;i<4;i++)if(trackAtXZ(cs[i][0],cs[i][1]))return true;return false}

/* the layout: every track is drawn fresh from its own seed, so no two are alike.
   A wobbly loop (always a clean loop that never crosses itself) squared off into straights for ovals,
   twisty for karts, or a figure-8 for the drift park; then fitted to the space below the grandstand. */
function trackPath(T0){if(T0.P)return T0.P;var R=mulberry((wsd()^Math.imul(T0.gx,2654435761)^Math.imul(T0.gz,40503)^0x51ed)>>>0),N=200,P=[],i,t=T0.t;
 var H=[],nh=t==="kartpark"?4:t==="driftpark"?2:2,amp=t==="kartpark"?.34:t==="driftpark"?.16:.1;for(i=0;i<nh;i++)H.push([2+i,(R()*.6+.4)*amp/(1+i*.35),R()*6.283]);
 var pw=t==="speedway"?.45+R()*.3:t==="dirttrack"?.7+R()*.25:1,asp=t==="speedway"?.5+R()*.18:t==="dirttrack"?.55+R()*.2:.7+R()*.3,rot=R()<.5?0:Math.PI/2*(t==="driftpark"?0:0);
 for(i=0;i<N;i++){var a=i/N*Math.PI*2,r=1;H.forEach(function(h){r+=h[1]*Math.sin(h[0]*a+h[2])});var c=Math.cos(a),s=Math.sin(a),x,z;
  if(t==="driftpark"){x=Math.sin(a)*r;z=Math.sin(a)*Math.cos(a)*r*1.6}
  else{x=Math.sign(c)*Math.pow(Math.abs(c),pw)*r;z=Math.sign(s)*Math.pow(Math.abs(s),pw)*r*asp}P.push([x,z])}
 /* fit inside the space under the grandstand, keeping its shape */
 var w=TRKI[t].w,ax0=T0.x0+8+w/2,ax1=T0.x1-8-w/2,az0=T0.z0+30+w/2,az1=T0.z1-8-w/2,mx0=1e9,mx1=-1e9,mz0=1e9,mz1=-1e9;
 P.forEach(function(p){mx0=Math.min(mx0,p[0]);mx1=Math.max(mx1,p[0]);mz0=Math.min(mz0,p[1]);mz1=Math.max(mz1,p[1])});
 var k=Math.min((ax1-ax0)/(mx1-mx0),(az1-az0)/(mz1-mz0)),ox=(ax0+ax1)/2-(mx0+mx1)/2*k,oz=(az0+az1)/2-(mz0+mz1)/2*k;
 P=P.map(function(p){return [ox+p[0]*k,oz+p[1]*k]});
 /* start on the straightest bit nearest the grandstand */var bi=0,bs=-1e9;for(i=0;i<N;i++){var p0=P[(i+N-6)%N],p1=P[i],p2=P[(i+6)%N],st=-Math.abs((p1[0]-p0[0])*(p2[1]-p1[1])-(p1[1]-p0[1])*(p2[0]-p1[0]))-.02*(p1[1]-T0.z0);if(t==="driftpark")st-=Math.abs(p1[0]-T0.X)*.05;if(st>bs){bs=st;bi=i}}
 P=P.slice(bi).concat(P.slice(0,bi));T0.P=P;
 T0.R=P.map(function(p,i){var a=P[(i+N-4)%N],c=P[(i+4)%N],A=Math.hypot(p[0]-a[0],p[1]-a[1]),B=Math.hypot(c[0]-p[0],c[1]-p[1]),C=Math.hypot(c[0]-a[0],c[1]-a[1]),cr=Math.abs((p[0]-a[0])*(c[1]-a[1])-(p[1]-a[1])*(c[0]-a[0]));return cr<1e-3?999:A*B*C/(2*cr)});
 var cum=[0];for(i=1;i<=N;i++){var q=P[i%N],o=P[i-1];cum.push(cum[i-1]+Math.hypot(q[0]-o[0],q[1]-o[1]))}T0.C=cum;T0.L=cum[N];return P}
function trackNear(T0,x,z){var P=trackPath(T0),b=1e9,bi=0;for(var i=0;i<P.length;i++){var d=(P[i][0]-x)*(P[i][0]-x)+(P[i][1]-z)*(P[i][1]-z);if(d<b){b=d;bi=i}}return {i:bi,d:Math.sqrt(b)}}
function trackGrip(x,z){var T0=trackAtXZ(x,z);if(T0){var n=trackNear(T0,x,z);if(n.d<TRKI[T0.t].w/2+.5)return TRKI[T0.t].g}
 if(typeof countryOn==="function"&&countryOn()&&Math.max(Math.abs(x),Math.abs(z))>TH+4&&roadDist(x,z)>6.5)return .82;return 1}

/* drawing: each chunk draws the part of the track inside it (so the whole track shows wherever you stand):
   surface, red-and-white curbs, a checkered start line with a gantry, and tire stacks on tight bends */
/* one piece of track from point i to the next; neighbours share the same end line, so bends have no gaps */
function trkNorm(P,i){var N=P.length,a=P[(i+N-1)%N],m=P[i%N],b=P[(i+1)%N],l=Math.hypot(m[0]-a[0],m[1]-a[1])||1,k=Math.hypot(b[0]-m[0],b[1]-m[1])||1,x=(m[0]-a[0])/l+(b[0]-m[0])/k,z=(m[1]-a[1])/l+(b[1]-m[1])/k,q=Math.hypot(x,z)||1;return[-z/q,x/q]}
function trkStrip(B,P,i,o1,o2,y,c){var a=P[i],b=P[(i+1)%P.length],m=trkNorm(P,i),n=trkNorm(P,i+1);bQuad(B,[a[0]+m[0]*o1,y,a[1]+m[1]*o1],[b[0]+n[0]*o1,y,b[1]+n[1]*o1],[b[0]+n[0]*o2,y,b[1]+n[1]*o2],[a[0]+m[0]*o2,y,a[1]+m[1]*o2],c)}
function trackMesh(T0,G,cx,cz,solid){var I=TRKI[T0.t],P=trackPath(T0),N=P.length,w=I.w,y=.13,X0=cx*CS,Z0=cz*CS,inC=function(x,z){return x>=X0&&x<X0+CS&&z>=Z0&&z<Z0+CS};
 for(var i=0;i<N;i++){var a=P[i],b=P[(i+1)%N];if(!inC((a[0]+b[0])/2,(a[1]+b[1])/2))continue;var S=function(o1,o2,y,c){trkStrip(WB,P,i,o1,o2,y,c)};S(-w/2,w/2,y,I.surf);
  if(T0.t==="dirttrack")S(w/2,w/2+1.4,y,0x6a5236);else{var red=Math.floor(T0.C[i]/3)%2===0;S(w/2,w/2+.9,y+.01,red?0xd23a2a:0xf2f2f2);S(-w/2-.9,-w/2,y+.01,red?0xf2f2f2:0xd23a2a)}
  if(T0.R[i]<34&&i%5===0){var ex=b[0]-a[0],ez=b[1]-a[1],el=Math.hypot(ex,ez)||1,nx=-ez/el,nz=ex/el,c=trackCurlSign(T0,i);WB.add(1.1,.9,1.1,0x222222,a[0]-nx*(w/2+4)*c,.45,a[1]-nz*(w/2+4)*c)}}
 var a=P[0],b=P[1];if(inC(a[0],a[1])){var dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l;
  /* checkered start line: 2 rows of squares across the track */
  for(var r=0;r<2;r++){var p0=[a[0]+ux*(r-1),a[1]+uz*(r-1)],p1=[a[0]+ux*r,a[1]+uz*r];for(var k=0;k<6;k++)bStrip(WB,[p0,p1],-w/2+k*w/6,-w/2+(k+1)*w/6,y+.02,(k+r)%2?0x111111:0xffffff)}
  /* start gantry, high enough to drive under without blocking the view */
  var gx=-uz,gz=ux;WB.add(.5,9,.5,0xdddddd,a[0]+gx*(w/2+1.6),4.5,a[1]+gz*(w/2+1.6));WB.add(.5,9,.5,0xdddddd,a[0]-gx*(w/2+1.6),4.5,a[1]-gz*(w/2+1.6));
  WB.add(Math.abs(gx)*(w+3.6)+.5,1,Math.abs(gz)*(w+3.6)+.5,0x1a1a1a,a[0],9,a[1]);if(solid){col(a[0]+gx*(w/2+1.6),a[1]+gz*(w/2+1.6),.5,.5);col(a[0]-gx*(w/2+1.6),a[1]-gz*(w/2+1.6),.5,.5)}}
 /* a fence all round the track's square, with gates where roads arrive and a main gate by the grandstand */
 var gt=trackGates(T0),E=[[T0.x0,T0.z0,1,0],[T0.x0,T0.z1,1,0],[T0.x0,T0.z0,0,1],[T0.x1,T0.z0,0,1]];
 E.forEach(function(e,ei){for(var d=0;d<TRS;d+=4){var mx=e[0]+e[2]*(d+2),mz=e[1]+e[3]*(d+2);if(!inC(mx,mz))continue;var open=gt[ei].some(function(g){return Math.abs(d+2-g)<9});if(open)continue;
   var lx=e[2]?4:.15,lz=e[3]?4:.15;WB.add(lx,.12,lz,0xe8e8e8,mx,.6,mz);WB.add(lx,.12,lz,0xe8e8e8,mx,1.1,mz);WB.add(.18,1.3,.18,0x9a9a9a,mx-e[2]*2,.65,mz-e[3]*2);if(solid)col(mx,mz,e[2]?4:.3,e[3]?4:.3)}});
 if(cx===T0.cx&&cz===T0.cz&&CO&&mode!=="title"){CO._fnd=CO._fnd||{};if(!CO._fnd["trk"+T0.key]){CO._fnd["trk"+T0.key]=1;toast("🏁 You found a "+I.n.toLowerCase()+" out here! Stop on the start line to race. The tuning shop is beside the grandstand.")}}}
/* where the gates go: the middle of the grandstand side, plus every spot a road reaches the fence */
function trackGates(T0){if(T0.G)return T0.G;var G=[[TRS/2],[],[],[]],E=[[T0.x0,T0.z0-6,1,0],[T0.x0,T0.z1+6,1,0],[T0.x0-6,T0.z0,0,1],[T0.x1+6,T0.z0,0,1]];
 E.forEach(function(e,ei){var last=-99;for(var d=2;d<TRS;d+=4){var x=e[0]+e[2]*d,z=e[1]+e[3]*d;if(roadDist(x,z)<7&&d-last>20){G[ei].push(d);last=d}}});T0.G=G;return G}
function trackCurlSign(T0,i){var P=T0.P,N=P.length,a=P[(i+N-3)%N],b=P[i],c=P[(i+3)%N];return ((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))>0?1:-1}

/* the grandstand property: a customer like any other */
(function(){var nm={speedway:["Thunder Valley Speedway","Cedar Ridge Motor Speedway","Redline Raceway","Twin Oaks Speedway"],kartpark:["Apex Kart Park","Hairpin Karting","Pinewood Kart Circuit","Quick Lap Karts"],
  dirttrack:["Red Clay Dirt Track","Gravel Gulch Raceway","Mudline Speedway","Back Forty Dirt Oval"],driftpark:["Sideways Drift Park","Smoke Show Drift Arena","Tandem Hill Drift Park","Slide City"]};
 var room={speedway:[["Grandstand","spider wasp yellowjacket"],["Concessions","roach fly rodent ant"],["Pit garage","rodent spider roach"],["Restrooms","fly roach silverfish"]],
  kartpark:[["Kart shop","rodent spider"],["Snack bar","roach fly ant"],["Party room","ant roach"],["Restrooms","fly roach"]],
  dirttrack:[["Bleachers","wasp spider earwig"],["Burger stand","fly roach rodent"],["Pit barn","rodent fly spider"],["Restrooms","fly roach"]],
  driftpark:[["Tire shed","rodent spider"],["Food truck lot","fly roach ant"],["Spectator deck","wasp spider hornet"],["Office","ant roach"]]};
 TRKT.forEach(function(k){NP(k,{n:TRKI[k].n,e:"🏁",price:k==="speedway"?520:k==="driftpark"?380:340,buy:0,fl:[26,8],yd:10,lawn:1,rock:1,civ:1,gap:6,
   svc:["pest","rodent","bird","wild","lawn","rock","outdoor"],sites:sites4(26,8,room[k][0],room[k][1],room[k][2],room[k][3])});
  WALLC[k]=[0xd8d8d0,0xc84a3a,0x3a5a8a];ROOFC[k]=[0x5a5a62,0x2a2a2a];NAMES[k]=nm[k]})})();
(function(){var CI0=countryInit;countryInit=function(){TRKC={};return CI0.apply(this,arguments)}})();
