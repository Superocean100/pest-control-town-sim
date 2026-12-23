/* 1.0 additions: winter snow work, lawn rodents and exterior stations, aeration and overseeding,
   bare ground and vegetation management. Loaded after landscape.js.

   Seasons: spring, summer and fall are 30 days each. Winter is a short special season of 10 days
   when the work switches to snow and ice: plowing, de-icing, shoveling and salting.
   Winter gear is only sold during winter. */

/* ---------- 15 truck plows (made-up names; real plow types) ----------
   w = blade width in meters (what one pass clears), spd = top speed while pushing snow (m/s),
   kg = the truck must carry at least this much (light trucks can't hold heavy blades),
   v = V-plow or wing: keeps full speed in deep snow, box = containment pusher: carries more snow. */
var PLOWS={
pl1:{n:"Frostline 6'8\" compact straight blade",type:"Straight blade",w:2.03,spd:4.5,kg:500,price:2400,lvl:1,col:0xe2b100,d:"Light blade for compact pickups and narrow driveways."},
pl2:{n:"Frostline 7'6\" steel straight blade",type:"Straight blade",w:2.29,spd:5,kg:800,price:3900,lvl:1,col:0xe2b100,d:"The classic driveway plow. Simple and tough."},
pl3:{n:"Frostline 8' poly straight blade",type:"Straight blade",w:2.44,spd:5.6,kg:800,price:5200,lvl:2,col:0x222222,d:"Slick poly face: snow rolls off, so it pushes faster."},
pl4:{n:"Drift Boss 8'6\" heavy-duty straight blade",type:"Straight blade",w:2.59,spd:5.8,kg:1200,price:6200,lvl:2,col:0xc0392b,d:"Heavier frame for 3/4-ton trucks and small lots."},
pl5:{n:"Drift Boss 9' commercial straight blade",type:"Straight blade",w:2.74,spd:6,kg:1800,price:7100,lvl:3,col:0xc0392b,d:"Wide straight blade for one-ton trucks."},
pl6:{n:"Frostline 7'6\" V-plow",type:"V-plow",w:2.29,spd:5.6,kg:800,price:6400,lvl:2,col:0xe2b100,v:1,d:"Two wings: scoop, angle or V. Cuts through hard-packed snow."},
pl7:{n:"Drift Boss 8'6\" steel V-plow",type:"V-plow",w:2.59,spd:6.2,kg:1200,price:7700,lvl:3,col:0xc0392b,v:1,d:"Breaks drifts in V, then scoops. Keeps speed in deep snow."},
pl8:{n:"Drift Boss 8'6\" stainless V-plow",type:"V-plow",w:2.59,spd:6.8,kg:1200,price:9000,lvl:3,col:0xb8c0c8,v:1,d:"Stainless face never rusts and sheds snow fast."},
pl9:{n:"Polar Pro 9'6\" poly V-plow",type:"V-plow",w:2.9,spd:7,kg:1800,price:9900,lvl:4,col:0x222222,v:1,d:"Big poly V for one-ton trucks and commercial lots."},
pl10:{n:"Polar Pro 8'-10' expandable wing plow",type:"Expandable wing",w:3.05,spd:7,kg:1800,price:9600,lvl:4,col:0x2f5d9a,v:1,d:"Wings slide out to 10 ft for lots, in to 8 ft for tight drives."},
pl11:{n:"Polar Pro 9'-11' expandable wing plow",type:"Expandable wing",w:3.35,spd:7.4,kg:2600,price:11900,lvl:5,col:0x2f5d9a,v:1,d:"Wider wings for big commercial lots."},
pl12:{n:"Box King 10' containment plow",type:"Containment pusher",w:3.05,spd:7.2,kg:2600,price:10600,lvl:4,col:0xd35400,box:1,d:"Side walls carry the snow with you. No spill, no windrows."},
pl13:{n:"Box King 12' containment plow",type:"Containment pusher",w:3.66,spd:7.6,kg:3400,price:13800,lvl:5,col:0xd35400,box:1,d:"Moves the most snow per pass on wide open lots."},
pl14:{n:"Highway 11' one-way plow",type:"One-way municipal",w:3.35,spd:8.5,kg:3400,price:16800,lvl:6,col:0xf39c12,v:1,d:"Throws snow far to one side at road speed. Needs a Hauler 550 or bigger."},
pl15:{n:"Highway 11' V-plow with 4' wing",type:"Municipal V + wing",w:4.57,spd:9,kg:4400,price:22500,lvl:7,col:0xf39c12,v:1,d:"The best: V-plow plus a side wing clears 15 ft a pass. Cabover or Hauler 650."}};
var PLK=Object.keys(PLOWS);

