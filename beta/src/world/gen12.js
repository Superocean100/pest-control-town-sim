/* World version 12 (new worlds only; versions 1-11 are unchanged).
   - Airports in three sizes: every city gets one; regional airports and rural airfields in the countryside. Furnished, paved, with access roads and parking.
   - Twice as many skyscrapers in cities.
   - Racetracks about a quarter as common (racing is a side activity). */
var G12ON=false;
var GA12=g9Apply;g9Apply=function(g){GA12(g);G12ON=g>=12;if(G12ON){if(!window.CWT12){CWT12=JSON.parse(JSON.stringify(CWT10));CWT12.city.skyscraper=CWT10.city.skyscraper*3.2}CWT6=CWT12}};
var TK12=trkCell;trkCell=function(gx,gz){var key=gx+","+gz,had=key in TRKC,r=TK12(gx,gz);if(!r||had||!G12ON)return r;
 if(h2(gx,gz,wsd()+241)>.26){TRKC[key]=null;return null}return r};
/* ---------- version 12 airports: three sizes ----------
   Version 9's rule needed a big perfectly flat spot with no hill, water, river, power line or town (about 1 per 400 km²).
   Now every big city gets an international airport on its outskirts, and the countryside gets regional airports and
   small rural airfields, which fit in far more places. The ground is levelled under them. */
var APSZ=[{W:320,D:190,n:" Municipal Airfield"},{W:448,D:252,n:" Regional Airport"},{W:640,D:350,n:" International Airport"}];
function apFits(x0,z0,W,D,cityT){if(Math.min(Math.abs(x0),Math.abs(x0+W),Math.abs(z0),Math.abs(z0+D))<=TH+500&&Math.max(Math.abs(x0+W/2),Math.abs(z0+D/2))<=TH+700)return false;
 for(var x=x0;x<=x0+W;x+=32)for(var z=z0;z<=z0+D;z+=32){var b=BIO8(x,z),n=nearTown(x,z);if(b.l>.25||b.t==="lake"||rvE(x,z)<30||hwDist(x,z)<36)return false;
  if(n&&n.d<n.t.R+(n.t===cityT?40:120))return false}return true}
function apMake(gx,gz,x0,z0,sz,name){var Z=APSZ[sz];return {gx:gx,gz:gz,x0:x0,z0:z0,x1:x0+Z.W,z1:z0+Z.D,sz:sz,v11:1,tx:NaN,tz:NaN,hx:NaN,hz:NaN,name:name+Z.n}}
/* the city's own airport: the first spot around its edge that is clear and sits inside one 2.3 km map cell */
function cid(t){return t.gx*100003+t.gz}
/* has a city that comes before t (lower id) already taken map cell gx,gz for its airport? */
function apTaken(t,gx,gz){var S=twS(),cx0=Math.floor((gx*APS-1800)/S),cx1=Math.floor(((gx+1)*APS+1800)/S),cz0=Math.floor((gz*APS-1800)/S),cz1=Math.floor(((gz+1)*APS+1800)/S);
 for(var i=cx0;i<=cx1;i++)for(var j=cz0;j<=cz1;j++){var u=twCell(i,j);if(!u||u.kind!=="city"||cid(u)>=cid(t))continue;var C=cityAP(u);if(C&&C.gx===gx&&C.gz===gz)return true}return false}
function cityAP(t){if(t.ap!==undefined)return t.ap;t.ap=null;var s=wsd(),a0=h2(t.gx,t.gz,s+251)*6.283;
 /* international if it fits, otherwise regional, otherwise an airfield: every city gets an airport */
 for(var sz=2;sz>=0&&!t.ap;sz--){var Z=APSZ[sz];
  for(var di=0;di<(sz?6:12)&&!t.ap;di++)for(var k=0;k<16&&!t.ap;k++){var a=a0+k*.3927,d=t.R+(sz?120:60)+di*(sz?150:110),cx=t.X+Math.cos(a)*d,cz=t.Z+Math.sin(a)*d,x0=Math.round((cx-Z.W/2)/8)*8,z0=Math.round((cz-Z.D/2)/8)*8,
   gx=Math.floor(x0/APS),gz=Math.floor(z0/APS);if(Math.floor((x0+Z.W)/APS)!==gx||Math.floor((z0+Z.D)/APS)!==gz||x0-gx*APS<48||(gx+1)*APS-(x0+Z.W)<48||z0-gz*APS<48||(gz+1)*APS-(z0+Z.D)<48)continue;
   if(apFits(x0,z0,Z.W,Z.D,t)&&!apTaken(t,gx,gz))t.ap=apMake(gx,gz,x0,z0,sz,t.name.replace(/ (Metro|City)$/,""))}}return t.ap}
