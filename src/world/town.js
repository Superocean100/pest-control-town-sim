/* Procedural town. Every company gets its own seed, so its town is random but always the same when you come back.
   Roads form an uneven grid; each block becomes a neighborhood type (suburb, poor, rich, downtown, industrial,
   park, mall, HQ, supply) and is filled with lots that have yards, lawns, rock beds, driveways and fences. */
var SUPS=[],SUPLS=[],BL=[],LOTS=[],SIGNS=[],LAWNS={},BLOCKS=[],ROADX=[],ROADZ=[],LAMPS=[],HQ=null,SUP=null,HQM=[0,0],SUPM=[0,0],TOWN_SEED=0,TOWN_NAME="",WB,GB,POOLM=null,RN=Math.random;
function rr(a,b){return a+RN()*(b-a)}
function rpick(a){return a[Math.floor(RN()*a.length)]}
function wpick(o){var t=0,k;for(k in o)t+=o[k];var r=RN()*t;for(k in o){r-=o[k];if(r<=0)return k}return k}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(RN()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* local (building) coordinates -> world */
function lw(L,dx,dz){return[L.x+dx*L.f,L.z+dz*L.f]}
function lotDoor(L){return lw(L,0,PROP[L.prop].fl[1]/2+3)}
function lotSites(L){return (L.u?L.u.sites:PROP[L.prop].sites).map(function(s){var p=lw(L,s[1],s[2]);return[s[0],p[0],p[1],s[3],s[4]||0]})}
function rectPt(r,m){m=m||.8;return[r.x+(Math.random()-.5)*r.w*m,r.z+(Math.random()-.5)*r.d*m]}
function zonePos(L,k){var P=PROP[L.prop],hw=P.fl[0]/2,hd=P.fl[1]/2;
 if(k==="lawnpre"&&L.lawn)return[L.lawn.x-L.lawn.w/4,L.lawn.z];
 if(k==="feed"&&L.lawn)return[L.lawn.x+L.lawn.w/4,L.lawn.z];
 if(k==="rockpre"&&L.rocks&&L.rocks.length)return[L.rocks[0].x,L.rocks[0].z+1.2*L.f];
 if(k==="trench")return lw(L,hw+1.8,-hd+2.5);
 return lw(L,-hw-1.8,hd-1.5)}
function yardPt(L){if(L.lawn&&Math.random()<.7)return rectPt(L.lawn);var P=PROP[L.prop];return lw(L,(Math.random()-.5)*P.fl[0],-P.fl[1]/2-1.6)}
function lotW(k,f){var P=PROP[k];if(k==="hq")return 34;return P.fl[0]+8+(P.drive?5:0)}
function lotLeft(k,f){var P=PROP[k];if(k==="hq")return 17;return P.fl[0]/2+4+(f<0&&P.drive?5:0)}
function lotD(k){var P=PROP[k];return P.fl[1]+P.yd+3}
var BCOL={suburb:0x86b86a,poor:0x8f9a6a,rich:0x7fc46a,downtown:0x9d9d98,industrial:0x8d8d86,park:0x5fa04a,shops:0xa8a49a,mall:0xa8a49a,hq:0x9aa6b0,supply:0x9aa6b0};
var BTYPES={poor:{shack:3,house:1},suburb:{house:4,shack:1},rich:{mansion:3,house:1},downtown:{restaurant:3,tower:2},industrial:{warehouse:3,depot:1},
 hq:{house:3,shack:1},supply:{restaurant:2,house:1,tower:1},mall:{restaurant:2,tower:2}};

function clearTown(){sc.remove(ROOT);for(var pk in PROP)if(pk.indexOf("~")>0)delete PROP[pk];VARN=0;if(typeof PFL!=="undefined"){PFL=0;if(pl)pl.position.y=0}
 ROOT.traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose();if(o.material&&o.material.own)o.material.dispose()});
 ROOT=new T.Group();sc.add(ROOT);BL=[];LOTS=[];SIGNS=[];LAWNS={};BLOCKS=[];ROADX=[];ROADZ=[];LAMPS=[];CL=[];DOORS=[];CHK={};LOTI=[];peds=[];cars=[];SUPS=[];SUPLS=[];STORES=[];BASEL=[];BASESIGN=[];SHOPBS=[];if(typeof TW!=="undefined"){TW.forEach(function(w){sc.remove(w.g)});TW=[]}}

