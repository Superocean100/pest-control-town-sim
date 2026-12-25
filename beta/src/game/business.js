/* Customers, daily stops, job generation, staff, rival, shop purchases and the end of the day. */

/* ---------- customers ---------- */
function pickSvcs(L,first){var a=lotSvc(L).filter(function(s){return CO.lic[s]});if(!a.length)return null;var f=first||svcNext(a);
 return[f].concat(svcOrder(a.filter(function(s){return s!==f})).slice(0,svcWant()-1))}
/* how many services one client signs up for */
function svcWant(){var crew=MP.on&&MP.mode==="coop"?Object.keys(MP.peers).length:0;/* co-op: more stops have work for everyone */
 return 1+(Math.random()<(crew?.75:.3)?1:0)+(crew>=1&&Math.random()<.35?1:0)+(crew>=3&&Math.random()<.3?1:0)}
/* Every service you're licensed for turns up about equally often. CO.sm counts how many new clients asked for each one, and the ones
   asked for least come first (with a little luck, so it isn't a fixed order). A new license starts level with the lowest, so its
   first jobs show up right away. Snow contracts are only offered from fall on. */
function svcLic(){return Object.keys(SVC).filter(function(k){return CO.lic[k]&&(k!=="snow"||season()>=2)})}
function svcSeen(l){var m=CO.sm=CO.sm||{},lo=1e9;l.svc.forEach(function(s){m[s]=(m[s]||0)+1});var a=svcLic();a.forEach(function(k){lo=Math.min(lo,m[k]||0)});if(lo>0&&lo<1e9)for(var k in m)m[k]=Math.max(0,m[k]-lo)}
function svcOrder(a){var m=CO.sm||{};return a.map(function(k){return[k,(m[k]||0)+Math.random()*1.8]}).sort(function(p,q){return p[1]-q[1]}).map(function(p){return p[0]})}
function svcNext(a){return svcOrder(a)[0]}
/* the next new client: the service whose turn it is, at a free property that can take it. Takes the lot out of the list. */
function svcLot(fr){var o=svcOrder(svcLic());for(var i=0;i<o.length;i++)for(var j=0;j<fr.length;j++)if(lotSvc(LOTS[fr[j]]).indexOf(o[i])>=0)return{lot:fr.splice(j,1)[0],s:o[i]};return null}
function priceFor(L,svcs){var m=0;svcs.forEach(function(s){m+=SVC[s].m});if(svcs.length>1)m*=.9;return Math.round(lotPrice(L)*m/5)*5}
function mk(lot,svcs){var L=LOTS[lot],k=lotKey(L),res=(k==="house"||k==="shack"||k==="mansion");
 return{id:"c"+(CO.nid++),lot:lot,prop:k,svc:svcs,plan:R([3,5,7]),next:CO.day,done:false,wrong:0,sat:70,
  name:uniqName(k,res,lot),price:priceFor(L,svcs),preL:0,preR:0,bar:0,tr:0,health:L.h0||70,job:null}}
/* customer names: no two customers, leads or calls share a name (adds a street number when the list runs out) */
function uniqName(k,res,lot){var used={};CO.cust.concat(CO.leads||[],CO.calls||[]).forEach(function(c){if(c.name)used[c.name]=1});
 var pool=(res?NAMES[k].concat(FAMX):NAMES[k]).map(function(n){return n+(res?" "+PROP[k].n:"")}).filter(function(n){return !used[n]});
 /* family names: one nobody has yet ("Dunn House" and "Dunn Shack" are both Dunn), or at least not one from the neighborhood */
 if(res&&pool.length){var L=LOTS[lot],fam={},near={},cut=function(n,p){return PROP[p]&&n.slice(-PROP[p].n.length-1)===" "+PROP[p].n?n.slice(0,-PROP[p].n.length-1):n.replace(/ #\d+$/,"")};
  CO.cust.concat(CO.leads||[],CO.calls||[]).forEach(function(c){if(!c.name||["house","shack","mansion"].indexOf(c.prop)<0)return;var f=cut(c.name,c.prop),l=LOTS[c.lot];fam[f]=1;if(L&&l&&Math.hypot(l.x-L.x,l.z-L.z)<150)near[f]=1});
  var A=pool.filter(function(n){return !fam[cut(n,k)]}),B=pool.filter(function(n){return !near[cut(n,k)]});if(A.length)pool=A;else if(B.length)pool=B}
 if(pool.length)return R(pool);var n=R(NAMES[k])+(res?" "+PROP[k].n:"");return n+" #"+(100+lot)}
function usedLots(){var u={};CO.cust.forEach(function(c){u[c.lot]=1});CO.leads.forEach(function(c){u[c.lot]=1});CO.calls.forEach(function(c){u[c.lot]=1});for(var i in CO.owned)u[i]=1;var cl=typeof mpClaimed==="function"?mpClaimed():{};for(var j in cl)u[j]=1;return u}
function freeLots(){var u=usedLots(),a=[];LOTI.forEach(function(i){if(LOTS[i]&&!u[i]&&pickSvcs(LOTS[i]))a.push(i)});return a.sort(rand)}
/* Contracts (recurring) are picked up at the Office */
/* 5 new jobs a day, a random mix of recurring contracts and one-time calls. A good reputation and ads tip the mix toward contracts. */
var NEWJOBS=5;
function genLeads(){var n=Math.min(4,rint(1,2)+(CO.rep>CO.rival.rep?1:0)+(CO.rep>70?1:0)+(CO.ads?1:0)),fr=freeLots(),q;CO.ads=0;CO.leads=[];CO._nl=n;
 while(CO.leads.length<n&&(q=svcLot(fr))){var l=mk(q.lot,pickSvcs(LOTS[q.lot],q.s));svcSeen(l);l.plan=R([3,5,7]);l.price=Math.round(l.price*(l.plan>=7?1.1:.95));CO.leads.push(l)}}
/* One-time service calls come in by phone every morning: new stops every day */
function genCalls(){var n=NEWJOBS-(CO._nl!=null?CO._nl:2),fr=freeLots().filter(function(i){return !CO.leads.some(function(l){return l.lot===i})});CO.calls=[];var q;
 while(CO.calls.length<n&&(q=svcLot(fr))){var l=mk(q.lot,[q.s]);svcSeen(l);l.plan=0;l.price=Math.round(l.price*1.25);CO.calls.push(l)}}
function acceptCall(i){var l=CO.calls.splice(i,1)[0];if(!l)return;l.next=CO.day;l.hist=[{d:CO.day,t:"📞 Called in for a one-time visit"}];CO.cust.push(l);SFX.play("click");addSpots(l);toast("✅ "+l.name+": one-time, due today");save();menu(tab)}
function acc(i){var l=CO.leads.splice(i,1)[0];if(!l)return;l.next=CO.day+1;l.hist=[{d:CO.day,t:"✍️ Signed up: every "+l.plan+" days"}];CO.cust.push(l);SFX.play("click");toast("✅ "+l.name+": every "+l.plan+" days, first visit tomorrow");save();menu(tab)}
function due(c){if(season()===3&&!c.emg)return snowDue(c);return c.next<=CO.day}
function plan(p){return p?"Every "+p+" days":"One-time"}

