/* The three ways a new truck gets home (split from carhaul.js, loads after it) */
/* ---------- buying: three ways home ---------- */
function brandStore(k){var br=TRUCKS[k].br||"halstead",b=null,bd=1e9;STORES.forEach(function(s){if(DLB[s.k]!==br)return;var d=Math.hypot(s.L.x-pl.position.x,s.L.z-pl.position.z);if(d<bd){bd=d;b=s}});return b}
function atStore(s,r){return CO.fleet.filter(function(f){return f.on==null&&Math.hypot(f.x-s.L.x,f.z-s.L.z)<(r||65)})}
function dlvFee(k,s){if(!s)return 0;var d=ownDist(s.L.x,s.L.z),c=(120+d*.1)*(haulOnly({t:k})?1.6:1);return Math.round(c/10)*10}
/* with no truck of your own here, delivery never costs more than you have left, so nobody gets stuck */
function dlvCost(k,s){var c=dlvFee(k,s);return s&&!atStore(s).length?Math.max(0,Math.min(c,Math.floor(CO.money-TRUCKS[k].price))):c}
function hostOnlyBuy(){if(!MP.on||MP.mode!=="coop")return false;return coopGuest()||!!MP.who}
var BUYK=null;
function truckGo(k,how){var s=brandStore(k);window.buyTruck(k,how);if(coopGuest())menu(s?s.n:"Fleet")}
function truckAsk(k){var t=TRUCKS[k];if(!t)return;if(haulOnly({t:k})&&hostOnlyBuy()){toast("👑 Only the host can buy rigs, haulers and tow trucks");SFX.play("buzz");return}BUYK=k;SFX.play("click");menu("Bring it home")}
TABS["Bring it home"]=function(){var k=BUYK,t=TRUCKS[k];if(!t)return "";var s=brandStore(k),fee=dlvCost(k,s),full=dlvFee(k,s),near=s?atStore(s):[],H=near.filter(function(f){return carT(f)}),ok=CO.money>=t.price&&CO.fleet.length<garageCap()&&!lkd(t),back=btn("⬅ Back to the dealer",1,`menu('${s?s.n:"Fleet"}')`);
 var h=`<div class="box"><div class="row">${back}<span></span></div><h3>${t.e} ${t.n}</h3><div class="m">${t.d}</div>${row("Price",money(t.price))}${row("You have",money(CO.money))}${row("Truck slots",CO.fleet.length+"/"+garageCap())}</div><div class="box"><h3>How does it get home?</h3>`;
 function opt(n,d,b){h+=`<div class="row"><span><b>${n}</b><br><span class="m">${d}</span></span>${b}</div>`}
 opt("🔑 Drive it home","It'll be parked outside, keys in hand. The truck you came in stays here: come back for it, or a tech brings it home overnight.",btn("Buy · "+money(t.price),ok,`truckGo('${k}','drive')`,1));
 var hw=H.map(function(f){return{f:f,w:loadWhy(f,k)}}),go=hw.filter(function(q){return !q.w})[0];
 opt("🚛 Load it on your hauler",go?"Goes on the "+carT(go.f).n+" behind your "+TRUCKS[go.f.t].n+".":hw.length?hw[0].w+".":"Park one of your car haulers at this dealer first.",btn("Buy · "+money(t.price),ok&&!!go,`truckGo('${k}','load')`,1));
 opt("🚚 Dealer delivery","Parked at your shop tomorrow morning. Delivery: "+(fee?money(fee):"free")+(fee<full?" (reduced, so you're never stuck without a ride)":"")+".",btn("Buy · "+money(t.price+fee),ok&&CO.money>=t.price+fee,`truckGo('${k}','ship')`,1));
 return h+`${ok?"":`<div class="m">${lkd(t)?"🔒 Unlocks at level "+t.lvl+".":CO.fleet.length>=garageCap()?"🏢 Every truck slot is taken. Buy another shop at Real estate.":"💸 Not enough money."}</div>`}</div>`};
/* an open patch by the dealer to leave a truck on */
function storeSpot(s,k){var L=s.L,P=PROP[L.prop],hd=P.fl[1]/2,M=TRUCKS[k].m,C=[],a,b;for(a=-9;a<=9;a++)for(b=-7;b<=7;b++){var w=lw(L,a*3.5,b*4);C.push([w[0],w[1],Math.hypot(a*3.5,b*4-hd-5)])}C.sort(function(p,q){return p[2]-q[2]});var fr=ydCtx({id:"_",t:0,L:L,fl:P.fl,found:s.found},1);
 for(a=0;a<C.length;a++)if(fr(C[a][0],C[a][1],M.W/2+.4,M.L/2+.4)&&ydEmpty(C[a]))return{p:[C[a][0],C[a][1]],h:L.f>0?0:Math.PI};var f=lw(L,0,hd+(P.yd||5)/2);return{p:f,h:L.f>0?0:Math.PI}}
