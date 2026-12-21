/* Pedestrians on sidewalks, traffic on the roads, and the rival company's red vans. */
function person(c,p){var g=new T.Group();box(.6,.9,.35,c,0,1,0,g);box(.5,.5,.5,R([0xe0b090,0xc08a60,0x8a5a3a,0xf0c8a0]),0,1.7,0,g);box(.5,.8,.3,0x2a3a5a,0,.4,0,g);(p||ROOT).add(g);return g}
function car(c,tru,p){var g=new T.Group();g.pm=[];g.pm.push(box(2,.9,4.2,c,0,.8,0,g));box(1.8,.8,2,0xbfe3f5,0,1.6,tru?.6:-.2,g);
 if(tru){box(2.02,.3,4.22,tru===2?0xffffff:0x2f7d32,0,.9,0,g);box(1.9,1,1.5,0x3b6ea5,0,1.6,1.3,g);g.pm.push(box(1.9,1.3,2.4,c,0,1.7,-.9,g))}
 [[-1,-1.4],[1,-1.4],[-1,1.4],[1,1.4]].forEach(function(w){box(.35,.8,.8,0x222222,w[0],.4,w[1],g)});(p||ROOT).add(g);return g}
var peds=[],cars=[];
function makeNpcs(){
 for(var i=0;i<20*MS;i++){var ax=Math.random()<.5,line=R(ax?ROADX:ROADZ)+(Math.random()<.5?7:-7);
  peds.push({g:person(R([0xd05a5a,0x5a8ad0,0x6fbf6f,0xd0b45a,0xaa6fd0,0xeeeeee])),a:ax?"z":"x",c:line,p:(Math.random()-.5)*340*MS,d:Math.random()<.5?1:-1,s:1.3+Math.random()})}
 for(var i=0;i<14*MS;i++){var d=Math.random()<.5?1:-1,ax=Math.random()<.5,rv=i<2;
  cars.push({g:car(rv?0xa01e1e:R([0xd9534f,0x5bc0de,0xf0ad4e,0x8e8e8e,0x7a5cc2,0xeeeeee,0x2a2a2a]),rv?2:false),a:ax?"z":"x",c:R(ax?ROADX:ROADZ),l:2.6*d,p:(Math.random()-.5)*370*MS,d:d,s:rv?10:7+Math.random()*6})}}
/* NPCs only simulate near the player (cheap even with many more) */
function npcTick(dt,fx,fz){peds.forEach(function(q){var px=q.a==="z"?q.c:q.p,pz=q.a==="z"?q.p:q.c,far=Math.hypot(px-fx,pz-fz)>140;q.g.visible=!far;if(far)return;
  q.p+=q.d*q.s*dt;if(Math.abs(q.p)>180*MS)q.d*=-1;var b=Math.abs(Math.sin(q.p*1.5))*.15;
  if(q.a==="z"){q.g.position.set(q.c,b,q.p);q.g.rotation.y=q.d>0?0:Math.PI}else{q.g.position.set(q.p,b,q.c);q.g.rotation.y=q.d>0?Math.PI/2:-Math.PI/2}});
 cars.forEach(function(q){q.p+=q.d*q.s*dt;if(Math.abs(q.p)>188*MS)q.p=-188*MS*q.d;
  var px=q.a==="x"?q.p:q.c-q.l,pz=q.a==="x"?q.c+q.l:q.p;
  /* slow down behind the player's truck */
  var dd=Math.hypot(px-fx,pz-fz);if(dd<9&&drv>=0){q.p-=q.d*q.s*dt*.9}
  q.g.visible=dd<150;if(!q.g.visible)return;
  if(q.a==="x"){q.g.position.set(q.p,0,q.c+q.l);q.g.rotation.y=q.d>0?Math.PI/2:-Math.PI/2}else{q.g.position.set(q.c-q.l,0,q.p);q.g.rotation.y=q.d>0?0:Math.PI}})}
