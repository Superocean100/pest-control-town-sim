/* the second core keeps going: 150 areas all over the map, then a real drive.  node landlong.js <seed> */
const L=require('./lib');const seed=process.argv[2]||'alpha';(async()=>{const b=await L.browser();const notes=[];let ok=0;const is=(n,v)=>{if(v)ok++;else notes.push('FAIL '+n);console.error(v?'ok':'FAIL',n)};
const {p,e}=await L.open(b,'se','long');p.on('dialog',d=>d.accept().catch(()=>{}));await L.newWorld(p,notes,seed);
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),O={};CO.tut=99;resume();for(let i=0;i<160&&!(LAH.ready&&LAH.ready===LAH.world)&&!LAH.dead;i++)await W(250);if(LAH.dead)return{dead:LOG.filter(x=>/second core/.test(x))};
 const T0=lahTick;lahTick=()=>{};for(let i=0;i<100&&LAH.busy;i++)await W(100);const l=[];for(let i=0;i<150;i++){const a=i*2.4,q=6+i*.45;l.push([Math.round(Math.cos(a)*q),Math.round(Math.sin(a)*q)])}
 let n=0;for(;n<l.length&&!LAH.dead;n+=10){LAH.busy=1;LAH.w.postMessage({t:'land',w:LAH.world,l:l.slice(n,n+10)});for(let i=0;i<300&&LAH.busy&&!LAH.dead;i++)await W(50)}O.areas=n;O.stuck=LAH.busy;O.dead1=LAH.dead;
 lahTick=T0;LAH.busy=0;const x0=pl.position.x,s=performance.now(),mv=moveTick;moveTick=()=>{const t=(performance.now()-s)/1000;pl.position.x=x0+t*30;pl.position.z=Math.sin(t/6)*200+300};const d0=Object.keys(LAH.done).length;await W(20000);moveTick=mv;O.drive=Object.keys(LAH.done).length-d0;O.dead2=LAH.dead;O.got=LAH.got;O.log=LOG.filter(x=>/second core|ERROR|LOOP/.test(x));return O});
console.error(JSON.stringify(r));is('150 areas done',!r.dead&&!r.dead1&&!r.stuck&&r.areas>=150);is('still going after a drive',!r.dead2&&r.drive>10);is('no errors '+(r.log||[]).slice(0,2),!(r.log||[]).length);
console.log(JSON.stringify({ok,notes,errs:e}));await b.close()})();
