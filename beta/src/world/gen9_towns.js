/* Towns and cities (split from gen9.js, loads after it) */
/* ---------- towns and cities ---------- */
var BIO8=bio;
function twS(){return 1500+250*WMS}
var TWSUF={farm:["ville"," Junction"," Corners"," Crossing"],lake:[" Harbor"," Bay"," Landing"," Shores"],mountain:[" Ridge"," Gap"," Summit"," Springs"],forest:[" Hollow"," Glen"," Grove"," Falls"],
 suburb:["ton","wood"," Park"," Heights"],city:[" City","port","burg"," Metro"]};
function twCell(gx,gz){var key=gx+","+gz;if(key in TWC)return TWC[key];TWC[key]=null;var s=wsd(),S=twS(),R0=null;
 if(h2(gx,gz,s+51)<.72){var X=(gx+.3+.4*h2(gx,gz,s+52))*S,Z=(gz+.3+.4*h2(gx,gz,s+53))*S,c=h2(gx,gz,s+54),cls=c<.42?"village":c<.8?"town":"city",R=({village:150,town:240,city:360})[cls]*(.75+.25*WMS);
  if(Math.max(Math.abs(X),Math.abs(Z))>TH+R+380){var b=BIO8(X,Z);if(b.l<.35){var ty=cls==="city"?"city":({mtn:"mountain",forest:"forest",lake:"lake",rural:"farm"})[b.t]||"suburb";
    var nm=DN1[Math.floor(h2(gx,gz,s+55)*DN1.length)]+TWSUF[ty][Math.floor(h2(gx,gz,s+56)*TWSUF[ty].length)];
    R0={gx:gx,gz:gz,X:X,Z:Z,R:R,cls:cls,ty:ty,name:nm,pop:Math.round(R*R*({village:.02,town:.05,city:.14})[cls]/10)*10}}}}
 TWC[key]=R0;return R0}
/* the town nearest this point, if you're in or near one; TWd = how far out, 0 = centre, 1 = edge */
function townAt(x,z){if(!G9ON)return null;var S=twS(),gx=Math.floor(x/S),gz=Math.floor(z/S),best=null,bd=1.3;
 for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var c=twCell(gx+i,gz+j);if(!c)continue;var d=Math.hypot(x-c.X,z-c.Z)/c.R;if(d<bd+.2){d*=1+.12*(vn(x/90,z/90,wsd()+57)-.5);if(d<bd){bd=d;best=c}}}
 TWd=best?bd:9;return best}
var G9T="";
bio=function(x,z){var b=BIO8(x,z);if(!G9ON)return b;var tw=townAt(x,z);if(tw){var d=TWd,f=sstep(.8,1.12,d);b.m*=f;b.l*=f;
  if(d<1){b.mr=Math.min(b.mr,.5);b.lr=Math.min(b.lr,.6);b.t=tw.cls==="city"&&d<.5?"city":"town";b.town=tw;b.td=d}}G9T=b.t;return b};
/* downtown ground is concrete */
var TCOL8=tcol;tcol=function(x,z,h,b){if(G9ON&&b.t==="city"&&h>-.25&&h<5){var v=vn(x/7,z/7,wsd()+58);return v>.55?0xa39f97:0x9a968e}return TCOL8(x,z,h,b)};
/* town streets: extra straight east-west streets every 80 m inside towns, and the main roads straighten out as they come in */
var KN8=kNear;kNear=function(v){var a=KN8(v);if(!G9ON)return a;var n=a.length;for(var i=0;i<n;i++){var k=a[i];if(Math.abs(k)>=1&&k%1===0){var sg=k<0?-1:1;a.push(k+sg*.25,k+sg*.75)}}return a};
function qk(k){var a=Math.abs(k)%1;return a===.25||a===.75}
var RX8=roadXk,RZ8=roadZk;
roadXk=function(k,z){var x=RX8(k,z);if(!G9ON)return x;var b=lineBase(k,MIDX);if(!townAt(b,z))return x;return x+(b-x)*(1-sstep(.75,1.15,TWd))};
roadZk=function(k,x){var z=RZ8(k,x);if(!G9ON)return z;var b=lineBase(k,MIDZ);if(!townAt(x,b))return z;return z+(b-z)*(1-sstep(.75,1.15,TWd))};
var XL8=xLineOn,ZL8=zLineOn;
xLineOn=function(k,z){if(qk(k))return false;return XL8(k,z)};/* town blocks run 160 m east-west and 80 m north-south */
zLineOn=function(k,x){if(qk(k)){if(!G9ON)return false;if(!townAt(x,roadZk(k,x))||TWd>.92)return false}return ZL8(k,x)};
var RGN8=regionName;regionName=function(cx,cz){if(!G9ON)return RGN8(cx,cz);var tw=townAt(cx*CS+CS/2,cz*CS+CS/2);if(tw&&TWd<1)return tw.name+(tw.cls==="city"&&TWd<.5?" downtown":"");
 var rx=Math.floor(cx/3),rz=Math.floor(cz/3),b=BIO8(rx*3*CS+96,rz*3*CS+96),n=DN1[Math.floor(h2(rx,rz,wsd()+9)*DN1.length)];
 return n+" "+({mtn:["Ridge","Pass","Peaks","Canyon"],forest:["Woods","Hollow","Timber"],lake:["Lake","Shores","Cove"],suburb:["Estates","Meadows","Acres"],city:["Downtown","Heights","Center"],rural:["Valley","Farms","Prairie","Crossing"]}[b.t]||["Valley","Farms","Prairie"])[Math.floor(h2(rx,rz,wsd()+11)*3)]};
/* town squares and shops: the middle of every town has a park, a Supply Store next to it, and more shops around */
var CSH8=chunkShop;
function hasEW(cx,cz){var x0=cx*CS,z0=cz*CS;return kNear(z0+CS/2).some(function(k){if(!zLineOn(k,x0+CS/2))return false;var z=roadZk(k,x0+CS/2);return z>=z0+6&&z<z0+CS-6})}
chunkShop=function(cx,cz){if(!G9ON)return CSH8(cx,cz);var x=cx*CS+CS/2,z=cz*CS+CS/2,tw=townAt(x,z),td=TWd;
 if(tw&&td<1){var ccx=Math.floor(tw.X/CS),ccz=Math.floor(tw.Z/CS),near=[];for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)if(hasEW(ccx+i,ccz+j))near.push([ccx+i,ccz+j]);
  if(near.length&&near[0][0]===cx&&near[0][1]===cz)return "citypark";if(near.length>1&&near[1][0]===cx&&near[1][1]===cz)return "supply";
  if(td<.45&&h2(cx,cz,wsd()+45)<(tw.cls==="village"?.12:.22)){var L=["supply","equip","apparel","dealer","dealer2","dealer3","dealer4","realty","feedstore"];return L[Math.floor(h2(cx,cz,wsd()+46)*L.length)]}
  return null}
 return CSH8(cx,cz)};

