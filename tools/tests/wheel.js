/* guided wheel setup together with the button mapping, control setups and button test.  node wheel.js */
const L=require('./lib');(async()=>{const b=await L.browser();const notes=[];const {p,e}=await L.open(b,'desk','wheel');p.on('dialog',d=>d.accept().catch(()=>{}));await L.newWorld(p,notes);let ok=0;const is=(n,v)=>{if(v)ok++;else notes.push('FAIL '+n);console.error(v?'ok':'FAIL',n)};const w=ms=>p.waitForTimeout(ms);
 await p.evaluate(()=>{CO.tut=99;window.LOGA=[];const D=doAct;doAct=function(a){LOGA.push(a);return D(a)};const mkp=(index,id,mapping,axes,n)=>({index,id,mapping,axes,connected:true,timestamp:1,buttons:Array.from({length:n},()=>({pressed:false,value:0}))});
  window.GP=[mkp(0,'G29 Driving Force Racing Wheel (Vendor: 046d Product: c24f)','',[0,1,1,0,0,1,0,0,0,3.28],25),mkp(1,'Xbox 360 Controller (XInput STANDARD GAMEPAD)','standard',[0,0,0,0],17)];Object.defineProperty(navigator,'getGamepads',{value:()=>GP,configurable:true});window.B=(g,i,v)=>{GP[g].buttons[i]={pressed:!!v,value:v?1:0}};SETPG='Controller';menu('Settings')});await w(400);
 is('before setup the wheel works by itself',await p.evaluate(()=>!whTakes()&&/Set up/.test(ui.innerText)));
 const ax=(i,v)=>p.evaluate(([i,v])=>{GP[0].axes[i]=v},[i,v]),bt=async(g,i)=>{await p.evaluate(([g,i])=>B(g,i,1),[g,i]);await w(200);await p.evaluate(([g,i])=>B(g,i,0),[g,i]);await w(200)};
 await p.evaluate(()=>{LOGA=[];whStart()});await w(300);for(const v of [-.02,-.08,-.16,-.25,-.1,0]){await ax(0,v);await w(90)}await w(250);is('step 2 is gas',await p.evaluate(()=>WHS&&WHS.n===1));
 for(const a of [2,5]){await ax(a,-1);await w(250);await ax(a,1);await w(300)}is('step 4 is buttons',await p.evaluate(()=>WHS&&WHS.n===3));await bt(0,0);await bt(0,4);await bt(0,5);await bt(0,9);
 is('setup finished '+JSON.stringify(await p.evaluate(()=>[OPT.whl,LOGA])),await p.evaluate(()=>whReady()&&whTakes()&&OPT.whl.gas.i===2&&OPT.whl.brk.i===5&&OPT.whl.b.act.i===0&&OPT.whl.b.menu.i===9&&!LOGA.length&&mode==='menu'));
 is('my mapping leaves the wheel alone',await p.evaluate(()=>{const c=padNow(0);return c&&c.index===1&&PADKIND==='std'}));
 is('extra actions on wheel buttons',await p.evaluate(()=>['slot1','race','endday','setup','photo'].every(a=>WHACT.some(q=>q[0]===a))));
 /* button test with a set up wheel */
 await p.evaluate(()=>{SETPG='Test';menu('Settings');LOGA=[]});await w(200);await p.evaluate(()=>{GP[0].axes[2]=0;GP[0].axes[0]=.2;B(0,9,1)});await w(350);
 const t=await p.evaluate(()=>({g:document.getElementById('tst1v').textContent,s:document.getElementById('tst0v').textContent,m:document.getElementById('tbt9').className+document.getElementById('tbt9').innerText,a:document.getElementById('tan2').textContent,mode,log:LOGA.length,on:testOn()}));is('test page follows the guided setup '+JSON.stringify(t),/^(4|5)\d%/.test(t.g)&&/right/.test(t.s)&&/^on/.test(t.m)&&/menu/i.test(t.m)&&/Gas/.test(t.a)&&t.on&&!t.log);await p.screenshot({path:(process.env.SHOT||'/tmp')+'/wheel-set.png'});
 await p.evaluate(()=>{B(0,9,0);GP[0].axes[2]=1;GP[0].axes[0]=0;SETPG='Controller';resume()});await w(300);
 /* buttons do one thing once */
 await p.evaluate(()=>{LOGA=[]});await bt(0,9);is('menu button presses once',await p.evaluate(()=>LOGA.filter(a=>a==='menu').length===1&&LOGA.length===1));await p.evaluate(()=>{resume();LOGA=[]});await w(150);
 is('controller still walks',await (async()=>{await p.evaluate(()=>{GP[1].axes[1]=-1});await w(200);const r=await p.evaluate(()=>!!PADV&&PADV.y<-.5);await p.evaluate(()=>{GP[1].axes[1]=0});return r})());
 is('nothing spins at rest',await p.evaluate(async()=>{const a=cy;await new Promise(r=>setTimeout(r,700));return Math.abs(cy-a)<.02}));
 /* drive */
 const d=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),f=CO.fleet[0],o={};drv=0;pl.visible=false;await W(800);const D=a=>Math.hypot(f.x-a[0],f.z-a[1]);let a=[f.x,f.z];await W(600);o.idle=D(a);a=[f.x,f.z];GP[0].axes[2]=-1;await W(1500);o.gas=D(a);o.v=tv;o.pv=!!PADV&&Math.abs(PADV.y)>.1;GP[0].axes[2]=1;GP[0].axes[5]=-1;await W(1500);o.b=tv;GP[0].axes[5]=1;await W(200);GP[0].axes[5]=-1;await W(1200);o.rev=tv;GP[0].axes[5]=1;B(0,5,1);await W(150);o.nos=NOSP;B(0,5,0);B(1,11,1);await W(150);o.nosPad=NOSP;B(1,11,0);await W(300);
  OPT.setup='';setupUse('pad');o.padOnly=whTakes();setupUse('kbm');await W(100);o.kbm=[whTakes(),WHI.on];setupUse('wheel');await W(100);o.wh=[whTakes(),WHI.on,!!padNow(0)];setupUse('');o.back=whTakes();
  OPT.whl.on=0;await W(100);o.off=[whTakes(),padSt(GP[0]).wheel];OPT.whl.on=1;drv=-1;pl.visible=true;return o});
 is('gas, brake that holds, then reverse '+JSON.stringify(d),d.idle<.4&&d.gas>1&&!d.pv&&Math.abs(d.b)<.8&&d.rev<-.3);is('nitrous from wheel and controller',d.nos===1&&d.nosPad===1);is('setups choose the wheel or not',!d.padOnly&&!d.kbm[0]&&!d.kbm[1]&&d.wh[0]&&d.wh[1]&&!d.wh[2]&&d.back&&!d.off[0]);
 console.log(JSON.stringify({ok,notes,errs:[...new Set(e)]}));await b.close()})();
