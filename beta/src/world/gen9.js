/* b-1.0, world version 9 (new worlds only; older worlds are untouched):
   towns and cities out in the endless world, rivers with bridges, docks and boats, regional airports,
   power-line right-of-ways with substations, government sites, and every shop, dealer, realtor and
   landfill can be a client. Everything here is worked out from the world seed and position only,
   so explored land always rebuilds the same. */
var WMS=1,TWC={},APC={},TWd=9,G9ON=false;

/* ---------- new property types ---------- */
NP("police",{n:"Police station",e:"🚓",price:330,buy:0,civ:1,fl:[18,12],yd:10,pave:1,rock:1,svc:["pest","rodent","bird","rock","outdoor","bedbug"],
 sites:sites4(18,12,["Holding cells","bed roach spider"],["Break room","roach ant rodent"],["Evidence room","rodent silverfish spider"],["Sally port","wasp spider rodent"])});
NP("courthouse",{n:"Courthouse",e:"🏛️",price:420,buy:0,civ:1,fl:[22,14],yd:12,lawn:1,rock:1,svc:["pest","rodent","bird","lawn","rock","tree"],
 sites:sites4(22,14,["Courtroom 2","spider silverfish"],["Records room","silverfish rodent"],["Jury lounge","roach ant"],["Front steps","pigeon sparrow"])});
NP("postoffice",{n:"Post office",e:"📮",price:240,buy:0,civ:1,fl:[16,10],yd:9,pave:1,rock:1,svc:["pest","rodent","bird","rock"],
 sites:sites4(16,10,["Sorting floor","rodent cricket spider"],["Mail carts","roach ant"],["PO boxes","silverfish spider"],["Loading dock","rodent pigeon fly"])});
NP("dmv",{n:"DMV office",e:"🪪",price:230,buy:0,civ:1,fl:[18,10],yd:9,pave:1,rock:1,svc:["pest","rodent","rock","outdoor"],
 sites:sites4(18,10,["Waiting room","ant roach"],["Back office","silverfish spider"],["Restrooms","drainfly roach"],["Parking island","wasp fireant"])});
NP("waterplant",{n:"Water treatment plant",e:"💧",price:520,buy:0,civ:1,fl:[20,12],yd:16,lawn:1,rock:1,svc:["pest","rodent","bird","lawn","rock","outdoor","wild"],
 sites:sites4(20,12,["Filter gallery","spider drainfly"],["Chemical room","roach cricket"],["Clearwell vault","spider mosquito"],["Settling basins","mosquito fly goose"])});
NP("sewerplant",{n:"Wastewater plant",e:"🚰",price:560,buy:0,civ:1,fl:[20,12],yd:16,lawn:1,rock:1,svc:["pest","rodent","bird","lawn","rock","outdoor","wild"],
 sites:sites4(20,12,["Headworks","fly drainfly rodent"],["Lab","roach ant"],["Blower building","spider cricket"],["Aeration basins","mosquito fly starling"])});
NP("publicworks",{n:"Public works yard",e:"🚧",price:380,buy:0,civ:1,fl:[22,12],yd:12,pave:1,rock:1,svc:["pest","rodent","bird","rock","outdoor"],
 sites:sites4(22,12,["Shop bays","spider cricket"],["Sign shop","spider silverfish"],["Salt dome","rodent pigeon"],["Fuel island","wasp yellowjacket"])});
NP("armory",{n:"National Guard armory",e:"🎖️",price:460,buy:0,civ:1,fl:[22,14],yd:14,lawn:1,rock:1,svc:["pest","rodent","bird","lawn","rock","outdoor","tree"],
 sites:sites4(22,14,["Drill hall","spider cricket"],["Mess hall","roach rodent fly"],["Supply cage","rodent silverfish"],["Motor pool","wasp spider rodent"])});
NP("ranger",{n:"Ranger station",e:"🌲",price:210,buy:0,civ:1,fl:[12,9],yd:12,lawn:1,svc:["pest","rodent","wild","outdoor","tree","bird"],
 sites:sites4(12,9,["Visitor desk","ant spider"],["Bunk room","bed flea spider"],["Equipment shed","rodent spider wasp"],["Trailhead kiosk","wasp hornet tick"])});
NP("feedstore",{n:"Feed & seed store",e:"🌾",price:260,buy:9000,fl:[16,10],yd:10,pave:1,rock:1,svc:["pest","rodent","bird","rock"],
 sites:sites4(16,10,["Grain bins","pantry rodent"],["Sales floor","ant roach"],["Warehouse","rodent fly"],["Loading dock","pigeon sparrow"])});
NP("dock",{n:"Boat dock",e:"⚓",price:180,buy:5200,fl:[8,6],yd:10,lawn:1,svc:["pest","outdoor","bird","wild","rodent","lawn"],
 sites:[["Dock shed",0,0,"spider wasp"],["Bait cooler",-3,-2,"fly roach"],["Pier",0,-6,"spider mosquito"],["Shoreline",4,-5,"goose mosquito"],["Foundation",4.9,0,"termite ant"]]});
NP("boatramp",{n:"Boat launch",e:"🚤",price:200,buy:0,civ:1,fl:[6,5],yd:14,pave:1,lawn:1,svc:["pest","outdoor","bird","lawn","wild"],
 sites:[["Restroom",0,0,"drainfly spider"],["Kiosk",-2,-1,"wasp ant"],["Fish cleaning station",3,-3,"fly yellowjacket"],["Ramp",0,-5,"goose"],["Foundation",3.9,0,"ant"]]});
