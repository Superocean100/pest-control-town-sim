/* Truck brands, early 90s, made-up names. Halstead is the original dealer (Rancher, Hauler, Workhorse).
   Chevrel: quicker, lighter trucks with a crate grille and square quad lamps; also sells Kato cabovers
   (like the Isuzu-built cabovers Chevy dealers sold). Ramsey: big-rig crosshair grille, heavy payloads, slower;
   also sells the Jepson Wrangle and Gladius. */
var BRANDS={halstead:{n:"Halstead Motors",e:"🚚",store:"Truck dealer",c:0x2a5a9a},chevrel:{n:"Chevrel",e:"🏁",store:"Chevrel dealer",c:0xc8a020},ramsey:{n:"Ramsey Trucks",e:"🐏",store:"Ramsey dealer",c:0x8a2a2a}};
["rancher","h150","van","h250","h350","h450","h550","h650"].forEach(function(k){TRUCKS[k].br="halstead"});TRUCKS.cabover.br="chevrel";
function addTruckType(k,o){var m=o.m;if(m.cab&&!m.crew){m.cab+=.75;m.L+=.75;m.crew=1}TRUCKS[k]=o}
addTruckType("c10",{br:"chevrel",n:"Chevrel S10-Scout compact",e:"🛻",price:2800,lvl:1,spd:16,kg:520,d:"Light and quick little pickup.",
 comps:[{n:"Cab",s:2},{n:"Bed",s:6,open:1}],tanks:[],m:{b:"pickup",L:4.6,W:1.8,H:1.55,hood:1.2,cab:1.45,gr:"crate"}});
addTruckType("c1500",{br:"chevrel",n:"Chevrel C1500 Silverline",e:"🛻",price:6800,lvl:1,spd:16.5,kg:780,d:"Square-body half-ton. Fast on the highway, lockable toolbox.",
 comps:[{n:"Cab",s:2},{n:"Crossover toolbox",s:3},{n:"Bed",s:8,open:1}],tanks:[],m:{b:"pickup",L:5.4,W:2,H:1.75,hood:1.45,cab:1.6,box:1,gr:"crate"}});
addTruckType("c2500",{br:"chevrel",n:"Chevrel K2500 service truck",e:"🛻",price:11800,lvl:3,spd:16,kg:1250,d:"4×4 utility body with a 50-gallon skid and reel.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:4},{n:"Right cabinets",s:4},{n:"Bed",s:5,open:1}],tanks:[50],hose:25,m:{b:"util",L:5.8,W:2.05,H:1.85,hood:1.5,cab:1.6,gr:"crate"}});
addTruckType("c3500",{br:"chevrel",n:"Chevrel C3500 dually sprayer",e:"🛻",price:17500,lvl:4,spd:15.5,kg:1800,d:"Fast one-ton dually, 150-gallon tank.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:5},{n:"Right cabinets",s:5},{n:"Bed",s:5,open:1}],tanks:[150],hose:35,m:{b:"util",L:6.2,W:2.25,H:1.9,hood:1.55,cab:1.6,dual:1,gr:"crate"}});
addTruckType("tincan",{br:"chevrel",n:"Kato tin-can tanker",e:"🚚",price:48000,lvl:7,spd:12,kg:6800,d:"Cabover with big round tanks laid sideways across the deck (400 + 300 + 200 gal), 3 reels, and closed lockers underneath.",
 comps:[{n:"Cab",s:2},{n:"Left lockers",s:6},{n:"Right lockers",s:6},{n:"Rear locker",s:6}],tanks:[400,300,200],hose:50,m:{b:"cabover",L:7.4,W:2.3,H:2.5,tin:1}});
addTruckType("dakar",{br:"ramsey",n:"Ramsey Dakar compact",e:"🛻",price:3200,lvl:1,spd:14.5,kg:680,d:"Tough little V6 pickup, carries more than other compacts.",
 comps:[{n:"Cab",s:2},{n:"Bed",s:7,open:1}],tanks:[],m:{b:"pickup",L:4.9,W:1.85,H:1.6,hood:1.3,cab:1.45,gr:"cross"}});
addTruckType("r1500",{br:"ramsey",n:"Ramsey 1500 Workhorse",e:"🛻",price:7200,lvl:2,spd:14.5,kg:950,d:"Big-rig grille, heavy-duty springs.",
 comps:[{n:"Cab",s:2},{n:"Crossover toolbox",s:3},{n:"Bed",s:9,open:1}],tanks:[],m:{b:"pickup",L:5.5,W:2.05,H:1.8,hood:1.55,cab:1.6,box:1,gr:"cross"}});
addTruckType("r2500",{br:"ramsey",n:"Ramsey 2500 diesel service",e:"🛻",price:13500,lvl:3,spd:14,kg:1600,d:"Turbo diesel utility truck, 80-gallon skid.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:5},{n:"Right cabinets",s:5},{n:"Bed",s:6,open:1}],tanks:[80],hose:30,m:{b:"util",L:6,W:2.1,H:1.9,hood:1.65,cab:1.6,gr:"cross"}});
addTruckType("r3500",{br:"ramsey",n:"Ramsey 3500 diesel dually",e:"🚛",price:21000,lvl:5,spd:13.5,kg:2600,d:"Hauls the most of any pickup: 250-gallon tank.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:6},{n:"Right cabinets",s:6},{n:"Bed",s:6,open:1}],tanks:[250],hose:40,m:{b:"util",L:6.6,W:2.3,H:2,hood:1.7,cab:1.65,dual:1,gr:"cross"}});
addTruckType("wrangle",{br:"ramsey",n:"Jepson Wrangle 4×4",e:"🚙",price:5200,lvl:2,spd:15,kg:420,tow:1.3,d:"Short 4×4 with a soft top and a 25-gallon spray rig in the back. Goes anywhere, tows well.",
 comps:[{n:"Cab",s:2},{n:"Rear cargo",s:5}],tanks:[25],hose:20,m:{b:"jeep",L:3.9,W:1.8,H:1.85}});
addTruckType("gladius",{br:"ramsey",n:"Jepson Gladius pickup",e:"🛻",price:9800,lvl:3,spd:15,kg:700,tow:1.5,d:"Jeep-style crew-cab pickup with a 50-gallon skid and the best towing in its class.",
 comps:[{n:"Cab",s:2},{n:"Bed",s:5,open:1}],tanks:[50],hose:25,m:{b:"jeep",L:5.3,W:1.85,H:1.85,bed:1}});
TRUCKS.h650.br="halstead";
