/* Drawing bridges, signs, towers, airports and docks (split from gen9.js, loads after it) */
/* ---------- drawing: bridges, signs, towers, airports, docks, substations ---------- */
function g9Box(B,w,h,d,c,x,y,z,solid){B.add(w,h,d,c,x,y,z);if(solid)col(x,z,w,d)}
function apPieces(A){if(A.P)return A.P;var P=[],x0=A.x0,z0=A.z0,x1=A.x1,z1=A.z1,rz=z0+70,tz=z0+118,mx=(x0+x1)/2;
 function strip(xa,xb,z,w,c,y){for(var x=xa;x<xb;x+=32){var l=Math.min(32,xb-x);P.push([l,.06,w,c,x+l/2,y,z])}}
 strip(x0+44,x1-44,rz,30,0x3a3a3e,.07);strip(x0+60,x1-60,tz,14,0x4a4a4e,.07);
 for(var x=x0+60;x<x1-60;x+=30)P.push([14,.03,.8,0xf4f4f4,x,.11,rz]);
 [x0+50,x1-50].forEach(function(x){for(var q=-12;q<=12;q+=3)P.push([8,.03,1.2,0xf4f4f4,x,.11,rz+q])});
 [x0+66,x1-66].forEach(function(x){P.push([14,.06,48,0x4a4a4e,x,.07,(rz+tz)/2])});
 for(var x=mx-80;x<mx+80;x+=32)P.push([32,.06,44,0x9a9890,x+16,.075,z1-72]);
 for(var x=x0+44;x<=x1-44;x+=24){P.push([.4,.4,.4,0xf0e080,x,.3,rz-16,0,1]);P.push([.4,.4,.4,0xf0e080,x,.3,rz+16,0,1])}
 [[x0+160,0],[x0+192,1]].forEach(function(h){});
 P.push([4,18,4,0xd8d8d8,mx+120,9,z1-78,1]);P.push([8,3.4,8,0x5a6a7a,mx+120,19.7,z1-78,0,1]);P.push([9,.6,9,0x444444,mx+120,21.7,z1-78]);
 [[mx-30,z1-72],[mx+30,z1-70]].forEach(function(p,i){var c=i?0xe8e8f0:0xf4f4f4;P.push([2.4,2.4,16,c,p[0],2.2,p[1],1]);P.push([18,.3,3.2,c,p[0],2.2,p[1]+1]);P.push([.3,3,2.4,0xc03030,p[0],4.4,p[1]-7]);P.push([6,.3,1.6,c,p[0],3.2,p[1]-7]);
  [[-1.6,4],[1.6,4],[0,-5]].forEach(function(w){P.push([.4,1.2,.4,0x222222,p[0]+w[0],.6,p[1]+w[1]])})});
 P.push([.2,6,.2,0x888888,x1-60,3,rz-24]);P.push([.6,.6,2.4,0xf08030,x1-60,5.8,rz-24+1.4]);
 for(var x=x0;x<=x1;x+=8)[z0,z1].forEach(function(z){P.push([.15,2,.15,0x888888,x,1,z,0,0,1])});for(var z=z0;z<=z1;z+=8)[x0,x1].forEach(function(x){P.push([.15,2,.15,0x888888,x,1,z,0,0,1])});
 A.P=P;return P}
function rawRoadNear(x,z,m){var a=KN8(x),b=KN8(z);for(var i=0;i<a.length;i++)if(Math.abs(x-RX8(a[i],z))<m)return true;for(var i=0;i<b.length;i++)if(Math.abs(z-RZ8(b[i],x))<m)return true;return false}
function towerAt(B,x,z,ew){var h=gH(x,z),c=0x9a9ea4;[[-2,-2],[2,-2],[-2,2],[2,2]].forEach(function(o){B.add(.35,9,.35,c,x+o[0]*.7,h+4.5,z+o[1]*.7)});B.add(1.2,14,1.2,c,x,h+13,z);
 if(ew){B.add(.4,.5,11,c,x,h+17,z);B.add(.4,.5,8,c,x,h+20.5,z)}else{B.add(11,.5,.4,c,x,h+17,z);B.add(8,.5,.4,c,x,h+20.5,z)}B.add(.6,1.5,.6,c,x,h+21.5,z)}