function tree(x,z,s,solid){s=s||1;var tc=rpick([0x2f8a3a,0x3a9a45,0x2a7a35,0x4a8a3a]);
 if(RN()<.25){WB.add(.4*s,1.6*s,.4*s,0x6a4a2a,x,.8*s,z);WB.add(2*s,1.6*s,2*s,0x2a6a3a,x,2.2*s,z);WB.add(1.4*s,1.4*s,1.4*s,0x2a6a3a,x,3.4*s,z);WB.add(.8*s,1*s,.8*s,0x2a6a3a,x,4.4*s,z)}
 else{WB.add(.5*s,2*s,.5*s,0x7a5230,x,1*s,z);WB.add(2.6*s,2*s,2.6*s,tc,x,3*s,z);WB.add(1.6*s,1.6*s,1.6*s,tc,x,4.6*s,z)}
 if(solid)col(x,z,.6*s,.6*s)}
function bush(x,z){WB.add(.9,.7,.9,rpick([0x3f8a3a,0x4f9a40,0x5aa04a]),x,.45,z)}
function carBox(x,z,c,rot){var a=rot?4.2:2,b=rot?2:4.2;WB.add(a,.9,b,c,x,.8,z);WB.add(rot?2:1.8,.8,rot?1.8:2,0xbfe3f5,x,1.6,z);col(x,z,a,b)}

