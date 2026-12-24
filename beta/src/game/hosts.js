/* Which trees get which pest. Every tree pest has the real plants it lives on, with how much it likes each one (extension-service host
   lists). A few eat nearly anything, most have favorites and some live on one kind of tree only: bronze birch borers on birch, emerald
   ash borers on ash, woolly adelgid on hemlock.
   - Every property has its own trees and shrubs, always the same ones, at the same places (lotTrees: from the lot's position and what
     grows in that region). Only pests that live on them turn up there.
   - it.sp on a job = the tree it's on. Names from TREES (trees.js) or, for shrubs, from PLTR.SP (plantlook.js). */
var HOSTS={
 /* nearly everything */
 aphid:{crape:4,maple:4,tulip:4,linden:4,hackberry:4,oak:3,birch:3,elm:3,apple:3,crab:3,willow:3,beech:3,rose:4,walnut:2,ash:2,cherry:2,peach:3,pear:2,jmaple:2,locust:1,cottonwood:2,poplar:2,aspen:2,sycamore:1,sweetgum:1,redbud:1,liveoak:1,cypress:0,whitepine:2,spruce:1,juniper:1,arbor:1,gardenia:3,photinia:1},
 scale:{maple:4,oak:4,elm:4,linden:3,hackberry:3,apple:3,crab:2,pear:3,cherry:3,peach:3,walnut:2,ash:3,sweetgum:2,beech:3,hemlock:2,whitepine:3,spruce:2,bluespruce:2,juniper:3,arbor:2,liveoak:2,longleaf:1,palm:1,holly:4,boxwood:2,gardenia:3,yew:2,redbud:1,dogwood:1,locust:2,jmaple:2,cottonwood:1,aspen:2},
 bagworm:{arbor:8,juniper:8,spruce:4,bluespruce:4,cypress:3,whitepine:3,hemlock:1,locust:2,maple:1,sycamore:1,oak:1,elm:1,linden:1,crab:1,sweetgum:1},
 fallweb:{walnut:6,cherry:4,sweetgum:3,willow:3,birch:3,elm:3,cottonwood:3,apple:3,crab:3,peach:2,redbud:2,maple:1,linden:2,ash:2,sycamore:2,cypress:2,aspen:2,poplar:2,oak:1,hackberry:1,tulip:1},
 spongy:{oak:8,birch:4,aspen:4,willow:4,apple:4,crab:4,linden:4,sweetgum:3,larch:2,poplar:3,cottonwood:2,beech:1,maple:1,elm:1,bluespruce:1,whitepine:1},
 jbeetle:{linden:6,jmaple:4,rose:6,crape:4,crab:4,apple:4,cherry:4,peach:3,birch:3,elm:3,walnut:2,poplar:3,maple:1,sycamore:1,willow:1},
 spidermite:{spruce:6,bluespruce:6,arbor:5,juniper:5,hemlock:4,fir:3,locust:4,oak:3,boxwood:3,rose:3,whitepine:1,elm:1,apple:2,crab:1,linden:1,azalea:2,longleaf:1},
 leafspot:{elm:4,cottonwood:4,aspen:4,poplar:4,pear:4,cherry:4,oak:2,maple:3,hackberry:2,redbud:2,birch:2,walnut:3,ash:2,dogwood:3,magnolia:2,linden:2,crape:2,sweetgum:1,tulip:1,liveoak:1,holly:1,azalea:2,palm:1},
 mildew:{dogwood:5,crape:5,rose:5,maple:2,oak:2,apple:3,crab:2,cherry:2,peach:2,linden:2,sycamore:3,tulip:2,magnolia:1,elm:1,photinia:2,azalea:2,liveoak:1},
 sooty:{crape:5,tulip:4,magnolia:4,maple:3,linden:3,hackberry:3,gardenia:4,holly:2,oak:2,liveoak:2,elm:1,palm:1,whitepine:1,willow:1},
 chlorosis:{oak:8,sweetgum:5,cypress:4,maple:4,birch:3,whitepine:3,pear:2,crab:1,apple:1,sycamore:2,walnut:1,juniper:1,dogwood:1,magnolia:1,azalea:5,gardenia:4,holly:3},
 /* favorites */
 treeanth:{sycamore:7,ash:4,maple:4,dogwood:5,oak:3,walnut:3,elm:2,birch:1,linden:1,jmaple:2},
 leafscorch:{oak:7,elm:4,sycamore:4,sweetgum:3,maple:3,liveoak:1},
 lanternfly:{heaven:9,walnut:4,maple:4,willow:3,birch:2,tulip:1,sycamore:1,apple:1,cherry:1},
 lacebug:{azalea:7,sycamore:6,oak:4,birch:2,elm:2,willow:1,linden:2,walnut:1},
 leafminer:{birch:6,holly:4,boxwood:5,elm:3,aspen:2,arbor:2,hemlock:0},
 gallmite:{maple:7,linden:3,elm:3,cherry:2,birch:1,ash:2,beech:1,walnut:2,jmaple:1},
 whitefly:{gardenia:6,azalea:4,redbud:2,dogwood:1,sycamore:1,crape:1,palm:2,rose:1,sweetgum:1},
 mealybug:{gardenia:4,yew:4,azalea:2,holly:2,palm:2,crape:1,apple:2,magnolia:1},
 thrips:{rose:6,gardenia:5,maple:2,dogwood:1,magnolia:1,azalea:2,palm:1,crape:1,photinia:1,apple:1},
 tentcat:{cherry:8,crab:6,apple:6,peach:2,pear:1},
 rootrot:{azalea:7,yew:5,fir:3,boxwood:3,gardenia:2,dogwood:2,whitepine:1,arbor:1,hemlock:1,juniper:1,magnolia:1,holly:1},
 needlecast:{bluespruce:8,spruce:2,whitepine:2,fir:1,longleaf:1,larch:1},
 canker:{bluespruce:8,spruce:4,larch:1,fir:1,hemlock:1},
 sawfly:{whitepine:5,longleaf:5,spruce:2,bluespruce:2,larch:4,birch:1,oak:1},
 barkbeetle:{whitepine:5,longleaf:4,spruce:2},
 vineweevil:{yew:6,azalea:5,hemlock:2,holly:1,arbor:1},
 dogborer:{dogwood:8,apple:3,crab:2,oak:1,cherry:1},
 peachborer:{peach:8,cherry:5},
 tulipscale:{tulip:8,magnolia:4,linden:1},
 cedarrust:{apple:5,crab:6,juniper:5},
 oakwilt:{oak:6,liveoak:4},
 fireblight:{pear:6,apple:5,crab:5},
 applescab:{crab:6,apple:6},
 /* one kind only */
 borer:{ash:1},birchborer:{birch:1},dutchelm:{elm:1},adelgid:{hemlock:1},tarspot:{maple:1},crapescale:{crape:1},palmbronze:{palm:1},peachcurl:{peach:1},blackspot:{rose:1},boxblight:{boxwood:1},redtip:{photinia:1}};
