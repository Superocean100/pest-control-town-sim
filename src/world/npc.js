/* Pedestrians on sidewalks, traffic on the roads, and the rival company's red vans. */
function person(c,p){var g=new T.Group();box(.6,.9,.35,c,0,1,0,g);box(.5,.5,.5,R([0xe0b090,0xc08a60,0x8a5a3a,0xf0c8a0]),0,1.7,0,g);box(.5,.8,.3,0x2a3a5a,0,.4,0,g);(p||ROOT).add(g);return g}
function car(c,tru,p){var g=new T.Group();g.pm=[];g.pm.push(box(2,.9,4.2,c,0,.8,0,g));box(1.8,.8,2,0xbfe3f5,0,1.6,tru?.6:-.2,g);
 if(tru){box(2.02,.3,4.22,tru===2?0xffffff:0x2f7d32,0,.9,0,g);box(1.9,1,1.5,0x3b6ea5,0,1.6,1.3,g);g.pm.push(box(1.9,1.3,2.4,c,0,1.7,-.9,g))}
 [[-1,-1.4],[1,-1.4],[-1,1.4],[1,1.4]].forEach(function(w){box(.35,.8,.8,0x222222,w[0],.4,w[1],g)});(p||ROOT).add(g);return g}
var peds=[],cars=[],ONEW={};
function makeNpcs(){
 for(var i=0;i<Math.round(20*MS*(1+(BLOCKS.filter(function(b){return b.t==="downtown"||b.t==="shops"||b.t==="mall"}).length/Math.max(1,BLOCKS.length))*2));i++){var ax=Math.random()<.5,line=R(ax?ROADX:ROADZ)+(Math.random()<.5?7:-7);
  peds.push({g:person(R([0xd05a5a,0x5a8ad0,0x6fbf6f,0xd0b45a,0xaa6fd0,0xeeeeee])),a:ax?"z":"x",c:line,p:(Math.random()-.5)*340*MS,d:Math.random()<.5?1:-1,s:1.3+Math.random()})}
 /* busier towns have more traffic: downtown, shops and malls add cars, and those cars favour the streets next to them */
 var busy=["downtown","shops","mall","industrial"],nb=BLOCKS.filter(function(b){return busy.indexOf(b.t)>=0}).length,dens=BLOCKS.length?nb/BLOCKS.length:0,NC=Math.round(14*MS*(1+dens*2.2));
 function wroad(ax){var L=ax?ROADX:ROADZ;if(!nb||Math.random()<.4)return R(L);var w=L.map(function(v){return 1+BLOCKS.filter(function(b){return busy.indexOf(b.t)>=0&&(ax?Math.abs(b.x0-v)<14||Math.abs(b.x1-v)<14:Math.abs(b.z0-v)<14||Math.abs(b.z1-v)<14)}).length*3}),t=w.reduce(function(a,c){return a+c},0)*Math.random();for(var i=0;i<L.length;i++){t-=w[i];if(t<=0)return L[i]}return L[0]}
 for(var i=0;i<NC;i++){var d=Math.random()<.5?1:-1,ax=Math.random()<.5,rv=i<2;
  cars.push({g:car(rv?0xa01e1e:R([0xd9534f,0x5bc0de,0xf0ad4e,0x8e8e8e,0x7a5cc2,0xeeeeee,0x2a2a2a]),rv?2:false),a:ax?"z":"x",c:wroad(ax),l:2.6*d,p:(Math.random()-.5)*370*MS,d:d,s:rv?10:7+Math.random()*6});
  var q=cars[cars.length-1],ow=ONEW[q.a+q.c];if(ow){q.d=ow;q.l=(Math.random()<.5?1:-1)*2.6}}}
