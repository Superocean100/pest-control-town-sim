/* Drawing helpers and where lots go (split from country.js, loads after it) */
/* ---------- small drawing helpers (Batch with custom triangles) ---------- */
function bTri(B,a,b,c,col){var k=new T.Color(col),n=B.p.length/3;[a,b,c].forEach(function(q){B.p.push(q[0],q[1],q[2]);B.n.push(0,1,0);B.c.push(k.r,k.g,k.b)});B.i.push(n,n+1,n+2)}
function bQuad(B,a,b,c,d,col){bTri(B,a,c,b,col);bTri(B,a,d,c,col)}
/* a strip along a polyline: offsets o1..o2 sideways from the center line */
function bStrip(B,P,o1,o2,y,col){for(var i=0;i<P.length-1;i++){var a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;
 bQuad(B,[a[0]+nx*o1,y,a[1]+nz*o1],[b[0]+nx*o1,y,b[1]+nz*o1],[b[0]+nx*o2,y,b[1]+nz*o2],[a[0]+nx*o2,y,a[1]+nz*o2],col)}}
function bDash(B,P,o,w,y,col,on,off){var acc=0;for(var i=0;i<P.length-1;i++){var a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);acc+=l;
 if(acc%(on+off)<on)bStrip(B,[a,b],o-w/2,o+w/2,y,col)}}
function ctree(x,z,s,pine,solid){var y=gH(x,z);s=s||1;
 if(pine){WB.add(.4*s,1.6*s,.4*s,0x5a3a22,x,y+.8*s,z);WB.add(2.4*s,1.5*s,2.4*s,0x24553a,x,y+2.1*s,z);WB.add(1.7*s,1.4*s,1.7*s,0x2a6040,x,y+3.4*s,z);WB.add(.9*s,1.2*s,.9*s,0x2f6a45,x,y+4.5*s,z)}
 else{var tc=rpick([0x2f8a3a,0x3a9a45,0x2a7a35,0x4a8a3a,0x5a9a3a]);WB.add(.5*s,2*s,.5*s,0x7a5230,x,y+1*s,z);WB.add(2.6*s,2*s,2.6*s,tc,x,y+3*s,z);WB.add(1.6*s,1.6*s,1.6*s,tc,x,y+4.6*s,z)}
 if(typeof season==="function"&&CO&&season()===3)WB.add((pine?1.2:1.7)*s,.25*s,(pine?1.2:1.7)*s,0xf4f7f9,x,y+(pine?5.15:5.5)*s,z);
 if(solid)col(x,z,.7*s,.7*s)}

/* ---------- lot planning ---------- */
var CWT={suburb:{house:5,mansion:1,townhome:1.2,apartment:.4,church:.3,gasstation:.4,daycare:.3},
 rural:{farmhouse:4,ranch:1.6,house:1.4,shack:1.2,church:.4,gasstation:.35,fairground:.12},
 forest:{shack:2.5,house:.6,campground:.7},lake:{marina:2,campground:2,house:1}};
