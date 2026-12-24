/* shared helpers for the bug hunt tests: open the beta locally, collect errors */
const {chromium,devices}=require('playwright');
const BASE=process.env.BASE||'http://localhost:8000/beta/';
const MPURL=process.env.MPURL||'http://127.0.0.1:8787';
async function browser(){return chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})}
async function ctx(b,kind){const o=kind==='phone'?{...devices['iPhone 13']}:kind==='phoneL'?{...devices['iPhone 13 landscape']}:kind==='se'?{...devices['iPhone SE']}:{viewport:{width:1366,height:800}};
 const c=await b.newContext(o);await c.addInitScript(u=>{try{Storage.prototype.setItem.call(localStorage,'beta:pcs-mpurl',u);Storage.prototype.setItem.call(localStorage,'pcs-mpurl',u)}catch(e){}},MPURL);return c}
/* a qa_ account on the LOCAL test server only; sets the sign-in cookie the game reads */
async function signIn(c,u){const r=await fetch(MPURL+'/api/auth/signup',{method:'POST',headers:{'Content-Type':'application/json','X-Internal':'localtest'},body:JSON.stringify({u,pw:'qa_pass123'})});let j=await r.json();
 if(!j.token){const r2=await fetch(MPURL+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json','X-Internal':'localtest'},body:JSON.stringify({u,pw:'qa_pass123'})});j=await r2.json()}
 if(!j.token)throw new Error('signin '+JSON.stringify(j));await c.addCookies([{name:'pcsauth',value:j.token,url:BASE}]);return j}
function watch(p,tag){const errs=[];p.on('pageerror',e=>errs.push(tag+' PAGEERROR '+e.message+' @'+(e.stack||'').split('\n')[1]));
 p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_NAME|net::|Failed to load resource/.test(m.text()))errs.push(tag+' CONSOLE '+m.text())});
 p.on('requestfailed',r=>{if(!/sparrow|favicon/.test(r.url()))errs.push(tag+' REQFAIL '+r.url()+' '+(r.failure()||{}).errorText)});return errs}
async function open(b,kind,tag){const c=await ctx(b,kind);const p=await c.newPage();const e=watch(p,tag||kind);await p.goto(BASE);await p.waitForTimeout(2500);return {c,p,e}}
/* new world through the real buttons: Let's go -> Single player/New game -> New world (slot) -> Create world */
async function newWorld(p,notes,seedStr){const tap=async(loc,n)=>{if(await loc.count()&&await loc.first().isVisible()){await loc.first().click({timeout:3000}).catch(x=>notes.push('tap fail '+n));await p.waitForTimeout(700);return true}notes.push('missing '+n);return false};
 if(await p.locator('text=Let\'s go').count())await tap(p.locator('text=Let\'s go'),'lets go');
 await tap(p.locator('#ui button',{hasText:/Single player|New game/}),'single player');
 await tap(p.locator('#ui button',{hasText:'New world'}),'new world slot');
 if(seedStr)await p.fill('#seedin',seedStr).catch(()=>notes.push('no seed box'));
 await tap(p.locator('#ui button',{hasText:'Create world'}),'create world');
 await p.waitForFunction(()=>mode!=='title'&&window.CO,null,{timeout:60000}).catch(()=>notes.push('world did not start'));await p.waitForTimeout(2500)}
module.exports={signIn,newWorld,browser,ctx,watch,open,BASE,MPURL};
