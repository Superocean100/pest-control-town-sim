/* 📄 Labels: a searchable book of every product label and every pest, like a field guide you fill in as you play.
   Products you can buy (or own) are unlocked. Pests are marked found once you inspect one. */
var LBK="p",LBQ="",LBSEL=null,LBALL=0;
function dexOf(){CO.dex=CO.dex||{p:{},k:{}};CO.dex.p=CO.dex.p||{};CO.dex.k=CO.dex.k||{};return CO.dex}
function dexSee(p){var d=dexOf();if(!d.p[p]){d.p[p]=1;setTimeout(function(){toast("📄 Unlocked in your Labels book: "+PE[p].e+" "+PE[p].n+" and what treats it")},1800)}else d.p[p]++}
/* you learn a pest (and what treats it) the first time you clear one. The tutorial shows hints anyway. */
function pestKnown(p){return !!dexOf().p[p]||(CO.tut>=0&&CO.tut<99)}
function prodUnlocked(k){return canBuyP(k)||stockAll(k)>0||carried(k)>0||!!dexOf().k[k]}
function prodNo(k){return "#"+String(PK.indexOf(k)+1).padStart(3,"0")}
function pestNo(p){return "#"+String(PEK.indexOf(p)+1).padStart(3,"0")}
function signalWord(p){return /rod|bird|wild/.test(p.ais)||p.form==="fog"?"WARNING":"CAUTION"}
var WHERE={eave:"Eaves, gutters and vents",lawn:"In the lawn",yard:"Around the yard",tree:"Trees and shrubs",rock:"Rock beds"};
function lbOpen(t,k){LBSEL={t:t,k:k};SFX.play("click");if(t==="p")dexOf().k[k]=dexOf().k[k]||(prodUnlocked(k)?1:0);if(mode==="menu"&&tab==="Labels"){menu("Labels");ui.scrollTop=0}else menu("Labels")}
function lbFilter(){var q=(document.getElementById("lbq")||{}).value||"";LBQ=q;q=q.toLowerCase().trim();var n=0;
 document.querySelectorAll(".lbi").forEach(function(b){var hit=!q||q.split(/\s+/).every(function(w){return b.dataset.q.indexOf(w)>=0});b.style.display=hit?"":"none";if(hit)n++});
 var c=document.getElementById("lbn");if(c)c.textContent=n+" shown"}