var CPROB={suburb:.9,rural:.55,forest:.28,lake:.6};
function nearLake(x,z){for(var a=0;a<8;a++){var px=x+Math.cos(a*.785)*38,pz=z+Math.sin(a*.785)*38;if(bio(px,pz).l>.5)return [px,pz]}return null}
/* lay out this chunk's lots. place(key,x,z,f,drive,blk) is called for each one; returns the lot rectangles */
function planChunk(cx,cz,C,place){var TKS=typeof tracksNear==="function"&&countryOn()?tracksNear(cx,cz):[];C.trk=null;
 var x0=cx*CS,z0=cz*CS,x1=x0+CS,z1=z0+CS,rects=[],golf=!TKS.length&&h2(cx,cz,wsd()+21)<(typeof golfP==="function"?golfP(cx,cz):.045),SHOPK=golf||typeof chunkShop!=="function"?null:chunkShop(cx,cz),j=0,blk={name:regionName(cx,cz),t:"suburb"};
 /* a racetrack's square: nothing else is built on it; the grandstand lot belongs to the chunk at its centre */
 TKS.forEach(function(T0){rects.push([T0.x0,T0.z0,T0.x1,T0.z1]);C.trk=T0;if(T0.cx===cx&&T0.cz===cz){var P=PROP[T0.prop];place(T0.prop,T0.X,T0.z0+4+P.fl[1]/2,1,null,{name:regionName(cx,cz),t:"rural"});j++}});
 /* a lot belongs to the chunk its stretch of road is in, and may reach into the next chunk sideways */
 function free(a,b,c,d){if(!endlessOn()&&(a<-RING+10||c>RING-10||b<-RING+10||d>RING-10))return false;if(Math.max(Math.abs(a),Math.abs(c))<TH+2&&Math.max(Math.abs(b),Math.abs(d))<TH+2)return false;
  for(var i=0;i<rects.length;i++){var r=rects[i];if(a<r[2]+3&&c>r[0]-3&&b<r[3]+3&&d>r[1]-3)return false}
  if(typeof trackHit==="function"&&trackHit(a-3,b-3,c+3,d+3))return false;
  var pts=[[a,b],[c,b],[a,d],[c,d],[(a+c)/2,(b+d)/2]];for(var i=0;i<pts.length;i++)if(!flatAt(pts[i][0],pts[i][1]))return false;return true}
 function roadClear(a,b,c,d,skip){/* no road crosses the lot except the one it fronts */var n=6;for(var i=0;i<=n;i++)for(var q=0;q<=n;q++){var px=a+(c-a)*i/n,pz=b+(d-b)*q/n;if(roadDist(px,pz)<6.5&&!skip(px,pz))return false}return true}
 /* lots beside north-south roads stay away from east-west roads, so they never overlap the lots there */
 function zClear(a,b,c,d){var p=[[a,b],[c,b],[a,d],[c,d]];for(var i=0;i<4;i++){var ks=kNear(p[i][1]);for(var q=0;q<ks.length;q++)if(zLineOn(ks[q],p[i][0])&&Math.abs(p[i][1]-roadZk(ks[q],p[i][0]))<53)return false}return true}
 /* and lots on two parallel roads keep out of each other's way */
 function parClear(a,b,c,d,ew,k){var p=[[a,b],[c,b],[a,d],[c,d]];for(var i=0;i<4;i++){var ks=kNear(ew?p[i][1]:p[i][0]);for(var q=0;q<ks.length;q++){var kk=ks[q];if(kk===k)continue;var lim=GEN>=9&&(Math.abs(kk)%.5||Math.abs(k)%.5)?40:50;/* version 9 town streets are 80 m apart: each side keeps to its own half */
   if(ew?(zLineOn(kk,p[i][0])&&Math.abs(p[i][1]-roadZk(kk,p[i][0]))<lim):(xLineOn(kk,p[i][1])&&Math.abs(p[i][0]-roadXk(kk,p[i][1]))<lim))return false}}return true}
 function pick(t,first){var W0=GEN>=6&&typeof CWT6!=="undefined"?CWT6:CWT,w=W0[t]||W0.rural,k=first||wpick(w);if(GEN>=3&&HOMEK[k])k=houseVar(k);return k}
 /* on a rebuild the same random numbers make the same variant again: use the one saved the first time */
 function keyFor(key){if(!C.reg){C.keys[j]=key;return key}var k2=C.keys[j];if(k2!==key&&key.indexOf("~")>0)delete PROP[key];return k2}
 function drop(key){if(key&&key.indexOf("~")>0)delete PROP[key]}
 /* every road has fixed 40 m slots (46 m on north-south roads); a slot belongs to the chunk its stretch of road is in,
    so neighbouring chunks never put two lots in the same place */
 kNear(z0+CS/2).forEach(function(k){for(var sx=Math.floor((x0-40)/40);sx*40<x1;sx++){var x=sx*40+2;if(!zLineOn(k,x))continue;var zr=roadZk(k,x+18);if(zr<z0||zr>=z1||x+18<x0||x+18>=x1)continue;
   var b=bio(x+18,zr),t=b.t==="mtn"?null:b.t;
   /* version 9 towns: a 40 m slot can hold two narrow town lots */
   var SS=GEN>=9&&(t==="town"||t==="city")?[[-1,0],[-1,20],[1,0],[1,20]]:[[-1,0],[1,0]];
   var pe={};/* the second town lot starts where the first one ends */
   for(var si=0;si<SS.length;si++){var s=SS[si][0],xs=SS[si][1]?(pe[s]||x):x;if(!t||RN()>((golf||SHOPK)&&!j?1:CPROB[t]||.3))continue;var lk=nearLake(xs+18,zr+s*25),tt=lk&&t!=="suburb"?"lake":t;
    var key=pick(tt,!rects.length?(golf?"golfclub":SHOPK):SS[si][1]&&tt==="town"?"house":null),f=s>0?-1:1,W=lotW(key,f),P=PROP[key],D=P.fl[1]+P.yd+1,zx=-1e9,zn=1e9;for(var q=0;q<=4;q++){var zz=roadZk(k,xs+W*q/4);zx=Math.max(zx,zz);zn=Math.min(zn,zz)}
    var edge=s>0?zx+7:zn-7,zc=edge-f*(P.yd+P.fl[1]/2),a=xs,c=xs+W,bb=s>0?edge:edge-D,d=s>0?edge+D:edge,lx=a+lotLeft(key,f);
    if(j<24&&(SS[si][1]?xs+W<=x+40:W<=37)&&free(a,bb,c,d)&&parClear(a,bb,c,d,1,k)&&roadClear(a,bb,c,d,function(px,pz){return Math.abs(pz-roadZk(k,px))<9})){rects.push([a,bb,c,d]);pe[s]=c+3.1;blk.t=tt==="suburb"?"suburb":"rural";place(keyFor(key),lx,zc,f,null,blk);j++}
    else drop(key)}}});
 kNear(x0+CS/2).forEach(function(k){for(var sz=Math.floor((z0-46)/46);sz*46<z1;sz++){var z=sz*46+2;if(!xLineOn(k,z))continue;var xr=roadXk(k,z+20);if(xr<x0||xr>=x1||z+20<z0||z+20>=z1)continue;
   var b=bio(xr,z+20),t=b.t==="mtn"?null:b.t;
   for(var s=-1;s<=1;s+=2){if(!t||RN()>(CPROB[t]||.3)*.8)continue;var lk=nearLake(xr+s*30,z+20),tt=lk&&t!=="suburb"?"lake":t;
    var key=pick(tt,!rects.length?(golf?"golfclub":SHOPK):null),f=RN()<.5?1:-1,W=lotW(key,f),P=PROP[key],D=P.fl[1]+P.yd+1,xx=-1e9,xn=1e9;for(var q=0;q<=4;q++){var xq=roadXk(k,z+D*q/4);xx=Math.max(xx,xq);xn=Math.min(xn,xq)}
    var a=s>0?xx+9:xn-9-W,c=a+W,bb=z,d=z+D,edge=f>0?d:bb,zc=edge-f*(P.yd+P.fl[1]/2),lx=a+lotLeft(key,f);
    if(j<24&&D<=43&&free(a,bb,c,d)&&zClear(a,bb,c,d)&&parClear(a,bb,c,d,0,k)&&roadClear(a,bb,c,d,function(px,pz){return Math.abs(px-roadXk(k,pz))<9})){rects.push([a,bb,c,d]);blk.t=tt==="suburb"?"suburb":"rural";
     var dz=f>0?d-P.yd/2:bb+P.yd/2;place(keyFor(key),lx,zc,f,{x0:s>0?roadXk(k,dz)+5:c,x1:s>0?a:roadXk(k,dz)-5,z:dz},blk);j++}
    else drop(key)}}});
 C.golf=golf&&rects.length>0;return rects}

