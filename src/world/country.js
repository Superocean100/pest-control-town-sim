/* The countryside around town (world type 4) and endless worlds (world type 5).
   Everything comes from the world seed, so the same seed always makes the same land:
   biomes (suburbs, farmland, forest, lakes, mountains), real hills, curvy country roads
   with canyons through the mountains, farms, cabins, golf courses, campgrounds, marinas
   and fairgrounds. The land is cut into 64 m chunks that are built as you get close
   and thrown away when you leave, so a huge world costs no more than a small one.
   Lots out here get fixed numbers (LOTN + chunk spiral number * 24 + n), so saves and
   multiplayer always agree on which property is which. */
var CS=64,TH=256,RING=512,CHK={},LOTN=0,LOTI=[],MIDX=0,MIDZ=0,CTT=0,CREG="",WATM=null;
function countryOn(){return GEN>=4}
function endlessOn(){return GEN>=5}

/* ---------- noise ---------- */
function h2(x,z,s){var h=Math.imul(x|0,374761393)^Math.imul(z|0,668265263)^Math.imul((s|0)+1013,2246822519);h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;return (h>>>0)/4294967296}
function vn(x,z,s){var xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi,u=xf*xf*(3-2*xf),v=zf*zf*(3-2*zf),
 a=h2(xi,zi,s),b=h2(xi+1,zi,s),c=h2(xi,zi+1,s),d=h2(xi+1,zi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,z,s){return vn(x,z,s)*.55+vn(x*2.13+17.1,z*2.13-9.3,s+7)*.3+vn(x*4.37-3.7,z*4.37+5.1,s+13)*.15}
function sstep(a,b,x){var t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function wsd(){return TOWN_SEED|0}

/* ---------- roads: a ring road around town, the town's middle streets run out as highways,
   and in endless worlds more country roads every 320 m. All of them curve. ---------- */
function lineBase(k,c0){if(k===0)return c0;var a=Math.abs(k),sg=k<0?-1:1;if(a===.5)return sg*(TH+62);/* half numbers are country lanes between the main roads */
 if(a%1)return sg*(TH+150+(a-1.5)*320+160);return sg*(TH+150+(a-1)*320)}
function curveF(t,k){var s=wsd()%997;return 24*Math.sin(t/173+k*1.7+s)+9*Math.sin(t/61+k*2.9+s*.37)}
function roadXk(k,z){var f=k===0?sstep(TH-6,TH+80,Math.abs(z)):1;return lineBase(k,MIDX)+curveF(z,k)*f}
function roadZk(k,x){var f=k===0?sstep(TH-6,TH+80,Math.abs(x)):1;return lineBase(k,MIDZ)+curveF(x,k+50)*f}
function kNear(v){var a=[0],m=Math.abs(v)-(TH+150),sg=v<0?-1:1;if(Math.abs(v)>TH-120)a.push(sg*.5);if(m>-260){var k=Math.max(1,Math.round(m/320)+1);for(var j=k-1;j<=k+1;j++){if(j>=1&&(endlessOn()||j<=1))a.push(sg*j);if(j>=1&&endlessOn())a.push(sg*(j+.5))}}return a}
/* is a road line present at this point? (the town's own streets cover the inside of town) */
function xLineOn(k,z){return (k!==0||Math.abs(z)>=TH-6)&&!(typeof trackCut==="function"&&trackCut(roadXk(k,z),z))}
function zLineOn(k,x){return (k!==0||Math.abs(x)>=TH-6)&&!(typeof trackCut==="function"&&trackCut(x,roadZk(k,x)))}
function roadDist(x,z){var d=1e9,a=kNear(x),b=kNear(z),i;for(i=0;i<a.length;i++)if(xLineOn(a[i],z))d=Math.min(d,Math.abs(x-roadXk(a[i],z)));
 for(i=0;i<b.length;i++)if(zLineOn(b[i],x))d=Math.min(d,Math.abs(z-roadZk(b[i],x)));return d}

/* ---------- biomes and height ---------- */
function townFade(x,z){return sstep(TH,TH+90,Math.max(Math.abs(x),Math.abs(z)))}
function bio(x,z){var s=wsd(),tf=townFade(x,z),mr=fbm(x/650,z/650,s+1),lr=fbm(x/230,z/230,s+2),fr=fbm(x/280,z/280,s+3),sr=fbm(x/420,z/420,s+4);
 var m=sstep(.56,.74,mr)*tf,l=sstep(.66,.72,lr)*tf*(1-m);
 return{m:m,l:l,mr:mr,lr:lr,f:fr,sub:Math.max(Math.abs(x),Math.abs(z))<TH+110||sr>.66,
  t:l>.5?"lake":m>.3?"mtn":fr>.6?"forest":(Math.max(Math.abs(x),Math.abs(z))<TH+110||sr>.66)?"suburb":"rural"}}
/* ground height at any point: flat in town, by roads and on every lot; hills and canyons in the mountains, a dip for lakes */
function gH(x,z){if(!countryOn()||Math.max(Math.abs(x),Math.abs(z))<TH)return 0;var s=wsd(),b=bio(x,z);if(b.m<=0&&b.l<=0)return 0;
 var fl=sstep(8,28,roadDist(x,z)),r=1-Math.abs(2*fbm(x/170,z/170,s+5)-1),h=b.m*(6+40*r*r)-b.l*2.4;return Math.max(-2,h*fl)}
function flatAt(x,z){var b=bio(x,z);return b.mr<.54&&b.lr<.65}

/* ---------- chunk numbering ---------- */
function spiral(x,z){var r=Math.max(Math.abs(x),Math.abs(z));if(!r)return 0;var p;
 if(z===-r)p=x+r;else if(x===r)p=2*r+(z+r);else if(z===r)p=4*r+(r-x);else p=6*r+(r-z);return (2*r-1)*(2*r-1)+p}
function unspiral(n){if(!n)return[0,0];var r=Math.ceil((Math.sqrt(n+1)-1)/2),p=n-(2*r-1)*(2*r-1);
 if(p<=2*r)return[p-r,-r];if(p<=4*r)return[r,p-3*r];if(p<=6*r)return[r-(p-4*r),r];return[-r,r-(p-6*r)]}
function chunkIn(cx,cz){var x0=cx*CS,z0=cz*CS;if(x0>=-TH&&x0+CS<=TH&&z0>=-TH&&z0+CS<=TH)return false;
 if(!endlessOn()&&(x0<-RING||x0+CS>RING||z0<-RING||z0+CS>RING))return false;return Math.abs(cx)<30000&&Math.abs(cz)<30000}
function regionName(cx,cz){var rx=Math.floor(cx/3),rz=Math.floor(cz/3),b=bio(rx*3*CS+96,rz*3*CS+96),n=DN1[Math.floor(h2(rx,rz,wsd()+9)*DN1.length)];
 return n+" "+({mtn:["Ridge","Pass","Peaks","Canyon"],forest:["Woods","Hollow","Timber"],lake:["Lake","Shores","Cove"],suburb:["Estates","Meadows","Acres"],city:["Downtown","Heights","Center"],rural:["Valley","Farms","Prairie","Crossing"]}[b.t])[Math.floor(h2(rx,rz,wsd()+11)*3)]}
var BIOE={mtn:"⛰️",forest:"🌲",lake:"🏞️",suburb:"🏘️",rural:"🌾"};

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

/* ---------- building a chunk ---------- */
var CNOOP=function(){};
function chunkBuild(cx,cz,mesh){var key=cx+","+cz,C=CHK[key]||(CHK[key]={cx:cx,cz:cz,lots:[],bis:[],keys:[],reg:false,dec:false,g:null}),first=!C.reg;
 if(mesh&&C.g)return C;if(!mesh&&C.reg)return C;
 var sRN=RN,sWB=WB,sGB=GB,sROOT=ROOT,sCol=col,cl0=CL.length,dl0=DOORS.length,t0=performance.now();
 var G=new T.Group();ROOT=G;WB=new Batch();GB=new Batch();RN=mulberry((wsd()^Math.imul(cx,73856093)^Math.imul(cz,19349663))>>>0);
 if(!first)col=CNOOP;var sp=spiral(cx,cz),n=0,pi=0,newLots=[];
 var rects=planChunk(cx,cz,C,function(k,x,z,f,drv,blk){var len=LOTS.length,b0=BL.length,sS=SUP,sM=SUPM,s1=SUPS.length,s2=SUPLS.length;placeLot(k,x,z,f,blk);SUP=sS;SUPM=sM;if(!first){SUPS.length=s1;SUPLS.length=s2}
  else if(typeof FOUNDK8!=="undefined"&&FOUNDK8.indexOf(k)>0/* all four truck brands included */){var Ls={x:x,z:z,f:f,prop:k,found:key};STORES.push({k:k,n:PROP[k].n,e:PROP[k].e,L:Ls,m:lw(Ls,0,1),found:1})}
  if(mesh&&CO&&mode!=="title"&&typeof FOUNDK8!=="undefined"&&FOUNDK8.indexOf(k)>0){CO._fnd=CO._fnd||{};if(!CO._fnd[key]){CO._fnd[key]=1;toast("🗺️ New place found: "+PROP[k].n+"!")}}var made=LOTS.splice(len);LOTS.length=len;var b=BL.pop();
  if(drv)WB.add(Math.abs(drv.x1-drv.x0),.07,3,0xa89c86,(drv.x0+drv.x1)/2,.07,drv.z);
  if(first){BL.push(b);var bi=BL.length-1;made.forEach(function(L){var idx=LOTN+sp*24+n;n++;L.bi=bi;L.ck=key;LOTS[idx]=L;LOTI.push(idx);C.lots.push(idx);newLots.push(idx)});C.bis.push(bi)}
  else{BL[C.bis[pi++]]=b}});
 col=sCol;if(!first)CL.length=cl0;C.reg=true;C.rects=rects;
 if(mesh){if(C.dec)col=CNOOP;RN=mulberry((wsd()*31^Math.imul(cx,19349663)^Math.imul(cz,83492791))>>>0);decorChunk(C,rects);col=sCol;C.dec=true;
  terrainChunk(C);if(C.trk&&typeof trackMesh==="function"){trackMesh(C.trk,G,C.cx,C.cz,!C.tfc);C.tfc=true}WB.mesh(G);GB.mesh(G,GMAT);
  C.lots.forEach(function(i){var L=LOTS[i];if(L.lawn){var m=new T.Mesh(BG,new T.MeshLambertMaterial({color:0x4fa83a,flatShading:true}));m.material.own=1;m.scale.set(L.lawn.w,.06,L.lawn.d);m.position.set(L.lawn.x,.1,L.lawn.z);G.add(m);LAWNS[i]=m;updateLawn(i)}
   var P=PROP[L.prop],hd=P.fl[1]/2,p=lw(L,L.u?(L.ui-1.5)*3.2:-P.fl[0]/2-2,hd+P.yd-1),S=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x9a9a9a}));S.material.own=1;S.scale.set(1.2,.7,.1);S.position.set(p[0],2,p[1]);G.add(S);SIGNS[i]=S;
   var post=new T.Mesh(BG,mat(0x555555));post.scale.set(.15,2,.15);post.position.set(p[0],1,p[1]);G.add(post)});
  C.doors=DOORS.slice(dl0);C.g=G;sROOT.add(G)}
 else{G.traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose();if(o.material&&o.material.own)o.material.dispose()});DOORS.length=dl0}
 RN=sRN;WB=sWB;GB=sGB;ROOT=sROOT;C.ms=performance.now()-t0;return C}
