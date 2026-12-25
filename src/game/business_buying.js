/* Buying in stores (split from business.js, loads after it) */
/* ---------- stores ---------- */
/* Products go into your hotbar, then pockets, then a truck parked at the store. "Ship" sends them to your storage room instead. */
function nearTrucks(){var a=[];CO.fleet.forEach(function(f,i){if(Math.hypot(pl.position.x-f.x,pl.position.z-f.z)<30)a.push("tr"+i)});return a}
function buyProd(k,n,ship){var pr=prodPrice(k)+(ship?10:0),b=0,P=PRs[k];if(!canBuyP(k))return;resizeInv();
 for(var i=0;i<n;i++){if(CO.money<pr)break;var left=addItem({k:k,u:P.size},ship?["st"]:["hot","pk"].concat(nearTrucks()));
  if(left>0){if(left<P.size){/* partly fit: undo */useFrom(ship?["st"]:["hot","pk"].concat(nearTrucks()),k,P.size-left)}break}CO.money-=pr;b++}
 if(b){SFX.play("cash");logEv("buy "+b+"x "+k+(ship?" ship":""));toast("🛒 Bought "+b+" × "+P.n+(ship?" (shipped to your storage room)":"")+(b<n?(CO.money<pr?". Ran out of money for the rest.":". No room for the rest."):""))}
 else toast(CO.money<pr?"Not enough money":ship?"Your storage room is full":"No room: your hotbar, pockets and nearby truck are full");rebar();save();menu(tab)}
function buyNo(m){toast(m);SFX.play("buzz");haptic("light")}
function buyTool(k){var t=TOOLS[k];if(lkd(t))return buyNo("🔒 Unlocks at level "+t.lvl+".");if(CO.money<t.price)return buyNo("💸 Not enough money: you need "+money(t.price)+".");if(!bigBuy(t.price,"the "+t.n))return;resizeInv();if(addItem({t:1,k:k},["hot","pk"].concat(nearTrucks(),["st"]))>0){toast(t.big?"No room: free a hotbar slot or a storage room shelf.":"No room for it. Free up a slot first.");return}
 CO.money-=t.price;SFX.play("cash");toast("🛒 "+t.e+" "+t.n+" bought");rebar();save();menu(tab)}
function buyCloth(k){var c=CLOTH[k];if(CO.closet[k]||CO.money<c.price||lkd(c))return;CO.money-=c.price;CO.closet[k]=1;SFX.play("cash");toast("🛍️ "+c.n+" bought. Put it on below or in 🎒 Bag → Outfit.");save();menu(tab)}
/* changing clothes can't strand items: those slots must be empty first */
function wear(k){var c=CLOTH[k];if(!CO.closet[k])return;var old=CO.wear[c.s];CO.wear[c.s]=k;var h=hotSize(),p=pocketSize();
 var bad=CO.inv.hot.slice(h).some(function(x){return x})||CO.inv.pk.slice(p).some(function(x){return x});
 if(bad){CO.wear[c.s]=old;toast("Empty the pockets / hotbar slots you'd lose first");SFX.play("buzz");return}
 CO.inv.hot.length=Math.min(CO.inv.hot.length,h);CO.inv.pk.length=Math.min(CO.inv.pk.length,p);if(CO.hand>=h)CO.hand=0;resizeInv();dress();SFX.play("click");rebar();save();menu(tab)}
function buyShelf(ti){var f=CO.fleet[ti];var U=f&&TUPG.steps[f.shelf||0];if(!U||lkd(U)||CO.money<U.c)return;CO.money-=U.c;f.shelf=(f.shelf||0)+1;resizeInv();SFX.play("cash");toast(U.e+" "+U.n+" installed in "+TRUCKS[f.t].n+" #"+(ti+1));save();menu(tab)}
function buyBase(i){var B=BASES[i%3];if(CO.bases[i]||CO.money<B.price||lkd(B))return;if(!bigBuy(B.price,B.n||"this property"))return;CO.money-=B.price;CO.bases[i]=1;resizeInv();updateBaseSigns();SFX.play("level");haptic("success");
 logEv("buy base "+i);toast("🔑 "+B.e+" "+B.n+" is yours! +"+B.trk+" truck slots, +"+B.tch+" tech slots, +"+B.sl+" storage slots");save();menu(tab)}
