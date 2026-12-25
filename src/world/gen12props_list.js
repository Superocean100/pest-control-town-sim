/* The new properties (split from gen12props.js, loads after it) */
/* ---------- the new properties ---------- */
function NB(k,n,e,price,W,D,yd,svc,sites,more){var o={n:n,e:e,price:price,buy:Math.round(price*28/100)*100,fl:[W,D],yd:yd,pave:1,rock:1,svc:svc,sites:sites};for(var q in more||{})o[q]=more[q];NP(k,o)}
var SV_FOOD=["pest","rodent","bird","rock","outdoor","snow"],SV_SHOP=["pest","rodent","rock","bird","snow"],SV_CARE=["pest","rodent","bedbug","rock","lawn","snow","outdoor"],
 SV_IND=["pest","rodent","bird","rock","veg","snow"],SV_FARM=["pest","rodent","bird","outdoor","wild","veg","mow","snow"];
function out4(a,b,c,d){return [["Foundation",0,0,a],["Dumpster",0,0,b],["Front entry",0,0,c],["Back lot",0,0,d]]}
/* outside spots are placed on the walls/yard of whatever size the lot rolls (x,z are fractions of the half-size; >1 = outside) */
function OS(W,D,list){return list.map(function(s){return [s[0],s[1]*W/2,s[2]*D/2,s[3]]})}
var NEW12=[
 ["coffee","Coffee shop","☕",220,12,8,8,SV_FOOD,[["Patio",0,1.6,"ant wasp yellowjacket fly"],["Dumpster",0,-1.6,"rodent fly yellowjacket"],["Foundation",1.12,0,"termite ant"]],["Daily Grind","Bean There","Common Cup","Steam Roasters","The Perk"]],
 ["bakery","Bakery","🥐",230,12,9,8,SV_FOOD,[["Dumpster",0,-1.6,"rodent fly"],["Flour storage",-1.12,-.5,"pantry rodent"],["Front window",0,1.25,"fly ant"]],["Rise & Shine Bakery","Golden Crust","Flour Power","Sweet Loaf"]],
 ["pizzeria","Pizzeria","🍕",230,13,9,8,SV_FOOD,[["Dumpster",0,-1.6,"rodent fly yellowjacket"],["Grease bin",.8,-1.4,"rodent roach"],["Foundation",1.12,0,"termite ant"]],["Tony's Pizza","Slice Palace","Brick Oven Co.","Pie Hole"]],
 ["taqueria","Taqueria","🌮",210,11,8,8,SV_FOOD,[["Dumpster",0,-1.6,"rodent fly"],["Patio",0,1.6,"fly wasp"],["Foundation",1.12,0,"ant termite"]],["Taco Loco","El Fuego","La Esquina","Casa Verde"]],
 ["icecream","Ice cream parlor","🍦",200,9,7,9,SV_FOOD,[["Walk-up window",0,1.5,"yellowjacket wasp ant fly"],["Picnic tables",.9,1.8,"yellowjacket ant"],["Dumpster",0,-1.6,"rodent fly"]],["Scoops","Frosty's","Twin Cones","Sweet Spot Creamery"]],
 ["laundromat","Laundromat","🧺",190,12,9,7,SV_SHOP,[["Dryer vents",-1.12,0,"rodent wasp"],["Foundation",1.12,0,"ant termite"],["Back door",0,-1.2,"roach cricket"]],["Suds City","Spin Cycle","Bubbles Laundry","Fresh Fold"]],
 ["barber","Barber shop","💈",160,8,7,7,SV_SHOP,[["Foundation",1.12,0,"ant spider"],["Back door",0,-1.2,"roach cricket"]],["Sharp Cuts","Main Street Barber","Clip Joint","The Chair"]],
 ["salon","Hair salon","💇",180,10,8,7,SV_SHOP,[["Foundation",1.12,0,"ant spider"],["Back door",0,-1.2,"roach drainfly"]],["Shear Bliss","Mane Street","Curl Up & Dye","Glow Studio"]],
 ["pharmacy","Pharmacy","💊",260,16,11,10,SV_SHOP,[["Loading door",0,-1.2,"rodent roach"],["Drive-thru",1.15,.3,"wasp ant"],["Foundation",-1.12,0,"termite ant"]],["Corner Drug","CareMart Pharmacy","Main St. Apothecary","WellRx"]],
 ["florist","Florist","💐",170,9,7,8,SV_SHOP,[["Planters",0,1.5,"aphid ant bedweed"],["Back door",0,-1.2,"fruitfly roach"]],["Petal Pushers","Bloom Room","Stem & Vine","Daisy Chain"]],
 ["petstore","Pet store","🐠",220,14,10,8,SV_SHOP,[["Loading door",0,-1.2,"rodent roach"],["Foundation",1.12,0,"ant termite"]],["Paws & Claws","Fish & Friends","Pet Pantry","Feathers & Fins"]],
 ["vet","Vet clinic","🐾",240,13,9,10,SV_CARE,[["Dog run",1.3,0,"flea tick fly"],["Foundation",-1.12,0,"termite ant"],["Dumpster",0,-1.6,"rodent fly"]],["Happy Tails Vet","Four Paws Clinic","Valley Animal Hospital","Pet Care Center"]],
 ["dentist","Dental office","🦷",220,12,9,10,SV_CARE,[["Foundation",1.12,0,"ant termite"],["Shrub beds",0,1.4,"bedweed ant"]],["Bright Smiles Dental","Family Dentistry","Pearl Dental","Gentle Care Dental"]],
 ["bank","Bank","🏦",280,14,10,11,SV_CARE,[["Drive-thru",1.25,0,"wasp ant pigeon"],["Shrub beds",0,1.4,"bedweed bedgrass"],["Foundation",-1.12,0,"termite ant"]],["First Community Bank","Main Street Savings","Heritage Trust","Prairie Credit Union"]],
 ["bookstore","Bookstore","📚",190,12,9,7,SV_SHOP,[["Foundation",1.12,0,"ant termite"],["Back door",0,-1.2,"silverfish roach"]],["Page Turner","Dog-Eared Books","Chapter One","Book Nook"]],
 ["brewery","Brewpub","🍺",260,16,11,10,SV_FOOD,[["Beer garden",0,1.6,"yellowjacket fly ant"],["Spent grain bin",-1.1,-1.4,"rodent fly"],["Dumpster",.8,-1.6,"rodent fly"]],["Hop Valley Brewing","Copper Kettle","Barrel House","Two Rivers Brew Co."]],
 ["gym","Fitness gym","🏋️",230,18,12,10,SV_SHOP,[["Foundation",1.1,0,"ant termite"],["Dumpster",0,-1.6,"rodent fly"]],["Iron Works Gym","Peak Fitness","Flex Zone","Anytime Strong"]],
 ["cinema","Movie theater","🎬",320,19,13,10,SV_FOOD,[["Marquee",0,1.2,"pigeon spider"],["Dumpster",0,-1.4,"rodent fly roach"],["Foundation",1.08,0,"termite ant"]],["Starlight Cinema","Grand Theater","Reel Palace","Bijou 8"]],
 ["bowling","Bowling alley","🎳",300,19,13,10,SV_FOOD,[["Dumpster",0,-1.4,"rodent fly roach"],["Foundation",1.08,0,"termite ant"]],["Lucky Strike Lanes","Pin Palace","Spare Time","Kingpin Bowl"]],
 ["tattoo","Tattoo parlor","🖋️",160,8,7,6,SV_SHOP,[["Back door",0,-1.2,"roach cricket"]],["Ink Well","Iron Rose Tattoo","Black Anchor","Second Skin"]],
 ["thrift","Thrift store","🛍️",200,16,11,9,SV_SHOP.concat(["bedbug"]),[["Donation drop",1.2,-.5,"rodent roach bed"],["Loading door",0,-1.2,"rodent roach"]],["Second Chance","Hidden Treasures","Good Finds","Thrifty Nickel"]],
 ["furnstore","Furniture store","🛋️",260,20,14,10,SV_SHOP.concat(["bedbug"]),[["Loading dock",0,-1.2,"rodent bed roach"],["Foundation",1.1,0,"termite ant"]],["Comfort Home","Oak & Linen","Sofa City","Hearth Furniture"]],
 ["hardware","Hardware store","🔨",250,18,13,12,SV_SHOP,[["Garden yard",1.3,0,"ant bedweed spider"],["Loading dock",0,-1.2,"rodent pigeon"]],["Ace-High Hardware","Nuts & Bolts","Handy Supply","True Grit Hardware"]],
 ["nursing","Nursing home","🧓",340,18,12,10,SV_CARE.concat(["bird"]),[["Courtyard",0,1.4,"ant mosquito bedweed"],["Kitchen dock",-.8,-1.3,"rodent fly roach"],["Foundation",1.08,0,"termite ant"]],["Golden Years Home","Maple Grove Care","Sunset Manor","Willow Creek Living"]],
 ["funeral","Funeral home","⚱️",240,15,10,10,SV_CARE,[["Garage",1.2,-.6,"spider rodent"],["Shrub beds",0,1.4,"bedweed bedgrass"]],["Peaceful Rest","Hillside Chapel","Evergreen Memorial","Harmon & Sons"]],
 ["shelter","Animal shelter","🐶",230,16,11,12,SV_CARE,[["Dog runs",1.3,0,"flea tick fly"],["Dumpster",0,-1.6,"rodent fly"]],["Second Chance Shelter","Furry Friends Rescue","County Animal Shelter","Safe Haven Pets"]],
 ["commcenter","Community center","🏛️",260,18,13,14,["pest","rodent","bird","rock","lawn","outdoor","snow","mow"],[["Playground",1.3,.6,"yellowjacket ant wasp"],["Kitchen door",-.8,-1.3,"rodent roach"]],["Riverside Community Center","Town Rec Center","Oak Hall","Civic Center"]],
 ["museum","Museum","🖼️",300,18,12,10,["pest","rodent","bird","rock","lawn","snow","termite"],[["Front steps",0,1.2,"pigeon spider"],["Foundation",1.08,0,"termite powderpost"]],["County History Museum","Art Museum","Science Center","Heritage Hall"]],
 ["busdepot","Bus depot","🚌",260,18,12,10,SV_IND,[["Bus lot",1.3,0,"pigeon sparrow crackweed"],["Shelter",0,1.3,"wasp spider"]],["Transit Center","Bus Depot","Metro Garage","Coach Station"]],
 ["trainstation","Train station","🚉",300,18,10,10,SV_IND.concat(["lawn"]),[["Platform",0,-1.4,"pigeon starling crackweed"],["Rail ballast",.9,-1.8,"gravelweed vines"],["Foundation",1.08,0,"termite ant"]],["Union Station","Depot Street Station","Central Rail","Old Line Depot"]],
 ["recycling","Recycling center","♻️",260,18,12,10,SV_IND,[["Bale yard",1.3,0,"rodent fly yellowjacket"],["Gravel lot",0,-1.5,"gravelweed crackweed"]],["County Recycling","Green Cycle","Re-Use Center","Clean Sweep Recycling"]],
 ["carwash","Car wash","🚿",180,12,8,10,["pest","rodent","bird","rock","veg","snow"],[["Vacuum stations",1.3,0,"wasp ant"],["Drain pit",0,-1.3,"drainfly roach"],["Lot cracks",-1.2,1.3,"crackweed"]],["Sparkle Car Wash","Splash Zone","Bubble Bath Auto","Quick Shine"]],
 ["distcenter","Distribution center","🏭",380,22,14,10,SV_IND,[["Truck docks",0,-1.2,"rodent pigeon sparrow"],["Fence line",1.2,1.2,"fenceweed vines"],["Lot edges",-1.1,1.3,"crackweed gravelweed"]],["Midway Distribution","Crossroads Logistics","Summit Freight","Prairie Supply Hub"]],
 ["coldstore","Cold storage","🧊",320,18,12,10,SV_IND,[["Truck docks",0,-1.2,"rodent pigeon"],["Fence line",1.2,1.2,"fenceweed"]],["Polar Cold Storage","Arctic Warehouse","FreezeLine","Glacier Logistics"]],
 ["lumberyard","Lumber yard","🪵",270,20,13,16,SV_IND.concat(["termite"]),[["Lumber racks",1.3,0,"termite carpant carpbee"],["Gravel yard",0,-1.5,"gravelweed vines"]],["Timber Mart","Big Pine Lumber","Two-by-Four Supply","Hometown Lumber"]],
 ["gardencenter","Garden center","🌱",240,16,11,16,["pest","rodent","rock","outdoor","lawn","tree","veg"],[["Greenhouse",1.3,0,"aphid scale fly"],["Nursery rows",0,1.5,"aphid bagworm bedweed"],["Mulch bins",-1.2,-1.2,"termite ant"]],["Green Thumb","Bloomfield Nursery","Garden Gate","Sunny Acres Garden"]]];
