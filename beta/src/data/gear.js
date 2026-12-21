/* Tools, clothing, equipment, company properties (bases) and truck problems. */

/* Tools sit in your hotbar / pockets like products. You have 2 hands: a tool on your hotbar that is NOT in your main hand is held in your other hand.
   A two-handed product (spreader, mister, steamer) leaves no hand free, so tools do nothing while you hold one. */
var TOOLS={
flash:{n:"Flashlight",e:"🔦",d:"Lights up the ground at night. You can't inspect in the dark without a light.",price:25,lvl:1},
lens:{n:"Inspection mirror",e:"🔍",d:"Inspect from twice as far away.",price:45,lvl:1},
meter:{n:"Moisture meter",e:"📟",d:"Termites, carpenter ants and wood pests 30% faster.",price:90,lvl:2},
uv:{n:"UV scorpion light",e:"🟣",d:"Scorpions, spiders and crickets 30% faster. Works as a light at night.",price:70,lvl:2},
pole:{n:"Extension pole",e:"🪝",d:"Wasp, hornet and bird jobs 30% faster.",price:60,lvl:2},
snare:{n:"Animal catch pole",e:"➰",d:"Wildlife jobs 30% faster.",price:85,lvl:4}};
var TK=Object.keys(TOOLS);

/* Clothing. pk = pockets, hot = extra hotbar slots, full = covers the top too (jumpsuits). */
var CLOTH={
tee:{s:"top",n:"T-shirt",e:"👕",pk:0,price:0,c:0x3b6ea5,d:"No pockets."},
work:{s:"top",n:"Work shirt",e:"👔",pk:2,price:40,c:0x6a7a4a,d:"2 chest pockets."},
vest:{s:"top",n:"Tool vest",e:"🦺",pk:4,price:90,c:0x8a6a3a,lvl:2,d:"4 pockets."},
hivis:{s:"top",n:"Hi-vis vest",e:"🦺",pk:3,price:60,c:0xd8e020,d:"3 pockets. Customers like it: +2 satisfaction per job."},
jeans:{s:"legs",n:"Jeans",e:"👖",pk:2,price:0,c:0x2a3a5a,d:"2 pockets."},
wpants:{s:"legs",n:"Work pants",e:"👖",pk:3,price:50,c:0x5a4a3a,d:"3 pockets."},
cargo:{s:"legs",n:"Cargo pants",e:"👖",pk:5,price:80,c:0x6a6a4a,d:"5 pockets."},
jump:{s:"legs",n:"Jumpsuit",e:"🥼",pk:8,price:150,c:0x2f7d32,full:1,lvl:2,d:"8 pockets. Covers your shirt."},
cover:{s:"legs",n:"Pro coveralls",e:"🥼",pk:11,price:300,c:0x2a4a7a,full:1,lvl:4,d:"11 pockets. Covers your shirt."},
nobelt:{s:"belt",n:"No belt",e:"➖",hot:0,price:0,d:"Just your 2 hands."},
clip:{s:"belt",n:"Clip belt",e:"🪢",hot:1,price:40,c:0x5a5a5a,d:"+1 hotbar slot."},
util:{s:"belt",n:"Utility belt",e:"🧰",hot:2,price:100,c:0x7a5230,d:"+2 hotbar slots."},
tbelt:{s:"belt",n:"Tool belt",e:"🧰",hot:3,price:180,c:0x6a4a2a,lvl:2,d:"+3 hotbar slots."},
pbelt:{s:"belt",n:"Pro tool belt",e:"🧰",hot:4,price:300,c:0x3a2a1a,lvl:3,d:"+4 hotbar slots."},
rig:{s:"belt",n:"Master rig belt",e:"🎖️",hot:5,price:500,c:0x1a1a1a,lvl:5,d:"+5 hotbar slots."},
noback:{s:"back",n:"No backpack",e:"➖",pk:0,price:0,d:""},
pack:{s:"back",n:"Day pack",e:"🎒",pk:4,price:100,c:0x3a5a8a,d:"+4 pockets."},
ppack:{s:"back",n:"Pro technician pack",e:"🎒",pk:8,price:260,c:0x8a2a2a,lvl:3,d:"+8 pockets."},
cap:{s:"head",n:"Company cap",e:"🧢",price:0,c:0xffffff,d:""},
lamp:{s:"head",n:"Headlamp",e:"🔦",price:70,c:0x333333,light:1,d:"Hands-free light at night."},
veil:{s:"head",n:"Bee veil hat",e:"👒",price:60,c:0xf0f0e0,d:"Wasps, hornets, yellowjackets and bees 40% faster.",bonus:{wasp:.4,hornet:.4,yellowjacket:.4,carpbee:.4}},
resp:{s:"head",n:"Respirator",e:"😷",price:90,c:0x888888,lvl:2,d:"Dusts, foggers and steam 25% faster.",fx:{dust:.25,fog:.25,steam:.25}},
sneak:{s:"feet",n:"Sneakers",e:"👟",price:0,spd:0,d:""},
boots:{s:"feet",n:"Work boots",e:"🥾",price:120,spd:.25,d:"Walk 25% faster."},
rubber:{s:"feet",n:"Rubber boots",e:"🥾",price:80,spd:.1,d:"Walk 10% faster. Lawn and rock bed spots 20% faster.",lawn:.2}};
var CSLOT={top:"Shirt",legs:"Pants",belt:"Belt",back:"Back",head:"Head",feet:"Feet"};

