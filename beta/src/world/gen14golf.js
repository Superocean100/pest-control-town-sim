/* World version 14: real 9-hole golf courses.
   Every town and city (and most villages) has a course just outside town: 512 x 288 m, 9 holes snaking through
   4 lanes, with tee boxes, fairways, greens with flags, sand bunkers, ponds, tree lines, cart paths and a clubhouse
   with a parking lot facing town. Everything comes from the seed and the town, so a course never changes.
   The clubhouse is a client ("Golf course") whose spots cover the whole course: greens, fairways, bunkers, ponds. */
var G14ON=false,GA14=g9Apply;g9Apply=function(g){GA14(g);G14ON=g>=14};
var GOLF={},GB13=0,GSZ=[[400,240],[340,204]];
/* Courses are placed last: they keep clear of towns, highways, airports, racetracks and recreation areas, and none of
   those ever look at courses. While any of them (or a course) is being worked out, GB13>0 and courses are invisible,
   so every saved result is the same whatever order things were explored in. */
function gbWrap(fn){return function(){GB13++;try{return fn.apply(this,arguments)}finally{GB13--}}}
trkCell=gbWrap(trkCell);recCell=gbWrap(recCell);hwEdge=gbWrap(hwEdge);apCell=gbWrap(apCell);
function golfOK(tw,x0,z0,x1,z1,loose){
 /* two courses never overlap: a course keeps clear of the courses of neighbouring towns that rank higher (a seeded
    rank, so each check only ever looks "up" and always ends) */
 var S=twS(),pr=golfRank(tw),nb=[];for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)if(i||j||tw.id==='start')nb.push(twCell(tw.gx+i,tw.gz+j));if(tw.id!=='start'&&Math.abs(tw.X)<S*1.6&&Math.abs(tw.Z)<S*1.6)nb.push(startTown());
 for(var q=0;q<nb.length;q++){var o=nb[q];if(o===tw)continue;if(!o||golfRank(o)<=pr)continue;
  var G=o.id in GOLF?GOLF[o.id]:golfMake(o);if(G&&x0<G.x1+30&&x1>G.x0-30&&z0<G.z1+30&&z1>G.z0-30)return false}
 var wet=0;for(var i=0;i<=10;i++)for(var j=0;j<=6;j++){var x=x0-10+(x1-x0+20)*i/10,z=z0-10+(z1-z0+20)*j/6;
  if(Math.max(Math.abs(x),Math.abs(z))<TH+(tw.id==='start'?70:140))return false;
  var t=townAt(x,z);if(t&&TWd<.97)return false;
  var b=BIO8(x,z);if(b.l>.12&&++wet>(loose?9:3))return false;if((b.t==="mtn"&&!loose)||Math.abs(GH13(x,z))>(loose?15:4))return false;if(rvE(x,z)<10||rowD(x,z)<18)return false;
  if(apAt(x,z,24)||TC13g(x,z)||recNear(x,z,1))return false;if(typeof hwDist==="function"&&G11ON&&hwDist(x,z)<20)return false}
 return true}
