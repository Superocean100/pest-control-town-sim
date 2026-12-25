/* Bagging or mulching (split from toolmodels.js, loads after it) */
/* ---------- bagging or mulching ---------- */
/* s.mu on the mower: 1 = mulch (no bag). CO.bg = how full the bag is, in pounds */
function mowBag(){var s=held(),t=toolOf(s);return t&&t.w==="mow"&&t.bag&&!s.mu?t.bag:0}
function lawnLbs(c){var P=PE.mow,L=LOTS[c.lot];return Math.round(P.debris*(PROP[L.prop].fl[0]/12))}
function bagToggle(){var s=held(),t=toolOf(s);if(!t||t.w!=="mow"||!t.bag)return nozNext();s.mu=s.mu?0:1;SFX.play("latch");haptic("light");toast(s.mu?"🌱 Mulching: clippings go back into the lawn as free fertilizer. A big lawn may need a blower after.":"🧺 Bagging: clippings go in the bag and end up in a pile to load on your truck.");nozHud(1)}
var MPtm=mowPaint;mowPaint=function(s,k,dt){var o=swathOf(s),n=o.done,r=MPtm.apply(this,arguments),B=mowBag();if(B&&o.done>n){var c=custById(s.c);if(c){var h=held(),lb=lawnLbs(c)*(o.done-n)/o.tot;h.bg=(h.bg||0)+lb;if(h.bg>=B){h.bg=0;pileAdd(c,B);c.bgd=(c.bgd||0)+B;SFX.play("drop");haptic("light");toast("🧺 The bag is full: emptied "+B+" lb onto the pile.")}}}return r};
/* finishing the lawn: the rest of the bag goes on the pile; what was already emptied isn't counted twice */
var LDtm=landDone;landDone=function(cu,s,k){if(s.p!=="mow")return LDtm.apply(this,arguments);var h=held(),t=TOOLS[k],me=h&&h.t&&h.k===k,p0=cu.pile||0;
 if(me&&h.mu&&t&&t.bag){var b0=t.bag;t.bag=0;try{LDtm.apply(this,arguments)}finally{t.bag=b0}cu.health=Math.min(100,(cu.health||0)+2);return}
 LDtm.apply(this,arguments);if(me&&t&&t.bag){if(cu.bgd){cu.pile=Math.max(p0,p0+lawnLbs(cu)-cu.bgd);pileMesh(cu)}h.bg=0}delete cu.bgd};
var NHtm=nozHud;nozHud=function(force){var s=mode==="play"&&drv<0?held():null,t=toolOf(s);if(t&&t.w==="mow"&&t.bag){var el=document.getElementById("noz");if(!el)return;NZT-=force?1:.016;if(!force&&NZT>0)return;NZT=.2;el.style.display="flex";var x=s.mu?"🌱<br><small>Mulch</small>":"🧺<br><small>"+Math.round(Math.min(1,(s.bg||0)/t.bag)*100)+"%</small>";if(el.innerHTML!==x)el.innerHTML=x;return}return NHtm.apply(this,arguments)};
