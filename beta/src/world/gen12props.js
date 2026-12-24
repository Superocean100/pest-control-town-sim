/* World version 12: more businesses, public buildings and farms, with real business rooms and furniture.
   Every one of these (and the older businesses) gets a fresh layout per lot: its size, room order and furniture are rolled
   from the chunk's seeded random numbers, so no two are quite alike but each rebuilds the same way every time.
   Versions 1-11 never pick these properties and keep their old room names. */

/* ---------- furniture pieces for businesses ---------- */
(function(){var F=FURN,SS=0xc8ccd0,DK=0x3a3a40;
 F.booth=function(c){return{w:1.8,d:1.6,p:[[0,-.55,1.8,.45,.5,c.f,0],[0,-.75,1.8,.6,.12,c.f,.45],[0,.55,1.8,.45,.5,c.f,0],[0,.75,1.8,.6,.12,c.f,.45],[0,0,1.5,.05,.6,0xd8d4c8,.72],[0,0,.15,.72,.15,0x555555,0]]}};
 F.cafe=function(c){return{w:1.5,d:.8,p:[[0,0,.7,.05,.7,c.w,.72],[0,0,.1,.72,.1,0x444444,0],[-.58,0,.38,.45,.38,c.f,0],[.58,0,.38,.45,.38,c.f,0]]}};
 F.register=function(c){return{w:1.6,d:.7,p:[[0,0,1.6,.95,.7,c.w,0],[0,0,1.64,.05,.74,0xd8d4c8,.95],[.35,0,.45,.3,.4,0x333333,1],[.35,-.1,.4,.25,.05,0x40e0d0,1.3]]}};
 F.display=function(c){return{w:1.6,d:.7,p:[[0,0,1.6,.85,.7,c.w,0],[0,0,1.58,.45,.68,0xbfe6f0,.85],[-.4,0,.3,.12,.3,0xe0b070,.9],[.3,0,.3,.12,.3,0xd06a8a,.9]]}};
 F.rack=function(c){var p=[[0,0,1.8,1.7,.55,c.m,0]];[.2,.75,1.3].forEach(function(y,i){p.push([0,.02,1.7,.3,.45,[0xd05050,0x4a8ad0,0xe0b030,0x50a050][(i+c.w)%4],y])});return{w:1.8,d:.6,p:p}};
 F.cooler=function(){return{w:1.4,d:.75,p:[[0,0,1.4,2,.75,0xd8dcdf,0],[0,.37,1.3,1.6,.02,0xa8d8f0,.25]]}};
 F.espresso=function(c){return{w:1.6,d:.65,p:[[0,0,1.6,.9,.65,c.w,0],[0,0,1.64,.05,.69,0x2a2a2a,.9],[-.35,0,.55,.45,.45,SS,.95],[.4,0,.3,.35,.3,0x6a4a2a,.95]]}};
 F.oven=function(){return{w:1.4,d:1,p:[[0,0,1.4,1.5,1,SS,0],[0,.5,1.2,.4,.02,0x222222,.5],[0,.5,1.2,.4,.02,0x222222,1]]}};
 F.styling=function(c){return{w:.9,d:.9,p:[[0,0,.3,.45,.3,0x333333,0],[0,0,.7,.15,.6,c.f,.45],[0,-.3,.7,.6,.12,c.f,.55],[0,-.42,.8,1,.04,0xcfe6ef,.9]]}};
 F.exam=function(){return{w:1,d:2,p:[[0,0,.8,.7,1.9,0xd8d8d8,0],[0,0,.75,.1,1.85,0x5a8ac8,.7],[0,-.8,.75,.3,.3,0x5a8ac8,.8]]}};
 F.kennel=function(){return{w:1.6,d:.8,p:[[0,0,1.6,.8,.8,0x9aa0a8,0],[0,0,1.6,.8,.8,0x9aa0a8,.85],[-.4,.38,.6,.6,.02,0x333333,.1],[.4,.38,.6,.6,.02,0x333333,.95]]}};
 F.teller=function(c){return{w:2.2,d:.7,p:[[0,0,2.2,1.05,.7,c.w,0],[0,.3,2.2,.8,.04,0xcfe6ef,1.05],[0,0,2.24,.05,.74,0xd8d4c8,1.05]]}};
 F.safe=function(){return{w:.9,d:.9,p:[[0,0,.9,1.3,.9,0x4a4f58,0],[.2,.46,.15,.15,.02,0xd0c080,.65]]}};
 F.lane=function(){return{w:0,d:0,flat:1,p:[[0,0,1.6,.03,6,0xd8b070,0]]}};
 F.seats=function(){var p=[];for(var i=-1;i<=1;i++){p.push([i*.7,0,.6,.45,.6,0x8a1a2a,0]);p.push([i*.7,-.28,.6,.5,.1,0x8a1a2a,.45])}return{w:2.2,d:.7,p:p}};
 F.screen=function(){return{w:2.4,d:.25,p:[[0,0,2.4,.1,.2,DK,0],[0,0,2.4,1.5,.08,0xf4f4f4,.6]]}};
 F.pew=function(c){return{w:2,d:.6,p:[[0,.05,2,.45,.45,c.w,0],[0,-.22,2,.55,.1,c.w,.45]]}};
 F.tank=function(){return{w:1,d:1,p:[[0,0,.9,1.9,.9,SS,.3],[0,0,.3,.3,.3,0x777777,0],[0,0,.5,.15,.5,0xb0b4b8,2.2]]}};
 F.workbench=function(c){return{w:1.8,d:.7,p:[[0,0,1.8,.9,.7,c.w,0],[-.6,0,.25,.2,.2,0x555555,.9],[.3,-.25,1,.6,.05,0x8a8f99,.95]]}};
 F.pallet=function(){return{w:2,d:1,p:[[-.95,0,.1,2.4,1,0xe07020,0],[.95,0,.1,2.4,1,0xe07020,0],[0,0,1.9,.08,1,0x2a5aa0,.8],[0,0,1.9,.08,1,0x2a5aa0,1.6],[0,0,1.6,.6,.8,0xc8a870,.9],[0,0,1.6,.6,.8,0xc8a870,.1]]}};
 F.bin=function(){return{w:1,d:.8,p:[[0,0,1,.9,.8,0x2a6aa0,0],[0,0,1.02,.06,.82,0x1a4a7a,.9]]}};
 F.lockers=function(){return{w:1.4,d:.45,p:[[0,0,1.4,1.85,.45,0x6a7a8a,0],[-.35,.23,.02,1.7,.02,0x333333,.05],[.35,.23,.02,1.7,.02,0x333333,.05]]}};
 F.sink=function(){return{w:.8,d:.6,p:[[0,0,.8,.85,.6,SS,0],[0,-.25,.1,.3,.1,0x999999,.85]]}};
 F.stall=function(c){return{w:2,d:1.4,p:[[-.98,0,.08,1.3,1.4,c.w,0],[.98,0,.08,1.3,1.4,c.w,0],[0,-.66,2,1.3,.08,c.w,0],[0,-.45,.8,.3,.35,0x8a6a3a,0],[0,.1,1.6,.05,1,0xd8c070,0]]}};
 F.hay=function(){return{w:1.4,d:.9,p:[[0,0,1.2,.45,.6,0xd8c070,0],[0,0,1.2,.45,.6,0xd0b860,.45]]}};
 F.cage=function(){return{w:2,d:.9,p:[[0,0,2,.9,.9,0x9aa0a8,.1],[0,0,2,.9,.9,0x9aa0a8,1.05],[0,.46,1.9,.05,.05,0xe0c060,.15]]}};
 F.casket=function(){return{w:2,d:.8,p:[[0,0,.6,.7,.6,0x555555,0],[0,0,2,.5,.7,0x6a3a2a,.7]]}};
 F.hoist=function(){return{w:2.2,d:1.2,p:[[-1,0,.2,2.2,.2,0xc03030,0],[1,0,.2,2.2,.2,0xc03030,0],[0,0,2,.15,.6,0x555555,1.2]]}};
 F.bookcase=function(c){var p=[[0,0,1.6,2,.4,c.w,0]];[.35,.85,1.35].forEach(function(y,i){p.push([0,.02,1.5,.35,.3,[0x7a3a3a,0x2a4a6a,0x4a6a3a][i],y])});return{w:1.6,d:.45,p:p}};
 F.crate=function(){return{w:1.6,d:.9,p:[[-.4,0,.75,.6,.8,0xa88050,0],[.4,0,.75,.6,.8,0xb89060,0],[0,0,.75,.6,.8,0xa88050,.6]]}};
 F.vend=function(){return{w:.9,d:.8,p:[[0,0,.9,1.8,.8,0xc03030,0],[0,.4,.6,1,.02,0xcfe6ef,.6]]}};
})();