function chunkDrop(C){if(!C.g)return;ROOT.remove(C.g);C.g.traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose();if(o.material&&o.material.own)o.material.dispose()});
 C.lots.forEach(function(i){delete LAWNS[i];delete SIGNS[i]});if(C.doors){var s={};C.doors.forEach(function(d){s[DOORS.indexOf(d)]=1});DOORS=DOORS.filter(function(d,i){return !s[i]})}C.g=null}

/* ground, roads, water */
function tcol(x,z,h,b){var v=vn(x/9,z/9,wsd()+31)*.5+vn(x/3,z/3,wsd()+37)*.5,c;
 if(h<-.25)c=h<-1.2?0x6f7a5a:0xc8b98a;
 else if(h>30)c=v>.4?0xf2f2f2:0xdedede;else if(h>5)c=v>.5?0x8a8478:0x75705f;
 else c=b.t==="rural"?(v>.5?0x86ad52:0x7aa64a):b.t==="forest"?(v>.5?0x4f8a3e:0x467e36):b.t==="mtn"?0x6a8a4a:(v>.5?0x64a24c:0x5c9a45);return c}
function terrainChunk(C){var x0=C.cx*CS,z0=C.cz*CS,N=16,st=CS/N,B=WB,base=B.p.length/3,wet=false;
 for(var j=0;j<=N;j++)for(var i=0;i<=N;i++){var x=x0+i*st,z=z0+j*st,b=bio(x,z),h=gH(x,z),k=new T.Color(tcol(x,z,h,b));if(h<-.3)wet=true;B.p.push(x,h,z);B.n.push(0,1,0);B.c.push(k.r,k.g,k.b)}
 for(var j=0;j<N;j++)for(var i=0;i<N;i++){var a=base+j*(N+1)+i;B.i.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}
 if(wet){WATM=WATM||new T.MeshLambertMaterial({color:0x3f8fc0,transparent:true,opacity:.82});var w=new T.Mesh(BG,WATM);w.scale.set(CS,.05,CS);w.position.set(x0+CS/2,-.35,z0+CS/2);ROOT.add(w)}
 /* roads through this chunk */
 kNear(z0+CS/2).forEach(function(k){var runs=[[]];for(var x=x0-4;x<=x0+CS+4;x+=4){if(zLineOn(k,x))runs[runs.length-1].push([x,roadZk(k,x)]);else if(runs[runs.length-1].length)runs.push([])}runs.forEach(function(P){if(P.length<2)return;if(!P.some(function(p){return p[1]>z0-14&&p[1]<z0+CS+14}))return;roadMesh(P)})});
 kNear(x0+CS/2).forEach(function(k){var runs=[[]];for(var z=z0-4;z<=z0+CS+4;z+=4){if(xLineOn(k,z))runs[runs.length-1].push([roadXk(k,z),z]);else if(runs[runs.length-1].length)runs.push([])}runs.forEach(function(P){if(P.length<2)return;if(!P.some(function(p){return p[0]>x0-14&&p[0]<x0+CS+14}))return;roadMesh(P)})})}
