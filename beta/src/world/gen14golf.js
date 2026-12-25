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
