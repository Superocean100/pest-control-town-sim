/* Stocked shelves: every Supply Store shows the real products on its shelves, in aisle order, as small 3D containers in
   each product's own colour, whether you can buy them yet or not. Only for show: placed when you come near, one shared
   mesh, and not part of world building. */
var SHG=null,SHGD=null,SHM={},SHR=null,SHT=0;
/* only: [[product,x,y,z,facing],...] builds just those containers (the pickup tables) */
/* plain: without the printed labels, caps and handles, for when you're further away */
function shGeo(only,plain){if(!only&&(plain?SHG:SHGD))return plain?SHG:SHGD;var P=[],N=[],C=[],TURN=null;
 var F=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]];
 function box(w,h,d,c,x,y,z,tp){var r=(c>>16&255)/255,g=(c>>8&255)/255,b=(c&255)/255,t=tp||1;
  F.forEach(function(n){if(n[1]<0)return;var u=n[0]?[0,0,1]:[1,0,0],v=n[1]?[0,0,1]:[0,1,0];
   var q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(a){var X=n[0]+u[0]*a[0]+v[0]*a[1],Y=n[1]+u[1]*a[0]+v[1]*a[1],Z=n[2]+u[2]*a[0]+v[2]*a[1],k=Y>0?t:1;return[x+X*w/2*k,y+Y*h/2,z+Z*d/2*k]});
   var flip=(n[0]*1+n[1]*1-n[2]*1)>0,ix=flip?[0,2,1,0,3,2]:[0,1,2,0,2,3];
   ix.forEach(function(i){if(TURN){P.push(TURN[0]+q[i][2],q[i][1],TURN[1]-q[i][0]);N.push(n[2],n[1],-n[0])}else{P.push(q[i][0],q[i][1],q[i][2]);N.push(n[0],n[1],n[2])}C.push(r,g,b)})})}
 function mix(c,f){var a=[c>>16&255,c>>8&255,c&255].map(function(v){return Math.max(0,Math.min(255,Math.round(f>0?v+(255-v)*f:v*(1+f))))});return a[0]<<16|a[1]<<8|a[2]}
 var W=0xf4f4f0,K=0x2a2a2e,S=0xc8ccd2;
 /* one container standing at x,y with its front on z (dir: which way it faces) */
 function item(k,x,y,z,s){var p=PRs[k],c=p.c||0x888888,D=mix(c,-.35);function b(w,h,d,col,dx,dy,dz,t){box(w,h,d,col,x+dx*s,y+dy,z+dz*s,t)}
  switch(picKind(p)){
   case "jug":b(.2,.27,.15,W,0,.135,0);b(.08,.06,.08,c,-.04,.3,0);b(.1,.04,.04,W,.05,.31,0);b(.17,.14,.01,c,0,.13,.08);break;
   case "bigjug":b(.3,.36,.24,W,0,.18,0);b(.09,.06,.09,c,-.07,.39,0);b(.25,.17,.01,c,0,.17,.125);break;
   case "trigger":b(.13,.24,.1,W,0,.12,0,.7);b(.07,.05,.06,c,0,.27,0);b(.05,.04,.14,D,0,.31,.04);b(.11,.12,.01,c,0,.11,.055);break;
   case "bag":b(.32,.42,.13,c,0,.21,0,.88);b(.22,.17,.01,W,0,.2,.066);b(.28,.03,.03,D,0,.42,0);break;
   case "saltbag":b(.34,.42,.15,0xe9eef4,0,.21,0,.88);b(.25,.16,.01,c,0,.2,.076);break;
   case "syringe":for(var i=-1;i<2;i++){b(.05,.24,.05,W,i*.08,.12,0);b(.055,.08,.055,c,i*.08,.1,0);b(.02,.06,.02,K,i*.08,.27,0)}break;
   case "can":case "jetcan":case "foamcan":b(.11,.27,.11,c,0,.135,0);b(.115,.1,.115,W,0,.13,0);b(.07,.05,.07,K,0,.295,0);b(.03,.02,.07,p.n==="Rasp Freeze"?0xe83a2a:K,0,.31,.05);break;
   case "station":b(.3,.14,.2,D,0,.07,0);b(.24,.03,.16,c,0,.155,0);b(.06,.06,.01,K,-.07,.06,.105);break;
   case "duster":b(.16,.17,.12,D,0,.085,0);b(.05,.14,.05,K,0,.24,0);b(.12,.08,.01,W,0,.08,.065);break;
   case "snap":b(.2,.03,.3,0xc79b5c,0,.03,0);b(.2,.03,.3,0xc79b5c,0,.075,0);b(.2,.03,.3,0xc79b5c,0,.12,0);b(.14,.02,.05,S,0,.145,0);b(.05,.02,.04,c,0,.145,.08);break;
   case "cage":b(.36,.02,.2,S,0,.01,0);b(.36,.02,.2,S,0,.23,0);for(var j=0;j<7;j++){b(.015,.22,.015,S,-.17+j*.057,.12,.09);b(.015,.22,.015,S,-.17+j*.057,.12,-.09)}break;
   case "spikes":b(.34,.04,.1,D,0,.02,0);for(var m=0;m<6;m++)b(.015,.17,.015,S,-.14+m*.056,.12,0);break;
   case "stakes":for(var q=0;q<4;q++)b(.045,.26,.045,q&1?c:D,-.12+q*.08,.13,0,1.2);break;
   case "roll":b(.17,.34,.17,c,0,.17,0);b(.08,.02,.08,D,0,.35,0);break;
   case "canister":case "tube":b(.12,.34,.12,c,0,.17,0);b(.125,.1,.125,W,0,.17,0);b(.08,.05,.08,K,0,.365,0);break;
   case "backpack":b(.28,.36,.18,c,0,.18,0);b(.16,.05,.1,K,0,.385,0);b(.15,.12,.01,W,0,.18,.095);break;
   case "steamer":b(.32,.24,.2,0xe4e4e8,0,.12,0);b(.24,.07,.01,c,0,.13,.105);b(.04,.14,.04,K,.1,.3,0);break;
   case "scissor":b(.05,.34,.05,0x7c7c80,-.04,.17,0);b(.05,.34,.05,0x5c5c60,.04,.17,0);b(.18,.05,.08,c,0,.1,0);break;
   default:b(.28,.22,.17,c,0,.11,0);b(.2,.11,.01,W,0,.11,.09);b(.12,.03,.012,D,0,.11,.091)}
  if(!plain)itemDetail(picKind(p),c).forEach(function(r){b.apply(null,r)})}
 function done(){var G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(P,3));G.setAttribute("normal",new T.Float32BufferAttribute(N,3));G.setAttribute("color",new T.Float32BufferAttribute(C,3));return G}
 if(only){only.forEach(function(q){item(q[0],q[1],q[2],q[3],q[4])});return done()}
 var AK=Object.keys(AISLES),L=PK.slice().sort(function(a,b){return AK.indexOf(PRs[a].ais)-AK.indexOf(PRs[b].ais)||PRs[a].lvl-PRs[b].lvl}),n=0;
 var face=[];PROP.supply.bx.forEach(function(B){if(B[3]<2)return;if(B[2]<B[4]){/* a shelf along a side wall faces the middle of the store */if(B[0]<0)face.push([[0,0,B[4],B[3],B[2]],1,[B[0],B[1]]]);return}face.push([B,1]);if(B[1]>-4)face.push([B,-1])});
 var step=.44,pf=function(q){return Math.floor((q[0][2]-.2)/step)},slots=face.reduce(function(m,q){return m+4*pf(q)},0);
 face.forEach(function(q){TURN=q[2]||null;var B=q[0],s=q[1],per=pf(q),zf=B[1]+s*B[4]/2;
  for(var r=0;r<4;r++){var y=.35+r*.5;box(B[2],.04,.4,0x9aa0a8,B[0],y-.02,zf+s*.2);box(B[2],.07,.02,0xf2e9a0,B[0],y-.045,zf+s*.41);
   for(var i=0;i<per;i++){var k=L[Math.floor(n++*L.length/slots)];item(k,B[0]+s*((i+.5)*step-per*step/2),y,zf+s*.22,s);box(.1,.045,.01,W,B[0]+s*((i+.5)*step-per*step/2),y-.045,zf+s*.425)}}});
 TURN=null;/* a stack of bags by the counter */
 var bg=L.filter(function(k){return /bag/.test(picKind(PRs[k]))});for(var a=0;a<9;a++){var kc=PRs[bg[a*3%bg.length]].c||0x888888;box(.62,.16,.4,kc,3+(a%3)*.68,.28+Math.floor(a/3)*.17,5.9);box(.3,.01,.2,W,3+(a%3)*.68,.365+Math.floor(a/3)*.17,5.9)}
 return plain?SHG=done():SHGD=done()}
