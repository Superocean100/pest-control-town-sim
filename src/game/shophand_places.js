/* Where they stand and drive (split from shophand.js, loads after it) */
/* ---------- places at the shops ---------- */
var HNDG={},HNDR=null,HNDW=0,HNDV=null;/* HNDG: what stands at each shop, by shop id */
function hndSpotSave(P){if(!P||hRec().p)return;hRec().p=P;save()}
function hndSpots(){var p0=CO.hnds&&CO.hnds[HS]&&CO.hnds[HS].p;if(p0||!HQ)return p0||null;var s=hShop();if(!s||!(CO.yd||{})[s.id]||!ydReady(s))return null;var hx=s.L.x,hz=s.L.z;if(typeof bays==="function")bays(s);var fr=ydPlan(s,1),P={},C=[],a,b;for(a=-18;a<=18;a++)for(b=-18;b<=18;b++)C.push([hx+a*2,hz+b*2]);C.sort(function(p,q){return hndDist(p,hndHome())-hndDist(q,hndHome())});
 function road(x,z){return !s.found&&(ROADX.some(function(r){return Math.abs(r-x)<9})||ROADZ.some(function(r){return Math.abs(r-z)<9}))}
 /* not on the office itself or its front walk */var fw=s.fl[0]/2,fd=s.fl[1]/2;function off(p,w,d){var dz=(p[1]-hz)*(s.L.f||1);if(((CO.yd||{})[s.id]||[]).some(function(q){return Math.abs(q[0]-p[0])<w+1.8&&Math.abs(q[1]-p[1])<d+4.7}))return true;return Math.abs(p[0]-hx)<fw+w+.6&&dz>-fd-d-.6&&dz<fd+d+.6||Math.abs(p[0]-hx)<2.5+w&&dz>0&&dz<fd+d+14}
 /* crowded lots get a smaller workshop, found on a finer grid */var m=null,sc0=1,F2=null;function spot(A,w,d){for(var i=0;i<A.length;i++){var p=A[i];if(!road(p[0],p[1])&&!off(p,w,d)&&fr(p[0],p[1],w,d))return p}return null}
 [[1,0],[.74,0],[.74,1],[.6,1]].some(function(q){if(q[1]&&!F2){F2=[];for(a=-42;a<=42;a++)for(b=-42;b<=42;b++)F2.push([hx+a,hz+b]);F2.sort(function(p,q){return hndDist(p,[hx,hz])-hndDist(q,[hx,hz])})}m=spot(q[1]?F2:C,4.45*q[0],4.65*q[0]);sc0=q[0];return m});if(m)P.m=[m[0],m[1],m[1]>hz?3.142:0,sc0];
 var v=C.filter(function(p){return fr(p[0],p[1],1.5,2.9)&&!road(p[0],p[1])&&!off(p,1.5,2.9)&&!(m&&Math.abs(p[0]-m[0])<6.2&&Math.abs(p[1]-m[1])<8.6)})[0];if(v)P.v=[v[0],v[1],0];if(coopGuest())hndAt(HS,"hndSpotSave",P);else hndSpotSave(P);return P}