NP("baitshop",{n:"Bait & tackle",e:"🎣",price:190,buy:5600,fl:[10,8],yd:9,pave:1,rock:1,svc:["pest","rodent","bird","rock","outdoor"],
 sites:sites4(10,8,["Minnow tanks","fly drainfly"],["Back room","rodent roach"],["Counter","ant roach"],["Boat rack","wasp spider"])});
NP("skyscraper",{n:"Office tower",e:"🏙️",price:620,buy:42000,fl:[16,14],yd:7,pave:1,rock:1,svc:["pest","rodent","bird","bedbug","rock"],
 sites:sites4(16,14,["Lobby","ant roach"],["Food court","roach fly rodent"],["Mail room","spider silverfish"],["Loading dock","rodent fly pigeon"]).concat([["Floor 2 break room",-4,-3,"roach ant",2],["Floor 3 restrooms",4,-2,"fly silverfish",3],["Floor 4 offices",-3,3,"spider silverfish",4]])});
NP("substation",{n:"Electrical substation",e:"⚡",price:340,buy:0,civ:1,fl:[6,5],yd:22,rock:1,svc:["rock","rodent","bird","pest","wild"],
 sites:[["Control house",0,0,"spider rodent cricket"],["Gravel yard",-6,7,"bedweed bedgrass thistle"],["Transformer pads",5,8,"ant fireant wasp"],["Fence line",9,14,"vines bedweed wasp"],["Right-of-way span",0,-23,"vines thistle bedweed"]]});
NP("airport",{n:"Regional airport",e:"✈️",price:900,buy:0,civ:1,fl:[30,14],yd:14,pave:1,lawn:1,rock:1,svc:["pest","rodent","bird","lawn","rock","wild","outdoor"],
 sites:sites4(30,14,["Food court","roach fly rodent"],["Baggage claim","rodent roach cricket"],["Gate area","ant spider"],["Apron edge","goose pigeon starling"]).concat([["Taxiway edge",22,-34,"bedweed bedgrass thistle"]])});
NP("hangar",{n:"Airport hangar",e:"🛩️",price:420,buy:0,civ:1,fl:[26,18],yd:6,pave:1,rock:1,svc:["pest","rodent","bird","rock"],
 sites:[["Hangar floor",0,0,"pigeon sparrow starling"],["Parts room",-8,-5,"rodent silverfish spider"],["Pilot lounge",8,-5,"roach ant"],["Fuel farm",0,-12,"wasp yellowjacket"],["Foundation",13.9,0,"termite ant"]]});
NP("plaza",{n:"City plaza & park",e:"⛲",price:520,buy:0,civ:1,fl:[8,6],yd:22,lawn:1,rock:1,svc:["rock","tree","lawn","pest","bird","outdoor"],
 sites:[["Kiosk",0,0,"ant roach wasp"],["Tree pits",-8,6,"bedweed bedgrass webworm"],["Sidewalk cracks",8,8,"bedweed bedgrass thistle"],["Planters",-6,12,"bedweed vines webworm"],["Fountain",4,14,"mosquito"],["Benches",9,3,"pigeon sparrow"]]});
NP("landfill",{n:"Landfill scale house",e:"🗑️",price:380,buy:0,civ:1,fl:[6,5],yd:6,pave:1,svc:["pest","rodent","bird","outdoor","wild"],
 sites:[["Scale house",0,0,"roach ant spider"],["Tipping floor",-13,9,"fly rodent"],["Leachate pond",9,11,"mosquito"],["Fence line",-11,-8,"rodent starling vines"],["Compost rows",3,13,"fly fireant"]]});
(function(){var W={police:[0xd8d8d0,0xc8d0d8],courthouse:[0xece6d6],postoffice:[0xd8c8b0,0xc8b8a0],dmv:[0xd0d8e0],waterplant:[0xd8e0e8],sewerplant:[0xd0d0c0],publicworks:[0xe0c060,0xd0d0c8],
  armory:[0xa0a088,0x9a8a6a],ranger:[0x8a6a44,0x7a5a38],feedstore:[0xc04040,0xd8c8a0],dock:[0x9a7a54],boatramp:[0xd8d0c0],baitshop:[0x6a8aa8,0xd8c8a8],skyscraper:[0xa9b7c2,0xc9b99a,0x9aa38a,0xb0b0b8,0xd4a373],
  substation:[0xb8b8b0],airport:[0xe8e8e8,0xd8e0e8],hangar:[0xc8ccd0,0xa8b0b8],landfill:[0xd8d0b8]};
 for(var k in W){WALLC[k]=W[k];ROOFC[k]=[0x5a5a62,0x4a4a52,0x7a4a3a]}
 NAMES.police=["Central Precinct","County Sheriff","Police Dept."];NAMES.courthouse=["County Courthouse","Hall of Justice"];NAMES.postoffice=["US Post Office","Main St. Post Office"];
 NAMES.dmv=["Motor Vehicles Office","License Bureau"];NAMES.waterplant=["Municipal Water Works","Clearwater Plant"];NAMES.sewerplant=["Wastewater Treatment","Riverbend Reclamation"];
 NAMES.publicworks=["Public Works Dept.","Streets & Roads Yard"];NAMES.armory=["National Guard Armory","Readiness Center"];NAMES.ranger=["Ranger Station","Forest Service Office"];
 NAMES.feedstore=["Farmers Co-op","Feed & Seed","Grange Supply"];NAMES.dock=["Bay Dock","Cedar Landing","Old Pier"];NAMES.boatramp=["Public Boat Launch","Riverside Ramp"];
 NAMES.baitshop=["Hook & Line","Bait Barn","Reel Deal Tackle"];NAMES.skyscraper=["Summit Tower","Meridian Center","One Harbor Plaza","Granite Tower","Liberty Square"];
 NAMES.substation=["Power Co. Substation","Grid Substation","Transmission Yard"];NAMES.airport=["Regional Airport","Municipal Airfield","County Airport"];NAMES.hangar=["FBO Hangar","Charter Hangar"];
 NAMES.landfill=["County Landfill"];NAMES.plaza=["Civic Plaza","Market Square","Fountain Park Plaza","Main St. Streetscape"];WALLC.plaza=[0xc8c0b0];ROOFC.plaza=[0x4a6a4a]})();

