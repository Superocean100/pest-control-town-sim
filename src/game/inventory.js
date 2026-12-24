/* Inventory: hotbar, pockets, off hand, trucks and the storage room. Plus save migration.
   A slot is null, a product {k:"B",u:units} or a tool {t:1,k:"flash"}.
   A product slot holds up to FORMS[form].stack containers (size units each). */
function hotSize(){return 2+(CLOTH[CO.wear.belt].hot||0)}
function pocketSize(){var w=CO.wear,l=CLOTH[w.legs];return (l.full?0:CLOTH[w.top].pk||0)+(l.pk||0)+(CLOTH[w.back].pk||0)+(CLOTH[w.belt].pk||0)}
/* truck compartments: [{n,s,open,a(first slot)}]; the shelving upgrade adds one closed compartment */
function truckComps(i){var f=CO.fleet[i],T0=TRUCKS[f.t],a=0,out=[];T0.comps.concat(f.shelf?[{n:"Added shelving",s:8*f.shelf}]:[]).concat(typeof skidLock==="function"&&skidLock(f)?[{n:"Skid locker",s:skidLock(f)}]:[]).forEach(function(c){out.push({n:c.n,s:c.s,open:!!c.open,a:a});a+=c.s});return out}
function truckSlots(i){return truckComps(i).reduce(function(n,c){return n+c.s},0)}
/* weight */
function slotKg(s){if(!s)return 0;if(s.t)return (TOOLS[s.k]&&TOOLS[s.k].kg)||TOOLKG;var p=PRs[s.k];if(!p)return 0;return s.u/p.size*(FORMKG[p.form]||2)}
function tankKg(f){var C=tankCaps(f);return (f.tanks||[]).reduce(function(n,t,j){return n+t.g*GALKG+(C[j]||0)*.25},0)}
function truckKg(i){var f=CO.fleet[i];return (f.inv||[]).reduce(function(n,s){return n+slotKg(s)},0)+tankKg(f)}
function truckRoomKg(i){return TRUCKS[CO.fleet[i].t].kg-truckKg(i)}
function unitKg(k){var p=PRs[k];return (FORMKG[p.form]||2)/p.size}
/* a truck's tanks always match its type */
function fixTanks(f){var C=tankCaps(f);f.tanks=(f.tanks||[]).slice(0,C.length);while(f.tanks.length<C.length)f.tanks.push({k:null,g:0});f.tanks.forEach(function(t,j){t.g=Math.max(0,Math.min(C[j],t.g||0));if(!t.g)t.k=t.k||null})}
function storeSlots(){var n=HQ_SLOTS;(CO.bases||[]).forEach(function(b,i){if(b)n+=BASES[i%3].sl});return n}
function garageCap(){var n=HQ_PARK;(CO.bases||[]).forEach(function(b,i){if(b)n+=BASES[i%3].gar});return n}
function slotMax(s){return !s?0:s.t?1:PRs[s.k].size*FORMS[PRs[s.k].form].stack}
function slotName(s){return !s?"":s.t?TOOLS[s.k].n:PRs[s.k].n}
function slotEmoji(s){return !s?"":s.t?TOOLS[s.k].e:FORMS[PRs[s.k].form].e}
function slotCount(s){return !s||s.t?0:Math.ceil(s.u/PRs[s.k].size-.001)}
function fit(a,n){while(a.length<n)a.push(null);return a}
/* where a group of slots lives: hot, pk, off, st (storage room) or tr0, tr1... (trucks) */
function invArr(a){if(a==="hot")return CO.inv.hot;if(a==="pk")return CO.inv.pk;if(a==="st")return CO.store;return CO.fleet[+a.slice(2)].inv}
function invCap(a){if(a==="hot")return hotSize();if(a==="pk")return pocketSize();if(a==="st")return storeSlots();return truckSlots(+a.slice(2))}
function resizeInv(){fit(CO.inv.hot,hotSize());fit(CO.inv.pk,pocketSize());fit(CO.store,storeSlots());CO.fleet.forEach(function(f,i){f.inv=f.inv||[];fit(f.inv,truckSlots(i))});
 /* a truck with fewer slots than its items (old save or swapped type): extras go to storage, or land at the Office */
 CO.fleet.forEach(function(f,i){var n=truckSlots(i);if(f.inv.length<=n)return;var extra=f.inv.splice(n).filter(Boolean),moved=0;
  extra.forEach(function(it){var left=addItem(it.t?{t:1,k:it.k}:{k:it.k,u:it.u},["st"]);if(left>0){dropItem(it.t?it:{k:it.k,u:left},HQM[0]+Math.random()*3,HQM[1]+Math.random()*3);}moved++});
  if(moved&&typeof toast==="function")setTimeout(function(){toast("📦 "+moved+" item(s) from truck #"+(i+1)+" moved to your storage room")},1500)})}
