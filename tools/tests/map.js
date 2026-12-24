/* the Map tab must stay inside the menu column at every window size, with its buttons on it, also after resizing, zooming and dragging.
   node map.js */
const L=require('./lib');(async()=>{const b=await L.browser();const notes=[];const {p,e}=await L.open(b,'desk','map');p.on('dialog',d=>d.accept());await L.newWorld(p,notes);
 const sizes=[[950,690],[1366,800],[1920,1080],[2560,1440],[700,900],[1000,420],[844,390],[390,844],[320,568]];
 const check=async label=>{const r=await p.evaluate(()=>{const c=document.getElementById('fm'),w=c.parentNode,box=ui.querySelector('.box'),t=ui.querySelector('.tabs');return {cw:c.offsetWidth,ch:c.offsetHeight,ww:w.offsetWidth,box:box.offsetWidth,ui:ui.clientWidth,scroll:ui.scrollWidth,btn:w.querySelector('.mapb').offsetLeft+w.querySelector('.mapb').offsetWidth}});
  if(r.scroll>r.ui+1)notes.push(label+' menu scrolls sideways '+JSON.stringify(r));if(r.cw>r.box+1||r.cw>r.ww+1)notes.push(label+' map wider than its column '+JSON.stringify(r));if(Math.abs(r.cw/r.ch-2)>.05)notes.push(label+' map stretched '+JSON.stringify(r));if(r.btn>r.cw+1||r.cw-r.btn>20)notes.push(label+' buttons off the map edge '+JSON.stringify(r));console.error(label,JSON.stringify(r))};
 for(const [w,h] of sizes){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(600);await p.evaluate(()=>menu('Map'));await p.waitForTimeout(300);await check(w+'x'+h);
  if(w===950){await p.evaluate(()=>mapZoom(1.5));const bb=await p.locator('#fm').boundingBox();await p.mouse.move(bb.x+200,bb.y+100);await p.mouse.down();await p.mouse.move(bb.x+80,bb.y+60,{steps:5});await p.mouse.up();const v1=await p.evaluate(()=>JSON.stringify(MAPV));await p.mouse.move(bb.x+250,bb.y+150);await p.waitForTimeout(700);const v2=await p.evaluate(()=>JSON.stringify(MAPV));if(v1!==v2)notes.push('map keeps moving after letting go '+v1+' '+v2);
   await check('950 zoomed+dragged');await p.screenshot({path:(process.env.SHOT||'/tmp')+'/map-desk.png'})}}
 /* resize while the map is open */
 await p.setViewportSize({width:1366,height:800});await p.waitForTimeout(600);await p.evaluate(()=>menu('Map'));await p.setViewportSize({width:600,height:700});await p.waitForTimeout(800);await check('shrunk while open');
 console.log(JSON.stringify({notes,errs:[...new Set(e)]}));await b.close()})();
