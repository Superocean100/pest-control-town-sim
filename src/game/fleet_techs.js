/* Techs loading up and sending the mechanic (split from fleet.js, loads after it) */
/* ---------- techs ---------- */
/* Each morning techs walk from the storage room to their trucks, loading what today's stops need */
var TW=[];
function storageSpot(){for(var i=BASES.length-1;i>=0;i--)if(CO.bases[i])return BASEL[i].m;return HQM}
function morningLoad(){TW.forEach(function(w){sc.remove(w.g)});TW=[];CO.techLog=[];
 var PR0=techPairs(),trucks=PR0.map(function(p){return p.ti});if(!CO.staff.length||!trucks.length)return;
 var crew=PR0.map(function(p){return p.s}),need={};
 CO.cust.forEach(function(c){if(!due(c)||c.done||!c.job)return;c.job.list.forEach(function(it){if(it.done)return;var best=null,bt=99;for(var k in PE[it.p].ok){if(stockAll(k)>=20&&PE[it.p].ok[k]<bt){bt=PE[it.p].ok[k];best=k}}if(best)need[best]=(need[best]||0)+20})});
 var ti=0;Object.keys(need).forEach(function(k){var have=0;trucks.forEach(function(t){have+=countIn("tr"+t,k)});var want=need[k]-have,inSt=countIn("st",k);if(want<=0||inSt<=0)return;
  var mv=Math.min(want,inSt),t=trucks[ti++%crew.length],left=addItem({k:k,u:mv},["tr"+t]);useFrom(["st"],k,mv-left);
  if(mv-left>0)CO.techLog.push(crew[(ti-1)%crew.length].name+" loaded "+Math.round(mv-left)+" units of "+PRs[k].n)});
 var st=storageSpot();crew.forEach(function(s,j){var f=CO.fleet[trucks[j]],g=person(0xf2a900,sc,{job:"tech"});box(.5,.4,.4,0x9a6a3a,0,1.3,.4,g);
  g.position.set(st[0],0,st[1]);TW.push({g:g,a:[st[0],st[1]],b:[f.x,f.z],d:j*8})})}
function techTick(){if(!TW.length||afterHours())return;var t=CO.t-DAY0;TW.forEach(function(w){var k=Math.max(0,Math.min(1,(t-w.d)/45));
 w.g.visible=k<1&&t>=w.d-20;var x=w.a[0]+(w.b[0]-w.a[0])*k,z=w.a[1]+(w.b[1]-w.a[1])*k;w.g.position.set(x,0,z);w.g.rotation.y=Math.atan2(w.b[0]-w.a[0],w.b[1]-w.a[1]);w.g.children[2].rotation.x=Math.sin(t*3)*.4})}

/* ---------- techs who can't work because their truck is broken ---------- */
function techsIdle(){if(!CO.staff.length)return [];var on=techPairs().map(function(p){return p.s});return CO.staff.filter(function(s){return on.indexOf(s)<0})}
/* broken trucks the mechanic can reach, cheapest repair first */
function brokenTrucks(){return CO.fleet.map(function(f,i){return i}).filter(function(i){var f=CO.fleet[i];return f.prob&&TPROB[f.prob]&&f.on==null&&!(typeof isCar==="function"&&isCar(f.t))}).sort(function(a,b){return probCost(CO.fleet[a])-probCost(CO.fleet[b])})}
function mechAllList(){return brokenTrucks().slice(0,techsIdle().length)}
function mechAllCost(){return mechAllList().reduce(function(t,i){return t+probCost(CO.fleet[i])+100},0)}/* same price as calling the mechanic out to each one */
function mechAll(){var L=mechAllList(),c=mechAllCost();if(!L.length)return;if(CO.money<c){toast("Not enough money");return}
 CO.money-=c;L.forEach(function(i){var f=CO.fleet[i];logEv("mechanic fixed "+f.prob+" truck "+i);f.prob=null;f.cond=Math.max(f.cond,70)});fleetMarks();_wn=null;SFX.play("cash");toast("🔧 Mechanic fixed "+L.length+" truck"+(L.length>1?"s":"")+"."+(techsIdle().length?"":" Your techs can work today."));save()}
function mechAllBtn(b){var r=b.closest(".row"),sum=!!ui.querySelector(".daysum");mechAll();/* the day summary must stay open: it has the button that starts the day */
 if(!sum)menu(tab);else if(r)r.textContent=typeof coopGuest==="function"&&coopGuest()||!techsIdle().length||!brokenTrucks().length?"🔧 The mechanic is on it.":"👷 Some techs still have no working truck."}

/* automatic repairs (CO.autoMech, off unless you turn it on): each morning the mechanic fixes the trucks your techs need, cheapest first, as long as there's money */
function mechMorning(){var L=mechAllList();brokenTrucks().forEach(function(i){var u=CO.fleet[i].uid;if(L.indexOf(i)<0&&u!=null&&CO.staff.some(function(s){return s.tk===u}))L.push(i)});
 if(!CO.staff.length||!L.length)return "";var ok=[],no=0,sum=0;L.forEach(function(i){var f=CO.fleet[i],c=probCost(f)+100;if(CO.money<c){no++;return}CO.money-=c;sum+=c;logEv("morning repair "+f.prob+" truck "+i);ok.push(TRUCKS[f.t].n+" #"+(i+1));f.prob=null;f.cond=Math.max(f.cond,70)});
 fleetMarks();_wn=null;return (ok.length?"The mechanic fixed "+ok.join(", ")+" for "+money(sum)+". ":"")+(no?"Not enough money to fix "+no+" more.":"")}
function mechAutoSet(v){CO.autoMech=v?1:0;save();if(mode==="menu")menu(tab)}