function golfRank(t){return t.id==="start"?2:h2(t.gx,t.gz,wsd()+1399)}
/* the starting town gets a course too, ranked first so the others keep clear of it */
var GSTART=null;function startTown(){if(!GSTART)GSTART={id:"start",gx:0,gz:0,X:0,Z:0,R:TH+40,kind:"town",name:typeof TOWN_NAME==="string"&&TOWN_NAME?TOWN_NAME:"Town"};return GSTART}
function golfOf(tw){if(!tw||!G14ON)return null;if(tw.id in GOLF)return GOLF[tw.id];GB13++;try{return golfMake(tw)}finally{GB13--}}
function golfMake(tw){GOLF[tw.id]=null;var s=wsd()+1300,gx=tw.gx,gz=tw.gz;
 if(!(tw.kind==="town"||tw.kind==="city"||(tw.kind==="village"&&h2(gx,gz,s+1)<.6)))return null;
 var a0=Math.floor(h2(gx,gz,s+2)*16),G=null,DO=[24,90,170,260];
 for(var a=0;a<320&&!G;a++){var loose=a>=128;var ang=((a0+((a>>1)%16))%16)*Math.PI/8,rot=(a+(h2(gx,gz,s+3)<.5?0:1))%2,SZ=GSZ[a>=192?1:0],W=rot?SZ[1]:SZ[0],D=rot?SZ[0]:SZ[1],ca=Math.cos(ang),sa=Math.sin(ang);
  var dist=tw.R+24+Math.abs(ca)*W/2+Math.abs(sa)*D/2+DO[(a>>5)%4]-24,cx=tw.X+ca*dist,cz=tw.Z+sa*dist,x0=cx-W/2,z0=cz-D/2;
  if(golfOK(tw,x0,z0,x0+W,z0+D,loose))G={W:SZ[0],D:SZ[1],LN:SZ[1]/4,tw:tw,rot:rot,x0:x0,z0:z0,x1:x0+W,z1:z0+D,cx:cx,cz:cz}}
 if(!G)return null;
 /* u runs along the long side, starting at the end that faces town; v runs across */
 if(G.rot===0)G.us=tw.X<G.cx?1:-1;else G.us=tw.Z<G.cz?1:-1;G.vs=h2(gx,gz,s+4)<.5?1:-1;
 G.name=tw.name+" "+["Golf Club","Country Club","Links","Golf Course","Greens"][Math.floor(h2(gx,gz,s+5)*5)];G.id="g"+tw.id;
 golfLayout(G,s);GOLF[tw.id]=G;return G}
/* local (u along the course, v across) to world */
function gW(G,u,v){var uu=G.us>0?u:G.W-u,vv=G.vs>0?v:G.D-v;return G.rot===0?[G.x0+uu,G.z0+vv]:[G.x0+vv,G.z0+uu]}
function gL(G,x,z){var uu,vv;if(G.rot===0){uu=x-G.x0;vv=z-G.z0}else{uu=z-G.z0;vv=x-G.x0}return[G.us>0?uu:G.W-uu,G.vs>0?vv:G.D-vv]}
function golfLayout(G,s){var gx=G.tw.gx,gz=G.tw.gz,R=function(n){return h2(gx,gz,s+40+n)};
 /* 9 holes over 4 lanes that snake away from the clubhouse and back: one lane holds 3 holes, the others 2.
    The edge lanes run the full length; the middle lanes start past the clubhouse and parking lot. */
 var cnt=[3,2,2,2],k3=Math.floor(R(1)*4);cnt=[0,1,2,3].map(function(l){return l===k3?3:2}),H=[],pars=[];
 for(var l=0;l<4;l++){var dir=l%2?-1:1,uA=(l===0||l===3)?14:66,uB=G.W-12,n=cnt[l],w=[],ws=0;for(var q=0;q<n;q++){w.push(.8+R(10+l*3+q)*.4);ws+=w[q]}
  var avail=uB-uA-8-20*(n-1),u=dir>0?uA:uB;for(var q=0;q<n;q++){var L=avail*w[q]/ws,u2=u+dir*L;H.push({lane:l,ua:u,ub:u2,dir:dir});pars.push(L<115?3:L<200?4:5);u=u2+dir*20}}
 G.holes=H.map(function(h,i){var vc=G.LN/2+h.lane*G.LN,ta=vc+(R(30+i)-.5)*12,gb=vc+(R(40+i)-.5)*14,bend=(R(50+i)-.5)*18;
  var o={n:i+1,par:pars[i],tee:[h.ua+h.dir*4,ta],green:[h.ub-h.dir*6,gb],gr:[8+R(60+i)*3,6.5+R(61+i)*2],dir:h.dir,bend:bend,lane:h.lane};
  o.cup=[o.green[0]+(R(62+i)-.5)*o.gr[0]*.9,o.green[1]+(R(63+i)-.5)*o.gr[1]*.9];
  /* fairway centre line */
  var fa=o.tee[0]+h.dir*(o.par===3?Math.abs(o.green[0]-o.tee[0])*.55:18),fb=o.green[0]-h.dir*12,F=[];
  for(var k=0;k<=12;k++){var t=k/12,u=fa+(fb-fa)*t,v=ta+(gb-ta)*t+Math.sin(t*Math.PI)*bend;F.push([u,v])}
  o.fw=F;o.fwW=o.par===3?14:19+R(64+i)*5;
  /* bunkers: beside the green, sometimes one on the fairway */
  o.bk=[];var sd=R(65+i)<.5?1:-1;o.bk.push([o.green[0]-h.dir*(o.gr[0]*.2),o.green[1]+sd*(o.gr[1]+4),5,3.2]);
  if(R(66+i)<.55)o.bk.push([o.green[0]+h.dir*(o.gr[0]+3.5),o.green[1]-sd*3,3.4,4.6]);
  if(o.par>3&&R(67+i)<.6){var q=F[Math.floor(4+R(68+i)*5)];o.bk.push([q[0],q[1]+(R(69+i)<.5?1:-1)*(o.fwW/2+3),6,3])}
  return o});
 /* two ponds: one crossing a fairway, one beside a green */
 var p1=G.holes[3+Math.floor(R(80)*4)],q1=p1.fw[Math.floor(3+R(81)*4)];G.ponds=[[q1[0],q1[1],9+R(82)*4,p1.fwW/2+6]];
 var p2=G.holes[Math.floor(R(83)*9)];if(p2!==p1)G.ponds.push([p2.green[0],p2.green[1]-(p2.green[1]>G.LN*(p2.lane+.5)?-1:1)*(p2.gr[1]+13),11,7]);
 G.club={u:28,v:G.D/2};var cw=gW(G,28,G.D/2);G.club.x=cw[0];G.club.z=cw[1]}
