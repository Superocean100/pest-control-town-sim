/* New land on a second core. The first time you got near a new area the game had to work out its highways, racetracks,
   airports, golf courses and truck dealers all at once, which could freeze the screen for seconds. Now
   src/world/landworker.js (a Web Worker) works out the land ahead of you with the same world files and sends over what it
   learned, so the game finds the answers waiting. Whatever isn't ready yet, or if this browser can't do it, the game works
   out itself exactly as before. Nothing here changes what the world looks like, and nothing the game already knows is replaced. */
var LAH={w:null,ok:false,dead:false,world:0,ready:0,done:{},busy:0,key:"",ex:null,exs:"",got:0,x:0,z:0,vx:0,vz:0},LAHT=0,LAHR=6;
function lahStop(m){if(m)logEv("second core off: "+m);if(LAH.w)try{LAH.w.terminate()}catch(e){}LAH.w=null;LAH.ok=false;LAH.dead=true}
function lahStart(){if(LAH.w||LAH.dead)return;if(typeof Worker!=="function"||(navigator.hardwareConcurrency||2)<2||location.protocol==="file:"){LAH.dead=true;return}
 var src=[],S=document.scripts;for(var i=0;i<S.length;i++){if(!S[i].src||/landahead/.test(S[i].src))continue;src.push(S[i].src);if(/fastcache\.js/.test(S[i].src))break}
 try{LAH.w=new Worker(src[src.length-1].replace("fastcache.js","landworker.js"))}catch(e){return lahStop(e.message)}
 LAH.w.onerror=function(e){lahStop(e.message||"error")};
 LAH.w.onmessage=function(e){var m=e.data;if(m.t==="ready"){LAH.ok=true;return}if(m.t==="err")return lahStop(m.m);if(m.w!==LAH.world||!lahSame())return;
  if(m.t==="world")LAH.ready=m.w;else if(m.t==="done")LAH.busy=0;else if(m.t==="facts")try{lahFacts(m.f)}catch(x){lahStop(x.message)}};
 LAH.w.postMessage({t:"load",src:src})}
/* take over what the game doesn't know yet. Towns are shared by highways, golf and airports, so those keep pointing at the game's own town */
function lahFacts(F){var k,q,T=function(t){return t&&TWC[t.gx+","+t.gz]||t};
 function more(a,b){if(a&&b)for(var q in b)if(!(q in a))a[q]=b[q]}
 for(k in F.APC||{})if(!(k in APC)){APC[k]=F.APC[k];LAH.got++}
 for(k in F.TWC||{}){var t=F.TWC[k];if(t&&t.ap)t.ap=APC[t.ap.gx+","+t.ap.gz]||t.ap;if(k in TWC)more(TWC[k],t);else{TWC[k]=t;LAH.got++}}
 for(k in F.HWC||{}){var H=F.HWC[k];if(H){H.a=T(H.a);H.b=T(H.b)}if(k in HWC)more(HWC[k],H);else{HWC[k]=H;LAH.got++}}
 for(k in F.GOLF||{}){var G=F.GOLF[k];if(G)G.tw=T(G.tw);if(!(k in GOLF)){GOLF[k]=G;LAH.got++}}
 [["TRKC",TRKC],["RCC",RCC],["FSC",FSC],["FPC",FPC],["DL16",DL16]].forEach(function(c){for(q in F[c[0]]||{})if(!(q in c[1])){c[1][q]=F[c[0]][q];LAH.got++}})}
/* land the player explored with an older world version changes the answers, so the helper gets that record too */
function lahSig(){if(LAH.ex===EXO)return LAH.exs;LAH.ex=EXO;var o={};for(var v in EXO||{})if(+v!==NEWGEN)o[v]=EXO[v];return LAH.exs=JSON.stringify(o)}
function lahKey(){return [TOWN_SEED,MS,GEN,lahSig()].join()}
function lahSame(){return LAH.key===lahKey()}
function lahWorld(){if(lahSame())return;LAH.key=lahKey();LAH.world++;LAH.done={};LAH.busy=0;LAH.ready=0;LAH.w.postMessage({t:"world",w:LAH.world,seed:TOWN_SEED,ms:MS,gen:GEN,ex:JSON.parse(LAH.exs)})}
function lahTick(dt){LAHT-=dt;if(LAHT>0)return;LAHT=.25;if(LAH.dead||!exOn()||!CO||mode==="title")return;if(!LAH.w)return lahStart();if(!LAH.ok)return;lahWorld();
 var x=pl.position.x,z=pl.position.z;LAH.vx=LAH.vx*.7+(x-LAH.x)*.3;LAH.vz=LAH.vz*.7+(z-LAH.z)*.3;LAH.x=x;LAH.z=z;if(LAH.ready!==LAH.world||LAH.busy)return;
 /* nearest first, counted from a spot a little ahead of where you're going */
 var v=Math.hypot(LAH.vx,LAH.vz),a=v>.5?Math.min(160,v*30)/v:0,px=(x+LAH.vx*a)/CS-.5,pz=(z+LAH.vz*a)/CS-.5,cx=Math.floor(x/CS),cz=Math.floor(z/CS),L=[];
 for(var i=-LAHR;i<=LAHR;i++)for(var j=-LAHR;j<=LAHR;j++){var k=(cx+i)+","+(cz+j);if(LAH.done[k]||CHK[k]&&CHK[k].g||!chunkIn(cx+i,cz+j))continue;L.push([cx+i,cz+j,Math.hypot(cx+i-px,cz+j-pz),k])}
 if(!L.length)return;L.sort(function(p,q){return p[2]-q[2]});L.length=Math.min(L.length,4);L.forEach(function(q){LAH.done[q[3]]=1});LAH.busy=1;LAH.w.postMessage({t:"land",w:LAH.world,l:L.map(function(q){return[q[0],q[1]]})})}
var CTlah=chunkTick;chunkTick=function(dt){var r=CTlah.apply(this,arguments);try{lahTick(dt)}catch(e){lahStop(e.message)}return r};