/* ---------- business rooms: the pests that live there and the furniture they hold ---------- */
var R12={"Sales floor":["ant roach spider cricket",[["rack","rack"],["rack","plant"],["register"]]],
 "Café floor":["fly ant roach fruitfly",[["cafe","cafe"],["booth"],["cafe","plant"]]],"Coffee bar":["roach fruitfly drainfly ant",[["espresso"],["display","cooler"]]],
 "Commercial kitchen":["roach fly rodent drainfly",[["oven","stove"],["counter","sink"],["fridge","counter"]]],"Dining room":["fly ant roach",[["booth","booth"],["table","cafe"],["plant"]]],
 "Bakery case":["ant fruitfly pantry",[["display","display"],["register"]]],"Walk-in cooler":["rodent fruitfly",[["cooler","cooler"],["boxes"]]],
 "Stockroom":["rodent roach silverfish spider",[["pallet"],["boxes","boxes"],["rack"]]],"Restroom":["drainfly roach silverfish",[["toilet","vanity"],["sink"]]],
 "Break room":["roach ant fly",[["table"],["fridge","vend"],["lockers"]]],"Back office":["ant spider silverfish",[["desk"],["file","shelf"],["safe"]]],
 "Wash area":["drainfly roach",[["washer","washer"],["washer","sink"]]],"Folding area":["silverfish spider",[["table"],["bench","vend"]]],
 "Salon floor":["ant spider",[["styling","styling"],["styling","sink"],["bench","plant"]]],"Waiting area":["ant spider flea",[["bench","plant"],["armchair","table"]]],
 "Pharmacy counter":["ant roach",[["teller"],["rack","rack"]]],"Exam room":["ant spider flea",[["exam"],["sink","desk"]]],"Kennels":["flea tick fly rodent",[["kennel","kennel"],["kennel","sink"]]],
 "Bank lobby":["ant spider",[["teller"],["bench","plant"],["desk"]]],"Vault":["rodent silverfish",[["safe","safe"],["file"]]],
 "Book stacks":["silverfish spider rodent",[["bookcase","bookcase"],["bookcase","armchair"],["register"]]],
 "Brewhouse":["fruitfly drainfly rodent",[["tank","tank"],["tank","sink"]]],"Taproom":["fly fruitfly ant",[["counter","counter"],["booth","cafe"]]],
 "Gym floor":["ant spider",[["tread","tread"],["bench","bench"]]],"Locker room":["drainfly silverfish roach",[["lockers","lockers"],["bench","sink"]]],
 "Auditorium":["roach rodent spider",[["seats","seats"],["seats","seats"],["screen"]]],"Concession stand":["roach rodent ant fruitfly",[["register","cooler"],["display"]]],
 "Lanes":["roach ant",[["lane","lane"],["bench","bench"]]],"Arcade":["roach ant",[["arcade","arcade"],["vend"]]],
 "Chapel":["spider cricket",[["pew","pew"],["pew","plant"]]],"Viewing room":["spider ant",[["casket"],["bench","plant"]]],
 "Resident room":["bed roach ant",[["bed1"],["night","armchair"],["dresser"]]],"Nurses' station":["ant roach",[["counter","desk"],["file"]]],
 "Gallery":["silverfish spider",[["display","display"],["bench"]]],"Archive":["silverfish rodent",[["bookcase","boxes"],["file","boxes"]]],
 "Workshop":["spider rodent cricket",[["workbench"],["shelf","boxes"]]],"Service bay":["spider rodent cricket",[["hoist"],["workbench","boxes"]]],
 "Warehouse floor":["rodent pigeon roach spider",[["pallet","pallet"],["pallet","crate"]]],"Shipping room":["rodent pigeon fly wasp",[["crate","pallet"],["bin"]]],
 "Sorting floor":["rodent fly roach",[["bin","bin"],["bin","workbench"]]],"Garden shop":["ant spider aphid",[["rack","plant"],["plant","plant"],["register"]]],
 "Tattoo booth":["ant spider",[["exam","desk"],["sink"]]],"Classroom":["ant spider silverfish",[["desk","desk"],["shelf","table"]]],
 "Community hall":["ant roach spider",[["table","table"],["cafe","cafe"],["counter"]]],"Ticket hall":["roach ant pigeon",[["bench","bench"],["register","vend"]]],
 "Lobby":["ant spider",[["bench","plant"],["counter"],["armchair","plant"]]],"Guest room":["bed roach spider",[["bed"],["night","dresser"],["tv","armchair"]]],
 "Shelter kennels":["flea tick fly rodent",[["kennel","kennel"],["kennel","kennel"],["sink"]]],"Cat room":["flea",[["cage","cage"],["plant"]]],
 "Milking parlor":["fly rodent",[["stall","stall"],["sink","tank"]]],"Calf barn":["fly rodent",[["stall","stall"],["hay"]]],"Feed room":["rodent pantry",[["crate","crate"],["hay","bin"]]],
 "Layer house":["fly rodent",[["cage","cage"],["cage","cage"]]],"Egg room":["rodent fly",[["crate","cooler"],["workbench"]]],
 "Farrowing room":["fly rodent",[["stall","stall"],["stall"]]],"Finishing barn":["fly rodent",[["stall","stall"],["stall","hay"]]],
 "Bin room":["pantry rodent",[["bin","bin"],["crate"]]],"Scale house":["rodent spider",[["desk"],["file"]]],
 "Stalls":["fly rodent",[["stall","stall"],["stall","hay"]]],"Tack room":["rodent spider",[["workbench","shelf"],["lockers"]]],"Hay loft":["rodent",[["hay","hay"],["hay"]]],
 "Market floor":["fruitfly fly ant",[["crate","crate"],["display","register"]]],"Packing line":["fruitfly rodent fly",[["workbench","workbench"],["crate","crate"]]],
 "Fire bays":["spider cricket",[["lockers","lockers"],["workbench"]]],"Bunk room":["bed roach",[["bed1","bed1"],["lockers"]]],"Cells":["roach spider",[["bench"],["toilet"]]],
 "Courtroom":["spider ant",[["pew","pew"],["desk"]]],"Mail room":["silverfish rodent",[["bin","bin"],["workbench"]]],"Counter area":["ant roach",[["teller"],["bench","bench"]]],
 "_small":["spider",[["plant","boxes"],["bench"]]],"Control room":["spider ant",[["desk","desk"],["file"]]],"Pump room":["cricket spider centipede",[["tank","tank"],["workbench"]]],"Equipment bay":["spider rodent",[["hoist"],["workbench","boxes"]]]};
