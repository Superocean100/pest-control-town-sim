/* Truck and tech slots, and the parking you can see at every shop you own.
   Slots: the office holds 16 trucks and 8 techs; each shop you add brings its own. The two limits are separate.
   Spots: found on open ground around the shop (never on roads, buildings, trees, other lots or water), once, when
   someone first comes near; kept in the save as CO.yd[shop id] = [[x,z,heading],...]. Not part of world building. */
var SLOT_T=[8,12,16],SLOT_C=[4,6,8],OFF_T=16,OFF_C=8,YSL=9.4,YSW=3.3;
BASES.forEach(function(B,i){B.trk=SLOT_T[i];B.tch=SLOT_C[i]});
function shopTrucks(s){return s.t<0?OFF_T:SLOT_T[s.t]}
function shopTechs(s){return s.t<0?OFF_C:SLOT_C[s.t]}
function slotSum(fn,o,q){return ownShops().reduce(function(n,s){return n+fn(s)},0)||(q?OFF_C:OFF_T)}
garageCap=function(){return slotSum(shopTrucks)};
techCap=function(){return slotSum(shopTechs,0,1)};
function slotLine(){return `🚚 Trucks <b>${CO.fleet.length}/${garageCap()}</b> · 👷 Techs <b>${CO.staff.length}/${techCap()}</b>`}
/* ---------- finding the spots ---------- */
function ydLot(L){var P=PROP[L.prop];if(!P)return null;var hw=P.fl[0]/2,hd=P.fl[1]/2,yd=P.yd||0,r=[L.x-hw-2,L.z-hd-(L.f<0?yd+1:2.5),L.x+hw+2,L.z+hd+(L.f>0?yd+1:2.5)];
 function add(q){if(q){r[0]=Math.min(r[0],q.x-q.w/2-.5);r[2]=Math.max(r[2],q.x+q.w/2+.5);r[1]=Math.min(r[1],q.z-q.d/2-.5);r[3]=Math.max(r[3],q.z+q.d/2+.5)}}add(L.lawn);add(L.pave);return r}
