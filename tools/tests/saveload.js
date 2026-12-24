/* saves: old saves from earlier versions load, corrupted saves don't crash, and reloading mid-drive / mid-treat / with a menu open keeps the company.
   node saveload.js   (old versions must be served at http://localhost:8001/a/ and /b/) */
const L=require('./lib'),INV=require('./inv');const OLD=['http://localhost:8001/a/','http://localhost:8001/b/'];
(async()=>{const b=await L.browser();const notes=[];const errs=[];
 const fresh=async(kind)=>{const c=await L.ctx(b,kind||'desk');const p=await c.newPage();errs.push(L.watch(p,'p'));p.on('dialog',d=>d.accept().catch(()=>{}));return {c,p}};
 const cont=async(p,label)=>{await p.goto(L.BASE);await p.waitForTimeout(2500);if(await p.locator('text=Let\'s go').count())await p.locator('text=Let\'s go').first().click();await p.waitForTimeout(500);
  const btn=p.locator('#ui button',{hasText:'Continue'});if(!await btn.count()){notes.push(label+': no Continue button: '+(await p.evaluate(()=>document.getElementById('ui').innerText.slice(0,120))));return false}
  await btn.first().click().catch(()=>{});const ok=await p.waitForFunction(()=>mode!=='title'&&window.CO&&window.COLIVE,null,{timeout:90000}).then(()=>true).catch(()=>false);if(!ok){notes.push(label+': company did not open');return false}await p.waitForTimeout(1500);return true};
 /* 1. saves made by older versions */
 for(const u of OLD){const {c,p}=await fresh();await p.goto(u);await p.waitForTimeout(2500);
  const made=await p.evaluate(()=>new Promise(res=>{try{newG(1)}catch(e){return res({err:e.message})}setTimeout(()=>{try{CO.money+=20000;CO.lvl=3;buyTruck(Object.keys(TRUCKS)[0]);genCands();hire(0);PK.filter(canBuyP).slice(0,4).forEach(k=>buyProd(k,2,1));
   for(let d=0;d<3;d++){while(CO.calls.length)acceptCall(0);while(CO.leads.length)acc(0);CO.t=(typeof WORKEND!=="undefined"?WORKEND:1290)+1;endDay();resume()}save()}catch(e){return res({err:e.message})}
   const keys={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);keys[k]=localStorage.getItem(k)}res({keys,money:Math.round(CO.money),day:CO.day,staff:CO.staff.length,fleet:CO.fleet.length,town:CO.town})},3000)}));
  if(made.err){notes.push(u+' could not make an old save: '+made.err);await c.close();continue}
  await c.close();const {c:c2,p:p2}=await fresh();await p2.goto(L.BASE);await p2.waitForTimeout(1500);
  await p2.evaluate(keys=>{for(const k in keys)if(/^pcs/.test(k))localStorage.setItem(k,keys[k])},made.keys);/* the beta wrapper adds its own prefix */
  if(await cont(p2,'old save '+u)){const now=await p2.evaluate(()=>({money:Math.round(CO.money),day:CO.day,staff:CO.staff.length,fleet:CO.fleet.length,town:CO.town}));
   for(const k of ['money','day','staff','fleet','town'])if(now[k]!==made[k])notes.push('old save '+u+': '+k+' was '+made[k]+' now '+now[k]);
   const bad=await p2.evaluate(INV);if(bad.length)notes.push('old save INV '+bad.join(','));
   const played=await p2.evaluate(()=>{try{CO.t=WORKEND+1;endDay();resume();return CO.day}catch(e){return 'endDay '+e.message}});notes.push('old save '+u.slice(-3)+' ok, played on to day '+played)}
  await c2.close()}
 /* 2. corrupted saves */
 for(const junk of ['{"v":4,"money":"lots"','null','{"v":4}','[]','{"v":4,"seed":1,"day":"x","cust":null,"fleet":[]}']){const {c,p}=await fresh();await p.goto(L.BASE);await p.waitForTimeout(1200);
  await p.evaluate(j=>{localStorage.setItem('pcs6',j);localStorage.setItem('pcs-slot','1')},junk);await p.reload();await p.waitForTimeout(3000);
  const st=await p.evaluate(()=>({mode,ui:document.getElementById('ui').innerText.slice(0,80)})).catch(e=>({err:e.message}));
  if(await p.locator('text=Let\'s go').count())await p.locator('text=Let\'s go').first().click().catch(()=>{});await p.waitForTimeout(400);
  const btn=p.locator('#ui button',{hasText:'Continue'});if(await btn.count()){await btn.first().click().catch(()=>{});await p.waitForTimeout(4000)}
  const st2=await p.evaluate(()=>({mode,co:!!window.CO&&typeof CO.money})).catch(e=>({err:e.message}));notes.push('corrupt '+junk.slice(0,20)+': boot '+JSON.stringify(st)+' after continue '+JSON.stringify(st2));await c.close()}
 /* 3. reload mid-drive, mid-treat, menu open */
 {const {c,p}=await fresh('phoneL');await p.goto(L.BASE);await p.waitForTimeout(2000);await L.newWorld(p,notes);await p.evaluate(()=>{if(mode==='menu')resume();CO.money+=1234});
  const snap=async()=>p.evaluate(()=>({money:Math.round(CO.money),day:CO.day}));
  for(const how of ['drive','treat','menu']){const before=await snap();
   if(how==='drive'){await p.evaluate(()=>{var f=CO.fleet[0];pl.position.set(f.x+2,0,f.z+2)});await p.keyboard.press('f');await p.waitForTimeout(1000);await p.keyboard.down('w');await p.waitForTimeout(1500);await p.keyboard.up('w')}
   if(how==='treat'){await p.keyboard.press('f');await p.waitForTimeout(500);await p.keyboard.down(' ');await p.waitForTimeout(800)}
   if(how==='menu'){await p.keyboard.press('m');await p.waitForTimeout(500)}
   const wasDriving=await p.evaluate(()=>drv);await p.evaluate(()=>save());await p.reload();await p.waitForTimeout(500);
   if(!await cont(p,'reload '+how))continue;const after=await snap();if(after.money!==before.money||after.day!==before.day)notes.push('reload '+how+': '+JSON.stringify(before)+' -> '+JSON.stringify(after));
   const pos=await p.evaluate(()=>({x:pl.position.x,z:pl.position.z,y:pl.position.y,drv}));if(!isFinite(pos.x)||!isFinite(pos.z))notes.push('reload '+how+' bad position');
   notes.push('reload '+how+' ok (was driving '+wasDriving+', now '+pos.drv+')');await p.keyboard.up(' ').catch(()=>{})}
  await c.close()}
 console.log(JSON.stringify({notes,errs:[...new Set([].concat(...errs))].slice(0,20)},null,1));await b.close()})();