/* added to the room tables only while a version 12 world is loaded, so older worlds read their rooms exactly as before */
function r12On(on){for(var rk in R12){if(on){ROOMS[rk]=R12[rk][0];ROOMF[rk]=R12[rk][1]}else{delete ROOMS[rk];delete ROOMF[rk]}}}

/* which rooms each business has, in the order they're handed out */
var CROOMS={coffee:["Café floor","Coffee bar","Commercial kitchen","Restroom","Stockroom","Back office"],bakery:["Bakery case","Commercial kitchen","Café floor","Walk-in cooler","Stockroom","Restroom"],
 pizzeria:["Dining room","Commercial kitchen","Walk-in cooler","Restroom","Stockroom","Back office"],taqueria:["Dining room","Commercial kitchen","Walk-in cooler","Restroom","Stockroom"],
 icecream:["Café floor","Bakery case","Walk-in cooler","Restroom","Stockroom"],laundromat:["Wash area","Folding area","Wash area","Restroom","Back office"],
 barber:["Salon floor","Waiting area","Restroom","Stockroom"],salon:["Salon floor","Salon floor","Waiting area","Restroom","Stockroom","Break room"],
 pharmacy:["Sales floor","Pharmacy counter","Sales floor","Stockroom","Restroom","Back office"],florist:["Garden shop","Walk-in cooler","Workshop","Back office"],
 petstore:["Sales floor","Kennels","Sales floor","Stockroom","Restroom"],vet:["Waiting area","Exam room","Exam room","Kennels","Restroom","Back office"],
 dentist:["Waiting area","Exam room","Exam room","Back office","Restroom","Break room"],bank:["Bank lobby","Vault","Back office","Break room","Restroom"],
 bookstore:["Book stacks","Book stacks","Café floor","Stockroom","Restroom"],brewery:["Taproom","Brewhouse","Brewhouse","Walk-in cooler","Restroom","Stockroom"],
 gym:["Gym floor","Gym floor","Locker room","Locker room","Waiting area","Back office"],cinema:["Auditorium","Auditorium","Concession stand","Lobby","Restroom","Stockroom"],
 bowling:["Lanes","Lanes","Arcade","Concession stand","Restroom","Back office"],tattoo:["Tattoo booth","Tattoo booth","Waiting area","Restroom"],
 thrift:["Sales floor","Sales floor","Sorting floor","Restroom","Stockroom"],furnstore:["Sales floor","Sales floor","Warehouse floor","Back office","Restroom"],
 hardware:["Sales floor","Sales floor","Garden shop","Stockroom","Shipping room","Back office"],nursing:["Resident room","Resident room","Nurses' station","Dining room","Commercial kitchen","Resident room","Restroom"],
 funeral:["Chapel","Viewing room","Lobby","Back office","Restroom"],shelter:["Shelter kennels","Cat room","Exam room","Waiting area","Stockroom"],
 commcenter:["Community hall","Classroom","Commercial kitchen","Restroom","Stockroom"],museum:["Gallery","Gallery","Archive","Lobby","Restroom"],
 busdepot:["Ticket hall","Service bay","Break room","Restroom"],trainstation:["Ticket hall","Waiting area","Restroom","Back office"],
 recycling:["Sorting floor","Sorting floor","Shipping room","Break room"],carwash:["Service bay","Back office","Stockroom"],
 distcenter:["Warehouse floor","Warehouse floor","Shipping room","Break room","Back office"],coldstore:["Walk-in cooler","Walk-in cooler","Shipping room","Back office"],
 lumberyard:["Warehouse floor","Sales floor","Workshop","Back office"],gardencenter:["Garden shop","Garden shop","Stockroom","Back office"],
 farmstand:["Market floor","Walk-in cooler","Packing line"],dairy:["Milking parlor","Calf barn","Feed room","Back office"],poultry:["Layer house","Layer house","Egg room","Feed room"],
 hogfarm:["Farrowing room","Finishing barn","Feed room","Back office"],grainelev:["Bin room","Bin room","Scale house","Feed room"],stable:["Stalls","Stalls","Tack room","Hay loft"],
 packshed:["Packing line","Walk-in cooler","Shipping room","Break room"],
 /* older businesses, version 12 only: proper rooms instead of a house's */
 restaurant:["Dining room","Commercial kitchen","Walk-in cooler","Restroom","Stockroom","Back office"],diner:["Dining room","Commercial kitchen","Walk-in cooler","Restroom","Stockroom"],
 warehouse:["Warehouse floor","Warehouse floor","Shipping room","Break room","Back office"],hotel:["Lobby","Guest room","Guest room","Laundry","Commercial kitchen","Guest room"],
 motel:["Lobby","Guest room","Guest room","Laundry","Guest room"],gasstation:["Sales floor","Walk-in cooler","Restroom","Stockroom"],office:["Lobby","Back office","Back office","Break room","Restroom"],
 grocery:["Sales floor","Sales floor","Walk-in cooler","Stockroom","Shipping room","Restroom"],school:["Classroom","Classroom","Commercial kitchen","Gym floor","Restroom","Back office"],
 church:["Chapel","Community hall","Classroom","Restroom","Commercial kitchen"],library:["Book stacks","Book stacks","Archive","Restroom","Back office"],
 firestation:["Fire bays","Bunk room","Commercial kitchen","Restroom","Break room"],hospital:["Exam room","Exam room","Waiting area","Commercial kitchen","Nurses' station","Restroom"],
 lodge:["Lobby","Guest room","Dining room","Commercial kitchen","Guest room"],winery:["Taproom","Brewhouse","Archive","Restroom"],orchard:["Market floor","Packing line","Walk-in cooler"],
 autoshop:["Service bay","Service bay","Stockroom","Waiting area","Restroom"],storage:["Warehouse floor","Back office"],stripmall:["Sales floor","Café floor","Salon floor","Restroom","Stockroom"],
 police:["Lobby","Back office","Cells","Break room","Restroom"],courthouse:["Courtroom","Lobby","Archive","Back office","Restroom"],postoffice:["Counter area","Mail room","Mail room","Break room","Restroom"],
 dmv:["Counter area","Waiting area","Back office","Restroom"],waterplant:["Control room","Pump room","Pump room","Break room"],sewerplant:["Control room","Pump room","Pump room","Locker room"],
 publicworks:["Equipment bay","Equipment bay","Workshop","Break room"],armory:["Equipment bay","Locker room","Back office","Break room"],ranger:["Lobby","Back office","Workshop"],
 feedstore:["Sales floor","Feed room","Shipping room","Back office"],dock:["Workshop","Stockroom"],baitshop:["Sales floor","Walk-in cooler","Stockroom"],
 townhome:["Living room","Kitchen","Bedroom","Bathroom","Bedroom","Laundry"],apartment:["Lobby","Living room","Kitchen","Bedroom","Bathroom","Laundry","Bedroom"],
 ranch:["Kitchen","Living room","Bedroom","Bathroom","Mudroom","Office","Bedroom"],cabin:["Living room","Kitchen","Bedroom","Bathroom"],
 skyscraper:["Lobby","Back office","Back office","Break room","Restroom","Back office"],daycare:["Classroom","Classroom","Commercial kitchen","Restroom","Waiting area"]};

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

