/* Store pages, shared: small tables and helpers used by the stores_*.js files after this one. */
var EQSEL={};
/* Bag (hotbar, pockets, off hand, truck, storage room, outfit) and the five stores. */
var BP=null,SHOPA="ins",SD=null;
function invSummary(a){var o={};invArr(a).forEach(function(x){if(!x)return;var k=x.t?"t:"+x.k:x.k;o[k]=(o[k]||0)+(x.t?1:x.u)});
 var ks=Object.keys(o);return ks.length?ks.map(function(k){return k[1]===":"?toolPic(k.slice(2))+" "+TOOLS[k.slice(2)].n:FORMS[PRs[k].form].e+" "+PRs[k].n+" · "+Math.round(o[k])}).join("<br>"):"Empty"}
