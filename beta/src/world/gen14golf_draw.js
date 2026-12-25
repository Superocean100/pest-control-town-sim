/* Drawing the course (split from gen14golf.js, loads after it) */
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
