/* More property types (new towns), city parks you can service, and tree & shrub care.
   Older saves keep their original town; these show up in towns created with this version. */
function sites4(W,D,a,b,c,d){var hw=W/2,hd=D/2;return[[a[0],-hw/2,-hd/2,a[1]],[b[0],hw/2,-hd/2,b[1]],[c[0],hw/2,hd/2-1,c[1]],
 ["Foundation",hw+.9,0,"termite scorpion ant"],["Front eave",-hw/2,hd+.9,"spider wasp"],[d[0],0,-hd-2.5,d[1]]]}
function NP(k,o){var W=o.fl[0],D=o.fl[1];o.gap=o.gap||3;o.fc=o.fc||0xb8b2a2;o.iw=o.iw||[];o.bx=o.bx||[[-W/4,-D/4,3,.9,1.4,0x8a8f99]];PROP[k]=o}
NP("apartment",{n:"Apartments",e:"🏢",price:260,buy:9000,fl:[18,12],yd:8,lawn:1,rock:1,svc:["pest","termite","rodent","lawn","rock","bedbug","bird","tree"],iw:[[0,-2,.4,8]],
 sites:sites4(18,12,["Unit 1A kitchen","roach ant rodent silverfish"],["Unit 2B bedroom","bed roach flea spider"],["Laundry room","silverfish roach spider"],["Dumpster corral","rodent roach fly wasp"])});
NP("townhome",{n:"Townhome",e:"🏘️",price:140,buy:3200,fl:[14,10],yd:8,lawn:1,rock:1,drive:1,chim:1,svc:["pest","termite","rodent","lawn","rock","outdoor","bedbug","tree"],
 sites:sites4(14,10,["Kitchen","roach ant rodent"],["Bedroom","bed spider flea"],["Bathroom","silverfish roach"],["Patio","ant wasp scorpion flea"])});
NP("farmhouse",{n:"Farmhouse",e:"🏡",price:200,buy:6000,fl:[15,11],yd:14,lawn:1,drive:1,chim:1,svc:["pest","termite","rodent","lawn","outdoor","wild","bird","tree"],
 sites:sites4(15,11,["Kitchen","roach ant rodent"],["Mud room","spider cricket rodent"],["Bedroom","bed spider flea"],["Barn","rodent spider wasp fly"])});
NP("hotel",{n:"Hotel",e:"🏨",price:420,buy:16000,fl:[22,14],yd:9,pave:1,rock:1,svc:["pest","rodent","bedbug","bird","rock"],iw:[[-4,-2,.4,9],[4,-2,.4,9]],
 sites:sites4(22,14,["Room 104","bed roach spider"],["Room 212","bed roach flea"],["Hotel kitchen","roach ant rodent"],["Pool area","ant wasp scorpion"])});
NP("gasstation",{n:"Gas station",e:"⛽",price:160,buy:5000,fl:[12,8],yd:10,pave:1,svc:["pest","rodent","bird"],
 sites:sites4(12,8,["Snack aisle","roach ant rodent"],["Cooler","roach silverfish"],["Restroom","roach silverfish spider"],["Dumpster","rodent roach fly wasp"])});
NP("office",{n:"Office building",e:"🏬",price:300,buy:11000,fl:[18,12],yd:9,lawn:1,rock:1,svc:["pest","rodent","lawn","rock","bird","tree"],iw:[[0,-2,10,.4]],
 sites:sites4(18,12,["Break room","roach ant silverfish"],["Server room","rodent roach"],["Lobby planters","ant spider"],["Loading door","rodent spider"])});
NP("daycare",{n:"Daycare",e:"🧸",price:220,buy:7000,fl:[14,10],yd:11,lawn:1,svc:["pest","rodent","lawn","outdoor","tree"],
 sites:sites4(14,10,["Snack kitchen","roach ant"],["Nap room","bed spider"],["Cubbies","flea spider silverfish"],["Playground","ant wasp fireant flea"])});
