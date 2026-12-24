/* offline: after one visit the game must start with no internet (service worker cache), continue the save, and play */
const L=require('./lib');(async()=>{const b=await L.browser();const c=await L.ctx(b,'phoneL');const p=await c.newPage();const e=L.watch(p,'off');const notes=[];p.on('dialog',d=>d.accept());
 await p.goto(L.BASE);await p.waitForTimeout(2000);const sw=await p.evaluate(()=>navigator.serviceWorker&&navigator.serviceWorker.ready.then(()=>true)).catch(()=>false);notes.push('service worker '+sw);
 await L.newWorld(p,notes);await p.evaluate(()=>{if(mode==='menu')resume();save()});const day=await p.evaluate(()=>CO.day);
 await p.waitForTimeout(8000);/* let the cache fill */
 await c.setOffline(true);await p.reload().catch(x=>notes.push('reload offline failed '+x.message));await p.waitForTimeout(4000);
 const boot=await p.evaluate(()=>({mode,ver:typeof BUILD!=='undefined'&&BUILD})).catch(x=>({err:x.message}));notes.push('offline boot '+JSON.stringify(boot));
 if(await p.locator('text=Let\'s go').count())await p.locator('text=Let\'s go').first().click();await p.waitForTimeout(300);
 const cb=p.locator('#ui button',{hasText:'Continue'});if(await cb.count()){await cb.first().click();await p.waitForTimeout(8000);notes.push('offline continue '+JSON.stringify(await p.evaluate(()=>({mode,day:CO&&CO.day}))))}else notes.push('no Continue offline');
 await p.keyboard.down('w');await p.waitForTimeout(1500);await p.keyboard.up('w');
 const off=e.filter(x=>!/REQFAIL|ERR_INTERNET|Failed to fetch|net::/.test(x));console.log(JSON.stringify({notes,day,errs:off.slice(0,15)}));await b.close()})();