function speedTxt(sec){return sec<=2.5?"⚡⚡⚡ fast":sec<=3.5?"⚡⚡ good":"⚡ slow"}
function prodLabel(k){var p=PRs[k],F=FORMS[p.form],ok=prodUnlocked(k),why=!CO.lic[p.lic]?"Needs the "+LIC[p.lic].n+" license (Office)":lkd(p)?"Unlocks at level "+p.lvl:"";
 var tg=Object.keys(p.ok).filter(function(q){return PE[q]}).sort(function(a,b){return p.ok[a]-p.ok[b]});
 return `<div class="lbl"><div class="lbt"><span class="lbn">${prodNo(k)}</span><button class="b" onclick="LBSEL=null;menu('Labels')">✖</button></div>
 <div class="lbh">${F.e} ${p.n}</div><div class="lbai"><b>ACTIVE INGREDIENT:</b> ${p.d}</div>
 <div class="lbsig">KEEP OUT OF REACH OF CHILDREN<br><b>${signalWord(p)}</b></div>
 <div class="lbsec"><b>Product type:</b> ${AISLES[p.ais]||p.ais} · ${LIC[p.lic]?LIC[p.lic].n:""} license${p.lvl>1?" · level "+p.lvl:""}<br><b>Container:</b> ${F.n} (${p.size} units)${p.hands>1?" · 🙌 two hands":""}</div>
 <div class="lbsec"><b>DIRECTIONS FOR USE</b><br>Apply with: ${p.m}.${p.form==="liquid"?"<br>Tank mix: 1 jug makes "+MIXG+" gallons of spray in a truck tank. Spray lawns in overlapping 6 ft swaths.":""}${p.form==="gran"?"<br>Push spreader: walk the lawn in 8 ft passes.":""}${p.dur?"<br>Residual: protects for "+p.dur+" days.":""}${p.ns?"<br>⚠️ <b>Non-selective.</b> Kills grass and plants it touches. Do not spray on lawns.":""}</div>
 <div class="lbsec"><b>TARGET PESTS</b>${tg.filter(function(q){return dexOf().p[q]}).map(function(q){return `<button class="lbrow" onclick="lbOpen('b','${q}')"><span>${PE[q].e} ${PE[q].n}</span><span class="m">${speedTxt(p.ok[q])}</span></button>`}).join("")}${(function(n){return n?`<div class="lbrow"><span>❓ ${n} more pest${n>1?"s":""} you haven't treated yet</span></div>`:""})(tg.filter(function(q){return !dexOf().p[q]}).length)}</div>
 <div class="lbsec">${ok?`<b>Price:</b> ${money(prodPrice(k))} at the 🧪 Supply Store · you carry ${Math.round(carried(k))} units, trucks + storage ${Math.round(stockAll(k))}`:"🔒 "+why}</div>
 <div class="lbf">Game label: simplified for play. In real life the label is the law. Always read and follow the real product label.</div></div>`}
function pestLabel(q){var P=PE[q],f=dexOf().p[q];if(!f)return "";var ks=Object.keys(P.ok).sort(function(a,b){return P.ok[a]-P.ok[b]});
 return `<div class="lbl pest"><div class="lbt"><span class="lbn">${pestNo(q)}</span><button class="b" onclick="LBSEL=null;menu('Labels')">✖</button></div>
 ${plHas(q)||q==="ratburrow"?`<div class="lbpic">${pestImg(q,"pestbig")}</div>`:""}<div class="lbh">${P.e} ${P.n}</div><div class="lbai">✅ Treated ${f} time${f>1?"s":""}</div>
 <div class="lbsec"><b>Signs:</b> ${P.t}<br><b>Service:</b> ${LIC[P.svc]?LIC[P.svc].e+" "+LIC[P.svc].n:P.svc}${P.at&&WHERE[P.at]?"<br><b>Where:</b> "+WHERE[P.at]:""}${P.zone?"<br><b>Area treatment:</b> treat the whole area, not one spot.":""}${P.mob?"<br><b>Moves around:</b> follow it while you treat.":""}</div>
 <div class="lbsec"><b>PRODUCTS THAT WORK</b>${ks.length?ks.map(function(k){var u=prodUnlocked(k);return `<button class="lbrow" onclick="lbOpen('p','${k}')"><span>${FORMS[PRs[k].form].e} ${PRs[k].n}<br><span class="m">${PRs[k].d}</span></span><span class="m">${u?speedTxt(P.ok[k]):"🔒"}</span></button>`}).join(""):`<div class="m">Nothing on the shelves for this one.</div>`}</div></div>`}
function labelsTab(){var d=dexOf(),h="";h+=`<p class="m" style="font-size:12px">Product names in this game are made-up parodies. They aren't real products and the game isn't connected to any manufacturer. Active ingredients are real chemical names.</p>`;
 if(LBSEL)h+=LBSEL.t==="p"&&PRs[LBSEL.k]?prodLabel(LBSEL.k):PE[LBSEL.k]?pestLabel(LBSEL.k):"";
 var nu=PK.filter(prodUnlocked).length,nf=PEK.filter(function(q){return d.p[q]}).length;
 h+=`<div class="box"><h3>📄 Labels</h3><div class="seg" style="--n:2;--i:${LBK==="p"?0:1}"><i></i><button class="${LBK==="p"?"on":""}" onclick="LBK='p';menu('Labels')">🧴 Products ${nu}/${PK.length}</button><button class="${LBK==="b"?"on":""}" onclick="LBK='b';menu('Labels')">🐜 Pests ${nf}/${PEK.length}</button></div>
  <input id="lbq" class="lbq" type="search" placeholder="🔍 Search ${LBK==="p"?"products, active ingredients or pests":"pests or products"}…" value="${esc(LBQ)}" oninput="lbFilter()" autocomplete="off">
  <div class="lbopt">${LBK==="p"?`<label><input type="checkbox" ${LBALL?"checked":""} onchange="LBALL=this.checked?1:0;menu('Labels')"> Show locked products too</label>`:""}<span id="lbn" class="m"></span></div></div><div class="box lbl-list">`;
 if(LBK==="p")PK.forEach(function(k){var p=PRs[k],u=prodUnlocked(k);if(!u&&!LBALL)return;var tq=Object.keys(p.ok).filter(function(q){return PE[q]&&dexOf().p[q]}).map(function(q){return PE[q].n}).join(" ");
  h+=`<button class="lbi${u?"":" lock"}" data-q="${esc((p.n+" "+p.d+" "+tq+" "+(AISLES[p.ais]||"")).toLowerCase())}" onclick="lbOpen('p','${k}')"><span class="lbn">${prodNo(k)}</span><span class="lbe">${picHtml(k)}</span><span class="lbx"><b>${p.n}</b><span class="m">${p.d}</span></span><span class="m">${u?"":"🔒"}</span></button>`});
 else PEK.forEach(function(q){var P=PE[q],f=d.p[q],tk=Object.keys(P.ok).map(function(k){return PRs[k].n+" "+PRs[k].d}).join(" ");
  h+=f?`<button class="lbi" data-q="${esc((P.n+" "+(LIC[P.svc]?LIC[P.svc].n:"")+" "+tk).toLowerCase())}" onclick="lbOpen('b','${q}')"><span class="lbn">${pestNo(q)}</span><span class="lbe">${pestImg(q)}</span><span class="lbx"><b>${P.n}</b><span class="m">${LIC[P.svc]?LIC[P.svc].n:""} · treated ✅</span></span></button>`
   :`<button class="lbi unk" data-q="???" onclick="toast('❓ Treat this pest on a job to unlock its page')"><span class="lbn">${pestNo(q)}</span><span class="lbe">❓</span><span class="lbx"><b>???</b><span class="m">Not treated yet</span></span></button>`});
 setTimeout(lbFilter,0);return h+`</div>`}
TABS.Labels=labelsTab;