/* Equipment store */
var EQUIP={pow:{n:"Power sprayer rig",e:"⚡",d:"Treat 40% faster with every product.",c:350,max:1,lvl:1},
 hose:{n:"Hose reel upgrade",e:"🌀",d:"Lawn and rock bed zones 30% faster.",c:280,max:1,lvl:2},
 gps:{n:"Route planner tablet",e:"📲",d:"Your techs each handle 1 more stop per day.",c:900,max:1,lvl:4}};
/* Per-truck upgrades bought at the Equipment store (applied to the truck parked nearest) */
var TUPG={shelf:{n:"Truck shelving",e:"🗄️",d:"+8 storage slots in this truck.",c:250}};

/* Company properties. You always have the rented HQ office; buy bases for more garage space and storage shelves. */
var BASES=[
{n:"Small shop",e:"🏠",price:6000,lvl:2,gar:2,sl:30,fl:[11,10]},
{n:"Warehouse",e:"🏬",price:15000,lvl:4,gar:3,sl:60,fl:[15,12]},
{n:"Company compound",e:"🏭",price:35000,lvl:6,gar:4,sl:100,fl:[19,14]}];
var HQ_PARK=3,HQ_SLOTS=16;/* the HQ lot parks 3 trucks, and the office has a 16-slot storage closet */

/* Truck problems. g = mini-game. cost = what the dealer's mechanic charges. */
var TPROB={
flat:{n:"Flat tire",e:"🛞",g:"seq",cost:120,t:"A tire is flat. Loosen the lug nuts in a star pattern."},
batt:{n:"Dead battery",e:"🔋",g:"cables",cost:150,t:"It won't start. Hook up the jumper cables in the right order."},
heat:{n:"Overheating",e:"🌡️",g:"fill",cost:180,t:"The engine is overheating. Top off the coolant, but don't overfill."},
pump:{n:"Clogged sprayer pump",e:"🧯",g:"mash",cost:140,t:"The sprayer line is clogged. Pump it clear, fast!"},
oil:{n:"Oil leak",e:"🛢️",g:"timing",cost:200,t:"The drain plug is loose. Tighten it right on the mark."},
belt:{n:"Squealing belt",e:"⚙️",g:"timing",cost:160,t:"The serpentine belt slipped. Seat it when the pulley lines up."}};
var TPK=Object.keys(TPROB);