/* ---------- where they appear (version 12 only) ---------- */
var MIX12={city:{coffee:1.1,bakery:.5,pizzeria:.6,taqueria:.5,icecream:.3,laundromat:.4,barber:.4,salon:.5,pharmacy:.5,florist:.3,petstore:.3,vet:.3,dentist:.4,bank:.6,bookstore:.3,brewery:.35,gym:.5,cinema:.25,bowling:.15,
  tattoo:.3,thrift:.3,furnstore:.3,hardware:.25,nursing:.25,funeral:.15,shelter:.1,commcenter:.15,museum:.25,busdepot:.15,trainstation:.12,carwash:.2,distcenter:.12,coldstore:.08},
 town:{coffee:.7,bakery:.4,pizzeria:.5,taqueria:.4,icecream:.25,laundromat:.35,barber:.35,salon:.35,pharmacy:.35,florist:.25,petstore:.2,vet:.3,dentist:.3,bank:.4,bookstore:.2,brewery:.25,gym:.3,cinema:.15,bowling:.15,
  tattoo:.2,thrift:.25,furnstore:.2,hardware:.35,nursing:.2,funeral:.15,shelter:.1,commcenter:.2,museum:.1,busdepot:.08,trainstation:.1,recycling:.1,carwash:.3,distcenter:.1,lumberyard:.15,gardencenter:.25},
 village:{coffee:.3,bakery:.2,pizzeria:.25,barber:.25,salon:.2,laundromat:.2,hardware:.25,vet:.15,florist:.1,icecream:.15,thrift:.15,funeral:.08,farmstand:.3,commcenter:.1,grainelev:.12,trainstation:.05},
 stop:{carwash:.25,icecream:.2,taqueria:.2,coffee:.2,farmstand:.15},
 suburb:{coffee:.2,dentist:.12,vet:.08,salon:.12,gym:.08,nursing:.06,carwash:.08,pizzeria:.08},
 rural:{farmstand:.6,dairy:.55,poultry:.4,hogfarm:.25,grainelev:.2,stable:.35,packshed:.2,gardencenter:.06,lumberyard:.05,recycling:.03},
 forest:{lumberyard:.15,stable:.1}};