function roadMesh(P){var B=WB,b=bio(P[1][0],P[1][1]),mtn=b.t==="mtn";
 var wn=typeof season==="function"&&CO&&season()===3;bStrip(B,P,-7,7,.03,wn?0xe4e9ed:mtn?0x8a8070:0xa89c86);/* gravel shoulders */bStrip(B,P,-5,5,.06,0x44464a);
 bStrip(B,P,-4.75,-4.55,.075,0xeeeeee);bStrip(B,P,4.55,4.75,.075,0xeeeeee);bDash(B,P,-.2,.14,.08,0xf2c230,4,0);bDash(B,P,.2,.14,.08,0xf2c230,mtn?4:2,mtn?0:2)}

/* trees, fields, poles and the fun stuff */
function inRects(x,z,R,m){for(var i=0;i<R.length;i++){var r=R[i];if(x>r[0]-m&&x<r[2]+m&&z>r[1]-m&&z<r[3]+m)return true}return false}
function decorChunk(C,R){var x0=C.cx*CS,z0=C.cz*CS,b=bio(x0+CS/2,z0+CS/2),t=b.t;
 function spot(m,rd){for(var a=0;a<6;a++){var x=x0+2+RN()*(CS-4),z=z0+2+RN()*(CS-4);if(roadDist(x,z)>rd&&!inRects(x,z,R,m)&&Math.max(Math.abs(x),Math.abs(z))>TH+3)return[x,z]}return null}
 var nt={forest:70,mtn:26,rural:7,suburb:12,lake:8}[t]||8;
 for(var i=0;i<nt;i++){var p=spot(3,9);if(!p)continue;var h=gH(p[0],p[1]);if(h<-.2||h>26)continue;ctree(p[0],p[1],.8+RN()*.7,t==="mtn"||(t==="forest"&&RN()<.5),true)}
 if(t==="mtn")for(var i=0;i<10;i++){var p=spot(3,10);if(!p)continue;var h=gH(p[0],p[1]),s=1+RN()*2.5;WB.add(s,s*.8,s,rpick([0x7a7468,0x8a8478,0x6a6458]),p[0],h+s*.3,p[1])}
 if(t==="rural"&&!C.golf)for(var f=0;f<3;f++){var w=18+RN()*20,d=14+RN()*14,p=spot(w/2+4,12);if(!p)continue;var a=p[0]-w/2,c=p[0]+w/2,bb=p[1]-d/2,dd=p[1]+d/2;
  if(a<x0||c>x0+CS||bb<z0||dd>z0+CS||roadDist(a,bb)<9||roadDist(c,dd)<9||roadDist(a,dd)<9||roadDist(c,bb)<9||!flatAt(a,bb)||!flatAt(c,dd)||inRects(a,bb,R,4)||inRects(c,dd,R,4))continue;
  var crop=rpick([[0x6a9a2a,1.1],[0xd8c060,.5],[0x5a8a3a,.4],[0x8a6a3a,.08]]);WB.add(w,.04,d,0x7a5a3a,p[0],.03,p[1]);for(var x=a+1;x<c-.5;x+=2)WB.add(1.1,crop[1],d-1,crop[0],x,crop[1]/2,p[1]);R.push([a,bb,c,dd]);
  if(RN()<.5)for(var q=0;q<3;q++)WB.add(1.4,1.2,1.4,0xd8c070,a+2+RN()*(w-4),.6,bb-1.5)}
 if(t==="rural"||t==="forest"){/* power poles along the roads */kNear(z0+CS/2).forEach(function(k){if(!zLineOn(k,x0))return;for(var x=x0+((wsd()%20+40)%36);x<x0+CS;x+=36){var z=roadZk(k,x)+9;/* never in a road (curves, side roads and crossings too) */if(inRects(x,z,R,1)||roadDist(x,z)<6.5||ROADX.some(function(w){return Math.abs(x-w)<7})&&Math.abs(z)<TH+20||ROADZ.some(function(w){return Math.abs(z-w)<7})&&Math.abs(x)<TH+20||Math.abs(gH(x,z))>12||GEN>=9&&typeof rvE==="function"&&rvE(x,z)<3)continue;var hy=gH(x,z);WB.add(.3,7,.3,0x6a4a2a,x,hy+3.5,z);WB.add(2.4,.2,.2,0x6a4a2a,x,hy+6.6,z);col(x,z,.5,.5)}})}
 if(t==="suburb")kNear(z0+CS/2).forEach(function(k){if(!zLineOn(k,x0))return;for(var x=x0+9;x<x0+CS;x+=18){[-9,9].forEach(function(o){var z=roadZk(k,x)+o;if(!inRects(x,z,R,.5)&&roadDist(x,z)>8)ctree(x,z,.7,false,true)})}});
 if(C.golf){for(var i=0;i<3;i++){var p=spot(8,12);if(!p)continue;var ang=RN()*3.14,L=22+RN()*16;for(var s=-L/2;s<L/2;s+=4){var x=p[0]+Math.cos(ang)*s,z=p[1]+Math.sin(ang)*s;if(x>x0+3&&x<x0+CS-3&&z>z0+3&&z<z0+CS-3&&roadDist(x,z)>10&&!inRects(x,z,R,2))WB.add(7,.05,7,0x8fd05e,x,.05,z)}
   var gx=p[0]+Math.cos(ang)*L/2,gz=p[1]+Math.sin(ang)*L/2;if(roadDist(gx,gz)>10&&!inRects(gx,gz,R,3)&&gx>x0+3&&gx<x0+CS-3&&gz>z0+3&&gz<z0+CS-3){WB.add(6,.07,6,0xa8ea7a,gx,.06,gz);WB.add(.1,2.2,.1,0xeeeeee,gx,1.1,gz);WB.add(.7,.45,.05,0xd03a2a,gx+.35,2,gz)}
   var bp=spot(4,10);if(bp)WB.add(3+RN()*2,.06,2+RN()*2,0xe8d9a0,bp[0],.06,bp[1])}}
 C.lots.forEach(function(i){var L=LOTS[i],k=(L.prop||"").split("~")[0];if(L.u&&L.ui>0)return;
  if(k==="campground")for(var q=0;q<5;q++){var p=spot(1,9);if(!p||Math.hypot(p[0]-L.x,p[1]-L.z)>40||!flatAt(p[0],p[1]))continue;WB.add(2.4,1.3,2.2,rpick([0xe0603a,0x3a7ad0,0x4aa04a,0xe0c040]),p[0],.65,p[1]);WB.add(.8,.2,.8,0x3a3a3a,p[0]+2.4,.1,p[1])}
  if(k==="marina"){var lk=nearLake(L.x,L.z);if(lk){var dx=lk[0]-L.x,dz=lk[1]-L.z,l=Math.hypot(dx,dz);for(var s=0;s<14;s+=2){var px=lk[0]-dx/l*6+dx/l*s,pz=lk[1]-dz/l*6+dz/l*s;WB.add(2.4,.2,2.4,0x8a6a4a,px,-.1,pz)}WB.add(1.6,.6,3.6,0xf0f0f0,lk[0]+dz/l*3,-.1,lk[1]-dx/l*3)}}
  if(k==="fairground"){var p=lw(L,-PROP[L.prop].fl[0]/2-6,0),cx2=p[0],cz2=p[1];for(var a=0;a<12;a++){var an=a/12*6.283;WB.add(.5,.5,.5,0xd05050,cx2,6+Math.sin(an)*5,cz2+Math.cos(an)*5)}WB.add(.4,6,.4,0x888888,cx2,3,cz2);col(cx2,cz2,1,1)}});
 /* the edge of a closed world: a wall of forest */
 if(!endlessOn()){var e=RING-CS;if(C.cx*CS<=-RING||C.cx*CS+CS>=RING||C.cz*CS<=-RING||C.cz*CS+CS>=RING)for(var i=0;i<90;i++){var x=x0+RN()*CS,z=z0+RN()*CS;if(Math.max(Math.abs(x),Math.abs(z))>RING-14&&roadDist(x,z)>6)ctree(x,z,1+RN()*.6,true,true)}}}

