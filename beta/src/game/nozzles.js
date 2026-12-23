/* b-1.0: spray nozzles and spray use based on what you cover.
   Tap the nozzle button while holding the hose or a liquid sprayer to switch patterns.
   Hose mix use: lawns, beds and bare ground by area (about 1 gal per 1,000 sq ft with a fan tip);
   spot jobs by the amount that job really takes (perimeter section, tree, termite trench, nest...). */
var NOZZLES={fan:{n:"Flat fan",e:"🔻",w:1,r:1,d:"Wide, even 6 ft swath. Best for lawns, rock beds and bare ground."},
 cone:{n:"Hollow cone",e:"🔘",w:.5,r:1.2,d:"Fine droplets that wrap around leaves. Faster on shrubs, trees and foundations; a narrow 3 ft swath."},
 pin:{n:"Pin stream",e:"🎯",w:.25,r:1,d:"Long, straight stream that reaches nests, eaves and treetops. Fastest on wasps, hornets and birds; poor for lawns."}};
var NOZK=["fan","cone","pin"];
function noz(){var k=CO&&CO.noz;return NOZZLES[k]?k:"fan"}
function nozW(){return NOZZLES[noz()].w}
/* how much faster this nozzle treats a spot job */
function nozSpd(sp){var P=PE[sp.p]||{},k=noz(),s=P.svc;
 if(k==="cone")return s==="tree"||s==="pest"||s==="outdoor"||s==="termite"?1.3:1;
 if(k==="pin")return /wasp|hornet|yellowj|carpbee|bee/.test(sp.p)||s==="bird"?1.6:s==="tree"?1.15:.85;
 return s==="lawn"||s==="rock"||s==="veg"?1.1:.9}
/* gallons of mix a whole spot job takes */
var GALM2=1/92.9;/* 1 gal per 1,000 sq ft */
function spotGal(sp){var P=PE[sp.p]||{},s=P.svc;if(/wasp|hornet|yellowj|carpbee|bee/.test(sp.p))return .2;
 return {pest:.5,outdoor:.8,termite:4,tree:2.5,rock:1,veg:1,lawn:1,mosq:1.2,bird:.3,bedbug:.3,wild:.3}[s]||.6}
function nozHoldsLiquid(){if(HOSE)return true;var k=typeof curK==="function"?curK():null;return !!(k&&PRs[k]&&PRs[k].form==="liquid")}
function nozNext(){var i=NOZK.indexOf(noz());CO.noz=NOZK[(i+1)%NOZK.length];var N=NOZZLES[CO.noz];SFX.play("click");haptic("light");toast(N.e+" "+N.n+": "+N.d);nozHud(1)}
var NZT=0;function nozHud(force){var el=document.getElementById("noz");if(!el)return;NZT-=force?1:.016;if(!force&&NZT>0)return;NZT=.2;
 var on=mode==="play"&&drv<0&&nozHoldsLiquid();el.style.display=on?"flex":"none";if(on){var N=NOZZLES[noz()];el.innerHTML=N.e+"<br><small>"+N.n.split(" ")[1]+"</small>"}}
/* spray a hose: how many gallons this frame took */
function hoseUse(sw,added,dp,sp){var r=NOZZLES[noz()].r;return sw?added*SWC*SWC*GALM2*r:Math.max(0,dp)*spotGal(sp)*r}
/* rough gallons left to do at a customer's stops (shown when you grab the hose) */
function custGal(c){var g=0;spots.forEach(function(s){if(s.c!==c||s.done)return;if(isSwath(s)){var R=lawnRect(s);if(R)g+=R.w*R.d*(1-(s.prog||0)*SWNEED)*GALM2}else if(!PE[s.p].task)g+=spotGal(s)*(1-(s.prog||0))});return Math.round(g*10)/10}
