/* Pickup tables and the shop computer.
   - What you buy at a Supply Store or an Equipment store waits on the pickup table out front. Walk up to it (or use the store page) and
     put each thing in your bag or in a truck parked close by. The shop hand can fetch it for you too (shophand.js).
   - CO.tbl: {"x,z" of the store: [{k,u} product | {t:1,k} tool]}. It belongs to the company, so everyone in co-op sees the same table.
   - Every shop you own has a desk. Put a computer on it (CO.pcs[shop id]=1) and you can order from there. Orders wait on the same tables.
   Tables and desks are placed when you come near and are never part of world building, so no world changes. */
var TBR=35,PCLV=4,PCC=950;
function tblKey(L){return Math.round(L.x)+","+Math.round(L.z)}
function tblAt(kind,x,z){var b=null,bd=1e9;(kind==="supply"?SUPLS:STORES.filter(function(s){return s.k===kind}).map(function(s){return s.L})).forEach(function(L){if(!L)return;var d=Math.hypot(L.x-x,L.z-z);if(d<bd){bd=d;b=L}});return b}
function tblHere(kind){return tblAt(kind,pl.position.x,pl.position.z)}
function tblXZ(key){var q=key.split(",");return[+q[0],+q[1]]}
function tblNear(key,r){var p=tblXZ(key);return Math.hypot(p[0]-pl.position.x,p[1]-pl.position.z)<(r||TBR)}
function tblItems(key){return CO.tbl&&CO.tbl[key]||[]}
function tblKeys(){return Object.keys(CO.tbl||{}).filter(function(k){return CO.tbl[k].length})}
function tblCount(key){return tblItems(key).reduce(function(n,s){return n+(s.t?1:Math.max(1,Math.round(s.u/PRs[s.k].size)))},0)}
function tblPut(L,it){if(!L)return false;CO.tbl=CO.tbl||{};var A=CO.tbl[tblKey(L)]=CO.tbl[tblKey(L)]||[];if(!it.t){var s=A.filter(function(q){return !q.t&&q.k===it.k})[0];if(s){s.u+=it.u;return true}}A.push(it);return true}
function tblClean(key){if(!CO.tbl||!CO.tbl[key])return;CO.tbl[key]=CO.tbl[key].filter(function(s){return s.t||s.u>.5});if(!CO.tbl[key].length)delete CO.tbl[key]}
function tblName(key){var p=tblXZ(key),n=null;STORES.concat(SUPLS.map(function(L){return{L:L,n:"Supply Store"}})).forEach(function(s){if(s.L&&Math.abs(s.L.x-p[0])<1&&Math.abs(s.L.z-p[1])<1)n=s.n==="Equipment"?"Equipment store":"Supply Store"});return n||"out-of-town store"}
/* ---------- buying puts things on the table ---------- */
(function(){var B0=buyProd;buyProd=function(k,n,ship){var L=ship?null:tblHere("supply");if(ship||!L)return B0.apply(this,arguments);var P=PRs[k],pr;if(!P||!canBuyP(k))return;pr=prodPrice(k);n=Math.max(1,Math.min(500,Math.floor(+n||1)));var b=Math.min(n,Math.floor(CO.money/pr+1e-6));
  if(b<1)return buyNo("Not enough money");CO.money-=pr*b;tblPut(L,{k:k,u:P.size*b});SFX.play("cash");logEv("buy "+b+"x "+k+" table");toast("🛒 Bought "+b+" × "+P.n+": on the pickup table"+(tblNear(tblKey(L),60)?" out front":" at the Supply Store")+(b<n?". Ran out of money for the rest.":""));if(typeof mpNow==="function")mpNow();save();menu(tab)};
 var T0=buyTool;buyTool=function(k){var L=tblHere("equip"),t=TOOLS[k];if(!L||!t)return T0.apply(this,arguments);if(lkd(t))return buyNo("🔒 Unlocks at level "+t.lvl+".");if(CO.money<t.price)return buyNo("💸 Not enough money: you need "+money(t.price)+".");if(!bigBuy(t.price,"the "+t.n))return;
  CO.money-=t.price;tblPut(L,{t:1,k:k});SFX.play("cash");logEv("buy tool "+k+" table");toast("🛒 "+t.n+" bought: at the pickup table"+(tblNear(tblKey(L),60)?" out front":" at the Equipment store"));mpNow();save();menu(tab)}})();
