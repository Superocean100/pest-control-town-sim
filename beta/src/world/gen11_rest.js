/* Rest areas and weigh stations (split from gen11.js, loads after it) */
/* ---------- rest areas and weigh stations (you can service them) ---------- */
NP("restarea",{n:"Highway rest area",e:"🚻",price:300,buy:0,civ:1,fl:[16,9],yd:14,lawn:1,rock:1,svc:["pest","rodent","bird","lawn","rock","outdoor","tree","veg"],
 sites:sites4(16,9,["Restrooms","roach drainfly ant"],["Vending room","roach rodent"],["Picnic shelter","wasp yellowjacket ant"],["Pet area","tick flea fireant"])});
NP("weighstation",{n:"Truck weigh station",e:"⚖️",price:260,buy:0,civ:1,fl:[14,8],yd:12,pave:1,rock:1,svc:["pest","rodent","bird","rock","outdoor","veg"],
 sites:sites4(14,8,["Scale office","roach ant spider"],["Break room","roach rodent"],["Inspection bay","spider cricket wasp"],["Fence line","rodent vines"])});
WALLC.restarea=[0xc8b8a0,0xb8c0a8];WALLC.weighstation=[0xd8d8d0];ROOFC.restarea=ROOFC.weighstation=[0x5a5a62,0x7a4a3a];NAMES.restarea=["Highway rest area"];NAMES.weighstation=["Truck weigh station"];
["restarea","weighstation"].forEach(function(k){if(PROP[k].svc)PROP[k].svc=PROP[k].svc.filter(function(s){return typeof SVC==="undefined"||SVC[s]})});
var RSC={};
function restOf(H){if(H.rest!==undefined)return H.rest;H.rest=null;if(H.L<900)return null;var s=wsd(),hs=h2(H.a.gx*7+H.b.gx,H.a.gz*7+H.b.gz,s+221);if(hs>.6)return null;
 var k=hs<.38?"restarea":"weighstation";for(var t=0;t<4&&!H.rest;t++){var sA=H.L*(.4+.07*t),A=hwAt(H,sA),side=h2(t,hs*1e4|0,s+222)<.5?1:-1,rx=-A.dz*side,rz=A.dx*side,x=A.x+rx*34,z=A.z+rz*34;
  var P=PROP[k],w=P.fl[0]/2+6,d=P.fl[1]/2+P.yd/2+5,ok=[[x-w,z-d],[x+w,z-d],[x-w,z+d],[x+w,z+d],[x,z]].every(function(p){return flatAt(p[0],p[1])&&BIO8(p[0],p[1]).l<.4&&RD11(p[0],p[1])>14&&rvE(p[0],p[1])>10&&!apAt(p[0],p[1],10)&&hwDist(p[0],p[1])>16})&&!townAt(x,z);
  if(ok)H.rest={k:k,x:x,z:z,f:A.z+rz*0>z?1:-1,r:[x-w,z-d,x+w,z+d],hx:A.x+rx*9,hz:A.z+rz*9}}return H.rest}
function restSpots(cx,cz){var key=cx+","+cz;if(RSC[key])return RSC[key];var out=[],seen={};hwSegs(cx,cz).forEach(function(s){var H=s[0];if(seen[H.id])return;seen[H.id]=1;var R=restOf(H);if(R&&Math.floor(R.x/CS)===cx&&Math.floor(R.z/CS)===cz)out.push(R)});return RSC[key]=out}
var PC11=planChunk;planChunk=function(cx,cz,C,place){var Rr=PC11(cx,cz,C,place);if(!G11ON)return Rr;
 restSpots(cx,cz).forEach(function(S){if(Rr.some(function(q){return S.r[0]<q[2]+3&&S.r[2]>q[0]-3&&S.r[1]<q[3]+3&&S.r[3]>q[1]-3}))return;Rr.push(S.r);place(S.k,S.x,S.z,S.f,null,{name:regionName(cx,cz),t:"rural"})});return Rr};
var BT11b=buildTown;buildTown=function(seed,opt){RSC={};return BT11b(seed,opt)};
/* no racetracks across a highway */
var TK11=trkCell;trkCell=function(gx,gz){var key=gx+","+gz,had=key in TRKC,r=TK11(gx,gz);if(!r||had||!G11ON)return r;
 for(var i=0;i<=6;i++)for(var j=0;j<=6;j++)if(hwDist(r.x0+i*TRS/6,r.z0+j*TRS/6)<30){TRKC[key]=null;return null}return r};