/* ---------- 10 liquid de-icer spray booms (mount on trucks with tanks) ----------
   w = spray width (m), gpa = gallons used per 100 square meters (lower = more efficient). */
var BOOMS={
bm1:{n:"6' spot-spray bar (12V)",w:1.83,gpa:.9,price:1400,lvl:1,d:"One pump, fan nozzles. Driveways and walks."},
bm2:{n:"6'7\" 14-nozzle streamer bar",w:2.01,gpa:.75,price:2100,lvl:1,d:"Streamer nozzles lay brine in stripes. Less drift than fans."},
bm3:{n:"8' fan-nozzle spray bar",w:2.44,gpa:.85,price:2600,lvl:2,d:"Even full coverage across a lane."},
bm4:{n:"10' spray bar with wind flaps",w:3.05,gpa:.7,price:3600,lvl:2,d:"Flaps stop drift on windy mornings."},
bm5:{n:"12' folding spray bar",w:3.66,gpa:.7,price:4600,lvl:3,d:"Folds up for parking garages and drive-thrus."},
bm6:{n:"Boomless 3-nozzle sprayer",w:4.27,gpa:.8,price:5400,lvl:3,d:"Three big off-center nozzles throw a 14 ft pattern. Nothing to snag."},
bm7:{n:"16' two-section boom",w:4.88,gpa:.65,price:6900,lvl:4,d:"Turn each half on or off. Great for lot rows."},
bm8:{n:"20' hydraulic swing boom",w:6.1,gpa:.6,price:8900,lvl:5,d:"Swings out wide, folds for travel."},
bm9:{n:"3-lane 24' boom",w:7.32,gpa:.55,price:11500,lvl:6,d:"Treats three 8 ft lanes at once. Big lots in one pass."},
bm10:{n:"40' dual spray bar (combi)",w:9.5,gpa:.5,price:16000,lvl:7,d:"Highway-size twin bars. Huge lots in a few passes, least brine used."}};
/* b-1.0: every boom is a complete de-icer rig from a snow brand (made-up names): its own tank, pump and the boom on the rear bumper.
   On 350-class and bigger trucks it mounts in place of the spray skid. */
[["bm1","SnowEcks",100],["bm2","Buyerz",150],["bm3","Westerly",200],["bm4","Fishur",300],["bm5","Meyerson",300],["bm6","Hinikker",400],["bm7","Bossman",500],["bm8","Westerly",600],["bm9","Fishur",750],["bm10","Bossman",1000]].forEach(function(q){var B=BOOMS[q[0]];B.br=q[1];B.tank=q[2];B.n=q[1]+" "+B.n+" rig"});
var BMK=Object.keys(BOOMS);

