/* 📋 Job sheet: tap any customer (new clients, today's stops, upcoming visits) to see their info in three sections:
   customer & property, job description, and potential sales areas. The Clients tab uses the same sections. */
var JSH=null;/* the open sheet: {id, tab} */
function jsNew(id){var a=CO.leads||[],b=CO.calls||[];return a.concat(b).find(function(c){return c.id===id})||null}
function jsCust(id){return custById(id)||jsNew(id)}
function jsOpen(id){if(!jsCust(id))return;JSH={id:id,tab:tab};SFX.play("click");menu(tab)}
function jsTake(id){var i=(CO.leads||[]).findIndex(function(c){return c.id===id});if(i>=0){JSH=null;acc(i);return}i=(CO.calls||[]).findIndex(function(c){return c.id===id});if(i>=0){JSH=null;acceptCall(i)}}
/* Decide what a new client is calling about before they sign, so the sheet can say it and the first visit matches it.
   Contracts start tomorrow, calls start today. Not in winter or on the last day before it: those visits are snow work. */
function jsPrep(){if(!CO||coopGuest()||season()===3)return;
 (CO.leads||[]).forEach(function(c){if(LOTS[c.lot]&&season(CO.day+1)!==3&&(!c.job||c.job.day!==CO.day+1)){c.job=genJob(c);c.job.day=CO.day+1}});
 (CO.calls||[]).forEach(function(c){if(LOTS[c.lot]&&(!c.job||c.job.day!==CO.day))c.job=genJob(c)})}
(function(){var G0=genCalls;genCalls=function(){var r=G0.apply(this,arguments);try{jsPrep()}catch(e){logEv("jobsheet "+e.message)}return r};})();

/* ---------- facts ---------- */
function jsWork(p){var P=PE[p];return !!(P.task||P.zone||P.snow||P.svc==="snow")}
function jsFt(a){return Math.round(a*10.76/10)*10}
function jsNum(n){return n.toLocaleString("en-US")}
/* what a service usually treats at this property, this season's most likely first */
function jsPests(L,s){var out=[],W=SEAS[season()].w;lotSites(L).forEach(function(st){sitePests(st[3]||"").forEach(function(p){if(PE[p].svc===s&&!jsWork(p)&&out.indexOf(p)<0)out.push(p)})});
 if(!out.length)out=PEK.filter(function(p){var P=PE[p];return P.svc===s&&!(P.at==="lawn"&&!L.lawn)});
 return out.sort(function(a,b){return (W[b]==null?1:W[b])-(W[a]==null?1:W[a])})}
function jsNames(a,n){return a.slice(0,n).map(function(p){return PE[p].e+" "+PE[p].n}).join(", ")+(a.length>n?" +"+(a.length-n)+" more":"")}
/* every service this property can take */
function jsSvcs(c,L){var a=lotSvc(L).filter(function(s){return SVC[s]&&LIC[s]});if(snowCust(c)&&a.indexOf("snow")<0)a.push("snow");return a}

/* ---------- the three sections ---------- */
function jsProp(c){var L=LOTS[c.lot],P=PROP[L.prop]||{},rk=(L.rocks||[]),me=drv>=0&&FL[drv]?FL[drv].position:pl.position,ft=Math.hypot(L.x-me.x,L.z-me.z)*3.281,fl=P.st2?2:1,rooms=[];
 lotSites(L).forEach(function(s){fl=Math.max(fl,s[4]||0);if(rooms.indexOf(s[0])<0)rooms.push(s[0])});
 var out=[];if(L.lawn)out.push("🌱 Lawn: "+jsNum(jsFt(L.lawn.w*L.lawn.d))+" sq ft");if(rk.length){var mu=rk.filter(function(b){return bedMulch(b)}).length;out.push("🪨 "+rk.length+" bed"+(rk.length>1?"s":"")+" ("+(mu===rk.length?"mulch":mu?"rock and mulch":"rock")+")")}
 if(L.pave)out.push(L.pave.w>6?"🅿️ Parking lot: "+jsNum(jsFt(L.pave.w*L.pave.d))+" sq ft":"🚗 Driveway");if(P.pool)out.push("🏊 Pool");
 return `<div class="box"><h3>🏠 Customer &amp; property</h3>${row("Property",lotEmoji(L)+" "+lotTitle(L))}${row("Area",lotDist(L)||"Out of town")}${row("Distance",ft<1000?jsNum(Math.round(ft/10)*10)+" ft from you":(ft/5280).toFixed(1)+" miles from you")}
 ${P.fl?row("Building",jsNum(jsFt(P.fl[0]*P.fl[1]))+" sq ft"+(fl>1?" · "+fl+" floors":"")):""}${row("Outside",out.join("<br>")||"No lawn or beds")}${L.lawn&&c.health!=null?row("Lawn health",Math.round(c.health)+"%"):""}
 ${rooms.length?`<div class="row jsd"><span>Places to check</span><div class="m">${rooms.join(" · ")}</div></div>`:""}
 ${custById(c.id)?row("Happiness",satFace(c.sat)+" "+Math.round(c.sat)+" / 100"):""}</div>`}