function spanWires(B,a,b,ew){var ha=gH(a[0],a[1]),hb=gH(b[0],b[1]),N=8,offs=ew?[[0,-5,17],[0,5,17],[0,0,20.5]]:[[-5,0,17],[5,0,17],[0,0,20.5]];
 offs.forEach(function(o){for(var i=0;i<N;i++){var t=(i+.5)/N,x=a[0]+(b[0]-a[0])*t+o[0],z=a[1]+(b[1]-a[1])*t+o[1],y=ha+(hb-ha)*t+o[2]-.6-3*4*t*(1-t);
  if(ew)B.add(Math.abs(b[0]-a[0])/N+.2,.08,.08,0x333333,x,y,z);else B.add(.08,.08,Math.abs(b[1]-a[1])/N+.2,0x333333,x,y,z)}})}
function towerSpot(x,z){if(!rowOK(x,z)||rvE(x,z)<5||apAt(x,z,10)||(typeof trackAtXZ==="function"&&trackAtXZ(x,z)))return null;var t=[0,14,-14,28];
 for(var i=0;i<t.length;i++)if(roadDist(x+t[i],z)>=9)return t[i];return null}
var DC8=decorChunk;decorChunk=function(C,R){DC8(C,R);if(!G9ON)return;var x0=C.cx*CS,z0=C.cz*CS,x1=x0+CS,z1=z0+CS,B=WB;function inC(x,z){return x>=x0&&x<x1&&z>=z0&&z<z1}
 /* bridges: railings where a road crosses water */
 kNear(z0+CS/2).forEach(function(k){if(!zLineOn(k,x0+CS/2))return;for(var x=x0+1;x<x1;x+=2){var z=roadZk(k,x);if(z<z0-10||z>z1+10||!zLineOn(k,x))continue;if(rvE(x,z)<1){B.add(2.1,.9,.2,0xbcbcb4,x,.45,z-5.4);B.add(2.1,.9,.2,0xbcbcb4,x,.45,z+5.4);B.add(2.1,.5,10.4,0x8a8a84,x,-.2,z)}}});
 kNear(x0+CS/2).forEach(function(k){if(!xLineOn(k,z0+CS/2))return;for(var z=z0+1;z<z1;z+=2){var x=roadXk(k,z);if(x<x0-10||x>x1+10||!xLineOn(k,z))continue;if(rvE(x,z)<1){B.add(.2,.9,2.1,0xbcbcb4,x-5.4,.45,z);B.add(.2,.9,2.1,0xbcbcb4,x+5.4,.45,z);B.add(10.4,.5,2.1,0x8a8a84,x,-.2,z)}}});
 /* welcome signs where roads enter a town */
 kNear(z0+CS/2).forEach(function(k){if(qk(k))return;var pin=null;for(var x=x0-4;x<=x1;x+=4){if(!zLineOn(k,x)){pin=null;continue}var z=roadZk(k,x),tw=townAt(x,z),ins=!!tw&&TWd<.97;
   if(pin!==null&&ins!==pin&&inC(x,z)){var sx=ins?x:x-4,sz=roadZk(k,sx)+(ins?9:-9);B.add(.3,2.2,4.2,0x2f6a3a,sx,2.4,sz);GB.add(.32,.5,3.4,0xf0f0d0,sx,2.9,sz);B.add(.2,1.4,.2,0x555555,sx,.7,sz-1.6);B.add(.2,1.4,.2,0x555555,sx,.7,sz+1.6)}pin=ins}});
 kNear(x0+CS/2).forEach(function(k){if(qk(k))return;var pin=null;for(var z=z0-4;z<=z1;z+=4){if(!xLineOn(k,z)){pin=null;continue}var x=roadXk(k,z),tw=townAt(x,z),ins=!!tw&&TWd<.97;
   if(pin!==null&&ins!==pin&&inC(x,z)){var sz=ins?z:z-4,sx=roadXk(k,sz)+(ins?9:-9);B.add(4.2,2.2,.3,0x2f6a3a,sx,2.4,sz);GB.add(3.4,.5,.32,0xf0f0d0,sx,2.9,sz);B.add(.2,1.4,.2,0x555555,sx-1.6,.7,sz);B.add(.2,1.4,.2,0x555555,sx+1.6,.7,sz)}pin=ins}});
 /* downtown fills in: extra towers in the empty middles of city blocks (part of the skyline, not clients) */
 var cb=bio(x0+CS/2,z0+CS/2);if(cb.t==="city"){var tw=cb.town,core=tw?Math.max(0,1-cb.td):.5;for(var q=0;q<7;q++){var w=rr(12,20),d=rr(12,20),x=x0+w/2+2+RN()*(CS-w-4),z=z0+d/2+2+RN()*(CS-d-4),ok=true;
   [[x-w/2,z-d/2],[x+w/2,z-d/2],[x-w/2,z+d/2],[x+w/2,z+d/2],[x,z]].forEach(function(c){if(roadDist(c[0],c[1])<8||inRects(c[0],c[1],R,3)||rvE(c[0],c[1])<4)ok=false});if(!ok)continue;R.push([x-w/2,z-d/2,x+w/2,z+d/2]);
   var n=Math.max(3,Math.round(3+RN()*(3+2.6*WMS)*(.4+core))),H=n*3.2,cc=rpick([0xc9b99a,0xa9b7c2,0xd4a373,0x9aa38a,0xb0b0b8,0x8a9aa8]);if(boxHitsBuilding(x,z,w/2,d/2))continue;/* it would stand inside a building of the next area */g9Box(B,w,H,d,cc,x,H/2,z,true);
   for(var i=1;i<n;i++){var y=i*3.2+.4;GB.add(w*.84,1.2,.1,0xbfe3f5,x,y,z+d/2+.06);GB.add(w*.84,1.2,.1,0xbfe3f5,x,y,z-d/2-.06);GB.add(.1,1.2,d*.84,0xbfe3f5,x+w/2+.06,y,z);GB.add(.1,1.2,d*.84,0xbfe3f5,x-w/2-.06,y,z)}
   B.add(w*.5,1.4,d*.5,0x6a6a72,x,H+.7,z);if(n>16)B.add(.3,5,.3,0xcccccc,x,H+3.9,z)}}
 if(cb.t==="city")kNear(z0+CS/2).forEach(function(k){if(!zLineOn(k,x0+CS/2))return;for(var x=x0+6;x<x1;x+=12)[-8.5,8.5].forEach(function(o){var z=roadZk(k,x)+o;if(z<z0||z>=z1||inRects(x,z,R,.8)||roadDist(x,z)<7.5)return;
   B.add(1.6,.12,1.6,0x6a5a44,x,.08,z);if(RN()<.75)ctree(x,z,.55,false,true);else{B.add(1.4,.5,1.4,0x8a8478,x,.25,z);B.add(1,.6,1,0x4f8a3e,x,.7,z)}})});
 /* back alleys halfway between town streets: a narrow lane behind the houses and shops */
 if(cb.t==="city"||cb.t==="town")kNear(z0+CS/2).forEach(function(k){if(!zLineOn(k,x0+CS/2)||!zLineOn(k+.25,x0+CS/2))return;for(var x=x0+2;x<x1;x+=4){var z=(roadZk(k,x)+roadZk(k+.25,x))/2;if(z<z0||z>=z1||inRects(x,z,R,.4)||roadDist(x,z)<8||rvE(x,z)<3)continue;
   var y=gH(x,z);B.add(4.05,.06,3.6,cb.t==="city"?0x5c5c60:0x7d776c,x,y+.05,z);if(((x/4)|0)%9===0&&RN()<.5){B.add(.9,1.1,.7,0x2f5a2f,x,y+.6,z+2.4);B.add(.95,.08,.75,0x1f3a1f,x,y+1.18,z+2.4)}}});
 /* power-line towers every 128 m, wires to the next tower */
 var j0=Math.round((z0+CS/2)/PWS);for(var j=j0-1;j<=j0+1;j++){if(!pwOnZ(j))continue;for(var n=Math.floor(x0/128)-1;n*128<x1;n++){var xt=n*128+32,zt=pwZ(j,xt),o=towerSpot(xt,zt);if(o===null)continue;var a=[xt+o,pwZ(j,xt+o)];if(!inC(a[0],a[1]))continue;towerAt(B,a[0],a[1],true);
   var xn=xt+128,o2=towerSpot(xn,pwZ(j,xn));if(o2!==null)spanWires(B,a,[xn+o2,pwZ(j,xn+o2)],true)}}
 var i0=Math.round((x0+CS/2)/PWS);for(var i=i0-1;i<=i0+1;i++){if(!pwOnX(i))continue;for(var n=Math.floor(z0/128)-1;n*128<z1;n++){var zt=n*128+32,xt=pwX(i,zt);if(!rowOK(xt,zt)||rvE(xt,zt)<5||apAt(xt,zt,10))continue;var dz=0;
   if(roadDist(xt,zt)<9){dz=roadDist(xt,zt+14)>=9?14:roadDist(xt,zt-14)>=9?-14:null}if(dz===null)continue;var a=[pwX(i,zt+dz),zt+dz];if(!inC(a[0],a[1]))continue;towerAt(B,a[0],a[1],false);
   var zn=zt+128,xn=pwX(i,zn),d2=roadDist(xn,zn)<9?(roadDist(xn,zn+14)>=9?14:roadDist(xn,zn-14)>=9?-14:null):0;if(d2!==null&&rowOK(xn,zn)&&rvE(xn,zn)>=5&&!apAt(xn,zn,10))spanWires(B,a,[pwX(i,zn+d2),zn+d2],false)}}
 /* airports */
 var A=apCell(Math.floor(x0/APS),Math.floor(z0/APS));if(A&&A.x0<x1&&A.x1>x0&&A.z0<z1&&A.z1>z0)apPieces(A).forEach(function(p){if(!inC(p[4],p[6]))return;if(p[10]&&rawRoadNear(p[4],p[6],8))return;if(p[10]&&Math.abs(p[4]-A.tx)<14&&p[6]===A.z1)return;
   if(p.vm)vlPut(p.vm[0],p.vm[1],p[4],0,p[6]);else (p[8]?GB:B).add(p[0],p[1],p[2],p[3],p[4],p[5],p[6]);if(p[7])col(p[4],p[6],p[0],p[2])});
 /* city plazas: a little park around a fountain */
 C.lots.forEach(function(i){var L=LOTS[i];if((L.prop||"").split("~")[0]!=="plaza")return;var hd=PROP[L.prop].fl[1]/2;
  var fc=lw(L,0,hd+11);g9Box(B,5.2,.5,5.2,0xc8c0b0,fc[0],.25,fc[1],true);B.add(4.4,.12,4.4,0x4aa0d0,fc[0],.52,fc[1]);B.add(.8,1.6,.8,0xc8c0b0,fc[0],1.1,fc[1]);B.add(1.6,.2,1.6,0xc8c0b0,fc[0],1.9,fc[1]);
  [[0,hd+3,2,16],[-8,hd+11,14,2],[8,hd+11,14,2]].forEach(function(q){var p=lw(L,q[0],q[1]+(q[3]>2?5:0));B.add(q[2],.1,q[3],0xd8d0bc,p[0],.1,p[1])});
  [[-9,hd+6],[9,hd+6],[-9,hd+17],[9,hd+17],[-14,hd+11],[14,hd+11]].forEach(function(q,qi){var p=lw(L,q[0],q[1]);ctree(p[0],p[1],.7+.1*(qi%3),false,true)});
  [[-4,hd+7.5],[4,hd+7.5],[-4,hd+14.5],[4,hd+14.5]].forEach(function(q){var p=lw(L,q[0],q[1]);B.add(1.8,.45,.6,0x7a5a3a,p[0],.45,p[1]);B.add(.12,.4,.5,0x333333,p[0]-.8,.2,p[1]);B.add(.12,.4,.5,0x333333,p[0]+.8,.2,p[1])})});
 /* docks, launches and substations get their outside pieces */
 C.lots.forEach(function(i){var L=LOTS[i],k=(L.prop||"").split("~")[0];if(L.u&&L.ui>0)return;
  if(k==="dock"||k==="boatramp"||k==="baitshop"){var lk=nearLake(L.x,L.z);if(lk){var dx=lk[0]-L.x,dz=lk[1]-L.z,l=Math.hypot(dx,dz)||1;for(var s=0;s<18;s+=2){var px=lk[0]-dx/l*8+dx/l*s,pz=lk[1]-dz/l*8+dz/l*s;B.add(2.6,.2,2.6,0x8a6a4a,px,-.05,pz)}
    [[3,4],[-3,8],[3,12]].forEach(function(q,qi){if(k==="boatramp"&&qi)return;var bx=lk[0]-dx/l*8+dx/l*q[1]+dz/l*q[0],bz=lk[1]-dz/l*8+dz/l*q[1]-dx/l*q[0];B.add(1.8,.7,4.2,[0xf0f0f0,0x2f5d9a,0xc04040][qi],bx,-.15,bz);B.add(1.2,.7,1.4,0xdddddd,bx,.4,bz)})}}
  if(k==="substation"){var P=PROP[L.prop],hd=P.fl[1]/2;[-5,0,5].forEach(function(x){var p=lw(L,x,hd+9);g9Box(B,2.2,2.6,2,0x8a9098,p[0],1.3,p[1],1);B.add(.5,1,.5,0x6a7078,p[0],3,p[1])});
   var g1=lw(L,-8,hd+9),g2=lw(L,8,hd+9);B.add(.4,7,.4,0x9a9ea4,g1[0],3.5,g1[1]);B.add(.4,7,.4,0x9a9ea4,g2[0],3.5,g2[1]);var gm=lw(L,0,hd+9);B.add(16.4,.4,.4,0x9a9ea4,gm[0],7,gm[1]);
   var pad=lw(L,0,hd+10);B.add(24,.05,20,0x9a948a,pad[0],.06,pad[1]);
   for(var a=-12;a<=12;a+=3){[[a,-hd-2],[a,hd+21]].forEach(function(q){var p=lw(L,q[0],q[1]);B.add(.12,2.2,.12,0x777777,p[0],1.1,p[1])})}
   for(var zq=-hd-2;zq<=hd+21;zq+=3){[-12,12].forEach(function(xq){if(xq<0&&Math.abs(zq-(hd+10))<3)return;var p=lw(L,xq,zq);B.add(.12,2.2,.12,0x777777,p[0],1.1,p[1])})}
   B.add(7,.07,4,0xa89c86,L.x-15.5,.07,L.z+hd+10)}});
};