/* every shop, dealer, realtor and the mall can be a client in version 9 worlds */
var S9K=["supply","apparel","equip","dealer","dealer2","dealer3","dealer4","realty","mall"];
function g9Shops(){S9K.forEach(function(k){var P=PROP[k];if(!P||P.s9)return;var W=P.fl[0],D=P.fl[1],car=/dealer/.test(k);
 P.s9=sites4(W,D,[car?"Showroom":"Sales floor","ant spider"],[car?"Service bays":"Back room","rodent silverfish roach cricket"],["Break room","roach ant fly"],["Dumpster","rodent fly wasp"]);
 P.v9=["pest","rodent","bird","rock"].concat(P.lawn?["lawn"]:[])})}
var CWT6B=CWT6,CWT9=JSON.parse(JSON.stringify(CWT6));
CWT9.town={house:4,townhome:1.5,apartment:.8,church:.5,school:.35,gasstation:.5,diner:.5,grocery:.4,stripmall:.4,autoshop:.4,daycare:.3,library:.25,police:.3,postoffice:.3,firestation:.25,cityhall:.1,dmv:.12,courthouse:.06,storage:.2,feedstore:.1};
CWT9.city.skyscraper=3.2;CWT9.city.plaza=1.1;CWT9.city.courthouse=.3;CWT9.city.police=.4;CWT9.city.postoffice=.4;CWT9.city.dmv=.2;CWT9.city.hotel=1.3;
CWT9.suburb.police=.06;CWT9.suburb.postoffice=.06;CWT9.suburb.dmv=.03;CWT9.suburb.publicworks=.03;
CWT9.rural.waterplant=.06;CWT9.rural.sewerplant=.05;CWT9.rural.armory=.03;CWT9.rural.feedstore=.25;CWT9.rural.publicworks=.04;
CWT9.forest.ranger=.5;CWT9.lake.dock=2;CWT9.lake.boatramp=1;CWT9.lake.baitshop=.6;CWT9.lake.waterplant=.15;
CPROB.town=.95;BIOE.town="🏘️";BIOC.town="#a8a49a";

/* a new world turns version 9 on; older worlds keep exactly what they had */
var HOME0={};for(var k0 in HOMEK)HOME0[k0]=1;
var FVK=["restaurant","warehouse","apartment","townhome","hotel","gasstation","office","daycare","grocery","school","church","library","firestation","hospital","ranch","cabin","lodge",
 "orchard","winery","motel","diner","autoshop","storage","stripmall","police","courthouse","postoffice","dmv","waterplant","sewerplant","publicworks","armory","ranger","feedstore","dock","baitshop","skyscraper"];
function g9Apply(g){G9ON=g>=9;CWT6=G9ON?CWT9:CWT6B;g9Shops();
 S9K.forEach(function(k){var P=PROP[k];if(!P||!P.s9)return;if(!P._s0)P._s0={sites:P.sites||[],svc:P.svc};P.sites=G9ON?P.s9:P._s0.sites;P.svc=G9ON?P.v9:P._s0.svc});
 FVK.forEach(function(k){if(G9ON)HOMEK[k]=1;else if(!HOME0[k])delete HOMEK[k]})}
var BT9=buildTown;buildTown=function(seed,opt){opt=opt||{};var o={};for(var k in opt)o[k]=opt[k];WMS=Math.max(1,Math.min(10,opt.ms||1));if((opt.gen||1)>=9)o.ms=Math.min(3,WMS);
 /* G9T must start empty like on a fresh launch, or the last world decides how some houses look here */G9T="";g9Apply(opt.gen||1);TWC={};APC={};BOATS=null;return BT9(seed,o)};

/* each property decides for itself what it has: lawn or not, beds or not, a bigger or smaller yard */
var HV9=houseVar;houseVar=function(k){if(!G9ON)return HV9(k);var tight=G9T==="town"||G9T==="city";if(HOME0[k]){var key=HV9(k),Q=PROP[key];if(Q.rock&&RN()<.15){Q.rock=0;Q.svc=Q.svc.filter(function(s){return s!=="rock"})}Q.pitch=1;if(tight){Q.tight=1;Q.drive=0;/* narrow town houses, deeper instead of wider */if(Q.fl[0]>15)Q.fl=[15,Math.round(Q.fl[1]*Q.fl[0]/15)]}return key}
 var P=PROP[k],Q={};for(var q in P)Q[q]=P[q];Q.base=k;var city=G9T==="city",lawn=city?P.lawn&&RN()<.15:P.lawn?RN()<.85:RN()<.3,rock=city?RN()<.95:P.rock?RN()<.85:RN()<.35;if(city&&!P.pave&&!P.drive)Q.pave=1;Q.lawn=lawn?1:0;Q.rock=rock?1:0;
 Q.yd=Math.max(6,Math.round(P.yd*rr(.9,1.25)));var sv=P.svc.filter(function(s){return (s!=="lawn"||lawn)&&(s!=="rock"||rock)});if(lawn&&sv.indexOf("lawn")<0)sv.push("lawn");if(rock&&sv.indexOf("rock")<0)sv.push("rock");Q.svc=sv;
 if(tight)Q.tight=1;var key=k+"~"+(VARN++);PROP[key]=Q;return key};
