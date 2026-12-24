/* layout: every menu tab and every settings page on phones and desktop. Screenshots go to the scratch folder;
   reports buttons you can't tap (off screen or covered), clipped text, and errors while switching.
   node layout.js <desk|phone|phoneL|se> [outdir] */
const L=require('./lib');const kind=process.argv[2]||'phoneL',out=process.argv[3]||'/tmp/claude-0/s/936408058721/scratchpad/lay';
require('fs').mkdirSync(out,{recursive:true});
const CHECK=()=>{const bad=[];const vw=innerWidth,vh=innerHeight;const rotated=document.body.classList.contains('rot');
 document.querySelectorAll('#ui button, #ui .tab, #game button, #game .cb').forEach(el=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;const st=getComputedStyle(el);if(st.visibility==='hidden'||st.display==='none')return;
  const name=(el.innerText||el.id||'').trim().replace(/\s+/g,' ').slice(0,28);
  /* only what's inside the scroll area's visible part matters: skip buttons scrolled out of a scrolling list */
  let sc=el.parentElement,clip=false;while(sc&&sc!==document.body){const s=getComputedStyle(sc);if(/(auto|scroll)/.test(s.overflowY+s.overflowX)){const pr=sc.getBoundingClientRect();if(r.bottom<pr.top||r.top>pr.bottom||r.right<pr.left||r.left>pr.right)clip=true;break}sc=sc.parentElement}
  if(clip)return;
  if(r.right<2||r.bottom<2||r.left>vw-2||r.top>vh-2){bad.push('offscreen: '+name);return}
  const cx=Math.min(vw-1,Math.max(0,r.left+r.width/2)),cy=Math.min(vh-1,Math.max(0,r.top+r.height/2));const hit=document.elementFromPoint(cx,cy);
  if(hit&&hit!==el&&!el.contains(hit)&&!hit.contains(el))bad.push('covered: '+name+' by '+(hit.id||hit.className||hit.tagName).toString().slice(0,30));
  if(el.scrollWidth>el.clientWidth+3&&st.overflow!=='visible'&&!/(auto|scroll)/.test(st.overflowX))bad.push('clipped text: '+name);
  if(r.height<26&&r.width<26&&/(phone|se)/.test(KIND))bad.push('tiny: '+name+' '+Math.round(r.width)+'x'+Math.round(r.height))});
 return [...new Set(bad)]};
(async()=>{const b=await L.browser();const {p,e}=await L.open(b,kind,'lay-'+kind);const notes=[];p.on('dialog',d=>d.accept());
 await p.evaluate(k=>window.KIND=k,kind);
 const shot=async n=>{await p.screenshot({path:`${out}/${kind}-${n}.png`});const bad=await p.evaluate(CHECK);if(bad.length)notes.push(n+': '+bad.slice(0,8).join(' | '))};
 await shot('00title-whatsnew');if(await p.locator('text=Let\'s go').count())await p.locator('text=Let\'s go').first().click();await p.waitForTimeout(600);await shot('01title');
 for(const pg of ['play','how','saves','set']){await p.evaluate(x=>ttlPage(x),pg);await p.waitForTimeout(400);await shot('02title-'+pg)}
 await p.evaluate(()=>mpScreen());await p.waitForTimeout(300);await shot('03mp');await p.evaluate(()=>window.title());
 await L.newWorld(p,notes);await p.evaluate(()=>{if(mode==='menu')resume()});await p.waitForTimeout(1500);await shot('10hud');
 const tabs=await p.evaluate(()=>Object.keys(TABS));notes.push('tabs: '+tabs.join(','));
 for(const t of tabs){await p.evaluate(x=>menu(x),t).catch(x=>notes.push('menu '+t+' '+x.message));await p.waitForTimeout(400);await shot('20tab-'+t);
  if(t==='Settings'){const subs=await p.$$eval('#ui [onclick*="SETPG="]',a=>a.map(x=>x.getAttribute('onclick')));notes.push('settings pages: '+subs.length);
   for(let i=0;i<subs.length;i++){await p.evaluate(c=>{try{eval(c)}catch(x){}},subs[i]);await p.waitForTimeout(300);await shot('21set-'+i)}}}
 await p.evaluate(()=>resume());
 /* inside a truck */
 await p.evaluate(()=>{try{var f=CO.fleet[0];pl.position.set(f.x+2,0,f.z+2)}catch(x){}});await p.keyboard.press('f');await p.waitForTimeout(1200);await shot('30truck');
 console.log(JSON.stringify({kind,notes,errs:[...new Set(e)]}));await b.close()})();