/* office towers: the taller the closer to downtown and the bigger the city size */
var BP8=buildProp;buildProp=function(key,x,z,f,wc,rc){var b=BP8(key,x,z,f,wc,rc),P=PROP[key];if(!P||(P.base||key)!=="skyscraper")return b;
 var tw=townAt(x,z),core=tw?Math.max(0,1-TWd):.3,n=Math.max(4,Math.round(4+h2(Math.round(x),Math.round(z),wsd()+77)*(4+3.2*WMS)*(.5+core))),W=P.fl[0]-.6,D=P.fl[1]-.6,H=n*3.2,y0=2.95,B=new Batch(),c=b.wc||0xa9b7c2;
 B.add(W,H,D,c,x,y0+H/2,z);/* windows hide with the tower when you walk in */for(var i=0;i<n;i++){var y=y0+1.6+i*3.2;B.add(W*.86,1.2,.1,0xa8cfe4,x,y,z+D/2+.06);B.add(W*.86,1.2,.1,0xa8cfe4,x,y,z-D/2-.06);B.add(.1,1.2,D*.86,0xa8cfe4,x+W/2+.06,y,z);B.add(.1,1.2,D*.86,0xa8cfe4,x-W/2-.06,y,z)}
 B.add(W*.6,2,D*.6,0x6a6a72,x,y0+H+1,z);if(n>14)B.add(.3,6,.3,0xcccccc,x,y0+H+5,z);B.mesh(b.Ro);b.r+=2;
 /* an elevator in the lobby goes to every floor */b.nf=n+1;b.tower=1;b.tw=W;b.td=D;var ex=x+(-W/2+1.6)*f,ez=z+(-D/2+1.6)*f;b.elev={x:ex,z:ez};
 var E=new Batch();E.add(2,2.5,.2,0x8a8f99,ex,1.25,ez-1*f);E.add(.9,2.1,.06,0xc9ccd0,ex,1.05,ez-.88*f);E.add(.3,.3,.06,0xffd24a,ex+.8,1.3,ez-.88*f);E.mesh(b.S);return b};

