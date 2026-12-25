/* Farmsteads in three sizes (split from gen12props.js, loads after it) */
/* ---------- farmsteads: three farm sizes, like the airports ----------
   Each farm cell (192 m) picks a size: small family farm, mid-size farm or big operation. The farmyard sits in one of its fields
   with a barn, silos, grain bins, sheds and a windmill; tractors, a combine and an irrigation pivot work the fields.
   Everything is planned from the world seed and the cell, so it rebuilds the same in any order. Looks only (solid to walk into). */
var FSC={},FSIZE=[{n:"Family farm",S:40},{n:"Farm",S:58},{n:"Farm operation",S:84}];
function farmstead(x,z){if(!G12ON)return null;var gx=Math.floor(x/FCELL),gz=Math.floor(z/FCELL),key=gx+","+gz;if(key in FSC)return FSC[key];FSC[key]=null;
 var s=wsd(),R=mulberry((s*7+Math.imul(gx,73856093)^Math.imul(gz,19349663))>>>0),sz=h2(gx,gz,s+275),zt=sz<.4?0:sz<.75?1:2,z0,S;
 var plots=[];for(var a=0;a<2;a++)for(var b=0;b<2;b++){var P=farmPlot(gx*FCELL+a*96+48,gz*FCELL+b*96+48);if(P)plots.push(P)}if(!plots.length)return null;
/* a big farm that doesn't fit steps down a size */
 for(z0=zt;z0>=0;z0--){S=FSIZE[z0].S;for(var t=0;t<8;t++){var P=plots[Math.floor(R()*plots.length)],cx=P.x0+4+S/2+R()*(P.x1-P.x0-8-S),cz=P.z0+4+S/2+R()*(P.z1-P.z0-8-S),ok=true,h0=gH(cx,cz);
  [[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]].forEach(function(d){var px=cx+d[0]*S/2,pz=cz+d[1]*S/2;if(!ok)return;if(!landOK(px,pz)||Math.abs(gH(px,pz)-h0)>1.6)ok=false});
  if(ok){FSC[key]={x:cx,z:cz,S:S,size:z0,P:P,parts:farmParts(z0,cx,cz,R,P,plots)};return FSC[key]}}}
 return null}
