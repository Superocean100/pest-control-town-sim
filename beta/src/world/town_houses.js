/* House variety (split from town.js, loads after it) */
/* ---------- house variety (new worlds, generator 3+) ----------
   Each home gets its own size, maybe a second story, and its own room layout. */
var ROOMS={Kitchen:"roach ant rodent silverfish",Bedroom:"bed roach flea spider",Bathroom:"silverfish roach",Laundry:"silverfish roach spider",
 "Living room":"flea spider ant",Dining:"ant roach",Office:"spider silverfish",Pantry:"roach ant rodent",Mudroom:"ant spider scorpion",
 "Kids' room":"bed flea",Nursery:"bed spider",Attic:"rodent spider wasp",Basement:"rodent spider silverfish scorpion",
 "Game room":"spider flea","Home gym":"spider silverfish",Sunroom:"ant spider wasp","Wine cellar":"rodent roach spider silverfish",Library:"silverfish spider"};
var VARN=0,HOMEK={shack:1,house:1,mansion:1,farmhouse:1};
function houseVar(k){var P=PROP[k],big=k==="mansion",sh=k==="shack";
 var sx=rr(sh?.9:.85,big?1.3:1.25),sz=rr(.9,big?1.25:1.2),W=Math.round(P.fl[0]*sx),D=Math.round(P.fl[1]*sz),hw=W/2,hd=D/2;
 var st2=!sh&&RN()<({house:.4,mansion:.75,farmhouse:.55})[k];
 var cols=W>=20?3:2,rows=D>=15&&big?3:2,cw=W/cols,cd=D/rows,iw=[],gap=2.2;
 /* interior walls with a doorway in every room */
 for(var i=1;i<cols;i++){var xb=-hw+i*cw;for(var j=0;j<rows;j++){var z0=-hd+j*cd,z1=z0+cd,zc=(z0+z1)/2;iw.push([xb,(z0+zc-gap/2)/2,.3,zc-gap/2-z0]);iw.push([xb,(zc+gap/2+z1)/2,.3,z1-zc-gap/2])}}
 for(var j2=1;j2<rows;j2++){var zb=-hd+j2*cd;for(var i2=0;i2<cols;i2++){var x0=-hw+i2*cw,x1=x0+cw,xc=(x0+x1)/2;iw.push([(x0+xc-gap/2)/2,zb,xc-gap/2-x0,.3]);iw.push([(xc+gap/2+x1)/2,zb,x1-xc-gap/2,.3])}}
 var cells=[];for(var a=0;a<cols;a++)for(var b2=0;b2<rows;b2++)cells.push([-hw+(a+.5)*cw,-hd+(b2+.5)*cd,a,b2]);
 function shuf(x){for(var i=x.length-1;i>0;i--){var j=Math.floor(RN()*(i+1)),t=x[i];x[i]=x[j];x[j]=t}return x}
 var common=["Living room","Dining","Laundry","Office","Pantry","Mudroom","Bathroom","Bedroom"],rare=big?["Wine cellar","Game room","Home gym","Sunroom","Library"]:["Sunroom","Game room","Basement"];
 var g=["Kitchen"].concat(shuf(common.slice()));if(RN()<.35)g.splice(1+Math.floor(RN()*2),0,rare[Math.floor(RN()*rare.length)]);if(sh)g=["Kitchen","Bedroom","Bathroom","Living room"];
 var up=st2?["Bedroom","Bathroom"].concat(shuf(["Bedroom","Kids' room","Nursery","Office","Bathroom","Laundry"])):[];if(st2&&RN()<.5)up.splice(2,0,"Attic");
 var cs=shuf(cells.slice()),sites=[],cnt={};
 function nm(n){cnt[n]=(cnt[n]||0)+1;return cnt[n]>1?n+" "+cnt[n]:n}
 /* stairs go in a front corner cell, away from the front door */
 var stc=null;if(st2){stc=cells.filter(function(c){return c[3]===rows-1&&c[2]!==Math.floor(cols/2)})[0]||cs[0]}
 var rc10=[],up10=[];cs.forEach(function(c,i){var n=g[i%g.length];if(GEN>=10)rc10.push([c[0],c[1],n]);sites.push([nm(n),c[0]+rr(-1,1),c[1]+rr(-.8,.8),ROOMS[n]])});
 if(st2){cnt={};shuf(cells.slice()).forEach(function(c,i){var n=up[i%up.length];if(GEN>=10)up10.push([c[0],c[1],n]);sites.push([nm("Upstairs "+n.toLowerCase()).replace("Upstairs bathroom","Upstairs bath"),c[0]+rr(-1,1),c[1]+rr(-.8,.8),ROOMS[n],1])})}
 /* outside spots keep their kind, moved to the new walls */
 P.sites.forEach(function(s){if(ROOMS[s[0].replace(/^Master /,"")]||/Kitchen|Bedroom|Bathroom|cellar/.test(s[0]))return;var ox=s[1],oz=s[2],ohw=P.fl[0]/2,ohd=P.fl[1]/2;
  var nx=Math.abs(ox)>=ohw-.2?Math.sign(ox)*(hw+(Math.abs(ox)-ohw)):ox*sx,nz=Math.abs(oz)>=ohd-.2?Math.sign(oz)*(hd+(Math.abs(oz)-ohd)):oz*sz;sites.push([s[0],nx,nz,s[3]])});
 var bx=[];cells.forEach(function(c){if(stc&&c===stc)return;if(RN()<.7){var w=rr(1.4,2.4),d=rr(.7,1);bx.push([c[0]-cw/2+w/2+.4,c[1]-cd/2+d/2+.4,w,rr(.7,1.6),d,[0x8a8f99,0x6b4f3a,0xd8d0e8,0x5b6b8a,0x9a7a5a][Math.floor(RN()*5)]])}});
 var key=k+"~"+(VARN++),Q={};for(var q in P)Q[q]=P[q];
 Q.base=k;Q.fl=[W,D];Q.iw=iw;Q.sites=sites;Q.bx=bx;Q.st2=st2;Q.yd=P.yd;if(GEN>=10){Q.rc10=rc10;Q.up10=up10;Q.cw=cw;Q.cd=cd;Q.gap=gap;Q.stc=stc}
 if(st2){if(GEN>=9){Q.stair=[stc[0],stc[1]+cd/2-.85];Q.stairX=1}else Q.stair=[stc[0]+cw/2-1,stc[1]];Q.n="Two-story "+P.n.toLowerCase()}
 var area=W*D/(P.fl[0]*P.fl[1])*(st2?1.4:1);Q.price=Math.round(P.price*area/5)*5;Q.buy=Math.round(P.buy*area/100)*100;
 PROP[key]=Q;return key}