NP("grocery",{n:"Grocery store",e:"🛒",price:380,buy:12000,fl:[22,14],yd:10,pave:1,svc:["pest","rodent","bird"],iw:[[0,-4,14,.4]],
 sites:sites4(22,14,["Produce","ant roach rodent"],["Bakery","roach rodent silverfish"],["Stockroom","rodent roach"],["Loading dock","rodent roach fly"])});
NP("school",{n:"School",e:"🏫",price:400,buy:0,fl:[24,14],yd:13,lawn:1,rock:1,civ:1,svc:["pest","rodent","lawn","rock","outdoor","bird","tree"],iw:[[-6,-2,.4,9],[6,-2,.4,9]],
 sites:sites4(24,14,["Cafeteria","roach ant rodent"],["Gym","spider cricket"],["Classroom","ant spider silverfish"],["Ball field","ant fireant wasp"])});
NP("church",{n:"Church",e:"⛪",price:220,buy:0,fl:[14,16],yd:10,lawn:1,rock:1,civ:1,chim:1,svc:["pest","termite","lawn","rock","bird","tree","wild"],
 sites:sites4(14,16,["Fellowship kitchen","roach ant"],["Sanctuary","spider silverfish"],["Bell tower","wasp spider"],["Cemetery edge","ant tick"])});
NP("cityhall",{n:"City hall",e:"🏛️",price:380,buy:0,fl:[20,14],yd:12,lawn:1,rock:1,civ:1,svc:["pest","rodent","lawn","rock","bird","tree"],
 sites:sites4(20,14,["Records room","silverfish rodent"],["Council chamber","spider ant"],["Break room","roach ant"],["Back lot","rodent wasp"])});
NP("library",{n:"Library",e:"📚",price:260,buy:0,fl:[16,12],yd:10,lawn:1,rock:1,civ:1,svc:["pest","rodent","lawn","rock","tree","bird"],
 sites:sites4(16,12,["Archives","silverfish rodent"],["Reading room","spider ant"],["Kids corner","ant flea"],["Book drop","rodent spider"])});
NP("firestation",{n:"Fire station",e:"🚒",price:240,buy:0,fl:[16,12],yd:10,pave:1,civ:1,gap:6,svc:["pest","rodent","bird"],
 sites:sites4(16,12,["Kitchen","roach ant rodent"],["Bunk room","bed spider"],["Engine bay","spider rodent"],["Hose tower","wasp spider"])});
NP("hospital",{n:"Hospital",e:"🏥",price:520,buy:0,fl:[24,16],yd:11,pave:1,rock:1,civ:1,svc:["pest","rodent","bedbug","bird","rock"],iw:[[0,-3,16,.4]],
 sites:sites4(24,16,["Cafeteria","roach ant rodent"],["Patient wing","bed spider"],["Laundry","silverfish roach"],["Dumpsters","rodent fly roach"])});
NP("citypark",{n:"City park",e:"🌳",price:320,buy:0,fl:[10,6],yd:20,lawn:1,rock:1,civ:1,gap:8,svc:["lawn","rock","outdoor","pest","wild","bird","tree"],bx:[[0,0,6,.8,1.6,0x8a5a3a]],
 sites:[["Picnic shelter",0,0,"ant wasp spider"],["Restrooms",-3,-1.5,"roach spider"],["Trash cans",4,3.5,"rodent wasp fly"],["Back trail",0,-6,"tick ant"]]});
NP("ballpark",{n:"Sports complex",e:"⚾",price:360,buy:0,fl:[12,6],yd:22,lawn:1,rock:1,civ:1,gap:8,svc:["lawn","rock","outdoor","pest","bird","tree"],bx:[[0,0,8,1.2,1.2,0x3b6ea5]],
 sites:[["Dugout",-3,0,"spider wasp"],["Concession stand",3,0,"roach ant rodent"],["Bleachers",0,3.5,"wasp ant"],["Maintenance shed",0,-6,"rodent spider"]]});
