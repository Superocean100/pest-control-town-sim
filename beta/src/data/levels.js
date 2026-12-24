/* 60 levels. Every license, product, pest, tool, truck, trailer, skid, plow, boom and piece of clothing gets its level here
   (this file loads after all the lists, and overrides the old 1-8 levels in them; .l0 keeps the old one).
   Each level needs 9% more XP than the one before. lkd(x) is the one lock check. */
var MAXLVL=60;
function lvlNeed(l){return Math.round(100*Math.pow(1.09,Math.min(l,MAXLVL)-1)/5)*5}
/* locked? Companies from before the 60 levels (CO.l0 = their old level) keep the products and pests they had */
function lkd(x){return CO.lvl<(x.lvl||1)&&!(x.gf&&CO.l0&&(x.l0||1)<=CO.l0)}
/* is this pest or task something this company can take on yet? */
function pestOpen(p){var P=PE[p];if(!P||lkd(P))return false;if(P.task||P.svc==="snow")return true;return Object.keys(P.ok).some(function(k){return PRs[k]&&(CO.lic[PRs[k].lic]||PRs[k].lic==="snow")&&!lkd(PRs[k])||stockAll(k)>0})}
var UNLK={};
(function(){
 function set(o,l){if(o.l0==null)o.l0=o.lvl||1;o.lvl=Math.max(1,Math.min(MAXLVL,Math.round(l)))}
 /* spread a sorted list: the first n at level a, the rest evenly up to level b */
 function spread(L,a,b,n){L.forEach(function(o,i){set(o,i<n?a:a+(b-a)*(i-n+1)/(L.length-n))})}
 function byPrice(f){return function(a,b){return (a.l0||a.lvl||1)-(b.l0||b.lvl||1)||f(a)-f(b)}}
 function vals(o){return Object.keys(o).map(function(k){return o[k]})}
 var LL={pest:1,snow:1,mow:2,lawn:4,termite:6,rock:8,rodent:11,tree:14,bird:17,veg:20,outdoor:23,wild:27,bedbug:32};
 for(var k in LL)if(LIC[k])set(LIC[k],LL[k]);LIC.termite.cost=300;
 /* products: per license, cheap and simple ones first */
 var LAST={pest:58,snow:44,mow:34,lawn:57,termite:46,rock:54,rodent:56,tree:53,bird:51,veg:55,outdoor:56,wild:49,bedbug:57},FIRST={pest:6,snow:5,lawn:6,wild:2,bedbug:2};
 for(k in LL)spread(vals(PRs).filter(function(p){return p.lic===k}).sort(byPrice(function(p){return p.jug})),LL[k],LAST[k],FIRST[k]||3);
 /* pests and tasks: easy ones first. Each one opens with at least one product you can buy at that level */
 var PL={ant:1,spider:1,barrier:1,cricket:1,earwig:1,centipede:1,roach:2,wasp:3,millipede:4,silverfish:6,fruitfly:8,fly:10,flea:12,amroach:14,yellowjacket:16,drainfly:19,pantry:22,stinkbug:25,boxelder:28,scorpion:31,carpant:35,carpbee:40,hornet:46,
  termite:6,trench:6,drywood:13,powderpost:30,mouse:11,rodstn:11,rodent:12,ratburrow:18,vole:24,mole:30,gopher:38,mosquito:23,tick:23,fireant:26,chigger:33,
  dandelion:4,crabgrass:4,lawnpre:4,feed:4,clover:4,thin:5,spurge:7,chickweed:9,aerate:10,overseed:10,plantain:12,grubs:14,henbit:15,moss:17,violet:18,chinch:20,poa:21,brownpatch:23,nutsedge:24,foxtail:27,dollarspot:29,armyworm:32,webworm:35,rust:37,billbug:42,fairyring:47,
  bedweed:8,rockpre:8,mulchweed:8,bedgrass:10,thistle:16,ivy:22,vines:29,bermuda:36,bed:32,squirrel:27,opossum:27,raccoon:29,skunk:33,armadillo:39,bat:45,pigeon:17,sparrow:17,starling:21,goose:28,woodpecker:37,
  mulch:2,mow:2,leaves:2,trim:2,blow:3,edge:4,hedge:14,cclean:14,bagworm:14,aphid:15,tentcat:19,craise:20,leafspot:22,cthin:25,jbeetle:26,mildew:30,creduce:34,scale:36,chlorosis:41,borer:48,
  bareground:20,gravelweed:20,fenceweed:25,crackweed:31,plow:1,deice:1,walk:1,steps:1};
 for(k in LVL2)PL[k]=LVL2[k];
 Object.keys(PE).sort(function(a,b){return (PL[a]||1)-(PL[b]||1)}).forEach(function(p){var P=PE[p],t=PL[p]||LL[P.svc]||1,ks=Object.keys(P.ok||{}).filter(function(q){return PRs[q]});P.gf=1;
  if(!P.task&&ks.length&&!ks.some(function(q){return PRs[q].lvl<=t&&LL[PRs[q].lic]<=t})){var own=ks.filter(function(q){return LL[PRs[q].lic]<=t}).sort(function(a,b){return PRs[a].lvl-PRs[b].lvl})[0];
   if(own)set(PRs[own],t);else t=Math.min.apply(null,ks.map(function(q){return PRs[q].lvl}))}
  set(P,t)});
 vals(PRs).forEach(function(p){p.gf=1});
 /* hand tools and machines: a level per size, and the name brands follow in between */
 var FT={flash:1,lens:1,meter:6,uv:8,pole:4,snare:27,mow1:2,mow2:3,mow3:6,mow4:11,mow5:17,mow6:24,mow7:32,mow8:40,mow9:50,mow10:60,trim1:2,trim2:16,edge1:4,blow1:3,blow2:19,hedge0:14,hedge1:16,hedge2:30,prun1:14,prun2:14,prun3:25,prun4:34,prun5:48,
  shov1:1,shov2:1,sb1:3,sb2:9,sb3:15,sb4:22,sb5:30,sb6:37,sb7:52,aer1:10,aer2:25,aer3:39,aer4:53,seed1:10,seed2:33,seed3:56},OT={1:3,2:16,3:30,4:42,5:52,6:59},G={};
 TK.forEach(function(k){var t=TOOLS[k],g=t.base||k.split("_")[0];(G[g]=G[g]||[]).push(k)});
 for(var g in G){var L=G[g],b=FT[g]||(TOOLS[g]&&!TOOLS[g].base&&TOOLS[g].ut&&TOOLS[g].lvl)||OT[TOOLS[L[0]].lvl]||3;L.sort(function(a,c){return (a===g?-1:0)-(c===g?-1:0)||TOOLS[a].price-TOOLS[c].price}).forEach(function(k,i){set(TOOLS[k],b+Math.min(5,i))})}
 var P$=function(o){return o.price||0};
 spread(vals(TRUCKS).filter(function(t){return !t.xl}).sort(function(a,b){return a.price-b.price}),1,60,4);vals(TRUCKS).forEach(function(t){if(t.xl)set(t,t.xl)});
 spread(vals(PLOWS).sort(P0),1,58,3);spread(vals(BOOMS).sort(P0),1,57,2);function P0(a,b){return P$(a)-P$(b)}
 var TL={util:2,land:8,haul1:10,enc:16,dump:22,chip:28,haul2:34,haul3:50};for(k in TRAILERS)set(TRAILERS[k],TL[k]||(TRAILERS[k].cars||TRAILERS[k].gal)&&TRAILERS[k].lvl||2);
 var SL=Object.keys(SKIDS);spread(SL.filter(function(q){return !SKIDS[q].fac&&!SKIDS[q].rig}).map(function(q){return SKIDS[q]}).sort(P0),5,56,1);SL.forEach(function(q){if(SKIDS[q].rig&&BOOMS[q.slice(4)])set(SKIDS[q],BOOMS[q.slice(4)].lvl)});
 [9,23,38].forEach(function(l,i){set(BASES[i],l)});set(EQUIP.pow,5);set(EQUIP.hose,8);set(EQUIP.gps,21);
 var CL2={hivis:6,wpants:3,work:2,pack:4,clip:2,util:5,boots:7,rubber:4,veil:3,lamp:4,cargo:8,vest:9,resp:10,tbelt:12,jump:14,ppack:18,pbelt:22,cover:28,rig:39};for(k in CL2)set(CLOTH[k],CL2[k]);
 var LK2=Object.keys(CLOTH).filter(function(q){return CLOTH[q].v&&CLOTH[q].price}).map(function(q){return CLOTH[q]}).sort(P0);spread(LK2,1,60,10);
 /* what opens at each level, for the Goals page and the level-up message */
 function add(o,t,e,main){var l=o.lvl||1;(UNLK[l]=UNLK[l]||[]).push({n:o.n,e:e||o.e||"•",t:t,x:main?0:1})}
 for(k in LIC)add(LIC[k],"license",null,1);PK.forEach(function(q){add(PRs[q],"product",FORMS[PRs[q].form].e,1)});for(k in PE)if(!PE[k].zone||PE[k].task)add(PE[k],PE[k].task?"work":"pest",null,1);
 TK.forEach(function(q){add(TOOLS[q],"tool",null,!TOOLS[q].brand)});for(k in TRUCKS)add(TRUCKS[k],TRUCKS[k].car?"sports car":"truck",null,1);for(k in TRAILERS)add(TRAILERS[k],"trailer",null,1);SL.forEach(function(q){if(!SKIDS[q].fac&&!SKIDS[q].rig)add(SKIDS[q],"skid","🛢️",1)});
 for(k in PLOWS)add(PLOWS[k],"plow","❄️",1);for(k in BOOMS)add(BOOMS[k],"de-icer rig","🧊",1);BASES.forEach(function(b){add(b,"property",null,1)});for(k in EQUIP)add(EQUIP[k],"rig",null,1);TUPG.steps.forEach(function(b){add(b,"truck upgrade",null,1)});
 for(k in CLOTH)if(CLOTH[k].price)add(CLOTH[k],CLOTH[k].v?"look":"work clothes",null,!CLOTH[k].v)})();