function ydCtx(s,fleet){return ydPlan(s,1)}
function ydPlan(s,ctx){var L=s.L,hw=s.fl[0]/2,hd=s.fl[1]/2,P=PROP[L.prop],yd=P?P.yd:7,out=[],own=[],C=[],i,j,r,n=shopTrucks(s),town=!s.found;
 var near=CL.filter(function(c){return Math.abs(c[0]-L.x)<c[2]+75&&Math.abs(c[1]-L.z)<c[3]+75});
 function lots(a){a.forEach(function(q){if(q&&q!==L&&(q.x!==L.x||q.z!==L.z)&&Math.abs(q.x-L.x)<110&&Math.abs(q.z-L.z)<110){var u=ydLot(q);if(u)own.push(u)}})}
 lots(BASEL);lots(SUPLS);lots(STORES.map(function(q){return q.L}));lots(LOTI.map(function(k){return LOTS[k]}));
 if(HQ!==L)lots([HQ]);
 /* the dealers' display trucks keep their ground */
 STORES.forEach(function(q){if(!DLB[q.k])return;var K=q.L,f=K.f;own.push([K.x-10,K.z-(f>0?17:6),K.x+10,K.z+(f>0?6:17)]);if(K.lot)own.push([K.lot[0]-K.lot[2]-3,K.lot[1]-6,K.lot[0]+K.lot[2]+3,K.lot[1]+6])});
 if(!town)for(i=-2;i<=2;i++)for(j=-2;j<=2;j++){var K=CHK[(Math.floor(L.x/CS)+i)+","+(Math.floor(L.z/CS)+j)];if(K&&K.rects)K.rects.forEach(function(q){if(!(L.x>q[0]&&L.x<q[2]&&L.z>q[1]&&L.z<q[3]))own.push(q)})}
 for(var id in CO.yd||{})if(id!==s.id)(CO.yd[id]||[]).forEach(function(q){own.push([q[0]-2,q[1]-4.8,q[0]+2,q[1]+4.8])});
 for(id in CO.yb||{})(CO.yb[id]||[]).forEach(function(q){own.push(bayRect(q))});
 /* the shop hand's van and maintenance shop */for(id in CO.hnds||{}){var hp=CO.hnds[id].p;if(!hp)continue;if(hp.v)own.push([hp.v[0]-1.4,hp.v[1]-2.9,hp.v[0]+1.4,hp.v[1]+2.9]);if(hp.m)own.push([hp.m[0]-4.2,hp.m[1]-5,hp.m[0]+4.2,hp.m[1]+5])}
 function free(x,z,a,b){a=a||YSW/2;b=b||YSL/2;var k;
  for(k=0;k<near.length;k++){var c=near[k],t=c[2]<.6&&c[3]<.6?.7:.1;if(Math.abs(x-c[0])<c[2]+a+t&&Math.abs(z-c[1])<c[3]+b+t)return false}
  for(k=0;k<own.length;k++){var q=own[k];if(x-a<q[2]&&x+a>q[0]&&z-b<q[3]&&z+b>q[1])return false}
  for(k=0;k<out.length;k++)if(Math.abs(out[k][0]-x)<YSW-.05&&Math.abs(out[k][1]-z)<YSL-.05)return false;
  if(town)return BLOCKS.some(function(q){return q.t!=="park"&&x-a>q.x0&&x+a<q.x1&&z-b>q.z0&&z+b<q.z1});
  var h0=gH(x,z);if(h0<-.1)return false;
  for(var u=-1;u<=1;u++)for(var v=-1;v<=1;v++){var px=x+u*a,pz=z+v*b;if(!flatAt(px,pz)||Math.abs(gH(px,pz)-h0)>.45||roadDist(px,pz)<6.2)return false}
  return !(typeof trackHit==="function"&&trackHit(x-a,z-b,x+a,z+b))}
 if(ctx)return free;
 /* the office's front yard first, then rows behind with room to drive between them, then the sides, further out each time */
 if(s.t<0)[-10.5,-3.5,3.5,10.5,-7,7].forEach(function(x){C.push([x,hd+6,1])});
 for(r=0;r<3;r++){for(i=0;i<11;i++){var o=(i+1>>1)*(i&1?1:-1)*3.5;C.push([o,-(hd+2+YSL/2+r*(YSL+6.5)),r&1?1:0])}
  for(j=0;j<3;j++)for(i=0;i<2;i++)C.push([(i?1:-1)*(hw+3+YSW/2+r*3.5+(r>1?6:0)),hd-YSL/2-j*(YSL+.4),1])}
 if(s.t<0)for(i=0;i<9;i++)C.push([(i-4)*3.5,hd+14,1]);
 for(r=0;r<5;r++)for(i=0;i<27;i++)C.push([(i+1>>1)*(i&1?1:-1)*3.5,-(hd+2+YSL/2+r*(YSL+6.5)),r&1?1:0]);
 for(r=0;r<5;r++)for(i=0;i<27;i++)C.push([(i+1>>1)*(i&1?1:-1)*3.5+1.75,-(hd-4+r*8),r&1?1:0]);
 for(i=0;i<C.length&&out.length<n;i++){var w=lw(L,C[i][0],C[i][1]);
  /* the office's three marked spots are always its own */
  if(s.t<0&&i<3?!out.some(function(q){return Math.abs(q[0]-w[0])<2.4&&Math.abs(q[1]-w[1])<6}):free(w[0],w[1]))out.push([Math.round(w[0]*10)/10,Math.round(w[1]*10)/10,(C[i][2]?L.f>0:L.f<0)?0:3.142])}
 return out}
/* ---------- keeping and drawing them ---------- */
function yardSave(id,a){if(!CO||!Array.isArray(a)||a.length>60)return;CO.yd=CO.yd||{};if(!CO.yd[id]){CO.yd[id]=a;save()}}
if(typeof MP_FNS!=="undefined")MP_FNS.push("yardSave");
var ENYD=ensure;ensure=function(s){var r=ENYD.apply(this,arguments);var o=s||r;if(o&&typeof o==="object"&&!o.yd)o.yd={};return r};
function ydGuest(){return typeof coopGuest==="function"&&coopGuest()}
function ydReady(s){return s.found?dlReady(s):true}
/* free spots at one shop (or at all of them), nearest shop to x,z first */
function ydOpen(x,z,only,skip){var S=ownShops().filter(function(s){return !only||s.id===only});if(x!=null)S.sort(function(a,b){return Math.hypot(a.L.x-x,a.L.z-z)-Math.hypot(b.L.x-x,b.L.z-z)});
 for(var i=0;i<S.length;i++){var Y=(CO.yd||{})[S[i].id];if(!Y&&!S[i].found){Y=ydPlan(S[i]);if(!ydGuest()){CO.yd=CO.yd||{};CO.yd[S[i].id]=Y}}if(!Y)continue;
  for(var j=0;j<Y.length;j++)if(ydEmpty(Y[j],skip))return{p:[Y[j][0],Y[j][1]],h:Y[j][2],s:S[i],n:j}}return null}