/* town lots sit closer together: small side yards, garages out back on the alley */
var LW8=lotW,LL8=lotLeft;lotW=function(k,f){var P=PROP[k];if(P&&P.tight)return P.fl[0]+3+(P.drive?5:0);return LW8(k,f)};lotLeft=function(k,f){var P=PROP[k];if(P&&P.tight)return P.fl[0]/2+1.5+(f<0&&P.drive?5:0);return LL8(k,f)};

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

/* ---------- rivers ---------- */
var RVS=1400;
function rvOnX(i){return h2(i,1,wsd()+61)<.45}function rvOnZ(j){return h2(2,j,wsd()+64)<.3}
function rvX(i,z){var s=wsd(),b=i*RVS+(h2(i,3,s+62)-.5)*700,p=h2(i,4,s+63)*6.28;return b+80*Math.sin(z/360+p)+30*Math.sin(z/117+p*2.3)}
function rvZ(j,x){var s=wsd(),b=j*RVS+(h2(5,j,s+65)-.5)*700,p=h2(6,j,s+66)*6.28;return b+80*Math.sin(x/380+p)+30*Math.sin(x/121+p*2.1)}
function rvW(i,t){return 13+9*vn(t/500,i*3.1,wsd()+67)}
/* how far outside the nearest river bank this point is (negative = in the water) */
function rvE(x,z){if(!G9ON||Math.max(Math.abs(x),Math.abs(z))<TH+260)return 1e9;var e=1e9,i0=Math.round(x/RVS),j0=Math.round(z/RVS);
 for(var i=i0-1;i<=i0+1;i++)if(rvOnX(i)){var d=Math.abs(x-rvX(i,z))-rvW(i,z)/2;if(d<e)e=d}
 for(var j=j0-1;j<=j0+1;j++)if(rvOnZ(j)){var d2=Math.abs(z-rvZ(j,x))-rvW(j+50,x)/2;if(d2<e)e=d2}return e}
var GH8=gH;gH=function(x,z){var h=GH8(x,z);if(!G9ON)return h;var e=rvE(x,z);if(e>=6)return h;var k=1-sstep(-4,6,e);return h+(-1.7-h)*k*sstep(5.5,9,roadDist(x,z))};
var NL8=nearLake;nearLake=function(x,z){var r=NL8(x,z);if(r||!G9ON)return r;for(var a=0;a<8;a++){var px=x+Math.cos(a*.785)*38,pz=z+Math.sin(a*.785)*38;if(rvE(px,pz)<-3)return [px,pz]}return null};

/* ---------- power lines: high-voltage right-of-ways with substations where they meet a road ---------- */
var PWS=1700;
function pwOnZ(j){return h2(j,5,wsd()+81)<.5}function pwOnX(i){return h2(i,8,wsd()+84)<.3}
function pwZ(j,x){return j*PWS+(h2(j,6,wsd()+82)-.5)*700+90*Math.sin(x/1900+h2(j,7,wsd()+83)*6)}
function pwX(i,z){return i*PWS+(h2(i,9,wsd()+85)-.5)*700+90*Math.sin(z/1900+h2(i,10,wsd()+86)*6)}
function rowOK(x,z){return Math.max(Math.abs(x),Math.abs(z))>=TH+300&&!(townAt(x,z)&&TWd<.9)}
function rowD(x,z){if(!G9ON)return 1e9;var d=1e9,j0=Math.round(z/PWS),i0=Math.round(x/PWS);
 for(var j=j0-1;j<=j0+1;j++)if(pwOnZ(j))d=Math.min(d,Math.abs(z-pwZ(j,x)));for(var i=i0-1;i<=i0+1;i++)if(pwOnX(i))d=Math.min(d,Math.abs(x-pwX(i,z)));
 return d<60&&!rowOK(x,z)?1e9:d}
/* substations: on east-west lines, where the line crosses a north-south road, on the road's east side */
function subSpots(x,z){var out=[],j0=Math.round(z/PWS);for(var j=j0-1;j<=j0+1;j++){if(!pwOnZ(j))continue;KN8(x).forEach(function(k){if(qk(k)||h2(Math.round(k*4),j,wsd()+87)>.55)return;
  var zc=pwZ(j,lineBase(k,MIDX)),xc=RX8(k,zc);zc=pwZ(j,xc);xc=RX8(k,zc);if(!XL8(k,zc)||!rowOK(xc,zc))return;var sx=xc+22,sz=zc+26;out.push([sx,sz,xc,zc])})}return out}
function subNear(x,z){if(!G9ON)return false;var S=subSpots(x,z);for(var i=0;i<S.length;i++)if(Math.abs(x-S[i][0])<26&&z>S[i][1]-24&&z<S[i][1]+30)return true;return false}
var FA8=flatAt;flatAt=function(x,z){if(!FA8(x,z))return false;if(!G9ON)return true;return rvE(x,z)>=9&&rowD(x,z)>=15&&!subNear(x,z)&&!apAt(x,z,12)};
var CTR8=ctree;ctree=function(x,z,s,pine,solid){if(G9ON&&(rowD(x,z)<14||rvE(x,z)<1||apAt(x,z,4)))return;return CTR8(x,z,s,pine,solid)};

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