/* ---------- new tools ---------- */
var WINTOOLS={
/* snow (winter only in the store). w "walk" = shovel walks and steps, w "plow" = clear a driveway or lot on foot */
shov1:{n:"Snow shovel",e:"🪏",w:"walk",also:["plow"],deck:.5,spd:.8,rate:1,price:30,lvl:1,kg:2,snow:1,d:"Walks and steps. Can do a driveway too, slowly."},
shov2:{n:"Ergonomic snow pusher",e:"🪏",w:"walk",also:["plow"],deck:.8,spd:.9,rate:1.5,price:65,lvl:1,kg:3,snow:1,d:"Wide pusher blade. 50% faster on walks."},
sb1:{n:"21\" single-stage snow blower",e:"❄️",w:"plow",also:["walk"],deck:.53,spd:1,rate:1.6,price:650,lvl:1,kg:30,bulk:1,gas:1,snow:1,d:"Light snow on driveways and walks."},
sb2:{n:"24\" two-stage snow blower",e:"❄️",w:"plow",also:["walk"],deck:.61,spd:1.05,rate:1.9,price:1150,lvl:2,kg:80,bulk:1,gas:1,snow:1,d:"Handles deep, wet snow."},
sb3:{n:"28\" two-stage snow blower",e:"❄️",w:"plow",also:["walk"],deck:.71,spd:1.1,rate:2.1,price:1550,lvl:2,kg:95,bulk:1,gas:1,snow:1,d:"Wider bucket, heated grips."},
sb4:{n:"30\" track-drive snow blower",e:"❄️",w:"plow",also:["walk"],deck:.76,spd:1.15,rate:2.3,price:2300,lvl:3,kg:120,bulk:1,gas:1,snow:1,d:"Tracks grip steep, icy drives."},
sb5:{n:"34\" commercial snow blower",e:"❄️",w:"plow",also:["walk"],deck:.86,spd:1.2,rate:2.5,price:3300,lvl:3,kg:160,big:1,gas:1,snow:1,d:"Pro machine. Needs a trailer."},
sb6:{n:"36\" power broom",e:"🧹",w:"plow",also:["walk"],deck:.91,spd:1.3,rate:2.6,price:2700,lvl:3,kg:110,big:1,gas:1,snow:1,d:"Sweeps light snow to bare pavement. Needs a trailer."},
sb7:{n:"Sidewalk tractor with 48\" blower",e:"🚜",w:"plow",also:["walk"],deck:1.22,spd:2,rate:3,price:9800,lvl:5,kg:700,big:1,ride:1,gas:1,snow:1,d:"Ride it down long walks and lots. Needs a trailer."},
/* aeration and overseeding (the big ones ride on mower trailers) */
aer1:{n:"Step-on core aerator",e:"🕳️",w:"aerate",deck:.25,spd:.8,rate:.6,price:45,lvl:1,kg:4,d:"Pull cores by hand. Fine for small lawns."},
aer2:{n:"18\" walk-behind core aerator",e:"🕳️",w:"aerate",deck:.46,spd:1,rate:1.2,price:2900,lvl:2,kg:110,big:1,gas:1,d:"Pulls real cores fast. Heavy: needs a trailer."},
aer3:{n:"24\" reciprocating aerator",e:"🕳️",w:"aerate",deck:.61,spd:1.1,rate:1.5,price:4800,lvl:3,kg:160,big:1,gas:1,d:"Deep cores even on hills. Needs a trailer."},
aer4:{n:"30\" stand-on aerator",e:"🕳️",w:"aerate",deck:.76,spd:1.9,rate:2.2,price:9500,lvl:4,kg:330,big:1,ride:1,gas:1,d:"Ride and aerate big lawns. Needs a trailer."},
seed1:{n:"Broadcast seed spreader",e:"🌱",w:"seed",deck:2.44,spd:1,rate:.8,price:90,lvl:1,kg:8,bulk:1,d:"Throws seed over the lawn. Best right after aerating."},
seed2:{n:"20\" walk-behind slit seeder",e:"🌱",w:"seed",deck:.51,spd:1,rate:1.3,price:3600,lvl:3,kg:150,big:1,gas:1,seedx:1,d:"Slices seed into the soil: much better grass. Needs a trailer."},
seed3:{n:"30\" stand-on aerator-seeder",e:"🌱",w:"seed",deck:.76,spd:1.9,rate:2,price:11500,lvl:5,kg:380,big:1,ride:1,gas:1,seedx:1,d:"Aerate and seed in one ride. Needs a trailer."}};

/* ---------- new work and pests ---------- */
var WINPE={
/* snow and ice */
plow:{n:"Plow the snow",e:"❄️",c:0xf4f7fa,k:"zone",svc:"snow",zone:1,swath:1,pave:1,snow:"cover",task:"plow",t:"Push the snow off the driveway or lot. Drive over it with a truck plow, or use a snow blower or shovel."},
deice:{n:"De-ice the pavement",e:"🧂",c:0x7aa0d0,k:"zone",svc:"snow",zone:1,swath:1,pave:1,snow:"wet",after:"plow",t:"After plowing, spray brine from a boom while you drive over it, or walk it with a spreader of ice melt."},
walk:{n:"Shovel the walk",e:"🪏",c:0xeef3f8,k:"task",svc:"snow",task:"walk",t:"Clear the sidewalk and front walk with a shovel or snow blower."},
steps:{n:"Salt the steps",e:"🧊",c:0xdff0ff,k:"patch",svc:"snow",snow:"ice",t:"Icy steps and entry. Spread ice melt. Check the temperature: rock salt stops working when it's very cold."},
/* rodents outside and in lawns */
rodstn:{n:"Exterior bait stations",e:"🟫",c:0x4a4a4a,k:"zone",svc:"rodent",zone:1,t:"Check and refill the locked bait stations around the outside of the building. Keeps rodents from moving in."},
ratburrow:{n:"Rat burrows",e:"🕳️",c:0x6a5a4a,k:"mound",svc:"rodent",at:"yard",t:"Holes along the foundation and under shrubs where Norway rats nest."},
/* aeration and overseeding (lawn programs) */
aerate:{n:"Core aerate the lawn",e:"🕳️",c:0x9a7a4a,k:"zone",svc:"lawn",zone:1,swath:1,task:"aerate",t:"Pull soil cores across the whole lawn so air, water and seed reach the roots. Walk it in passes."},
overseed:{n:"Overseed the lawn",e:"🌱",c:0x9ad06a,k:"zone",svc:"lawn",zone:1,swath:1,task:"seed",after:"aerate",t:"Spread new grass seed after aerating. Slit seeders give the best results."},
/* bare ground and vegetation management */
bareground:{n:"Bare ground treatment",e:"🚧",c:0xc0a060,k:"zone",svc:"veg",zone:1,t:"A long-lasting soil residual along fence lines, gravel lots and around equipment so nothing grows for months."},
fenceweed:{n:"Fence-line weeds",e:"🌿",c:0x5a9a3a,k:"plant",svc:"veg",weed:1,tall:1,t:"Weeds and grass breaking through along the fence."},
gravelweed:{n:"Weeds in the gravel",e:"🌱",c:0x6aaa3a,k:"plant",svc:"veg",weed:1,t:"Breakthrough weeds in a gravel lot or storage yard."},
crackweed:{n:"Pavement crack weeds",e:"🌱",c:0x7ab04a,k:"plant",svc:"veg",weed:1,t:"Weeds growing in cracks and expansion joints."},
mulchweed:{n:"Weeds in the mulch",e:"🌿",c:0x4a9a3a,k:"plant",svc:"rock",rock:1,weed:1,t:"Weeds poking up through a mulch bed."}};

