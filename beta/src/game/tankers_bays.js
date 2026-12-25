/* Long parking bays (split from tankers.js, loads after it) */
/* ---------- long bays: a rig and its trailer fit nose to tail ---------- */
var BAYN={"-1":2,0:1,1:3,2:4},BAYW=4.4;
function comboLen(f){var M=TRUCKS[f.t].m,s=f.trl||f.tow?trlSpec(f):null;return s?M.L/2-hitchZ(f)+s.L:M.L}
function longRig(f){return haulOnly(f)&&!!TRUCKS[f.t].rig||comboLen(f)>13}
function bayRect(b){var c=Math.abs(Math.cos(b[2]))>.5;return[b[0]-(c?BAYW/2:b[3]/2),b[1]-(c?b[3]/2:BAYW/2),b[0]+(c?BAYW/2:b[3]/2),b[1]+(c?b[3]/2:BAYW/2)]}
function bayHits(r,x0,z0,x1,z1){return x0<r[2]&&x1>r[0]&&z0<r[3]&&z1>r[1]}
function bayPlan(s){var L=s.L,fr=ydCtx(s,1),out=[],C=[],own=((CO.yd||{})[s.id]||[]).map(function(q){return[q[0]-1.7,q[1]-4.7,q[0]+1.7,q[1]+4.7]}),n=BAYN[s.t],a,b,i;
 for(i in CO.yb||{})if(i!==s.id)(CO.yb[i]||[]).forEach(function(q){own.push(bayRect(q))});
 for(a=-28;a<=28;a++)for(b=-28;b<=28;b++)C.push([L.x+a*2.2,L.z+b*2.2]);C.sort(function(p,q){return Math.hypot(p[0]-L.x,p[1]-L.z)-Math.hypot(q[0]-L.x,q[1]-L.z)});
 /* a clear way out at one end */
 function clear(x,z,h){for(var d=2;d<11;d+=3){var px=x+Math.sin(h)*d,pz=z+Math.cos(h)*d;for(var k=0;k<CL.length;k++){var c=CL[k];if(Math.abs(px-c[0])<c[2]+1.5&&Math.abs(pz-c[1])<c[3]+1.5)return false}for(k=0;k<own.length;k++)if(px>own[k][0]-1&&px<own[k][2]+1&&pz>own[k][1]-1&&pz<own[k][3]+1)return false}return true}
 [33,28,23,18].forEach(function(len){for(var i=0;i<C.length&&out.length<n;i++)for(var o=0;o<2&&out.length<n;o++){var x=C[i][0],z=C[i][1],h=o?Math.PI/2:0,q=[x,z,h,len],r=bayRect(q),bad=false,k;
   for(k=0;k<own.length&&!bad;k++)bad=bayHits(own[k],r[0]-.2,r[1]-.2,r[2]+.2,r[3]+.2);if(bad)continue;
   for(k=0;k<7&&!bad;k++){var d=(k/6-.5)*(len-4);bad=!fr(x+Math.sin(h)*d,z+Math.cos(h)*d,o?2:BAYW/2,o?BAYW/2:2)}if(bad)continue;
   var e=len/2;if(!clear(x+Math.sin(h)*e,z+Math.cos(h)*e,h)){h+=Math.PI;if(!clear(x+Math.sin(h)*e,z+Math.cos(h)*e,h))continue}
   q=[Math.round(x*10)/10,Math.round(z*10)/10,Math.round(h*1000)/1000,len];out.push(q);own.push(bayRect(q))}});return out}
function baySave(id,a){if(!CO||!Array.isArray(a)||a.length>8)return;CO.yb=CO.yb||{};if(!CO.yb[id]){CO.yb[id]=a;save()}}MP_FNS.push("baySave");
function bays(s){CO.yb=CO.yb||{};var b=CO.yb[s.id];if(b)return b;if(!(CO.yd||{})[s.id])return [];b=bayPlan(s);if(ydGuest())window.baySave(s.id,b);else CO.yb[s.id]=b;return b}
function bayFree(q,skip){var r=bayRect(q);return !CO.fleet.some(function(f,i){if(i===skip||f.on!=null)return false;var s=Math.sin(f.h||0),c=Math.cos(f.h||0),M=TRUCKS[f.t].m,n=comboLen(f);for(var d=M.L/2;d>=M.L/2-n;d-=2)if(bayHits(r,f.x+s*d-.6,f.z+c*d-.6,f.x+s*d+.6,f.z+c*d+.6))return true;return false})}
var YDPB=ydPark;ydPark=function(i,x,z,only){var f=CO.fleet[i];if(!f||!longRig(f))return YDPB(i,x,z,only);var n=comboLen(f),S=ownShops().filter(function(s){return !only||s.id===only}).sort(function(a,b){return Math.hypot(a.L.x-x,a.L.z-z)-Math.hypot(b.L.x-x,b.L.z-z)}),best=null;
 S.forEach(function(s){if(best&&best.fit)return;if(!s.found)ydOpen(s.L.x,s.L.z,s.id,i);var B=(CO.yb||{})[s.id]||(!s.found?bays(s):[]);B.forEach(function(q){if(best&&best.fit||!bayFree(q,i))return;var fit=q[3]>=n;if(!best||fit)best={q:q,s:s,fit:fit}})});
 if(!best)return YDPB(i,x,z,only);var q=best.q,o=q[3]/2-TRUCKS[f.t].m.L/2-.6;f.h=q[2];f.x=q[0]+Math.sin(q[2])*o;f.z=q[1]+Math.cos(q[2])*o;var g=FL[i];if(g){g.axl=null;g.position.set(f.x,gYat(f.x,f.z),f.z);g.rotation.y=f.h}return best.s};
var YDDB=ydDraw;ydDraw=function(s,Y){var G=YDDB(s,Y),B=new Batch(),f=s.found,YL=0xf2b21a;bays(s).forEach(function(q){var c=Math.abs(Math.cos(q[2]))>.5,y=(f?gH(q[0],q[1]):0),w=c?BAYW:q[3],d=c?q[3]:BAYW,sx=Math.sin(q[2]),sz=Math.cos(q[2]),e=q[3]/2;
  B.add(w,.05,d,0x5c5e61,q[0],y+(f?.1:.085),q[1]);[-1,1].forEach(function(k){B.add(c?.14:q[3]-.6,.05,c?q[3]-.6:.14,YL,q[0]+(c?k*(BAYW/2-.08):0),y+(f?.115:.1),q[1]+(c?0:k*(BAYW/2-.08)))});
  B.add(c?BAYW-.3:.14,.05,c?.14:BAYW-.3,YL,q[0]-sx*(e-.3),y+(f?.115:.1),q[1]-sz*(e-.3));for(var k=-1;k<=1;k+=2)B.add(c?.25:1.6,.05,c?1.6:.25,YL,q[0]+sx*(e-2.2)+(c?k*.42:0),y+(f?.115:.1),q[1]+sz*(e-2.2)+(c?0:k*.42));
  /* a small sign at the back corner */var bx=q[0]-sx*(e+.35)+(c?BAYW/2:0),bz=q[1]-sz*(e+.35)+(c?0:BAYW/2);B.add(.09,1.7,.09,0x777777,bx,y+.85,bz);B.add(c?.95:.07,.55,c?.07:.95,YL,bx,y+1.75,bz);B.add(c?.7:.09,.1,c?.09:.7,0x222222,bx,y+1.8,bz)});B.mesh(G);return G};
document.addEventListener("DOMContentLoaded",function(){var LPT=dealerLots;dealerLots=function(dt){tnkTick(dt);return LPT.apply(this,arguments)}});

