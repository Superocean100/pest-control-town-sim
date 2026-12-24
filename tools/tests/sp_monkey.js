/* single player monkey: new world through the real title buttons, then random real input for N seconds
   node sp_monkey.js <seed> <desk|phone|phoneL|se> <seconds> */
const L=require('./lib'),INV=require('./inv');
const seed=+(process.argv[2]||1),kind=process.argv[3]||'desk',secs=+(process.argv[4]||90);
function rng(s){return()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff}}
const SKIP=/Delete|Reset|Erase|Sign out|Leave|Quit|Start over|New world|Cancel this/i;
(async()=>{const b=await L.browser();const {p,e}=await L.open(b,kind,kind+'#'+seed);const r=rng(seed);const notes=[];
 p.on('dialog',d=>d.accept().catch(()=>{}));
 await L.newWorld(p,notes);
 const keys=['w','a','s','d','ArrowUp','ArrowLeft','ArrowRight','e',' ','Shift','f','t','Escape','m','Enter'];
 const t0=Date.now();let it=0,lastAct='',m0=await p.evaluate(()=>CO&&CO.money).catch(()=>0);
 while(Date.now()-t0<secs*1000){it++;const x=r();
  if(x<.45){const k=keys[Math.floor(r()*keys.length)];lastAct='key '+k;await p.keyboard.down(k);await p.waitForTimeout(100+r()*900);await p.keyboard.up(k)}
  else if(x<.88){const els=await p.$$('#ui button:visible, #ui .tab:visible, #ui [onclick]:visible, #game .cb:visible, #mb:visible, #endb:visible');if(els.length){const el=els[Math.floor(r()*els.length)];const txt=((await el.innerText().catch(()=>''))||'').slice(0,30);
    if(SKIP.test(txt))continue;lastAct='tap '+txt.replace(/\s+/g,' ')+' | '+((await el.getAttribute('onclick').catch(()=>''))||'').slice(0,80);await el.click({timeout:1500}).catch(()=>{});await p.waitForTimeout(150)}}
  else {lastAct='mouse';const v=p.viewportSize();await p.mouse.click(20+r()*(v.width-40),20+r()*(v.height-40)).catch(()=>{});}
  {const m=await p.evaluate(()=>CO&&CO.money).catch(()=>m0);if(typeof m==='number'&&Math.abs(m-m0)>2000)notes.push('MONEY '+Math.round(m0)+'->'+Math.round(m)+' after '+lastAct);m0=m}
  if(it%10===0){const bad=await p.evaluate(INV).catch(x=>['eval '+x.message]);if(bad.length)notes.push('INV '+bad.slice(0,5).join(','))}
  if(await p.evaluate(()=>mode==='title').catch(()=>false)){notes.push('back at title, new world');await L.newWorld(p,notes)}
 }
 const st=await p.evaluate(()=>({mode,day:CO&&CO.day,money:CO&&CO.money,rep:CO&&CO.rep,jobs:CO&&CO.stats&&CO.stats.jobs,fps:FPS.avg,log:LOG.slice(-6)})).catch(x=>({err:x.message}));
 await p.screenshot({path:`/tmp/claude-0/s/936408058721/scratchpad/mk-${kind}-${seed}.png`});
 console.log(JSON.stringify({seed,kind,notes:[...new Set(notes)].slice(0,25),st,errs:[...new Set(e)].slice(0,25)},null,1));await b.close()})();