/* ---------- drawing: bridges, signs, towers, airports, docks, substations ---------- */
function g9Box(B,w,h,d,c,x,y,z,solid){B.add(w,h,d,c,x,y,z);if(solid)col(x,z,w,d)}
function apPieces(A){if(A.P)return A.P;var P=[],x0=A.x0,z0=A.z0,x1=A.x1,z1=A.z1,rz=z0+70,tz=z0+118,mx=(x0+x1)/2;
 function strip(xa,xb,z,w,c,y){for(var x=xa;x<xb;x+=32){var l=Math.min(32,xb-x);P.push([l,.06,w,c,x+l/2,y,z])}}
 strip(x0+44,x1-44,rz,30,0x3a3a3e,.07);strip(x0+60,x1-60,tz,14,0x4a4a4e,.07);
 for(var x=x0+60;x<x1-60;x+=30)P.push([14,.03,.8,0xf4f4f4,x,.11,rz]);
 [x0+50,x1-50].forEach(function(x){for(var q=-12;q<=12;q+=3)P.push([8,.03,1.2,0xf4f4f4,x,.11,rz+q])});
 [x0+66,x1-66].forEach(function(x){P.push([14,.06,48,0x4a4a4e,x,.07,(rz+tz)/2])});
 for(var x=mx-80;x<mx+80;x+=32)P.push([32,.06,44,0x9a9890,x+16,.075,z1-72]);
 for(var x=x0+44;x<=x1-44;x+=24){P.push([.4,.4,.4,0xf0e080,x,.3,rz-16,0,1]);P.push([.4,.4,.4,0xf0e080,x,.3,rz+16,0,1])}
 [[x0+160,0],[x0+192,1]].forEach(function(h){});
 P.push([4,18,4,0xd8d8d8,mx+120,9,z1-78,1]);P.push([8,3.4,8,0x5a6a7a,mx+120,19.7,z1-78,0,1]);P.push([9,.6,9,0x444444,mx+120,21.7,z1-78]);
 [[mx-30,z1-72],[mx+30,z1-70]].forEach(function(p,i){var c=i?0xe8e8f0:0xf4f4f4;P.push([2.4,2.4,16,c,p[0],2.2,p[1],1]);P.push([18,.3,3.2,c,p[0],2.2,p[1]+1]);P.push([.3,3,2.4,0xc03030,p[0],4.4,p[1]-7]);P.push([6,.3,1.6,c,p[0],3.2,p[1]-7]);
  [[-1.6,4],[1.6,4],[0,-5]].forEach(function(w){P.push([.4,1.2,.4,0x222222,p[0]+w[0],.6,p[1]+w[1]])})});
 P.push([.2,6,.2,0x888888,x1-60,3,rz-24]);P.push([.6,.6,2.4,0xf08030,x1-60,5.8,rz-24+1.4]);
 for(var x=x0;x<=x1;x+=8)[z0,z1].forEach(function(z){P.push([.15,2,.15,0x888888,x,1,z,0,0,1])});for(var z=z0;z<=z1;z+=8)[x0,x1].forEach(function(x){P.push([.15,2,.15,0x888888,x,1,z,0,0,1])});
 A.P=P;return P}
function rawRoadNear(x,z,m){var a=KN8(x),b=KN8(z);for(var i=0;i<a.length;i++)if(Math.abs(x-RX8(a[i],z))<m)return true;for(var i=0;i<b.length;i++)if(Math.abs(z-RZ8(b[i],x))<m)return true;return false}
function towerAt(B,x,z,ew){var h=gH(x,z),c=0x9a9ea4;[[-2,-2],[2,-2],[-2,2],[2,2]].forEach(function(o){B.add(.35,9,.35,c,x+o[0]*.7,h+4.5,z+o[1]*.7)});B.add(1.2,14,1.2,c,x,h+13,z);
 if(ew){B.add(.4,.5,11,c,x,h+17,z);B.add(.4,.5,8,c,x,h+20.5,z)}else{B.add(11,.5,.4,c,x,h+17,z);B.add(8,.5,.4,c,x,h+20.5,z)}B.add(.6,1.5,.6,c,x,h+21.5,z)}
function spanWires(B,a,b,ew){var ha=gH(a[0],a[1]),hb=gH(b[0],b[1]),N=8,offs=ew?[[0,-5,17],[0,5,17],[0,0,20.5]]:[[-5,0,17],[5,0,17],[0,0,20.5]];
 offs.forEach(function(o){for(var i=0;i<N;i++){var t=(i+.5)/N,x=a[0]+(b[0]-a[0])*t+o[0],z=a[1]+(b[1]-a[1])*t+o[1],y=ha+(hb-ha)*t+o[2]-.6-3*4*t*(1-t);
  if(ew)B.add(Math.abs(b[0]-a[0])/N+.2,.08,.08,0x333333,x,y,z);else B.add(.08,.08,Math.abs(b[1]-a[1])/N+.2,0x333333,x,y,z)}})}
function towerSpot(x,z){if(!rowOK(x,z)||rvE(x,z)<5||apAt(x,z,10)||(typeof trackAtXZ==="function"&&trackAtXZ(x,z)))return null;var t=[0,14,-14,28];
 for(var i=0;i<t.length;i++)if(roadDist(x+t[i],z)>=9)return t[i];return null}
