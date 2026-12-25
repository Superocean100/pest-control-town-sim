/* Regional airports (split from gen9.js, loads after it) */
/* ---------- regional airports ---------- */
var APS=2304;
function apCell(gx,gz){var key=gx+","+gz;if(key in APC)return APC[key];APC[key]=null;var s=wsd(),A=null;
 if(G9ON&&h2(gx,gz,s+71)<.33){var x0=gx*APS+64*(2+Math.floor(h2(gx,gz,s+72)*(APS/64-11))),z0=gz*APS+64*(2+Math.floor(h2(gx,gz,s+73)*(APS/64-7))),x1=x0+448,z1=z0+192,ok=Math.min(Math.abs(x0),Math.abs(x1),Math.abs(z0),Math.abs(z1))>TH+500||Math.max(Math.abs(x0+224),Math.abs(z0+96))>TH+700;
  for(var i=0;i<=8&&ok;i++)for(var j=0;j<=4&&ok;j++){var x=x0+i*56,z=z0+j*48,b=BIO8(x,z);if(b.m>0||b.l>0||b.t==="mtn"||b.t==="lake"||!FA8(x,z)||townAt(x,z)||rvE(x,z)<30||rowD(x,z)<40)ok=false}
  if(ok)A={gx:gx,gz:gz,x0:x0,z0:z0,x1:x1,z1:z1,tx:x0+224,tz:z1-36,hx:x0+120,hz:z1-40,name:DN1[Math.floor(h2(gx,gz,s+74)*DN1.length)]+" Regional Airport"}}
 APC[key]=A;return A}
function apAt(x,z,m){if(!G9ON)return null;m=m||0;var A=apCell(Math.floor(x/APS),Math.floor(z/APS));return A&&x>=A.x0-m&&x<A.x1+m&&z>=A.z0-m&&z<A.z1+m?A:null}
/* roads stop at the airport fence; racetracks stay out of airports and towns */
var TC8=trackCut;trackCut=function(x,z){return TC8(x,z)||!!apAt(x,z,2)};
var THT8=trackHit;trackHit=function(a,b,c,d){if(THT8(a,b,c,d))return true;if(!G9ON)return false;var pts=[[a,b],[c,d],[a,d],[c,b],[(a+c)/2,(b+d)/2]];for(var i=0;i<5;i++)if(apAt(pts[i][0],pts[i][1]))return true;return false};
var TK8=trkCell;trkCell=function(gx,gz){var r=TK8(gx,gz);if(!r||!G9ON)return r;var bad=townAt(r.X,r.Z)&&TWd<1.15;
 for(var i=0;i<=2&&!bad;i++)for(var j=0;j<=2&&!bad;j++)if(apAt(r.x0+i*r.x1/2-i*r.x0/2,r.z0+j*(r.z1-r.z0)/2,8))bad=true;if(bad){TRKC[r.key]=null;return null}return r};

/* the chunk plan: airport buildings and substations become client properties */
var PC8=planChunk;planChunk=function(cx,cz,C,place){var R=PC8(cx,cz,C,place);if(!G9ON)return R;var x0=cx*CS,z0=cz*CS,x1=x0+CS,z1=z0+CS,blk={name:regionName(cx,cz),t:"rural"};
 function inC(x,z){return x>=x0&&x<x1&&z>=z0&&z<z1}
 var A=apCell(Math.floor(x0/APS),Math.floor(z0/APS));
 if(A&&A.x0<x1&&A.x1>x0&&A.z0<z1&&A.z1>z0){R.push([A.x0,A.z0,A.x1,A.z1]);if(inC(A.tx,A.tz))place("airport",A.tx,A.tz,1,null,{name:A.name,t:"rural"});if(inC(A.hx,A.hz))place("hangar",A.hx,A.hz,1,null,{name:A.name,t:"rural"})}
 subSpots(x0+CS/2,z0+CS/2).forEach(function(S){if(!inC(S[0],S[1])||R.length>=22)return;var r=[S[0]-12,S[1]-6,S[0]+12,S[1]+24];
  if(R.some(function(q){return r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]}))return;if(rvE(S[0],S[1])<10||apAt(S[0],S[1],20)||trackHit(r[0],r[1],r[2],r[3])||!FA8(S[0],S[1]))return;
  R.push(r);place("substation",S[0],S[1],1,null,blk)});
 return R};