["apartment","townhome","farmhouse","hotel","gasstation","office","daycare","grocery","school","church","cityhall","library","firestation","hospital","citypark","ballpark"].forEach(function(k){
 WALLC[k]={apartment:[0xd9c6a5,0xc9b8a0,0xb8c0c8],townhome:[0xe6d0d0,0xd6e2c8,0xe8dcc0],farmhouse:[0xf0f0e8,0xc04040],hotel:[0xe8e0d0,0xd0d8e8],gasstation:[0xf0f0f0],office:[0xb8c8d8,0xc8c8c8],
  daycare:[0xf0d070,0x90c0f0],grocery:[0xe0e0d0],school:[0xc87a5a,0xd8b8a0],church:[0xf0ece0,0xc8b8a0],cityhall:[0xe8e4d8],library:[0xc8a080],firestation:[0xb03a2a],hospital:[0xf0f4f8],citypark:[0x8a6a4a],ballpark:[0xd0d0d0]}[k];
 ROOFC[k]=[0x5a5a62,0x7a4a3a,0x3a4a5a];});
NAMES.apartment=["Maple Court","Oak Terrace","Riverview","Parkside Lofts","The Commons"];NAMES.townhome=["Ellis","Park","Wong","Bauer","Diaz","Novak"];NAMES.farmhouse=["Miller Farm","Old Henley","Greenacre","Sutter"];
NAMES.hotel=["Sleepwell Inn","Grand Plaza","Lakeside Hotel","Comfort Stay"];NAMES.gasstation=["Gas-N-Go","QuickFuel","Sunrise Fuel"];NAMES.office=["Summit Tower","Bayview Offices","Ironwood Plaza"];
NAMES.daycare=["Little Sprouts","Busy Bees","Tiny Steps"];NAMES.grocery=["FreshMart","Value Foods","Green Basket"];NAMES.school=["Lincoln Elementary","Westside Middle","Central High"];
NAMES.church=["First Baptist","St. Mary's","Grace Community"];NAMES.cityhall=["City Hall"];NAMES.library=["Public Library"];NAMES.firestation=["Fire Station 3","Fire Station 7"];
NAMES.hospital=["General Hospital","St. Luke's"];NAMES.citypark=["Memorial Park","Riverside Park","Founders Park","Liberty Park"];NAMES.ballpark=["Sports Complex","Little League Fields"];
/* trees & shrubs on homes too */
["house","mansion","shack"].forEach(function(k){if(PROP[k].svc.indexOf("tree")<0)PROP[k].svc.push("tree")});
/* new town generator: district types and what each district builds */
var DTYPES2={suburb:3,poor:2,rich:2,downtown:2,industrial:1.5,civic:1.6,commercial:2,rural:1.2};
var BTYPES2={poor:{shack:3,house:1,apartment:2},suburb:{house:4,townhome:2,shack:1,daycare:.6,church:.5},rich:{mansion:3,house:1,townhome:.5},
 downtown:{restaurant:3,office:2,hotel:1,apartment:1,tower:1},industrial:{warehouse:3,depot:1,gasstation:1},
 civic:{school:2,church:1.5,cityhall:1,library:1,firestation:1,hospital:1},commercial:{grocery:2,gasstation:2,restaurant:2,hotel:1,office:1},rural:{farmhouse:3,church:1,shack:1},
 hq:{house:3,shack:1},supply:{restaurant:2,house:1,tower:1},mall:{restaurant:2,tower:2}};
BCOL.civic=0x9ab0a0;BCOL.commercial=0xa0a098;BCOL.rural=0x9ab86a;
DN2.civic=["Civic Center","Commons","Square"];DN2.commercial=["Market","Crossing","Center"];DN2.rural=["Farms","Fields","Acres"];
/* city parks you can service (new towns): a lot with a pavilion and a big lawn */
function parkLot(b){var k=RN()<.6?"citypark":"ballpark",P=PROP[k],cx=(b.x0+b.x1)/2,z=b.z1-P.yd-P.fl[1]/2;if(b.x1-b.x0<lotW(k,1)||b.z1-b.z0<lotD(k)+6)return false;
 placeLot(k,cx,z,1,b);for(var i=0;i<12;i++){var x=rr(b.x0+2,b.x1-2),zz=rr(b.z0+2,z-P.fl[1]/2-3);tree(x,zz,rr(.8,1.3),true)}return true}