function placeLot(key,x,z,f,blk){var BK=PROP[key].base||key,P=PROP[key],W=P.fl[0],D=P.fl[1],hw=W/2,hd=D/2,yd=P.yd,g=P.gap||3,
 wc=rpick(WALLC[BK]),rc=rpick(ROOFC[BK]),bi=BL.length,b=buildProp(key,x,z,f,wc,rc);BL.push(b);
 var L0={x:x,z:z,f:f,bi:bi,prop:key,dn:blk.name,bt:blk.t,wc:wc,lawn:null,rocks:[],h0:55+Math.round(RN()*35)};
 function lc(cx,cz,w,d){var p=lw(L0,cx,cz);return{x:p[0],z:p[1],w:w,d:d}}
 function add(cx,cz,w,h,d,c,y,solid){var p=lw(L0,cx,cz);WB.add(w,h,d,c,p[0],y==null?h/2:y,p[1]);if(solid)col(p[0],p[1],w,d)}
 var res=(BK==="shack"||BK==="house"||BK==="mansion")&&!P.tight;/* tight town lots (version 9) have no side fences */
 if(P.pave){var pw=key==="hq"?34:W+4;add(0,hd+yd/2+.3,pw,.05,yd-.6,0x56585c,.075);L0.pave=lc(0,hd+yd/2+.3,pw,yd-.6);
  if(key==="hq"){for(var i=0;i<5;i++){add(-14+7*i,hd+9.5,.25,.06,6,0xeeeeee,.1);add(-14+7*i,hd+17.5,.25,.06,6,0xeeeeee,.1)}}
  else for(var i=0;i<Math.floor(pw/5);i++)add(-pw/2+2.5+i*5,hd+yd/2+.5,.25,.06,4,0xeeeeee,.1);
  if(key==="restaurant"){[-6,6].forEach(function(px){add(px,hd+2.5,.15,2.2,.15,0x666666);add(px,hd+2.5,2.6,.2,2.6,rpick([0xd9534f,0x3b82d9,0xf2a900]),2.3)})}
  if(key==="mall"){[-15,15].forEach(function(px){add(px,hd+1.6,7,.45,2,0x8a7a6a);add(px-2,hd+1.6,1,.9,1,0x3f8a3a);add(px+2,hd+1.6,1,.9,1,0x3f8a3a)});
   for(var i=0;i<4;i++)if(RN()<.7)(function(){var p=lw(L0,-18+i*12,hd+8);carBox(p[0],p[1],rpick([0xd9534f,0x5bc0de,0xf0ad4e,0x8e8e8e,0x333333]))})()}}
 if(P.drive){var dr=lc(hw+3.2,hd+yd/2,3.4,yd);L0.pave=dr;WB.add(dr.w,.06,dr.d,0xb8b4aa,dr.x,.08,dr.z);
  if(RN()<.6){var cp=lw(L0,hw+3.2,hd+yd/2+.5);carBox(cp[0],cp[1],rpick([0xd9534f,0x5bc0de,0xf0ad4e,0x8e8e8e,0x7a5cc2,0x222222,0xeeeeee]))}
  add(hw+5.6,hd+yd-.8,.15,1.1,.15,0x555555);add(hw+5.6,hd+yd-.8,.5,.4,.8,rpick([0x333333,0x2f5d9a,0xaa3333]),1.2)}
 if(P.lawn){var x0=P.pool?-1:-hw-3,x1=P.drive?hw+1.3:hw+3;L0.lawn=lc((x0+x1)/2,hd+2.6+(yd-3.6)/2,x1-x0,yd-3.6);
  WB.add(1.6,.1,yd-2.6,0xcfc6b0,lw(L0,0,0)[0],.085,lw(L0,0,hd+1.3+(yd-2.6)/2)[1]);/* front path */
  if(RN()<.7){var tp=lw(L0,x1-1.8,hd+yd-2);tree(tp[0],tp[1],.8,true)}}
 if(P.pool){var pp=lc(-hw/2-1.5,hd+yd/2+.5,8,5);WB.add(8.6,.1,5.6,0xe8e4d8,pp.x,.08,pp.z);WB.add(8,.14,5,0x3fa9e0,pp.x,.1,pp.z)}
 if(P.rock){var a=-hw+.6,bb=-g/2-.5,c2=g/2+.5,d2=hw-.6;[[a,bb],[c2,d2]].forEach(function(s){if(s[1]-s[0]<1.5)return;var r=lc((s[0]+s[1])/2,hd+1.3,s[1]-s[0],1.8);L0.rocks.push(r);
   WB.add(r.w,.12,r.d,bedMulch(r)?0x5a3a24:0x9a9184,r.x,.1,r.z);WB.add(r.w+.2,.2,.15,0x7a7068,r.x,.12,r.z+.95*f);
   for(var i=0;i<Math.floor(r.w/1.6);i++){var px=r.x-r.w/2+.8+i*1.6;if(RN()<.5)bush(px,r.z);else WB.add(.4,.25,.35,0xb0a898,px,.25,r.z+(RN()-.5))}})}
 if(res){var fc=rpick([0xf4f1ea,0x9a7a52,0x7a6a5a]),xl=-lotLeft(key,1)+.4,xr=P.fl[0]/2+4+(P.drive?5:0)-.4,zb=-hd-2.9,zf=hd+.6,len=zf-zb;
  [xl,xr].forEach(function(px){add(px,zb+len/2,.15,.9,len,fc,.45,true)});add((xl+xr)/2,zb,xr-xl,.9,.15,fc,.45,true);
  if(RN()<.5){var sp=lw(L0,(xl+xr)/2+rr(-3,3),zb+1.6);WB.add(2.2,1.8,1.6,rpick([0x8a6a4a,0x6a7a8a]),sp[0],.9,sp[1]);col(sp[0],sp[1],2.2,1.6)}
  if(RN()<.5){var tp2=lw(L0,xl+2,zb+1.8);tree(tp2[0],tp2[1],.7,true)}}
 if(BK==="shack"&&RN()<.7){add(hw+1.4,hd+1.5,.6,.9,.6,0x3a5a3a,null,true);add(-hw-1.2,-hd-1,.7,.9,.7,0x5a5a5a,null,true)}
 if(key==="warehouse"){add(-hw-2.5,0,3.6,2.6,9,rpick([0xb33a3a,0x3a6ab3,0xe0e0e0]),null,true)}
 if(key==="hq"){HQ=L0;HQM=lw(L0,0,4)}
 if(key==="supply"){SUP=L0;SUPM=lw(L0,0,3);SUPS.push(SUPM);SUPLS.push(L0)}
 if(P.units)P.units.forEach(function(u,ui){var o={};for(var k in L0)o[k]=L0[k];o.u=u;o.ui=ui;o.lawn=null;o.rocks=[];LOTS.push(o)});
 else if(P.sites.length){L0.u=null;L0.ui=0;LOTS.push(L0)}
 return L0}

function filler(k,x,z,w,d,f){if(k==="tower"){var h=rr(12,30),c=rpick([0xc9b99a,0xa9b7c2,0xd4a373,0x9aa38a,0xb0b0b8]);WB.add(w,h,d,c,x,h/2,z);col(x,z,w,d);
  for(var y=3;y<h-1;y+=3.2)[-1,1].forEach(function(s){GB.add(w*.8,1.3,.1,0xbfe3f5,x,y,z+s*(d/2+.06))});WB.add(w*.5,1,d*.5,0x777777,x,h+.5,z)}
 else{for(var i=0;i<3;i++){var c=rpick([0xb33a3a,0x3a6ab3,0x3a9a5a,0xd09a3a]);WB.add(Math.min(w,12),2.6,2.5,c,x,1.3+(i===2?2.6:0),z-d/4+(i%2)*2.8);}col(x,z,Math.min(w,12),6)}}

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

