/* b-1.0, world version 11 (new worlds only; versions 1-10 are untouched).
   Roads built like real ones, in three levels: curved 4-lane highways linking neighbouring towns, winding
   country roads between them, and town streets with traffic lights and one-way pairs downtown.
   Highways have bridges with guardrails over water, streetlights near towns, green exit signs, and rest
   areas and weigh stations you can service. Everything comes from the seed and position only.
   Traffic (for every endless world, since traffic isn't land): cars appear on the roads near you, out at
   the edge of your view distance, and disappear once they're out of sight. */
var G11ON=false,HWC={},HWSEG={};
var GA11=g9Apply;g9Apply=function(g){GA11(g);G11ON=g>=11};
var BT11=buildTown;buildTown=function(seed,opt){HWC={};HWSEG={};SIGL=[];return BT11(seed,opt)};

/* ---------- highways ---------- */
/* one highway per pair of neighbouring settlements (east and south), most of the time */
function hwEdge(gx,gz,dir){var key=gx+","+gz+","+dir;if(key in HWC)return HWC[key];HWC[key]=null;
 var a=twCell(gx,gz),b=dir?twCell(gx,gz+1):twCell(gx+1,gz);if(!a||!b)return null;var s=wsd(),big=function(t){return t.kind==="town"||t.kind==="city"};
 if(h2(gx*2+dir,gz,s+201)>(big(a)||big(b)?.9:.45))return null;
 var dx=b.X-a.X,dz=b.Z-a.Z,L=Math.hypot(dx,dz),nx=-dz/L,nz=dx/L,best=null,bc=1e9;
 /* try a few curves and keep the one that crosses the least water and mountain */
 for(var v=0;v<5;v++){var o1=(h2(gx,gz,s+202+v*7+dir)-.5)*.42*L,o2=(h2(gx,gz,s+203+v*7+dir)-.5)*.42*L;
  var P=[],c=0,bad=false;for(var i=0;i<=Math.ceil(L/14);i++){var t=i/Math.ceil(L/14),u=1-t,
    x=u*u*u*a.X+3*u*u*t*(a.X+dx/3+nx*o1)+3*u*t*t*(a.X+2*dx/3+nx*o2)+t*t*t*b.X,z=u*u*u*a.Z+3*u*u*t*(a.Z+dz/3+nz*o1)+3*u*t*t*(a.Z+2*dz/3+nz*o2)+t*t*t*b.Z;
   if(Math.max(Math.abs(x),Math.abs(z))<TH+90){bad=true;break}var B=BIO8(x,z);c+=(B.l>.5?6:0)+B.m*2+(rvE(x,z)<10?3:0);P.push([x,z])}
  if(!bad&&c<bc){bc=c;best=P}}
 if(!best)return null;
 /* the highway runs into each town and becomes its main road near the middle (only seed-based checks here, so it always comes out the same) */
 var P2=best.filter(function(p){return Math.hypot(p[0]-a.X,p[1]-a.Z)>a.R*.22&&Math.hypot(p[0]-b.X,p[1]-b.Z)>b.R*.22});if(P2.length<6)return null;
 var cum=[0];for(var i=1;i<P2.length;i++)cum.push(cum[i-1]+Math.hypot(P2[i][0]-P2[i-1][0],P2[i][1]-P2[i-1][1]));
 var x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;P2.forEach(function(p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])});
 HWC[key]={id:key,P:P2,cum:cum,L:cum[cum.length-1],a:a,b:b,x0:x0,x1:x1,z0:z0,z1:z1};return HWC[key]}
/* the highway pieces passing near a 64 m chunk, worked out once */
function hwSegs(cx,cz){var key=cx+","+cz;if(HWSEG[key])return HWSEG[key];var out=[];if(!G11ON)return HWSEG[key]=out;
 var x0=cx*CS-40,x1=cx*CS+CS+40,z0=cz*CS-40,z1=cz*CS+CS+40,S=twS(),gx=Math.floor((cx*CS+32)/S),gz=Math.floor((cz*CS+32)/S);
 for(var i=-2;i<=1;i++)for(var j=-2;j<=1;j++)for(var d=0;d<2;d++){var H=hwEdge(gx+i,gz+j,d);if(!H||H.x1<x0||H.x0>x1||H.z1<z0||H.z0>z1)continue;
  for(var q=0;q<H.P.length-1;q++){var p=H.P[q],r=H.P[q+1];if(Math.max(p[0],r[0])<x0||Math.min(p[0],r[0])>x1||Math.max(p[1],r[1])<z0||Math.min(p[1],r[1])>z1)continue;out.push([H,q])}}
 return HWSEG[key]=out}