var GA12p=g9Apply;g9Apply=function(g){GA12p(g);
 /* businesses get version 12 room layouts; their variants come from houseVar like the version 9 ones */
 K12.forEach(function(k){if(G12ON)HOMEK[k]=1;else delete HOMEK[k]});r12On(G12ON);
 if(G12ON&&window.CWT12&&!CWT12._p){CWT12._p=1;for(var t in MIX12){CWT12[t]=CWT12[t]||{};for(var k in MIX12[t])if(PROP[k])CWT12[t][k]=(CWT12[t][k]||0)+MIX12[t][k]}}};

/* ---------- version 12 business layouts: real rooms, real furniture ---------- */
var HV12=houseVar;houseVar=function(k){var key=HV12(k);if(!G12ON||HOME0[k])return key;var Q=PROP[key],P=PROP[k],CR=CROOMS[k];if(!Q||!CR)return key;
 /* size, room grid and room order are rolled per lot */
 var tight=Q.tight,W=Math.max(12.5,Math.round(P.fl[0]*(tight?rr(.9,1):rr(.92,1.15)))),D=Math.max(8.5,Math.round(P.fl[1]*rr(.92,1.18))),hw=W/2,hd=D/2;
 var rows=D>=10?2:1,cols=W>=24?4:W>=17?3:2,cw=W/cols,cd=D/rows,gap=1.7,iw=[];
 for(var a=1;a<cols;a++){var xb=-hw+a*cw;for(var j=0;j<rows;j++){var z0=-hd+j*cd,z1=z0+cd,zc=(z0+z1)/2;iw.push([xb,(z0+zc-gap/2)/2,.3,zc-gap/2-z0]);iw.push([xb,(zc+gap/2+z1)/2,.3,z1-zc-gap/2])}}
 for(var j2=1;j2<rows;j2++){var zb=-hd+j2*cd;for(var a2=0;a2<cols;a2++){var x0=-hw+a2*cw,x1=x0+cw,xc=(x0+x1)/2;iw.push([(x0+xc-gap/2)/2,zb,xc-gap/2-x0,.3]);iw.push([(xc+gap/2+x1)/2,zb,x1-xc-gap/2,.3])}}
 var cells=[];for(var a3=0;a3<cols;a3++)for(var b=0;b<rows;b++)cells.push([-hw+(a3+.5)*cw,-hd+(b+.5)*cd,a3,b]);
 function shuf(x){for(var i=x.length-1;i>0;i--){var j=Math.floor(RN()*(i+1)),t=x[i];x[i]=x[j];x[j]=t}return x}
 /* the main public room is at the front door (middle front cell); the rest are shuffled */
 var mid=Math.floor(cols/2),front=cells.filter(function(c){return c[3]===rows-1&&c[2]===mid})[0],rest=shuf(cells.filter(function(c){return c!==front}));
 var names=[CR[0]].concat(shuf(CR.slice(1))),rc=[],sites=[],cnt={},nm=function(n){cnt[n]=(cnt[n]||0)+1;return cnt[n]>1?n+" "+cnt[n]:n};
 [front].concat(rest).forEach(function(c,i){var n=i<names.length?names[i]:(i%2?CR[0]:names[1+(i%(names.length-1||1))]);rc.push([c[0],c[1],n]);sites.push([nm(n),c[0]+rr(-1,1),c[1]+rr(-.8,.8),ROOMS[n]||"spider"])});
 /* outside spots keep their kind, moved onto the new walls; old inside spots are replaced by the rooms */
 P.sites.forEach(function(st){var ox=st[1],oz=st[2],ohw=P.fl[0]/2,ohd=P.fl[1]/2;if(Math.abs(ox)<ohw-.2&&Math.abs(oz)<ohd-.2)return;
  var nx=Math.abs(ox)>=ohw-.2?Math.sign(ox)*(hw+(Math.abs(ox)-ohw)):ox*W/P.fl[0],nz=Math.abs(oz)>=ohd-.2?Math.sign(oz)*(hd+(Math.abs(oz)-ohd)):oz*D/P.fl[1];sites.push([st[0],nx,nz,st[3]])});
 var bx=[];rc.forEach(function(r){var n0=bx.length;furnishRoom(bx,r[0],r[1],cw,cd,gap,r[2],false);if(bx.length===n0)furnishRoom(bx,r[0],r[1],cw,cd,gap,"_small",false)});
 Q.fl=[W,D];Q.iw=iw;Q.sites=sites;Q.bx=bx;Q.rc10=rc;Q.up10=[];Q.cw=cw;Q.cd=cd;Q.gap=gap;Q.st2=0;return key};