function buyLic(k){var l=LIC[k];if(CO.lic[k]||CO.money<l.cost||lkd(l))return;if(!bigBuy(l.cost,(l.n||"this")+" license"))return;CO.money-=l.cost;CO.lic[k]=1;logEv("license "+k);SFX.play("level");haptic("success");
 toast("📜 "+l.n+" license! New "+l.n.toLowerCase()+" customers will start calling.");genDeals();save();menu("Office")}
function genDeals(){CO.deals={};var ks=PK.filter(canBuyP).sort(rand);ks.slice(0,4).forEach(function(k){CO.deals[k]=R([.7,.75,.8,.85])})}
function equip(k){var E=EQUIP[k];if(lkd(E))return buyNo("🔒 Unlocks at level "+E.lvl+".");if(CO.eq[k]>=E.max)return buyNo("✅ You already have the most you can use.");if(CO.money<E.c)return buyNo("💸 Not enough money: you need "+money(E.c)+".");CO.money-=E.c;CO.eq[k]++;SFX.play("cash");toast(E.e+" "+E.n+" installed");save();menu(tab)}
function hireMax(){return 8}
function bigBuy(p,what){var lim=OPT.cfm==null?5000:OPT.cfm;return !lim||p<lim||confirm("Buy "+what+" for $"+Math.round(p).toLocaleString()+"?")}
function buyTruck(k){var t=TRUCKS[k];if(!t||CO.money<t.price||CO.fleet.length>=garageCap()||lkd(t))return;if(!bigBuy(t.price,"the "+t.n))return;logEv("buy truck "+k);CO.money-=t.price;var s=parkSpot(CO.fleet.length);
 CO.fleet.push({t:k,paint:typeof DPC==="number"&&PAINT[DPC]!=null?DPC:0,inv:[],x:s.p[0],z:s.p[1],h:s.h,cond:100,prob:null,odo:0,tanks:[],skid:null});fixTanks(CO.fleet[CO.fleet.length-1]);resizeInv();mkFleet(CO.fleet.length-1);SFX.play("cash");toast("🚚 New "+t.n+" parked in your garage"+(skidOK(k)?". It comes with a bare bed: buy a spray skid at any dealer and mount it in Fleet":""));save();menu(tab)}
function paintTruck(i,p){if(CO.money<150)return buyNo("💸 Not enough money: you need "+money(150)+".");CO.money-=150;CO.fleet[i].paint=p;applyPaint(i);save();menu(tab)}
function buyLot(i){var L=LOTS[i],p=lotBuy(L);if(CO.owned[i])return;if(CO.money<p)return buyNo("💸 Not enough money: you need "+money(p)+".");if(!bigBuy(p,lotTitle(L)))return;logEv("buy property "+lotTitle(L)+" "+lotDist(L));CO.money-=p;CO.owned[i]={c:null};
 CO.cust.filter(function(c){return c.lot===i}).forEach(function(c){rmSpots(c.id)});CO.cust=CO.cust.filter(function(c){return c.lot!==i});
 CO.leads=CO.leads.filter(function(c){return c.lot!==i});CO.calls=CO.calls.filter(function(c){return c.lot!==i});CO.rep=Math.min(100,CO.rep+2);SFX.play("cash");spawn();save();menu(tab)}
function paintLot(i,ci){if(!CO.owned[i])return;if(CO.money<100)return buyNo("💸 Not enough money: you need "+money(100)+".");CO.money-=100;CO.owned[i].c=CLRS[ci];recolor(BL[LOTS[i].bi],CLRS[ci]);save();menu("Company")}
function rent(){var r=0;for(var i in CO.owned)r+=Math.round(lotBuy(LOTS[i])*.012);return r}
function loan(){if((CO.debt||0)>0||CO.money>=300)return;CO.money+=500;CO.debt=550;save();menu("Office")}
function gps(id){CO.wp=id;resume();toast("GPS set. Follow the yellow beacon")}