/* ---------- running it ---------- */
function countryInit(){CHK={};LOTN=LOTS.length;LOTI=[];for(var i=0;i<LOTN;i++)if(LOTS[i])LOTI.push(i);CREG="";if(!countryOn())return;
 var t0=performance.now(),R2=TH+192,n=0;for(var cx=Math.floor(-R2/CS);cx<Math.ceil(R2/CS);cx++)for(var cz=Math.floor(-R2/CS);cz<Math.ceil(R2/CS);cz++)if(chunkIn(cx,cz)){chunkBuild(cx,cz,false);n++}
 logEv("country "+n+" chunks "+(LOTI.length-LOTN)+" lots "+Math.round(performance.now()-t0)+"ms")}
/* make sure every lot a save or the host talks about exists */
function lotIdxNeed(i){if(i==null||i<LOTN||LOTS[i])return;var c=unspiral(Math.floor((i-LOTN)/24));if(chunkIn(c[0],c[1]))chunkBuild(c[0],c[1],false)}
function needLots(){if(!countryOn()||!CO)return;(CO.cust||[]).forEach(function(c){lotIdxNeed(c.lot)});(CO.leads||[]).forEach(function(c){lotIdxNeed(c.lot)});(CO.calls||[]).forEach(function(c){lotIdxNeed(c.lot)});
 for(var k in (CO.owned||{}))lotIdxNeed(+k)}