function shTick(dt){SHT-=dt;if(SHT>0)return;SHT=.5;if(!CO||!SUPLS.length)return;if(SHR!==ROOT){SHR=ROOT;SHM={}}var seen={};
 SUPLS.forEach(function(L){if(L.prop!=="supply"&&L.prop!==undefined)return;if(Math.max(Math.abs(L.x-pl.position.x),Math.abs(L.z-pl.position.z))>45)return;var id=L.x+","+L.z;seen[id]=1;var nr=Math.hypot(L.x-pl.position.x,L.z-pl.position.z)<13&&OPT.gq!=="low";if(SHM[id]){if(SHM[id].nr!==nr){SHM[id].nr=nr;SHM[id].geometry=shGeo(0,!nr)}return}
  var far=Math.max(Math.abs(L.x),Math.abs(L.z))>TH;if(far){var C=CHK[Math.floor(L.x/CS)+","+Math.floor(L.z/CS)];if(!C||!C.g){delete seen[id];return}}
  var m=new T.Mesh(shGeo(0,!nr),BMAT);m.nr=nr;m.position.set(L.x,far?gH(L.x,L.z):0,L.z);m.rotation.y=L.f>0?0:Math.PI;m.matrixAutoUpdate=true;ROOT.add(m);SHM[id]=m});
 for(var k in SHM)if(!seen[k]){ROOT.remove(SHM[k]);delete SHM[k]}}
document.addEventListener("DOMContentLoaded",function(){var LPS=dealerLots;dealerLots=function(dt){shTick(dt);return LPS.apply(this,arguments)}});