/* ---------- taking things ---------- */
function tblInto(it,dest){/* returns what didn't fit */
 if(dest==="bag")return addItem(it.t?{t:1,k:it.k}:{k:it.k,u:it.u},["hot","pk"]);var i=byUid(+dest),f=CO.fleet[i];if(!f||f.on!=null||nearTrucks().indexOf("tr"+i)<0)return it.t?1:it.u;
 var t=it.t&&TOOLS[it.k];if(t&&(t.big||t.w==="mow")&&f.trl&&f.trl.mow&&f.trl.mow.length<TRAILERS[f.trl.t].mow){f.trl.mow.push(it.k);trailerLook(i);return 0}
 return addItem(it.t?{t:1,k:it.k}:{k:it.k,u:it.u},["tr"+i])}
function tblWhy(it,dest){var t=it.t&&TOOLS[it.k];if(t&&t.big&&dest!=="bag")return "The "+t.n+" needs a trailer with a free mower spot";if(dest==="bag")return t&&(t.big||t.bulk)?"The "+t.n+" won't fit in your pockets: free a hotbar slot":"Your bag is full";return "That truck is full"}
function tblTake(key,k,tool,dest,n){if(!tblNear(key))return buyNo("Go to the store to load that up");resizeInv();var A=tblItems(key),s=A.filter(function(q){return !!q.t===!!tool&&q.k===k})[0];if(!s)return;
 if(s.t){if(tblInto(s,dest)>0)return buyNo(tblWhy(s,dest));A.splice(A.indexOf(s),1)}else{var want=n?Math.min(s.u,n*PRs[k].size):s.u,left=tblInto({k:k,u:want},dest);if(left>=want)return buyNo(tblWhy(s,dest));s.u-=want-left;if(left>0)toast("📦 "+tblWhy(s,dest)+": the rest stays on the table")}
 tblDone(key,dest)}
function tblAll(key,dest){if(!tblNear(key))return buyNo("Go to the store to load that up");resizeInv();var A=tblItems(key),n=0,why="";A.slice().forEach(function(s){var u=s.t?1:s.u,l=tblInto(s,dest);if(l<u)n++;if(l>0){why=why||tblWhy(s,dest);if(!s.t)s.u=l}else A.splice(A.indexOf(s),1)});
 if(!n)return buyNo(why||"Nothing on the table");if(why)toast("📦 "+why+": the rest stays on the table");else toast("📦 All loaded up");tblDone(key,dest)}
function tblDone(key,dest){tblClean(key);SFX.play("drop");haptic("light");if(dest!=="bag"){var i=byUid(+dest);if(FL[i])bedLoad(i)}mpNow();rebar();save();if(!tblItems(key).length&&tab==="Pickup table"&&mode==="menu"&&!(typeof MP!=="undefined"&&MP.exec)){resume();return}menu(tab)}
if(typeof MP_FNS!=="undefined")MP_FNS.push("tblTake","tblAll","pcBuy","pcNeeds");
/* ---------- the pickup page ---------- */
var TBD="bag",TBK=null;
function tblDests(){var o=[["bag","🎒 My bag"]];nearTrucks().forEach(function(a){var i=+a.slice(2),f=CO.fleet[i];if(f.on==null)o.push([String(truckUid(f)),"🚚 "+truckLabel(f,i)])});if(!o.some(function(q){return q[0]===String(TBD)}))TBD="bag";return o}
function tblRow(s){var k=s.k,n=s.t?1:Math.round(s.u/PRs[k].size*10)/10;return `<b>${s.t?slotEmoji(s):`<img class="pic" alt="" src="${prodPic(k)}">`} ${s.t?TOOLS[k].n:PRs[k].n}</b><br><span class="m">${s.t?(TOOLS[k].big?"Rides on a trailer or in your hands":"Tool"):n+" pack"+(n===1?"":"s")}</span>`}
TABS["Pickup table"]=function(){var key=TBK;if(!key||!tblItems(key).length)return `<div class="box"><h3>🧺 Pickup table</h3><div class="m">Nothing waiting. What you buy here lands on this table.</div></div>`;var o=tblDests();
 return `<div class="box"><h3>🧺 Pickup table · ${tblName(key)}</h3><h4>Load into</h4><div class="btnrow">${o.map(function(q){return btn(q[1],1,`TBD='${q[0]}';menu(tab)`,q[0]===String(TBD))}).join("")}</div>${o.length<2?'<div class="m">Park a truck near the table to load it straight in.</div>':""}
 ${tblItems(key).map(function(s){return `<div class="row"><span>${tblRow(s)}</span><span class="tblb">${s.t||s.u<=PRs[s.k].size?"":btn("Take 1",1,`tblTake('${key}','${s.k}',0,TBD,1)`)}${btn(s.t||s.u<=PRs[s.k].size?"Take":"Take all",1,`tblTake('${key}','${s.k}',${s.t?1:0},TBD)`,1)}</span></div>`}).join("")}
 <div class="btnrow">${btn("📦 Load everything",1,`tblAll('${key}',TBD)`,1)}</div></div>`};