function chunkTick(dt){if(!countryOn())return;CTT-=dt;if(CTT>0)return;CTT=.2;var px=pl.position.x,pz=pl.position.z,pcx=Math.floor(px/CS),pcz=Math.floor(pz/CS),t0=performance.now(),want=[];
 for(var dx=-2;dx<=2;dx++)for(var dz=-2;dz<=2;dz++){var cx=pcx+dx,cz=pcz+dz;if(!chunkIn(cx,cz))continue;var C=CHK[cx+","+cz];if(!C||!C.g)want.push([dx*dx+dz*dz,cx,cz])}
 want.sort(function(a,b){return a[0]-b[0]});/* one area per pass keeps frames smooth; only a gap right next to you builds extra at once */for(var i=0;i<want.length;i++){if(i>0&&(want[i][0]>2||performance.now()-t0>9))break;chunkBuild(want[i][1],want[i][2],true)}if(want.length>1)CTT=.08
 for(var k in CHK){var C=CHK[k];if(C.g&&(Math.abs(C.cx-pcx)>3||Math.abs(C.cz-pcz)>3))chunkDrop(C)}
 if(Math.max(Math.abs(px),Math.abs(pz))>=TH){var rn=regionName(pcx,pcz);if(rn!==CREG){CREG=rn;var b=bio(px,pz);toast((BIOE[b.t]||"🏘️")+" "+rn)}}else if(CREG){CREG="";toast("🏙️ "+TOWN_NAME)}}

