/* computer windows: no menu tab, store page or settings page may scroll sideways.  node wide.js */
const L=require('./lib');(async()=>{const b=await L.browser();const notes=[];const {p,e}=await L.open(b,'desk','wide');p.on('dialog',d=>d.accept());await L.newWorld(p,notes);let n=0;
 for(const [w,h] of [[950,690],[1920,1080]]){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(500);
  const r=await p.evaluate(()=>{const o=[];let n=0;const chk=t=>{n++;if(ui.scrollWidth>ui.clientWidth+1){let far=null,fr=0;ui.querySelectorAll('*').forEach(x=>{const q=x.getBoundingClientRect();if(q.right>fr&&!x.closest('.tabs')){fr=q.right;far=x}});o.push(t+' '+ui.scrollWidth+'>'+ui.clientWidth+' by '+(far&&(far.id||far.className||far.tagName)))}};
   for(const t of Object.keys(TABS)){let h;try{h=TABS[t]()}catch(x){o.push(t+' ERR '+x.message);continue}/* draw the page itself: store tabs normally need you to stand at the store */menu('Map');if(t!=='Map')show(h);chk(t)}
   menu('Settings');const pg=[...ui.querySelectorAll('[onclick*="SETPG="]')].map(x=>x.getAttribute('onclick'));for(const c of pg){(0,eval)(c);chk('Settings '+c.slice(7,20))}return {o,n}});n+=r.n;r.o.forEach(x=>notes.push(w+'x'+h+' '+x))}
 console.log(JSON.stringify({pages:n,notes,errs:[...new Set(e)]}));await b.close()})();
