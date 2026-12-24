const L=require('./lib');(async()=>{const b=await L.browser();for(const k of ['desk','phone']){const {p,e}=await L.open(b,k);
 const btns=await p.$$eval('#ui button, #ui .btn, #ui [onclick]',a=>a.map(x=>(x.innerText||'').trim().slice(0,30)+' | '+(x.getAttribute('onclick')||'').slice(0,60)));
 console.log(k,JSON.stringify(btns,null,0));console.log(await p.evaluate(()=>({mode:typeof mode!=='undefined'?mode:null,BUILD,CO:!!window.CO})));await p.screenshot({path:'/tmp/claude-0/s/936408058721/scratchpad/title-'+k+'.png'});console.log(e)}await b.close()})();