/* ---------- farmland (looks only): patchwork fields across the countryside ----------
   192 m farm cells; a rural cell away from towns is farmland 60% of the time, split into four 96 m plots, each with its own crop
   and row direction. Rows follow the ground and stop at roads, lots, rivers and water. */
var CROPS=[{n:"wheat",c:0xd8b850,h:.9,w:2.2,gap:2.6},{n:"corn",c:0x4e8a34,h:2.1,w:1.4,gap:2.2},{n:"soy",c:0x6a9a3a,h:.5,w:1.8,gap:2.4},{n:"hay",c:0x9ab85a,h:.35,w:2.6,gap:2.8},{n:"plowed",c:0x6a4a30,h:.12,w:1.6,gap:2.2}];
var FCELL=192,FPC={};
function farmPlot(x,z){if(!G12ON)return null;var gx=Math.floor(x/FCELL),gz=Math.floor(z/FCELL),px=Math.floor(x/(FCELL/2)),pz=Math.floor(z/(FCELL/2)),key=px+","+pz;if(key in FPC)return FPC[key];FPC[key]=null;
 var s=wsd(),cx=(gx+.5)*FCELL,cz=(gz+.5)*FCELL;if(Math.max(Math.abs(cx),Math.abs(cz))<TH+300||h2(gx,gz,s+271)>.6)return null;
 var b=BIO8(cx,cz);if(b.t!=="rural"||b.l>.15)return null;var n=nearTown(cx,cz);if(n&&n.d<n.t.R+150)return null;
 var cr=CROPS[Math.floor(h2(px,pz,s+272)*CROPS.length)];FPC[key]={x0:px*FCELL/2+3,z0:pz*FCELL/2+3,x1:(px+1)*FCELL/2-3,z1:(pz+1)*FCELL/2-3,crop:cr,ax:h2(px,pz,s+273)<.5?"x":"z",bale:cr.n==="hay"&&h2(px,pz,s+274)<.6};return FPC[key]}
function landOK(x,z){return roadDist(x,z)>8&&(typeof rvE!=="function"||rvE(x,z)>7)&&BIO8(x,z).l<.15&&!apAt(x,z,10)&&Math.abs(gH(x,z))<24&&bio(x,z).t!=="mtn"&&
 Math.abs(gH(x+3,z)-gH(x-3,z))+Math.abs(gH(x,z+3)-gH(x,z-3))<1.4}
function fieldOK(x,z,R){if(!landOK(x,z)||inRects(x,z,R,2))return false;var F=farmstead(x,z);return !(F&&Math.abs(x-F.x)<F.S/2+3&&Math.abs(z-F.z)<F.S/2+3)}
var CTR12=ctree;ctree=function(x,z,s,pine,solid){if(G12ON){var P=farmPlot(x,z);if(P&&x>P.x0-2&&x<P.x1+2&&z>P.z0-2&&z<P.z1+2)return}return CTR12(x,z,s,pine,solid)};
var DC12=decorChunk;decorChunk=function(C,R){DC12(C,R);if(!G12ON)return;var x0=C.cx*CS,z0=C.cz*CS,seen={};
 for(var qx=0;qx<2;qx++)for(var qz=0;qz<2;qz++){var P=farmPlot(x0+qx*(CS-1),z0+qz*(CS-1));if(!P||seen[P.x0+","+P.z0])continue;seen[P.x0+","+P.z0]=1;
  var a0=Math.max(P.x0,x0),a1=Math.min(P.x1,x0+CS),b0=Math.max(P.z0,z0),b1=Math.min(P.z1,z0+CS);if(a1<=a0||b1<=b0)continue;var cr=P.crop,SEG=16;
  var along=P.ax==="x",u0=along?a0:b0,u1=along?a1:b1,v0=along?b0:a0,v1=along?b1:a1,vs=(along?P.z0:P.x0);
  for(var v=vs+Math.ceil((v0-vs)/cr.gap)*cr.gap+cr.gap/2;v<v1;v+=cr.gap)for(var u=u0;u<u1;u+=SEG){var l=Math.min(SEG,u1-u),um=u+l/2,x=along?um:v,z=along?v:um;if(!fieldOK(x,z,R))continue;
   var xa=along?u:v,za=along?v:u,xb=along?u+l:v,zb=along?v:u+l,h=gH(x,z);if(Math.abs(gH(xa,za)-gH(xb,zb))>1.6)continue;
   if(along){WB.add(l,.04,cr.gap,0x6a4a30,x,h+.02,z);WB.add(l,cr.h,cr.w,cr.c,x,h+cr.h/2,z)}else{WB.add(cr.gap,.04,l,0x6a4a30,x,h+.02,z);WB.add(cr.w,cr.h,l,cr.c,x,h+cr.h/2,z)}}
  if(P.bale)for(var i=0;i<4;i++){var x=a0+4+RN()*(a1-a0-8),z=b0+4+RN()*(b1-b0-8);if(!fieldOK(x,z,R))continue;var h=gH(x,z);WB.add(1.6,1.5,1.6,0xc8b060,x,h+.75+cr.h,z)}}};