/* ---------- new products (parody names; real active ingredients) ---------- */
P("BRN","Salt brine 23%","Sodium chloride brine","liquid","snow",1,12,"ice",{deice:1,steps:4},{cold:15,c:0x9fc4e8});
P("MGL","Magnesium chloride 30%","Magnesium chloride","liquid","snow",1,22,"ice",{deice:1,steps:3},{cold:-5,c:0x8ab0e0});
P("CCL","Calcium chloride 32%","Calcium chloride","liquid","snow",2,28,"ice",{deice:1,steps:2.5},{cold:-20,c:0x7aa0d8});
P("BTB","Beet-juice brine blend","Salt brine + beet juice","liquid","snow",2,24,"ice",{deice:1,steps:3},{cold:-10,c:0x9a5a5a});
P("KAC","Potassium acetate","Potassium acetate","liquid","snow",3,40,"ice",{deice:1,steps:2.2},{cold:-15,c:0xb0d0e8});
P("RKS","Rock salt (50 lb)","Sodium chloride","gran","snow",1,9,"ice",{deice:1,steps:3.5},{cold:15,c:0xe8e8e8});
P("TRS","Treated salt","Salt + magnesium chloride + corn by-product","gran","snow",1,16,"ice",{deice:1,steps:2.8},{cold:-5,c:0x8a7a5a});
P("CCP","Calcium chloride pellets","Calcium chloride","gran","snow",2,30,"ice",{deice:1,steps:2},{cold:-20,c:0xf4f4f4});
P("MGF","Magnesium chloride flakes","Magnesium chloride","gran","snow",1,24,"ice",{deice:1,steps:2.6},{cold:-5,c:0xdde8f0});
P("CMA","Pet-safe ice melt","Calcium magnesium acetate","gran","snow",2,34,"ice",{deice:1,steps:3},{cold:20,c:0xc8e0c8});
P("SSM","Sand & salt mix","Sand + sodium chloride","gran","snow",1,7,"ice",{deice:1,steps:4.5},{cold:15,c:0xb09a70});
/* lawn and yard rodents */
P("ZP","Zinc phosphide pellets","Zinc phosphide 2%","bait","rodent",3,45,"rod",{vole:2.4,gopher:2.8,ratburrow:3.2});
P("GPR","Gopher probe bait","Diphacinone grain bait","bait","rodent",2,38,"rod",{gopher:2.6});
P("GSC","Burrow gas cartridges","Sodium nitrate + sulfur","device","rodent",2,30,"rod",{mole:3.2,gopher:3,ratburrow:2.8});
P("HMT","Harpoon mole traps","Mechanical","trap","rodent",2,35,"rod",{mole:2.2});
P("VTS","Vole tube stations","Covered bait tubes","bait","rodent",2,42,"rod",{vole:2.2,rodstn:4.5});
P("EXR","Exterior station refills","Bromethalin bait blocks","bait","rodent",2,50,"rod",{rodstn:2.4,rodent:3.2});
/* bare ground, vegetation management and bed programs */
P("IMD","Mahara DG","Imazapyr + diuron","gran","veg",3,140,"veg",{bareground:3.5},{dur:90});
P("PRM","Gramitol 25E","Prometon","liquid","veg",3,95,"veg",{bareground:4.5,fenceweed:4,gravelweed:4},{dur:60,ns:1});
P("BRD","Lrovar I DF","Bromacil + diuron","liquid","veg",4,150,"veg",{bareground:3},{dur:120});
P("AMC","Nethod 240SL","Aminocyclopyrachlor","liquid","veg",4,160,"veg",{bareground:3.2,fenceweed:3,vines:3},{dur:90});
P("SMF","Bust XP","Sulfometuron methyl","liquid","veg",3,120,"veg",{bareground:3.6,gravelweed:3.5},{dur:75});
P("GLF","Linale","Glufosinate","liquid","veg",2,70,"veg",{fenceweed:2.2,gravelweed:2.2,crackweed:2.2,mulchweed:2.6,bedweed:2.4},{ns:1});
P("DQT","Teward","Diquat","liquid","veg",2,60,"veg",{crackweed:1.8,mulchweed:2,gravelweed:2.6},{ns:1});
P("PLG","Bcythe","Pelargonic acid (organic burndown)","liquid","veg",2,75,"veg",{crackweed:2.4,mulchweed:2.4,fenceweed:3},{ns:1});
P("FRH","Treehand 1.75G","Dimethenamid-P + pendimethalin","gran","rock",2,85,"pre",{rockpre:3},{dur:100});