function hndGone(){var G=HNDG[HS];if(!G)return;if(G.parent)G.parent.remove(G);G.cl.forEach(function(c){var i=CL.indexOf(c);if(i>=0)CL.splice(i,1)});delete HNDG[HS]}
function hndSet(s,key){var P=hndSpots(),H=hH(),U=hUp(),out=H&&H.q[0]&&H.q[0].legs&&H.q[0].i>=0;if(!P)return;var G=new T.Group();G.key=key;G.cl=[];function solid(x,z,w,d){var c=[x,z,w,d];CL.push(c);G.cl.push(c)}function put(o,x,y,z){o.position.set(x,gYat(x,z)+y,z);G.add(o)}
 if(U.ms&&P.m){var bay=hndBay(),q=Math.cos(P.m[2])<0?-1:1,k=P.m[3]||1,so=function(x,z,w,d){solid(P.m[0]+q*x*k,P.m[1]+q*z*k,w*k,d*k)};put(bay,P.m[0],s.found?.08:0,P.m[1]);bay.rotation.y=P.m[2];bay.scale.setScalar(k);so(0,-3.58,3.8,.2);[-1,1].forEach(function(t){so(t*3.68,0,.14,3.6);so(t*1.75,.2,.2,.25)});so(-2.7,-2.9,.6,.35);so(.6,-2.95,1.35,.4);so(2.95,-2.5,.5,.7)}
 if(H&&!out){if(P.v){var v=hndVan(false);put(v,P.v[0],0,P.v[1]);solid(P.v[0],P.v[1]-.2,1.05,2.4)}var mn=hndMan(H.px),ms=U.ms&&P.m;mn.bx.visible=false;G.man=mn;if(ms)put(mn,P.m[0]+Math.cos(P.m[2])*.6,s.found?.23:.15,P.m[1]-Math.cos(P.m[2])*2.1);else if(P.v)put(mn,P.v[0]+1.75,0,P.v[1]+.9);else{G.add(mn);mn.visible=false}mn.rotation.y=ms?P.m[2]+Math.PI:1.57}
 ROOT.add(G);HNDG[HS]=G}
function hndWorld(dt){HNDW-=dt;if(HNDW<=0){HNDW=.5;if(!CO||!HQ)return;if(HNDR!==ROOT){HNDR=ROOT;HNDG={};HNDV=null}var seen={};
  ownShops().forEach(function(s){hndIn(s.id,function(){var H=hH(),U=hUp(),j=H&&H.q[0]&&H.q[0].legs&&H.q[0].i>=0?H.q[0]:null;seen[s.id]=1;
   var want=(H||U.ms||U.tr)&&Math.hypot(pl.position.x-s.L.x,pl.position.z-s.L.z)<130&&ydReady(s),key=[!!H,!!j,!!U.ms,H&&H.px].join(),G=HNDG[HS];
   if(G&&(!want||G.key!==key)){hndGone();G=null}if(want&&!G)hndSet(s,key);
   /* close to arriving somewhere near you: the van drives in */
   if(j&&!HNDV&&(drv<0||j.to!=="me")){var l=j.legs[j.i];if(l&&l.at&&(l.m-(CO.t-j.t0))/1.2<5.5){var d=hndDest(j.to);if(d&&hndDist(d,hndMe())<95&&(!PFL||j.to!=="me"))hndVisit(d,j)}}})});
  Object.keys(HNDG).forEach(function(k){if(!seen[k])hndIn(k,hndGone)})}
 var t=performance.now()/1000;for(var k in HNDG){var m=HNDG[k].man;if(m&&m.visible)m.scale.y=1+Math.sin(t*2)*.008}
 if(HNDV)hndVanTick(dt)}
[[HNDLV,"Shop hands","🧰"],[HNDU.tr.lvl,HNDU.tr.n,HNDU.tr.e],[HNDU.ms.lvl,HNDU.ms.n,HNDU.ms.e]].forEach(function(q){(UNLK[q[0]]=UNLK[q[0]]||[]).push({n:q[1],e:q[2],t:"Crew",x:0})});
/* the road closest to a point, and which way it runs */
function hndRoad(x,z){var b=null,bd=1e9;function t(px,pz,ax,at){var d=Math.hypot(px-x,pz-z);if(d<bd){bd=d;b={x:px,z:pz,ax:ax,at:at}}}
 if(Math.abs(x)<TH&&Math.abs(z)<TH){ROADX.forEach(function(r){t(r-2.4,z,"z",function(q){return[r-2.4,z+q]})});ROADZ.forEach(function(r){t(x,r+2.4,"x",function(q){return[x+q,r+2.4]})})}
 else{kNear(x).forEach(function(k){if(xLineOn(k,z))t(roadXk(k,z)-1.8,z,"z",function(q){return[roadXk(k,z+q)-1.8,z+q]})});kNear(z).forEach(function(k){if(zLineOn(k,x))t(x,roadZk(k,x)+1.8,"x",function(q){return[x+q,roadZk(k,x+q)+1.8]})})}if(b)b.d=bd;return b}