var HWQ=null;/* last closest highway point found */
function hwDist(x,z){if(!G11ON)return 1e9;var L=hwSegs(Math.floor(x/CS),Math.floor(z/CS)),d=1e9;HWQ=null;
 for(var i=0;i<L.length;i++){var H=L[i][0],q=L[i][1],p=H.P[q],r=H.P[q+1],vx=r[0]-p[0],vz=r[1]-p[1],l2=vx*vx+vz*vz||1,t=Math.max(0,Math.min(1,((x-p[0])*vx+(z-p[1])*vz)/l2)),
  px=p[0]+vx*t,pz=p[1]+vz*t,e=Math.hypot(x-px,z-pz);if(e<d){d=e;HWQ={H:H,s:H.cum[q]+t*Math.sqrt(l2),x:px,z:pz}}}return d}
/* highways count as road: lots stay off them and the ground is levelled under them */
var RD11=roadDist;roadDist=function(x,z){var d=RD11(x,z);if(!G11ON)return d;return Math.min(d,hwDist(x,z)-5)};
function hwAt(H,s){s=Math.max(0,Math.min(H.L,s));var lo=0,hi=H.cum.length-1;while(hi-lo>1){var m=(lo+hi)>>1;if(H.cum[m]<=s)lo=m;else hi=m}
 var p=H.P[lo],r=H.P[hi],l=H.cum[hi]-H.cum[lo]||1,t=(s-H.cum[lo])/l,dx=(r[0]-p[0])/l,dz=(r[1]-p[1])/l;return {x:p[0]+(r[0]-p[0])*t,z:p[1]+(r[1]-p[1])*t,dx:dx,dz:dz}}

/* ---------- winding country roads ---------- */
function windF(x,z){if(!G11ON)return 0;var n=nearTown(x,z),e=n?(n.d-n.t.R)/Math.max(60,n.t.R):9;return sstep(.15,1,e)*sstep(TH+250,TH+600,Math.max(Math.abs(x),Math.abs(z)))}
function wiggle(t,k){var s=wsd()%991;return 30*Math.sin(t/131+k*2.3+s*.71)+12*Math.sin(t/47+k*1.3+s*.19)}
var RX11=roadXk;roadXk=function(k,z){var x=RX11(k,z);if(!G11ON||k%1!==0)return x;var w=windF(x,z);return w?x+wiggle(z,k)*w:x};
var RZ11=roadZk;roadZk=function(k,x){var z=RZ11(k,x);if(!G11ON||k%1!==0)return z;var w=windF(x,z);return w?z+wiggle(x,k+50)*w:z};

/* ---------- downtown: traffic lights and one-way pairs ---------- */
function coreAt(x,z){var t=townAt(x,z);return t&&(t.kind==="city"||t.kind==="town")&&TWd<.5?t:null}
function oneWay(ax,k,x,z){if(!G11ON||k%1===0)return 0;var t=townAt(x,z);if(!t||t.kind!=="city"||TWd>.6)return 0;var h=h2(Math.round(k*4),ax==="x"?1:2,wsd()+211);return h<.5?0:h<.75?1:-1}
function xcross(kx,kz,x,z){for(var i=0;i<3;i++){x=roadXk(kx,z);z=roadZk(kz,x)}return [x,z]}
var SIGL=[],TXM={};
function txtMat(t,bg,fg,w,h){var key=t+bg+fg;if(TXM[key])return TXM[key];var c=document.createElement("canvas");c.width=w||256;c.height=h||64;var g=c.getContext("2d");g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
 g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(4,4,c.width-8,c.height-8);g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";var lines=t.split("\n");g.font="bold "+Math.floor(c.height/(lines.length+.6))+"px sans-serif";
 lines.forEach(function(l,i){g.fillText(l,c.width/2,c.height*(i+1)/(lines.length+1))});var tx=new T.CanvasTexture(c);return TXM[key]=new T.MeshBasicMaterial({map:tx})}