var DC8=decorChunk;decorChunk=function(C,R){DC8(C,R);if(!G9ON)return;var x0=C.cx*CS,z0=C.cz*CS,x1=x0+CS,z1=z0+CS,B=WB;function inC(x,z){return x>=x0&&x<x1&&z>=z0&&z<z1}
 /* bridges: railings where a road crosses water */
 kNear(z0+CS/2).forEach(function(k){if(!zLineOn(k,x0+CS/2))return;for(var x=x0+1;x<x1;x+=2){var z=roadZk(k,x);if(z<z0-10||z>z1+10||!zLineOn(k,x))continue;if(rvE(x,z)<1){B.add(2.1,.9,.2,0xbcbcb4,x,.45,z-5.4);B.add(2.1,.9,.2,0xbcbcb4,x,.45,z+5.4);B.add(2.1,.5,10.4,0x8a8a84,x,-.2,z)}}});
 kNear(x0+CS/2).forEach(function(k){if(!xLineOn(k,z0+CS/2))return;for(var z=z0+1;z<z1;z+=2){var x=roadXk(k,z);if(x<x0-10||x>x1+10||!xLineOn(k,z))continue;if(rvE(x,z)<1){B.add(.2,.9,2.1,0xbcbcb4,x-5.4,.45,z);B.add(.2,.9,2.1,0xbcbcb4,x+5.4,.45,z);B.add(10.4,.5,2.1,0x8a8a84,x,-.2,z)}}});
 /* welcome signs where roads enter a town */
 kNear(z0+CS/2).forEach(function(k){if(qk(k))return;var pin=null;for(var x=x0-4;x<=x1;x+=4){if(!zLineOn(k,x)){pin=null;continue}var z=roadZk(k,x),tw=townAt(x,z),ins=!!tw&&TWd<.97;
   if(pin!==null&&ins!==pin&&inC(x,z)){var sx=ins?x:x-4,sz=roadZk(k,sx)+(ins?9:-9);B.add(.3,2.2,4.2,0x2f6a3a,sx,2.4,sz);GB.add(.32,.5,3.4,0xf0f0d0,sx,2.9,sz);B.add(.2,1.4,.2,0x555555,sx,.7,sz-1.6);B.add(.2,1.4,.2,0x555555,sx,.7,sz+1.6)}pin=ins}});
 kNear(x0+CS/2).forEach(function(k){if(qk(k))return;var pin=null;for(var z=z0-4;z<=z1;z+=4){if(!xLineOn(k,z)){pin=null;continue}var x=roadXk(k,z),tw=townAt(x,z),ins=!!tw&&TWd<.97;
   if(pin!==null&&ins!==pin&&inC(x,z)){var sz=ins?z:z-4,sx=roadXk(k,sz)+(ins?9:-9);B.add(4.2,2.2,.3,0x2f6a3a,sx,2.4,sz);GB.add(3.4,.5,.32,0xf0f0d0,sx,2.9,sz);B.add(.2,1.4,.2,0x555555,sx-1.6,.7,sz);B.add(.2,1.4,.2,0x555555,sx+1.6,.7,sz)}pin=ins}});
 /* downtown fills in: extra towers in the empty middles of city blocks (part of the skyline, not clients) */
 var cb=bio(x0+CS/2,z0+CS/2);if(cb.t==="city"){var tw=cb.town,core=tw?Math.max(0,1-cb.td):.5;for(var q=0;q<7;q++){var w=rr(12,20),d=rr(12,20),x=x0+w/2+2+RN()*(CS-w-4),z=z0+d/2+2+RN()*(CS-d-4),ok=true;
   [[x-w/2,z-d/2],[x+w/2,z-d/2],[x-w/2,z+d/2],[x+w/2,z+d/2],[x,z]].forEach(function(c){if(roadDist(c[0],c[1])<8||inRects(c[0],c[1],R,3)||rvE(c[0],c[1])<4)ok=false});if(!ok)continue;R.push([x-w/2,z-d/2,x+w/2,z+d/2]);
   var n=Math.max(3,Math.round(3+RN()*(3+2.6*WMS)*(.4+core))),H=n*3.2,cc=rpick([0xc9b99a,0xa9b7c2,0xd4a373,0x9aa38a,0xb0b0b8,0x8a9aa8]);if(boxHitsBuilding(x,z,w/2,d/2))continue;/* it would stand inside a building of the next area */g9Box(B,w,H,d,cc,x,H/2,z,true);
   for(var i=1;i<n;i++){var y=i*3.2+.4;GB.add(w*.84,1.2,.1,0xbfe3f5,x,y,z+d/2+.06);GB.add(w*.84,1.2,.1,0xbfe3f5,x,y,z-d/2-.06);GB.add(.1,1.2,d*.84,0xbfe3f5,x+w/2+.06,y,z);GB.add(.1,1.2,d*.84,0xbfe3f5,x-w/2-.06,y,z)}
   B.add(w*.5,1.4,d*.5,0x6a6a72,x,H+.7,z);if(n>16)B.add(.3,5,.3,0xcccccc,x,H+3.9,z)}}
 if(cb.t==="city")kNear(z0+CS/2).forEach(function(k){if(!zLineOn(k,x0+CS/2))return;for(var x=x0+6;x<x1;x+=12)[-8.5,8.5].forEach(function(o){var z=roadZk(k,x)+o;if(z<z0||z>=z1||inRects(x,z,R,.8)||roadDist(x,z)<7.5)return;
   B.add(1.6,.12,1.6,0x6a5a44,x,.08,z);if(RN()<.75)ctree(x,z,.55,false,true);else{B.add(1.4,.5,1.4,0x8a8478,x,.25,z);B.add(1,.6,1,0x4f8a3e,x,.7,z)}})});
 /* back alleys halfway between town streets: a narrow lane behind the houses and shops */
 if(cb.t==="city"||cb.t==="town")kNear(z0+CS/2).forEach(function(k){if(!zLineOn(k,x0+CS/2)||!zLineOn(k+.25,x0+CS/2))return;for(var x=x0+2;x<x1;x+=4){var z=(roadZk(k,x)+roadZk(k+.25,x))/2;if(z<z0||z>=z1||inRects(x,z,R,.4)||roadDist(x,z)<8||rvE(x,z)<3)continue;
   var y=gH(x,z);B.add(4.05,.06,3.6,cb.t==="city"?0x5c5c60:0x7d776c,x,y+.05,z);if(((x/4)|0)%9===0&&RN()<.5){B.add(.9,1.1,.7,0x2f5a2f,x,y+.6,z+2.4);B.add(.95,.08,.75,0x1f3a1f,x,y+1.18,z+2.4)}}});
 /* power-line towers every 128 m, wires to the next tower */
 var j0=Math.round((z0+CS/2)/PWS);for(var j=j0-1;j<=j0+1;j++){if(!pwOnZ(j))continue;for(var n=Math.floor(x0/128)-1;n*128<x1;n++){var xt=n*128+32,zt=pwZ(j,xt),o=towerSpot(xt,zt);if(o===null)continue;var a=[xt+o,pwZ(j,xt+o)];if(!inC(a[0],a[1]))continue;towerAt(B,a[0],a[1],true);
   var xn=xt+128,o2=towerSpot(xn,pwZ(j,xn));if(o2!==null)spanWires(B,a,[xn+o2,pwZ(j,xn+o2)],true)}}
 var i0=Math.round((x0+CS/2)/PWS);for(var i=i0-1;i<=i0+1;i++){if(!pwOnX(i))continue;for(var n=Math.floor(z0/128)-1;n*128<z1;n++){var zt=n*128+32,xt=pwX(i,zt);if(!rowOK(xt,zt)||rvE(xt,zt)<5||apAt(xt,zt,10))continue;var dz=0;
   if(roadDist(xt,zt)<9){dz=roadDist(xt,zt+14)>=9?14:roadDist(xt,zt-14)>=9?-14:null}if(dz===null)continue;var a=[pwX(i,zt+dz),zt+dz];if(!inC(a[0],a[1]))continue;towerAt(B,a[0],a[1],false);
   var zn=zt+128,xn=pwX(i,zn),d2=roadDist(xn,zn)<9?(roadDist(xn,zn+14)>=9?14:roadDist(xn,zn-14)>=9?-14:null):0;if(d2!==null&&rowOK(xn,zn)&&rvE(xn,zn)>=5&&!apAt(xn,zn,10))spanWires(B,a,[pwX(i,zn+d2),zn+d2],false)}}
 /* airports */
 var A=apCell(Math.floor(x0/APS),Math.floor(z0/APS));if(A&&A.x0<x1&&A.x1>x0&&A.z0<z1&&A.z1>z0)apPieces(A).forEach(function(p){if(!inC(p[4],p[6]))return;if(p[10]&&rawRoadNear(p[4],p[6],8))return;if(p[10]&&Math.abs(p[4]-A.tx)<14&&p[6]===A.z1)return;
   (p[8]?GB:B).add(p[0],p[1],p[2],p[3],p[4],p[5],p[6]);if(p[7])col(p[4],p[6],p[0],p[2])});
 /* city plazas: a little park around a fountain */
 C.lots.forEach(function(i){var L=LOTS[i];if((L.prop||"").split("~")[0]!=="plaza")return;var hd=PROP[L.prop].fl[1]/2;
  var fc=lw(L,0,hd+11);g9Box(B,5.2,.5,5.2,0xc8c0b0,fc[0],.25,fc[1],true);B.add(4.4,.12,4.4,0x4aa0d0,fc[0],.52,fc[1]);B.add(.8,1.6,.8,0xc8c0b0,fc[0],1.1,fc[1]);B.add(1.6,.2,1.6,0xc8c0b0,fc[0],1.9,fc[1]);
  [[0,hd+3,2,16],[-8,hd+11,14,2],[8,hd+11,14,2]].forEach(function(q){var p=lw(L,q[0],q[1]+(q[3]>2?5:0));B.add(q[2],.1,q[3],0xd8d0bc,p[0],.1,p[1])});
  [[-9,hd+6],[9,hd+6],[-9,hd+17],[9,hd+17],[-14,hd+11],[14,hd+11]].forEach(function(q,qi){var p=lw(L,q[0],q[1]);ctree(p[0],p[1],.7+.1*(qi%3),false,true)});
  [[-4,hd+7.5],[4,hd+7.5],[-4,hd+14.5],[4,hd+14.5]].forEach(function(q){var p=lw(L,q[0],q[1]);B.add(1.8,.45,.6,0x7a5a3a,p[0],.45,p[1]);B.add(.12,.4,.5,0x333333,p[0]-.8,.2,p[1]);B.add(.12,.4,.5,0x333333,p[0]+.8,.2,p[1])})});
 /* docks, launches and substations get their outside pieces */
 C.lots.forEach(function(i){var L=LOTS[i],k=(L.prop||"").split("~")[0];if(L.u&&L.ui>0)return;
  if(k==="dock"||k==="boatramp"||k==="baitshop"){var lk=nearLake(L.x,L.z);if(lk){var dx=lk[0]-L.x,dz=lk[1]-L.z,l=Math.hypot(dx,dz)||1;for(var s=0;s<18;s+=2){var px=lk[0]-dx/l*8+dx/l*s,pz=lk[1]-dz/l*8+dz/l*s;B.add(2.6,.2,2.6,0x8a6a4a,px,-.05,pz)}
    [[3,4],[-3,8],[3,12]].forEach(function(q,qi){if(k==="boatramp"&&qi)return;var bx=lk[0]-dx/l*8+dx/l*q[1]+dz/l*q[0],bz=lk[1]-dz/l*8+dz/l*q[1]-dx/l*q[0];B.add(1.8,.7,4.2,[0xf0f0f0,0x2f5d9a,0xc04040][qi],bx,-.15,bz);B.add(1.2,.7,1.4,0xdddddd,bx,.4,bz)})}}
  if(k==="substation"){var P=PROP[L.prop],hd=P.fl[1]/2;[-5,0,5].forEach(function(x){var p=lw(L,x,hd+9);g9Box(B,2.2,2.6,2,0x8a9098,p[0],1.3,p[1],1);B.add(.5,1,.5,0x6a7078,p[0],3,p[1])});
   var g1=lw(L,-8,hd+9),g2=lw(L,8,hd+9);B.add(.4,7,.4,0x9a9ea4,g1[0],3.5,g1[1]);B.add(.4,7,.4,0x9a9ea4,g2[0],3.5,g2[1]);var gm=lw(L,0,hd+9);B.add(16.4,.4,.4,0x9a9ea4,gm[0],7,gm[1]);
   var pad=lw(L,0,hd+10);B.add(24,.05,20,0x9a948a,pad[0],.06,pad[1]);
   for(var a=-12;a<=12;a+=3){[[a,-hd-2],[a,hd+21]].forEach(function(q){var p=lw(L,q[0],q[1]);B.add(.12,2.2,.12,0x777777,p[0],1.1,p[1])})}
   for(var zq=-hd-2;zq<=hd+21;zq+=3){[-12,12].forEach(function(xq){if(xq<0&&Math.abs(zq-(hd+10))<3)return;var p=lw(L,xq,zq);B.add(.12,2.2,.12,0x777777,p[0],1.1,p[1])})}
   B.add(7,.07,4,0xa89c86,L.x-15.5,.07,L.z+hd+10)}});
};

