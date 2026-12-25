/* The clubhouse (split from gen14golf.js, loads after it) */
/* the clubhouse is a client: one property, its spots worked out from the course it belongs to */
NP("golfcourse",{n:"Golf course",e:"⛳",price:1800,buy:0,civ:1,fl:[18,12],yd:12,pave:1,lawn:1,rock:1,svc:["lawn","pest","outdoor","wild","bird","tree","rock","rodent"],
 sites:[["Clubhouse kitchen",-5,-2,"roach ant rodent fly"],["Pro shop",5,-2,"spider ant silverfish"],["Cart barn",0,-5,"rodent spider wasp"],["Patio",0,8,"wasp ant fly"]]});
NAMES.golfcourse=["Golf course"];WALLC.golfcourse=[0xf0ece0,0xe6e0cc,0xdfe6dc];ROOFC.golfcourse=[0x2f5a3a,0x5a3a2a,0x3a3a42];
function golfSites(G){if(G.sites)return G.sites;var S=[];
 G.holes.forEach(function(H){var g=gW(G,H.green[0],H.green[1]),t=gW(G,H.tee[0],H.tee[1]),m=H.fw[Math.floor(H.fw.length/2)],f=gW(G,m[0],m[1]);
  S.push(["Hole "+H.n+" green",g[0],g[1],"dollarspot brownpatch fairyring poa moss grubs"]);
  S.push(["Hole "+H.n+" fairway",f[0],f[1],"grubs chinch armyworm billbug crabgrass dandelion clover"]);
  if(H.n%3===1)S.push(["Hole "+H.n+" tee box",t[0],t[1],"crabgrass webworm grubs"]);
  if(H.bk.length){var B=H.bk[0],b=gW(G,B[0],B[1]+(B[1]>H.green[1]?B[3]+1:-B[3]-1));S.push(["Hole "+H.n+" bunker edge",b[0],b[1],"bedgrass bermuda nutsedge"])}});
 G.ponds.forEach(function(P,i){var p=gW(G,P[0],P[1]-P[3]-2);S.push(["Pond bank "+(i+1),p[0],p[1],"mosquito tick fireant"])});
 G.sites=S;return S}
var LS13=lotSites;lotSites=function(L){var r=LS13(L);if(!G14ON||L.prop!=="golfcourse")return r;var G=golfAt(L.x,L.z,40);return G?r.concat(golfSites(G).map(function(s){return [s[0],s[1],s[2],s[3],0]})):r};

/* the clubhouse lot sits in the course's first 62 m, facing the parking lot and town */
var PC13=planChunk;planChunk=function(cx,cz,C,place){var R=PC13(cx,cz,C,place);if(!G14ON)return R;var x0=cx*CS,z0=cz*CS,x1=x0+CS,z1=z0+CS;
 var G=golfAt(x0+CS/2,z0+CS/2,CS);if(!G)return R;
 if(G.x0<x1&&G.x1>x0&&G.z0<z1&&G.z1>z0){R.push([G.x0,G.z0,G.x1,G.z1]);var c=G.club;
  if(c.x>=x0&&c.x<x1&&c.z>=z0&&c.z<z1){var f=G.rot===0?1:(G.us>0?-1:1);place("golfcourse",c.x,c.z,f,null,{name:G.name,t:"rural"})}}
 return R};

/* the drive from the clubhouse out to the nearest road, straight back toward town */
function golfDrive(G){if(G.R!==undefined)return G.R;G.R=null;var p0=gW(G,0,G.D/2),p1=gW(G,-1,G.D/2),dx=p1[0]-p0[0],dz=p1[1]-p0[1];
 for(var d=6;d<420;d+=4){var x=p0[0]+dx*d,z=p0[1]+dz*d;if(RD13g(x,z)<5){G.R={x0:p0[0],z0:p0[1],x1:x,z1:z,dx:dx,dz:dz,L:d};break}}return G.R}
var RD13g=roadDist;roadDist=function(x,z){var d=RD13g(x,z);if(!G14ON)return d;var G=golfAt(x,z,440);if(!G)return d;var R=golfDrive(G);if(!R)return d;
 var t=(x-R.x0)*R.dx+(z-R.z0)*R.dz;if(t<-2||t>R.L+2)return d;var o=Math.abs((x-R.x0)*R.dz-(z-R.z0)*R.dx);return Math.min(d,o-3.5)};