function board(G,t,bg,fg,w,h,x,y,z,ry){var m=new T.Mesh(new T.PlaneGeometry(w,h),txtMat(t,bg,fg,256,Math.round(256*h/w)));m.position.set(x,y,z);m.rotation.y=ry;G.add(m);
 var b=new T.Mesh(new T.PlaneGeometry(w,h),SIGNBK||(SIGNBK=new T.MeshLambertMaterial({color:0x777777})));b.position.set(x,y,z);b.rotation.y=ry+Math.PI;G.add(b);return m}
var SIGNBK=null,LAMPM=null;
var DC11=decorChunk;decorChunk=function(C,R){DC11(C,R);if(!G11ON)return;var x0=C.cx*CS,z0=C.cz*CS,G=ROOT;
 /* traffic lights and one-way signs where downtown streets cross */
 kNear(x0+CS/2).forEach(function(kx){kNear(z0+CS/2).forEach(function(kz){var p=xcross(kx,kz,roadXk(kx,z0+CS/2),roadZk(kz,x0+CS/2));if(p[0]<x0||p[0]>=x0+CS||p[1]<z0||p[1]>=z0+CS)return;
  if(!xLineOn(kx,p[1])||!zLineOn(kz,p[0])||!coreAt(p[0],p[1]))return;var L={x:p[0],z:p[1],m:[]};
  [[1,1],[-1,-1]].forEach(function(q){var px=p[0]+q[0]*6.2,pz=p[1]+q[1]*6.2;WB.add(.25,5,.25,0x333333,px,2.5,pz);WB.add(.5,1.4,.5,0x222222,px,4.6,pz);
   ["x","z"].forEach(function(ax,i){var m=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x226622}));m.material.own=1;m.scale.set(.34,.34,.34);m.position.set(px+(ax==="z"?-q[0]*.27:0),4.6+(i?.3:-.3)*0,pz+(ax==="x"?-q[1]*.27:0));m.ax=ax;G.add(m);L.m.push(m)})});
  L.g=G;SIGL.push(L);
  var o1=oneWay("z",kz,p[0],p[1]),o2=oneWay("x",kx,p[0],p[1]);
  if(o1){var b1=board(G,o1>0?"ONE WAY  ➜":"⬅  ONE WAY","#111","#fff",2.2,.6,p[0]+7,3,p[1]-6.5,0);WB.add(.15,3,.15,0x555555,p[0]+7,1.5,p[1]-6.6)}
  if(o2){board(G,o2>0?"ONE WAY  ➜":"⬅  ONE WAY","#111","#fff",2.2,.6,p[0]-6.5,3,p[1]+7,Math.PI/2);WB.add(.15,3,.15,0x555555,p[0]-6.6,1.5,p[1]+7)}})});
 /* highways */
 var segs=hwSegs(C.cx,C.cz),by={};segs.forEach(function(s){(by[s[0].id]=by[s[0].id]||[s[0],[]])[1].push(s[1])});
 for(var id in by){var H=by[id][0],qs=by[id][1].sort(function(a,b){return a-b}),q0=Math.max(0,qs[0]-1),q1=Math.min(H.P.length-1,qs[qs.length-1]+2),P=H.P.slice(q0,q1+1);
  var wn=typeof season==="function"&&CO&&season()===3;bStrip(WB,P,-11.5,11.5,.035,wn?0xe4e9ed:0xa89c86);bStrip(WB,P,-9.6,9.6,.065,0x3e4044);
  bStrip(WB,P,-1.4,1.4,.07,wn?0xe8edf0:0x5f8f45);/* grass median */
  [-8.9,8.9].forEach(function(o){bStrip(WB,P,o-.1,o+.1,.075,0xeeeeee)});[-1.6,1.6].forEach(function(o){bStrip(WB,P,o-.1,o+.1,.075,0xf2c230)});[-5.2,5.2].forEach(function(o){bDash(WB,P,o,.14,.08,0xeeeeee,3,6)});
  for(var q=q0;q<q1;q++){var p=H.P[q],r=H.P[q+1],mx=(p[0]+r[0])/2,mz=(p[1]+r[1])/2;if(mx<x0||mx>=x0+CS||mz<z0||mz>=z0+CS)continue;var dx=r[0]-p[0],dz=r[1]-p[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;
   /* bridges: guardrails and piers where it crosses water */
   var wet=BIO8(mx,mz).l>.45||rvE(mx,mz)<4;if(wet){[-10.4,10.4].forEach(function(o){bStrip(WB,[[p[0],p[1]],[r[0],r[1]]].map(function(v){return v}),o-.15,o+.15,.95,0xb8bcc0);WB.add(.25,.95,.25,0x8a8f94,mx+nx*o,.48,mz+nz*o)});
    if(q%3===0)[-6,6].forEach(function(o){WB.add(1.2,2.4,1.2,0x9a9a90,mx+nx*o,-1.2,mz+nz*o)})}
   else if(q%4===0)[-11.2,11.2].forEach(function(o){WB.add(.12,.7,.12,0x8a8f94,mx+nx*o,.35,mz+nz*o)});/* delineator posts */
   /* streetlights within 500 m of a town */
   var sA=H.cum[q];if(q%3===0&&(sA<500||H.L-sA<500)){WB.add(.2,7,.2,0x6a6e72,mx,3.5,mz);WB.add(3.2,.15,.3,0x6a6e72,mx+nx*1.5,7,mz+nz*1.5);WB.add(.6,.15,.4,0xfff2b0,mx+nx*3,6.9,mz+nz*3)}}
  /* green guide signs ~400 m before each end, on the right of the traffic heading that way */
  [[H.L-400,1,H.b],[400,-1,H.a]].forEach(function(e){if(H.L<1000)return;var A=hwAt(H,e[0]);if(A.x<x0||A.x>=x0+CS||A.z<z0||A.z>=z0+CS)return;var fx=A.dx*e[1],fz=A.dz*e[1],rx=-fz,rz=fx;
   var bx=A.x+rx*11.8,bz=A.z+rz*11.8;WB.add(.3,6.4,.3,0x6a6e72,bx,3.2,bz);board(G,e[2].name+"\nEXIT ½ MILE","#1f6f3f","#fff",5,1.9,A.x+rx*7.6,6.2,A.z+rz*7.6,Math.atan2(-fx,-fz));
   WB.add(7.8,.2,.2,0x6a6e72,A.x+rx*7.8,5.3,A.z+rz*7.8)});
 }
 /* rest area / weigh station drives */
 restSpots(C.cx,C.cz).forEach(function(S){bStrip(WB,[[S.hx,S.hz],[S.x,S.z]],-3,3,.06,0x3e4044)})};