/* opt: {ms: map size 1-3, gen: 1 = the original generator (old saves), 2 = more property types} */
function buildTown(seed,opt){opt=opt||{};MS=opt.ms||1;GEN=opt.gen||1;LIM=196+(MS-1)*200+(GEN>=3?32:0);TH=Math.ceil((200*MS+40)/64)*64;RING=TH+256;if(GEN>=4)LIM=GEN>=5?1e9:RING-3;clearTown();TOWN_SEED=seed;RN=mulberry(seed);WB=new Batch();GB=new Batch();HQ=SUP=SHOPB=null;
 var GS=GEN>=4?2*TH:440*MS+(GEN>=3?80:0),gr=new T.Mesh(new T.PlaneGeometry(GS,GS),mat(0x5f9e4a));gr.rotation.x=-Math.PI/2;ROOT.add(gr);
 function lines(){var n=RN()<.5?4:5;if(MS>1)n=Math.round((n-1)*MS)+1;var a=[],sp=340*MS/(n-1);for(var i=0;i<n;i++)a.push(Math.round(-170*MS+i*sp+(i>0&&i<n-1?rr(-9,9):0)));return a}
 ROADX=lines();ROADZ=lines();MIDX=ROADX[Math.floor(ROADX.length/2)];MIDZ=ROADZ[Math.floor(ROADZ.length/2)];
 var dn=shuffle(DN1.slice());TOWN_NAME=rpick(DN1)+" "+rpick(TOWNN);
 for(var i=0;i<ROADX.length-1;i++)for(var j=0;j<ROADZ.length-1;j++)BLOCKS.push({x0:ROADX[i]+8.5,x1:ROADX[i+1]-8.5,z0:ROADZ[j]+8.5,z1:ROADZ[j+1]-8.5});
 shuffle(BLOCKS);BLOCKS[0].t="hq";for(var si=1;si<=MS;si++)BLOCKS[si].t="supply";/* one Supply Store per map size step */
 var mi=BLOCKS.findIndex(function(b,i){return i>MS&&b.x1-b.x0>=56&&(b.z1-b.z0)*.62>=41});if(mi>0)BLOCKS[mi].t="mall";
 var parks=MS===1?(BLOCKS.length>12?2:1):MS*2;BLOCKS.forEach(function(b){if(b.t)return;if(parks>0){b.t="park";parks--;return}b.t=wpick(GEN>=2?DTYPES2:{suburb:3,poor:2,rich:2,downtown:2,industrial:1.5})});
 BLOCKS.forEach(function(b,i){b.name=dn[i%dn.length]+" "+rpick(DN2[b.t]);WB.add(b.x1-b.x0+3,.04,b.z1-b.z0+3,BCOL[b.t],(b.x0+b.x1)/2,.02,(b.z0+b.z1)/2)});
 /* roads, sidewalks, crosswalks, lane dashes, lamps */
 var E=-170*MS-16,F=170*MS+16;
 function segs(a){var s=[E].concat(a,[F]),o=[];for(var i=0;i<s.length-1;i++)o.push([s[i]+(i>0?8:0),s[i+1]-(i<s.length-2?8:0)]);return o}
 ROADX.forEach(function(v){WB.add(10,.1,F-E,0x44464a,v,.06,0);segs(ROADZ).forEach(function(sg,si){var L=sg[1]-sg[0],m=(sg[0]+sg[1])/2;
  [-6.5,6.5].forEach(function(o){WB.add(3,.14,L,0xbdb8aa,v+o,.08,m)});for(var z=sg[0]+3;z<sg[1]-2;z+=7)WB.add(.25,.11,3,0xeeeecc,v,.065,z);
  for(var z=sg[0]+10,k=0;z<sg[1]-6;z+=34,k++)lamp(v+(k%2?7.2:-7.2),z,k%2?-1:1,0)})});
 ROADZ.forEach(function(v){WB.add(F-E,.1,10,0x44464a,0,.062,v);segs(ROADX).forEach(function(sg){var L=sg[1]-sg[0],m=(sg[0]+sg[1])/2;
  [-6.5,6.5].forEach(function(o){WB.add(L,.14,3,0xbdb8aa,m,.081,v+o)});for(var x=sg[0]+3;x<sg[1]-2;x+=7)WB.add(3,.11,.25,0xeeeecc,x,.066,v);
  for(var x=sg[0]+10,k=0;x<sg[1]-6;x+=34,k++)lamp(x,v+(k%2?7.2:-7.2),0,k%2?-1:1)})});
 if(GEN>=4){/* the middle streets run on out of town as highways */[[E,-TH],[F,TH]].forEach(function(s){var a=Math.min(s[0],s[1]),b=Math.max(s[0],s[1]),L=b-a,m=(a+b)/2;
  WB.add(10,.1,L,0x44464a,MIDX,.06,m);WB.add(L,.1,10,0x44464a,m,.062,MIDZ);for(var t=a+2;t<b-1;t+=4){WB.add(.14,.11,2,0xf2c230,MIDX-.2,.065,t);WB.add(.14,.11,2,0xf2c230,MIDX+.2,.065,t);WB.add(2,.11,.14,0xf2c230,t,.066,MIDZ-.2);WB.add(2,.11,.14,0xf2c230,t,.066,MIDZ+.2)}})}
 ROADX.forEach(function(x){ROADZ.forEach(function(z){for(var i=-2;i<=2;i++){WB.add(.9,.12,2.4,0xf4f4f4,x+i*1.8,.07,z-9.2);WB.add(.9,.12,2.4,0xf4f4f4,x+i*1.8,.07,z+9.2);
  WB.add(2.4,.12,.9,0xf4f4f4,x-9.2,.07,z+i*1.8);WB.add(2.4,.12,.9,0xf4f4f4,x+9.2,.07,z+i*1.8)}})});
 function lamp(x,z,ax,az){WB.add(.25,4.6,.25,0x4a4a4a,x,2.3,z);WB.add(.15+Math.abs(ax)*1.2,.15,.15+Math.abs(az)*1.2,0x4a4a4a,x+ax*.6,4.6,z+az*.6);
  GB.add(.7,.25,.7,0xfff3c0,x+ax*1.2,4.5,z+az*1.2);col(x,z,.4,.4);LAMPS.push([x+ax*1.2,z+az*1.2])}
 /* fill blocks */
 BLOCKS.forEach(function(b){var D=b.z1-b.z0;if(MS>1&&WB.p.length>4e5){WB.mesh(ROOT);WB=new Batch()}/* big maps: split into chunks the GPU can skip when off screen */
  if(b.t==="park"){if(SHOPBS.length<MS){/* the first park becomes the shopping district. park() still runs (into a throwaway batch) so the
    random numbers, and so every lot after it, stay exactly the same as before: older saves keep their town */
    var wb=WB,cl=CL.length;WB=new Batch();WB.junk=1;park(b);WB=wb;CL.length=cl;SHOPB=b;SHOPBS.push(b);buildShops(b);return}if(GEN>=2&&parkLot(b))return;park(b);return}
  var ft=b.t==="hq"||b.t==="supply"||b.t==="mall"?b.t:null,fd=ft?Math.max(D*.62,lotD(ft)+1):D/2-.5,bd=ft?D-fd-1:D/2-.5;
  fillRow(b,true,fd,ft);fillRow(b,false,bd,null);
  for(var i=0;i<10;i++){var x=rr(b.x0+2,b.x1-2),z=rr(b.z0+2,b.z1-2),ok=true;for(var k=0;ok&&k<CL.length;k++){var c=CL[k];if(Math.abs(x-c[0])<c[2]+2.5&&Math.abs(z-c[1])<c[3]+2.5)ok=false}
   LOTS.forEach(function(L){if(Math.abs(x-L.x)<PROP[L.prop].fl[0]/2+6&&Math.abs(z-L.z)<PROP[L.prop].fl[1]/2+PROP[L.prop].yd+2)ok=false});if(ok)tree(x,z,rr(.8,1.2),true)}});
 buildDumps();
 /* one-way streets (new worlds): one north-south and one east-west street, never the highways */
 ONEW={};if(GEN>=4){var ox=ROADX.filter(function(v){return v!==MIDX}),oz=ROADZ.filter(function(v){return v!==MIDZ});
  [[ox,"z"],[oz,"x"]].forEach(function(q){if(!q[0].length)return;var v=rpick(q[0]),d=RN()<.5?1:-1;ONEW[q[1]+v]=d;
   for(var t=-170*MS;t<170*MS;t+=17){if((q[1]==="z"?ROADZ:ROADX).some(function(w){return Math.abs(w-t)<13}))continue;[-2.6,2.6].forEach(function(o){
    if(q[1]==="z"){WB.add(.35,.11,2.4,0xf4f4f4,v+o,.068,t);WB.add(1.3,.11,.45,0xf4f4f4,v+o,.068,t+d*1.4);WB.add(.7,.11,.4,0xf4f4f4,v+o,.068,t+d*1.8)}
    else{WB.add(2.4,.11,.35,0xf4f4f4,t,.068,v+o);WB.add(.45,.11,1.3,0xf4f4f4,t+d*1.4,.068,v+o);WB.add(.4,.11,.7,0xf4f4f4,t+d*1.8,.068,v+o)}})}
   (q[1]==="z"?ROADZ:ROADX).forEach(function(w){[-1,1].forEach(function(sd){var sx=q[1]==="z"?v+sd*6.2:w+sd*10.5,sz=q[1]==="z"?w+sd*10.5:v+sd*6.2;
    WB.add(.12,2.4,.12,0x555555,sx,1.2,sz);WB.add(q[1]==="z"?.08:1.5,.5,q[1]==="z"?1.5:.08,0x111111,sx,2.3,sz);WB.add(q[1]==="z"?.1:.9,.12,q[1]==="z"?.9:.1,0xffffff,sx,2.3,sz)})})})}
 /* forest edge */
 if(GEN>=4){for(var x=-TH+4;x<=TH-4;x+=11)for(var z=-TH+4;z<=TH-4;z+=11){if(Math.abs(x)<180*MS&&Math.abs(z)<180*MS)continue;var tx=x+rr(-3,3),tz=z+rr(-3,3);
   if(Math.abs(tx-MIDX)<11||Math.abs(tz-MIDZ)<11||DUMPS.some(function(d){return Math.abs(tx-d.m[0])<19&&Math.abs(tz-d.m[1])<19})||RN()<.35)continue;tree(tx,tz,rr(.9,1.5),true)}}
 else for(var x=-198*MS;x<=198*MS;x+=8)for(var z=-198*MS;z<=198*MS;z+=8){if(Math.abs(x)<180*MS&&Math.abs(z)<180*MS)continue;tree(x+rr(-3,3),z+rr(-3,3),rr(.9,1.5),true)}
 WB.mesh(ROOT);GB.mesh(ROOT,GMAT);
 /* lawns (own material so their color can show lawn health) */
 LOTS.forEach(function(L,i){if(!L.lawn)return;var m=new T.Mesh(BG,new T.MeshLambertMaterial({color:0x4fa83a,flatShading:true}));m.material.own=1;m.scale.set(L.lawn.w,.06,L.lawn.d);m.position.set(L.lawn.x,.1,L.lawn.z);ROOT.add(m);LAWNS[i]=m});
 /* customer signs */
 var SP=new Batch();
 LOTS.forEach(function(L){var P=PROP[L.prop],hd=P.fl[1]/2,p=lw(L,L.u?(L.ui-1.5)*3.2:-P.fl[0]/2-2,hd+P.yd-1);SP.add(.15,2,.15,0x555555,p[0],1,p[1]);
  var S=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x9a9a9a}));S.material.own=1;S.scale.set(1.2,.7,.1);S.position.set(p[0],2,p[1]);ROOT.add(S);SIGNS.push(S)});SP.mesh(ROOT);
 /* light pools under street lamps (one mesh, faded in at night) */
 var pos=[],seg=12;LAMPS.forEach(function(l){var r=4.6;for(var s=0;s<seg;s++){var a0=s/seg*6.283,a1=(s+1)/seg*6.283;pos.push(l[0],.2,l[1],l[0]+Math.cos(a1)*r,.2,l[1]+Math.sin(a1)*r,l[0]+Math.cos(a0)*r,.2,l[1]+Math.sin(a0)*r)}});
 var pg=new T.BufferGeometry();pg.setAttribute("position",new T.Float32BufferAttribute(pos,3));
 POOLM=new T.Mesh(pg,new T.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));POOLM.material.own=1;ROOT.add(POOLM);
 if(!HQ||!SUP){logEv("town retry "+seed);buildTown(seed+1,opt);return}
 countryInit();makeNpcs();RN=Math.random;logEv("town "+seed+" "+TOWN_NAME+" lots "+LOTS.length+" blocks "+BLOCKS.length+" colliders "+CL.length)}
/* Parking spaces at HQ for the fleet */
function slot(i){var hd=PROP.hq.fl[1]/2;return lw(HQ,-10.5+7*(i%4),hd+6+8*Math.floor(i/4))}
function slotH(){return HQ.f>0?0:Math.PI}