var APC12=apCell;apCell=function(gx,gz){var key=gx+","+gz;if(!G12ON)return APC12(gx,gz);if(key in APC)return APC[key];APC[key]=null;var s=wsd(),A=null;
 /* a city airport in this cell wins (if two cities pick the same cell, the first by name keeps it) */
 var S=twS(),cx0=Math.floor((gx*APS-1800)/S),cx1=Math.floor(((gx+1)*APS+1800)/S),cz0=Math.floor((gz*APS-1800)/S),cz1=Math.floor(((gz+1)*APS+1800)/S),best=null;
 for(var i=cx0;i<=cx1;i++)for(var j=cz0;j<=cz1;j++){var t=twCell(i,j);if(!t||t.kind!=="city")continue;var C=cityAP(t);if(C&&C.gx===gx&&C.gz===gz&&(!best||cid(t)<cid(best))){best=t;A=C}}
 /* otherwise sometimes a regional airport or (more often) a small rural airfield */
 if(!A&&h2(gx,gz,s+231)<.5){var sz=h2(gx,gz,s+234)<.6?0:1,Z=APSZ[sz];
  for(var q=0;q<10&&!A;q++){var x0=gx*APS+64*(2+Math.floor(h2(gx,gz,s+232+q*3)*((APS-Z.W)/64-3))),z0=gz*APS+64*(2+Math.floor(h2(gx,gz,s+233+q*3)*((APS-Z.D)/64-3)));
   if(apFits(x0,z0,Z.W,Z.D,null))A=apMake(gx,gz,x0,z0,sz,DN1[Math.floor(h2(gx,gz,s+74)*DN1.length)])}}
 APC[key]=A;return A};
/* the buildings you can service at each size: [property, x, z] (all face the road side) */
function apLots(A){if(A.L)return A.L;var mx=(A.x0+A.x1)/2,z1=A.z1,x0=A.x0,x1=A.x1;
 A.L=A.sz===0?[["airfield",mx-40,z1-52],["hangar11",mx+50,z1-54]]:A.sz===1?[["airport11",mx-40,z1-72],["hangar11",mx+80,z1-72],["ctower",mx-150,z1-68]]
  :[["intlterminal",mx,z1-76],["hangar11",x0+70,z1-76],["hangar11",x1-70,z1-76],["cargo",mx+170,z1-76],["ctower",mx-170,z1-72]];
 A.gate=A.L[0][1];return A.L}
var PC11a=planChunk;planChunk=function(cx,cz,C,place){var R=PC11a(cx,cz,C,place);if(!G12ON)return R;var x0=cx*CS,z0=cz*CS,A=apCell(Math.floor(x0/APS),Math.floor(z0/APS));
 if(A&&A.v11)apLots(A).forEach(function(l){if(l[1]>=x0&&l[1]<x0+CS&&l[2]>=z0&&l[2]<z0+CS)place(l[0],l[1],l[2],1,null,{name:A.name,t:"rural"})});return R};
