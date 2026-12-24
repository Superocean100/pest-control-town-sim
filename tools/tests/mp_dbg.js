const L=require('./lib');const tag=Math.random().toString(36).slice(2,6);
(async()=>{const b=await L.browser();const P=[];const N=+(process.argv[2]||3);
 for(let i=0;i<N;i++){const c=await L.ctx(b,'desk');await L.signIn(c,'qa_'+tag+i);const p=await c.newPage();const e=L.watch(p,'P'+i);p.on('dialog',d=>d.accept());p.on('console',m=>{if(/mp /.test(m.text()))console.error('P'+i,m.text())});await p.goto(L.BASE);await p.waitForTimeout(1500);P.push({c,p,e})}
 const H=P[0].p;await H.evaluate(()=>{SFX.unlock();mpHostBtn('coop')});await H.waitForFunction(()=>MP.ready,null,{timeout:90000});const code=await H.evaluate(()=>MP.code);await H.evaluate(()=>resume());
 await H.evaluate(()=>{window._snaps=0;const o=MP.ws.send.bind(MP.ws);MP.ws.send=s=>{if(s.indexOf('"t":"snap"')>0)window._snaps++;return o(s)}});
 for(let i=1;i<N;i++){const t0=Date.now();await P[i].p.evaluate(c=>{SFX.unlock();mpJoin(c)},code);const ok=await P[i].p.waitForFunction(()=>MP.ready,null,{timeout:120000}).then(()=>1).catch(()=>0);
  console.log('P'+i,'joined',ok,(Date.now()-t0)+'ms',await P[i].p.evaluate(()=>({ws:MP.ws&&MP.ws.readyState,hostOn:MP.hostOn,me:MP.me,ui:document.getElementById('ui').innerText.slice(0,80),log:LOG.slice(-4)})))}
 const st=async l=>console.log(l,JSON.stringify(await Promise.all(P.map(x=>x.p.evaluate(()=>[Math.round(CO.money),CO.day,MP.ws&&MP.ws.readyState,MP.hostOn,window._snaps||0,mode])))));
 await st('joined');await H.evaluate(()=>{CO.t=WORKEND+1;wrapUp()});await H.waitForTimeout(500);await st('summary');await H.evaluate(()=>resume());
 for(let k=0;k<4;k++){await H.waitForTimeout(3000);await st('after end '+k)}
 // reconnect
 await P[1].p.evaluate(()=>MP.ws.close());for(let k=0;k<5;k++){await H.waitForTimeout(3000);await st('reconn '+k)}
 // host leaves
 await H.evaluate(()=>{MP.on=false;MP.ws.close()});for(let k=0;k<3;k++){await P[1].p.waitForTimeout(3000);await st('host gone '+k)}
 console.log(P.map(x=>x.e));await b.close()})();
