/* What pruning and blowing look like: a real tree with the limbs that need to go (bushes: shrubs.js). They come off one by one as you
   work: limbs fall and lie on the ground, clippings blow away. Needs trees.js for the shapes. */
var PRTREE=[["maple","birch","beech","elm"],["oak","maple","elm","hackberry","sweetgum","sycamore","tulip"],["liveoak","oak","sweetgum","magnolia"]];
function pieceMesh(g,fn){var B=new Batch();fn(B);var m=B.mesh(g);return m}
function crownOf(id){var Q=TREES[id],r=0,lo=99,hi=0;(Q.v?Q.v.map(function(v){return[0,v[0]+v[2]/2,0,v[1],v[2]/2,v[1]]}):Q.b).forEach(function(b){r=Math.max(r,Math.hypot(b[0],b[2])+Math.max(b[3],b[5]));lo=Math.min(lo,b[1]-b[4]);hi=Math.max(hi,b[1]+b[4])});return{r:r,lo:lo,hi:hi}}
var TLpr=taskLook;taskLook=function(s,P,g){var p=s.p,i,sn=sn17();if(p!=="blow"&&P.task!=="prune")return TLpr.apply(this,arguments);
 var r=mulberry(Math.floor(h2(Math.round(s.x*8),Math.round(s.z*8),77)*4294967296)),win=sn===3;s.cut=[];s.cutn=0;
 function piece(x,y,z,fn,o){var m=pieceMesh(g,fn);m.position.set(x,y,z);s.cut.push(Object.assign({m:m,v:0,on:0},o||{}));return m}
 if(P.task==="prune"){var A=PRTREE[region17(s.x,s.z)],id=s.it.sp&&TREES[s.it.sp]?s.it.sp:A[Math.floor(r()*A.length)],Z=p==="creduce"||p==="cthin"?1.25:1.1,C=crownOf(id),bark=TREES[id].t,q=TREES[id],lf=q.v?(q.cs?q.cs[Math.min(sn,2)]:q.c):q.k==="e"?q.c[1]:sn===2?q.c[2][0]:q.c[Math.min(sn,1)],bare=win&&q.k==="d";
  pieceMesh(g,function(B){drawTree(B,id,0,0,0,Z,r,sn)});
  var limb=function(l,dead){return function(B){B.limb([0,0,0],[l,.25,0],.13,dead?0x9a8a78:bark,.05);B.limb([l*.5,.12,0],[l*.8,.45,.25],.06,dead?0x9a8a78:bark,.02);B.limb([l*.6,.15,0],[l*.95,.1,-.3],.06,dead?0x9a8a78:bark,.02);if(!dead&&!bare){B.blob(l,.3,0,.42,.32,.4,lf,1);B.blob(l*.75,.42,.25,.28,.22,.28,lf,2)}}};
  var n=p==="cclean"?6:p==="craise"?5:p==="cthin"?8:6;for(i=0;i<n;i++){var a=i/n*6.283+r()*.5,m;
   if(p==="cclean")m=piece(Math.cos(a)*C.r*.62*Z,(C.lo+(C.hi-C.lo)*(.25+r()*.5))*Z,Math.sin(a)*C.r*.62*Z,limb(1+r()*.4,1));
   else if(p==="craise")m=piece(Math.cos(a)*.15,(Math.min(C.lo,2.2)*.62+r()*.25)*Z,Math.sin(a)*.15,limb(1.15+r()*.3));
   else if(p==="cthin")m=piece(Math.cos(a)*C.r*.7*Z,(C.lo+(C.hi-C.lo)*(.2+r()*.7))*Z,Math.sin(a)*C.r*.7*Z,limb(.8+r()*.4));
   else m=piece(Math.cos(a)*.35*Z,(C.hi-.35)*Z,Math.sin(a)*.35*Z,function(B){B.limb([0,0,0],[.3,1.2+r()*.5,0],.12,bark,.04);if(!bare){B.blob(.3,1.2,0,.45,.5,.45,lf,1);B.blob(.15,.7,.1,.34,.3,.34,lf,2)}});m.rotation.y=-a}}
 else for(i=0;i<9;i++){var a3=r()*6.28,d=.3+r()*1;piece(Math.cos(a3)*d,.13,Math.sin(a3)*d,function(B){for(var j=0;j<6;j++)B.add(.05+r()*.12,.02,.04+r()*.08,sn===2&&j%2?[0xd07a2a,0xb8402a,0xe0b030][j%3]:j%2?0x8fc060:0x6aa040,(r()-.5)*.7,r()*.03,(r()-.5)*.7)},{bl:1})}};
/* take the next pieces off as the work goes on */
function cutStep(s){if(!s.cut)return;var n=Math.min(s.cut.length,Math.floor(Math.min(1,s.prog)*s.cut.length+.001));while(s.cutn<n){var q=s.cut[s.cutn++];q.on=1;PRFALL.push({q:q,s:s,t:0});if(!q.bl){SFX.play(q.sm?"click":"thunk");for(var i=0;i<(q.sm?2:5);i++){var u=part();if(!u)break;u.m.visible=true;u.m.material.color.setHex(i%2?0xc8a878:0x6aa040);u.m.position.set(s.x+q.m.position.x,q.m.position.y+(s.g.position.y||0),s.z+q.m.position.z);u.v.set((Math.random()-.5)*2,Math.random(),(Math.random()-.5)*2);u.st=1;u.L=u.l=.6;u.g=6;u.gr=0;u.o=1}}}}
var PRFALL=[];
var LTpr=landTreat;landTreat=function(near,cu,dt){var r=LTpr.apply(this,arguments);if(r)cutStep(near);return r};
var LKpr=landTick;landTick=function(dt){var r=LKpr.apply(this,arguments);for(var i=PRFALL.length-1;i>=0;i--){var F=PRFALL[i],q=F.q,m=q.m;F.t+=dt;if(!m.parent||F.t>4){PRFALL.splice(i,1);continue}
  if(q.bl){var a=pl.rotation.y;m.position.x+=Math.sin(a)*dt*3;m.position.z+=Math.cos(a)*dt*3;m.scale.multiplyScalar(Math.max(0,1-dt*2.5));if(F.t>1)m.visible=false;continue}
  q.v+=9.8*dt;m.position.y-=q.v*dt;m.rotation.z+=(q.sm?3:1.1)*dt*(m.position.y>.3?1:0);if(m.position.y<(q.sm?.1:.18)){m.position.y=q.sm?.1:.18;m.rotation.z=q.sm?m.rotation.z:.05;PRFALL.splice(i,1);if(!q.sm)haptic("light")}}return r};