/* which course (if any) is at x,z, with a margin */
function golfAt(x,z,m){if(!G14ON||GB13)return null;m=m||0;var S=twS(),gx=Math.floor(x/S),gz=Math.floor(z/S);
 if(Math.abs(x)<S*1.2&&Math.abs(z)<S*1.2){var G0=golfOf(startTown());if(G0&&x>=G0.x0-m&&x<G0.x1+m&&z>=G0.z0-m&&z<G0.z1+m)return G0}
 for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var t=twCell(gx+i,gz+j);if(!t)continue;var G=golfOf(t);if(G&&x>=G.x0-m&&x<G.x1+m&&z>=G.z0-m&&z<G.z1+m)return G}return null}
/* what the ball sits on */
function golfLie(G,x,z){if(!G||x<G.x0||x>=G.x1||z<G.z0||z>=G.z1)return "out";var p=gL(G,x,z),u=p[0],v=p[1];
 for(var i=0;i<G.ponds.length;i++){var P=G.ponds[i];if(Math.pow((u-P[0])/P[2],2)+Math.pow((v-P[1])/P[3],2)<1)return "water"}
 for(var h=0;h<9;h++){var H=G.holes[h];
  for(var b=0;b<H.bk.length;b++){var B=H.bk[b];if(Math.pow((u-B[0])/B[2],2)+Math.pow((v-B[1])/B[3],2)<1)return "sand"}
  if(Math.pow((u-H.green[0])/H.gr[0],2)+Math.pow((v-H.green[1])/H.gr[1],2)<1)return "green";
  if(Math.abs(u-H.tee[0])<5&&Math.abs(v-H.tee[1])<4)return "tee";
  for(var k=0;k<H.fw.length-1;k++){var a=H.fw[k],c=H.fw[k+1];if((u-a[0])*(u-c[0])<=0){var t=(u-a[0])/((c[0]-a[0])||1),vc=a[1]+(c[1]-a[1])*t;if(Math.abs(v-vc)<H.fwW/2)return "fairway"}}}
 if(u<62)return "rough";return "rough"}