/* starts on your bag, or on a truck parked close by when the bag has no free slot */
function tblOpen(key){TBK=key;TBD="bag";var o=tblDests();if(o.length>1&&!["hot","pk"].some(function(a){var A=invArr(a);for(var i=0;i<invCap(a);i++)if(!A[i])return true;return false}))TBD=o[1][0];SFX.play("click");menu("Pickup table")}
/* a line on the store pages about what is waiting */
function tblNote(kind){var L=tblHere(kind),key=L&&tblKey(L),n=key?tblCount(key):0;if(!n)return "";var near=tblNear(key);return `<div class="box tblnote"><div class="row"><span>🧺 <b>${n} thing${n>1?"s":""} on the pickup table</b><br><span class="m">${near?"Right out front. Put them in your bag or a truck.":"Waiting at the "+tblName(key)+"."}</span></span>${near?btn("Load up",1,`tblOpen('${key}')`,1):hndSendBtn(key)}</div></div>`}
(function(){var S0=TABS.Shop,E0=TABS.Equipment;TABS.Shop=function(){return pcHead()+tblNote("supply")+S0.apply(this,arguments).replace("Purchases go into your hotbar, then pockets, then a truck parked outside. Or ship them to your storage room (+$10 each) for your techs.","What you buy waits on the pickup table out front, ready for your bag or a truck. Or ship it to your storage room (+$10 each) for your techs.")};
 TABS.Equipment=function(){var h=pcHead()+tblNote("equip")+E0.apply(this,arguments).replace("Tools go in your hotbar or pockets.","What you buy waits at the pickup table out front. Tools go in your hotbar or pockets.");return pcHere()?h:h+pcSale()}})();