/* Put units of a product (or a tool) into a list of places. Returns what didn't fit. */
/* bulky tools (mowers, trimmers, blowers) can't go in pockets; big ones (riding mowers, lifts) only fit your hands, the storage room or a trailer */
function canPut(a,item){if(!item||!item.t)return true;var t=TOOLS[item.k]||{};if(a==="pk")return !(t.bulk||t.big);if(t.big&&a.slice(0,2)==="tr")return false;return true}
function addItem(item,places){var left=item.t?1:item.u;places=places.filter(function(a){return canPut(a,item)});
 /* trucks have a load limit: how many units still fit by weight */
 function kgCap(a,want){if(a.slice(0,2)!=="tr")return want;var room=truckRoomKg(+a.slice(2));if(item.t)return room>=slotKg(item)?want:0;return Math.max(0,Math.min(want,Math.floor(room/unitKg(item.k)+1e-6)))}
 if(!item.t)places.forEach(function(a){var arr=invArr(a),n=invCap(a);for(var i=0;i<n&&left>0;i++){var s=arr[i];if(s&&!s.t&&s.k===item.k){var room=slotMax(s)-s.u;if(room>0){var put=kgCap(a,Math.min(room,left));s.u+=put;left-=put}}}});
 places.forEach(function(a){var arr=invArr(a),n=invCap(a);for(var i=0;i<n&&left>0;i++){if(!arr[i]){if(item.t){if(kgCap(a,1)){arr[i]={t:1,k:item.k};left=0}}else{var put=kgCap(a,Math.min(PRs[item.k].size*FORMS[PRs[item.k].form].stack,left));if(put>0){arr[i]={k:item.k,u:put};left-=put}}}}});
 return left}
function countIn(a,k){var s=0;invArr(a).forEach(function(x){if(x&&!x.t&&x.k===k)s+=x.u});return s}
function hasTool(k){return ["hot","pk"].some(function(a){return invArr(a).some(function(x){return x&&x.t&&x.k===k})})}
/* what you are holding */
function held(){var s=CO.inv.hot[CO.hand];return s||null}
function heldP(){var s=held();return s&&!s.t?s.k:null}
function twoHanded(){var k=heldP();return !!(k&&PRs[k].hands>1)}
/* your other hand holds the first tool on your hotbar that isn't in your main hand */
function offTool(){if(twoHanded())return null;var h=CO.inv.hot;for(var i=0;i<hotSize();i++){if(i!==CO.hand&&h[i]&&h[i].t)return h[i].k}return null}
function offSlot(){if(twoHanded())return -1;var h=CO.inv.hot;for(var i=0;i<hotSize();i++){if(i!==CO.hand&&h[i]&&h[i].t)return i}return -1}
function hasLight(){var o=offTool(),h=held(),m=h&&h.t?h.k:null;return CLOTH[CO.wear.head].light||o&&TOOLS[o].light||m&&TOOLS[m].light}
/* everything in trucks and the storage room: what your techs can use */
function placesAll(){var a=["st"];CO.fleet.forEach(function(f,i){a.push("tr"+i)});return a}
function stockAll(k){var s=0;placesAll().forEach(function(a){s+=countIn(a,k)});return s}
function useFrom(places,k,n){places.forEach(function(a){var arr=invArr(a);for(var i=0;i<arr.length&&n>0;i++){var s=arr[i];if(s&&!s.t&&s.k===k){var t=Math.min(n,s.u);s.u-=t;n-=t;if(s.u<=.5)arr[i]=null}}});return n}
function useStock(k,n){return useFrom(placesAll(),k,n)}
function truckUsed(i){return CO.fleet[i].inv.filter(function(x){return x}).length}
/* How much of a product you carry */
function carried(k){return countIn("hot",k)+countIn("pk",k)}