/* ---------- rest areas and weigh stations (you can service them) ---------- */
NP("restarea",{n:"Highway rest area",e:"🚻",price:300,buy:0,civ:1,fl:[16,9],yd:14,lawn:1,rock:1,svc:["pest","rodent","bird","lawn","rock","outdoor","tree","veg"],
 sites:sites4(16,9,["Restrooms","roach drainfly ant"],["Vending room","roach rodent"],["Picnic shelter","wasp yellowjacket ant"],["Pet area","tick flea fireant"])});
NP("weighstation",{n:"Truck weigh station",e:"⚖️",price:260,buy:0,civ:1,fl:[14,8],yd:12,pave:1,rock:1,svc:["pest","rodent","bird","rock","outdoor","veg"],
 sites:sites4(14,8,["Scale office","roach ant spider"],["Break room","roach rodent"],["Inspection bay","spider cricket wasp"],["Fence line","rodent vines"])});
WALLC.restarea=[0xc8b8a0,0xb8c0a8];WALLC.weighstation=[0xd8d8d0];ROOFC.restarea=ROOFC.weighstation=[0x5a5a62,0x7a4a3a];NAMES.restarea=["Highway rest area"];NAMES.weighstation=["Truck weigh station"];
["restarea","weighstation"].forEach(function(k){if(PROP[k].svc)PROP[k].svc=PROP[k].svc.filter(function(s){return typeof SVC==="undefined"||SVC[s]})});
var RSC={};
function restOf(H){if(H.rest!==undefined)return H.rest;H.rest=null;if(H.L<900)return null;var s=wsd(),hs=h2(H.a.gx*7+H.b.gx,H.a.gz*7+H.b.gz,s+221);if(hs>.6)return null;
 var k=hs<.38?"restarea":"weighstation";for(var t=0;t<4&&!H.rest;t++){var sA=H.L*(.4+.07*t),A=hwAt(H,sA),side=h2(t,hs*1e4|0,s+222)<.5?1:-1,rx=-A.dz*side,rz=A.dx*side,x=A.x+rx*34,z=A.z+rz*34;
  var P=PROP[k],w=P.fl[0]/2+6,d=P.fl[1]/2+P.yd/2+5,ok=[[x-w,z-d],[x+w,z-d],[x-w,z+d],[x+w,z+d],[x,z]].every(function(p){return flatAt(p[0],p[1])&&BIO8(p[0],p[1]).l<.4&&RD11(p[0],p[1])>14&&rvE(p[0],p[1])>10&&!apAt(p[0],p[1],10)&&hwDist(p[0],p[1])>16})&&!townAt(x,z);
  if(ok)H.rest={k:k,x:x,z:z,f:A.z+rz*0>z?1:-1,r:[x-w,z-d,x+w,z+d],hx:A.x+rx*9,hz:A.z+rz*9}}return H.rest}