/* round things are made of three boxes, so they read as eight-sided */
function oct(L,x,z,r,h,y,c,solid){L.push([2*r,h,.83*r,c,x,y+h/2,z,0]);L.push([.83*r,h,2*r,c,x,y+h/2,z,0]);L.push([1.7*r,h,1.7*r,c,x,y+h/2,z,solid?2*r:0])}
function farmParts(sz,cx,cz,R,P,plots){var L=[],RED=[0xa83226,0x8a2a22,0xb8452e][Math.floor(R()*3)],TR=[0x2e7d32,0xc0392b,0x1f5fa8,0xd4a017][Math.floor(R()*4)];
 function box(w,h,d,c,x,y,z,solid){L.push([w,h,d,c,x,y+h/2,z,solid?1:0])}
 function barn(x,z,W,D){box(W,5.5,D,RED,x,0,z,1);box(W+.6,1.6,D+.4,0x4a4a4a,x,5.5,z);box(W*.62,1.6,D+.4,0x4a4a4a,x,7.1,z);box(W*.3,.6,D+.4,0x4a4a4a,x,8.7,z);
  box(3.2,3.6,.12,0xf0ece0,x,0,z+D/2+.05);box(.25,3.8,.14,0xf0ece0,x,0,z+D/2+.08);box(1.2,1.2,.12,0xf0ece0,x,6,z+D/2+.25)}
 function silo(x,z,r,h,c){oct(L,x,z,r,h,0,c,1);oct(L,x,z,r*.75,1,h,c);oct(L,x,z,r*.4,.8,h+1,c)}
 function bin(x,z,r,h){oct(L,x,z,r,h,0,0xb8bcc0,1);oct(L,x,z,r*.8,.9,h,0xa8acb0);oct(L,x,z,r*.45,.8,h+.9,0xa8acb0);box(.5,.5,.5,0x8a8f96,x,h+1.7,z)}
 function shed(x,z,W,D){box(W,4.5,D,0x8a8f96,x,0,z,1);box(W+.5,.5,D+.6,0x6a6f76,x,4.5,z);box(W*.7,3.8,.1,0x5a5f66,x,0,z+D/2+.05)}
 function house(x,z){box(8,4.5,7,0xf0ece0,x,0,z,1);box(8.6,1.4,7.6,0x5a4a3a,x,4.5,z);box(5,1,7.6,0x5a4a3a,x,5.9,z);box(1.2,2.2,.1,0x6a4a2a,x,0,z+3.55);box(2.2,.2,1.6,0xd8d0c0,x,0,z+4.3)}
 function windmill(x,z){box(.25,10,.25,0x8a8f96,x-.6,0,z-.6);box(.25,10,.25,0x8a8f96,x+.6,0,z+.6);box(.25,10,.25,0x8a8f96,x-.6,0,z+.6);box(.25,10,.25,0x8a8f96,x+.6,0,z-.6);
  box(1.6,.2,1.6,0x8a8f96,x,10,z,1);box(.15,3.4,.1,0xd8d8d8,x,8.6,z+1);box(3.4,.15,.1,0xd8d8d8,x,10.3,z+1);box(.1,.8,1.6,0xd8d8d8,x,10,z-1.2)}
 /* drawn by vlooks.js; the first box keeps its size for the collider and the ground checks */
 function tractor(x,z,c){box(1.4,1.2,3,c,x,.6,z,1);L[L.length-1].vm=["tractor",c]}
 function combine(x,z,c){box(3,2.6,6,c,x,.8,z,1);L[L.length-1].vm=["combine",c]}
 /* the farmyard: gravel, house, barn, silos, bins, sheds */
 var S=FSIZE[sz].S,hx=S/2;box(S,.05,S,0xa8a090,cx,.02,cz);
 house(cx-hx+6,cz+hx-6);barn(cx+hx-10,cz-hx+11,sz?12:10,sz?16:13);silo(cx+hx-20+(sz?0:2),cz-hx+6,sz?2.6:2.2,sz?16:12,sz===2?0x2a4a7a:0xc8c4b8);windmill(cx-hx+4,cz-hx+5);
 if(sz>=1){shed(cx-hx+13,cz-hx+9,14,9);bin(cx+hx-6,cz+hx-8,3.4,5);bin(cx+hx-14,cz+hx-8,3.4,5);tractor(cx-2,cz+4,TR)}
 if(sz===2){silo(cx+hx-26,cz-hx+6,2.6,16,0x2a4a7a);bin(cx+hx-22,cz+hx-8,4.2,6.5);bin(cx+hx-32,cz+hx-8,4.2,6.5);shed(cx-hx+13,cz,18,10);tractor(cx+4,cz+6,TR)}
 /* out in the fields: tractors, a combine in ripe wheat, an irrigation pivot on big farms */
 plots.forEach(function(Q,i){var mx=(Q.x0+Q.x1)/2,mz=(Q.z0+Q.z1)/2;if(Math.abs(mx-cx)<hx+20&&Math.abs(mz-cz)<hx+20)return;var px=mx+(R()-.5)*50,pz=mz+(R()-.5)*50;
  if(Q.crop.n==="wheat"&&sz>=1&&R()<.7)L.push(["combine",px,pz,TR]);else if(R()<.45)L.push(["tractor",px,pz,TR]);
  if(sz===2&&i===0&&Q.crop.n!=="plowed"){var len=40;for(var k=0;k<=5;k++){var tx=mx-len+k*len/5*1;L.push([.35,3.2,.35,0x9aa0a8,tx,1.6,mz,0,1]);L.push([.35,3.2,.35,0x9aa0a8,tx,1.6,mz+.9,0,1]);if(k<5)L.push([len/5,.3,.3,0xc8ccd0,tx+len/10,3.3,mz+.45,0,1])}}});
 /* field machines are placed later, each on its own ground */
 var out=[];L.forEach(function(p){if(typeof p[0]==="string"){var sub=[];var tmp=L;L=sub;(p[0]==="combine"?combine:tractor)(0,0,p[3]);L=tmp;sub.forEach(function(q){var o=[q[0],q[1],q[2],q[3],p[1]+q[4],q[5],p[2]+q[6],q[7],1];o.vm=q.vm;out.push(o)})}else out.push(p)});return out}
var DCfs=decorChunk;decorChunk=function(C,R){DCfs(C,R);if(!G12ON)return;var x0=C.cx*CS,z0=C.cz*CS,done={};
 for(var qx=0;qx<2;qx++)for(var qz=0;qz<2;qz++){var F=farmstead(x0+qx*(CS-1),z0+qz*(CS-1));if(!F||done[F.x+","+F.z])continue;done[F.x+","+F.z]=1;
  var hy=gH(F.x,F.z);F.parts.forEach(function(p){var px=p[4],pz=p[6];if(px<x0||px>=x0+CS||pz<z0||pz>=z0+CS)return;if(inRects(px,pz,R,1))return;
   var y=p[8]?gH(px,pz):hy;if(p[8]&&!landOK(px,pz))return;if(p.vm)vlPut(p.vm[0],p.vm[1],px,y,pz);else WB.add(p[0],p[1],p[2],p[3],px,y+p[5],pz);if(p[7])col(px,pz,p[7]>1?p[7]*.85:p[0],p[7]>1?p[7]*.85:p[2])})}};
var BT12g=buildTown;buildTown=function(seed,opt){FSC={};return BT12g(seed,opt)};
