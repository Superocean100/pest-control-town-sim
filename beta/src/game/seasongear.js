/* b-1.0: seasonal gear, handled by your shop crew.
   - Remote swaps: any truck you aren't driving can have its skid, rig or plow changed from the Fleet page, wherever you are.
   - Product left in a skid's tanks stays in that skid while it's stored, and comes back with it.
   - Each truck remembers its summer spray skid and its winter de-icer rig.
   - When the season changes, trucks swap to their winter or summer setup on their own (Settings → Auto-swap seasonal gear),
     and trucks without a plow get a spare one from the shop.
   - Plows can be kept at the shop (CO.plows) as well as mounted. */
function gearInit(){if(!CO)return;if(!CO.plows)CO.plows=[];if(!CO.skids)CO.skids=[]}
function remoteOK(ti){return true}

/* the tanks travel with the skid */
var MS0=mountSkid;mountSkid=function(ti,nw){var f=CO.fleet[ti];gearInit();var old=skidOf(f),keep=f._keepT||(old?(f.tanks||[]).map(function(t){return {k:t.k,g:t.g}}):null);f._keepT=null;
 MS0(ti,nw);
 if(old&&keep&&keep.some(function(t){return t.g>0})){var o=CO.skids[CO.skids.length-1];if(o&&o.k===old)o.tanks=keep}
 if(nw&&nw.tanks){f.tanks=nw.tanks.map(function(t){return {k:t.k,g:t.g}});fixTanks(f)}
 if(nw&&SKIDS[nw.k]){if(SKIDS[nw.k].rig)f.wrig=nw.k;else f.sskid=nw.k}};

/* swap from anywhere for trucks you aren't driving; tanks no longer need draining */
skidSwap=function(ti,si){var f=CO.fleet[ti];if(!f||!skidOK(f.t))return;if(coopGuest()){toast("Only the host can swap skids in co-op");return}
 var here=atStorage();
 var nw=si>=0?CO.skids[si]:null;if(nw&&!skidFits(nw.k,f.t)){toast("Too heavy for this truck: needs "+skidMinKg(nw.k)+" kg payload");return}
 if(si>=0)CO.skids.splice(si,1);mountSkid(ti,nw);SFX.play("click");
 toast((here?"":"🔧 Shop crew: ")+(nw?SKIDS[nw.k].n+" mounted on #"+(ti+1):"skid off #"+(ti+1)+" and stored at your shop")+(nw&&nw.tanks&&nw.tanks.some(function(t){return t.g>0})?" (its tanks still hold your mix)":""));
 logEv("skid "+ti+" "+(nw?nw.k:"none"));save();menu(tab)};

/* buying a rig no longer needs the tanks drained: the old skid keeps its mix in storage */
var BB0=buyBoom;buyBoom=function(ti,k){var f=CO.fleet[ti];if(!f)return BB0(ti,k);var keep=f.tanks,had=f.skid;f._keepT=(keep||[]).map(function(t){return {k:t.k,g:t.g}});f.tanks=[];
 BB0(ti,k);if(f.skid===had){f.tanks=keep;f._keepT=null}};

