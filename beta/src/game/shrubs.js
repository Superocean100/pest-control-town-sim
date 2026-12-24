/* Shaping bushes: every bush (boxwood, yew, holly, photinia, azalea, gardenia, rose) grows shaggy, and a hedge trimmer cuts it back to a clean
   square. The bush is a neat box with shaggy growth on every side in small patches. The blades cut the patches nearest you, so you walk around
   it; what you cut lands on the ground. Trees keep their limb cutting (prunelook.js).
   The bush is the property's own (lotTrees in hosts.js): it.sp = its kind. A finished bush stays there, square, until the next day. */
var SHKIND={boxwood:{c:0x3c7a32,n:0x8ccf55,d:[1.35,1.1,1.35]},yew:{c:0x2a5a30,n:0x6aa84a,d:[1.7,1,1.2]},holly:{c:0x2a5c30,n:0x5f9f48,d:[1.4,1.25,1.4],dot:0xd02a24},photinia:{c:0x376a30,n:0xd0452e,d:[1.9,1.3,1.1]},azalea:{c:0x3f7a3a,n:0x7ab850,d:[1.5,.95,1.3],dot:0xf06aa0},gardenia:{c:0x2c6434,n:0x74b04c,d:[1.35,1.05,1.3],dot:0xfaf6ea},rose:{c:0x3f7434,n:0x86b850,d:[1.3,1,1.2],dot:0xd8263a}};
var SHKEEP=[];
function shrubOf(s){if(SHKIND[s.it.sp])return s.it.sp;var L=LOTS[(custById(s.c)||{}).lot],a=L?lotTrees(L).filter(function(t){return SHKIND[t.k]}):[];return a.length?a[Math.floor(h2(Math.round(s.x*4),Math.round(s.z*4),31)*a.length)].k:"boxwood"}
/* bushes this visit can shape: the ones nothing else is going on at */
function shrubPts(L,n){var a=lotTrees(L).filter(function(t){return SHKIND[t.k]}),out=[];while(a.length&&out.length<n)out.push(a.splice(Math.floor(Math.random()*a.length),1)[0]);return out}
function shWall(x,z){for(var i=0;i<CL.length;i++){var c=CL[i];if(Math.abs(x-c[0])<c[2]+.25&&Math.abs(z-c[1])<c[3]+.25)return true}return false}
function shrubMake(s,g){var k=shrubOf(s),K=SHKIND[k],r=mulberry(Math.floor(h2(Math.round(s.x*8),Math.round(s.z*8),91)*4294967296)),sn=sn17(),W=K.d[0],H=K.d[1],D=K.d[2],gc=sn===3?mixC(K.c,0x6a6a4a,.35):K.c,nw=sn===3?mixC(K.n,0x7a7a5a,.5):K.n,B=new Batch(),cells=[],dot=K.dot&&(k==="holly"?sn>1:sn<2)?K.dot:0;
 /* the neat box inside: a little texture so it reads as leaves */
 for(var i=0;i<4;i++)B.limb([(i%2?.3:-.3)*W,-.05,(i<2?.3:-.3)*D],[(i%2?.2:-.2)*W,.25,(i<2?.2:-.2)*D],.07,0x5a4030,.05);
 B.add(W,H-.12,D,gc,0,.12+(H-.12)/2,0);B.add(W*.985,.05,D*.985,mixC(gc,0xffffff,.09),0,H+.01,0);
 for(i=0;i<70;i++){var f=i%5,u=r()-.5,v=r(),cc=mixC(gc,i%2?0xffffff:0x000000,.05+r()*.1),q=.1+r()*.08;f===4?B.add(q,.02,q,cc,u*W*.9,H+.04,(v-.5)*D*.9):f<2?B.add(q,q,.02,cc,u*W*.9,.2+v*(H-.3),(f?1:-1)*(D/2+.004)):B.add(.02,q,q,cc,(f===2?1:-1)*(W/2+.004),.2+v*(H-.3),u*D*.9)}
 function tuft(x,y,z,nx,ny,nz){var a=B.p.length,n=3+Math.floor(r()*2);for(var j=0;j<n;j++){var l=.16+r()*.26,ox=(r()-.5)*.26,oy=(r()-.5)*.2,oz=(r()-.5)*.26,p=[x+(nx?0:ox),y+(ny?0:oy),z+(nz?0:oz)],e=[p[0]+nx*l+ox*.5,p[1]+ny*l+.05+r()*.08,p[2]+nz*l+oz*.5];
   B.add(.03,.03,.03,mixC(nw,gc,.4),p[0],p[1],p[2]);B.blob(e[0],e[1],e[2],.1+r()*.05,.08+r()*.04,.1+r()*.05,mixC(nw,gc,r()*.45),j);B.add(.17,.13,.17,mixC(nw,gc,.35+r()*.4),(p[0]+e[0])/2,(p[1]+e[1])/2,(p[2]+e[2])/2);if(dot&&r()<.35)B.add(.07,.07,.07,dot,e[0]+nx*.06,e[1]+.06,e[2]+nz*.06)}
  cells.push({a:a,b:B.p.length,x:x,y:y,z:z,nx:nx,nz:nz,ny:ny,cut:0,wall:!ny&&shWall(s.x+x+nx*.75,s.z+z+nz*.75)?1:0})}
 var cx=Math.round(W/.36),cz=Math.round(D/.36),cy=Math.max(2,Math.round(H/.38)),m,n;
 for(m=0;m<cx;m++)for(n=0;n<cy;n++){var x=((m+.5)/cx-.5)*W,y=.16+(n+.5)/cy*(H-.16);tuft(x,y,D/2,0,0,1);tuft(x,y,-D/2,0,0,-1)}
 for(m=0;m<cz;m++)for(n=0;n<cy;n++){var z=((m+.5)/cz-.5)*D;y=.16+(n+.5)/cy*(H-.16);tuft(W/2,y,z,1,0,0);tuft(-W/2,y,z,-1,0,0)}
 for(m=0;m<cx;m++)for(n=0;n<cz;n++)tuft(((m+.5)/cx-.5)*W,H,((n+.5)/cz-.5)*D,0,1,0);
 var M=B.mesh(g);s.sh={m:M,k:k,W:W,H:H,D:D,cells:cells,nw:nw,acc:0,left:0};
 cells.forEach(function(q){if(q.wall)shDrop(s.sh,q,1);else s.sh.left++});s.sh.n=s.sh.left;M.geometry.attributes.position.needsUpdate=true;M.geometry.computeBoundingSphere();return M}
