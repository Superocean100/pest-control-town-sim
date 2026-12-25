/* Techs pump too (split from tankers.js, loads after it) */
/* ---------- techs pump too ----------
   Each morning, techs whose truck is at a shop with a tanker parked there top up their skid tanks (or de-icer rig), but only when a
   tanker there holds a product that treats something on today's jobs (de-icer rigs: de-icer, in winter). No tanker, an empty one or
   the wrong product: they leave it alone and use jugs as always. A tank with another mix in it is never topped up with something else.
   Empty tanks each get a different product, for the work the truck's other tanks don't cover; if there's none, the tank stays empty. On jobs they spray from their own tanks first, then
   refill from a tanker at one of your shops, then open jugs. 25 gallons of mix = 1 jug. */
function tnkYard(){return CO.fleet.filter(function(f){return tnkT(f)&&f.on==null&&f.trl.tk&&tnkGal(f)>=1&&!!atOwn(f.x,f.z,80)})}
function tnkFrom(L,k,gal){var n=0;L.forEach(function(f){(f.trl.tk||[]).forEach(function(t){if(t.k!==k||n>=gal)return;var q=Math.min(t.g,gal-n);t.g-=q;n+=q;if(t.g<.05){t.g=0;t.k=null}})});return n}
/* today's pests that take a product: {pest: how many} */
function tnkNeeds(){var n={};CO.cust.forEach(function(c){if(!due(c)||c.done||!c.job)return;c.job.list.forEach(function(it){if(!it.done&&PE[it.p]&&PE[it.p].ok&&!PE[it.p].task)n[it.p]=(n[it.p]||0)+1})});return n}
function techPump(){var Y=tnkYard();if(!Y.length)return;var need=null;techPairs().forEach(function(p){var f=CO.fleet[p.ti],C=tankCaps(f),s=atOwn(f.x,f.z,80),rig=skidOf(f)&&SKIDS[skidOf(f)].rig,got={};if(!s||!f.tanks||!C.length)return;
  var L=Y.filter(function(y){return Math.hypot(y.x-f.x,y.z-f.z)<110});if(!L.length)return;
  need=need||tnkNeeds();
  /* how much of today's work product k does; with "skip", only the work no other tank on this truck covers yet, so each tank gets a different job */
  function wants(k,skip){var P=PRs[k],v=0;if(!P||P.form!=="liquid"||!P.ok)return 0;if(rig)return P.ok.deice&&season()===3&&!(skip&&skip.length)?1:0;
   for(var p in need){var q=PE[p].ok[k];if(q&&!(skip&&skip.some(function(o){return PE[p].ok[o]})))v+=need[p]/q}return v}
  function pump(t,k,cap){var n=tnkFrom(L,k,Math.min(cap-t.g,Math.max(0,truckRoomKg(p.ti)/GALKG)));if(!(n>0))return;t.k=k;t.g+=n;got[k]=(got[k]||0)+n}
  f.tanks.forEach(function(t,j){if(t.g>=1&&C[j]-t.g>=1&&wants(t.k))pump(t,t.k,C[j])});
  f.tanks.forEach(function(t,j){if(t.g>=1||!(C[j]>=1))return;var on=f.tanks.filter(function(u){return u.g>=1&&u.k}).map(function(u){return u.k}),k=null,b=0;
   L.forEach(function(y){y.trl.tk.forEach(function(u){if(!(u.g>=1))return;var v=wants(u.k,on);if(v>b){b=v;k=u.k}})});if(k)pump(t,k,C[j])});
  for(var k in got)CO.techLog.push(p.s.name+" pumped "+Math.round(got[k])+" gal of "+PRs[k].n+" from the tanker")});mpNow()}
var MLTNK=morningLoad;morningLoad=function(){var r=MLTNK.apply(this,arguments);try{if(CO.staff.length)techPump()}catch(e){logEv("tech pump "+e.message)}return r};
var TDTNK=techDo;techDo=function(tech,c){var ti=techTruckOf(tech),me=ti>=0?CO.fleet[ti]:null,Y=tnkYard(),S0=stockAll,U0=useStock;
 function mine(k){return me&&me.tanks?me.tanks.reduce(function(n,t){return n+(t.k===k?t.g:0)},0):0}
 function yard(k){return Y.reduce(function(n,f){return n+f.trl.tk.reduce(function(m,t){return m+(t.k===k?t.g:0)},0)},0)}
 stockAll=function(k){var n=S0(k);if(PRs[k]&&PRs[k].form==="liquid")n+=(mine(k)+yard(k))/MIXG*PRs[k].size;return n};
 useStock=function(k,n){if(PRs[k]&&PRs[k].form==="liquid"){var g=n/PRs[k].size*MIXG;if(me&&me.tanks)me.tanks.forEach(function(t){if(t.k!==k||g<=0)return;var q=Math.min(t.g,g);t.g-=q;g-=q;if(t.g<.05){t.g=0;t.k=null}});if(g>0)g-=tnkFrom(Y,k,g);n=g/MIXG*PRs[k].size;if(n<.01)return 0}return U0(k,n)};
 try{return TDTNK(tech,c)}finally{stockAll=S0;useStock=U0}};
/* the low-stock warning counts what's in a tanker at your shop */
var OPTNK=ownedProds;ownedProds=function(){var s=OPTNK.apply(this,arguments);if(CO&&CO.fleet)tnkYard().forEach(function(f){f.trl.tk.forEach(function(t){if(t.k&&t.g>=1)s[t.k]=1})});return s};
