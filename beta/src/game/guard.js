/* Safety net: money must always be a real number. If something ever turns it into "not a number",
   put back the last good amount (so the save isn't ruined) and write what happened to the debug log,
   which goes along with bug reports. */
var MGOOD=null,MBAD=0;function numOK(v){return typeof v==="number"&&isFinite(v)}
function moneyGuard(where){if(typeof CO==="undefined"||!CO)return;
 if(numOK(CO.money)){MGOOD=CO.money;return}
 var fix=numOK(MGOOD)?MGOOD:0;MBAD++;
 try{logEv("MONEY NOT A NUMBER ("+where+") was "+String(CO.money)+", restored "+Math.round(fix)+". Last: "+(typeof LOG!=="undefined"?LOG.slice(-6).join(" / "):""))}catch(e){}
 CO.money=fix}
setInterval(function(){moneyGuard("check")},500);
var GSV0=save;save=function(){moneyGuard("save");return GSV0.apply(this,arguments)};
/* note any ledger entry that isn't a number, with where it came from */
var GLA0=ledAdd;ledAdd=function(cat,amt){if(!numOK(amt)){try{logEv("ledger "+cat+" got "+String(amt)+" :: "+(new Error().stack||"").split("\n").slice(2,6).map(function(l){return l.trim()}).join(" <- "))}catch(e){}}return GLA0.apply(this,arguments)};
/* Service prices for shop buildings that became treatable clients (they had none, which made those jobs pay "not a number").
   This is the price of a visit, not a sale price: buying property uses a separate figure. */
(function(){var SP={supply:300,apparel:260,equip:320,dealer:400,dealer2:400,dealer3:400,dealer4:400,realty:220,mall:650};
 for(var k in SP)if(PROP[k]&&!isFinite(PROP[k].price))PROP[k].price=SP[k]})();
var GLP0=lotPrice;lotPrice=function(L){var p=GLP0(L);return numOK(p)&&p>0?p:250};
/* repair clients saved with a missing price (from before the fix above) */
function priceRepair(){if(typeof CO==="undefined"||!CO)return;[CO.cust,CO.leads,CO.calls].forEach(function(a){(a||[]).forEach(function(c){if(c&&!numOK(c.price)&&LOTS[c.lot]){try{c.price=priceFor(LOTS[c.lot],c.svc||["pest"]);logEv("repaired price for "+c.name)}catch(e){}}})})}
setInterval(priceRepair,3000);
/* Job spots stuck inside something solid (a shelf, a dugout wall, a sealed room): move them to the nearest open floor
   so they can always be reached. Only ground-floor pest spots; whole-lawn and task jobs are left alone.
   Checked when the spot is made and again once its area is loaded (colliders appear when the chunk loads). */
function spotUnstick(s){if(!s||s.done||s.zone||s.unst)return;var P=PE[s.p];if(!P||P.task||P.zone||(s.it&&s.it.fl))return;
 var o={x:s.ox!=null?s.ox:s.x,z:s.oz!=null?s.oz:s.z},x0=o.x,z0=o.z;for(var k=0;k<10;k++)push(o,.55);
 var d=Math.hypot(o.x-x0,o.z-z0);if(d<1.2)return;
 /* make sure the new place is really free */
 var t={x:o.x,z:o.z};if(push(t,.5)&&Math.hypot(t.x-o.x,t.z-o.z)>.05){o=null;
  /* squeezed between solid blocks: look outward in rings for the nearest open spot */
  for(var r=1;r<=8&&!o;r+=.5)for(var a=0;a<16&&!o;a++){var q={x:x0+Math.cos(a/16*6.283)*r,z:z0+Math.sin(a/16*6.283)*r};if(!push({x:q.x,z:q.z},.55))o=q}
  if(!o)return;d=Math.hypot(o.x-x0,o.z-z0)}
 s.x=o.x;s.z=o.z;s.ox=o.x;s.oz=o.z;if(s.it){s.it.x=o.x;s.it.z=o.z}if(s.g)s.g.position.set(o.x,s.g.position.y,o.z);s.unst=1;
 try{logEv("moved stuck job spot "+s.p+" "+(s.n||"")+" by "+d.toFixed(1)+" m")}catch(e){}}
var GMS0=makeSpot;makeSpot=function(c,it){var s=GMS0.apply(this,arguments);try{spotUnstick(s)}catch(e){}return s};
setInterval(function(){if(typeof spots==="undefined"||typeof pl==="undefined")return;var px=pl.position.x,pz=pl.position.z;
 spots.forEach(function(s){if(!s.unst&&!s.done&&Math.abs(s.x-px)<60&&Math.abs(s.z-pz)<60){try{spotUnstick(s)}catch(e){}}})},1500);