/* landfills are clients too */
var BD8=buildDumps;buildDumps=function(){BD8();if(GEN<9)return;DUMPS.forEach(function(d){placeLot("landfill",d.m[0]+8,d.m[1]-9,1,{name:d.n,t:"rural"})})};

/* boats on the rivers */
var BOATS=null,BOATT=0;
function boatTick(dt){if(!G9ON||mode==="title"||!pl){if(BOATS)BOATS.forEach(function(m){m.visible=false});return}
 if(!BOATS){BOATS=[];for(var q=0;q<5;q++){var g=new T.Group();vlPut("boat",[0xf4f4f4,0xc04040,0x2f5d9a,0xe0c040,0x3a8a5a][q],0,0,0,0,g);ROOT.add(g);BOATS.push(g)}}
 BOATT+=dt;var px=pl.position.x,pz=pl.position.z,i0=Math.round(px/RVS),ri=null;for(var i=i0-1;i<=i0+1;i++)if(rvOnX(i)&&Math.abs(px-rvX(i,pz))<500){ri=i;break}
 BOATS.forEach(function(m,q){if(ri===null){m.visible=false;return}var dir=q%2?-1:1,s=((q*150+BOATT*6*dir)%750+750)%750,base=Math.floor((pz-375)/750)*750,z=base+s,x=rvX(ri,z)+dir*3.5;
  if(rvE(x,z)>-3||roadDist(x,z)<12||Math.abs(z-pz)>380){m.visible=false;return}var x2=rvX(ri,z+dir)+dir*3.5;m.visible=true;m.position.set(x,-.25+Math.sin(BOATT*2+q)*.06,z);m.rotation.y=Math.atan2(x2-x,dir)})}
var CHT8=chunkTick;chunkTick=function(dt){CHT8(dt);boatTick(dt)};