function ydEmpty(q,skip){return !CO.fleet.some(function(f,i){if(i===skip||f.on!=null)return false;var b=TRUCKS[f.t]?TRUCKS[f.t].m.L/2:3,s=Math.sin(f.h||0),c=Math.cos(f.h||0);for(var k=-1;k<=1;k++)if(Math.abs(f.x+s*k*b*.8-q[0])<2.4&&Math.abs(f.z+c*k*b*.8-q[1])<4.6)return true;return false})}
/* put truck i in a free spot, at the nearest of your shops to x,z (or the shop given) */
function ydPark(i,x,z,only){var f=CO.fleet[i],o=f&&(ydOpen(x,z,only,i)||only&&ydOpen(x,z,null,i));if(!f)return null;if(!o){var s=slot(i);o={p:s,h:slotH(),s:ownShops()[0]}}f.x=o.p[0];f.z=o.p[1];f.h=o.h;if(FL[i]){FL[i].position.set(f.x,gYat(f.x,f.z),f.z);FL[i].rotation.y=f.h}return o.s}
function gYat(x,z){return typeof countryOn==="function"&&countryOn()&&Math.max(Math.abs(x),Math.abs(z))>TH?gH(x,z):0}
parkSpot=function(i){var n=0,S=ownShops(),fb=null;for(var k=0;k<S.length;k++){var Y=(CO.yd||{})[S[k].id];if(!Y&&!S[k].found){Y=ydPlan(S[k]);if(!ydGuest()){CO.yd=CO.yd||{};CO.yd[S[k].id]=Y}}if(!Y)continue;if(i<n+Y.length){var q=Y[i-n];return{p:[q[0],q[1]],h:q[2]}}n+=Y.length}return{p:slot(i%16),h:slotH()}};
var YDS={},YDT=0,YDR=null;
function ydDraw(s,Y){var G=new T.Group(),B=new Batch(),f=s.found;Y.forEach(function(q){var y=(f?gH(q[0],q[1]):0);B.add(YSW,.05,YSL,0x68696b,q[0],y+(f?.1:.085),q[1]);
  [-1,1].forEach(function(d){B.add(.12,.05,YSL-.8,0xf2f2ee,q[0]+d*(YSW/2-.06),y+(f?.115:.1),q[1])});B.add(1.5,.16,.22,0xb8b8b0,q[0],y+.17,q[1]+(q[2]>1?-1:1)*(YSL/2-.45)*-1)});
 B.mesh(G);return G}
function yardTick(dt){YDT-=dt;if(YDT>0)return;YDT=.5;if(!CO||!HQ)return;if(YDR!==ROOT){YDR=ROOT;YDS={}}
 var X=pl.position.x,Z=pl.position.z,seen={};
 ownShops().forEach(function(s){if(Math.max(Math.abs(s.L.x-X),Math.abs(s.L.z-Z))>115||!ydReady(s))return;var Y=(CO.yd||{})[s.id];
  if(!Y){Y=ydPlan(s);if(ydGuest())yardSave(s.id,Y);else{CO.yd=CO.yd||{};CO.yd[s.id]=Y}}
  seen[s.id]=1;if(!YDS[s.id]){var g=ydDraw(s,Y);ROOT.add(g);YDS[s.id]=g}});
 for(var k in YDS)if(!seen[k]){YDS[k].traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose()});ROOT.remove(YDS[k]);delete YDS[k]}}
document.addEventListener("DOMContentLoaded",function(){var LPY=dealerLots;dealerLots=function(dt){yardTick(dt);return LPY.apply(this,arguments)}});
