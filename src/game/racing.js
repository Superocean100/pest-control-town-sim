/* Racing: a side activity at racetracks. Stop on the start line in any truck and tap RACE.
   Speedway, kart circuit and dirt oval: 3 laps against 3 local drivers. Drift park: a 60-second drift challenge.
   The first finish on each track each day pays a small prize; after that it's for fun and best times. */
var RACE=null,RACEOK=null,RACECOL=[0x2a6fd6,0xe0b020,0x3aa04a];
function raceStart(){var T0=RACEOK;if(!T0||RACE||drv<0)return;var P=trackPath(T0),I=TRKI[T0.t],f=CO.fleet[drv],N=P.length;pathCum(T0);
 var st=pathAt(T0,T0.L-9,-2.4);f.x=st.x;f.z=st.z;f.h=st.h;tv=0;if(TB){TB.setTransform(PV(f.x,f.z),-f.h);TB.setLinearVelocity(PV(0,0));TB.setAngularVelocity(0)}
 RACE={T0:T0,mode:I.laps?"laps":"drift",laps:I.laps,t:-3.5,lap:0,pi:N-6,half:false,lapT:0,best:null,off:0,score:0,ai:[],cd:4};
 if(RACE.mode==="laps"){var tm=TRUCKS[f.t].spd,rc=isCar(f.t)?carRival(f,I):null;if(rc)tm=rc.v;[[T0.L-9,2.4],[T0.L-18,-2.4],[T0.L-18,2.4]].forEach(function(g,i){var sk=.86+i*.05+Math.random()*.04,a={s:g[0],off:g[1],v:0,sk:sk,vmax:tm*(.95+i*.05),lap:-1,g:rc?carRivalMesh(i):car(RACECOL[i],false,sc),c:rc?rc.c:6.5,ac:rc?rc.a:3.2,bk:rc?8.5:7};
   a.b=PW.createBody({type:"kinematic",position:PV(0,0)});a.b.createFixture(planck.Box(1,2.1),{filterCategoryBits:4,filterMaskBits:1,isSensor:true});RACE.ai.push(a);aiPlace(a,0)})}
 SFX.play("click");logEv("race start "+T0.t)}
