/* Summer fertilizer burn: in summer, liquid fertilizer (and liquid weed & feed) spread over a hot lawn burns it: no feeding, −12 lawn health
   and −8 happiness. Granular is the safe choice, all year. You get a warning as soon as you start spraying, before any harm is done.
   Techs never feed with a liquid in summer: they use granular, or leave the feeding for another visit. */
/* nitrogen feeds only: iron greener is fine in the heat */
function nitroFeed(k){var p=PRs[k];return !!(p.ok&&p.ok.feed)&&!/\biron\b/i.test(p.n)}
function feedBurns(k){return !!CO&&season()===1&&!!PRs[k]&&PRs[k].form==="liquid"&&nitroFeed(k)}
var BURNM="🔥 The liquid fertilizer burned the lawn in the summer heat! Use a granular one until fall.";
function burnToast(){toast(BURNM);SFX.play("buzz");haptic("warn")}
var AZBN=applyZone,BNTECH=0;applyZone=function(c,p,k){if(p!=="feed"||!feedBurns(k))return AZBN.apply(this,arguments);
 c.health=Math.max(0,(c.health||0)-12);c.sat=Math.max(0,c.sat-8);if(!BNTECH)burnToast();goalEv("zone");updateLawn(c.lot)};
/* co-op guests: the host does the sums, so show the guest the message here */
var CSBN=clearSpot;clearSpot=function(s,k,remote){var b=coopGuest()&&!remote&&s.p==="feed"&&feedBurns(k);var r=CSBN.apply(this,arguments);if(b)burnToast();return r};
/* the early warning, once per lawn */
var SPBN=swathPaint;swathPaint=function(s,k){if(s&&s.p==="feed"&&!s.bw&&feedBurns(k)){s.bw=1;toast("🥵 Too hot for liquid fertilizer: finishing this will burn the lawn. Switch to a granular one.");SFX.play("buzz");haptic("warn")}return SPBN.apply(this,arguments)};
/* techs: hide the liquid feeds while they pick products */
function burnSafe(fn){var ok0=PE.feed.ok;if(CO&&season()===1){var c={};Object.keys(ok0).forEach(function(k){if(!feedBurns(k))c[k]=ok0[k]});PE.feed.ok=c}BNTECH++;
 try{return fn()}finally{BNTECH--;PE.feed.ok=ok0}}
var TDBN=techDo;techDo=function(a,b){return burnSafe(function(){return TDBN(a,b)})};
var MLBN=morningLoad;morningLoad=function(){return burnSafe(function(){return MLBN()})};
/* Labels book */
var PLBN=prodLabel;prodLabel=function(k){var h=PLBN.apply(this,arguments),p=PRs[k];if(!nitroFeed(k))return h;
 return h.replace('<div class="lbsec"><b>TARGET PESTS',function(m){return '<div class="lbsec">'+(p.form==="liquid"?"🥵 <b>Burns lawns in summer.</b> Use it in spring and fall, and a granular fertilizer in summer.":"☀️ <b>Safe in summer.</b> Won't burn the lawn in the heat.")+'</div>'+m})};
