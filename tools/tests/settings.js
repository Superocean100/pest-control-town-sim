/* settings: every option at several values (taps the real setting buttons where they exist), checks it applies without errors,
   is saved, survives a reload and that Reset brings the defaults back.  node settings.js <kind> */
const L=require('./lib');const kind=process.argv[2]||'phoneL';
(async()=>{const b=await L.browser();const {p,e}=await L.open(b,kind,'set-'+kind);const notes=[];p.on('dialog',d=>d.accept().catch(()=>{}));
 await L.newWorld(p,notes);await p.evaluate(()=>{if(mode==='menu')resume()});
 const def=await p.evaluate(()=>JSON.parse(OPT_DEF));
 const vals=k=>{const d=def[k];if(typeof d==='number'){if(/^v|hudA|uiS|txtS|draw|sens|camD/.test(k))return [d===100?50:100,10,150];if(k==='fcap')return [30,60,0];if(k==='mmSpan')return [80,320];if(k==='padDz')return [5,40];if(k==='cfm')return [0,1000];return [d?0:1,d]}
  if(typeof d==='string'){return {drive:['easy','real'],gq:['low','medium','high','auto'],ctl:['touch','pad','auto'],assist:['off','on','auto'],engS:['auto','gears'],lang:['en']}[k]||[d]}return []};
 /* 1. every settings page's own buttons, tapped for real */
 await p.evaluate(()=>menu('Settings'));const pages=await p.$$eval('#ui [onclick*="SETPG="]',a=>a.map(x=>x.getAttribute('onclick')));
 for(const pg of pages){await p.evaluate(c=>eval(c),pg);await p.waitForTimeout(250);
  const btns=await p.$$eval('#ui [onclick*="setO("]',a=>a.map(x=>x.getAttribute('onclick')));
  for(const c of btns){const el=p.locator(`#ui [onclick="${c.replace(/"/g,'\\"')}"]`).first();if(await el.count()&&await el.isVisible().catch(()=>false))await el.click({timeout:5000}).catch(()=>notes.push('cannot tap '+c.slice(0,50)));else await p.evaluate(x=>eval(x),c).catch(x=>notes.push('setO err '+c.slice(0,40)+' '+x.message));await p.waitForTimeout(60)}}
 /* 2. each option at each value, then reload */
 const want={};for(const k of Object.keys(def)){for(const v of vals(k)){const r=await p.evaluate(([k,v])=>{try{setO(k,v);return typeof OPT[k]===typeof v?null:'type changed'}catch(x){return x.message}},[k,v]);if(r)notes.push('set '+k+'='+v+': '+r);want[k]=v}}
 await p.evaluate(()=>save());await p.reload();await p.waitForTimeout(3000);
 const got=await p.evaluate(()=>OPT);for(const k in want)if(JSON.stringify(got[k])!==JSON.stringify(want[k]))notes.push('after reload '+k+' is '+JSON.stringify(got[k])+' want '+JSON.stringify(want[k]));
 /* game still starts with all of them */
 if(await p.locator('text=Let\'s go').count())await p.locator('text=Let\'s go').first().click();await p.waitForTimeout(300);const cb=p.locator('#ui button',{hasText:'Continue'});if(await cb.count()){await cb.first().click();await p.waitForTimeout(5000)}
 await p.keyboard.down('w');await p.waitForTimeout(1000);await p.keyboard.up('w');
 /* 3. reset */
 await p.evaluate(()=>resetOpt());const after=await p.evaluate(()=>OPT);for(const k in def)if(JSON.stringify(after[k])!==JSON.stringify(def[k]))notes.push('reset left '+k+'='+JSON.stringify(after[k]));
 console.log(JSON.stringify({kind,pages:pages.length,notes:notes.slice(0,40),errs:[...new Set(e)].slice(0,20)}));await b.close()})();
