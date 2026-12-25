/* Highways and winding country roads (split from gen11.js, loads after it) */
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

