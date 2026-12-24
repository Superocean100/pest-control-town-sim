/* bot tech stress test: node stress.js <techs> <days> <kind> <townsize>
   buys every property (more garages), as many trucks as techs, stocks up, then plays day after day.
   Reports: did every tech get a truck and work, wrap-up time, frame time with the morning walkers, errors, NaN. */
const L=require('./lib'),INV=require('./inv');
const N=+(process.argv[2]||12),DAYS=+(process.argv[3]||5),kind=process.argv[4]||'phoneL',MS=+(process.argv[5]||1);
(async()=>{const b=await L.browser();const {p,e}=await L.open(b,kind,'stress');const notes=[];p.on('dialog',d=>d.accept().catch(()=>{}));
 await p.evaluate(([ms,f])=>{SETMS=ms;window.FORCE=f},[MS,!!process.env.FORCE]);
 await L.newWorld(p,notes,'stress'+MS);
 const s=await p.evaluate(N=>{if(N>garageCap()&&window.FORCE){const g0=garageCap;garageCap=function(){return Math.max(g0(),N+1)}}CO.money+=5e6;CO.lvl=Math.max(CO.lvl,60);for(let i=0;i<BASEL.length;i++)buyBase(i);
  while(CO.fleet.length<N+1){const n=CO.fleet.length;buyTruck('rancher');if(CO.fleet.length===n)break}
  for(let i=0;CO.staff.length<N&&i<400;i++){if(!CO.cands.length)genCands();const n=CO.staff.length;hire(0);if(CO.staff.length===n&&CO.cands.length){CO.cands.shift()}if(CO.staff.length===n&&CO.staff.length>=techCap())break}
  PK.filter(canBuyP).forEach(k=>buyProd(k,40,1));resume();return {bases:BASEL.length,garage:garageCap(),cap:techCap(),staff:CO.staff.length,fleet:CO.fleet.length}},N);
 notes.push('setup '+JSON.stringify(s));if(s.staff<N)notes.push('only '+s.staff+' techs fit (garages)');
 const per=[];
 for(let d=0;d<DAYS;d++){
  const r=await p.evaluate((N)=>{for(let k=0;k<N*2&&CO.cust.length<N*6;k++){genLeads();genCalls();while(CO.calls.length)acceptCall(0);while(CO.leads.length)acc(0)}
   /* lots of work: every customer due today */
   CO.cust.forEach(c=>{c.next=Math.min(c.next,CO.day)});const due0=CO.cust.filter(c=>due(c)&&!c.done).length;
   const pairs=techPairs().length;CO.t=WORKEND+1;const t0=performance.now();endDay();const t1=performance.now();const txt=document.getElementById('ui').innerText;resume();
   return {day:CO.day-1,cust:CO.cust.length,due:due0,pairs,staff:CO.staff.length,ok:(txt.match(/✅ .* finished/g)||[]).length,fail:(txt.match(/❌/g)||[]).length,missed:(txt.match(/Missed visits: (\d+)/)||[0,0])[1],ms:Math.round(t1-t0),walkers:TW.length,money:Math.round(CO.money)}},N);
  /* frame cost during the morning walk: average real time between frames over 4 s */
  const fr=await p.evaluate(()=>new Promise(res=>{CO.t=DAY0+10;let n=0,t0=performance.now(),worst=0,last=t0;function f(t){n++;worst=Math.max(worst,t-last);last=t;if(t-t0<4000)requestAnimationFrame(f);else res({fps:Math.round(n/((t-t0)/1000)),worst:Math.round(worst)})}requestAnimationFrame(f)}));
  const bad=await p.evaluate(INV);if(bad.length)notes.push('day '+r.day+' INV '+bad.slice(0,4).join(','));
  per.push(Object.assign(r,fr));
 }
 console.log(JSON.stringify({N,MS,kind,notes,per,errs:[...new Set(e)].slice(0,20)}));await b.close()})();