/* keep people and trucks on the ground; too steep or too deep to drive stops the truck */
var SNAP={},SNAPT=0;
function snapObj(id,o,isTruck){var h=gH(o.x,o.z),p=SNAP[id];
 if(p&&isTruck){var d=Math.hypot(o.x-p.x,o.z-p.z);if(d>.01&&d<8&&((h-p.h)/d>.9||h<-.55)){o.x=p.x;o.z=p.z;h=p.h;return {h:h,blocked:1}}}
 if(p&&!isTruck){var d=Math.hypot(o.x-p.x,o.z-p.z);if(d>.01&&d<8&&(h-p.h)/d>1.4){o.x=p.x;o.z=p.z;h=p.h;return {h:h,blocked:1}}}
 SNAP[id]={x:o.x,z:o.z,h:h};return {h:h}}
function worldSnap(){if(!countryOn())return;
 if(drv>=0){var f=CO.fleet[drv],r=snapObj("d"+drv,f,true);if(r.blocked){tv=0;FL[drv].position.x=f.x;FL[drv].position.z=f.z;pl.position.x=f.x;pl.position.z=f.z;if(performance.now()-SNAPT>2500){SNAPT=performance.now();toast("⛰️ Too steep (or too deep) for the truck")}}FL[drv].position.y=r.h;pl.position.y=r.h}
 else if(typeof RIDE==="undefined"||RIDE<0){var r=snapObj("p",pl.position,false);pl.position.y=Math.max(-.7,r.h)+(typeof PFL!=="undefined"?(typeof ONST!=="undefined"&&ONST?STAIRH:typeof PLY!=="undefined"?PLY:PFL*FLH):0)}
 for(var i=0;i<CO.fleet.length;i++)if(i!==drv&&FL[i]){FL[i].position.y=gH(FL[i].position.x,FL[i].position.z)}
 if(typeof MP!=="undefined"&&MP.peers)for(var k in MP.peers){var q=MP.peers[k];if(q.g.visible)q.g.position.y=gH(q.g.position.x,q.g.position.z);if(q.t&&q.t.visible)q.t.position.y=gH(q.t.position.x,q.t.position.z)}}