/* the course's ground is level (it's shaped by the builders) */
var GH13=gH;gH=function(x,z){var h=GH13(x,z);if(!G14ON)return h;var G=golfAt(x,z,26);if(!G)return h;
 var e=Math.min(x-G.x0,G.x1-x,z-G.z0,G.z1-z);return h+(.02-h)*sstep(-26,4,e)};
/* roads stop at the course fence; lots, farms, trees and other places keep off it */
var TC13g=trackCut;trackCut=function(x,z){return TC13g(x,z)||!!golfAt(x,z,3)};
var THT13=trackHit;trackHit=function(a,b,c,d){if(THT13(a,b,c,d))return true;if(!G14ON)return false;var pts=[[a,b],[c,d],[a,d],[c,b],[(a+c)/2,(b+d)/2]];for(var i=0;i<5;i++)if(golfAt(pts[i][0],pts[i][1],4))return true;return false};
var FA13=flatAt;flatAt=function(x,z){if(!FA13(x,z))return false;return !(G14ON&&golfAt(x,z,6))};
var CTR13=ctree;ctree=function(x,z,s,pine,solid){if(G14ON&&golfAt(x,z,4))return;return CTR13(x,z,s,pine,solid)};
if(typeof landOK==="function"){var LOK13=landOK;landOK=function(x,z){return LOK13(x,z)&&!(G14ON&&golfAt(x,z,10))}}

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

/* drawing: whatever of the course lies in this chunk */
function golfPieces(G){if(G.P)return G.P;var P=[],T=[];
 function box(w,d,c,u,v,y,h){var p=gW(G,u,v),ww=G.rot===0?w:d,dd=G.rot===0?d:w;P.push([ww,h||.05,dd,c,p[0],y,p[1]])}
 function ell(u,v,a,b,c,y){/* an oval from 4 boxes */box(a*2*.72,b*2,c,u,v,y);box(a*2,b*2*.68,c,u,v,y);box(a*2*.92,b*2*.88,c,u,v,y-.002)}
 /* rough-cut border and practice area by the clubhouse */
 G.holes.forEach(function(H){
  var F=H.fw;for(var k=0;k<F.length-1;k++){var a=F[k],b=F[k+1];box(Math.abs(b[0]-a[0])+1.5,H.fwW,k%2?0x7cc24e:0x74ba48,(a[0]+b[0])/2,(a[1]+b[1])/2,.045)}
  box(9,7,0x6fb446,H.tee[0],H.tee[1],.06,.12);[-1,1].forEach(function(s){box(.4,.4,0xffffff,H.tee[0],H.tee[1]+s*2.5,.25,.35)});
  ell(H.green[0],H.green[1],H.gr[0]+1.6,H.gr[1]+1.6,0x6aae42,.05);ell(H.green[0],H.green[1],H.gr[0],H.gr[1],0x8fd45c,.065);
  box(.9,.9,0x202020,H.cup[0],H.cup[1],.07,.02);box(.12,.12,0xf4f4f4,H.cup[0],H.cup[1],1.3,2.6);box(1.1,.04,0xe03a2a,H.cup[0]+H.dir*.6,H.cup[1],2.3,.7);
  H.bk.forEach(function(B){ell(B[0],B[1],B[2],B[3],0xe9dcaa,.07)});
  /* a hole sign at each tee */
  box(.15,.15,0x5a4a3a,H.tee[0]-H.dir*6,H.tee[1]+5,.6,1.2);box(.2,1.4,0x2f5a3a,H.tee[0]-H.dir*6,H.tee[1]+5,1.35,.9);
  /* cart path from the green to the next tee */
  var nx=G.holes[H.n]||null,a=[H.green[0],H.green[1]+(H.gr[1]+5)*(H.lane%2?1:-1)],b=nx?[nx.tee[0]-nx.dir*6,nx.tee[1]-6]:[40,G.D/2];
  var n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6));for(var q=0;q<n;q++){var t=(q+.5)/n,u=a[0]+(b[0]-a[0])*t,v=a[1]+(b[1]-a[1])*t;box(6.2,2.6,0xb9b4a6,u,v,.055)}});
 G.ponds.forEach(function(Pn){ell(Pn[0],Pn[1],Pn[2]+1.2,Pn[3]+1.2,0x8a7a58,.04);ell(Pn[0],Pn[1],Pn[2],Pn[3],0x3f8fc0,.06)});
 /* parking lot and practice putting green beside the clubhouse */
 box(24,34,0x4a4a4e,12,G.D/2+36,.05);for(var i=0;i<6;i++)box(.25,5,0xf0f0f0,4+i*4,G.D/2+36,.06);
 ell(42,G.D/2-34,7,5,0x8fd45c,.06);box(.1,.1,0xf4f4f4,42,G.D/2-34,1,1.8);
 /* tree lines between lanes and round the edge */
 for(var L=0;L<=4;L++){var v=L*G.LN+(L===0?5:L===4?-5:0);for(var u=62;u<G.W-6;u+=13){var p=gW(G,u+(h2(L,u,wsd()+1351)-.5)*6,v+(h2(u,L,wsd()+1352)-.5)*5);
   var near=G.holes.some(function(H){return Math.abs(u-H.green[0])<18&&Math.abs(v-H.green[1])<20||Math.abs(u-H.tee[0])<10&&Math.abs(v-H.tee[1])<14});if(!near&&h2(u,L,wsd()+1353)<.8)T.push([p[0],p[1],(h2(L,u,wsd()+1354)<.3)])}}
 G.P=P;G.T=T;return P}
