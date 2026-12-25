/* Recorded engine and tire sounds for sports cars. CSND (src/data/carsnd_*.js) holds short clips as base64 WAV:
   CSND[carId]={idle:{w:"...",rpm:n},rev:{w:"...",rpm:n},skid:{w:"..."}}. The idle loop fades into the rev loop as the engine
   speeds up and both follow the rpm. Cars without clips, and clips that won't load, keep the normal engine note. */
var CSND=typeof CSND==="undefined"?{}:CSND,CSL={},CSW={},CSN=null,CSP={v:0,pop:0,skid:0,rr:0,ri:1,n:0};
function csBuf(ac,w,cb){var s=atob(w),n=s.length,u=new Uint8Array(n);for(var i=0;i<n;i++)u[i]=s.charCodeAt(i);var p=ac.decodeAudioData(u.buffer,cb,function(){});if(p&&p.catch)p.catch(function(){})}
/* bigger sets of clips are only fetched when one of their cars is driven for the first time */
function csFile(id){return /^car_courgette_/.test(id)?"courgette":/^car_rattler_/.test(id)?"rattler":""}
function csFetch(id){var k=csFile(id),n=Date.now();if(!k||CSND[id]||CSW[k]&&n-CSW[k]<20000)return;CSW[k]=n;var s=document.createElement("script");s.src="src/data/carsnd_"+k+".js";s.onerror=function(){s.remove()};document.head.appendChild(s)}
/* the car's clips, decoded once per audio context; null until all are ready */
function csLoad(id,ac){var q=CSL[id];if(q&&q.ac===ac)return q.n===3?q:null;q=CSL[id]={ac:ac,n:0};["idle","rev","skid"].forEach(function(k){try{csBuf(ac,CSND[id][k].w,function(b){if(!q[k]){q[k]=b;q.n++}})}catch(e){logEv("car sound "+e.message)}});return null}
function csStop(){var N=CSN;if(!N)return;CSN=null;try{var t=N.ac.currentTime;[N.m,N.gs].forEach(function(g){g.gain.setTargetAtTime(0,t,.05)});N.src.forEach(function(s){s.stop(t+.4)})}catch(e){}}
function csStart(id,B,out){var ac=B.ac,N={id:id,ac:ac,src:[]},gn=function(v,to){var g=ac.createGain();g.gain.value=v;g.connect(to);return g},pl1=function(b,to,at){var s=ac.createBufferSource();s.buffer=b;s.loop=true;s.connect(to);s.start(0,at||0);N.src.push(s);return s};
 N.f=ac.createBiquadFilter();N.f.type="lowpass";N.f.frequency.value=1200;N.m=gn(0,out);N.f.connect(N.m);N.gi=gn(1,N.f);N.gr=gn(0,N.f);N.gs=gn(0,out);N.i=pl1(B.idle,N.gi);N.r=pl1(B.rev,N.gr);N.s=pl1(B.skid,N.gs);CSN=N;return N}
/* how loud and how fast each clip plays for this rpm and throttle (kept apart from the audio so it can be tested) */
function csMix(c,D,rpm,thr,slip){var E=c.engine,x=Math.max(0,Math.min(1,(rpm-E.idleRpm*1.25)/(E.idleRpm*2))),q=Math.max(0,Math.min(1,(rpm-E.idleRpm)/(E.redlineRpm-E.idleRpm))),on=Math.max(0,Math.min(1,thr)),cl=function(v,a,b){return Math.max(a,Math.min(b,v))};
 return{gi:Math.cos(x*Math.PI/2),gr:Math.sin(x*Math.PI/2),ri:cl(rpm/D.idle.rpm,.7,2.2),rr:cl(rpm/D.rev.rpm,.45,2.4),v:(.30+.22*q)*(.5+.5*on),f:700+1500*q+4200*on*(.35+.65*q),s:cl((slip-.12)/.5,0,1)}}
(function(){var S0=tireStep;tireStep=function(h,f,thr,st,max){var r=S0(h,f,thr,st,max);if(isCar(f.t)){var a=Math.max(CARS[f.t].drive==="fwd"?0:CARR.spin,r.slipR?Math.min(1,Math.abs(r.vL)/5):0);CSP.skid+=(a-CSP.skid)*Math.min(1,(a>CSP.skid?14:7)*h)}return r};
 var E0=SFX.engine;SFX.engine=function(sp,on){var f=on&&carOn(),D=f&&(CSND[f.t]||csFetch(f.t)),X=D&&SFX.ctx(),B=X&&csLoad(f.t,X.ac);
  if(!B||OPT.engS==="smooth"){if(CSN)csStop();return E0.call(SFX,sp,on)}
  E0.call(SFX,sp,false);CARR.new=0;var N=CSN;if(!N||N.id!==f.t||N.ac!==X.ac){csStop();N=csStart(f.t,B,X.out)}
  var dyn=typeof DYN!=="undefined"&&DYN,thr=dyn?1:Math.max(0,CARR.thr),M=csMix(CARS[f.t],D,CARR.rpm,CARR.sh>0?.1:thr,dyn?0:CSP.skid),t=X.ac.currentTime,k=OPT.snd?OPT.vE/100:0;
  /* off the gas at speed it burbles: short random dips and pops */
  if(thr<.12&&CARR.rpm>CARS[f.t].engine.idleRpm*2.2){if(t>CSP.pop){CSP.pop=t+.05+Math.random()*.11;CSP.v=.55+Math.random()*.75}}else CSP.v=1;
  var set=function(p,v,c){p.setTargetAtTime(v,t,c)};set(N.m.gain,M.v*k*CSP.v,CSP.v===1?.06:.012);set(N.f.frequency,M.f,.06);set(N.gi.gain,M.gi,.05);set(N.gr.gain,M.gr,.05);set(N.i.playbackRate,M.ri,.04);set(N.r.playbackRate,M.rr,CARR.sh>0?.03:.04);set(N.gs.gain,M.s*.34*k,.05);set(N.s.playbackRate,.92+.16*M.s,.1)}
})();