/* shrubs people plant: 0 north, 1 middle, 2 south */
var LSHR=[["boxwood","rose","yew","rose","azalea"],["azalea","boxwood","rose","holly","yew","photinia"],["azalea","gardenia","photinia","holly","rose","boxwood"]];
var SPN={azalea:"Azalea",boxwood:"Boxwood",yew:"Yew",gardenia:"Gardenia",photinia:"Red-tip photinia",rose:"Rose bush",holly:"Holly"};
function spName(k){return TREES[k]?TREES[k].n:SPN[k]||k}
function spShrub(k){return !TREES[k]}
/* this property's own trees and shrubs: [{k,x,z}], always the same */
function lotTrees(L){if(L.trs)return L.trs;var r=mulberry(Math.floor(h2(Math.round(L.x*4),Math.round(L.z*4),1717)*4294967296)),R=region17(L.x,L.z),out=[],kinds=[],P=PROP[L.prop]||{fl:[8,8]},big=P.fl[0]*P.fl[1]>220;
 function pick(A){for(var t=0;t<12;t++){var k=A[Math.floor(r()*A.length)];if(k!=="snag"&&kinds.indexOf(k)<0){kinds.push(k);return}}}
 var n=(L.lawn?3:2)+(big?1:0)+Math.floor(r()*2);for(var i=0;i<n;i++){var q=r();pick(TMIX[q<.6?"yard":q<.72?"street":q<.84?"wood":q<.93?"pine":"open"][R])}
 pick(LSHR[R]);pick(LSHR[R]);if(r()<.5)pick(LSHR[R]);
 kinds.forEach(function(k,i){var p=null;for(var t=0;t<30;t++){var a=r()-.5,b=r()-.5,c=r(),g=L.lawn&&(!spShrub(k)||c<.4)?[L.lawn.x+a*L.lawn.w*.82,L.lawn.z+b*L.lawn.d*.82]:lw(L,a*P.fl[0],-P.fl[1]/2-1.6);p=g;if(!out.some(function(o){return Math.hypot(o.x-g[0],o.z-g[1])<(t<20?3:1.8)}))break}out.push({k:k,x:p[0],z:p[1]})});
 return L.trs=out}
