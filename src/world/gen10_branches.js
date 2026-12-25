/* Branch offices (split from gen10.js, loads after it) */
/* ---------- branch offices ---------- */
var PL10=placeLot;placeLot=function(k,x,z,f,blk){var r=PL10.apply(this,arguments);
 if(G10ON&&(k==="branch1"||k==="branch2")){var tw=townAt(x,z);if(tw){var t=+k.slice(6);BRS[tw.id]={x:x,z:z,f:f,t:t,town:tw.name};
   if(typeof CO!=="undefined"&&CO&&mode!=="title"){CO.brs=CO.brs||{};if(!CO.brs[tw.id]){CO.brs[tw.id]={x:x,z:z,f:f,t:t,town:tw.name};toast("🏢 Branch office for sale in "+tw.name+" (Real estate)")}}}}
 return r};
function brPrice(B){return Math.round(BASES[B.t].price*1.25)}
function buyBranch(id){var B=CO.brs&&CO.brs[id];if(!B||CO.br&&CO.br[id])return;var G=BASES[B.t],p=brPrice(B);
 if(lkd(G))return buyNo("🔒 Unlocks at level "+G.lvl+".");if(CO.money<p)return buyNo("💸 Not enough money: you need "+money(p)+".");if(!bigBuy(p,"the "+B.town+" branch"))return;
 CO.money-=p;CO.br=CO.br||{};CO.br[id]=1;if(typeof ledger==="function")try{ledger("prop",-p,B.town+" branch")}catch(e){}resizeInv();SFX.play("level");haptic("success");
 toast("🏢 The "+B.town+" branch is yours: +"+G.trk+" truck slots and +"+G.tch+" tech slots");save();if(mode==="menu")menu("Real estate")}
if(typeof MP_FNS!=="undefined")MP_FNS.push("buyBranch");
var GC10=garageCap;garageCap=function(){var n=GC10();if(CO&&CO.br&&CO.brs)for(var id in CO.br)if(CO.br[id]&&CO.brs[id])n+=BASES[CO.brs[id].t].gar;return n};
var PS10=parkSpot;parkSpot=function(i){var n=HQ_PARK;(CO.bases||[]).forEach(function(b,j){if(b&&BASEL[j])n+=BASES[j%3].gar});if(i<n||!CO.br||!CO.brs)return PS10(i);
 for(var id in CO.br){var B=CO.brs[id];if(!CO.br[id]||!B)continue;var G=BASES[B.t],P=PROP["base"+B.t];for(var j=0;j<G.gar;j++){if(n===i){var L={x:B.x,z:B.z,f:B.f,prop:"base"+B.t};return{p:lw(L,(j-(G.gar-1)/2)*(G.fl[0]/G.gar),G.fl[1]/2+(P?P.yd:7)/2),h:B.f>0?0:Math.PI}}n++}}
 return PS10(i)};
var RH10=realtyHtml;realtyHtml=function(){var h=RH10();if(!G10ON)return h;var a='</div><div class="aisle"><div class="asign">Rental properties</div>';if(h.indexOf(a)<0)return h;
 var ids=Object.keys(CO.brs||{}),px=pl.position.x,pz=pl.position.z,rows="";ids.sort(function(p,q){return Math.hypot(CO.brs[p].x-px,CO.brs[p].z-pz)-Math.hypot(CO.brs[q].x-px,CO.brs[q].z-pz)});
 ids.forEach(function(id){var B=CO.brs[id],G=BASES[B.t],own=CO.br&&CO.br[id],p=brPrice(B),km=(Math.hypot(B.x-px,B.z-pz)/1000).toFixed(1);
  rows+=row(`🏢 <b>${B.town} branch</b><br><span class="m">+${G.trk} trucks · +${G.tch} techs · ${km} km away</span>`,own?`<span class="m">Yours ✅</span>`:lkd(G)?`<span class="m">🔒 Level ${G.lvl}</span>`:btn(money(p),CO.money>=p,`buyBranch('${id}')`,1))});
 if(!rows)rows=`<div class="m">🏢 Towns and cities have branch offices for sale. Explore to find them; they're listed here once you've driven past.</div>`;
 return h.replace(a,'</div><div class="aisle"><div class="asign">Branch offices</div>'+rows+a)};

