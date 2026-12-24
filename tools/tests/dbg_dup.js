const L=require('./lib'),INV=require('./inv');(async()=>{const b=await L.browser();const {p,e}=await L.open(b,'desk','d');const notes=[];p.on('dialog',d=>d.accept());await L.newWorld(p,notes);
const r=await p.evaluate((INVs)=>{const INV=eval("("+INVs+")");CO.money+=500000;CO.lvl=6;for(let i=0;i<BASES.length;i++)buyBase(i);while(CO.fleet.length<4)buyTruck('rancher');while(CO.staff.length<3){if(!CO.cands.length)genCands();hire(0)}
 PK.filter(canBuyP).forEach(k=>buyProd(k,6,1));resume();const out=[];
 for(let d=0;d<12;d++){while(CO.calls.length)acceptCall(0);while(CO.leads.length)acc(0);const bad=INV();if(bad.length)out.push(CO.day+': '+bad.join(','));
  const ids={};CO.cust.forEach(c=>{(ids[c.name]=ids[c.name]||[]).push([c.id,c.lot,c.unit,c.plan])});for(const k in ids)if(ids[k].length>1)out.push(CO.day+' same name '+k+' '+JSON.stringify(ids[k]));
  CO.t=WORKEND+1;endDay();resume()}return out},INV.toString());console.log(JSON.stringify(r,null,1));console.log(e);await b.close()})();