/* ---------- the map ---------- */
var BIOC={mtn:"#7d7a6a",forest:"#3f7a34",lake:"#3f8fc0",suburb:"#5c9a45",rural:"#8ab05a"};
function drawCountry(g,X,Z,k,W,H,v){if(!countryOn())return;var x0=v.cx-W/2/k,x1=v.cx+W/2/k,z0=v.cz-H/2/k,z1=v.cz+H/2/k,step=Math.max(16,Math.min(64,4/k));
 if(!endlessOn()){x0=Math.max(x0,-RING);x1=Math.min(x1,RING);z0=Math.max(z0,-RING);z1=Math.min(z1,RING)}
 if((x1-x0)/step*(z1-z0)/step>12000)step=Math.sqrt((x1-x0)*(z1-z0)/12000);
 for(var x=Math.floor(x0/step)*step;x<x1;x+=step)for(var z=Math.floor(z0/step)*step;z<z1;z+=step){var cx=x+step/2,cz=z+step/2;if(Math.max(Math.abs(cx),Math.abs(cz))<TH)continue;
  var b=bio(cx,cz),h=gH(cx,cz);g.fillStyle=h>30?"#e8e8e8":season()===3&&b.t!=="lake"?(h>6?"#cfd4d8":"#dfe6ec"):h>6?"#8a8478":BIOC[b.t];g.fillRect(X(x),Z(z),step*k+1,step*k+1)}
 g.strokeStyle="#666";g.lineWidth=Math.max(2,10*k);var ks={};
 for(var sx=x0;sx<=x1+100;sx+=100)kNear(Math.min(sx,x1)).forEach(function(q){ks[q]=1});for(var q in ks){q=+q;g.beginPath();var st=0;for(var z=Math.max(z0,-1e6);z<=z1;z+=16){if(!xLineOn(q,z)){st=0;continue}var px=X(roadXk(q,z)),pz=Z(z);if(!st){g.moveTo(px,pz);st=1}else g.lineTo(px,pz)}g.stroke()}
 ks={};for(var sz=z0;sz<=z1+100;sz+=100)kNear(Math.min(sz,z1)).forEach(function(q){ks[q]=1});for(var q in ks){q=+q;g.beginPath();var st=0;for(var x=x0;x<=x1;x+=16){if(!zLineOn(q,x)){st=0;continue}var px=X(x),pz=Z(roadZk(q,x));if(!st){g.moveTo(px,pz);st=1}else g.lineTo(px,pz)}g.stroke()}}