function pathCum(T0){if(T0.C)return;var P=T0.P,N=P.length,c=[0];for(var i=1;i<=N;i++){var a=P[i-1],b=P[i%N];c.push(c[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}T0.C=c}
function pathAt(T0,s,off){var C=T0.C,P=T0.P,N=P.length,L=T0.L;s=((s%L)+L)%L;var lo=0,hi=N;while(hi-lo>1){var m=(lo+hi)>>1;if(C[m]<=s)lo=m;else hi=m}
 var a=P[lo],b=P[(lo+1)%N],t=(s-C[lo])/Math.max(.001,C[lo+1]-C[lo]),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,x=a[0]+dx*t,z=a[1]+dz*t;
 return {x:x-dz/l*(off||0),z:z+dx/l*(off||0),h:Math.atan2(dx,dz),i:lo}}
function aiPlace(a,dt){var p=pathAt(RACE.T0,a.s,a.off),y=0;a.g.position.set(p.x,y,p.z);a.g.rotation.y=p.h;if(a.b){a.b.setTransform(PV(p.x,p.z),-p.h);var v=a.v;a.b.setLinearVelocity(PV(Math.sin(p.h)*v,Math.cos(p.h)*v))}a.i=p.i}
function aiTick(a,dt){var T0=RACE.T0,R=T0.R,N=R.length,g=TRKI[T0.t].g,i=a.i||0,vt=a.vmax;
 for(var k=0;k<14;k++){var r=R[(i+k)%N];vt=Math.min(vt,Math.sqrt((a.c||6.5)*g*a.sk*Math.max(4,r))+k*.35)}
/* rivals can't be pushed, so a hard hit used to throw your truck off the track. They leave you room instead,
    and touching one is a soft bump: they give way sideways or drop back, and you lose a little speed. */
 var me=RACE.me,room=TRKI[T0.t].w/2-1.4,to=a.off0==null?(a.off0=a.off):a.off0,rate=2.6;
 if(me){var gap=((me.s-a.s)%T0.L+T0.L)%T0.L;if(gap>T0.L/2)gap-=T0.L;/* + you're ahead, - you're behind */var side=a.off>=me.off?1:-1,lat=Math.abs(me.off-a.off);
  if(gap>-6&&gap<18){to=me.off+side*3;if(Math.abs(to)>room)to=gap>5.5?me.off-side*3:side*room;
   if(gap>5&&lat<2.4)vt=Math.min(vt,Math.max(1,me.v-(gap<7?1.5:0)+Math.max(0,gap-7)*.6));
   if(Math.abs(gap)<5&&lat<2.4){rate=6;if(gap>0||Math.abs(to-me.off)<2.4)vt=Math.min(vt,Math.max(1,me.v-2.5));if(lat<1.9){tv*=1-Math.min(.5,.6*dt);if(!(a.bt>RACE.t)){a.bt=RACE.t+1.2;SFX.play("thud");if(typeof haptic==="function")haptic("medium")}}}}}
 a.off+=Math.max(-rate*dt,Math.min(rate*dt,to-a.off));
 a.v+=Math.max(-(me&&vt<=me.v+.1?14:a.bk||7)*dt,Math.min((a.ac||3.2)*dt,vt-a.v));var s0=a.s;a.s+=a.v*dt;if(a.s>=T0.L){a.s-=T0.L;a.lap++}aiPlace(a,dt)}
function aiProg(a){return (a.lap+1)*RACE.T0.L+a.s-RACE.T0.L}
function myProg(){var T0=RACE.T0,N=T0.P.length;pathCum(T0);return RACE.lap*T0.L+T0.C[RACE.pi]-(RACE.pi>N-12&&RACE.lap===0&&!RACE.half?T0.L:0)}
function raceTick(dt,x,z){var T0=typeof trackAtXZ==="function"?trackAtXZ(x,z):null;
 if(!RACE){RACEOK=null;if(T0){var s=trackPath(T0)[0];if(Math.hypot(x-s[0],z-s[1])<12&&Math.abs(tv)<4)RACEOK=T0}return}
 var R0=RACE,P=R0.T0.P,N=P.length,I=TRKI[R0.T0.t];R0.t+=dt;
 if(R0.t<0){if(TB){TB.setLinearVelocity(PV(0,0));TB.setAngularVelocity(0)}var c=Math.ceil(-R0.t);if(c!==R0.cd){R0.cd=c;if(c<=3){SFX.play("click");haptic("light")}}return}
 if(!R0.go){R0.go=1;R0.lapT=0;SFX.play("chime");haptic("success")}
 /* follow your progress round the track (only looking ahead, so the figure-8 crossing can't confuse it) */
 var best=1e9,bi=R0.pi;for(var k=-3;k<26;k++){var j=(R0.pi+k+N)%N,d=Math.hypot(P[j][0]-x,P[j][1]-z);if(d<best){best=d;bi=j}}
 if(best<I.w/2+9){if(bi<N/4&&R0.pi>N*3/4){if(R0.half){R0.lap++;R0.half=false;var lt=R0.lapT;R0.lapT=0;if(R0.lap>0||R0.go===1){if(R0.best==null||lt<R0.best)R0.best=lt;toast("⏱️ Lap "+R0.lap+": "+fmtT(lt))}}}
  else if(bi>N*.4&&bi<N*.6)R0.half=true;R0.pi=bi;R0.off=0}
 else{R0.off+=dt;if(R0.off>6){raceEnd("left");return}}
/* where you are on the track, for the other cars */
 (function(){var i=R0.pi,A=P[i],B=P[(i+1)%N],dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz)||1,al=((x-A[0])*dx+(z-A[1])*dz)/l;pathCum(R0.T0);
  R0.me={s:((R0.T0.C[i]+al)%R0.T0.L+R0.T0.L)%R0.T0.L,off:((x-A[0])*-dz+(z-A[1])*dx)/l,v:Math.max(0,tv)}})();
 R0.lapT+=dt;R0.ai.forEach(function(a){aiTick(a,dt)});
 if(R0.mode==="drift"&&R0.t>=60){raceEnd("done");return}
 if(R0.mode==="laps"&&R0.lap>=R0.laps){raceEnd("done");return}}
function raceDriftMult(){return RACE&&RACE.mode==="drift"&&RACE.t>0?1.5:1}
function raceDriftBank(s){if(RACE&&RACE.mode==="drift"&&RACE.t>0)RACE.score+=s}
function fmtT(t){var m=Math.floor(t/60),s=t-m*60;return m+":"+(s<10?"0":"")+s.toFixed(1)}
function racePlace(){if(!RACE||RACE.mode!=="laps")return 1;var me=myProg(),n=1;RACE.ai.forEach(function(a){if(aiProg(a)>me)n++});return n}
function raceEnd(why){var R0=RACE;if(!R0)return;var plE=racePlace();/* your place, worked out before the race is cleared */RACE=null;R0.ai.forEach(function(a){sc.remove(a.g);if(a.b&&PW)PW.destroyBody(a.b)});
 if(why!=="done"){toast(why==="left"?"🏁 Race over: you left the track":"🏁 Race cancelled");return}
 CO.races=CO.races||{};var key=R0.T0.key,rec=CO.races[key]||(CO.races[key]={best:null,wins:0,day:0}),pay=0,msg;
 if(R0.mode==="laps"){var pl0=plE,tab=[350,175,90,0],nb=R0.best!=null&&(rec.best==null||R0.best<rec.best);if(nb)rec.best=Math.round(R0.best*10)/10;
  if(pl0===1){rec.wins++;CO.stats.raceWins=(CO.stats.raceWins||0)+1}pay=tab[pl0-1]*(R0.T0.t==="speedway"?1.2:1);
  msg=["🥇 You won!","🥈 2nd place","🥉 3rd place","4th place"][pl0-1]+(R0.best!=null?" Best lap "+fmtT(R0.best)+(nb?" (track record!)":""):"")}
 else{var sc2=Math.round(R0.score+(typeof DRS!=="undefined"?DRS:0)),md=sc2>=1500?0:sc2>=800?1:sc2>=300?2:3;pay=[300,150,60,0][md];if(sc2>(rec.best||0))rec.best=sc2;
  msg=(["🥇 Gold","🥈 Silver","🥉 Bronze","No medal"][md])+": "+sc2+" drift points"}
 pay=Math.round(pay);if(pay&&rec.day===CO.day){msg+=". Prize already won here today";pay=0}
 if(pay){rec.day=CO.day;CO.money+=pay;if(typeof ledAdd==="function")ledAdd("Race prizes",pay);msg+=". Prize "+money(pay);SFX.play("cash")}else SFX.play("level");
 addXP(pay?20:8);toast("🏁 "+msg);save()}
/* the RACE button and the race heads-up */
function raceHud(){var b=document.getElementById("rcb"),h=document.getElementById("rch");if(!b||!h)return;
 if(drv<0&&RACE)raceEnd("cancel");b.style.display=drv>=0&&RACEOK&&!RACE?"block":"none";
 if(!RACE){h.style.display="none";return}h.style.display="block";var R0=RACE;
 if(R0.t<0){h.innerHTML="<b style='font-size:34px'>"+Math.ceil(-R0.t)+"</b>";return}
 if(R0.mode==="drift"){h.innerHTML="🌀 Drift challenge · "+Math.max(0,Math.ceil(60-R0.t))+"s · <b>"+Math.round(R0.score+(DRS||0))+"</b> pts <span class='sm'>(gold 1500)</span>";return}
 h.innerHTML="🏁 Lap "+Math.min(R0.laps,R0.lap+1)+"/"+R0.laps+" · <b>P"+racePlace()+"</b>/4 · "+fmtT(R0.lapT)+(R0.best!=null?" · best "+fmtT(R0.best):"")+(R0.off>1?" · <span style='color:#ff8a7a'>back on the track!</span>":"")}
