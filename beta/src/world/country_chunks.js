/* Building a piece of land (split from country.js, loads after it) */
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

