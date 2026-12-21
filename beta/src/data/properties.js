/* Property types. Local coordinates: the front door faces +z.
   fl=[width,depth] gap=door width wc/rc/fc=wall/roof/floor color iw=interior walls bx=furniture
   yd=front yard depth  lawn/rock/drive/pave = what the front yard has  svc = services this kind of customer can buy
   sites=[name,x,z,"pests that can live here"] (relative to the building centre) */
var PROP={
shack:{n:"Shack",e:"🏚️",price:90,buy:1500,fl:[11,9],gap:2.6,fc:0x8a7a62,wc:0xb89f7a,rc:0x6d6d6d,iw:[],yd:7,lawn:1,drive:0,
 svc:["pest","termite","rodent","lawn","outdoor","bedbug","wild","bird"],bx:[[-3,-2.5,2,.8,1,0x8a8f99]],
 sites:[["Kitchen",-3,-1.5,"roach ant rodent silverfish"],["Bedroom",2.5,-1.5,"bed roach flea"],["Foundation",5.9,0,"termite scorpion"],["Junk pile",0,-6,"rodent ant scorpion spider"]]},
house:{n:"House",e:"🏠",price:150,buy:3500,fl:[16,12],gap:3,fc:0xb98b5a,wc:0xe8dcc0,rc:0x9b4a3a,chim:1,iw:[[0,-2.5,.4,7]],yd:9,lawn:1,rock:1,drive:1,
 svc:["pest","termite","rodent","lawn","rock","outdoor","bedbug","wild","bird"],
 bx:[[-5.5,-5,3,.9,1.6,0x8a8f99],[5,-4.6,2.4,.7,2.6,0xd8d0e8],[-4,3,2.6,.7,1.2,0x6b4f3a]],
 sites:[["Kitchen",-4,-3.5,"roach ant rodent silverfish"],["Bedroom",4,-3.5,"bed roach flea spider"],["Bathroom",4,2,"silverfish roach"],["East foundation",8.9,-1,"termite scorpion"],
  ["West foundation",-8.9,2.5,"termite ant"],["Front eave",-5.5,6.9,"spider wasp"],["Back yard",5,-8.5,"ant rodent wasp flea scorpion"]]},
mansion:{n:"Mansion",e:"🏰",price:420,buy:14000,fl:[22,16],gap:3.4,fc:0xc9b79a,wc:0xf2efe6,rc:0x3a4a6a,chim:1,iw:[[-3,-4,.4,8],[6,1,10,.4]],yd:13,lawn:1,rock:1,drive:1,pool:1,
 svc:["pest","termite","rodent","lawn","rock","outdoor","bedbug","wild","bird"],
 bx:[[-8,-6.5,3.5,1,1.6,0x9aa0a8],[7,-5,3,.8,3,0xd8d0e8],[-7,4,3,.8,1.6,0x6b4f3a],[5,5,4,.9,1.6,0x5b6b8a]],
 sites:[["Kitchen",-8,-4.5,"roach ant silverfish"],["Master bedroom",7,-3.5,"bed spider flea"],["Wine cellar",-7,4,"rodent roach spider silverfish"],["Pool deck",-6,11,"ant wasp scorpion"],
  ["East foundation",11.9,0,"termite scorpion"],["Front eave",8,8.9,"spider wasp"],["Garage",-10,-6.5,"rodent scorpion spider"]]},
restaurant:{n:"Restaurant",e:"🍽️",price:300,buy:7000,fl:[20,12],gap:5,fc:0xa9a9a0,wc:0xe6c9a8,rc:0x8a3b3b,iw:[[-4,-1,12,.4]],yd:8,rock:1,pave:1,
 svc:["pest","termite","rodent","rock","bird"],
 bx:[[-6,-4,5,1,1.2,0x9aa0a8],[6,-3.5,3,1.6,2,0x8b6b3a],[-4,3.5,2,.8,1.4,0x8b5a2b],[5,3.5,2,.8,1.4,0x8b5a2b]],
 sites:[["Kitchen line",-6,-2.8,"roach ant rodent"],["Storeroom",7,-4,"rodent roach silverfish"],["Dining booth",-4,2,"roach ant"],["Dining patio",5,2,"ant spider"],
  ["Dumpster",-3,-8.5,"rodent roach wasp"],["Front eave",-7,6.9,"spider wasp"],["Foundation",10.9,0,"termite"]]},
warehouse:{n:"Warehouse",e:"🏭",price:450,buy:9000,fl:[24,16],gap:6,fc:0x8d8d86,wc:0xb9bcc0,rc:0x55585c,iw:[],yd:8,lawn:1,
 svc:["pest","termite","rodent","lawn","bird","wild"],
 bx:[[-6,-3,9,2.2,1.4,0x9a6a3a],[6,-3,9,2.2,1.4,0x9a6a3a],[-6,2.5,9,2.2,1.4,0x9a6a3a],[6,2.5,9,2.2,1.4,0x9a6a3a]],
 sites:[["Loading dock",0,-6.8,"rodent spider"],["Rack aisle",0,0,"rodent roach"],["West racks",-6,5,"rodent roach spider"],["Break room",-10,-6,"roach ant silverfish"],
  ["Office corner",10,-6,"roach ant"],["Dock eave",-6,8.9,"wasp spider"],["Foundation",12.9,4,"termite"]]},
mall:{n:"Mall",e:"🛍️",fl:[46,26],gap:7,fc:0xc8c4b8,wc:0xd8d4ea,rc:0x6a5a8a,iw:[[-11.5,-8,.4,10],[0,-8,.4,10],[11.5,-8,.4,10]],bx:[],yd:12,pave:1,
 units:[{n:"food",t:"Food court",dx:-17.25,sc:0xe0533d,price:280,buy:6000,svc:["pest","rodent","bird"],sites:[["Kitchen line",-18,-10,"roach ant rodent"],["Fryer station",-15,-6,"roach rodent"],["Dumpster",-17,-15.5,"rodent roach"]]},
 {n:"pet",t:"Pet store",dx:-5.75,sc:0x4aa3ff,price:240,buy:5000,svc:["pest","rodent"],sites:[["Cage wall",-6,-10,"rodent roach spider flea"],["Feed storage",-3,-6,"rodent ant"]]},
 {n:"grocery",t:"Grocery",dx:5.75,sc:0x6fcf74,price:320,buy:7000,svc:["pest","rodent"],sites:[["Produce aisle",6,-9,"ant roach rodent"],["Stockroom",9,-6,"rodent roach silverfish"]]},
 {n:"clothing",t:"Clothing",dx:17.25,sc:0xf2a900,price:200,buy:4500,svc:["pest","rodent","bedbug"],sites:[["Fitting rooms",17,-9,"spider bed"],["Stockroom",20,-6,"spider roach rodent silverfish"]]}]},
hq:{n:"HQ",e:"🏢",sign:0x3b6ea5,fl:[22,14],gap:3.4,fc:0xb8b2a2,wc:0xc9d6e6,rc:0x3b6ea5,iw:[],bx:[[-6,-4,4,1,1.4,0x9a6a3a],[6,-4,4,1,1.4,0x9a6a3a]],yd:20,pave:1,sites:[]},
supply:{n:"Supply store",e:"🧪",sign:0x8a5cc0,fl:[20,14],gap:3.4,fc:0xb8b2a2,wc:0xd9c8ec,rc:0x8a5cc0,iw:[],
 bx:[[-6.5,-5.4,5,2.2,1.1,0x6a6e74],[0,-5.4,5,2.2,1.1,0x6a6e74],[6.5,-5.4,5,2.2,1.1,0x6a6e74],[-6.5,-1.2,5,2.2,1.1,0x6a6e74],[6.5,-1.2,5,2.2,1.1,0x6a6e74],[-8.6,3.6,1.2,2.2,4,0x6a6e74],[6,4.2,4,1.1,1,0x8a5a3a]],yd:10,pave:1,sites:[]}};
