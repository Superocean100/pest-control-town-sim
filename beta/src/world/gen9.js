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

