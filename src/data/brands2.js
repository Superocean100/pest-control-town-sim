/* b-1.0: every brand gets a full early-90s line, compact pickup to medium-duty, and a 4th brand (Tokara, Japanese import style).
   All names are made up. Each brand has its own feel:
   Halstead: balanced. Chevrel: quick and light, Grizzly medium-duties. Ramsey: heavy payloads, slower, Brute medium-duties.
   Tokara: small cabovers, the most reliable trucks (fewer breakdowns), less payload. */
BRANDS.tokara={n:"Tokara Motor",e:"⛩️",store:"Tokara dealer",c:0xb02a2a};
addTruckType("c4500",{br:"chevrel",n:"Chevrel Grizzly 4500 sprayer",e:"🚛",price:24500,lvl:5,spd:14.5,kg:2800,d:"Square-nosed medium-duty with a 220-gallon tank. Quickest truck in its class.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:6},{n:"Right cabinets",s:6},{n:"Bed",s:6,open:1}],tanks:[220],hose:35,m:{b:"util",L:6.9,W:2.3,H:2.05,hood:1.7,cab:1.65,dual:1,gr:"crate"}});
addTruckType("c5500",{br:"chevrel",n:"Chevrel Grizzly 5500 sprayer",e:"🚛",price:31500,lvl:6,spd:14,kg:3400,d:"Big cabinets, 300-gallon tank and a longer hose reel.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:8},{n:"Right cabinets",s:8},{n:"Bed",s:7,open:1}],tanks:[300],hose:45,m:{b:"util",L:7.3,W:2.35,H:2.15,hood:1.8,cab:1.7,dual:1,gr:"crate"}});
addTruckType("c6500",{br:"chevrel",n:"Chevrel Grizzly 6500 stake-bed",e:"🚛",price:44000,lvl:8,spd:13,kg:5800,d:"Medium-duty stake bed with two tanks (300 + 200 gal) and two hoses.",
 comps:[{n:"Cab",s:2},{n:"Left toolboxes",s:6},{n:"Right toolboxes",s:6},{n:"Stake deck",s:12,open:1}],tanks:[300,200],hose:45,m:{b:"stake",L:8.2,W:2.45,H:2.3,hood:1.95,cab:1.8,dual:1,gr:"crate"}});
addTruckType("r4500",{br:"ramsey",n:"Ramsey 4500 diesel chassis cab",e:"🚛",price:26000,lvl:5,spd:13,kg:3300,d:"Turbo diesel with heavy springs and a 260-gallon tank.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:7},{n:"Right cabinets",s:7},{n:"Bed",s:7,open:1}],tanks:[260],hose:40,m:{b:"util",L:7,W:2.35,H:2.1,hood:1.8,cab:1.7,dual:1,gr:"cross"}});
addTruckType("r5500",{br:"ramsey",n:"Ramsey 5500 diesel sprayer",e:"🚛",price:34000,lvl:6,spd:12.5,kg:4300,d:"Carries more than any other 5500: 350-gallon tank and deep cabinets.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:9},{n:"Right cabinets",s:9},{n:"Bed",s:8,open:1}],tanks:[350],hose:45,m:{b:"util",L:7.4,W:2.4,H:2.2,hood:1.85,cab:1.75,dual:1,gr:"cross"}});
addTruckType("r6500",{br:"ramsey",n:"Ramsey Brute 6500 stake-bed",e:"🚛",price:47000,lvl:8,spd:12,kg:7000,d:"The heaviest hauler: stake deck, two tanks (350 + 250 gal) and two hoses.",
 comps:[{n:"Cab",s:2},{n:"Left toolboxes",s:7},{n:"Right toolboxes",s:7},{n:"Stake deck",s:13,open:1}],tanks:[350,250],hose:50,m:{b:"stake",L:8.4,W:2.5,H:2.35,hood:2,cab:1.8,dual:1,gr:"cross"}});
addTruckType("t_hilo",{br:"tokara",rel:.55,n:"Tokara Hilo compact",e:"🛻",price:2700,lvl:1,spd:14.5,kg:560,d:"The little truck that never quits. Breaks down far less than any other compact.",
 comps:[{n:"Cab",s:2},{n:"Bed",s:6,open:1}],tanks:[],m:{b:"pickup",L:4.7,W:1.8,H:1.6,hood:1.25,cab:1.45,gr:"tok"}});
addTruckType("t_t100",{br:"tokara",rel:.6,n:"Tokara T-100 half-ton",e:"🛻",price:6900,lvl:1,spd:15,kg:760,d:"Roomy half-ton with a lockable toolbox. Very reliable.",
 comps:[{n:"Cab",s:2},{n:"Crossover toolbox",s:3},{n:"Bed",s:7,open:1}],tanks:[],m:{b:"pickup",L:5.3,W:1.95,H:1.75,hood:1.4,cab:1.6,box:1,gr:"tok"}});
addTruckType("t_s2500",{br:"tokara",rel:.6,n:"Tokara Stoutline 2500 service",e:"🛻",price:12200,lvl:3,spd:14.5,kg:1150,d:"Utility body with a 50-gallon skid and reel. Rarely sees the mechanic.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:4},{n:"Right cabinets",s:4},{n:"Bed",s:5,open:1}],tanks:[50],hose:25,m:{b:"util",L:5.8,W:2.05,H:1.85,hood:1.5,cab:1.6,gr:"tok"}});
addTruckType("t_s3500",{br:"tokara",rel:.6,n:"Tokara Stoutline 3500 dually",e:"🛻",price:18000,lvl:4,spd:14.5,kg:1700,d:"One-ton dually with a 130-gallon tank.",
 comps:[{n:"Cab",s:2},{n:"Left cabinets",s:5},{n:"Right cabinets",s:5},{n:"Bed",s:5,open:1}],tanks:[130],hose:35,m:{b:"util",L:6.2,W:2.25,H:1.9,hood:1.55,cab:1.6,dual:1,gr:"tok"}});
addTruckType("t_d4500",{br:"tokara",rel:.65,n:"Tokara Dyno 4500 cabover",e:"🚚",price:25500,lvl:5,spd:13.5,kg:2600,d:"Short flat-nose cabover that turns tight in town. Two tanks (150 + 50 gal), closed lockers.",
 comps:[{n:"Cab",s:2},{n:"Left lockers",s:6},{n:"Right lockers",s:6},{n:"Rear locker",s:5}],tanks:[150,50],hose:40,m:{b:"cabover",L:6,W:2.05,H:2.3}});
addTruckType("t_d5500",{br:"tokara",rel:.65,n:"Tokara Dyno 5500 cabover sprayer",e:"🚚",price:33000,lvl:6,spd:13,kg:3300,d:"Three tanks (200 + 100 + 50 gal), three reels, closed lockers.",
 comps:[{n:"Cab",s:2},{n:"Left lockers",s:7},{n:"Right lockers",s:7},{n:"Rear locker",s:6}],tanks:[200,100,50],hose:45,m:{b:"cabover",L:6.6,W:2.15,H:2.4}});
addTruckType("t_d6500",{br:"tokara",rel:.7,n:"Tokara Dyno 6500 tanker",e:"🚚",price:45500,lvl:8,spd:12.5,kg:5600,d:"Big cabover tanker: three tanks (350 + 200 + 150 gal), three reels and lockers all round.",
 comps:[{n:"Cab",s:2},{n:"Left lockers",s:7},{n:"Right lockers",s:7},{n:"Rear locker",s:7}],tanks:[350,200,150],hose:50,m:{b:"cabover",L:7.4,W:2.3,H:2.5}});
/* more paint colours (added to the end so saved colours keep their number) */
PAINT.push(0x7a1f2a,0x1f6f6f,0xc8b08a,0xb8bcc0,0x1f2f5a,0x2f4a2a,0xe0701f,0x6a4a2a,0x9a3fb0,0xf4e4b0);
var PAINTN=["White","Green","Red","Blue","Yellow","Black","Maroon","Teal","Tan","Silver","Navy","Forest","Orange","Brown","Purple","Cream"];