var BTH=buyTruck;buyTruck=function(k,how){if(!how)return haulOnly({t:k})&&hostOnlyBuy()?undefined:BTH(k);var t=TRUCKS[k];if(!t||lkd(t)||CO.fleet.length>=garageCap())return;
 if(haulOnly({t:k})&&hostOnlyBuy()){toast("👑 Only the host can buy rigs, haulers and tow trucks");return}
 var s=brandStore(k),fee=how==="ship"?dlvCost(k,s):0,H=null;if(CO.money<t.price+fee)return buyNo("💸 Not enough money: you need "+money(t.price+fee)+".");
 if(how==="load"){H=s&&atStore(s).filter(function(f){return carT(f)&&!loadWhy(f,k)})[0];if(!H)return buyNo("🚛 No hauler here with room for it.")}
 logEv("buy truck "+k+" "+how);CO.money-=t.price+fee;if(fee)ledAdd("Delivery",-fee);var sp=how==="drive"&&s?storeSpot(s,k):{p:s?[s.L.x,s.L.z]:slot(0),h:0},n=CO.fleet.length;
 CO.fleet.push({t:k,paint:typeof DPC==="number"&&PAINT[DPC]!=null?DPC:0,inv:[],x:sp.p[0],z:sp.p[1],h:sp.h,cond:100,prob:null,odo:0,tanks:[],skid:null});var f=CO.fleet[n];truckUid(f);fixTanks(f);resizeInv();
 if(how==="ship"){f.on="ship";f.sd=CO.day+1}mkFleet(n);SFX.play("cash");haptic("success");
 if(how==="drive"){var o=s?atStore(s).filter(function(q){return q!==f&&!q.prob&&!(MP.on&&peerDriving(CO.fleet.indexOf(q)))}):[];o.forEach(function(q){q.left=1});toast("🔑 Your "+t.n+" is parked outside the "+(s?s.n:"dealer")+". Drive it home!"+(o.length&&CO.staff.length?" A tech brings your other truck home tonight.":""))}
 else if(how==="load"){carLoad(n,CO.fleet.indexOf(H))}
 else toast("🚚 "+t.n+" bought. It'll be at your shop tomorrow morning.");
 save();if(!MP.exec)menu(s?s.n:"Fleet")};
/* the dealer's own page: the price opens the choice, rigs and wreckers say what they do */
var DLH=dealerHtml;dealerHtml=function(br){var h=DLH(br).replace(/buyTruck\('(\w+)'\)/g,"truckAsk('$1')");for(var k in TRUCKS){var t=TRUCKS[k];if(!t.rig&&!t.wreck)continue;h=h.split("<b>"+t.e+" "+t.n+"</b>").join("<b>"+t.e+" "+t.n+"</b><br><i class='hl'>"+(t.rig?"Hauling only: no tanks, jobs or techs":"Tows up to "+t.wreck.toLocaleString("en-US")+" lb")+"</i>")}
 for(k in TRAILERS){var q=TRAILERS[k];if(q.gal)h=h.split(q.n+": "+q.d).join(q.n+": "+q.d+" <b>"+pullsWith(k)+".</b>");if(q.cars)h=h.split(q.n+": "+q.d).join(q.n+": "+q.d+" Holds "+q.cars+" · up to "+q.cap.toLocaleString("en-US")+" lb. <b>"+pullsWith(k)+".</b>")}return h};
var BTRH=buyTrailer;buyTrailer=function(i,k){var f=CO.fleet[i],q=TRAILERS[k];if(!f||!q)return;if((q.cars||q.gal)&&hostOnlyBuy()){toast("👑 Only the host can buy rigs, haulers and tow trucks");return}
 if(f.on!=null)return buyNo("That truck is being hauled or delivered right now.");if(TRUCKS[f.t].wreck)return buyNo("🪝 Tow trucks don't pull trailers.");if(f.trl&&(f.trl.cars||[]).length)return buyNo("🛻 Unload the trucks from the old hauler first.");
 if(f.trl&&tnkGal(f)>=1)return buyNo("🛢️ Pump out or drain the old tanker first.");if(!pullOK(f.t,k))return buyNo("🛻 The "+TRUCKS[f.t].n+" can't pull that. "+pullsWith(k)+".");BTRH(i,k);if(q.gal&&f.trl&&f.trl.t===k){f.trl.tk=f.trl.tk||[];while(f.trl.tk.length<q.cmp)f.trl.tk.push({k:null,g:0});save()}if(q.cars&&f.trl&&f.trl.t===k){f.trl.cars=f.trl.cars||[];save()}};
var SLTH=sellTruck;sellTruck=function(i){var f=CO.fleet[i],w="";if(f){if(f.on!=null)w=f.on==="hand"?"A shop hand is out with it":shipping(f)?"It's still on its way to you":"It's being hauled right now: unload it first";else if(f.tow)w="Unhook the truck it's towing first";else if(f.trl&&(f.trl.cars||[]).length)w="Unload its car hauler first"}if(w){toast("🚚 "+w);SFX.play("buzz");return}return SLTH(i)};