var AP9=apPieces;apPieces=function(A){if(!A.v11)return AP9(A);if(A.P)return A.P;var P=[],x0=A.x0,z0=A.z0,x1=A.x1,z1=A.z1,mx=(x0+x1)/2,sz=A.sz,s=wsd(),W=0xf4f4f4,TL=[0xc03030,0x2050a0,0x208050,0xe08020,0x6030a0];apLots(A);
 function strip(xa,xb,z,w,c){for(var x=xa;x<xb;x+=32){var l=Math.min(32,xb-x);P.push([l,.06,w,c,x+l/2,.07,z])}}
 function rwy(xa,xb,z,w){strip(xa,xb,z,w,0x3a3a3e);for(var x=xa+40;x<xb-40;x+=30)P.push([14,.03,.8,W,x,.11,z]);
  [xa+8,xb-8].forEach(function(x){for(var q=-w/2+3;q<=w/2-3;q+=3)P.push([8,.03,1.2,W,x,.11,z+q])});[xa+40,xb-40].forEach(function(x){P.push([18,.03,w*.5,W,x,.11,z])});
  for(var x=xa;x<=xb;x+=24){P.push([.4,.4,.4,0xf0e080,x,.3,z-w/2-1,0,1]);P.push([.4,.4,.4,0xf0e080,x,.3,z+w/2+1,0,1])}}
 function taxi(xa,xb,z,w){strip(xa,xb,z,w,0x4a4a4e);for(var x=xa;x<xb;x+=16)P.push([10,.03,.3,0xf2c230,x+5,.1,z])}
 function conn(x,za,zb,w){P.push([w,.06,Math.abs(zb-za),0x4a4a4e,x,.07,(za+zb)/2]);P.push([.3,.03,Math.abs(zb-za),0xf2c230,x,.1,(za+zb)/2])}
 function apron(xa,xb,za,zb){for(var x=xa;x<xb;x+=32){var l=Math.min(32,xb-x);P.push([l,.06,zb-za,0x9a9890,x+l/2,.075,(za+zb)/2])}}
 function small(x,z,c){var p=[1.3,1.3,7,W,x,1.1,z,1];p.vm=["plane",c];P.push(p)}
 function jet(x,z,L,c){var w=L*.11,y=1.3;var p=[w,w,L,W,x,y+w/2,z,1];p.vm=["jet"+L,c];P.push(p)}
 function tower(x,z,h){P.push([4,h,4,0xd8d8d8,x,h/2,z,1]);P.push([8,3.4,8,0x5a6a7a,x,h+1.7,z,0,1]);P.push([9,.6,9,0x444444,x,h+3.7,z])}
 function sock(x,z){P.push([.2,6,.2,0x888888,x,3,z]);P.push([.6,.6,2.4,0xf08030,x,5.8,z+1.4])}
 function pond(x,z,w,d){P.push([w,.04,d,0x3f8fc0,x,.07,z]);P.push([w+3,.03,d+3,sz?0x7a7a72:0x5f8f45,x,.065,z])}
 /* regional and international airports are paved inside the fence; the rural airfield stays grass */
 if(sz>0)for(var x=x0+2;x<x1-2;x+=32)for(var z=z0+2;z<z1-2;z+=32){var lx=Math.min(32,x1-2-x),lz=Math.min(32,z1-2-z);P.push([lx,.04,lz,0x56565a,x+lx/2,.04,z+lz/2])}
 var tc=function(i){return TL[Math.floor(h2(A.gx*5+i,A.gz,s+261)*TL.length)]};
 if(sz===0){rwy(x0+30,x1-30,z0+38,18);taxi(x0+50,x1-50,z0+64,10);conn(x0+52,z0+38,z0+64,10);conn(x1-52,z0+38,z0+64,10);conn(mx-40,z0+64,z0+86,10);apron(mx-100,mx+100,z0+74,z0+100);
  [mx-80,mx-55,mx-30,mx+70].forEach(function(x,i){small(x,z0+88,tc(i))});sock(x1-40,z0+18);pond(x0+40,z1-24,26,14)}
 else if(sz===1){rwy(x0+40,x1-40,z0+50,30);taxi(x0+60,x1-60,z0+92,14);[x0+62,mx,x1-62].forEach(function(x){conn(x,z0+50,z0+92,14)});apron(mx-140,mx+140,z0+100,z0+142);
  [mx-100,mx-55,mx-10].forEach(function(x,i){jet(x,z0+121,26,tc(i))});[mx+95,mx+120].forEach(function(x,i){small(x,z0+124,tc(i+3))});sock(x1-50,z0+24);pond(x0+50,z1-30,40,18)}
 else{rwy(x0+40,x1-40,z0+44,34);rwy(x0+100,x1-100,z0+128,34);taxi(x0+60,x1-60,z0+86,16);taxi(x0+60,x1-60,z0+166,16);[x0+62,mx,x1-62].forEach(function(x){conn(x,z0+44,z0+166,16)});
  apron(mx-250,mx+250,z0+176,z0+234);for(var k=-2;k<=3;k++)jet(mx-40+k*80-40,z0+205,40,tc(k+2));jet(mx+120,z0+166,34,tc(9));sock(x1-60,z0+20);sock(x0+60,z0+20);
  pond(x0+60,z1-34,50,20);pond(x1-60,z0+100,30,16)}
 /* landside: a parking lot in front of the buildings, and the drive from the front gate */
 var PW=[70,220,340][sz],pz0=z1-44,pz1=z1-8,gx=A.gate;
 for(var x=gx-PW/2;x<gx+PW/2;x+=32){var l=Math.min(32,gx+PW/2-x);P.push([l,.05,pz1-pz0,0x38383c,x+l/2,.085,(pz0+pz1)/2])}
 for(var x=gx-PW/2+3;x<gx+PW/2-2;x+=2.8){if(Math.abs(x-gx)<5)continue;[pz0+3,pz1-3].forEach(function(z){P.push([.15,.02,5,W,x,.115,z])})}
 P.push([8,.05,8,0x38383c,gx,.085,z1-4]);[-1,1].forEach(function(sd){P.push([.25,1,.25,0xf0f0f0,gx+sd*6,.5,z1-1])});
 /* walkways from the lot to each building */
 A.L.forEach(function(l){if(Math.abs(l[1]-gx)<PW/2+6){var zb=l[2]+([9,14,18][sz])/2;if(zb<pz0)P.push([3,.04,pz0-zb,0xb0aaa0,l[1],.09,(zb+pz0)/2])}});
 /* perimeter fence, with gaps for roads and a gate by the main building */
 for(var x=x0;x<=x1;x+=8)[z0,z1].forEach(function(z){if(z===z1&&Math.abs(x-A.gate)<12)return;P.push([.15,2,.15,0x888888,x,1,z,0,0,1])});for(var z=z0;z<=z1;z+=8)[x0,x1].forEach(function(x){P.push([.15,2,.15,0x888888,x,1,z,0,0,1])});
 A.P=P;return P};