/* NPCs only simulate near the player (cheap even with many more) */
function npcTick(dt,fx,fz){peds.forEach(function(q){var px=q.a==="z"?q.c:q.p,pz=q.a==="z"?q.p:q.c,far=Math.hypot(px-fx,pz-fz)>140;q.g.visible=!far;if(far)return;
  var al=q.a==="z"?pz:px,ah=((q.a==="z"?fz:fx)-al)*q.d,lt=Math.abs((q.a==="z"?fx:fz)-q.c);if(q.c0==null)q.c0=q.c;var trk=drv>=0&&Math.abs(tv)>1,ahT=trk?ah:0,wt=trk&&lt<4.5&&ahT>-2&&ahT<9;
  var tgt=q.c0;if(trk&&Math.hypot((q.a==="z"?q.c:q.p)-fx,(q.a==="z"?q.p:q.c)-fz)<7){var side=Math.sign(q.c0-(q.a==="z"?fx:fz))||1;tgt=q.c0+side*1.6}q.c+=(tgt-q.c)*Math.min(1,5*dt);
  if(!(lt<1.2&&ah>0&&ah<1.6)&&!wt)q.p+=q.d*q.s*dt;if(Math.abs(q.p)>180*MS)q.d*=-1;
  if(drv<0){var ex=fx-(q.a==="z"?q.c:q.p),ez=fz-(q.a==="z"?q.p:q.c),ed=Math.hypot(ex,ez);if(ed<.85&&ed>1e-4){pl.position.x+=ex/ed*(.85-ed)*.5;pl.position.z+=ez/ed*(.85-ed)*.5}}var b=Math.abs(Math.sin(q.p*1.5))*.15;
  if(q.a==="z"){q.g.position.set(q.c,b,q.p);q.g.rotation.y=q.d>0?0:Math.PI}else{q.g.position.set(q.p,b,q.c);q.g.rotation.y=q.d>0?Math.PI/2:-Math.PI/2}});
 /* traffic: brakes for you (walking or driving) and for the car ahead, and you can't pass through it */
 var me=npcMe(),pr=drv>=0?2.1:.5;
 cars.forEach(function(q){var al=q.a==="x"?me.x:me.z,lat=q.a==="x"?me.z:me.x,lane=q.a==="x"?q.c+q.l:q.c-q.l,ahead=(al-q.p)*q.d,want=q.s;
  if(Math.abs(lat-lane)<1.1+pr&&ahead>0&&ahead<5+pr+q.s*.6)want=ahead<3+pr?0:q.s*(ahead-3-pr)/(2+q.s*.6);
  for(var i=0;i<cars.length;i++){var o=cars[i];if(o===q||o.a!==q.a||o.c!==q.c||o.d!==q.d||o.l!==q.l)continue;var g=(o.p-q.p)*q.d;if(g>0&&g<8)want=Math.min(want,o.v||0,g<5.5?0:want)}
  var lost=q.b&&(q.st>0||q.rc);if(lost)q.v=0;else{q.v=q.v==null?q.s:q.v+(want-q.v)*Math.min(1,dt*(want<q.v?6:1.5));q.p+=q.d*q.v*dt;if(Math.abs(q.p)>188*MS){q.p=-188*MS*q.d;if(q.b)carDrop(q)}}
  var px=q.a==="x"?q.p:q.c-q.l,pz=q.a==="x"?q.c+q.l:q.p,dd=Math.hypot(px-fx,pz-fz);
  q.g.visible=dd<150;if(!q.g.visible)return;
  if(lost){var bp=q.b.getPosition();px=bp.x;pz=bp.y;q.g.position.set(px,typeof gH==="function"?gH(px,pz):0,pz);q.g.rotation.y=-q.b.getAngle()}
  else if(q.a==="x"){q.g.position.set(q.p,0,q.c+q.l);q.g.rotation.y=q.d>0?Math.PI/2:-Math.PI/2}else{q.g.position.set(q.c-q.l,0,q.p);q.g.rotation.y=q.d>0?0:Math.PI}
  if(dd<8&&!(drv>=0&&q.b))npcBump(px,pz,lost?1.4:q.a==="x"?2.1:1,lost?1.4:q.a==="x"?1:2.1,pr,me)})
 if(typeof trafficFoot==="function")trafficFoot(dt);if(typeof smokeTick==="function")smokeTick(dt);
 npcSet(me)}
/* where you are: on foot, or your truck while driving */
function npcMe(){if(drv>=0&&CO&&CO.fleet[drv]){var f=CO.fleet[drv];return {x:f.x,z:f.z,t:f}}return {x:pl.position.x,z:pl.position.z}}
function npcBump(cx,cz,hx,hz,r,me){var nx=Math.max(cx-hx,Math.min(me.x,cx+hx)),nz=Math.max(cz-hz,Math.min(me.z,cz+hz)),ex=me.x-nx,ez=me.z-nz,d=Math.hypot(ex,ez);if(d>=r)return;
 if(d<1e-4){ex=me.x-cx;ez=me.z-cz;d=Math.hypot(ex,ez)||1;var push=(Math.abs(ex)/hx>Math.abs(ez)/hz)?hx+r-Math.abs(ex):hz+r-Math.abs(ez);me.x+=ex/d*push;me.z+=ez/d*push}else{me.x+=ex/d*(r-d);me.z+=ez/d*(r-d)}
 me.hit=true}
function npcSet(me){if(me.t){if(me.hit){if(Math.abs(tv)>8){haptic("light");me.t.cond=Math.max(0,me.t.cond-.5)}tv*=.4;me.t.x=me.x;me.t.z=me.z;var g=FL[drv];if(g)g.position.set(me.x,0,me.z);pl.position.set(me.x,0,me.z)}}
 else if(me.hit){pl.position.x=me.x;pl.position.z=me.z}}