/* which of a property's trees this pest could be on, with how likely */
function hostsAt(L,p){var H=HOSTS[p];if(!H)return[];return lotTrees(L).filter(function(t){return H[t.k]>0})}
function hostPick(L,p,had){var a=hostsAt(L,p),b=a.filter(function(t){return !(had&&had[t.k])}),w=0;if(b.length)a=b;if(!a.length)return null;a.forEach(function(t){w+=HOSTS[p][t.k]});var r=Math.random()*w;for(var i=0;i<a.length;i++){r-=HOSTS[p][a[i].k];if(r<=0)return a[i]}return a[0]}
/* how much of a pest a property gets: a favorite tree draws more */
function hostWt(L,p){var a=hostsAt(L,p),m=0;a.forEach(function(t){m=Math.max(m,HOSTS[p][t.k])});var top=0;for(var k in HOSTS[p]||{})top=Math.max(top,HOSTS[p][k]);return a.length?.35+.65*m/top:0}
function hostLine(p){var H=HOSTS[p];if(!H)return "";var a=Object.keys(H).filter(function(k){return H[k]>0}).sort(function(x,y){return H[y]-H[x]});return a.length===1?spName(a[0])+" only":a.slice(0,6).map(spName).join(", ")+(a.length>6?" and "+(a.length-6)+" more":"")}
/* the pest list on the job sheet only shows what this property's plants can get */
(function(){var J=jsPests;jsPests=function(L,s){var a=J.apply(this,arguments);return s==="tree"?a.filter(function(p){return !HOSTS[p]||hostsAt(L,p).length}).sort(function(x,y){return hostWt(L,y)-hostWt(L,x)}):a};
 var Q=jsProp;jsProp=function(c){var h=Q.apply(this,arguments),L=LOTS[c.lot];if(!L||lotSvc(L).indexOf("tree")<0)return h;var t=lotTrees(L),A=t.filter(function(o){return !spShrub(o.k)}),B=t.filter(function(o){return spShrub(o.k)}),i=h.lastIndexOf("</div>");
  return h.slice(0,i)+'<div class="row jsd"><span>Trees &amp; shrubs</span><div class="m">🌳 '+A.map(function(o){return spName(o.k)}).join(", ")+(B.length?"<br>🌿 "+B.map(function(o){return spName(o.k)}).join(", "):"")+"</div></div>"+h.slice(i)};
 var B0=pestLabel;pestLabel=function(q){var h=B0.apply(this,arguments);return h&&HOSTS[q]?h.replace("<br><b>Service:</b>","<br><b>Found on:</b> "+hostLine(q)+"<br><b>Service:</b>"):h}})();

/* ---------- a symptom layer needs to know the tree's crown and trunk: made from the tree's own shape ---------- */
function spShape(k,ref){if(!TREES[k])return PLTR.SP[k];var id=k+"/"+(ref||""),S=spShape.c[id];if(S)return S;var Q=TREES[k],Z=1.1;S={abs:1,tr:Q.w*.6*Z,th:Math.min(1.9,Q.h*Z)};
 if(Q.v)S.cone=Q.v.map(function(v){return{y0:v[0]*Z,r:v[1]*Z,h:v[2]*Z}});
 else if(Q.x==="palm")S.l=[[0,Q.h*Z+.25,0,1.15,.4,1.15],[0,Q.h*Z-.15,0,.9,.35,.9]];
 else if(Q.x==="cypress")S.cone=[0,1,2,3].map(function(i){return{y0:(1.9+i*.95)*Z,r:(1-i*.2)*Z,h:1.5*Z}});
 else S.l=Q.b.map(function(b){return b.map(function(v){return v*Z})});
 var lo=99,hi=0;if(S.cone)S.cone.forEach(function(q){lo=Math.min(lo,q.y0);hi=Math.max(hi,q.y0+q.h)});else S.l.forEach(function(q){lo=Math.min(lo,q[1]-q[4]);hi=Math.max(hi,q[1]+q[4])});
 S.lo=lo;S.hi=hi;return spShape.c[id]=S}
spShape.c={};
var TRG={};/* tree models for jobs, one per kind and season */
function treeGeo(k,sn){var id=k+sn;if(TRG[id])return TRG[id];var B=new Batch(),r=function(){return .5},n=0;r=function(){n++;return n===1?0:.5};drawTree(B,k,0,0,0,1.1,r,sn);var g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(B.p,3));g.setAttribute("normal",new T.Float32BufferAttribute(B.n,3));g.setAttribute("color",new T.Float32BufferAttribute(B.c,3));g.setIndex(B.i);return TRG[id]=g}
