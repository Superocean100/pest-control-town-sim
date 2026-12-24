/* multi-day play-through with bot techs: node days.js <seed> <kind> <days> <techs> [trucks]
   accepts every call and lead, buys stock, hires techs and trucks, then wraps up day after day through the real buttons,
   checking money/rep/stock every day and that techs actually work and get paid. */
const L=require('./lib'),INV=require('./inv');
const seed=+(process.argv[2]||1),kind=process.argv[3]||'desk',DAYS=+(process.argv[4]||10),TECHS=+(process.argv[5]||3),TRK=process.argv[6]!=null?+process.argv[6]:TECHS;
(async()=>{const b=await L.browser();const {p,e}=await L.open(b,kind,kind+'#'+seed);const notes=[];p.on('dialog',d=>d.accept().catch(()=>{}));
 await L.newWorld(p,notes,'bug'+seed);
 const setup=await p.evaluate(([TECHS,TRK])=>{const o=[];CO.money+=500000;CO.lvl=Math.max(CO.lvl,60);
  /* every property so the garages hold enough trucks */
  for(let i=0;i<BASES.length;i++){try{buyBase(i)}catch(x){o.push('buyBase '+x.message)}}
  for(let i=0;CO.fleet.length<TRK+1&&i<40;i++){const n0=CO.fleet.length;try{buyTruck('rancher')}catch(x){o.push('buyTruck '+x.message);break}if(CO.fleet.length===n0){o.push('truck cap at '+CO.fleet.length+' garage '+garageCap());break}}
  for(let i=0;CO.staff.length<TECHS&&i<60;i++){if(!CO.cands.length)genCands();const n0=CO.staff.length;try{hire(0)}catch(x){o.push('hire '+x.message);break}if(CO.staff.length===n0){o.push('hire cap at '+CO.staff.length+' techCap '+techCap()+' hireMax '+hireMax());break}}
  /* stock: ship a good pile of every product we can buy to storage */
  PK.filter(canBuyP).forEach(k=>{try{buyProd(k,6,1)}catch(x){o.push('buyProd '+k+' '+x.message)}});
  if(typeof resume==='function')resume();return {o,staff:CO.staff.length,fleet:CO.fleet.length,cap:techCap(),garage:garageCap()}},[TECHS,TRK]);
 notes.push('setup '+JSON.stringify(setup));
 const per=[];
 for(let d=0;d<DAYS;d++){
  const before=await p.evaluate(()=>{while(CO.calls.length)acceptCall(0);while(CO.leads.length)acc(0);if(typeof resume==='function')resume();
   const stock=()=>{let n=0;const all=[].concat(CO.inv.st||[],...(CO.fleet.map((f,i)=>CO.inv['tr'+i]||[])));all.forEach(x=>{if(x&&!x.t&&x.u)n+=x.u});return n};
   return {day:CO.day,money:CO.money,stock:stock(),due:CO.cust.filter(c=>due(c)&&!c.done).length,cust:CO.cust.length}});
  /* jump to closing time, then tap the real Wrap up day button and the real Accept button */
  await p.evaluate(()=>{CO.t=WORKEND+1});await p.waitForTimeout(1500);
  const eb=p.locator('#endb');if(await eb.isVisible().catch(()=>false))await eb.click().catch(()=>notes.push('endb click fail'));else{notes.push('day '+before.day+': Wrap up button not visible, calling wrapUp()');await p.evaluate(()=>wrapUp())}
  await p.waitForTimeout(800);
  const sum=await p.evaluate(()=>{const t=document.getElementById('ui').innerText;return {ok:(t.match(/✅ .* finished/g)||[]).length,fail:(t.match(/❌ .*/g)||[]).slice(0,4),notruck:/had no working truck/.test(t),txt:t.slice(0,200)}});
  const acc=p.locator('#ui button',{hasText:'Accept and start day'});if(await acc.count())await acc.first().click().catch(()=>notes.push('accept fail'));else notes.push('day '+before.day+': no Accept button; ui='+sum.txt.replace(/\n/g,' ').slice(0,120));
  await p.waitForTimeout(600);
  const after=await p.evaluate(()=>({day:CO.day,money:CO.money,mode}));
  const bad=await p.evaluate(INV);if(bad.length)notes.push('day '+before.day+' INV '+bad.slice(0,5).join(','));
  if(after.day!==before.day+1)notes.push('day did not advance '+before.day+'->'+after.day);
  per.push({d:before.day,due:before.due,cust:before.cust,techOK:sum.ok,techFail:sum.fail,notruck:sum.notruck,money:Math.round(after.money-before.money),stock:before.stock});
 }
 const st=await p.evaluate(()=>({mode,day:CO.day,money:Math.round(CO.money),rep:CO.rep,staff:CO.staff.length,fleet:CO.fleet.length,jobs:CO.stats.jobs,log:LOG.filter(l=>/err|fail|NaN/i.test(l)).slice(-8)}));
 console.log(JSON.stringify({seed,kind,TECHS,TRK,notes:[...new Set(notes)].slice(0,30),per,st,errs:[...new Set(e)].slice(0,25)}));await b.close()})();
