/* new land on a second core: every fact it sends is the one the game works out itself, and the land comes out the same.  node land2.js <seed> */
const L=require('./lib');const seed=process.argv[2]||'alpha';(async()=>{const b=await L.browser();const notes=[],errs=[];let ok=0;const is=(n,v)=>{if(v)ok++;else notes.push('FAIL '+n);console.error(v?'ok':'FAIL',n)};
const N=['TWC','APC','HWC','TRKC','RCC','GOLF','FSC','FPC','DL16'];
const one=async(on)=>{const {p,e}=await L.open(b,'desk',on?'two':'one');p.on('dialog',d=>d.accept().catch(()=>{}));if(!on)await p.evaluate(()=>{LAH.dead=true});await L.newWorld(p,notes,seed);
 const r=await p.evaluate(async([on,N])=>{CO.tut=99;resume();mode='menu';const W=ms=>new Promise(r=>setTimeout(r,ms));if(!on)LAH.dead=true;
  const list=[];for(let s=0;s<7;s++)for(let j=0;j<4;j++)list.push([9+s,3+j]);
  if(on){lahStart();for(let i=0;i<160&&!LAH.ok&&!LAH.dead;i++)await W(250);if(LAH.dead)return{dead:1,log:LOG.slice(-3)};lahWorld();for(let i=0;i<160&&LAH.ready!==LAH.world&&!LAH.dead;i++)await W(250);LAH.busy=1;LAH.w.postMessage({t:'land',w:LAH.world,l:list});for(let i=0;i<200&&LAH.busy&&!LAH.dead;i++)await W(250)}
  const got=LAH.got,T=[];let H=0;const add=v=>{H=Math.imul(H^Math.round(v*1000),16777619)};
  list.forEach(q=>{const t=performance.now(),C=chunkBuild(q[0],q[1],true);T.push(performance.now()-t);C.lots.forEach(k=>{const l=LOTS[k];add(k);add(l.x);add(l.z);for(const c of (l.prop||'').split('~')[0])add(c.charCodeAt(0))});C.g.traverse(o=>{if(o.geometry&&o.geometry!==BG){const a=o.geometry.attributes;for(const n of ['position','color'])if(a[n])for(let i=0;i<a[n].array.length;i+=3)add(a[n].array[i])}add(o.position.x);add(o.position.z)})});
  const F={};N.forEach(n=>{F[n]={};for(const k in window[n])F[n][k]=JSON.stringify(window[n][k],(q,v)=>q==='ap'||q==='rest'||q==='n13'||q==='c13'||q==='R'&&typeof v==='object'||q==='gate'||q==='L'&&typeof v==='object'?undefined:v)});
  return{H,F,got,dead:LAH.dead,worst:T.sort((a,b)=>b-a).slice(0,3).map(Math.round),sum:Math.round(T.reduce((a,b)=>a+b))}},[on,N]);errs.push(...e);await p.close();return r};
const [A,B]=await Promise.all([one(true),one(false)]);if(A.dead){is('second core works '+JSON.stringify(A.log),false)}else{
 is('second core sent '+A.got+' facts',A.got>50);let same=0;const diff=[];N.forEach(n=>{for(const k in A.F[n])if(k in B.F[n]){if(A.F[n][k]===B.F[n][k])same++;else diff.push([n,k,A.F[n][k].slice(0,140),B.F[n][k].slice(0,140)])}});
 is('all '+same+' facts match'+(diff.length?' except '+diff.length+' '+JSON.stringify(diff.slice(0,3)):''),!diff.length&&same>50);is('the land is identical '+A.H+' '+B.H,A.H===B.H);
 console.error('worst freezes ms: two cores '+A.worst+' (all '+A.sum+'), one core '+B.worst+' (all '+B.sum+')')}
console.log(JSON.stringify({ok,notes,errs}));await b.close()})();