/* office towers: the taller the closer to downtown and the bigger the city size */
var BP8=buildProp;buildProp=function(key,x,z,f,wc,rc){var b=BP8(key,x,z,f,wc,rc),P=PROP[key];if(!P||(P.base||key)!=="skyscraper")return b;
 var tw=townAt(x,z),core=tw?Math.max(0,1-TWd):.3,n=Math.max(4,Math.round(4+h2(Math.round(x),Math.round(z),wsd()+77)*(4+3.2*WMS)*(.5+core))),W=P.fl[0]-.6,D=P.fl[1]-.6,H=n*3.2,y0=2.95,B=new Batch(),c=b.wc||0xa9b7c2;
 B.add(W,H,D,c,x,y0+H/2,z);/* windows hide with the tower when you walk in */for(var i=0;i<n;i++){var y=y0+1.6+i*3.2;B.add(W*.86,1.2,.1,0xa8cfe4,x,y,z+D/2+.06);B.add(W*.86,1.2,.1,0xa8cfe4,x,y,z-D/2-.06);B.add(.1,1.2,D*.86,0xa8cfe4,x+W/2+.06,y,z);B.add(.1,1.2,D*.86,0xa8cfe4,x-W/2-.06,y,z)}
 B.add(W*.6,2,D*.6,0x6a6a72,x,y0+H+1,z);if(n>14)B.add(.3,6,.3,0xcccccc,x,y0+H+5,z);B.mesh(b.Ro);b.r+=2;
 /* an elevator in the lobby goes to every floor */b.nf=n+1;b.tower=1;b.tw=W;b.td=D;var ex=x+(-W/2+1.6)*f,ez=z+(-D/2+1.6)*f;b.elev={x:ex,z:ez};
 var E=new Batch();E.add(2,2.5,.2,0x8a8f99,ex,1.25,ez-1*f);E.add(.9,2.1,.06,0xc9ccd0,ex,1.05,ez-.88*f);E.add(.3,.3,.06,0xffd24a,ex+.8,1.3,ez-.88*f);E.mesh(b.S);return b};