function restSpots(cx,cz){var key=cx+","+cz;if(RSC[key])return RSC[key];var out=[],seen={};hwSegs(cx,cz).forEach(function(s){var H=s[0];if(seen[H.id])return;seen[H.id]=1;var R=restOf(H);if(R&&Math.floor(R.x/CS)===cx&&Math.floor(R.z/CS)===cz)out.push(R)});return RSC[key]=out}
var PC11=planChunk;planChunk=function(cx,cz,C,place){var Rr=PC11(cx,cz,C,place);if(!G11ON)return Rr;
 restSpots(cx,cz).forEach(function(S){if(Rr.some(function(q){return S.r[0]<q[2]+3&&S.r[2]>q[0]-3&&S.r[1]<q[3]+3&&S.r[3]>q[1]-3}))return;Rr.push(S.r);place(S.k,S.x,S.z,S.f,null,{name:regionName(cx,cz),t:"rural"})});return Rr};
var BT11b=buildTown;buildTown=function(seed,opt){RSC={};return BT11b(seed,opt)};
/* no racetracks across a highway */
var TK11=trkCell;trkCell=function(gx,gz){var key=gx+","+gz,had=key in TRKC,r=TK11(gx,gz);if(!r||had||!G11ON)return r;
 for(var i=0;i<=6;i++)for(var j=0;j<=6;j++)if(hwDist(r.x0+i*TRS/6,r.z0+j*TRS/6)<30){TRKC[key]=null;return null}return r};

/* ---------- the map: highways ---------- */
var DM11=drawMap;drawMap=function(c,S,big,view){DM11(c,S,big,view);if(!G11ON||!c)return;var v=view||{cx:0,cz:0,z:1},g=c.getContext("2d"),W=c.width,H=c.height,k=H/(400*MS+(GEN>=3?70:0))*v.z,
 X=function(x){return (x-v.cx)*k+W/2},Z=function(z){return (z-v.cz)*k+H/2},Sz=twS(),hw=W/2/k,hh=H/2/k,gx0=Math.floor((v.cx-hw)/Sz)-2,gx1=Math.floor((v.cx+hw)/Sz)+1,gz0=Math.floor((v.cz-hh)/Sz)-2,gz1=Math.floor((v.cz+hh)/Sz)+1;
 if((gx1-gx0)*(gz1-gz0)>500)return;g.save();g.lineCap="round";g.lineJoin="round";
 [[Math.max(5,20*k),"#8a5a10"],[Math.max(3,15*k),"#f0b030"]].forEach(function(st){g.lineWidth=st[0];g.strokeStyle=st[1];
  for(var i=gx0;i<=gx1;i++)for(var j=gz0;j<=gz1;j++)for(var d=0;d<2;d++){var E=hwEdge(i,j,d);if(!E)continue;g.beginPath();E.P.forEach(function(p,n){var x=X(p[0]),z=Z(p[1]);n?g.lineTo(x,z):g.moveTo(x,z)});g.stroke()}});g.restore()};

/* ---------- traffic everywhere ---------- */
/* a car follows one road: an east-west road (z = roadZk), a north-south road (x = roadXk) or a highway */
var RCARS=[],RCT=0,RCOL=[0xd9534f,0x5bc0de,0xf0ad4e,0x8e8e8e,0x7a5cc2,0xeeeeee,0x2a2a2a,0x2e6b3a,0x8a2b2b,0xc8b070];
function rcPos(q){var x,z,dx,dz;if(q.r==="h"){var A=hwAt(q.H,q.s);x=A.x;z=A.z;dx=A.dx*q.d;dz=A.dz*q.d}
 else if(q.r==="z"){x=q.s;z=roadZk(q.k,x);var z2=roadZk(q.k,x+q.d);dx=q.d;dz=z2-z}else{z=q.s;x=roadXk(q.k,z);var x2=roadXk(q.k,z+q.d);dx=x2-x;dz=q.d}
 var l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;return {x:x+(-dz)*q.l,z:z+dx*q.l,dx:dx,dz:dz,cx:x,cz:z}}
