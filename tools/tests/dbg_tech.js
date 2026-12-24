const L=require('./lib');(async()=>{const b=await L.browser();const {p,e}=await L.open(b,'desk','d');const notes=[];p.on('dialog',d=>d.accept());await L.newWorld(p,notes,'bug1');
const r=await p.evaluate(()=>{CO.money+=500000;CO.lvl=6;for(let i=0;i<BASES.length;i++)buyBase(i);while(CO.fleet.length<4)buyTruck('rancher');while(CO.staff.length<3){if(!CO.cands.length)genCands();hire(0)}
 PK.filter(canBuyP).forEach(k=>buyProd(k,6,1));resume();const out=[];
 for(let d=0;d<5;d++){while(CO.calls.length)acceptCall(0);while(CO.leads.length)acc(0);
  const pairs=techPairs().map(q=>q.s.name+'->'+q.ti+(q.lent?'(lent)':''));const probs=CO.fleet.map(f=>f.prob||'ok');const dueN=CO.cust.filter(c=>due(c)&&!c.done).length;
  const caps=CO.staff.map(s=>stopsNow(s));CO.t=WORKEND+1;endDay();const t=document.getElementById('ui').innerText;
  out.push({day:CO.day-1,pairs,probs,caps,dueN,lines:t.split('\n').filter(x=>/✅|❌|Missed|no working/.test(x)).slice(0,14)});resume()}
 return out});console.log(JSON.stringify(r,null,1));console.log(e);await b.close()})();