var BT12f=buildTown;buildTown=function(seed,opt){FPC={};return BT12f(seed,opt)};

/* ---------- farmsteads: three farm sizes, like the airports ----------
   Each farm cell (192 m) picks a size: small family farm, mid-size farm or big operation. The farmyard sits in one of its fields
   with a barn, silos, grain bins, sheds and a windmill; tractors, a combine and an irrigation pivot work the fields.
   Everything is planned from the world seed and the cell, so it rebuilds the same in any order. Looks only (solid to walk into). */
var FSC={},FSIZE=[{n:"Family farm",S:40},{n:"Farm",S:58},{n:"Farm operation",S:84}];
function farmstead(x,z){if(!G12ON)return null;var gx=Math.floor(x/FCELL),gz=Math.floor(z/FCELL),key=gx+","+gz;if(key in FSC)return FSC[key];FSC[key]=null;
 var s=wsd(),R=mulberry((s*7+Math.imul(gx,73856093)^Math.imul(gz,19349663))>>>0),sz=h2(gx,gz,s+275),zt=sz<.4?0:sz<.75?1:2,z0,S;
 var plots=[];for(var a=0;a<2;a++)for(var b=0;b<2;b++){var P=farmPlot(gx*FCELL+a*96+48,gz*FCELL+b*96+48);if(P)plots.push(P)}if(!plots.length)return null;
/* a big farm that doesn't fit steps down a size */
 for(z0=zt;z0>=0;z0--){S=FSIZE[z0].S;for(var t=0;t<8;t++){var P=plots[Math.floor(R()*plots.length)],cx=P.x0+4+S/2+R()*(P.x1-P.x0-8-S),cz=P.z0+4+S/2+R()*(P.z1-P.z0-8-S),ok=true,h0=gH(cx,cz);
  [[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]].forEach(function(d){var px=cx+d[0]*S/2,pz=cz+d[1]*S/2;if(!ok)return;if(!landOK(px,pz)||Math.abs(gH(px,pz)-h0)>1.6)ok=false});
  if(ok){FSC[key]={x:cx,z:cz,S:S,size:z0,P:P,parts:farmParts(z0,cx,cz,R,P,plots)};return FSC[key]}}}
 return null}