/* ---------- the computer ---------- */
function pcHas(id){return !!(CO.pcs&&CO.pcs[id])}
function pcNearD(){if(!CO||drv>=0||typeof PFL!=="undefined"&&PFL||PCR!==ROOT)return null;for(var k in PCS)if(Math.hypot(PCS[k].x-pl.position.x,PCS[k].z-pl.position.z)<2.7)return k;return null}
/* the shop whose computer you're using, or null */
function pcHere(){var k=pcNearD();return k&&pcHas(k)?k:null}
function pcShopN(s){return s.id==="hq"?"Office":s.found?(CO.brs[s.id.slice(1)]||{}).town+" branch":BASES[s.t].n}
function pcBuy(id){if(!ownShops().some(function(s){return s.id===id})||pcHas(id))return;if(CO.lvl<PCLV)return buyNo("🔒 Unlocks at level "+PCLV+".");if(CO.money<PCC)return buyNo("💸 Not enough money: you need "+money(PCC)+".");CO.money-=PCC;ledAdd("Equipment",-PCC);CO.pcs=CO.pcs||{};CO.pcs[id]=1;SFX.play("level");toast("🖥️ The computer is on the desk. Order product and equipment from there.");logEv("buy computer "+id);mpNow();save();menu(tab)}
function pcSale(){return `<div class="aisle"><div class="asign">Office</div>${ownShops().map(function(s){return row(`🖥️ <b>Desk computer</b> for your ${esc(pcShopN(s))}<br><span class="m">Order product, equipment and workwear from the desk in that shop.</span>`,pcHas(s.id)?'<span class="m">Installed ✅</span>':CO.lvl<PCLV?`<span class="m">🔒 Level ${PCLV}</span>`:btn(money(PCC),CO.money>=PCC,`pcBuy('${s.id}')`,1))}).join("")}</div>`}
function pcHead(){return pcHere()&&!storeAt()&&!SUPS.some(function(m){return nearM(m)})?`<div class="btnrow">${btn("🖥️ Back to the computer",1,"menu('Computer')")}</div>`:""}
/* packs that today's jobs still need, counting everything you own and everything already bought */
function pcNeedL(tm,use){var T={};tblKeys().forEach(function(q){tblItems(q).forEach(function(s){if(!s.t)T[s.k]=(T[s.k]||0)+s.u})});var L=[];CO.cust.forEach(function(c){if(due(c)&&!c.done&&c.job&&c.job.day===CO.day)L=L.concat(c.job.list)});var td=L.length;if(tm)L=L.concat(tmSpots());return prodNeeds(L,function(k){return stockAll(k)+carried(k)+(T[k]||0)},use,td)}
function pcNeeds(tm){var L=tblHere("supply"),A=pcNeedL(tm),n=0;if(!L||!A.length)return;A.forEach(function(q){var p=prodPrice(q[0]),m=Math.min(q[1],Math.floor(CO.money/p+1e-6));if(m<1)return;CO.money-=p*m;ledAdd("Products",-p*m);tblPut(L,{k:q[0],u:PRs[q[0]].size*m});n+=m});if(!n)return buyNo("Not enough money");SFX.play("cash");toast("🛒 "+n+" pack"+(n>1?"s":"")+" ordered. Waiting on the pickup table at the Supply Store.");mpNow();save();menu(tab)}
/* every spot uses 20 units of the fastest product at hand, the same way techs work. When nothing is left for a spot, add a pack */
/* new packs change which product gets grabbed first, so go over the list again with them until nothing is short */
function prodNeeds(list,own,use,from){var add={},n,u,r;for(n=0;n<8;n++){u={};r=prodNeeds1(list,function(k){return own(k)+(add[k]||0)*PRs[k].size},u,from);if(!r.length)break;r.forEach(function(q){add[q[0]]=(add[q[0]]||0)+q[1]})}
 if(use)for(var k in u)use[k]=u[k];return Object.keys(add).map(function(k){return[k,add[k]]})}
function prodNeeds1(list,own,use,from){var sim={},out={};function left(k){if(sim[k]==null)sim[k]=own(k);return sim[k]}
 list.forEach(function(it,ix){var P=PE[it.p];if(it.done||!P||P.task||!P.ok)return;var ok=P.ok,ks=Object.keys(ok).filter(function(k){return PRs[k]}),h=ks.filter(function(k){return left(k)>=20}).sort(function(a,b){return ok[a]-ok[b]})[0];
  if(!h){h=ks.filter(canBuyP).sort(function(x,y){return ok[x]*Math.sqrt(prodPrice(x))*(out[x]?.7:1)-ok[y]*Math.sqrt(prodPrice(y))*(out[y]?.7:1)})[0];if(!h)return;var n=Math.max(1,Math.ceil((20-left(h))/PRs[h].size));out[h]=(out[h]||0)+n;sim[h]+=n*PRs[h].size}sim[h]-=20;if(use&&ix>=(from||0)){var u=use[h]=use[h]||{n:0,p:{}};u.n++;u.p[it.p]=1}});
 return Object.keys(out).map(function(k){return[k,out[k]]})}
