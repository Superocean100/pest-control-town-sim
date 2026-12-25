/* Shops and recreation areas (split from gen10.js, loads after it) */
/* ---------- shops, branch offices and recreation in each chunk ---------- */
function ensureBranch(t){var k="branch"+t;if(!PROP[k]&&PROP["base"+t]){var Q={};for(var q in PROP["base"+t])Q[q]=PROP["base"+t][q];Q.n="Branch office";Q.e="🏢";Q.svc=[];Q.sites=[];Q.buy=0;PROP[k]=Q;WALLC[k]=[Q.wc];ROOFC[k]=[Q.rc];NAMES[k]=["Branch office"]}return PROP[k]?k:null}
function townCore(tw){var ccx=Math.floor(tw.X/CS),ccz=Math.floor(tw.Z/CS),near=[];for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)if(hasEW(ccx+i,ccz+j))near.push([ccx+i,ccz+j]);return near}
var CSH9=chunkShop;chunkShop=function(cx,cz){var r=CSH9(cx,cz);if(!G10ON)return r;var x=cx*CS+CS/2,z=cz*CS+CS/2,s=wsd(),tw=townAt(x,z),td=TWd;
 if(tw&&td<1){var k=tw.kind;
  if(r==="citypark"&&(k==="stop"||k==="hamlet"))return k==="stop"?"gasstation":"church";
  if((k==="town"||k==="city")&&r!=="citypark"&&r!=="supply"){var n=townCore(tw),bq=n[2];if(!bq){var ccx=Math.floor(tw.X/CS),ccz=Math.floor(tw.Z/CS);for(var i=-2;i<=2&&!bq;i++)for(var j=-2;j<=2&&!bq;j++)if((Math.abs(i)===2||Math.abs(j)===2)&&hasEW(ccx+i,ccz+j))bq=[ccx+i,ccz+j]}
   if(bq&&bq[0]===cx&&bq[1]===cz)return ensureBranch(k==="city"?2:1)}
  if(r)return r;
  if(td<.8&&h2(cx,cz,s+147)<({city:.3,town:.32,village:.3,hamlet:.35,stop:.4})[k]){var L=k==="stop"||k==="hamlet"?["supply","feedstore","equip","dealer","dealer4"]:["supply","equip","apparel","dealer","dealer2","dealer3","dealer4","realty","feedstore"];return L[Math.floor(h2(cx,cz,s+148)*L.length)]}
  return null}
 if(r)return r;
 /* recreation areas put their main place on the road chunk next to them */
 var gx=Math.floor(x/RCS),gz=Math.floor(z/RCS);for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var R=recCell(gx+i,gz+j);if(R&&!R.pond&&R.rcx===cx&&R.rcz===cz)return R.k}
 return null};

/* recreation areas: one chance per 900 m cell, the kind decided by what's around it */
var RCS=900;
function recCell(gx,gz){var key=gx+","+gz;if(key in RCC)return RCC[key];RCC[key]=null;var s=wsd();if(h2(gx,gz,s+160)>.5)return null;
 var X=(gx+.25+.5*h2(gx,gz,s+161))*RCS,Z=(gz+.25+.5*h2(gx,gz,s+162))*RCS;if(Math.max(Math.abs(X),Math.abs(Z))<TH+500)return null;
 var nt=nearTown(X,Z);if(nt&&nt.d<nt.t.R+160)return null;if(rvE(X,Z)<60||apAt(X,Z,120))return null;
 var b=BIO8(X,Z),k,pond=false,pr=0;
 if(b.l>.45)k="marina";
 else if(b.t==="forest"||b.t==="mtn"){k="campground";pond=true}
 else if(nt&&nt.d<nt.t.R+800&&nt.t.kind!=="city"&&h2(gx,gz,s+163)<.55)k="fairground";
 else{k="campground";pond=true}
 if(pond){pr=28+22*h2(gx,gz,s+164);var ok=false;for(var a=0;a<6&&!ok;a++){var ang=a*1.047+h2(gx,gz,s+165)*6.28,px=X+Math.cos(ang)*40*a,pz=Z+Math.sin(ang)*40*a;if(roadDist(px,pz)>pr+32){X=px;Z=pz;ok=true}}if(!ok)return null}
 /* the road chunk next to it gets the campground / marina / fairgrounds */
 var rx=null,rz=null;for(var d=pond?pr+10:10;d<260&&rx===null;d+=8)for(var a2=0;a2<8;a2++){var qx=X+Math.cos(a2*.785)*d,qz=Z+Math.sin(a2*.785)*d;if(roadDist(qx,qz)<6&&[[0,1],[0,-1],[1,0],[-1,0]].some(function(v){return flatAt(qx+v[0]*16,qz+v[1]*16)&&flatAt(qx+v[0]*32,qz+v[1]*32)&&flatAt(qx+v[0]*16+12,qz+v[1]*16+12)})){rx=qx;rz=qz;break}}if(rx===null)return null;
 RCC[key]={k:k,X:X,Z:Z,rx:rx,rz:rz,pond:pond,px:X,pz:Z,pr:pr,rcx:Math.floor(rx/CS),rcz:Math.floor(rz/CS)};return RCC[key]}
var RECING=false;function recNear(x,z,any){if(!G10ON||RECING)return null;RECING=true;var gx=Math.floor(x/RCS),gz=Math.floor(z/RCS),best=null,bd=1e9;
 try{for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var r=recCell(gx+i,gz+j);if(!r)continue;var d=Math.hypot(x-r.X,z-r.Z);if(d<bd&&(any===1||r.pond&&d<r.pr*2.5)){bd=d;best=r}}}finally{RECING=false}return any===1?(best&&bd<260?best:null):best}

/* more golf near towns */
function golfP(cx,cz){if(!G10ON)return .045;var nt=nearTown(cx*CS+32,cz*CS+32);if(!nt)return .03;var e=nt.d-nt.t.R;return e>40&&e<520&&nt.t.kind!=="stop"&&nt.t.kind!=="hamlet"?.13:.03}

/* more racetracks near towns */
var TK10=trkCell;trkCell=function(gx,gz){var key=gx+","+gz,had=key in TRKC,r=TK10(gx,gz);if(r||had||!G10ON)return r;
 var x0=gx*TRS,z0=gz*TRS,X=x0+TRS/2,Z=z0+TRS/2,s=wsd();if(!countryOn()||Math.max(Math.abs(X),Math.abs(Z))<TH+300||h2(gx,gz,s+191)>.3)return null;
 var nt=nearTown(X,Z);if(!nt||nt.d-nt.t.R>900||nt.d-nt.t.R<120)return null;
 for(var i=0;i<=8;i++)for(var j=0;j<=8;j++){var x=x0+i*TRS/8,z=z0+j*TRS/8,b=bio(x,z);if(b.t==="mtn"||b.t==="lake"||b.l>.3||!flatAt(x,z)||Math.abs(gH(x,z))>.05||rvE(x,z)<20||apAt(x,z,8))return null}
 if(townAt(X,Z)&&TWd<1.15)return null;var t=TRKT[Math.floor(h2(gx,gz,s+192)*4)];
 TRKC[key]={gx:gx,gz:gz,X:X,Z:Z,x0:x0,z0:z0,x1:x0+TRS,z1:z0+TRS,t:t,key:key,prop:t,cx:Math.floor(X/CS),cz:Math.floor((z0+8)/CS)};return TRKC[key]};

