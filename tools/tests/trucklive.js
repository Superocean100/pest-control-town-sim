/* parked trucks that change while they're joined: after every change the joined picture must match the real parts.  node trucklive.js */
const L=require('./lib');(async()=>{const b=await L.browser();const notes=[];let ok=0;const is=(n,v)=>{if(v)ok++;else notes.push('FAIL '+n);console.error(v?'ok':'FAIL',n)};
const {p,e}=await L.open(b,'desk','live');p.on('dialog',d=>d.accept().catch(()=>{}));await L.newWorld(p,notes,'alpha');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),O={};CO.tut=99;CO.lvl=60;CO.money=9e7;resume();await W(300);mode='menu';drv=-1;const f0=CO.fleet[0],mk=(t,o)=>{const f=JSON.parse(JSON.stringify(f0));delete f.uid;f.t=t;f.trl=null;f.x=0;f.z=0;f.h=0;Object.assign(f,o||{});return f};
 const S=new T.Scene();S.add(new T.HemisphereLight(0xffffff,0x8a9080,.72));const d=new T.DirectionalLight(0xffffff,.5);d.position.set(3,6,4);S.add(d);const C=new T.PerspectiveCamera(40,1.5,.1,200),RT=new T.WebGLRenderTarget(300,200);
 const px=g=>{const P=g.parent;S.add(g);ren.setRenderTarget(RT);const A=[];for(const a of [.7,3.6]){C.position.set(g.position.x+Math.sin(a)*13,6,g.position.z+Math.cos(a)*13);C.lookAt(g.position.x,1,g.position.z);ren.render(S,C);const q=new Uint8Array(240000);ren.readRenderTargetPixels(RT,0,0,300,200,q);A.push(q)}ren.setRenderTarget(null);if(P)P.add(g);else S.remove(g);return A};
 const df=(A,B)=>{let n=0;A.forEach((a,j)=>{for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-B[j][i])+Math.abs(a[i+1]-B[j][i+1])+Math.abs(a[i+2]-B[j][i+2])>24)n++});return n};
 const BT=buildingsTick;buildingsTick=()=>{};const spin=n=>{for(let i=0;i<n;i++)tbTick(FL[1].position.x,FL[1].position.z)};
 const step=async(name,t,opt,chg)=>{try{CO.fleet=[f0,mk(t,opt)];truckUid&&truckUid(CO.fleet[1]);clearFleet();CO.fleet.forEach((x,i)=>mkFleet(i));await W(60);TBK.get(FL[1])&&(TBK.get(FL[1]).n=0);spin(80);const g0=FL[1],was=TBK.get(g0).on,A=px(g0);const x=chg(g0,CO.fleet[1]);if(x&&x.then)await x;await W(60);spin(8);const g=FL[1],shown=px(g);tbOff(g);const real=px(g);O[name]={joined:!!was,changed:df(A,real),wrong:df(shown,real)}}catch(x){O[name]={err:x.message+' '+String(x.stack).split('\n')[1]}}};
 await step('repaint','h250',{},(g,f)=>{f.paint=(f.paint+3)%PAINT.length;applyPaint(1)});
 await step('part hidden','h250',{},g=>{(g.reelMs||[]).forEach(m=>m.visible=false);g.children[3].visible=false});
 await step('part moved','h350',{},g=>{g.children.filter(o=>o.isMesh&&!o.userData.tbk&&tbOK(o)).sort((a,b)=>b.scale.x*b.scale.y*b.scale.z-a.scale.x*a.scale.y*a.scale.z)[0].position.y+=1.5});
 await step('winter gear','h250',{},(g,f)=>{const s0=season;season=()=>3;try{for(const n of ['seasonGear','truckWinter','sgLook','snowGear'])if(typeof window[n]==='function')window[n](1)}finally{season=s0}(g.reelMs||[]).forEach(m=>m.visible=!m.visible)});
 await step('trailer on','h350',{},(g,f)=>{const k=Object.keys(TRAILERS)[0];f.trl={t:k,items:[],load:[]};trailerLook(1)});
 await step('model replaced','h250',{},(g,f)=>{f.t='van';sc.remove(g);mkFleet(1)});
 const car=Object.keys(CARS)[0],pop=Object.keys(CPOP)[0];
 await step('car kit',car,{},(g,f)=>{const c=CARS[car],K=Array.isArray(c.kits)?c.kits.map(k=>k.id):Object.keys(c.kits||{});carX(f).kit=K[0];clearFleet();CO.fleet.forEach((x,i)=>mkFleet(i))});
 await step('pop-up lights',pop,{},g=>carPop(g,1));
 /* a friend drives off: it moves with its joined body, no stale parts, and turning wheels bring back the real ones */
 {CO.fleet=[f0,mk(car)];clearFleet();CO.fleet.forEach((x,i)=>mkFleet(i));await W(60);spin(80);const g=FL[1];g.position.x+=20;let bad=0;for(let i=0;i<20;i++){if(g.whl)g.whl.forEach(w=>w.i.rotation.x+=.4);spin(4)}const a=px(g);tbOff(g);O.friend={joined:true,changed:99,wrong:df(a,px(g))}}
 /* first person hides your own truck, others stay */
 CO.fleet=[f0,mk('h250')];clearFleet();CO.fleet.forEach((x,i)=>mkFleet(i));await W(60);spin(80);drv=1;const fp=OPT.fp;OPT.fp=true;camUpd();spin(4);O.fp=!FL[1].visible&&!TBK.get(FL[1]).on;OPT.fp=fp;drv=-1;camUpd();O.back=FL[1].visible;
 /* joining cost and leftovers */
 let t=0,n=0;const g=FL[1];for(let i=0;i<10;i++){tbOff(g);const q=performance.now();tbOn(g,TBK.get(g));t+=performance.now()-q;n++}O.ms=+(t/n).toFixed(1);tbOff(g);const m0=ren.info.memory.geometries;for(let i=0;i<12;i++){sc.remove(FL[1]);mkFleet(1);TBK.get(FL[1])||tbTick(0,0);TBK.get(FL[1]).n=0;spin(60);px(FL[1])}O.leak=ren.info.memory.geometries-m0;buildingsTick=BT;return O});
for(const k in r){const v=r[k];if(v&&typeof v==='object')is(k+' '+JSON.stringify(v),!v.err&&v.wrong<60&&(v.changed>=(k==='part moved'?60:1)||!v.joined))}is('first person',r.fp&&r.back);is('join time '+r.ms+' ms',r.ms<40);is('no leftovers '+r.leak,r.leak<=3);
console.log(JSON.stringify({ok,notes,errs:e}));await b.close()})();
