/* Landscaping (1.0): mowers, trimmers, blowers, hedge and tree tools, trailers, and the work tasks they do.
   Tools here are normal hotbar tools with extra fields:
   w = what work it does (mow, trim, edge, blow, hedge, prune), rate = how fast it works (1 = normal),
   deck = mowing stripe width in meters, spd = how fast you move while using it, ride = you sit or stand on it,
   bag = pounds of clippings it can collect (0 = mulches / side-discharges), big = too big for a truck bed (needs a trailer),
   bulk = can't go in your pockets, gas = uses fuel and dulls its blade, tier = tree tool tier (pruning). */
var LANDT={
/* ---- 10 mowers, cheapest to best ---- */
mow1:{n:"Reel push mower",e:"🌀",w:"mow",deck:.45,spd:.9,rate:.6,bag:0,price:120,lvl:1,kg:10,bulk:1,d:"Quiet, no gas, 18\" stripe. Slow but cheap."},
mow2:{n:"21\" push mower",e:"🚜",w:"mow",deck:.53,spd:1,rate:.9,bag:40,price:280,lvl:1,kg:30,bulk:1,gas:1,d:"21\" stripe and a bag for clippings."},
mow3:{n:"21\" self-propelled mower",e:"🚜",w:"mow",deck:.53,spd:1.15,rate:1.1,bag:55,price:520,lvl:1,kg:36,bulk:1,gas:1,d:"Drives itself forward. Walk faster while mowing."},
mow4:{n:"30\" wide-area walk-behind",e:"🚜",w:"mow",deck:.76,spd:1.2,rate:1.3,bag:70,price:950,lvl:2,kg:55,bulk:1,gas:1,d:"30\" stripe. Still fits in a pickup bed."},
mow5:{n:"36\" commercial walk-behind",e:"🚜",w:"mow",deck:.91,spd:1.35,rate:1.5,bag:0,price:2400,lvl:2,kg:140,big:1,gas:1,d:"36\" side-discharge. Needs a trailer."},
mow6:{n:"42\" lawn tractor",e:"🚜",w:"mow",deck:1.07,spd:1.6,rate:1.6,bag:150,price:2100,lvl:3,kg:200,big:1,ride:1,gas:1,d:"Ride it. 42\" stripe with a big rear bagger."},
mow7:{n:"48\" zero-turn",e:"🏎️",w:"mow",deck:1.22,spd:2,rate:1.9,bag:0,price:3800,lvl:3,kg:280,big:1,ride:1,gas:1,d:"Turns on the spot. 48\" stripe."},
mow8:{n:"52\" stand-on mower",e:"🏎️",w:"mow",deck:1.32,spd:2.1,rate:2.1,bag:0,price:6900,lvl:4,kg:320,big:1,ride:1,gas:1,d:"Compact pro mower. Hop on and off fast."},
mow9:{n:"61\" commercial zero-turn",e:"🏎️",w:"mow",deck:1.55,spd:2.4,rate:2.4,bag:0,price:10500,lvl:5,kg:420,big:1,ride:1,gas:1,d:"Big pro deck for parks and estates."},
mow10:{n:"72\" diesel out-front mower",e:"🏎️",w:"mow",deck:1.83,spd:2.5,rate:2.8,bag:0,price:18500,lvl:6,kg:600,big:1,ride:1,gas:1,d:"The best: 72\" stripe for golf courses and fields."},
/* ---- trimming, edging, blowing ---- */
trim1:{n:"String trimmer",e:"🛠️",w:"trim",also:["edge"],rate:1,price:160,lvl:1,kg:6,bulk:1,gas:1,d:"The weed whacker. Cleans up the tall grass a mower leaves and edges the lawn with a thin brown line."},
trim2:{n:"Pro string trimmer",e:"🛠️",w:"trim",also:["edge"],rate:1.6,price:380,lvl:2,kg:7,bulk:1,gas:1,d:"Bigger engine, thicker line, wider reach. Trims and edges faster."},
edge1:{n:"Stick edger",e:"📏",w:"edge",also:["trim"],rate:1,price:290,lvl:1,kg:9,bulk:1,gas:1,d:"A blade instead of string. Cuts the same clean brown line around a lawn as a trimmer."},
blow1:{n:"Handheld blower",e:"💨",w:"blow",rate:1,price:150,lvl:1,kg:4,bulk:1,gas:1,d:"Blow clippings off walks and drives. Clears fall leaves."},
blow2:{n:"Backpack blower",e:"💨",w:"blow",rate:1.9,price:520,lvl:2,kg:10,bulk:1,gas:1,d:"Twice the air. Leaf season's best friend."},
/* ---- shrubs and trees (pruning types follow the ANSI A300 standard) ---- */
hedge0:{n:"Electric hedge trimmer",e:"✂️",w:"hedge",rate:.85,price:130,lvl:1,kg:4,bulk:1,bat:1,nob:1,d:"Quiet and light, and it never needs gas. Shapes boxwoods and other bushes back to a clean square."},
hedge1:{n:"Gas hedge trimmer",e:"✂️",w:"hedge",rate:1,price:220,lvl:1,kg:5,bulk:1,gas:1,d:"Shape shrubs and hedges."},
hedge2:{n:"Extended-reach hedge trimmer",e:"✂️",w:"hedge",rate:1.6,price:480,lvl:3,kg:7,bulk:1,gas:1,d:"Reaches tall hedges. 60% faster."},
prun1:{n:"Pruners & loppers",e:"✂️",w:"prune",tier:1,rate:.8,price:45,lvl:1,kg:2,d:"Small cuts. Good for crown cleaning."},
prun2:{n:"Pruning saw",e:"🪚",w:"prune",tier:2,rate:1,price:60,lvl:1,kg:1,d:"Clean cuts on bigger limbs. Crown raising."},
prun3:{n:"Pole saw",e:"🪓",w:"prune",tier:3,rate:1.2,price:260,lvl:2,kg:6,bulk:1,gas:1,d:"Cut high limbs from the ground. Crown thinning."},
prun4:{n:"Chainsaw",e:"🪚",w:"prune",tier:4,rate:2,price:420,lvl:3,kg:7,bulk:1,gas:1,rough:1,d:"Fast, heavy cuts. Crown reduction. Too rough for fine pruning."},
prun5:{n:"Towable boom lift",e:"🏗️",w:"prune",tier:5,rate:2.4,price:9000,lvl:5,kg:900,big:1,d:"Get up in the canopy. Every pruning type, fast and clean."}};