TABS.Computer=function(){var id=pcNearD(),s=id&&ownShops().filter(function(q){return q.id===id})[0];if(!s)return "";
 if(!pcHas(id))return `<div class="box"><h3>🖥️ Your desk</h3><div class="m">Put a computer here to order product, equipment and workwear without driving to the store. Orders wait on the store's pickup table: collect them yourself or send a shop hand. Product can also be shipped straight to storage.</div><div class="btnrow">${CO.lvl<PCLV?`<span class="m">🔒 Unlocks at level ${PCLV}</span>`:btn("🖥️ Set up a computer · "+money(PCC),CO.money>=PCC,`pcBuy('${id}')`,1)}</div></div>`;
 var N=pcNeedL(),c=N.reduce(function(t,q){return t+prodPrice(q[0])*q[1]},0),W=tblKeys();
 return `<div class="box"><h3>🖥️ ${esc(pcShopN(s))} computer</h3><div class="btnrow">${btn("🧪 Supply Store",1,"menu('Shop')",1)}${btn("🔧 Equipment",1,"menu('Equipment')",1)}${btn("👕 Workwear",1,"menu('Workwear')",1)}</div></div>
 <div class="box"><h3>🧾 What today's jobs need</h3>${N.map(function(q){return row(`<img class="pic" alt="" src="${prodPic(q[0])}"> <b>${PRs[q[0]].n}</b>`,q[1]+" × "+money(prodPrice(q[0])))}).join("")||'<div class="m">✅ You own something for every job today, or it\'s already waiting at the store.</div>'}${N.length?`<div class="btnrow">${btn("🛒 Order it all · "+money(c),CO.money>=prodPrice(N[0][0]),"pcNeeds()",1)}</div>`:""}<div class="btnrow">${btn("📅 What tomorrow needs",1,"menu('Tomorrow')")}</div></div>
 <div class="box"><h3>🧺 Waiting for pickup</h3>${W.map(function(key){return `<div class="row"><span><b>${tblName(key)}</b><br><span class="m">${tblItems(key).map(function(q){return q.t?TOOLS[q.k].n:Math.max(1,Math.round(q.u/PRs[q.k].size))+" × "+PRs[q.k].n}).join(", ")}</span></span>${hndSendBtn(key)}</div>`}).join("")||'<div class="m">No orders waiting.</div>'}${W.length&&!hndAll().length?'<div class="m">Drive over to collect it, or hire a shop hand to fetch orders for you.</div>':""}</div>`};
(UNLK[PCLV]=UNLK[PCLV]||[]).push({n:"Desk computer",e:"🖥️",t:"Crew",x:0});
/* pages that are open because of where you stand */
function tblTabs(){var o=[],p=pcHere();if(pcNearD())o.push("Computer");if(p){if(!SUPS.some(function(m){return nearM(m)}))o.push("Shop");var st=storeAt();["Equipment","Workwear"].forEach(function(n){if(!st||st.n!==n)o.push(n)})}if(TBK&&(tab==="Pickup table"||tblItems(TBK).length)&&tblNear(TBK))o.push("Pickup table");return o}
/* ---------- the action button ---------- */
(function(){var A0=actCtx;actCtx=function(){var c=A0();if(drv>=0||RIDE>=0||c&&typeof c==="object"&&(c.s||c.unride))return c;if(TBR0===ROOT)for(var k in TBS)if(Math.hypot(TBS[k].x-pl.position.x,TBS[k].z-pl.position.z)<2.5&&tblItems(k).length)return{l:"Pick up",tbl:k};
  if((!c||c.tab||c.look||c==="Office")&&pcNearD())return{l:pcHere()?"Computer":"Desk",tab:"Computer"};return c};
 var B0=act;act=function(){var c=mode==="play"?actCtx():null;if(c&&typeof c==="object"&&c.tbl){tblOpen(c.tbl);return}return B0()}})();
/* ---------- models ---------- */
var TBS={},TBR0=null,PCS={},PCR=null,TBT=0;
function tblTool(k){var t=TOOLS[k],g=new T.Group();try{if(t.w==="mow")g.add(mowerModel(k));else if(t.w==="trim"||t.w==="edge"){var h=new T.Group(),a=TRMH,c=TRML;trimModel(t,h);h.children[0].rotation.x=0;TRMH=a;TRML=c;h.rotation.y=Math.PI/2;g.add(h)}else{var q=new T.Group();if(!toolBuild(k,q,q))throw 0;q.rotation.y=Math.PI/2;g.add(q)}}catch(e){box(.4,.25,.3,0xb98a55,0,.12,0,g)}
 var B=new T.Box3().setFromObject(g),C=B.getCenter(new T.Vector3()),o=new T.Group();g.position.set(-C.x,-B.min.y,-C.z);o.add(g);o.sz=B.getSize(new T.Vector3());return o}