/* a cut patch drops: its pieces land flat on the ground outside the bush. gone = the wall side, never grown */
function shDrop(S,q,gone){q.cut=1;var P=S.m.geometry.attributes.position.array,ox=q.ny?(Math.random()-.5)*S.W*1.5:q.x+q.nx*(.25+Math.random()*.45),oz=q.ny?(Math.random()<.5?-1:1)*(S.D/2+.15+Math.random()*.4):q.z+q.nz*(.25+Math.random()*.45);
 for(var i=q.a;i<q.b;i+=3){if(gone){P[i]=q.x*.9;P[i+1]=.2;P[i+2]=q.z*.9}else{var dx=P[i]-q.x,dy=P[i+1]-q.y,dz=P[i+2]-q.z;P[i]=ox+(dx+dy*.4)*.75;P[i+1]=.05+Math.abs(dy)*.12+Math.abs(dx+dz)*.05;P[i+2]=oz+(dz-dy*.3)*.75}}}
function isShrub(s){return !!(s&&s.p==="hedge"&&s.sh)}
/* the blades cut the patches nearest you, on the sides you can reach from where you stand. Returns how many came off. */
function shrubCut(s,t,rate,dt){var S=s.sh,px=pl.position.x-s.x,pz=pl.position.z-s.z,bx=Math.max(-S.W/2,Math.min(S.W/2,px)),bz=Math.max(-S.D/2,Math.min(S.D/2,pz)),R=/^hedge2/.test(t.base||s.tk||"")?1.35:1.05,n=0;
 if(Math.hypot(px,pz)>.1)pl.rotation.y=Math.atan2(bx*.6-px,bz*.6-pz);
 if(Math.hypot(px-bx,pz-bz)>1.7)return -1;
 S.acc+=dt*rate*8;while(S.acc>=1){S.acc-=1;var b=null,bd=99;S.cells.forEach(function(q){if(q.cut)return;var d=Math.hypot(q.x-bx,q.z-bz),face=q.ny||q.nx*px+q.nz*pz>(q.nx?S.W:S.D)/2-.12;if(!face||d>(q.ny?R*1.15:R))return;d+=q.ny?.3:0;d-=q.y*.12;if(d<bd){bd=d;b=q}});
  if(!b)break;shDrop(S,b);S.left--;n++;for(var j=0;j<2;j++){var u=part();if(!u)break;u.m.visible=true;u.m.material.color.setHex(j?S.nw:SHKIND[S.k].c);u.m.position.set(s.x+b.x+b.nx*.2,b.y+(s.g.position.y||0),s.z+b.z+b.nz*.2);u.v.set(b.nx*1.4+(Math.random()-.5)*1.6,1+Math.random(),b.nz*1.4+(Math.random()-.5)*1.6);u.st=1;u.L=u.l=.7;u.g=7;u.gr=0;u.o=1}}
 if(n){S.m.geometry.attributes.position.needsUpdate=true;haptic("light")}s.prog=Math.min(1,(S.n-S.left)/Math.max(1,S.n*.94));if(s.prog>=1){S.cells.forEach(function(q){if(!q.cut)shDrop(S,q)});S.m.geometry.attributes.position.needsUpdate=true}return n}
var TLsh=taskLook;taskLook=function(s,P,g){if(s.p==="hedge"){shrubMake(s,g);return}return TLsh.apply(this,arguments)};
/* a shaped bush stays where it is, neat and square, until the jobs are laid out again */
function shKeep(s){if(!s.sh)return;var m=s.sh.m;if(s.prog<1){s.sh.cells.forEach(function(q){if(!q.cut)shDrop(s.sh,q)});m.geometry.attributes.position.needsUpdate=true}m.position.set(s.x,s.g.position.y||0,s.z);ROOT.add(m);SHKEEP.push({m:m,x:s.x,z:s.z});s.sh=null}
var CLsh=clearSpot;clearSpot=function(s){if(s.p==="hedge"&&s.sh)shKeep(s);return CLsh.apply(this,arguments)};
var SPsh=spawn;spawn=function(){SHKEEP.forEach(function(q){if(q.m.parent)q.m.parent.remove(q.m);q.m.geometry.dispose()});SHKEEP=[];return SPsh.apply(this,arguments)};