function rcOn(q){if(q.r==="h")return q.s>2&&q.s<q.H.L-2;if(q.r==="z")return zLineOn(q.k,q.s);return xLineOn(q.k,q.s)}
function rcMax(){var n=[0,7,14,24][OPT.trf==null?2:OPT.trf]||0;if(typeof CO!=="undefined"&&CO&&typeof isNight==="function"&&isNight())n=Math.ceil(n/2);return n}
function rcFar(){return Math.max(110,(sc.fog?sc.fog.far:200)*.92)}
function rcSpawn(px,pz){for(var t=0;t<6;t++)if(rcTry(px,pz))return}
function rcTry(px,pz){var F=rcFar(),a=Math.random()*6.283,r=F*(.7+.25*Math.random()),x=px+Math.cos(a)*r,z=pz+Math.sin(a)*r;
 /* near a highway, half the cars start on it, out ahead or behind you along it */
 if(G11ON&&Math.random()<.5&&hwDist(px,pz)<F*.8&&HWQ){var H0=HWQ.H,s0=HWQ.s+(Math.random()<.5?1:-1)*F*(.72+.2*Math.random());if(s0>5&&s0<H0.L-5){var A0=hwAt(H0,s0);x=A0.x;z=A0.z}}
 if(Math.max(Math.abs(x),Math.abs(z))<TH+20)return false;var best=null,bd=30;
 kNear(z).forEach(function(k){if(!zLineOn(k,x))return;var d=Math.abs(roadZk(k,x)-z);if(d<bd){bd=d;best={r:"z",k:k,s:x}}});
 kNear(x).forEach(function(k){if(!xLineOn(k,z))return;var d=Math.abs(roadXk(k,z)-x);if(d<bd){bd=d;best={r:"x",k:k,s:z}}});
 var hd=hwDist(x,z);if(HWQ&&hd<bd+6&&Math.random()<.85){best={r:"h",H:HWQ.H,s:HWQ.s}}
 if(!best)return false;var q=best,hwy=q.r==="h";q.d=Math.random()<.5?1:-1;
 if(!hwy){var ow=oneWay(q.r==="z"?"z":"x",q.k,x,z);if(ow)q.d=ow}
 q.l=hwy?(Math.random()<.6?3.4:6.9):(oneWay(q.r,q.k,x,z)?0:2.6);
 var p=rcPos(q);if(Math.max(Math.abs(p.x),Math.abs(p.z))<TH+20)return false;if(Math.hypot(p.x-px,p.z-pz)<F*.6||!rcOn(q))return false;
 for(var i=0;i<RCARS.length;i++)if(Math.hypot(RCARS[i].x-p.x,RCARS[i].z-p.z)<25)return false;
 var town=townAt(p.x,p.z)&&TWd<1;q.vmax=hwy?(q.l>5?17.5:15)+Math.random()*2:town?7.5+Math.random()*2:11+Math.random()*3;q.v=q.vmax;
 var c=RCOL[Math.floor(Math.random()*RCOL.length)];q.g=car(c,Math.random()<.22?(Math.random()<.5?1:2):false,sc);q.x=p.x;q.z=p.z;q.kn=0;RCARS.push(q);rcPlace(q,p);return true}
