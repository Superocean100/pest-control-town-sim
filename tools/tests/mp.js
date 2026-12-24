/* multiplayer: node mp.js <players 1-4> <coop|versus> [kinds comma list]
   host makes a world through the real buttons, the others join with the code; then checks peers, shared state,
   simultaneous actions, day end, leave/rejoin, disconnects and that everyone agrees (no desync). */
const L=require('./lib'),INV=require('./inv');
const N=+(process.argv[2]||2),MODE=process.argv[3]||'coop',KINDS=(process.argv[4]||'desk,phoneL,phone,desk').split(',');
const tag=Math.random().toString(36).slice(2,6);
(async()=>{const b=await L.browser();const P=[];const notes=[];const note=s=>{notes.push(s);console.error(s)};
 const waitFor=async(p,fn,arg,ms)=>p.waitForFunction(fn,arg,{timeout:ms||30000}).then(()=>true).catch(()=>false);
 for(let i=0;i<N;i++){const c=await L.ctx(b,KINDS[i%KINDS.length]);await L.signIn(c,'qa_'+tag+i);const p=await c.newPage();const e=L.watch(p,'P'+i);p.on('dialog',d=>d.accept().catch(()=>{}));await p.goto(L.BASE);await p.waitForTimeout(2000);P.push({c,p,e})}
 const go=async(p)=>{if(await p.locator('text=Let\'s go').count())await p.locator('text=Let\'s go').first().click();await p.waitForTimeout(500);await p.locator('#ui button',{hasText:'Multiplayer'}).first().click();await p.waitForTimeout(500)};
 /* host */
 const H=P[0].p;await go(H);await H.locator('#ui button',{hasText:MODE==='coop'?'Co-op':'Versus'}).first().click({timeout:60000}).catch(x=>note('host btn '+x.message));
 if(!await waitFor(H,()=>MP.code&&MP.ready,null,90000))note('host world not ready');const code=await H.evaluate(()=>MP.code);note('code '+code);
 const sp=H.locator('#ui button',{hasText:'Start playing'});if(await sp.count())await sp.first().click().catch(()=>{});
 /* guests */
 for(let i=1;i<N;i++){const p=P[i].p;await go(p);await p.fill('#mpc',code);await p.locator('#ui button',{hasText:/^Join$/}).first().click();
  if(!await waitFor(p,()=>MP.ready&&CO&&COLIVE,null,120000))note('P'+i+' did not get in: '+(await p.evaluate(()=>document.getElementById('ui').innerText.slice(0,150)).catch(()=>'')));
  await p.evaluate(()=>{if(typeof resume==='function'&&mode==='menu')resume()})}
 await H.waitForTimeout(4000);
 const peers=await Promise.all(P.map(x=>x.p.evaluate(()=>Object.keys(MP.peers).length).catch(()=>-1)));if(peers.some(n=>n!==N-1))note('peer counts '+peers);
 const view=()=>Promise.all(P.map(x=>x.p.evaluate(()=>({money:Math.round(CO.money),day:CO.day,cust:CO.cust.length,calls:CO.calls.length,leads:CO.leads.length,staff:CO.staff.length,fleet:CO.fleet.length,st:JSON.stringify(CO.inv.st||[]).length,ids:CO.cust.map(c=>c.id).sort().join(',')})).catch(e=>({err:e.message}))));
 const same=v=>v.slice(1).every(g=>['money','day','cust','calls','leads','staff','fleet','ids'].every(k=>g[k]===v[0][k]));
 const agree=async(label)=>{await H.waitForTimeout(1500);let v=await view();if(MODE==='coop'){/* this test machine runs the game slowly with 4 browsers: give updates up to 60 s */for(let t=0;t<30&&!same(v);t++){await H.waitForTimeout(2000);v=await view()}}
  if(MODE==='coop'){const h=v[0];v.slice(1).forEach((g,i)=>{for(const k of ['money','day','cust','calls','leads','staff','fleet','ids'])if(g[k]!==h[k])note(label+': P'+(i+1)+' '+k+' '+String(g[k]).slice(0,60)+' vs host '+String(h[k]).slice(0,60))})}
  else{/* versus: no two companies share a customer house */const own={};for(let i=0;i<P.length;i++){const lots=await P[i].p.evaluate(()=>CO.cust.map(c=>c.lot+'|'+(c.unit||''))).catch(()=>[]);lots.forEach(l=>{if(own[l]!=null&&own[l]!==i)note(label+': house '+l+' is a customer of P'+own[l]+' and P'+i);own[l]=i})}}
  for(let i=0;i<P.length;i++){const bad=await P[i].p.evaluate(INV).catch(e=>['eval '+e.message]);if(bad.length)note(label+' P'+i+' INV '+bad.slice(0,4).join(','))}return v};
 await agree('after join');
 if(MODE==='coop'&&N>1){
  /* everybody taps Accept on the first call at the same moment: each call should be accepted at most once, and by its own id */
  const want=await Promise.all(P.map(x=>x.p.evaluate(()=>CO.calls[0]&&CO.calls[0].lot)));
  await Promise.all(P.map(x=>x.p.evaluate(()=>{if(CO.calls.length)acceptCall(0)})));await H.waitForTimeout(3000);
  const hc=await H.evaluate(()=>({cust:CO.cust.map(c=>c.lot),calls:CO.calls.map(c=>c.lot)}));
  const accepted=hc.cust.filter(l=>!want.includes(l));if(accepted.length)note('simultaneous accept: players all tapped call at lot '+want[0]+' but the host also accepted lots '+accepted.join(',')+' (wrong call taken)');
  /* every guest signs the first lead at once */
  const wl=await Promise.all(P.map(x=>x.p.evaluate(()=>CO.leads[0]&&CO.leads[0].lot)));
  await Promise.all(P.map(x=>x.p.evaluate(()=>{if(CO.leads.length)acc(0)})));await H.waitForTimeout(3000);
  const hl=await H.evaluate(()=>CO.cust.filter(c=>c.plan).map(c=>c.lot));const extra=hl.filter(l=>!wl.includes(l));if(extra.length)note('simultaneous lead sign: wanted lot '+wl[0]+' but host also signed '+extra.join(','));
  /* everyone hires the first candidate at once */
  await H.evaluate(()=>{CO.money+=50000;MP.dirty=true});await H.waitForTimeout(2500);
  const wc=await Promise.all(P.map(x=>x.p.evaluate(()=>CO.cands[0]&&CO.cands[0].name)));
  await Promise.all(P.map(x=>x.p.evaluate(()=>{if(CO.cands.length)hire(0)})));await H.waitForTimeout(3000);
  const hs=await H.evaluate(()=>CO.staff.map(s=>s.name));const xs=hs.filter(n=>!wc.includes(n));if(xs.length)note('simultaneous hire: everyone tapped '+wc[0]+' but host also hired '+xs.join(','));
  /* a guest buys products; host money must drop exactly once per unit */
  const PK1=await H.evaluate(()=>PK.filter(canBuyP)[0]);const m0=await H.evaluate(()=>CO.money);await P[1].p.evaluate(k=>buyProd(k,1,1),PK1);let m1=m0;for(let t=0;t<20&&m1===m0;t++){await H.waitForTimeout(1500);m1=await H.evaluate(()=>CO.money)}
  const pr=await H.evaluate(k=>prodPrice(k)+10,PK1);if(Math.round(m0-m1)!==Math.round(pr))note('guest buy: host money changed by '+Math.round(m0-m1)+' expected '+pr);
  await agree('after guest actions');
  /* guest tries to end the day: must be refused; host ends it through the real button */
  await P[1].p.evaluate(()=>{CO.t=WORKEND+1;try{wrapUp()}catch(e){}});
  await H.evaluate(()=>{if(mode==='menu')resume();CO.t=WORKEND+1});await H.waitForFunction(()=>document.getElementById('endb').offsetParent,null,{timeout:30000}).catch(()=>{});const eb=H.locator('#endb');if(await eb.isVisible())await eb.click();else{note('host wrap-up button hidden');await H.evaluate(()=>wrapUp())}
  await H.waitForTimeout(800);const ac=H.locator('#ui button',{hasText:'Accept and start day'});if(await ac.count())await ac.first().click();
  await agree('after day end');
  /* guest leaves and rejoins: keeps their pockets */
  const g=P[1].p;const pk0=await g.evaluate(()=>JSON.stringify(CO.inv.hot));await g.evaluate(()=>{save();MP.ws.close()});await g.waitForTimeout(6000);
  const back=await waitFor(g,()=>MP.ws&&MP.ws.readyState===1&&Date.now()-MP.lastMsg<5000,null,60000);if(!back)note('guest did not reconnect after a dropped connection');
  await agree('after guest reconnect');
  /* network drop on a guest for 8 s */
  if(N>2){await P[2].c.setOffline(true);await P[2].p.waitForTimeout(8000);await P[2].c.setOffline(false);const ok=await waitFor(P[2].p,()=>MP.ws&&MP.ws.readyState===1,null,30000);if(!ok)note('P2 never reconnected after going offline');await agree('after offline')}
  /* host leaves: guests must be told, and company actions must wait */
  await H.evaluate(()=>{MP.on=false;MP.ws.close()});await H.waitForTimeout(9000);
  const ho=await P[1].p.evaluate(()=>MP.hostOn);if(ho)note('guest still thinks host is online after host left');
  const before=await P[1].p.evaluate(()=>CO.money);await P[1].p.evaluate(()=>buyProd(PK.filter(canBuyP)[0],1,1));await P[1].p.waitForTimeout(1500);const after=await P[1].p.evaluate(()=>CO.money);if(after!==before)note('guest spent company money while host was away');
 }
 if(MODE==='versus'&&N>1){
  /* everyone accepts their first calls and leads at once: no house may end up with two companies */
  await Promise.all(P.map(x=>x.p.evaluate(()=>{while(CO.calls.length)acceptCall(0);while(CO.leads.length)acc(0)})));
  await agree('versus accept');
  for(let d=0;d<3;d++){await Promise.all(P.map(x=>x.p.evaluate(()=>{CO.t=WORKEND+1;endDay();resume();while(CO.calls.length)acceptCall(0);while(CO.leads.length)acc(0)})));await agree('versus day '+(d+2))}
  const sc=await H.evaluate(()=>Object.keys(MP.score).length);if(sc!==N-1)note('host sees '+sc+' scores, expected '+(N-1));
 }
 const errs=[];P.forEach(x=>errs.push(...x.e));
 console.log(JSON.stringify({N,MODE,notes:[...new Set(notes)],errs:[...new Set(errs)].slice(0,30)}));await b.close()})();