var FARM12=[
 ["farmstand","Farm stand","🍓",160,9,7,10,SV_FARM,[["Produce tables",0,1.4,"fruitfly yellowjacket fly"],["Pumpkin patch",1.3,0,"vole mole"]],["Sweet Corn Stand","Berry Patch Market","Red Barn Produce","Country Cupboard"]],
 ["dairy","Dairy farm","🐄",340,22,14,20,SV_FARM,[["Manure pit",1.3,-1,"fly"],["Feed bunk",-1.3,0,"rodent fly starling"],["Pasture fence",0,1.6,"fenceweed thistle"]],["Clover Hill Dairy","Holstein Acres","Meadowbrook Dairy","Pine Creek Farm"]],
 ["poultry","Poultry farm","🐔",300,26,10,18,SV_FARM,[["Litter shed",1.2,-1,"fly rodent"],["Feed bins",-1.2,-1,"rodent pantry starling"],["House eaves",0,1.3,"wasp sparrow"]],["Sunny Side Eggs","Feather Ridge","Henhouse Farm","Golden Egg Poultry"]],
 ["hogfarm","Hog farm","🐖",300,24,12,18,SV_FARM,[["Manure lagoon",1.3,-1.2,"fly mosquito"],["Feed bins",-1.2,-1,"rodent starling"]],["Hog Heaven Farm","Mud Creek Swine","Big Oak Pork","Prairie Pig Co."]],
 ["grainelev","Grain elevator","🌾",320,14,14,16,SV_FARM,[["Grain spill",1.3,0,"rodent pantry pigeon"],["Scale lot",0,1.4,"gravelweed crackweed"],["Bin bases",-1.3,-1,"rodent sparrow"]],["County Co-op Elevator","Prairie Grain","Harvest Elevator","Farmers Union Grain"]],
 ["stable","Horse stable","🐴",280,18,12,18,SV_FARM,[["Paddock",1.3,0,"fly mosquito tick"],["Manure pile",-1.2,-1.2,"fly"],["Arena fence",0,1.6,"fenceweed thistle"]],["Whispering Pines Stable","Blue Ribbon Equestrian","Saddle Up Ranch","Willow Run Stables"]],
 ["packshed","Produce packing shed","📦",260,20,12,14,SV_FARM,[["Cull pile",1.3,-.8,"fruitfly fly rodent"],["Loading dock",0,-1.2,"rodent pigeon"]],["Valley Pack House","Orchard Pack Co.","Fresh Field Packers","Sunrise Produce"]]];
