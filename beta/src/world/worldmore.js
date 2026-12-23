/* Always-endless worlds: more biomes and property types, shops you discover as you explore.
   What spawns where follows the rural-to-urban transect used by town planners: wild woods and mountains
   (rare log cabins and lodges), rural land (farms, ranches, orchards, wineries, roadside motels and diners),
   suburbs (mostly homes with the odd small store), and city centres (apartments, offices, hotels, strip malls). */
NP("cabin",{n:"Log cabin",e:"🛖",price:170,buy:4200,fl:[10,8],yd:10,lawn:1,chim:1,svc:["pest","rodent","wild","outdoor","termite","tree","bird"],
 sites:sites4(10,8,["Kitchen","ant rodent roach"],["Loft","spider bed rodent"],["Porch","wasp spider ant"],["Woodpile","termite carpant spider"])});
NP("lodge",{n:"Mountain lodge",e:"🏔️",price:380,buy:14000,fl:[18,12],yd:12,lawn:1,chim:1,svc:["pest","rodent","wild","bedbug","termite","bird","tree"],
 sites:sites4(18,12,["Dining hall","roach ant rodent fly"],["Guest rooms","bed spider flea"],["Boot room","spider cricket rodent"],["Deck","wasp spider ant"])});
NP("orchard",{n:"Orchard",e:"🍎",price:260,buy:8000,fl:[12,9],yd:18,lawn:1,drive:1,svc:["pest","rodent","outdoor","wild","tree","bird","lawn"],
 sites:sites4(12,9,["Packing shed","rodent fly pantry"],["Cider press","fly fruitfly wasp"],["Farm store","ant roach"],["Tree rows","wasp stinkbug"])});
NP("winery",{n:"Winery",e:"🍇",price:320,buy:12000,fl:[16,10],yd:16,lawn:1,rock:1,drive:1,svc:["pest","rodent","outdoor","tree","bird","lawn","rock"],
 sites:sites4(16,10,["Tasting room","fruitfly ant fly"],["Barrel cellar","spider silverfish rodent"],["Kitchen","roach ant rodent"],["Patio","wasp ant spider"])});
NP("motel",{n:"Roadside motel",e:"🛏️",price:300,buy:9500,fl:[20,9],yd:9,pave:1,rock:1,svc:["pest","rodent","bedbug","roach","bird","rock"],
 sites:sites4(20,9,["Room 4","bed roach spider"],["Room 9","bed flea roach"],["Laundry","silverfish roach"],["Ice machine","ant roach fly"])});
NP("diner",{n:"Diner",e:"🍔",price:230,buy:6500,fl:[13,8],yd:9,pave:1,rock:1,svc:["pest","rodent","bird","rock"],
 sites:sites4(13,8,["Kitchen","roach fly rodent"],["Walk-in","rodent fruitfly"],["Counter","ant roach fly"],["Dumpster","rodent fly wasp"])});
NP("autoshop",{n:"Auto repair shop",e:"🔧",price:190,buy:7000,fl:[14,10],yd:9,pave:1,rock:1,svc:["pest","rodent","bird","rock","outdoor"],
 sites:sites4(14,10,["Service bays","spider cricket rodent"],["Waiting room","ant roach"],["Parts room","rodent spider silverfish"],["Back lot","wasp rodent spider"])});
NP("storage",{n:"Self storage",e:"🔐",price:280,buy:11000,fl:[20,10],yd:9,pave:1,rock:1,svc:["pest","rodent","bird","rock"],
 sites:sites4(20,10,["Row A units","rodent spider roach"],["Row C units","rodent silverfish spider"],["Office","ant roach"],["Fence line","wasp rodent"])});
NP("stripmall",{n:"Strip mall",e:"🏬",price:450,buy:18000,fl:[24,10],yd:11,pave:1,rock:1,svc:["pest","rodent","bird","rock","bedbug"],
 sites:sites4(24,10,["Pizza place","roach fly rodent"],["Nail salon","ant roach"],["Laundromat","silverfish roach"],["Service alley","rodent fly wasp"])});
