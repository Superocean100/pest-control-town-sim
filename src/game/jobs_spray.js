/* Spray effects (split from jobs.js, loads after it) */
/* ---- spray effects ---- */
function part(){for(var i=0;i<PP.length;i++)if(PP[i].l<=0)return PP[i];return null}
function emit(p,s,dt){var fx=p.fx,ry=pl.rotation.y,fx0=Math.sin(ry),fz0=Math.cos(ry),ox=pl.position.x+fx0*.9+Math.cos(ry)*.35,oz=pl.position.z+fz0*.9-Math.sin(ry)*.35;
 var dx=fx0,dz=fz0,dist=1;if(s){dx=s.x-ox;dz=s.z-oz;dist=Math.max(.5,Math.hypot(dx,dz));dx/=dist;dz/=dist}
 emitT-=dt;var n=fx==="bait"||fx==="trap"?(emitT<=0?1:0):fx==="gran"?1:2;if(fx==="bait"||fx==="trap"){if(emitT<=0)emitT=.3}
 for(var i=0;i<n;i++){var q=part();if(!q)return;q.m.visible=true;q.m.material.color.setHex(fx==="steam"?0xffffff:p.c);q.st=0;
  if(fx==="spray"){q.m.position.set(ox,1.3,oz);q.v.set(dx*7+rand(),rand()*1.2,dz*7+rand());q.L=q.l=.42;q.g=2;q.gr=2;q.o=.85}
  else if(fx==="dust"){q.m.position.set(ox,1.2,oz);q.v.set(dx*3.2+rand()*2,rand()*1.5+.3,dz*3.2+rand()*2);q.L=q.l=.8;q.g=-.2;q.gr=5;q.o=.6}
  else if(fx==="fog"){q.m.position.set(ox,1.2,oz);q.v.set(dx*2.4+rand()*2,rand()+.3,dz*2.4+rand()*2);q.L=q.l=1.6;q.g=-.1;q.gr=8;q.o=.3}
  else if(fx==="steam"){q.m.position.set(ox,1.1,oz);q.v.set(dx*2.6+rand(),1.2+rand(),dz*2.6+rand());q.L=q.l=.7;q.g=-.5;q.gr=6;q.o=.5}
  else if(fx==="gran"){q.m.position.set(ox,1.3,oz);var sp=Math.min(5,dist*1.6);q.v.set(dx*sp+rand()*1.5,2.6,dz*sp+rand()*1.5);q.L=q.l=1;q.g=9;q.gr=-.4;q.o=1;q.st=1}
  else{var a=Math.random()*6.28,r=Math.random()*1.1,tx=s?s.x:ox+dx*1.5,tz=s?s.z:oz+dz*1.5;q.m.position.set(tx+Math.cos(a)*r,.18,tz+Math.sin(a)*r);q.v.set(0,0,0);q.L=q.l=fx==="trap"?2.5:1.6;q.g=0;q.gr=fx==="trap"?1.5:0;q.o=1}}}
function partTick(dt){PP.forEach(function(q){if(q.l<=0)return;q.l-=dt;if(q.l<=0){q.m.visible=false;return}
 q.m.position.addScaledVector(q.v,dt);q.v.y-=q.g*dt;if(q.st&&q.m.position.y<.15){q.m.position.y=.15;q.v.set(0,0,0)}
 var k=1-q.l/q.L,sz=Math.max(.3,1+q.gr*k);q.m.scale.set(sz,sz,sz);q.m.material.opacity=q.o*Math.min(1,q.l/q.L*1.6)})
 for(var i=DY.length-1;i>=0;i--){var d=DY[i];d.t+=dt;d.m.rotation.z=Math.min(Math.PI,d.t*8);d.m.position.y-=dt*.25;if(d.t>1.2){if(d.m.parent)d.m.parent.remove(d.m);DY.splice(i,1)}}}