/* landfills are clients too */
var BD8=buildDumps;buildDumps=function(){BD8();if(GEN<9)return;DUMPS.forEach(function(d){placeLot("landfill",d.m[0]+8,d.m[1]-9,1,{name:d.n,t:"rural"})})};

/* boats on the rivers */
var BOATS=null,BOATT=0;
function boatTick(dt){if(!G9ON||mode==="title"||!pl){if(BOATS)BOATS.forEach(function(m){m.visible=false});return}
 if(!BOATS){BOATS=[];for(var q=0;q<5;q++){var g=new T.Group(),Bt=new Batch(),c=[0xf4f4f4,0xc04040,0x2f5d9a,0xe0c040,0x3a8a5a][q];Bt.add(2,.8,5.6,c,0,0,0);Bt.add(1.5,.9,1.8,0xeeeeee,0,.8,-.4);Bt.add(1.3,.5,.1,0x6a8aa8,0,1,.55);Bt.add(.5,.3,.6,0x333333,0,.3,-3);Bt.mesh(g);ROOT.add(g);BOATS.push(g)}}
 BOATT+=dt;var px=pl.position.x,pz=pl.position.z,i0=Math.round(px/RVS),ri=null;for(var i=i0-1;i<=i0+1;i++)if(rvOnX(i)&&Math.abs(px-rvX(i,pz))<500){ri=i;break}
 BOATS.forEach(function(m,q){if(ri===null){m.visible=false;return}var dir=q%2?-1:1,s=((q*150+BOATT*6*dir)%750+750)%750,base=Math.floor((pz-375)/750)*750,z=base+s,x=rvX(ri,z)+dir*3.5;
  if(rvE(x,z)>-3||roadDist(x,z)<12||Math.abs(z-pz)>380){m.visible=false;return}var x2=rvX(ri,z+dir)+dir*3.5;m.visible=true;m.position.set(x,-.25+Math.sin(BOATT*2+q)*.06,z);m.rotation.y=Math.atan2(x2-x,dir)})}
var CHT8=chunkTick;chunkTick=function(dt){CHT8(dt);boatTick(dt)};
