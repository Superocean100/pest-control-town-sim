/* The Tomorrow tab: who is due the next day and what the work takes.
   Tomorrow is decided a day early, so the list is what you will really find: CO.tmr = {d: day, e: news, w: [snow, ice, temp] in winter}.
   Clients due tomorrow get their job now (c.job.day = tomorrow, the same way new recurring clients do). Snow jobs are only worked out
   for the page, because in winter a client can be due today and tomorrow. */
function tmPlan(){var d=CO.day+1;if(CO.tmr&&CO.tmr.d===d||coopGuest())return CO.tmr;var ss=season(d),t={d:d,e:EVT.indexOf(R(EVT.filter(function(e){return !e.s||e.s.indexOf(ss)>=0})))};
 if(ss===3){var o=[CO.day,CO.snowIn,CO.ice,CO.temp,CO.tmr];CO.day=d;CO.tmr=null;try{winterWx();t.w=[CO.snowIn,CO.ice,CO.temp]}finally{CO.day=o[0];CO.snowIn=o[1];CO.ice=o[2];CO.temp=o[3];CO.tmr=o[4]}}
 CO.tmr=t;return t}
/* run fn as if it were tomorrow */
function tmIn(fn){var t=tmPlan(),o=[CO.day,CO.evt,CO.snowIn,CO.ice,CO.temp];if(!t||t.d!==CO.day+1)return null;CO.day=t.d;CO.evt=t.e;CO.snowIn=t.w?t.w[0]:0;CO.ice=t.w?t.w[1]:0;CO.temp=t.w?t.w[2]:null;try{return fn()}finally{CO.day=o[0];CO.evt=o[1];CO.snowIn=o[2];CO.ice=o[3];CO.temp=o[4]}}
function tmJob(c){return tmIn(function(){return genJob(c)})}
/* still open today: they move to tomorrow if nobody gets to them (snow work does not carry over) */
function tmLate(){return season()===3?[]:CO.cust.filter(function(c){return due(c)&&!c.done&&!c.emg})}
function tmCust(){var A=tmLate();return tmIn(function(){return CO.cust.filter(function(c){return !c.emg&&LOTS[c.lot]&&A.indexOf(c)<0&&due(c)})})||[]}
function tmSnow(){return season(CO.day+1)===3}
/* decide the jobs of everyone due tomorrow */
function tmPrep(){if(!CO||!HQ||coopGuest())return;tmPlan();if(tmSnow())return;var n=0;tmCust().forEach(function(c){if(due(c)&&!c.done||c.job&&c.job.day===CO.day+1)return;c.job=tmJob(c);n++});if(n)mpNow()}
/* [client, list of spots] for tomorrow */
function tmJobs(){var S=tmSnow();return tmCust().map(function(c){var l;if(S){var x=c.job0x;l=(tmJob(c)||{}).list;if(x)c.job0x=x}else l=c.job&&c.job.day===CO.day+1?c.job.list:null;return[c,l||[]]})}
function tmSpots(){return tmJobs().reduce(function(a,q){return a.concat(q[1])},[])}
function tmPay(c){return tmSnow()?tmIn(function(){return snowPrice(c)}):c.price+(c.job&&c.job.extra||0)}
var TMTL={plow:"plow or snow blower",walk:"snow shovel or blower"};
TABS.Tomorrow=function(){tmPrep();var t=tmPlan(),d=CO.day+1,S=SEAS[season(d)],J=tmJobs(),late=tmLate(),sn=tmSnow(),h;
 if(!t||t.d!==d)return '<div class="box"><h3>📅 Tomorrow</h3><div class="m">Waiting for the host.</div></div>';
 var pay=J.reduce(function(n,q){return n+tmPay(q[0])},0),e=EVT[t.e]||{},spots=J.reduce(function(a,q){return a.concat(q[1])},[]);
 h=`<div class="box"><h3>📅 Tomorrow · day ${d}</h3>${row("Visits due",J.length)}${row("They pay",money(pay))}${row("Season",S.e+" "+S.n)}${sn?row("Forecast",tmIn(wxText)):row("News","📰 "+e.n+(e.t?'<br><span class="m">'+e.t+"</span>":""))}<div class="m">From your recurring clients. New clients who call in the morning come on top.</div></div>`;
 /* product */
 var use={},B=pcNeedL(1,use),buy={},ks,can=!!(pcHere()||SUPS.some(function(m){return nearM(m)})),c=0;B.forEach(function(q){buy[q[0]]=q[1];c+=q[1]*prodPrice(q[0])});ks=Object.keys(use);B.forEach(function(q){if(ks.indexOf(q[0])<0)ks.push(q[0])});ks.sort(function(a,b){return (buy[b]?1:0)-(buy[a]?1:0)||((use[b]||{}).n||0)-((use[a]||{}).n||0)});
 h+=`<div class="box"><h3>🧪 Product to have ready</h3>${ks.map(function(k){var u=use[k];return row(`<img class="pic" alt="" src="${prodPic(k)}"> <b>${PRs[k].n}</b><br><span class="m">${u?u.n+" spot"+(u.n>1?"s":"")+": "+Object.keys(u.p).slice(0,3).map(function(p){return PE[p].n}).join(", ")+(Object.keys(u.p).length>3?" and more":""):"For today's open jobs"}</span>`,buy[k]?`<b class="tmb">🛒 Buy ${buy[k]}</b><br><span class="m tmr">${money(buy[k]*prodPrice(k))}</span>`:"✅ You have it")}).join("")||`<div class="m">${J.length?"Tomorrow's work needs no product.":"Nobody is due tomorrow yet."}</div>`}`;
 if(B.length)h+=`<div class="m">Counts your storage, trucks, bag and orders waiting at the store, after today's open jobs take their share.</div>`+(can?`<div class="btnrow">${btn("🛒 Order it all · "+money(c),CO.money>=prodPrice(B[0][0]),"pcNeeds(1)",1)}</div>`:'<div class="m">🛒 Order it at the Supply Store or on a shop computer.</div>');h+="</div>";
 /* tools */
 var T={};spots.forEach(function(i){var P=PE[i.p];if(!P||!P.task)return;var q=T[P.task]=T[P.task]||{n:0,m:0};q.n++;q.m=Math.max(q.m,P.min||0)});var tk=Object.keys(T);
 if(tk.length)h+=`<div class="box"><h3>🔧 Tools to bring</h3>${tk.map(function(w){var q=T[w],o=ownKind(w,q.m),pl=w==="plow"&&(CO.fleet.map(function(f){return f.plow}).concat(CO.plows||[]).filter(function(k){return PLOWS[k]})[0]),n=TASKW[w]||TMTL[w]||w;return row(`<b>${n.charAt(0).toUpperCase()+n.slice(1)}</b><br><span class="m">${q.n} job${q.n>1?"s":""}</span>`,pl?"✅ "+PLOWS[pl].n:o?"✅ "+TOOLS[o].n:'<b class="tmb">⚠️ You need one</b>')}).join("")}</div>`;
 /* who */
 h+=`<div class="box"><h3>🏠 Due tomorrow (${J.length})</h3>${J.map(function(q){return custRow(q[0],btn("GPS",1,`gps('${q[0].id}')`))}).join("")||`<div class="m">${sn&&!(t.w&&(t.w[0]||t.w[1]))?"No snow or ice in the forecast, so nobody needs a visit.":"Nobody yet. Recurring clients show up here the day before their visit."}</div>`}</div>`;
 if(late.length)h+=`<div class="box"><h3>⏰ Still open today (${late.length})</h3><div class="m">Finish these today. Anything left moves to tomorrow and counts as late.</div>${late.map(function(c){return custRow(c,btn("GPS",1,`gps('${c.id}')`))}).join("")}</div>`;
 return h};
(function(){var P0=setInterval(function(){try{if(CO&&(mode==="play"||mode==="menu"))tmPrep()}catch(e){clearInterval(P0);logEv("tomorrow "+e.message)}},3000);
 var E0=ensure;ensure=function(s){var r=E0.apply(this,arguments);if(s&&s.tmr&&!(s.tmr.d>0&&EVT[s.tmr.e]))s.tmr=null;return r}})();