function tblModel(A){var g=new T.Group(),i,b=function(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)};b(2.7,.07,.86,0xd8d4c8,0,.88,0);b(2.74,.2,.03,0xf2a900,0,.8,.43);b(2.74,.2,.03,0x2f4a6b,0,.8,-.43);[-1.2,1.2].forEach(function(x){[-.32,.32].forEach(function(z){b(.07,.86,.07,0x5a6066,x,.43,z)})});b(2.4,.05,.6,0xa8a49a,0,.22,0);
 [-1.25,1.25].forEach(function(x){b(.07,2.3,.07,0x5a6066,x,1.15,-.36)});board(g,"PICKUP","#2f4a6b","#ffffff",2.4,.5,0,2.1,-.32,0);
 var P=[],n=0,fx=1.9,ux=0;A.forEach(function(s){if(s.t){var m=tblTool(s.k),t=TOOLS[s.k];if(!t.big&&t.w!=="mow"&&Math.max(m.sz.x,m.sz.z)>1.1&&ux<5){/* long tools stand against the end of the table */var h=new T.Group(),lx=m.sz.x>m.sz.z;m.rotation[lx?"z":"x"]=lx?Math.PI/2:-Math.PI/2;m.position[lx?"x":"z"]=0;m.position.y=Math.max(m.sz.x,m.sz.z)/2;h.add(m);h.position.set(-1.62-ux*.3,0,.1);h.rotation.x=-.16;ux++;g.add(h);return}if(t.big||t.w==="mow"||m.sz.x>1.3||m.sz.z>1.1||m.sz.y>1.2){if(fx<7){m.position.set(fx+m.sz.x/2,0,.1);fx+=m.sz.x+.35;g.add(m)}return}if(n>13)return;m.position.set(-1.12+(n%7)*.375,.92,n<7?.2:-.17);n++;g.add(m);return}
  var c=Math.min(4,Math.max(1,Math.round(s.u/PRs[s.k].size)));for(i=0;i<c;i++){if(n>13){/* overflow goes on the shelf under the table */if(n<21){P.push([s.k,-1.05+(n-14)*.35,.25,0,1]);n++}continue}P.push([s.k,-1.12+(n%7)*.375,.92,n<7?.2:-.17,1]);n++}});
 if(P.length)g.add(new T.Mesh(shGeo(P),BMAT));return g}
function pcModel(on,own){var g=new T.Group(),b=function(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)},y=own?.8:1;if(own){b(1.7,.07,.75,0x9a6a3a,0,.77,0);[-.72,.72].forEach(function(x){b(.1,.75,.68,0x7a5230,x,.38,0)});b(1.5,.45,.05,0x7a5230,0,.5,-.3)}
 /* chair on the far side, papers */b(.46,.08,.44,0x2f4a6b,0,.48,-.85);b(.46,.55,.07,0x2f4a6b,0,.82,-1.06);b(.08,.44,.08,0x3a3d40,0,.24,-.85);b(.4,.05,.4,0x3a3d40,0,.03,-.85);b(.24,.02,.32,0xf4f4f0,.6,y+.02,.1);b(.07,.1,.07,0xc0392b,-.62,y+.06,.16);
 if(on){b(.5,.38,.42,0xd8d2c0,0,y+.32,-.06);b(.56,.44,.08,0xe4dece,0,y+.33,.14);var s=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x2a8a6a}));s.material.own=1;s.scale.set(.42,.3,.02);s.position.set(0,y+.35,.185);g.add(s);[[-.06,.08,.24],[0,.02,.3],[-.1,-.04,.16]].forEach(function(q){var l=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xc8ffe0}));l.material.own=1;l.scale.set(q[2],.02,.01);l.position.set(q[0],y+.35+q[1],.2);g.add(l)});
  b(.5,.1,.44,0xcfc8b6,0,y+.06,-.04);b(.46,.03,.17,0xe4dece,0,y+.03,.3);b(.4,.012,.12,0xb8b2a2,0,y+.05,.3);b(.07,.03,.1,0xe4dece,.33,y+.03,.3)}return g}
/* the desk goes on a free piece of floor: not by the door, the shelves or the wardrobe */
function pcPlace(s){if(s.id==="hq"){var h=lw(s.L,6,-4);return[h[0],h[1],1]}var W=s.fl[0]/2,D=s.fl[1]/2,C=[],x,z;for(z=D-2.2;z>-D+1.8;z-=.6)for(x=W-1.5;x>-W+1.4;x-=.6)C.push([x,z]);C.sort(function(a,b){return (Math.abs(b[0])-Math.abs(a[0]))*1.2+(b[1]-a[1])});
 for(var i=0;i<C.length;i++){var c=C[i];if(Math.abs(c[0])<2.3)continue;var p=lw(s.L,c[0],c[1]);if(!CL.some(function(q){return q[2]<30&&q[3]<30&&Math.abs(p[0]-q[0])<q[2]+1&&Math.abs(p[1]-(s.L.f>0?.3:-.3)-q[1])<q[3]+1.15}))return p}return lw(s.L,Math.max(2.4,W-2.6),0)}