/* ---------- new places out of town ---------- */
NP("golfclub",{n:"Golf club",e:"⛳",price:440,buy:0,fl:[16,10],yd:24,lawn:1,rock:1,civ:1,gap:6,drive:1,svc:["lawn","rock","pest","outdoor","wild","bird","tree"],
 sites:[["Clubhouse kitchen",-4,-2,"roach ant rodent fly"],["Pro shop",4,-2,"spider ant silverfish"],["Cart barn",0,-7.5,"rodent spider wasp"],["Patio",0,6.5,"wasp ant fly"],["Course pond",-9,10,"tick ant"]]});
NP("campground",{n:"Campground",e:"🏕️",price:300,buy:0,fl:[9,6],yd:20,lawn:1,civ:1,gap:5,svc:["pest","outdoor","wild","rodent","tree","lawn","bird"],
 sites:[["Bathhouse",-2,0,"roach spider silverfish"],["Camp store",2.5,0,"ant rodent roach"],["Tent sites",0,9,"tick ant wasp"],["Woodpile",-6,-4,"termite spider ant"],["Dumpster pad",5,-5,"rodent fly wasp"]]});
NP("marina",{n:"Marina",e:"⚓",price:330,buy:0,fl:[12,7],yd:14,rock:1,civ:1,gap:5,pave:1,svc:["pest","bird","rodent","outdoor","wild"],
 sites:[["Bait shop",-3,0,"fly roach ant"],["Boat storage",3,0,"spider rodent wasp"],["Fuel dock",0,6,"spider wasp"],["Boathouse",0,-5.5,"spider rodent termite"]]});
NP("fairground",{n:"County fairgrounds",e:"🎡",price:520,buy:0,fl:[20,10],yd:22,lawn:1,rock:1,civ:1,gap:8,svc:["pest","rodent","bird","outdoor","lawn","tree","wild"],
 sites:[["Livestock barn",-6,-2,"fly rodent spider"],["Exhibit hall",6,-2,"roach ant silverfish"],["Grandstand",0,6.5,"wasp spider ant"],["Food stands",-9,5,"roach ant wasp fly"],["Hay storage",9,-6,"rodent termite"]]});
NP("ranch",{n:"Ranch",e:"🐎",price:240,buy:7000,fl:[14,10],yd:16,lawn:1,drive:1,chim:1,svc:["pest","termite","rodent","lawn","outdoor","wild","bird","tree"],
 sites:sites4(14,10,["Kitchen","roach ant rodent"],["Tack room","rodent spider"],["Bunkhouse","bed spider flea"],["Horse barn","fly rodent wasp spider"])});
WALLC.golfclub=[0xf0ece0,0xe0e8d8];WALLC.campground=[0x8a6a4a,0x7a5a3a];WALLC.marina=[0xe0e8f0,0xf0f0f0];WALLC.fairground=[0xd8c8a8,0xc04a3a];WALLC.ranch=[0xb87a4a,0xf0e8d8,0x9a5a3a];
["golfclub","campground","marina","fairground","ranch"].forEach(function(k){ROOFC[k]=[0x5a5a62,0x6a3a2a,0x2a4a3a]});
NAMES.golfclub=["Pine Valley Golf Club","Eagle Creek Golf Course","Lakeside Country Club","Rolling Hills Golf"];NAMES.campground=["Bear Creek Campground","Lazy Pines Camp","Lakeview RV Park","Timber Trails"];
NAMES.marina=["Harbor Point Marina","Bluegill Marina","Cove Boat Club"];NAMES.fairground=["County Fairgrounds"];NAMES.ranch=["Double R Ranch","Silver Spur Ranch","Lone Oak Ranch","Hart Ranch"];