function hndVisit(d,j){var r=hndRoad(d[0],d[1]);if(!r||r.d>70)return;var wk=j.t==="tow"&&CO.fleet[byUid(j.w)],g=wk?new T.Group():hndVan(j.t==="fill"||j.t==="care"?1:j.t==="haul"?2:0),m=hndMan(hH().px);if(wk){g.add(truckModel(wk.t,PAINT[wk.paint]));g.wk=wk}m.bx.visible=j.t==="run";m.visible=false;ROOT.add(g);ROOT.add(m);HNDV={g:g,m:m,r:r,to:d,p:-62,ph:0,t:0,j:j.id,root:ROOT};SFX.play("whoosh")}
function hndVanTick(dt){var V=HNDV,a=V.r.at(V.p),b=V.r.at(V.p+1.5);if(V.root!==ROOT){HNDV=null;return}V.t+=dt;var J=hndJobs().filter(function(j){return j.id===V.j})[0];
 if(V.ph===0){V.p+=Math.min(14,Math.max(2.5,-V.p*1.1))*dt;if(V.p>=-.4){V.ph=1;V.t=0;V.m.visible=true;SFX.play("door")}}
 var side=[V.g.position.x+Math.cos(V.g.rotation.y)*-1.6,V.g.position.z+Math.sin(V.g.rotation.y)*1.6],e=V.to,L=hndDist(side,e),stop=Math.max(0,L-(J&&J.to==="me"?1.5:2.8)),T1=Math.min(6,stop/3.4),k;
 function walk(k,back){var f=L?k*stop/L:0,x=side[0]+(e[0]-side[0])*f,z=side[1]+(e[1]-side[1])*f;V.m.position.set(x,gYat(x,z),z);V.m.rotation.y=Math.atan2(e[0]-side[0],e[1]-side[1])+(back?Math.PI:0);var s=k>0&&k<1?Math.sin(performance.now()/95)*.6:0;V.m.legs[0].rotation.x=s;V.m.legs[1].rotation.x=-s}
 if(V.ph===1){k=T1?Math.min(1,V.t/T1):1;walk(k);if(k>=1&&(!J||J.got)&&V.t>T1+1.2){V.ph=2;V.t=0;V.m.bx.visible=false;if(V.g.ld)V.g.ld.visible=true;if(V.g.wk&&J&&J.hk){var cf=CO.fleet[byUid(+J.to)];if(cf){var cm=truckModel(cf.t,PAINT[cf.paint],skidOK(cf.t)?(skidOf(cf)||"none"):undefined),L9=TRUCKS[cf.t].m.L;cm.position.set(0,L9*.062,-TRUCKS[V.g.wk.t].m.L/2-.95-L9/2);cm.rotation.x=-.125;V.g.add(cm)}}}}
 else if(V.ph===2){if(V.t<1.4)return;k=T1?Math.max(0,1-(V.t-1.4)/T1):0;walk(k,1);if(k<=0){V.ph=3;V.t=0;V.m.visible=false;SFX.play("door")}}
 else if(V.ph===3){V.p+=Math.min(14,2+V.t*6)*dt;if(V.p>75){V.root.remove(V.g);V.root.remove(V.m);HNDV=null;return}}
 V.g.position.set(a[0],gYat(a[0],a[1]),a[1]);V.g.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1])}
document.addEventListener("DOMContentLoaded",function(){var L0=dealerLots;dealerLots=function(dt){try{hndTick(dt);hndWorld(dt)}catch(e){if(!hndWorld.er){hndWorld.er=1;logEv("shop hand "+e.message)}}return L0.apply(this,arguments)}});