/* ---------- tree & shrub care ---------- */
LIC.tree={n:"Tree & shrub care",e:"🌳",lvl:3,cost:550};LK=Object.keys(LIC);SVC.tree={n:"Tree & shrub",m:1.1};SPECN.tree="Tree";
AISLES.tree="Tree & shrub care";
P("EMA","Tree injection kit","Emamectin benzoate","device","tree",1,120,"tree",{borer:2,scale:3.5,bagworm:3,tentcat:3});
P("HO","Horticultural oil","Refined mineral oil","liquid","tree",1,30,"tree",{scale:2.5,aphid:3,mildew:4});
P("IS","Insecticidal soap","Potassium salts of fatty acids","liquid","tree",1,20,"tree",{aphid:2.2,scale:4});
P("TFS","Tree fertilizer spikes","Slow-release 15-5-5 + iron","device","tree",1,35,"tree",{chlorosis:2.2});
P("SYS","Systemic soil drench","Imidacloprid 75WSP","liquid","tree",2,70,"tree",{aphid:2.5,scale:2.5,jbeetle:3,borer:3.5});
P("TFG","Tree fungicide","Propiconazole 14.3%","liquid","tree",2,60,"tree",{mildew:2.2,leafspot:2.2});
P("ACE","Acephate tree spray","Acephate 97","liquid","tree",3,55,"tree",{bagworm:2,tentcat:2,jbeetle:2.2,aphid:3});
P("DIN","Dinotefuran soil treatment","Dinotefuran 20SG","liquid","tree",3,95,"tree",{borer:2.4,scale:2,jbeetle:2.6});
P("TPR","Pruning & sanitation kit","Saws, loppers + disinfectant","device","tree",1,45,"tree",{tentcat:2.8,bagworm:2.5,leafspot:3});
PRs.BT.ok.bagworm=2.2;PRs.BT.ok.tentcat=2;PRs.B.ok.jbeetle=3;PRs.CY.ok.jbeetle=2.8;PRs.PRO.ok.mildew=3;PRs.PRO.ok.leafspot=3;PK=Object.keys(PRs);
var TREEP={bagworm:["Bagworms","🐛",0x7a5a3a,"Little cone-shaped bags hanging all over the evergreen."],aphid:["Aphids","🐜",0x8ad04a,"Sticky honeydew and curled leaves."],
 scale:["Scale insects","🪲",0xd8d0b0,"Crusty bumps on the twigs and black sooty mold."],borer:["Emerald ash borers","🪲",0x2a9a5a,"D-shaped exit holes and a thinning canopy."],
 tentcat:["Tent caterpillars","🐛",0x5a4a3a,"Silky tents in the branch forks."],jbeetle:["Japanese beetles","🪲",0x3a7a5a,"Leaves eaten down to lace."],
 mildew:["Powdery mildew","⚪",0xeeeeee,"White powder all over the leaves."],leafspot:["Leaf spot","🟤",0x7a4a2a,"Brown spots and early leaf drop."],chlorosis:["Iron chlorosis","🟡",0xe0e060,"Yellow leaves with green veins. The tree is hungry."]};
for(var tk in TREEP){var q=TREEP[tk];PE[tk]={n:q[0],e:q[1],c:q[2],k:"tree",svc:"tree",at:"tree",t:q[3],ok:{}}}
PEK=Object.keys(PE);PEK.forEach(function(p){PE[p].ok={}});PK.forEach(function(k){for(var p in PRs[k].ok)if(PE[p])PE[p].ok[k]=PRs[k].ok[p]});
[{jbeetle:1.5,aphid:2,tentcat:2.5,leafspot:1.5,chlorosis:1.3},{jbeetle:2.5,bagworm:2.5,borer:2,mildew:2,aphid:1.5,scale:1.5},{scale:1.5,mildew:1.5,borer:1,chlorosis:1.3},{bagworm:.2,tentcat:.2,jbeetle:0,aphid:.3,mildew:.2,leafspot:.3,scale:1.5,borer:.6}]
 .forEach(function(w,i){for(var k in w)SEAS[i].w[k]=w[k]});
EMG.push({p:"tentcat",svc:"tree",n:"Caterpillar tents over the playground"},{p:"borer",svc:"tree",n:"Ash tree dying over the driveway"});