var WC12={coffee:[0x8a5a3a,0xd8c8a8],bakery:[0xf0d8b0,0xe8b0a0],pizzeria:[0xc84a3a,0xe8dcc0],taqueria:[0xe8a040,0x48a090],icecream:[0xf4c0d0,0xb0e0f0],laundromat:[0x8ac0e0,0xe8e8e8],barber:[0xd8d8d8,0x2a4a8a],
 salon:[0xe8c0d8,0xf0f0f0],pharmacy:[0xf0f0f0,0xc8d8e8],florist:[0xd0e8c0,0xf0d0e0],petstore:[0x60a0d0,0xf0e0a0],vet:[0xe8e0d0,0xa8c8a0],dentist:[0xe8f0f4,0xc8d8e0],bank:[0xd8d0c0,0xc8b89a],
 bookstore:[0x6a3a2a,0xd8c8a8],brewery:[0x8a4a2a,0x5a4a3a],gym:[0x5a5a60,0xc03030],cinema:[0x3a2a4a,0xd8c8a0],bowling:[0x2a4a8a,0xd8d8d8],tattoo:[0x2a2a2a,0x6a2a2a],thrift:[0xd8c060,0xa8c0a0],
 furnstore:[0xc8b8a0,0x8a9aaa],hardware:[0xc03a2a,0xe8d8c0],nursing:[0xe8dcc8,0xd8d0b8],funeral:[0xe8e4dc,0xc8c0b0],shelter:[0xd8c8a0,0x8ab0c8],commcenter:[0xc8b89a,0xa89880],museum:[0xe8e0d0,0xd8d0c0],
 busdepot:[0xa8a8a8,0x4a6a8a],trainstation:[0x9a5a3a,0xc8b8a0],recycling:[0x5a8a5a,0xa8a8a8],carwash:[0x40a0d0,0xf0f0f0],distcenter:[0xc8c8c8,0xb0b8c0],coldstore:[0xe8eef2,0xb8c8d8],
 lumberyard:[0x9a7a5a,0xc8a878],gardencenter:[0x7ab06a,0xe8e0c0],farmstand:[0xb03a2a,0xd8c8a0],dairy:[0xb03a2a,0xe8e8e8],poultry:[0xd8d8d0,0xc8c0b0],hogfarm:[0xb8a890,0xb03a2a],grainelev:[0xc8c8c8,0xa8a8a8],
 stable:[0x8a4a2a,0xd8c8a8],packshed:[0xa8a8a0,0x8a9a7a]};
NEW12.concat(FARM12).forEach(function(d){var W=d[4],D=d[5];NB(d[0],d[1],d[2],d[3],W,D,d[6],d[7].filter(function(v){return typeof SVC==="undefined"||SVC[v]}),OS(W,D,d[8]));
 NAMES[d[0]]=d[9];WALLC[d[0]]=WC12[d[0]]||[0xd8d0c0];ROOFC[d[0]]=FARM12.indexOf(d)>=0?[0x8a3a2a,0x5a5a5a]:[0x4a4a52,0x5a4a3a,0x3a4a5a]});
if(typeof PE!=="undefined")NEW12.concat(FARM12).forEach(function(d){PROP[d[0]].sites.forEach(function(st){st[3]=st[3].split(" ").filter(function(p){return PE[p]}).join(" ")||"spider"})});
for(var rk2 in R12)R12[rk2][0]=R12[rk2][0].split(" ").filter(function(p){return typeof PE==="undefined"||PE[p]}).join(" ")||"spider";
var K12=NEW12.concat(FARM12).map(function(d){return d[0]});