function jsWhen(c){if(jsNew(c.id))return c.plan?"First visit tomorrow":"Today, if you accept";if(c.done)return c.plan?"Done today · next on day "+c.next:"Done today";if(lateDays(c))return "⏰ "+lateDays(c)+" day"+(lateDays(c)>1?"s":"")+" late";if(due(c))return "Due today";
 if(!c.plan)return c.next<=CO.day?"Waiting":"Day "+c.next;return "In "+Math.max(1,c.next-CO.day)+" day"+(c.next-CO.day>1?"s":"")+" (day "+Math.max(c.next,CO.day+1)+")"}
function jsJob(c){var L=LOTS[c.lot],win=season()===3&&!c.emg,j=c.job&&c.job.day>=CO.day&&!c.done?c.job:null,own=ownedProds(),pr=cliProt(c),h="";
 if(j){var g={},ord=[];j.list.forEach(function(it){var o=g[it.p];if(!o){o=g[it.p]={n:0,d:0,at:[],big:0};ord.push(it.p)}o.n++;if(it.done)o.d++;if(it.hp>1)o.big=1;if(it.n!==PE[it.p].n&&o.at.indexOf(it.n)<0)o.at.push(it.n)});
  var line=function(p){var P=PE[p],o=g[p],dn=o.d>=o.n,how="";
   if(P.task){var tk=ownKind(P.task,P.min||0);how=tk?"✅ You have a "+(TASKW[P.task]||"tool for it"):"⚠️ You need a "+(TASKW[P.task]||"tool for it")}
   else if(P.ok&&Object.keys(P.ok).length){var ks=Object.keys(P.ok).filter(function(k){return PRs[k]}).sort(function(a,b){return P.ok[a]-P.ok[b]}),have=ks.filter(function(k){return own[k]});
    how=jsWork(p)||pestKnown(p)?(have.length?"✅ You have: "+have.slice(0,2).map(function(k){return PRs[k].n}).join(", "):"⚠️ Buy: "+ks.filter(canBuyP).concat(ks).slice(0,2).filter(function(k,i,a){return a.indexOf(k)===i}).map(function(k){return PRs[k].n}).join(" or ")):"❓ New pest: treat one to learn what works"}
   return `<div class="row jsd${dn?" jsdone":""}"><b>${P.e} ${P.n}${o.n>1?" ×"+o.n:""}${dn?" · ✔ done":o.d?" · "+o.d+" done":o.big?" · heavy":""}</b><div class="m">${o.at.length?"📍 "+o.at.join(", ")+"<br>":""}${P.t||""}${how&&!dn?"<br>"+how:""}</div></div>`};
  var pe=ord.filter(function(p){return !jsWork(p)}),wk=ord.filter(jsWork);
  if(pe.length)h+=`<h4>Problems reported</h4>`+pe.map(line).join("");if(wk.length)h+=`<h4>Work to do</h4>`+wk.map(line).join("")}
 else if(win)h+=`<div class="m">${snowCust(c)?"❄️ Winter: on snow days this customer wants the pavement plowed and de-iced and the walks and steps cleared.":"❄️ No snow contract. Their regular service starts again in spring."}</div>`;
 else h+=`<h4>What to expect</h4>`+c.svc.map(function(s){var a=jsPests(L,s);return `<div class="row jsd"><b>${LIC[s].e} ${SVC[s].n}</b><div class="m">${a.length?"Common here: "+jsNames(a,4):"Routine service"}</div></div>`}).join("")+`<div class="m">You'll see the exact problems on the day of the visit.</div>`;
 return `<div class="box"><h3>🧰 Job description</h3>${row("Services",c.svc.map(function(s){return LIC[s].e+" "+SVC[s].n}).join("<br>"))}${row("Type",c.emg?"🚨 Emergency":c.plan?"🔁 Recurring, every "+c.plan+" days":"📌 One-time visit")}${row("When",jsWhen(c))}${row("Pays",win?(snowCust(c)?money(jobBase(c))+" a snow visit":"Nothing until spring"):c.emg?money(Math.round(c.price*1.5))+" (emergency, 1.5×)":money(c.price)+(c.plan?" a visit":""))}${pr.length?row("Protection",pr.join("<br>")):""}${h}</div>`}