/* Trailers: one per truck, bought at the vehicle dealer. lbs = yard waste it holds, mow = mower spots, chip = turns brush into wood chips. */
var TRAILERS={
util:{n:"5×8 utility trailer",e:"🛒",price:900,lvl:1,lbs:600,mow:1,d:"1 mower spot, 600 lb of yard waste."},
land:{n:"6×12 landscape trailer",e:"🛒",price:2200,lvl:2,lbs:1200,mow:2,d:"Ramp gate, 2 mower spots, 1,200 lb of yard waste."},
enc:{n:"7×14 enclosed trailer",e:"📦",price:5200,lvl:3,lbs:800,mow:3,d:"Locks up 3 mowers. 800 lb of yard waste."},
dump:{n:"7×14 dump trailer",e:"🚛",price:6800,lvl:3,lbs:3000,mow:0,d:"3,000 lb of yard waste, tips in seconds. No mower spots."},
chip:{n:"Brush chipper",e:"🪵",price:8500,lvl:4,lbs:2000,mow:0,chip:1,d:"Chips brush on the spot (2,000 lb). Sell the chips as mulch at the dump."}};
var TRLK=Object.keys(TRAILERS);

/* Work tasks at a property. task = which tool kind does it, debris = lb of yard waste it leaves behind per job,
   min = lowest tree tool tier that can do it properly. */
var LANDPE={
mow:{n:"Mow the lawn",e:"🟩",c:0x7fd36a,k:"zone",svc:"mow",zone:1,swath:1,task:"mow",debris:40,t:"Mow the whole lawn in stripes. Bigger decks cover more per pass."},
leaves:{n:"Leaf cleanup",e:"🍂",c:0xd08a2a,k:"zone",svc:"mow",zone:1,swath:1,task:"blow",debris:120,t:"Blow the fall leaves off the lawn into a pile."},
trim:{n:"Trim & edge the lawn",e:"🌿",c:0x9ad06a,k:"task",svc:"mow",task:"trim",at:"edge",debris:8,t:"Walk around the edge of the lawn with a string trimmer. It cuts the tall grass the mower left and edges a thin brown line."},
edge:{n:"Edge the walk",e:"📏",c:0xc8c0a0,k:"task",svc:"mow",task:"edge",at:"walk",debris:5,t:"Cut a clean line where the lawn meets the sidewalk and driveway."},
blow:{n:"Blow off clippings",e:"💨",after:"trim",c:0xdedede,k:"task",svc:"mow",task:"blow",at:"walk",t:"Blow the clippings off the driveway and walks before you leave."},
hedge:{n:"Shape the bushes",e:"🪴",c:0x3f8a3a,k:"task",svc:"tree",task:"hedge",at:"shrub",debris:30,t:"Walk around the bush with a hedge trimmer and cut the shaggy growth back to a clean square."},
cclean:{n:"Crown cleaning",e:"🌲",c:0x8a6a3a,k:"task",svc:"tree",task:"prune",at:"tree",min:1,debris:60,t:"Remove dead, broken and diseased branches."},
craise:{n:"Crown raising",e:"🌲",c:0x8a6a3a,k:"task",svc:"tree",task:"prune",at:"tree",min:2,debris:90,t:"Lift low limbs to clear the sidewalk, driveway or roof."},
cthin:{n:"Crown thinning",e:"🌲",c:0x8a6a3a,k:"task",svc:"tree",task:"prune",at:"tree",min:3,debris:120,t:"Take out select branches so light and air get through. Keep the tree's shape."},
creduce:{n:"Crown reduction",e:"🌲",c:0x8a6a3a,k:"task",svc:"tree",task:"prune",at:"tree",min:4,debris:200,t:"Shorten the tree's height or spread, cutting back to a strong side branch. Never top a tree."}};
var TASKW={mow:"mower",trim:"string trimmer",edge:"edger",blow:"blower",hedge:"hedge trimmer",prune:"pruning tool"};

(function(){for(var k in LANDT){TOOLS[k]=LANDT[k];TK.push(k)}
 for(var p in LANDPE){PE[p]=LANDPE[p];PE[p].ok={};PEK.push(p)}
 LIC.mow={n:"Lawn mowing & trimming",e:"🚜",lvl:1,cost:150};LIC.tree={n:"Tree & shrub trimming",e:"🌳",lvl:2,cost:350};
 LK=Object.keys(LIC);SVC.mow={n:"Mowing & trimming",m:.7};SVC.tree={n:"Tree & shrub trimming",m:1.25};
 /* seasons: leaves fall in autumn, grass grows fastest in spring */
 SEAS.forEach(function(S,i){S.grow=[.55,.5,.3,.05][i]})})();
function toolOf(s){return s&&s.t?TOOLS[s.k]:null}
