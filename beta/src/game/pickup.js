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
