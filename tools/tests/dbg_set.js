const L=require('./lib');(async()=>{const b=await L.browser();const {p,e}=await L.open(b,'phoneL','s');const notes=[];await L.newWorld(p,notes);await p.evaluate(()=>{resume();menu('Settings')});
const pg=await p.$$eval('#ui [onclick*="SETPG="]',a=>a.map(x=>x.getAttribute('onclick')).filter(x=>/disp|Disp|gfx/.test(x)));console.log(pg);
await p.evaluate(()=>{const el=[...document.querySelectorAll('#ui [onclick*="SETPG="]')].find(x=>/Display/.test(x.innerText));el.click()});await p.waitForTimeout(500);
for(const c of ["setO('fcap',0,1)","setO('fcap',120,1)","setO('draw',60,1)","setO('draw',80,1)"]){const el=p.locator(`#ui [onclick="${c}"]`).first();const n=await el.count();
 const info=n?await el.evaluate(x=>{const r=x.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {r:[r.left,r.top,r.width,r.height].map(Math.round),dis:x.disabled,hit:h&&(h===x||x.contains(h))?'self':(h&&(h.className||h.tagName))}}):null;
 const ok=n?await el.click({timeout:4000}).then(()=>'clicked').catch(x=>x.message.split('\n').slice(0,6).join(' | ')):'missing';console.log(c,n,JSON.stringify(info),ok);await p.waitForTimeout(300)}
await p.screenshot({path:'/tmp/claude-0/s/936408058721/scratchpad/disp.png'});await b.close()})();