function fillRow(blk,front,depth,first){var f=front?1:-1,edge=front?blk.z1:blk.z0,cur=blk.x0+1,wt=(GEN>=2?BTYPES2:BTYPES)[blk.t]||BTYPES.suburb,guard=0;
 while(guard++<20){var k=first;first=null;
  if(!k){var cand={},n=0;for(var t in wt){var fl=t==="tower"||t==="depot",ww=fl?12:lotW(t,f),dd=fl?14:lotD(t);if(ww<=blk.x1-cur&&dd<=depth){cand[t]=wt[t];n++}}if(!n)break;k=wpick(cand)}
  if(k==="tower"||k==="depot"){var w=rr(11,Math.min(18,blk.x1-cur-1)),d=rr(10,Math.min(18,depth-4));filler(k,cur+w/2+.5,edge-f*(d/2+5),w,d,f);cur+=w+rr(2,5);continue}
  if(GEN>=3&&HOMEK[k]){var kv=houseVar(k);if(lotW(kv,f)<=blk.x1-cur&&lotD(kv)<=depth)k=kv}
  var w=lotW(k,f);if(w>blk.x1-cur||lotD(k)>depth)break;
  var P=PROP[k];placeLot(k,cur+lotLeft(k,f),edge-f*(P.yd+P.fl[1]/2),f,blk);cur+=w+rr(.5,3)}}

function park(b){var cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2,w=b.x1-b.x0,d=b.z1-b.z0;
 WB.add(w,.06,3,0xd8cfb0,cx,.07,cz);WB.add(3,.06,d,0xd8cfb0,cx,.072,cz);
 var px=cx+(RN()<.5?-1:1)*w/4,pz=cz+(RN()<.5?-1:1)*d/4;WB.add(w*.32,.08,d*.3,0xd8cfa0,px,.06,pz);WB.add(w*.28,.12,d*.26,0x3f8fd0,px,.08,pz);col(px,pz,w*.28,d*.26);
 var gx=cx-(px-cx),gz=cz-(pz-cz);[[0,0,.6,2.4,.6,0xd9534f],[1.5,0,2.4,.3,.6,0xf2a900],[-1.8,1.5,.2,2.2,.2,0x3b82d9],[-.2,1.5,.2,2.2,.2,0x3b82d9],[-1,1.5,2,.2,.2,0x3b82d9]].forEach(function(q){WB.add(q[2],q[3],q[4],q[5],gx+q[0],q[3]/2,gz+q[1])});
 WB.add(8,.05,6,0xd8c08a,gx,.065,gz);
 for(var i=0;i<4;i++){var bx=cx+(i<2?-1:1)*4,bz=cz+(i%2?-1:1)*(d/2-6);WB.add(2,.5,.6,0x8a5a3a,bx,.5,bz)}
 for(var i=0;i<22;i++){var x=rr(b.x0+2,b.x1-2),z=rr(b.z0+2,b.z1-2);if(Math.abs(x-cx)<3||Math.abs(z-cz)<3||Math.abs(x-px)<w*.2&&Math.abs(z-pz)<d*.2||Math.abs(x-gx)<6&&Math.abs(z-gz)<5)continue;tree(x,z,rr(.8,1.2),true)}}