var DC13g=decorChunk;decorChunk=function(C,Rr){DC13g(C,Rr);if(!G14ON)return;var x0=C.cx*CS,z0=C.cz*CS,G=golfAt(x0+CS/2,z0+CS/2,CS);if(!G)return;
 var P=golfPieces(G);P.forEach(function(q){if(q[4]>=x0&&q[4]<x0+CS&&q[6]>=z0&&q[6]<z0+CS)WB.add(q[0],q[1],q[2],q[3],q[4],q[5],q[6])});
 G.T.forEach(function(t){if(t[0]>=x0&&t[0]<x0+CS&&t[1]>=z0&&t[1]<z0+CS)CTR13(t[0],t[1],1+h2(t[0],t[1],wsd()+1355)*.4,t[2],true)});
 var R=golfDrive(G);if(R){var P2=[[R.x0,R.z0],[R.x1,R.z1]],mx=(R.x0+R.x1)/2,mz=(R.z0+R.z1)/2;
  /* draw only the bit of the drive inside this chunk */
  var seg=[];for(var d=0;d<=R.L;d+=4){var x=R.x0+R.dx*d,z=R.z0+R.dz*d;if(x>=x0-2&&x<x0+CS+2&&z>=z0-2&&z<z0+CS+2)seg.push([x,z])}
  if(seg.length>1){bStrip(WB,seg,-3.6,3.6,.05,0x44464a);bDash(WB,seg,0,.14,.06,0xf2c230,2,2)}}
 /* the course name on a sign at the end of the drive */
 if(R){var sx=R.x1-R.dx*8+R.dz*6,sz=R.z1-R.dz*8-R.dx*6;if(sx>=x0&&sx<x0+CS&&sz>=z0&&sz<z0+CS){WB.add(.25,1.6,.25,0x5a4a3a,sx,.8,sz);WB.add(3.4,1.2,.25,0x2f5a3a,sx,1.9,sz)}}};
var BT13g=buildTown;buildTown=function(){GOLF={};GSTART=null;return BT13g.apply(this,arguments)};
/* version 14 has real courses, so the old small "golf club" lots no longer appear */
var GP13=golfP;golfP=function(cx,cz){return G14ON?0:GP13(cx,cz)};
/* the golf course only calls a company with a good name (reputation 60 or more) */
var FL13g=freeLots;freeLots=function(){var a=FL13g();if((CO.rep||0)>=60)return a;return a.filter(function(i){return !(LOTS[i]&&LOTS[i].prop==="golfcourse")})};
