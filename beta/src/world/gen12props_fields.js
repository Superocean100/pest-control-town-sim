/* Farm fields (split from gen12props.js, loads after it) */
/* ---------- farmland (looks only): patchwork fields across the countryside ----------
   192 m farm cells; a rural cell away from towns is farmland 60% of the time, split into four 96 m plots, each with its own crop
   and row direction. Rows follow the ground and stop at roads, lots, rivers and water. */
var CROPS=[{n:"wheat",c:0xd8b850,h:.9,w:2.2,gap:2.6},{n:"corn",c:0x4e8a34,h:2.1,w:1.4,gap:2.2},{n:"soy",c:0x6a9a3a,h:.5,w:1.8,gap:2.4},{n:"hay",c:0x9ab85a,h:.35,w:2.6,gap:2.8},{n:"plowed",c:0x6a4a30,h:.12,w:1.6,gap:2.2}];
var FCELL=192,FPC={};
function farmPlot(x,z){if(!G12ON)return null;var gx=Math.floor(x/FCELL),gz=Math.floor(z/FCELL),px=Math.floor(x/(FCELL/2)),pz=Math.floor(z/(FCELL/2)),key=px+","+pz;if(key in FPC)return FPC[key];FPC[key]=null;
 var s=wsd(),cx=(gx+.5)*FCELL,cz=(gz+.5)*FCELL;if(Math.max(Math.abs(cx),Math.abs(cz))<TH+300||h2(gx,gz,s+271)>.6)return null;
 var b=BIO8(cx,cz);if(b.t!=="rural"||b.l>.15)return null;var n=nearTown(cx,cz);if(n&&n.d<n.t.R+150)return null;
 var cr=CROPS[Math.floor(h2(px,pz,s+272)*CROPS.length)];FPC[key]={x0:px*FCELL/2+3,z0:pz*FCELL/2+3,x1:(px+1)*FCELL/2-3,z1:(pz+1)*FCELL/2-3,crop:cr,ax:h2(px,pz,s+273)<.5?"x":"z",bale:cr.n==="hay"&&h2(px,pz,s+274)<.6};return FPC[key]}
function landOK(x,z){return roadDist(x,z)>8&&(typeof rvE!=="function"||rvE(x,z)>7)&&BIO8(x,z).l<.15&&!apAt(x,z,10)&&Math.abs(gH(x,z))<24&&bio(x,z).t!=="mtn"&&
 Math.abs(gH(x+3,z)-gH(x-3,z))+Math.abs(gH(x,z+3)-gH(x,z-3))<1.4}
function fieldOK(x,z,R){if(!landOK(x,z)||inRects(x,z,R,2))return false;var F=farmstead(x,z);return !(F&&Math.abs(x-F.x)<F.S/2+3&&Math.abs(z-F.z)<F.S/2+3)}
var CTR12=ctree;ctree=function(x,z,s,pine,solid){if(G12ON){var P=farmPlot(x,z);if(P&&x>P.x0-2&&x<P.x1+2&&z>P.z0-2&&z<P.z1+2)return}return CTR12(x,z,s,pine,solid)};
var DC12=decorChunk;decorChunk=function(C,R){DC12(C,R);if(!G12ON)return;var x0=C.cx*CS,z0=C.cz*CS,seen={};
 for(var qx=0;qx<2;qx++)for(var qz=0;qz<2;qz++){var P=farmPlot(x0+qx*(CS-1),z0+qz*(CS-1));if(!P||seen[P.x0+","+P.z0])continue;seen[P.x0+","+P.z0]=1;
  var a0=Math.max(P.x0,x0),a1=Math.min(P.x1,x0+CS),b0=Math.max(P.z0,z0),b1=Math.min(P.z1,z0+CS);if(a1<=a0||b1<=b0)continue;var cr=P.crop,SEG=16;
  var along=P.ax==="x",u0=along?a0:b0,u1=along?a1:b1,v0=along?b0:a0,v1=along?b1:a1,vs=(along?P.z0:P.x0);
  for(var v=vs+Math.ceil((v0-vs)/cr.gap)*cr.gap+cr.gap/2;v<v1;v+=cr.gap)for(var u=u0;u<u1;u+=SEG){var l=Math.min(SEG,u1-u),um=u+l/2,x=along?um:v,z=along?v:um;if(!fieldOK(x,z,R))continue;
   var xa=along?u:v,za=along?v:u,xb=along?u+l:v,zb=along?v:u+l,h=gH(x,z);if(Math.abs(gH(xa,za)-gH(xb,zb))>1.6)continue;
   if(along){WB.add(l,.04,cr.gap,0x6a4a30,x,h+.02,z);WB.add(l,cr.h,cr.w,cr.c,x,h+cr.h/2,z)}else{WB.add(cr.gap,.04,l,0x6a4a30,x,h+.02,z);WB.add(cr.w,cr.h,l,cr.c,x,h+cr.h/2,z)}}
  if(P.bale)for(var i=0;i<4;i++){var x=a0+4+RN()*(a1-a0-8),z=b0+4+RN()*(b1-b0-8);if(!fieldOK(x,z,R))continue;var h=gH(x,z);WB.add(1.6,1.5,1.6,0xc8b060,x,h+.75+cr.h,z)}}};
var BT12f=buildTown;buildTown=function(seed,opt){FPC={};return BT12f(seed,opt)};