function tblSolid(x,z,w,d){var c=[x,z,w,d];CL.push(c);return c}
function tblDrop(M,k){var w=M[k];if(w.g.parent)w.g.parent.remove(w.g);var i=CL.indexOf(w.c);if(i>=0)CL.splice(i,1);delete M[k]}
function tblTick(dt){TBT-=dt;if(TBT>0)return;TBT=.4;if(!CO||!HQ)return;if(TBR0!==ROOT){TBR0=ROOT;TBS={}}if(PCR!==ROOT){PCR=ROOT;PCS={}}var X=pl.position.x,Z=pl.position.z,seen={},ps={};
 function up(L){return !(Math.max(Math.abs(L.x),Math.abs(L.z))>TH&&!(CHK[Math.floor(L.x/CS)+","+Math.floor(L.z/CS)]||{}).g)}
 function far(L){return Math.max(Math.abs(L.x-X),Math.abs(L.z-Z))>70}
 SUPLS.concat(STORES.filter(function(s){return s.k==="equip"}).map(function(s){return s.L})).forEach(function(L){if(!L||far(L)||!up(L))return;var key=tblKey(L),A=tblItems(key),sg=A.map(function(s){return s.k+(s.t?"":Math.min(4,Math.round(s.u/PRs[s.k].size)))}).join();seen[key]=1;if(TBS[key]){if(TBS[key].sg===sg)return;tblDrop(TBS,key)}
  var fl=PROP[L.prop||"supply"].fl,p=null;[fl[0]/2-1.9,-fl[0]/2+1.9].some(function(dx){var q=lw(L,dx,fl[1]/2+.95);p=p||q;if(CL.some(function(c){return c[2]<30&&c[3]<30&&Math.abs(q[0]-c[0])<c[2]+1.3&&Math.abs(q[1]-c[1])<c[3]+.3}))return false;p=q;return true});
  var g=tblModel(A);g.position.set(p[0],gYat(p[0],p[1])+.1,p[1]);g.rotation.y=L.f>0?0:Math.PI;ROOT.add(g);TBS[key]={g:g,c:tblSolid(p[0],p[1],1.35,.42),x:p[0],z:p[1],sg:sg}});
 for(var k in TBS)if(!seen[k])tblDrop(TBS,k);
 ownShops().forEach(function(s){if(far(s.L)||!up(s.L)||!WDS[s.id])return;var on=pcHas(s.id);ps[s.id]=1;if(PCS[s.id]){if(PCS[s.id].on===on)return;tblDrop(PCS,s.id)}var p=pcPlace(s),g=pcModel(on,!p[2]);g.position.set(p[0],(s.found?gH(p[0],p[1]):0)+.2,p[1]);g.rotation.y=s.L.f>0?0:Math.PI;ROOT.add(g);PCS[s.id]={g:g,c:tblSolid(p[0],p[1],p[2]?.1:.86,p[2]?.1:.42),x:p[0],z:p[1],on:on}});
 for(k in PCS)if(!ps[k])tblDrop(PCS,k)}
document.addEventListener("DOMContentLoaded",function(){var L0=dealerLots;dealerLots=function(dt){try{tblTick(dt)}catch(e){if(!tblTick.er){tblTick.er=1;logEv("pickup "+e.message)}}return L0.apply(this,arguments)}});
(function(){var E0=ensure;ensure=function(s){var r=E0.apply(this,arguments);if(!s)return r;s.pcs=s.pcs||{};var B=s.tbl&&typeof s.tbl==="object"?s.tbl:{};s.tbl={};for(var k in B){var A=(Array.isArray(B[k])?B[k]:[]).filter(function(q){return q&&(q.t?TOOLS[q.k]:PRs[q.k]&&q.u>.5)});if(A.length&&/^-?\d+,-?\d+$/.test(k))s.tbl[k]=A}return r}})();
/* these replace functions the money ledger already wrapped, so wrap them again (money is still counted once) */
ledWrap();
