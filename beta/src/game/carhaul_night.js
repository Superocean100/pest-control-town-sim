/* Overnight and the tow service (split from carhaul.js, loads after it) */
/* ---------- overnight ---------- */
function nightTrucks(){var out=[],tk=CO.staff.length;CO.fleet.forEach(function(f,i){if(shipping(f)&&f.sd<=CO.day){setOff(i);ydPark(i,HQ.x,HQ.z);out.push("🚚 "+TRUCKS[f.t].n+" arrived at your shop")}
  else if(f.left&&f.on==null&&i!==drv&&!(MP.on&&peerDriving(i))&&!f.prob&&tk>0){if(atOwn(f.x,f.z)){delete f.left;return}tk--;delete f.left;ydPark(i,HQ.x,HQ.z);out.push("🔑 A tech brought your "+TRUCKS[f.t].n+" home")}});return out}
(function(){var ed=endDay;endDay=function(){var r=ed.apply(this,arguments);if(!coopGuest()&&CO){var o=[];try{o=nightTrucks()}catch(e){logEv("night trucks "+e.message)}if(o.length){o.forEach(function(q){toast(q)});save()}}return r}})();
var ENCH=ensure;ensure=function(s){var r=ENCH.apply(this,arguments);if(s&&s.fleet){var U={};s.fleet.forEach(function(f){if(f.uid)U[f.uid]=f});s.fleet.forEach(function(f){if(f.trl&&TRAILERS[f.trl.t]&&TRAILERS[f.trl.t].cars)f.trl.cars=(f.trl.cars||[]).filter(function(u){return U[u]&&U[u].on===f.uid});if(f.tow&&!(U[f.tow]&&U[f.tow].on===f.uid))f.tow=null});
  s.fleet.forEach(function(f){if(f.on!=null&&f.on!=="ship"&&f.on!=="hand"){var h=U[f.on];if(!h||!(h.tow===f.uid||h.trl&&(h.trl.cars||[]).indexOf(f.uid)>=0))delete f.on}})}return r};
MP_FNS.push("carLoad","carUnload","towHook","towDrop","towService");CPQ.buyTruck=function(k,how){var t=TRUCKS[k];return !t||!!how||bigBuy(t.price,"the "+t.n)};
/* Fleet page: a tow service for trucks stuck far from home */
var FLTCH=TABS.Fleet;TABS.Fleet=function(){var h=FLTCH.apply(this,arguments),far=CO.fleet.map(function(f,i){if(shipping(f))return `<div class="row"><span>🚚 <b>${TRUCKS[f.t].n} #${i+1}</b><br><span class="m">${f.on==="hand"?"Out with a shop hand":"On its way: at your shop tomorrow morning"}</span></span></div>`;if(f.on!=null){var o=byUid(f.on);return `<div class="row"><span>🛻 <b>${TRUCKS[f.t].n} #${i+1}</b><br><span class="m">${o>=0?"On the "+TRUCKS[CO.fleet[o].t].n+" #"+(o+1):""}. Unload it at your shop.</span></span></div>`}
  if(i===drv||ownDist(f.x,f.z)<120)return "";var c=towFee(f);return `<div class="row"><span>${f.prob?"🔧":"📍"} <b>${TRUCKS[f.t].n} #${i+1}</b>${f.prob?" · broken down":""}<br><span class="m">${(ownDist(f.x,f.z)/1609).toFixed(1)} miles from your nearest shop. Tow it with your own wrecker, or have it brought home by tomorrow.</span></span>${hndTowBtn(i)}${btn("🪝 Tow service · "+money(c),CO.money>=c,`towService(${i})`,1)}</div>`}).join("");
 return far?h+`<div class="box"><h3>📍 Trucks away from the shop</h3>${far}</div>`:h};

/* rigs and wreckers don't take plows */
var PLFH=plowFits;plowFits=function(f,k){return haulOnly(f)?false:PLFH(f,k)};
/* boxed in at a crowded shop? The truck is brought round to an open spot when you get in */
function wayOut(x,z,h,L,skip){var s=Math.sin(h),c=Math.cos(h),d,i;for(d=L/2+1;d<L/2+11;d+=1.5){var px=x+s*d,pz=z+c*d;for(i=0;i<CL.length;i++){var q=CL[i];if(Math.abs(px-q[0])<q[2]+1.2&&Math.abs(pz-q[1])<q[3]+1.2)return false}
  for(i=0;i<CO.fleet.length;i++){var f=CO.fleet[i];if(i===skip||f.on!=null)continue;var a=f.h||0,dx=px-f.x,dz=pz-f.z,M=TRUCKS[f.t].m;if(Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<M.L/2+1&&Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<M.W/2+1.1)return false}}return true}
function pullOut(i){var f=CO.fleet[i],s=f&&atOwn(f.x,f.z,75);if(!s||f.trl||f.tow||f.prob)return false;var M=TRUCKS[f.t].m;if(wayOut(f.x,f.z,f.h||0,M.L,i)||wayOut(f.x,f.z,(f.h||0)+Math.PI,M.L,i))return false;
 var fr=ydCtx(s,1),L=s.L,hd=s.fl[1]/2,C=[],a,b;for(a=-12;a<=12;a++)for(b=-3;b<=7;b++){var w=lw(L,a*3,hd+4+b*3);C.push([w[0],w[1],Math.hypot(w[0]-f.x,w[1]-f.z)])}C.sort(function(p,q){return p[2]-q[2]});
 for(a=0;a<C.length;a++)for(b=0;b<2;b++){var q=C[a],h=(L.f>0?0:Math.PI)+(b?Math.PI:0);if(fr(q[0],q[1],M.W/2+.3,M.L/2+.3)&&ydEmpty(q,i)&&wayOut(q[0],q[1],h,M.L,i)){f.x=q[0];f.z=q[1];f.h=h;var g=FL[i];if(g){g.position.set(f.x,gYat(f.x,f.z),f.z);g.rotation.y=h}pl.position.x=f.x;pl.position.z=f.z;toast("🔑 It was boxed in, so it's been pulled out front for you");return true}}return false}
var ACTPO=act;act=function(){var d=drv,r=ACTPO.apply(this,arguments);if(d<0&&drv>=0)try{pullOut(drv)}catch(e){logEv("pull out "+e.message)}return r};
