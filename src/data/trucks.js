/* Trucks: early-90s work trucks with made-up names.
   kg = payload (load limit). comps = storage compartments (slots). open:1 = an open bed: things can bounce out on a hard hit.
   tanks = spray tanks in gallons (one hose each). m = model: body style, length, width. lvl = company level needed. */
var TRUCKS={
 rancher:{n:"Rancher compact pickup",e:"🛻",price:2500,lvl:1,spd:15,kg:560,d:"A little 2WD starter pickup. Cheap and nimble, small bed.",
  comps:[{n:"Cab",s:2},{n:"Bed",s:6,open:1}],tanks:[],m:{b:"pickup",L:4.7,W:1.8,H:1.55,hood:1.25,cab:1.45}},
 h150:{n:"Hauler 150 pickup",e:"🛻",price:6500,lvl:1,spd:15.5,kg:820,d:"Full-size half-ton with a lockable crossover toolbox.",
  comps:[{n:"Cab",s:2},{n:"Crossover toolbox",s:3},{n:"Bed",s:8,open:1}],tanks:[],m:{b:"pickup",L:5.4,W:2,H:1.75,hood:1.45,cab:1.6,box:1}},
 van:{n:"Workhorse cargo van",e:"🚐",price:7000,lvl:2,spd:15,kg:1100,d:"Everything rides inside on shelves. Nothing falls out.",
  comps:[{n:"Cab",s:2},{n:"Driver-side shelves",s:6},{n:"Passenger-side shelves",s:6},{n:"Rear bins",s:4}],tanks:[],m:{b:"van",L:5.5,W:2.05,H:2.3,hood:1}},
 h250:{n:"Hauler 250 service truck",e:"🛻",price:11000,lvl:3,spd:15,kg:1300,d:"Three-quarter ton with a utility body: cabinets down both sides.",
  comps:[{n:"Cab",s:2},{n:"Left cabinets",s:4},{n:"Right cabinets",s:4},{n:"Bed",s:6,open:1}],tanks:[],m:{b:"util",L:5.8,W:2.05,H:1.85,hood:1.5,cab:1.6}},
 h350:{n:"Hauler 350 dually sprayer",e:"🛻",price:16000,lvl:4,spd:14.5,kg:1900,d:"One-ton dually with cabinets and a 100-gallon skid sprayer and hose reel.",
  comps:[{n:"Cab",s:2},{n:"Left cabinets",s:5},{n:"Right cabinets",s:5},{n:"Bed",s:6,open:1}],tanks:[100],hose:30,m:{b:"util",L:6.2,W:2.25,H:1.9,hood:1.55,cab:1.6,dual:1}},
 h450:{n:"Hauler 450 sprayer",e:"🚛",price:23000,lvl:5,spd:14,kg:2700,d:"Bigger cabinets and a 200-gallon skid tank.",
  comps:[{n:"Cab",s:2},{n:"Left cabinets",s:6},{n:"Right cabinets",s:6},{n:"Bed",s:6,open:1}],tanks:[200],hose:35,m:{b:"util",L:6.8,W:2.3,H:2,hood:1.6,cab:1.65,dual:1}},
 cabover:{n:"Kato cabover spray truck",e:"🚚",price:36000,lvl:5,spd:12.5,kg:4500,d:"Flat-nose cabover with 3 tanks and 3 hose reels for 3 different mixes, plus closed compartments that keep everything put.",
  comps:[{n:"Cab",s:2},{n:"Left compartments",s:6},{n:"Right compartments",s:6},{n:"Rear locker (spares & bait stations)",s:8}],tanks:[200,100,100],hose:45,m:{b:"cabover",L:6.6,W:2.1,H:2.4}},
 h550:{n:"Hauler 550 sprayer",e:"🚛",price:30000,lvl:6,spd:13.5,kg:3500,d:"Heavy-duty with big cabinets and a 300-gallon tank.",
  comps:[{n:"Cab",s:2},{n:"Left cabinets",s:8},{n:"Right cabinets",s:8},{n:"Bed",s:8,open:1}],tanks:[300],hose:40,m:{b:"util",L:7.2,W:2.35,H:2.1,hood:1.7,cab:1.7,dual:1}},
 h650:{n:"Hauler 650 stake-bed sprayer",e:"🚛",price:42000,lvl:8,spd:12.5,kg:6000,d:"Medium-duty flatbed with two tanks (300 + 200 gal), two hoses and underbody toolboxes.",
  comps:[{n:"Cab",s:2},{n:"Left toolboxes",s:6},{n:"Right toolboxes",s:6},{n:"Stake deck",s:12,open:1}],tanks:[300,200],hose:45,m:{b:"stake",L:8.2,W:2.45,H:2.3,hood:1.9,cab:1.8,dual:1}}};
/* old saves: the old 4 trucks become the closest new one */
var TRUCK_OLD={pickup:"rancher",sport:"h150",box:"h450"};
var PAINT=[0xffffff,0x2f7d32,0xd9534f,0x3b6ea5,0xf2a900,0x333333],CLRS=[0xe8dcc0,0xd9a5a5,0xa5c6d9,0xb7d9a5,0xf0d58a,0xcfcfcf];
/* weight of one container by form (kg) */
var FORMKG={liquid:4,gran:11.5,bait:.6,dust:.6,aero:.6,foam:.6,trap:1.2,device:3,fog:13,steam:9},TOOLKG=1.5,GALKG=3.8;

/* crew cabs: every conventional truck seats four (driver + 3 riding along). The extra row makes the truck a little longer; the bed stays the same. */
(function(){for(var k in TRUCKS){var M=TRUCKS[k].m;if(M&&M.cab&&!M.crew){M.cab+=.75;M.L+=.75;M.crew=1}}})();
var SEATS=4;
