/* bug reports from the game and from Discord end up in one list, with the same statuses, and players hear when it's fixed.
   Uses the LOCAL game server (server/ on localhost:8787, keys read from server/.dev.vars) and a pretend Discord.  node reports.js */
const L=require('./lib'),fs=require('fs'),path=require('path'),os=require('os'),R=path.join(__dirname,'../..'),S=L.MPURL;
const KEY=Object.fromEntries(fs.readFileSync(R+'/server/.dev.vars','utf8').split('\n').filter(x=>x.includes('=')).map(x=>[x.split('=')[0].trim(),x.slice(x.indexOf('=')+1).trim().replace(/^"|"$/g,'')]));
let ok=0;const notes=[],is=(n,v,x)=>{if(v)ok++;else notes.push('FAIL '+n+' '+JSON.stringify(x||'').slice(0,300));console.error(v?'ok':'FAIL',n)};
const post=async(p,b,h)=>{const r=await fetch(S+p,{method:'POST',headers:{'Content-Type':'application/json',...h},body:JSON.stringify(b||{})});return {s:r.status,j:await r.json()}};
const adm=(p,b)=>post('/api/admin/'+p,b,{'X-Admin-Key':KEY.ADMIN_KEY}),bugs=(p,b)=>post('/api/bugs/'+p,b,{'X-Bugs-Key':KEY.BUGS_KEY});
(async()=>{
 /* the real bot code, with a pretend Discord */
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bot-'));for(const f of ['bot.js','reports.js'])fs.copyFileSync(R+'/discord-bot/'+f,dir+'/'+f);fs.writeFileSync(dir+'/package.json','{"type":"module"}');const bot=(await import(dir+'/bot.js')).default;
 const k=await crypto.subtle.generateKey({name:'Ed25519'},true,['sign','verify']),hex=b=>Buffer.from(b).toString('hex'),pub=hex(await crypto.subtle.exportKey('raw',k.publicKey));
 const D=[];let closed=false;const real=globalThis.fetch;globalThis.fetch=async(u,o)=>{u=String(u);if(!u.startsWith('https://discord.com/'))return real(u,o);D.push({m:o.method,p:u.slice(27),b:o.body&&JSON.parse(o.body)});if(closed&&/@me\/channels/.test(u))return new Response('{}',{status:403});return new Response(JSON.stringify({id:'99'}),{status:200})};
 const DB={ran:[],prepare(q){const s={bind(){return s},first:async()=>null,run:async()=>{DB.ran.push(q)},all:async()=>({results:[]})};return s},batch:async()=>[]};
 const env={PUBLIC_KEY:pub,DISCORD_TOKEN:'x',GAME_ADMIN_KEY:KEY.ADMIN_KEY,DB,GAME:{fetch:(u,o)=>real(String(u).replace('https://pest-control-mp',S),o)}};
 const wait=[],ctx={waitUntil:p=>wait.push(p)},settle=async()=>{while(wait.length)await wait.shift()};
 const act=async(i,bad)=>{const body=JSON.stringify({guild_id:'1584773010869714967',token:'t',...i}),ts='1',sig=hex(await crypto.subtle.sign('Ed25519',k.privateKey,new TextEncoder().encode(ts+body)));const r=await bot.fetch(new Request('https://bot/',{method:'POST',body,headers:{'X-Signature-Ed25519':bad?'0'.repeat(128):sig,'X-Signature-Timestamp':ts}}),env,ctx);const j=r.status===200?await r.json():{status:r.status};await settle();return j};
 const id='7'+Date.now(),user={id,username:'qa_disc'},mem={user,roles:[],permissions:'0'},boss={user,roles:[],permissions:'32'},fill=o=>Object.entries(o).map(([a,b])=>({components:[{custom_id:a,value:b}]}));
 is('unsigned messages are refused',(await act({type:1},true)).status===401);is('Discord ping',(await act({type:1})).type===1);
 const st=await bot.fetch(new Request('https://bot/setup'),env,ctx),cmds=(D.find(x=>x.m==='PUT')||{}).b||[];is('setup adds both commands',st.status===200&&cmds.map(c=>c.name).join()==='playtest,reports',cmds);
 let j=await act({type:2,member:mem,data:{name:'reports',options:[{name:'panel'}]}});is('only staff can post the buttons',/Only staff/.test(j.data.content));
 D.length=0;await act({type:2,member:boss,data:{name:'reports',options:[{name:'panel'}]}});is('buttons posted in both channels',D.filter(x=>/^\/channels/.test(x.p)&&x.b.components).length===2,D);
 j=await act({type:3,member:mem,data:{custom_id:'report:bug'}});const q=j.data.components.map(c=>c.components[0]);is('the bug form asks 4 things',j.type===9&&q.map(x=>x.custom_id).join()==='text,steps,device,build'&&q[0].required&&!q[1].required&&q.every(x=>x.label.length<=45&&(x.placeholder||'').length<=100),q);
 j=await act({type:3,member:mem,data:{custom_id:'report:idea'}});is('the idea form',j.type===9&&j.data.components.length===1);
 j=await act({type:3,member:mem,data:{custom_id:'report:toString'}});is('odd buttons are refused',j.type===4);j=await act({type:3,member:mem,data:{custom_id:'approve:1'}});is('players cannot approve playtests',/Only staff/.test(j.data.content));
 D.length=0;await act({type:5,member:mem,data:{custom_id:'report:bug',components:fill({text:'<b>qa</b> truck sank @everyone',steps:'park at the lake',device:'Windows PC',build:''})}});is('player gets a thank-you',/Thanks/.test(((D[0]||{}).b||{}).content),D);
 await act({type:5,member:mem,data:{custom_id:'report:idea',components:fill({text:'qa add boats'})}});
 let l=(await bugs('list',{})).j.reports.filter(r=>r.u==='qa_disc (Discord)'),B=l.find(r=>r.kind==='bug'),I=l.find(r=>r.kind==='idea');is('both are on the list',l.length===2&&B&&I&&B.src==='discord'&&B.st==='new'&&!B.done&&B.steps==='park at the lake'&&B.device==='Windows PC'&&/^🐞 BUG: /.test(B.text)&&/^💡 SUGGESTION: /.test(I.text),l);
 is('the list never shows Discord ids beyond the key',!l.some(r=>r.duser));
 /* in game: exactly what the web game sends today, and with the new answers */
 const b=await L.browser(),c=await L.ctx(b,'se'),un='qa_r'+Date.now().toString(36).slice(-6),tok=(await L.signIn(c,un)).token;const p=await c.newPage(),errs=L.watch(p,'game');await p.goto(L.BASE);await p.waitForTimeout(2500);
 is('the web game can still send one',await p.evaluate(async t=>{try{return (await mpApi('/api/report',{tok:t,text:'🐞 BUG: qa web',log:logReport(),build:BUILD,ch:CHANNEL})).ok}catch(x){return x.message}},tok)===true);
 await post('/api/report',{tok,text:'qa unity',kind:'bug',steps:'one two',device:'Windows 11',build:'SR 1.0',ch:'unity',log:'log'});
 l=(await bugs('list',{})).j.reports.filter(r=>r.u===un);const W=l.find(r=>/qa web/.test(r.text)),U=l.find(r=>/qa unity/.test(r.text));is('game reports are on the same list',W&&U&&W.src==='game'&&W.kind==='bug'&&U.ch==='unity'&&U.steps==='one two'&&U.build==='SR 1.0'&&W.st==='new',l);
 const mine=async()=>(await post('/api/reports/mine',{tok})).j.reports;let m=await mine();is('players see their own reports only',m.length===2&&m.every(x=>x.st==='new'&&x.label==='Sent'&&!x.news),m);is('not without signing in',(await post('/api/reports/mine',{tok:'x.y'})).s===401);
 /* statuses */
 await bugs('mark',{id:B.id,st:'looking'});D.length=0;await bot.scheduled({},env,ctx);await settle();is('no DM while looking into it',!D.length&&(await bugs('list',{})).j.reports.some(r=>r.id===B.id&&r.st==='looking'));
 await bugs('mark',{id:B.id,st:'fixed',note:'fixed: internal words'});await bugs('mark',{id:I.id,note:'needs owner: big'});await bugs('mark',{id:U.id,note:'fixed in SR 1.0: x'});await bugs('mark',{id:W.id,note:'test report, ignored'});
 D.length=0;await bot.scheduled({},env,ctx);await settle();const dm=D.filter(x=>/^\/channels\/99/.test(x.p));is('one DM, to the right player, without internal notes',dm.length===1&&D[0].b.recipient_id===id&&/fixed!/.test(dm[0].b.content)&&!/internal/.test(dm[0].b.content)&&dm[0].b.allowed_mentions.parse.length===0,D);
 D.length=0;await bot.scheduled({},env,ctx);await settle();is('never told twice',!D.length);await bugs('mark',{id:B.id,note:'fixed again'});await bot.scheduled({},env,ctx);await settle();is('marking it fixed again sends nothing',!D.length);
 m=await mine();const mu=m.find(x=>/unity/.test(x.text));is('in game it says fixed, once as news',mu.st==='fixed'&&mu.label==='Fixed'&&mu.news&&!m.find(x=>/web/.test(x.text)).news&&!(await mine()).some(x=>x.news),m);
 const all=(await bugs('list',{all:true})).j.reports;is('old-style notes still set the status',all.find(r=>r.id===I.id).st==='owner'&&all.find(r=>r.id===W.id).st==='closed'&&all.find(r=>r.id===I.id).done);
 closed=true;await bugs('mark',{id:I.id,st:'fixed'});D.length=0;await bot.scheduled({},env,ctx);await settle();closed=false;await bot.scheduled({},env,ctx);await settle();is('closed DMs cause no trouble',D.length===1,D);
 /* safety */
 is('wrong keys are refused',(await post('/api/admin/report/add',{duser:'1',text:'x'},{'X-Admin-Key':'no'})).s===403&&(await post('/api/admin/report/outbox',{},{'X-Bugs-Key':KEY.BUGS_KEY})).s===403&&(await post('/api/bugs/list',{},{'X-Bugs-Key':'no'})).s===403);
 is('odd statuses are refused',(await bugs('mark',{id:B.id,st:'constructor'})).s===400&&(await adm('report/status',{id:B.id,st:'__proto__'})).s===400&&(await adm('report/status',{id:'user:'+un,st:'new'})).s===404);
 let lim=0;for(let i=0;i<12;i++)if((await adm('report/add',{duser:id,name:'qa_disc',text:'qa '+i})).s===429)lim++;is('10 a day per person',lim===4,lim);
 const good=env.GAME.fetch;env.GAME.fetch=async()=>{throw new Error('down')};D.length=0;await act({type:5,member:mem,data:{custom_id:'report:bug',components:fill({text:'qa down',steps:'',device:'x',build:''})}});is('a clear message when the server is down',/try again/.test(((D[0]||{}).b||{}).content||''),D);env.GAME.fetch=good;
 /* the admin page */
 const ap=await b.newPage({viewport:{width:900,height:1000}}),ae=[];ap.on('pageerror',e=>ae.push(e.message));ap.on('dialog',d=>d.accept());await ap.goto(S+'/admin');await ap.fill('#key',KEY.ADMIN_KEY);await ap.click('text=Open');await ap.waitForSelector('#rp select');const t=await ap.locator('#rp').innerText();is('admin page shows where each came from',/💬 Discord/.test(t)&&/🎮 In game unity/.test(t)&&/To make it happen: park at the lake/.test(t)&&/Device: Windows PC/.test(t)&&!(await ap.locator('#rp b b').count()),t.slice(0,300));
 const ix=await ap.evaluate(i=>REP.findIndex(r=>r.id===i),W.id);await ap.locator('#rp select').nth(ix).selectOption('planned');await ap.waitForTimeout(800);is('changing a status there works',(await bugs('list',{all:true})).j.reports.find(r=>r.id===W.id).st==='planned');if(process.env.SHOT)await ap.locator('#rp').screenshot({path:process.env.SHOT+'/admin.png'});
 is('no page errors',!ae.length&&!errs.length,ae.concat(errs));
 for(const r of (await bugs('list',{all:true})).j.reports)if(r.u===un||r.u==='qa_disc (Discord)')await adm('report/del',{id:r.id});await adm('user/del',{u:un});is('cleaned up',!(await bugs('list',{all:true})).j.reports.some(r=>/^qa_/.test(r.u)));
 console.log(JSON.stringify({ok,notes,errs}));await b.close();fs.rmSync(dir,{recursive:true});process.exit(0)})().catch(e=>{console.error(e);console.log(JSON.stringify({ok,notes:notes.concat('CRASH '+e.message),errs:[]}));process.exit(1)});