/* ---------- saves ----------
   RULE: every update that changes the save adds a step here, so old saves keep working.
   v3 = first big update (belt + pack + truck stock). v4 = hotbar, pockets, clothes, storage, bases, truck condition. */
function migrate(s){if(!s||!s.v)return null;
 if(s.v===3){var e=s.eq||{};
  s.wear={top:"tee",legs:e.tank>=1?"cargo":"jeans",belt:e.belt>=2?"pbelt":e.belt>=1?"tbelt":"util",back:e.tank>=2?"pack":"noback",head:"cap",feet:e.boots?"boots":"sneak"};
  s.closet={};for(var q in s.wear)s.closet[s.wear[q]]=1;["tee","jeans","nobelt","noback","cap","sneak"].forEach(function(k){s.closet[k]=1});
  s.inv={hot:[],pk:[{t:1,k:"flash"}]};/* old saves had 4+ hotbar slots: they get a belt that keeps them */
  (s.belt||[]).forEach(function(k){if(PRs[k]&&(s.pack[k]||0)>=1)s.inv.hot.push({k:k,u:Math.round(s.pack[k])});else s.inv.hot.push(null)});
  s.fleet.forEach(function(f){f.inv=[];var st=f.stock||{};for(var k in st){var u=Math.round(st[k]);if(!PRs[k])continue;var mx=PRs[k].size*FORMS[PRs[k].form].stack;while(u>=1){var put=Math.min(mx,u);f.inv.push({k:k,u:put});u-=put}}delete f.stock});
  s.eq={pow:e.pow||0};delete s.belt;delete s.pack;s.v=4}
 ensure(s);return s}
function ensure(s){s.wear=s.wear||{top:"tee",legs:"jeans",belt:"nobelt",back:"noback",head:"cap",feet:"sneak"};
 s.closet=s.closet||{tee:1,jeans:1,nobelt:1,noback:1,cap:1,sneak:1};s.inv=s.inv||{hot:[],pk:[]};
 s.store=s.store||[];s.bases=s.bases||[0,0,0];s.hand=s.hand||0;s.eq=s.eq||{};for(var k in EQUIP)s.eq[k]=s.eq[k]||0;
 s.store=s.store||[];s.drops=s.drops||[];
 s.fleet.forEach(function(f){f.inv=f.inv||[];if(f.cond==null)f.cond=100;if(f.prob===undefined)f.prob=null;f.odo=f.odo||0;
  /* b-0.04: the old truck types became the new lineup. Anything that no longer fits moves to the storage room. */
  if(!TRUCKS[f.t]){f.t=TRUCK_OLD[f.t]||(f.t==="van"?"van":"rancher");f._re=1}fixTanks(f)});
 s.techLog=s.techLog||[];s.warn=s.warn||[];
 /* b-1.0: spare skids at your shop; trucks keep their tanks as a factory skid */
 s.skids=s.skids||[];
 /* b-1.0: stops per day became per tech; the techs you had keep the upgrade you bought */
 if(s.stops){(s.staff||[]).forEach(function(t){if(t.stops==null)t.stops=s.stops});delete s.stops}
 /* b-1.0: techs get 5 stats in place of 13 service stars (worked out from their old stars) */
 if(typeof techFix==="function"){(s.staff||[]).forEach(techFix);(s.cands||[]).forEach(techFix)}return s}
