/* Jobs they start on their own, old saves (split from shophand.js, loads after it) */
/* ---------- on their own ---------- */
(function(){var E0=endDay;endDay=function(){if(coopGuest()||!CO)return E0.apply(this,arguments);var W=[];
  hndAll().forEach(function(id){hndIn(id,function(){var H=hH(),w={id:id,H:H,rep:[]};W.push(w);try{w.rep=hndEve()}catch(e){logEv("shop hand eve "+e.message)}CO.money-=H.wage;ledAdd("Shop hands",-H.wage)})});
  var r=E0.apply(this,arguments);
  try{if(CO.lvl>=HNDLV&&hndVacant())hndCands();W=W.filter(function(w){return CO.hnds&&CO.hnds[w.id]&&CO.hnds[w.id].h===w.H});var sv=[];
    /* the maintenance shop looks after the trucks parked at its own shop */
    W.forEach(function(w){hndIn(w.id,function(){if(!hUp().ms)return;var F=CO.fleet.filter(function(f){return !f.prob&&f.on==null&&f.cond<96&&sv.indexOf(f)<0&&hndHere(f.x,f.z)}).sort(function(a,z){return a.cond-z.cond}).slice(0,1+w.H.sk.fix);if(!F.length)return;F.forEach(function(f){f.cond=Math.min(100,f.cond+6);sv.push(f)});w.rep.push("🏚️ "+w.H.name+" serviced "+F.length+" truck"+(F.length>1?"s":"")+" overnight")})});
    /* broken trucks: the hand who can be there first */
    CO.fleet.forEach(function(f,i){if(!f.prob||f.prob==="_"||f.on!=null||hndJobs().some(function(j){return j.t==="fix"&&j.to===f.uid}))return;var id=hndBest([f.x,f.z],function(H){return H.au.fx});if(!id)return;
      hndIn(id,function(){var H=hH(),c=hndFixC(f),w=W.filter(function(q){return q.id===id})[0];if(CO.money<c*1.5)return;CO.money-=c;ledAdd("Repairs & tune-ups",-c);H.st.saved+=probCost(f)-c;H.q.push({t:"fix",to:truckUid(f),cost:c,id:"h"+(CO.nid++),i:-1});if(w)w.rep.push("🔧 "+H.name+" is fixing the "+TRUCKS[f.t].n+" #"+(i+1)+" this morning ("+money(c)+" in parts)")})});
    var box=document.querySelector("#ui .daysum")||document.querySelector(".daysum");if(box)W.forEach(function(w){var s=hndIn(w.id,hShop),e=document.createElement("div");e.className="m";e.innerHTML="<b>🧰 Shop hand · "+esc(w.H.name)+"</b> ("+(W.length>1&&s?esc(hndShopN(s))+", ":"")+"−"+money(w.H.wage)+" wages)"+(w.rep.length?"<br>"+w.rep.join("<br>"):"");box.insertBefore(e,box.querySelector(".btnrow")||box.querySelector("button")||null)});
    ownShops().forEach(function(s){hndIn(s.id,hndGone)});save()}catch(e){logEv("shop hand night "+e.message)}return r}})();
if(typeof MP_FNS!=="undefined")MP_FNS.push("hndAt");
/* ---------- old saves and broken data ---------- */
(function(){var E0=ensure;function sk(q){q.sk=q.sk||{};if(q.sk.buy!=null){if(q.sk.tow==null)q.sk.tow=q.sk.buy;delete q.sk.buy}}
 function fixH(H){sk(H);H.q=(Array.isArray(H.q)?H.q:[]).filter(function(j){return j&&j.t&&j.to!=null&&(!j.it||j.it.every(function(i){return i&&(i.t?TOOLS[i.k]:PRs[i.k])}))&&(j.t!=="fill"||PRs[j.k])});
  /* orders sent before pickup tables are already paid for: they come out of the shop */H.q.forEach(function(j){delete j.buy;if(j.t==="run"&&!j.key)(j.it||[]).forEach(function(q){delete q.c});if(j.t==="fill"&&j.cost&&!j.it)j.it=null});
  H.st=Object.assign({trips:0,fixes:0,packs:0,mi:0,saved:0,lbs:0,tows:0},H.st);H.au=Object.assign({fx:1,st:1,yw:1},H.au);delete H.au.bd;H.log=H.log||[];H.xp=H.xp||{};HNDSK.forEach(function(q){H.sk[q.k]=Math.max(1,Math.min(5,H.sk[q.k]||1))})}
 ensure=function(s){var r=E0.apply(this,arguments);if(!s)return r;s.hndC=Array.isArray(s.hndC)?s.hndC:[];s.hndC.forEach(sk);var N=s.hnds&&typeof s.hnds==="object"?s.hnds:{},J=[];
  /* saves with one hand for the whole company: they work at the office, with everything they had */
  if(s.hnd||s.hndU||s.hndP){var o=N.hq=N.hq||{h:null,u:{},p:null};if(s.hnd&&!o.h)o.h=s.hnd;o.u=Object.assign({},s.hndU,o.u);o.p=o.p||s.hndP||null}delete s.hnd;delete s.hndU;delete s.hndP;s.hnds={};
  for(var id in N){var q=N[id];if(!q||!/^(hq|b\d+|r[\w,.:~-]+)$/.test(id))continue;s.hnds[id]={h:q.h&&q.h.name?q.h:null,u:q.u||{},p:q.p||null};if(s.hnds[id].h){fixH(q.h);J=J.concat(q.h.q)}}
  (s.fleet||[]).forEach(function(f){if(f.on==="hand"&&!J.some(function(j){return j.t==="tow"&&!j.fin&&(j.w===f.uid||j.hk&&+j.to===f.uid)}))delete f.on});return r}})();
