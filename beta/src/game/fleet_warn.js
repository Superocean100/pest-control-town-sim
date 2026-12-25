/* Warnings (split from fleet.js, loads after it) */
/* ---------- warnings ---------- */
function warnings(){var w=[];
 CO.fleet.forEach(function(f,i){if(f.prob)w.push("🔧 "+TRUCKS[f.t].n+" #"+(i+1)+": "+TPROB[f.prob].n+". Tap REPAIR at the truck or pay the dealer's mechanic.");
  else if(f.cond<40)w.push("🛠️ "+TRUCKS[f.t].n+" #"+(i+1)+" is worn out ("+Math.round(f.cond)+"%). Get a tune-up at the Truck dealer.")});
 var idle=techsIdle();if(idle.length){var br=brokenTrucks(),nm=idle.slice(0,3).map(function(s){return s.name}).join(", ")+(idle.length>3?" +"+(idle.length-3)+" more":""),fx=Math.min(br.length,idle.length),cost=mechAllCost();
  w.unshift("👷 <b>"+nm+" can't work: no working truck.</b> "+(fx?(br.length===1?"1 truck is":br.length+" trucks are")+" broken down. ":"")+(idle.length>br.length?"You need "+(idle.length-br.length)+" more truck"+(idle.length-br.length>1?"s":"")+" for everyone to work. ":"")
   +(fx?'<div class="btnrow" style="margin-top:6px">'+btn("🔧 Send the mechanic to fix "+(fx>1?fx+" trucks":"it")+" · "+money(cost),CO.money>=cost,"mechAllBtn(this)",1)+"</div>":""))}
 if(CO.staff.length){var miss={};CO.cust.forEach(function(c){if(!due(c)||c.done||!c.job)return;c.job.list.forEach(function(it){if(it.done||PE[it.p].zone)return;
   var any=Object.keys(PE[it.p].ok).some(function(k){return stockAll(k)>=20});if(!any){var b=Object.keys(PE[it.p].ok).filter(canBuyP).sort(function(a,b2){return PE[it.p].ok[a]-PE[it.p].ok[b2]})[0];
    var m=miss[it.p]||(miss[it.p]={who:[],buy:b});if(m.who.indexOf(c.name)<0)m.who.push(c.name)}})});
  for(var p in miss){var m=miss[p],who=m.who.slice(0,2).join(", ")+(m.who.length>2?" +"+(m.who.length-2)+" more":"");
   w.push("📦 Techs have nothing in storage or trucks for "+PE[p].e+" "+PE[p].n.toLowerCase()+" ("+who+")."+(m.buy?" Buy "+PRs[m.buy].n+" and put it in storage or their truck.":" Needs a license."))}}
 return w}
function warnHtml(){var w=warnings();return w.length?`<div class="box warn"><h3>⚠️ Warnings (${w.length})</h3>${w.map(function(x){return `<div class="row" style="display:block">${x}</div>`}).join("")}</div>`:""}