function jsSales(c){var L=LOTS[c.lot],nw=!!jsNew(c.id),can=c.plan&&!nw&&!c.emg,all=jsSvcs(c,L),rank=function(s){return c.svc.indexOf(s)>=0?0:s==="snow"?3:CO.lic[s]?1:2};
 var h=all.map(function(s,i){return [s,rank(s),i]}).sort(function(a,b){return a[1]-b[1]||a[2]-b[2]}).map(function(x){var s=x[0],r=x[1],a=s==="snow"?[]:jsPests(L,s),
   sub=s==="snow"?"Plowing, de-icing, walks and steps on winter snow days":s==="mow"?"Mowing, trimming, edging and cleanup":a.length?jsNames(a,3):SVC[s].n,side;
  if(r===0)side=`<span class="tag">✔ BUYING</span>`;else if(s==="snow")side=`<span class="m">Winter only</span>`;
  else if(r===2){sub+=`<br>🔒 Needs the ${LIC[s].n} license: level ${LIC[s].lvl}${LIC[s].cost?", "+money(LIC[s].cost):""}`;side=`<span class="m">🔒 Locked</span>`}
  else{var np=c.plan?Math.round(priceFor(L,c.svc.concat([s]))*(c.plan>=7?1.1:.95))-c.price:Math.round(priceFor(L,[s])*1.25);
   side=can?btn("Offer +"+money(np),(c.offd||-99)<=CO.day-7&&!coopGuest(),`cliOffer('${c.id}','${s}')`):`<span>${c.plan?"+":""}${money(np)}<br><span class="m">a visit</span></span>`}
  return `<div class="row jsv"><span><b>${LIC[s].e} ${SVC[s].n}</b><br><span class="m">${sub}</span></span>${side}</div>`}).join("");
 return `<div class="box jss"><h3>💰 Potential sales areas</h3><div class="m">${can?"Everything this property can take. Happy clients (🙂 and better) usually say yes. If they say no, wait a week before asking again.":nw&&c.plan?"Everything this property can take. Once they're a client you can offer these from this sheet.":"Everything this property can take, and what each would pay. Only recurring clients can add services."}</div><div class="jsvs">${h}</div></div>`}
function jsBody(c){return `<div class="jsg">${jsProp(c)}${jsJob(c)}</div>${jsSales(c)}`}

/* ---------- the page ---------- */
function jsPage(){var c=JSH&&jsCust(JSH.id);if(!c||!LOTS[c.lot]){JSH=null;return ""}var nw=!!jsNew(c.id);
 return `<div class="box jsh"><h3>${em(c)} ${c.name} <span class="m">${svcIcons(c)} · ${c.emg?"🚨 emergency":c.plan?"every "+c.plan+" days":"one-time"} · ${jsWhen(c).toLowerCase()}</span></h3><div class="btnrow">
 ${nw?btn("✅ Accept"+(c.plan?" contract":" job"),!coopGuest(),`jsTake('${c.id}')`,1):btn("📍 GPS",1,`gps('${c.id}')`,1)+btn("👥 Client page",1,`JSH=null;cliOpen('${c.id}')`)}</div>${nw&&coopGuest()?'<div class="m">Only the host can accept new clients.</div>':""}</div>${jsBody(c)}`}
/* once every file has loaded; last, so nothing else adds boxes under an open sheet */
document.addEventListener("DOMContentLoaded",function(){var BJ0=begin;begin=function(){var r=BJ0.apply(this,arguments);try{jsPrep()}catch(e){logEv("jobsheet "+e.message)}return r};
 setTimeout(function(){["Jobs","New"].forEach(function(t){var T0=TABS[t];TABS[t]=function(){if(t==="New")try{jsPrep()}catch(e){}
 var h=JSH&&JSH.tab===t?jsPage():"";return h||T0.apply(this,arguments)}})},0)});
