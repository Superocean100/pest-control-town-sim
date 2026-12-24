/* The shops you own: your office, the company properties you bought and the branches out in the world.
   Each one has a wardrobe by the front wall, where you change into any clothes you own.
   Wardrobes are placed when you come near and are never part of world building, so no world changes. */
/* every shop you own: id, L (lot: x,z,f,prop), t = size (-1 office, 0 small, 1 warehouse, 2 compound) */
function ownShops(){var o=[];if(!CO||!HQ)return o;o.push({id:"hq",t:-1,L:HQ,fl:PROP.hq.fl});
 (CO.bases||[]).forEach(function(b,i){if(b&&BASEL[i])o.push({id:"b"+i,t:i%3,L:BASEL[i],fl:BASES[i%3].fl})});
 if(CO.br&&CO.brs)for(var id in CO.br){var B=CO.brs[id];if(CO.br[id]&&B)o.push({id:"r"+id,t:B.t,L:{x:B.x,z:B.z,f:B.f,prop:"base"+B.t},fl:BASES[B.t].fl,found:1})}
 return o}
var WDS={},WDT=0,WDR=null;
function wdModel(){var g=new T.Group();function b(w,h,d,c,x,y,z){var m=new T.Mesh(BG,mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m)}
 b(1.8,2,.7,0x7a5230,0,1,0);b(.84,1.8,.05,0x946a42,-.44,1.02,.36);b(.84,1.8,.05,0x946a42,.44,1.02,.36);b(.05,.3,.06,0xe0c060,-.08,1.05,.4);b(.05,.3,.06,0xe0c060,.08,1.05,.4);b(1.9,.1,.8,0x5a3a20,0,2.05,0);
 b(.3,.06,.5,0xd9534f,-.5,2.14,0);b(.34,.16,.34,0x3b6ea5,.4,2.18,0);return g}
function wdPlace(s){var W=s.fl[0]/2,D=s.fl[1]/2,C=[[W-1.35,D-.75],[-W+1.35,D-.75],[W-1.35,D-2.6],[-W+1.35,D-2.6]];
 for(var i=0;i<C.length;i++){var p=lw(s.L,C[i][0],C[i][1]);if(!CL.some(function(c){return c[2]<30&&c[3]<30&&Math.abs(p[0]-c[0])<c[2]+.75&&Math.abs(p[1]-c[1])<c[3]+.12}))return p}
 return lw(s.L,C[0][0],C[0][1])}
function wdTick(dt){WDT-=dt;if(WDT>0)return;WDT=.4;if(!CO||!HQ)return;if(WDR!==ROOT){WDR=ROOT;WDS={}}
 var X=pl.position.x,Z=pl.position.z,seen={};
 ownShops().forEach(function(s){var d=Math.max(Math.abs(s.L.x-X),Math.abs(s.L.z-Z)),w=WDS[s.id];if(d>90)return;
  if(s.found){var C=CHK[Math.floor(s.L.x/CS)+","+Math.floor(s.L.z/CS)];if(!C||!C.g)return}seen[s.id]=1;if(w)return;
  var p=wdPlace(s),g=wdModel();g.position.set(p[0],(s.found?gH(p[0],p[1]):0)+.2,p[1]);g.rotation.y=s.L.f>0?Math.PI:0;ROOT.add(g);var c=[p[0],p[1],.9,.35];CL.push(c);WDS[s.id]={g:g,c:c,x:p[0],z:p[1]}});
 for(var k in WDS)if(!seen[k]){var w=WDS[k];ROOT.remove(w.g);var i=CL.indexOf(w.c);if(i>=0)CL.splice(i,1);delete WDS[k]}}
function wdNear(){if(!CO||drv>=0||typeof PFL!=="undefined"&&PFL)return false;for(var k in WDS)if(WDR===ROOT&&Math.hypot(WDS[k].x-pl.position.x,WDS[k].z-pl.position.z)<2.6)return true;return false}
var ACXW=actCtx;actCtx=function(){var c=ACXW();if((!c||c.tab||c.look)&&wdNear())return{l:"Clothes",tab:"Wardrobe"};return c};
TABS.Wardrobe=function(){return wearHtml(true)};
document.addEventListener("DOMContentLoaded",function(){var LPW=dealerLots;dealerLots=function(dt){wdTick(dt);return LPW.apply(this,arguments)}});