WALLC.cabin=[0x8a5a34,0x7a4e2c,0x9a6a40];ROOFC.cabin=[0x4a3a2a,0x3a4a3a];WALLC.lodge=[0x7a5030,0x8a6040];ROOFC.lodge=[0x3a3a3a,0x4a3a2a];
WALLC.orchard=[0xc04040,0xe8dcc0];WALLC.winery=[0xe8d8b8,0xc8b090];ROOFC.winery=[0x9b4a3a];WALLC.motel=[0xf0e0b0,0xe0f0f0,0xf0c8c0];WALLC.diner=[0xe0e8f0,0xf0d0d0];ROOFC.diner=[0xc0262a,0x2a5a9a];
WALLC.autoshop=[0xd8d8d0,0xc8d0d8];WALLC.storage=[0xe8e8e0];ROOFC.storage=[0xd0602a,0x2a6ab0];WALLC.stripmall=[0xd8ccb8,0xc8c0b0];
["orchard","motel","autoshop","stripmall"].forEach(function(k){ROOFC[k]=ROOFC[k]||[0x5a5a62,0x7a4a3a]});
NAMES.cabin=["Pine Hollow Cabin","Bear Creek Cabin","Hidden Ridge Cabin","Old Mill Cabin","Timberline Cabin"];NAMES.lodge=["Summit Lodge","Elk Ridge Lodge","Cedar Peak Lodge"];
NAMES.orchard=["Applewood Orchard","Hillside Orchard","Sweet Branch Orchard"];NAMES.winery=["Stone Vine Winery","Ridgecrest Cellars","Willow Bend Vineyard"];
NAMES.motel=["Starlite Motel","Route 9 Motor Inn","Pines Motel","Desert Rose Motel"];NAMES.diner=["Blue Plate Diner","Mel's Grill","Sunrise Diner","Route 66 Eats"];
NAMES.autoshop=["Joe's Auto","Quick Lube & Tire","Main St. Garage"];NAMES.storage=["Store-It-All","SafeBox Storage","U-Keep Storage"];NAMES.stripmall=["Oak Plaza","Pinecrest Center","Market Square"];
/* city centres: a rare biome where the suburb noise runs very high */
var BIO0=bio;bio=function(x,z){var b=BIO0(x,z);if(GEN>=6&&b.t==="suburb"&&Math.max(Math.abs(x),Math.abs(z))>=TH+110){var sr=fbm(x/420,z/420,wsd()+4);if(sr>.79)b.t="city"}return b};
BIOE.city="🏙️";BIOC.city="#8a8a86";
var CWT6=JSON.parse(JSON.stringify(CWT));CWT6.city={apartment:4,office:2.5,hotel:1,grocery:1,stripmall:1.4,diner:.8,gasstation:.6,townhome:1.6,storage:.4,church:.3,school:.3,hospital:.15,library:.2};CPROB.city=1;
CWT6.suburb.diner=.25;CWT6.suburb.autoshop=.25;CWT6.suburb.stripmall=.2;CWT6.suburb.storage=.15;CWT6.suburb.grocery=.15;CWT6.suburb.school=.12;
CWT6.rural.orchard=.8;CWT6.rural.winery=.4;CWT6.rural.motel=.3;CWT6.rural.diner=.3;CWT6.rural.autoshop=.25;CWT6.rural.storage=.15;
CWT6.forest.cabin=1.6;CWT6.forest.lodge=.15;CWT6.lake.cabin=.8;CWT6.lake.lodge=.3;
/* shops you find while exploring: a chunk now and then fronts a supply outlet, workwear, equipment, truck dealer or realtor */
var FOUNDK=["supply","equip","apparel","dealer","dealer2","dealer3","realty"],FOUNDK8=FOUNDK.concat(["dealer4"]);
function chunkShop(cx,cz){if(GEN<6)return null;var b=bio(cx*CS+CS/2,cz*CS+CS/2);if(["suburb","city","rural"].indexOf(b.t)<0)return null;
 if(Math.max(Math.abs(cx*CS),Math.abs(cz*CS))<TH+200)return null;if(h2(cx,cz,wsd()+41)>.04)return null;var FK=GEN>=8?FOUNDK8:FOUNDK;return FK[Math.floor(h2(cx,cz,wsd()+43)*FK.length)]}
FOUNDK8.forEach(function(k){var P=PROP[k];if(!P)return;if(!WALLC[k])WALLC[k]=[P.wc||0xd8d8d0];if(!ROOFC[k])ROOFC[k]=[P.rc||0x5a5a62];if(!NAMES[k])NAMES[k]=[P.n]});
