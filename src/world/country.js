/* The countryside around town (world type 4) and endless worlds (world type 5).
   Everything comes from the world seed, so the same seed always makes the same land:
   biomes (suburbs, farmland, forest, lakes, mountains), real hills, curvy country roads
   with canyons through the mountains, farms, cabins, golf courses, campgrounds, marinas
   and fairgrounds. The land is cut into 64 m chunks that are built as you get close
   and thrown away when you leave, so a huge world costs no more than a small one.
   Lots out here get fixed numbers (LOTN + chunk spiral number * 24 + n), so saves and
   multiplayer always agree on which property is which. */
var CS=64,TH=256,RING=512,CHK={},LOTN=0,LOTI=[],MIDX=0,MIDZ=0,CTT=0,CREG="",WATM=null;
function countryOn(){return GEN>=4}
function endlessOn(){return GEN>=5}

/* ---------- noise ---------- */
function h2(x,z,s){var h=Math.imul(x|0,374761393)^Math.imul(z|0,668265263)^Math.imul((s|0)+1013,2246822519);h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;return (h>>>0)/4294967296}
function vn(x,z,s){var xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi,u=xf*xf*(3-2*xf),v=zf*zf*(3-2*zf),
 a=h2(xi,zi,s),b=h2(xi+1,zi,s),c=h2(xi,zi+1,s),d=h2(xi+1,zi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,z,s){return vn(x,z,s)*.55+vn(x*2.13+17.1,z*2.13-9.3,s+7)*.3+vn(x*4.37-3.7,z*4.37+5.1,s+13)*.15}
function sstep(a,b,x){var t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function wsd(){return TOWN_SEED|0}

/* ---------- roads: a ring road around town, the town's middle streets run out as highways,
   and in endless worlds more country roads every 320 m. All of them curve. ---------- */
function lineBase(k,c0){if(k===0)return c0;var a=Math.abs(k),sg=k<0?-1:1;if(a===.5)return sg*(TH+62);/* half numbers are country lanes between the main roads */
 if(a%1)return sg*(TH+150+(a-1.5)*320+160);return sg*(TH+150+(a-1)*320)}
function curveF(t,k){var s=wsd()%997;return 24*Math.sin(t/173+k*1.7+s)+9*Math.sin(t/61+k*2.9+s*.37)}
function roadXk(k,z){var f=k===0?sstep(TH-6,TH+80,Math.abs(z)):1;return lineBase(k,MIDX)+curveF(z,k)*f}
function roadZk(k,x){var f=k===0?sstep(TH-6,TH+80,Math.abs(x)):1;return lineBase(k,MIDZ)+curveF(x,k+50)*f}
function kNear(v){var a=[0],m=Math.abs(v)-(TH+150),sg=v<0?-1:1;if(Math.abs(v)>TH-120)a.push(sg*.5);if(m>-260){var k=Math.max(1,Math.round(m/320)+1);for(var j=k-1;j<=k+1;j++){if(j>=1&&(endlessOn()||j<=1))a.push(sg*j);if(j>=1&&endlessOn())a.push(sg*(j+.5))}}return a}
/* is a road line present at this point? (the town's own streets cover the inside of town) */
function xLineOn(k,z){return (k!==0||Math.abs(z)>=TH-6)&&!(typeof trackCut==="function"&&trackCut(roadXk(k,z),z))}
function zLineOn(k,x){return (k!==0||Math.abs(x)>=TH-6)&&!(typeof trackCut==="function"&&trackCut(x,roadZk(k,x)))}
function roadDist(x,z){var d=1e9,a=kNear(x),b=kNear(z),i;for(i=0;i<a.length;i++)if(xLineOn(a[i],z))d=Math.min(d,Math.abs(x-roadXk(a[i],z)));
 for(i=0;i<b.length;i++)if(zLineOn(b[i],x))d=Math.min(d,Math.abs(z-roadZk(b[i],x)));return d}

/* ---------- biomes and height ---------- */
function townFade(x,z){return sstep(TH,TH+90,Math.max(Math.abs(x),Math.abs(z)))}
function bio(x,z){var s=wsd(),tf=townFade(x,z),mr=fbm(x/650,z/650,s+1),lr=fbm(x/230,z/230,s+2),fr=fbm(x/280,z/280,s+3),sr=fbm(x/420,z/420,s+4);
 var m=sstep(.56,.74,mr)*tf,l=sstep(.66,.72,lr)*tf*(1-m);
 return{m:m,l:l,mr:mr,lr:lr,f:fr,sub:Math.max(Math.abs(x),Math.abs(z))<TH+110||sr>.66,
  t:l>.5?"lake":m>.3?"mtn":fr>.6?"forest":(Math.max(Math.abs(x),Math.abs(z))<TH+110||sr>.66)?"suburb":"rural"}}
/* ground height at any point: flat in town, by roads and on every lot; hills and canyons in the mountains, a dip for lakes */
function gH(x,z){if(!countryOn()||Math.max(Math.abs(x),Math.abs(z))<TH)return 0;var s=wsd(),b=bio(x,z);if(b.m<=0&&b.l<=0)return 0;
 var fl=sstep(8,28,roadDist(x,z)),r=1-Math.abs(2*fbm(x/170,z/170,s+5)-1),h=b.m*(6+40*r*r)-b.l*2.4;return Math.max(-2,h*fl)}
function flatAt(x,z){var b=bio(x,z);return b.mr<.54&&b.lr<.65}

/* ---------- chunk numbering ---------- */
function spiral(x,z){var r=Math.max(Math.abs(x),Math.abs(z));if(!r)return 0;var p;
 if(z===-r)p=x+r;else if(x===r)p=2*r+(z+r);else if(z===r)p=4*r+(r-x);else p=6*r+(r-z);return (2*r-1)*(2*r-1)+p}
function unspiral(n){if(!n)return[0,0];var r=Math.ceil((Math.sqrt(n+1)-1)/2),p=n-(2*r-1)*(2*r-1);
 if(p<=2*r)return[p-r,-r];if(p<=4*r)return[r,p-3*r];if(p<=6*r)return[r-(p-4*r),r];return[-r,r-(p-6*r)]}
function chunkIn(cx,cz){var x0=cx*CS,z0=cz*CS;if(x0>=-TH&&x0+CS<=TH&&z0>=-TH&&z0+CS<=TH)return false;
 if(!endlessOn()&&(x0<-RING||x0+CS>RING||z0<-RING||z0+CS>RING))return false;return Math.abs(cx)<30000&&Math.abs(cz)<30000}
function regionName(cx,cz){var rx=Math.floor(cx/3),rz=Math.floor(cz/3),b=bio(rx*3*CS+96,rz*3*CS+96),n=DN1[Math.floor(h2(rx,rz,wsd()+9)*DN1.length)];
 return n+" "+({mtn:["Ridge","Pass","Peaks","Canyon"],forest:["Woods","Hollow","Timber"],lake:["Lake","Shores","Cove"],suburb:["Estates","Meadows","Acres"],city:["Downtown","Heights","Center"],rural:["Valley","Farms","Prairie","Crossing"]}[b.t])[Math.floor(h2(rx,rz,wsd()+11)*3)]}
var BIOE={mtn:"⛰️",forest:"🌲",lake:"🏞️",suburb:"🏘️",rural:"🌾"};

