const L=require('./lib');(async()=>{const b=await L.browser();const {p,e}=await L.open(b,'desk','n');const notes=[];p.on('dialog',d=>d.accept());await L.newWorld(p,notes);
console.log(await p.evaluate(()=>{const o={};o.lvl=CO.lvl;o.Blocked=lkd(PRs.B);o.Blvl=PRs.B.lvl;o.canB=canBuyP('B');o.buyable=PK.filter(canBuyP);const m0=CO.money;buyProd('B',1,1);o.spent=m0-CO.money;
 CO.money+=5e6;CO.lvl=8;for(let i=0;i<BASEL.length;i++)buyBase(i);o.garage=garageCap();o.bases=CO.bases;const f0=CO.fleet.length;for(let i=0;i<15;i++)buyTruck('rancher');o.fleetAdded=CO.fleet.length-f0;o.techCap=techCap();return o}));
console.log(e);await b.close()})();