function rcPlace(q,p){q.x=p.x;q.z=p.z;q.g.position.set(p.x,gH(p.x,p.z)+(q.kn>0?.05:0),p.z);if(!(q.kn>0))q.g.rotation.y=Math.atan2(p.dx,p.dz)}
function rcDrop(i){var q=RCARS[i];sc.remove(q.g);q.g.traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose()});RCARS.splice(i,1)}
function sigRed(L,ax){var t=(performance.now()/1000+(L.x*.37+L.z*.11)%20)%20;return ax==="x"?!(t<9):!(t>=10&&t<19)}
function rcTick(dt){if(!endlessOn()||mode!=="play"&&mode!=="menu"){if(RCARS.length&&mode==="title")while(RCARS.length)rcDrop(0);return}
 var px=pl.position.x,pz=pl.position.z,F=rcFar(),now=performance.now()/1000;
 /* traffic-light colours */
 for(var i=SIGL.length-1;i>=0;i--){var L=SIGL[i];if(!L.g.parent){SIGL.splice(i,1);continue}if(Math.abs(L.x-px)>F||Math.abs(L.z-pz)>F)continue;
  L.m.forEach(function(m){var red=sigRed(L,m.ax),c=red?0xd03030:0x30d050;if(m.material.color.getHex()!==c)m.material.color.setHex(c)})}
 RCT-=dt;if(RCT<=0){RCT=RCARS.length<rcMax()/2?.15:.4;if(RCARS.length<rcMax())rcSpawn(px,pz)}
 for(var i=RCARS.length-1;i>=0;i--){var q=RCARS[i];if(Math.hypot(q.x-px,q.z-pz)>F*1.05||RCARS.length>rcMax()+(rcMax()?2:0)){rcDrop(i);continue}
  /* knocked by your truck: slide, spin and settle, then carry on */
  if(q.kn>0){q.kn-=dt;q.kx*=1-2.5*dt;q.kz*=1-2.5*dt;q.x+=q.kx*dt;q.z+=q.kz*dt;q.g.position.set(q.x,gH(q.x,q.z),q.z);q.g.rotation.y+=q.kr*dt;q.kr*=1-2*dt;if(q.kn<=0){q.kn=0;q.v=0}continue}
  var p=rcPos(q),want=q.vmax;
  /* brake for you and for the car ahead in the same lane */
  var chk=function(ox,oz,lat,gap){var vx=ox-p.x,vz=oz-p.z,ah=vx*p.dx+vz*p.dz,lt=Math.abs(-vx*p.dz+vz*p.dx);if(ah>0&&ah<gap&&lt<lat)want=Math.min(want,ah<6?0:want*(ah-6)/(gap-6))};
  chk(px,pz,2.4,16);for(var j=0;j<RCARS.length;j++){var o=RCARS[j];if(o!==q)chk(o.x,o.z,1.6,14)}
  /* red lights downtown */
  if(q.r!=="h"&&G11ON)for(var j=0;j<SIGL.length;j++){var L=SIGL[j],vx=L.x-p.cx,vz=L.z-p.cz,ah=vx*p.dx+vz*p.dz,lt=Math.abs(-vx*p.dz+vz*p.dx);
   if(ah>5&&ah<18&&lt<3&&sigRed(L,q.r==="z"?"x":"z"))want=Math.min(want,ah<10?0:want*(ah-10)/8)}
  q.v+=(want-q.v)*Math.min(1,dt*(want<q.v?5:1.2));
  var step=q.v*dt;if(q.r==="h")q.s+=q.d*step;else{var m=Math.hypot(p.dx,p.dz)||1,lin=q.r==="z"?Math.abs(p.dx):Math.abs(p.dz);q.s+=q.d*step*Math.max(.3,lin)/m}
  if(!rcOn(q)){rcDrop(i);continue}var p2=rcPos(q);rcPlace(q,p2);
  /* your truck hits it */
  if(typeof drv!=="undefined"&&drv>=0&&Math.hypot(px-q.x,pz-q.z)<3.2&&Math.abs(tv)>2.5){var a=pl.rotation.y,ix=Math.sin(a)*tv,iz=Math.cos(a)*tv;q.kn=2.2;q.kx=ix*.8;q.kz=iz*.8;q.kr=(Math.random()-.5)*4;tv*=.55;
   if(typeof SFX!=="undefined")try{SFX.play("bump")}catch(e){}if(typeof haptic==="function")haptic("heavy")}}}
var CT11=chunkTick;chunkTick=function(dt){CT11(dt);try{rcTick(dt)}catch(e){if(!rcTick.err){rcTick.err=1;console.warn(e)}}};

/* airports keep clear of highways */
var APC11=apCell;apCell=function(gx,gz){var key=gx+","+gz,had=key in APC,A=APC11(gx,gz);if(!A||had||!G11ON)return A;
 for(var i=0;i<=8;i++)for(var j=0;j<=4;j++)if(hwDist(A.x0+i*56,A.z0+j*48)<40){APC[key]=null;return null}return A};