/* Random wall / roof colors so streets don't look copy-pasted */
var WALLC={shack:[0xb89f7a,0xa89070,0xc4b08a,0x9a8a74],house:[0xe8dcc0,0xd9c6a5,0xc9d6e6,0xe6d0d0,0xd6e2c8,0xf0e6c8],mansion:[0xf2efe6,0xe8e0d0,0xdcd6e8],
restaurant:[0xe6c9a8,0xd9b8b8,0xc8d8c0],warehouse:[0xb9bcc0,0xa8b0a0,0xc0b8a8],mall:[0xd8d4ea],hq:[0xc9d6e6],supply:[0xd9c8ec]};
var ROOFC={shack:[0x6d6d6d,0x7a5a4a],house:[0x9b4a3a,0x4a5a6a,0x5a4a3a,0x3a5a4a,0x6a6a6a],mansion:[0x3a4a6a,0x2a2a3a,0x5a3a3a],restaurant:[0x8a3b3b,0x3b5a8a],
warehouse:[0x55585c,0x6a5a4a],mall:[0x6a5a8a],hq:[0x3b6ea5],supply:[0x8a5cc0]};
var NAMES={shack:["Rivera","Smith","Dunn","Kowalski","Baker","Hughes","Moreno"],house:["Alvarez","Chen","Johnson","Patel","Okafor","Nguyen","Garcia","Kim","Murphy","Rossi","Haddad","Silva"],
mansion:["Whitfield","Hartley","Beaumont","Sterling","Ashford","Vanderberg"],
restaurant:["Luigi’s","Taco Loco","Blue Fork","Pho Real","Smokehouse 9","Golden Wok","Sunny Diner","Bistro Lumen"],
warehouse:["Delta Logistics","Pioneer Freight","Acme Storage","Northgate Supply","Ironside Depot"],
food:["Burger Barn","Noodle Hut","Pretzel Pal"],pet:["Paws & Claws","Fish Tank Fun"],grocery:["FreshMart","Corner Grocer"],clothing:["Thread & Co","Sole Mates"]};