(function(){
 var newK=["BRN","MGL","CCL","BTB","KAC","RKS","TRS","CCP","MGF","CMA","SSM","ZP","GPR","GSC","HMT","VTS","EXR","IMD","PRM","BRD","AMC","SMF","GLF","DQT","PLG","FRH"];
 newK.forEach(function(k){if(PK.indexOf(k)<0)PK.push(k)});
 for(var k in WINTOOLS){TOOLS[k]=WINTOOLS[k];TK.push(k)}
 for(var p in WINPE){PE[p]=WINPE[p];PE[p].ok={};PEK.push(p)}
 /* moles, voles and gophers are rodent jobs now (lawns), and their products need the rodent license */
 ["mole","vole","gopher"].forEach(function(p){PE[p].svc="rodent"});["MBT","CR","MTR","GPB","GTR"].forEach(function(k){if(PRs[k])PRs[k].lic="rodent"});
 /* existing products that also fit the new work */
 function more(k,o){if(PRs[k])for(var q in o)PRs[k].ok[q]=o[q]}
 more("BS",{rodstn:3});more("RB",{rodstn:3.3,ratburrow:3.4});more("BP",{ratburrow:3});more("CO2",{ratburrow:2.2});
 more("GL",{fenceweed:2.6,gravelweed:2.6,crackweed:2.4,mulchweed:2.4});more("IX",{rockpre:3.2});more("IND",{bareground:3.6});
 /* rebuild the problem -> product lookup for everything new */
 PEK.forEach(function(p){PE[p].ok={}});PK.forEach(function(k){for(var q in PRs[k].ok)if(PE[q])PE[q].ok[k]=PRs[k].ok[q]});
 AISLES.ice="❄️ Ice melt & de-icers";AISLES.veg="Bare ground & vegetation";
 LIC.snow={n:"Snow & ice management",e:"❄️",lvl:1,cost:0};LIC.veg={n:"Vegetation management",e:"🚧",lvl:3,cost:550};LK=Object.keys(LIC);
 SVC.snow={n:"Snow & ice",m:1};SVC.veg={n:"Bare ground & vegetation",m:.85};SVC.rock.n="Rock & mulch beds";
 PE.rockpre.n="Bed pre-emergent";PE.rockpre.t="Pre-emergent keeps rock and mulch beds weed-free for weeks. Spot-spray any breakthrough weeds later.";
 Object.assign(TASKW,{plow:"snow blower, shovel or truck plow",walk:"snow shovel or snow blower",aerate:"core aerator",seed:"seeder or seed spreader"});
 /* season weights for the new problems */
 var W=[{ratburrow:1,fenceweed:1.6,gravelweed:1.4,crackweed:1.4,mulchweed:2,rodstn:1},{fenceweed:2,gravelweed:2,crackweed:2,mulchweed:1.8,ratburrow:1.2},{ratburrow:1.8,fenceweed:1,gravelweed:1,crackweed:1,mulchweed:1},{}];
 W.forEach(function(w,i){for(var q in w)SEAS[i].w[q]=w[q]});
 SEAS[3].n="Winter";SEAS[3].snow=1})();

/* season lengths: spring, summer, fall 30 days, winter 10 days (a 100-day year) */
var SEASL=[30,30,30,10],YEARD=100;
function seasonDay(d){var y=((d||CO.day)-1)%YEARD;for(var i=0;i<4;i++){if(y<SEASL[i])return y+1;y-=SEASL[i]}return 1}
function isWinter(){return CO&&season()===3}
