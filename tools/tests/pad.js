/* fake wheels and controllers: nothing may move, turn or scroll by itself, and real input must still work.  node pad.js */
const L=require('./lib');(async()=>{const b=await L.browser();const notes=[];const {p,e}=await L.open(b,'desk','pad');await L.newWorld(p,notes);
 const G29='G29 Driving Force Racing Wheel (Vendor: 046d Product: c24f)',XB='Xbox 360 Controller (XInput STANDARD GAMEPAD)',GEN='Generic USB Joystick (Vendor: 0079 Product: 0006)';
 await p.evaluate(()=>{window.mk=(index,id,mapping,axes,n)=>({index,id,mapping,axes,connected:true,timestamp:1,buttons:Array.from({length:n||17},()=>({pressed:false,value:0}))});window.GP=[];Object.defineProperty(navigator,'getGamepads',{value:()=>GP,configurable:true});
  window.rs0=()=>{PADST={};PADI=null;PADP=[];OPT.ctl='auto';keys={}};if(CO)CO.tut=99});
 const st=()=>p.evaluate(()=>({cy,x:pl.position.x,z:pl.position.z,mode,sc:ui.scrollTop}));
 const watch=async(ms=1500)=>{const a=await st();await p.waitForTimeout(ms);const c=await st();return {turn:Math.abs(c.cy-a.cy),walk:Math.hypot(c.x-a.x,c.z-a.z),scroll:Math.abs(c.sc-a.sc),mode:c.mode}};
 const still=(n,r)=>{console.error(n,JSON.stringify(r));if(r.turn>.02||r.walk>.05||r.scroll>1)notes.push(n+' moved by itself '+JSON.stringify(r))};
 const moves=(n,r,k)=>{console.error(n,JSON.stringify(r));if(r[k]<.1)notes.push(n+' did not work '+JSON.stringify(r))};
 const plug=f=>p.evaluate(f,{G29,XB,GEN});await p.evaluate(()=>resume());
 const w=[0,1,1,0,0,1,0,0,0,3.28];
 await p.evaluate(([id,a])=>{rs0();GP=[mk(0,id,'',a,25)]},[G29,w]);still('wheel idle',await watch());
 await p.evaluate(()=>{GP[0].axes[0]=.5;GP[0].axes[2]=-1});still('wheel turned and gas pressed, on foot',await watch());
 await p.evaluate(()=>{GP[0].axes[2]=1;menu('Settings');SETPG='Controls';menu('Settings');ui.scrollTop=60});still('wheel, menu open',await watch());await p.evaluate(()=>resume());
 await p.evaluate(([id,a])=>{rs0();GP=[mk(0,id,'',a.map(()=>0),25)]},[G29,w]);await p.waitForTimeout(200);await p.evaluate(a=>{GP[0].axes=a},w);still('wheel that starts at zeros then wakes',await watch());
 await p.evaluate(([id,a,x])=>{rs0();GP=[mk(0,id,'',a,25),mk(1,x,'standard',[0,0,0,0])]},[G29,w,XB]);still('wheel + controller idle',await watch());
 await p.evaluate(()=>{GP[1].axes=[0,0,1,0]});moves('controller camera with wheel plugged in',await watch(),'turn');
 await p.evaluate(()=>{GP[1].axes=[0,1,0,0]});moves('controller walk with wheel plugged in',await watch(),'walk');
 await p.evaluate(()=>{GP[1].axes=[0,0,0,0]});still('controller let go',await watch());
 await p.evaluate(x=>{rs0();GP=[mk(0,x,'standard',[0,0,0,0])]},XB);still('controller idle',await watch());
 await p.evaluate(()=>{GP[0].axes=[0,0,-1,0]});moves('controller camera held 4s',await watch(4000),'turn');moves('controller camera still held',await watch(600),'turn');
 await p.evaluate(x=>{rs0();GP=[mk(0,x,'',[0,0,-1,0,0,-1])]},GEN);still('unmapped controller, trigger on camera axis',await watch());
 await p.evaluate(()=>{GP[0].axes=[0,-1,-1,0,0,-1]});moves('unmapped controller walk',await watch(),'walk');
 /* the same truck with nothing plugged in, to compare */
 const base=await p.evaluate(async()=>{rs0();GP=[];const f=CO.fleet[0];const w=ms=>new Promise(r=>setTimeout(r,ms));drv=0;pl.visible=false;await w(1200);const x0=f.x,z0=f.z;await w(1200);const r=Math.hypot(f.x-x0,f.z-z0);drv=-1;pl.visible=true;await w(300);return r});console.error('no pad roll',base);
 /* driving with the wheel: it steers, pedals at rest don't drive the truck */
 const d=await p.evaluate(async([id,a])=>{rs0();GP=[mk(0,id,'',a.slice(),25)];const f=CO.fleet[0];drv=0;pl.visible=false;const w=ms=>new Promise(r=>setTimeout(r,ms));await w(1200);const x0=f.x,z0=f.z;await w(1200);const roll=Math.hypot(f.x-x0,f.z-z0);GP[0].axes[0]=.6;await w(200);const v=PADV&&PADV.x;GP[0].axes[0]=0;drv=-1;pl.visible=true;return {roll,v}},[G29,w]);console.error('driving',JSON.stringify(d));
 if(d.roll>base+.1)notes.push('truck rolls by itself with a wheel '+d.roll);/* without the button mapping, a wheel only steers after its guided setup */if(await p.evaluate(()=>typeof whTakes==='function'||typeof whReady!=='function')&&!(d.v>.2))notes.push('wheel does not steer '+d.v);
 console.log(JSON.stringify({notes,errs:[...new Set(e)]}));await b.close()})();