/* round things are made of three boxes, so they read as eight-sided */
function oct(L,x,z,r,h,y,c,solid){L.push([2*r,h,.83*r,c,x,y+h/2,z,0]);L.push([.83*r,h,2*r,c,x,y+h/2,z,0]);L.push([1.7*r,h,1.7*r,c,x,y+h/2,z,solid?2*r:0])}
function farmParts(sz,cx,cz,R,P,plots){var L=[],RED=[0xa83226,0x8a2a22,0xb8452e][Math.floor(R()*3)],TR=[0x2e7d32,0xc0392b,0x1f5fa8,0xd4a017][Math.floor(R()*4)];
 function box(w,h,d,c,x,y,z,solid){L.push([w,h,d,c,x,y+h/2,z,solid?1:0])}
 function barn(x,z,W,D){box(W,5.5,D,RED,x,0,z,1);box(W+.6,1.6,D+.4,0x4a4a4a,x,5.5,z);box(W*.62,1.6,D+.4,0x4a4a4a,x,7.1,z);box(W*.3,.6,D+.4,0x4a4a4a,x,8.7,z);
  box(3.2,3.6,.12,0xf0ece0,x,0,z+D/2+.05);box(.25,3.8,.14,0xf0ece0,x,0,z+D/2+.08);box(1.2,1.2,.12,0xf0ece0,x,6,z+D/2+.25)}
 function silo(x,z,r,h,c){oct(L,x,z,r,h,0,c,1);oct(L,x,z,r*.75,1,h,c);oct(L,x,z,r*.4,.8,h+1,c)}
 function bin(x,z,r,h){oct(L,x,z,r,h,0,0xb8bcc0,1);oct(L,x,z,r*.8,.9,h,0xa8acb0);oct(L,x,z,r*.45,.8,h+.9,0xa8acb0);box(.5,.5,.5,0x8a8f96,x,h+1.7,z)}
 function shed(x,z,W,D){box(W,4.5,D,0x8a8f96,x,0,z,1);box(W+.5,.5,D+.6,0x6a6f76,x,4.5,z);box(W*.7,3.8,.1,0x5a5f66,x,0,z+D/2+.05)}
 function house(x,z){box(8,4.5,7,0xf0ece0,x,0,z,1);box(8.6,1.4,7.6,0x5a4a3a,x,4.5,z);box(5,1,7.6,0x5a4a3a,x,5.9,z);box(1.2,2.2,.1,0x6a4a2a,x,0,z+3.55);box(2.2,.2,1.6,0xd8d0c0,x,0,z+4.3)}
 function windmill(x,z){box(.25,10,.25,0x8a8f96,x-.6,0,z-.6);box(.25,10,.25,0x8a8f96,x+.6,0,z+.6);box(.25,10,.25,0x8a8f96,x-.6,0,z+.6);box(.25,10,.25,0x8a8f96,x+.6,0,z-.6);
  box(1.6,.2,1.6,0x8a8f96,x,10,z,1);box(.15,3.4,.1,0xd8d8d8,x,8.6,z+1);box(3.4,.15,.1,0xd8d8d8,x,10.3,z+1);box(.1,.8,1.6,0xd8d8d8,x,10,z-1.2)}
 function tractor(x,z,c){box(1.4,1.2,3,c,x,.6,z,1);box(1.2,1.3,1.2,0x9ac0d0,x,1.8,z-.6);box(1.36,.1,1.3,c,x,3.1,z-.6);box(.5,1.7,1.7,0x222222,x-.95,0,z-.8);box(.5,1.7,1.7,0x222222,x+.95,0,z-.8);
  box(.35,.9,.9,0x222222,x-.75,0,z+1.2);box(.35,.9,.9,0x222222,x+.75,0,z+1.2);box(.15,.8,.15,0x333333,x+.4,1.8,z+.9)}
 function combine(x,z,c){box(3,2.6,6,c,x,.8,z,1);box(2,1.6,1.8,0x9ac0d0,x,3.4,z-1.6);box(7,.9,1.6,c,x,.3,z+3.8);box(.6,.6,3.2,c,x+1.6,3.8,z+.6);
  box(.8,2,2,0x222222,x-1.7,0,z-1.6);box(.8,2,2,0x222222,x+1.7,0,z-1.6);box(.6,1.2,1.2,0x222222,x-1.5,0,z+1.8);box(.6,1.2,1.2,0x222222,x+1.5,0,z+1.8)}
 /* the farmyard: gravel, house, barn, silos, bins, sheds */
 var S=FSIZE[sz].S,hx=S/2;box(S,.05,S,0xa8a090,cx,.02,cz);
 house(cx-hx+6,cz+hx-6);barn(cx+hx-10,cz-hx+11,sz?12:10,sz?16:13);silo(cx+hx-20+(sz?0:2),cz-hx+6,sz?2.6:2.2,sz?16:12,sz===2?0x2a4a7a:0xc8c4b8);windmill(cx-hx+4,cz-hx+5);
 if(sz>=1){shed(cx-hx+13,cz-hx+9,14,9);bin(cx+hx-6,cz+hx-8,3.4,5);bin(cx+hx-14,cz+hx-8,3.4,5);tractor(cx-2,cz+4,TR)}
 if(sz===2){silo(cx+hx-26,cz-hx+6,2.6,16,0x2a4a7a);bin(cx+hx-22,cz+hx-8,4.2,6.5);bin(cx+hx-32,cz+hx-8,4.2,6.5);shed(cx-hx+13,cz,18,10);tractor(cx+4,cz+6,TR)}
 /* out in the fields: tractors, a combine in ripe wheat, an irrigation pivot on big farms */
 plots.forEach(function(Q,i){var mx=(Q.x0+Q.x1)/2,mz=(Q.z0+Q.z1)/2;if(Math.abs(mx-cx)<hx+20&&Math.abs(mz-cz)<hx+20)return;var px=mx+(R()-.5)*50,pz=mz+(R()-.5)*50;
  if(Q.crop.n==="wheat"&&sz>=1&&R()<.7)L.push(["combine",px,pz,TR]);else if(R()<.45)L.push(["tractor",px,pz,TR]);
  if(sz===2&&i===0&&Q.crop.n!=="plowed"){var len=40;for(var k=0;k<=5;k++){var tx=mx-len+k*len/5*1;L.push([.35,3.2,.35,0x9aa0a8,tx,1.6,mz,0,1]);L.push([.35,3.2,.35,0x9aa0a8,tx,1.6,mz+.9,0,1]);if(k<5)L.push([len/5,.3,.3,0xc8ccd0,tx+len/10,3.3,mz+.45,0,1])}}});
 /* field machines are placed later, each on its own ground */
 var out=[];L.forEach(function(p){if(typeof p[0]==="string"){var sub=[];var tmp=L;L=sub;(p[0]==="combine"?combine:tractor)(0,0,p[3]);L=tmp;sub.forEach(function(q){out.push([q[0],q[1],q[2],q[3],p[1]+q[4],q[5],p[2]+q[6],q[7],1])})}else out.push(p)});return out}
var DCfs=decorChunk;decorChunk=function(C,R){DCfs(C,R);if(!G12ON)return;var x0=C.cx*CS,z0=C.cz*CS,done={};
 for(var qx=0;qx<2;qx++)for(var qz=0;qz<2;qz++){var F=farmstead(x0+qx*(CS-1),z0+qz*(CS-1));if(!F||done[F.x+","+F.z])continue;done[F.x+","+F.z]=1;
  var hy=gH(F.x,F.z);F.parts.forEach(function(p){var px=p[4],pz=p[6];if(px<x0||px>=x0+CS||pz<z0||pz>=z0+CS)return;if(inRects(px,pz,R,1))return;
   var y=p[8]?gH(px,pz):hy;if(p[8]&&!landOK(px,pz))return;WB.add(p[0],p[1],p[2],p[3],px,y+p[5],pz);if(p[7])col(px,pz,p[7]>1?p[7]*.85:p[0],p[7]>1?p[7]*.85:p[2])})}};
var BT12g=buildTown;buildTown=function(seed,opt){FSC={};return BT12g(seed,opt)};
