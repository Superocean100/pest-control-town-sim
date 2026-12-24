/* The wider catalog: turf diseases, lawn weeds and insects, tree and shrub diseases and insects, more household, outdoor,
   wildlife and bird pests, and the products that really treat them. Loads after the other lists and before levels.js.
   Seasons and treatments follow university extension guides for turf and landscape plants; product names are parodies.
   A pest's look is in src/game/pestlook.js. LVL2 = the level each one opens at (levels.js reads it). */
var LVL2={},CAT2=[];
(function(){
 function A(k,o,lv,w){PE[k]=o;LVL2[k]=lv;CAT2.push(k);if(w)w.forEach(function(v,i){SEAS[i].w[k]=v})}
 /* ---------- lawn diseases: [spring, summer, fall, winter] ---------- */
 function D(k,n,e,c,lv,w,t){A(k,{n:n,e:e,c:c,k:"patch",svc:"lawn",lawn:1,dis:1,t:t},lv,w)}
 D("largepatch","Large patch","🟠",0xc08a3a,28,[2.2,0,2.2,0],"Big round patches in warm-season grass with a fiery orange edge, in cool, wet spring and fall weather.");
 D("pythium","Pythium blight","🧶",0x5a5a38,34,[.2,2.2,.3,0],"Greasy, matted streaks with white cottony growth on hot, humid mornings. It spreads fast, with the drainage.");
 D("redthread","Red thread","🧵",0xd8707a,25,[2,.6,1.6,.2],"Pinkish patches with red threads growing out of the leaf tips. Common in hungry, slow-growing lawns.");
 D("grayleaf","Gray leaf spot","🩶",0x9a9068,40,[0,1.8,1.8,0],"Scorched-looking turf with twisted tips and gray spots, in late summer and early fall.");
 D("springdead","Spring dead spot","⭕",0xd8c890,44,[2.6,.3,.8,0],"Sunken, straw-colored circles in bermudagrass as it wakes up in spring, in the same places every year.");
 D("snowmold","Snow mold","❄️",0xd8d4cc,31,[2.4,0,.3,0],"Matted gray-white or pinkish circles where the snow sat all winter.");
 D("summerpatch","Summer patch","🎯",0xc8a850,38,[.1,2.2,.6,0],"Rings of dead bluegrass with green in the middle, like a frog's eye. The roots rotted weeks earlier.");
 D("takeall","Take-all root rot","🕳️",0xb8a040,49,[1.4,1.6,1,0],"Yellow, thinning turf with short black roots that pulls up easily.");
 D("turfanth","Turf anthracnose","🟨",0xc89a3a,45,[.6,1.8,.8,0],"Bronze-yellow patches in stressed grass, with tiny black spines on the leaves.");
 D("melting","Leaf spot & melting out","🟣",0x8a6a5a,26,[2,.6,1.2,.2],"Purple-brown spots on the blades, then the whole lawn thins and 'melts' away.");
 D("necroring","Necrotic ring spot","💍",0xb87a4a,52,[1.6,1,1.8,0],"Sunken, reddish rings a foot or more wide that come back each spring and fall.");
 D("turfmildew","Turf powdery mildew","🌫️",0xd8e0d8,19,[1.6,.4,1.8,.1],"Shady grass that looks dusted with flour.");
 D("slime","Slime mold","🫧",0x8a8aa0,16,[1.2,1.2,1,0],"Gray or purple soot-like crust on the blades after rain. Ugly but harmless: rinse, rake or treat it.");
 /* ---------- lawn insects & mites ---------- */
 function I(k,n,e,c,lv,w,t){A(k,{n:n,e:e,c:c,k:"patch",svc:"lawn",lawn:1,ins:1,t:t},lv,w)}
 I("molecrk","Mole crickets","🦗",0x9a7a4a,36,[1.4,2,1,0],"Spongy ground and little tunnels just under the surface. They dig with shovel-shaped front legs.");
 I("cutworm","Cutworms","🐛",0x7a6a4a,22,[1.4,1.4,.8,0],"Round, chewed-down pockmarks. The fat caterpillars curl into a C when you find them.");
 I("spittlebug","Two-lined spittlebugs","💦",0x7a8a3a,33,[.4,1.8,1,0],"Blobs of white spit in the thatch and black bugs with two orange stripes.");
 I("greenbug","Greenbug aphids","🟢",0xc89a40,39,[1,1.6,.6,0],"Burnt-orange grass under the trees, covered in tiny green aphids.");
 I("turfmite","Turf mites","🔴",0xc0b890,30,[1.8,.4,1,.4],"Silvery, stippled grass near sunny walls, with specks that move.");
 I("cranefly","Crane fly larvae","🪱",0x8a8468,43,[1.8,.2,1.4,.2],"Tough gray-brown 'leatherjackets' eating the roots in wet lawns.");
 I("turfnema","Sting nematodes","🪱",0xb0a060,55,[1,1.6,.8,0],"Weak, wilting patches in sandy soil with stubby roots. The worms are too small to see.");
 /* ---------- lawn weeds ---------- */
 function W(k,n,e,c,lv,w,t,x){var o={n:n,e:e,c:c,k:"plant",svc:"lawn",lawn:1,weed:1,t:t};for(var q in x||{})o[q]=x[q];A(k,o,lv,w)}
 W("goosegrass","Goosegrass","🌾",0xc8d8b0,13,[.8,2,.6,0],"Flat, tough clumps with a silver-white center, right where people walk.",{wide:1});
 W("dallisgrass","Dallisgrass","🌾",0x9ab05a,41,[1.2,2,1,0],"Coarse clumps that shoot up tall seed heads dotted with black.",{tall:1});
 W("kyllinga","Green kyllinga","🟢",0x8ad05a,43,[.6,2,.8,0],"A mat of fine sedge with round green seed heads on top.");
 W("wildonion","Wild onion & garlic","🧅",0x5aa05a,11,[2.4,0,.8,1.5],"Thin, waxy leaves taller than the lawn. Smells like dinner when you mow.",{tall:1});
 W("oxalis","Yellow woodsorrel","💛",0xf0e040,10,[1.2,1.8,1,0],"Clover-like leaves shaped like little hearts, with yellow flowers.");
 W("groundivy","Creeping Charlie","🌀",0x8a70d0,20,[2,.8,1.6,.3],"Round, scalloped leaves on creeping stems with purple flowers, in the shade.",{wide:1});
 W("torpedo","Torpedograss","🚀",0x7aa060,50,[.8,1.8,1,0],"Stiff blades from sharp, torpedo-tipped runners. One of the worst to get rid of.",{tall:1});
 W("dollarweed","Dollarweed","🪙",0x4aa84a,17,[1.4,1.8,1,.1],"Shiny round leaves held up like umbrellas. A sign of soggy ground.");
 W("sandbur","Sandbur","🌵",0xd0b070,31,[.6,1.8,1.2,0],"Low grass with spiny burs that stick to socks and paws.",{wide:1});
 W("knotweed","Prostrate knotweed","🪢",0x6a8a5a,15,[1.6,1.4,.5,0],"Wiry mats on hard, packed soil along driveways.",{wide:1});
 W("speedwell","Speedwell","💙",0x6a90f0,18,[2.2,.3,1,.8],"Low mats with tiny blue flowers in early spring.");
 W("burweed","Lawn burweed","📌",0x9a8a50,23,[2.4,0,.8,1.4],"Ferny little rosettes that turn into sharp stickers by late spring.");
 W("medic","Black medic","🍀",0xe8d030,9,[1.2,1.8,.8,0],"Looks like clover, with little yellow balls that turn into black seeds.");
 W("doveweed","Doveweed","🕊️",0xa080d8,46,[.2,2,1,0],"Shiny, grass-like mats with small purple flowers in wet summer lawns.",{wide:1});
 /* ---------- tree & shrub diseases ---------- */
 function T_(k,n,e,c,lv,w,t,ins){var o={n:n,e:e,c:c,k:"tree",svc:"tree",at:"tree",t:t};o[ins?"ins":"dis"]=1;A(k,o,lv,w)}
 T_("treeanth","Anthracnose","🍁",0x7a4a2a,20,[2.4,.6,.3,0],"Brown blotches along the leaf veins and early leaf drop on sycamore, ash, maple and dogwood after a wet spring.");
 T_("applescab","Apple scab","🍏",0x4a4a2a,18,[2.2,.8,.2,0],"Olive-black velvety spots on crabapple and apple leaves.");
 T_("fireblight","Fire blight","🔥",0x3a2018,33,[2.6,.6,0,0],"Blackened shoots bent over like a shepherd's crook on pears, apples and crabapples. Bacteria, not a fungus.");
 T_("cedarrust","Cedar-apple rust","🟠",0xf08020,27,[2.4,.8,.2,0],"Bright orange spots on apple and hawthorn leaves, and jelly-like orange galls on nearby cedars.");
 T_("needlecast","Needle cast","🌲",0x8a5a30,38,[2,.6,.8,0],"The inner needles of the spruce or pine turn purple-brown and fall off, from the bottom up.");
 T_("oakwilt","Oak wilt","🍂",0xa06a30,56,[1.4,1.6,.4,0],"Oak leaves bronze from the tips and drop in summer, starting at the top. Can kill a red oak in weeks.");
 T_("dutchelm","Dutch elm disease","🚩",0xc8a030,51,[1,2,.3,0],"One branch flags yellow, then the rest of the elm follows. Spread by bark beetles and roots.");
 T_("blackspot","Rose black spot","🌹",0x1a1a1a,16,[1.6,1.8,1,0],"Fringed black spots on yellowing rose leaves.");
 T_("rootrot","Phytophthora root rot","🥀",0xa09050,42,[1.6,1.6,1,0],"Dull, wilting shrubs in soggy soil with brown, rotten roots.");
 T_("canker","Cytospora canker","💧",0xe0e0e8,47,[1,1.6,.8,.3],"White resin dripping down the trunk and dead lower branches. A spruce disease, blue spruce above all.");
 T_("tarspot","Tar spot","⚫",0x111111,24,[.1,1.2,2.4,0],"Raised black blotches like drips of tar on maple leaves.");
 T_("sooty","Sooty mold","🖤",0x222222,21,[.8,1.8,1,0],"Black film on the leaves, growing on the honeydew that aphids and scale leave behind.");
 T_("boxblight","Boxwood blight","🟫",0x9a7a4a,45,[1.6,1.4,1.4,0],"Brown leaves with dark rings and black streaks on the stems, then bare boxwoods.");
 T_("leafscorch","Bacterial leaf scorch","🟡",0xc09040,58,[0,1.6,2,0],"Brown leaf edges with a yellow halo in late summer, a little worse every year.");
 T_("peachcurl","Peach leaf curl","🍑",0xe06a6a,26,[2.4,.2,.2,0],"Thick, puckered red leaves on peach and nectarine trees in spring.");
 T_("redtip","Photinia leaf spot","🔴",0xa02a3a,23,[2,.6,1.6,.2],"Red-purple spots all over red-tip photinia and Indian hawthorn hedges.");
 /* ---------- tree & shrub insects & mites ---------- */
 T_("spidermite","Spider mites","🕸️",0xc8a060,17,[1,2.4,1,0],"Bronzed, dusty-looking needles and leaves with fine webbing in hot, dry weather.",1);
 T_("lacebug","Lace bugs","🔲",0xe0e0d0,25,[1.6,1.8,.8,0],"Leaves bleached with white dots, and black specks underneath. Each kind sticks to its own plant: azaleas, sycamores, oaks.",1);
 T_("spongy","Spongy moth caterpillars","🐛",0x4a4a5a,32,[2.6,.6,0,0],"Hairy caterpillars with blue and red dots. Oaks are their favorite, then birch, aspen, willow and apple.",1);
 T_("adelgid","Hemlock woolly adelgid","☁️",0xf4f4f4,43,[1.8,.3,1.4,1],"White, woolly balls along the undersides of hemlock twigs.",1);
 T_("lanternfly","Spotted lanternflies","🏮",0xc04040,49,[.4,1.8,2.4,0],"Gray-spotted wings with a flash of red, swarming trunks and dripping honeydew.",1);
 T_("barkbeetle","Pine bark beetles","🪵",0x6a3a1a,46,[1.4,2,1,0],"Popcorn-like pitch tubes on the pine's trunk and reddish needles.",1);
 T_("leafminer","Leafminers","〰️",0xd8d8a0,28,[2,1.2,.4,0],"Winding white trails inside the leaves of birch, holly and boxwood.",1);
 T_("sawfly","Sawfly larvae","🐛",0x6aa03a,22,[2,1,.8,0],"Groups of green, black-headed larvae that rear up together while they strip a pine.",1);
 T_("mealybug","Mealybugs","⚪",0xf0ece0,30,[1,1.8,1,0],"White, cottony bugs packed into the branch joints.",1);
 T_("whitefly","Whiteflies","🤍",0xfafafa,29,[.8,1.8,1.4,0],"A cloud of tiny white insects when you shake the branch.",1);
 T_("thrips","Thrips","➖",0xb8a060,35,[1.4,1.8,.8,0],"Silvery, curled leaves and scarred blooms.",1);
 T_("fallweb","Fall webworms","🕸️",0xe0dcc8,19,[0,1.2,2.4,0],"Big silk nests wrapped around the ends of the branches.",1);
 T_("gallmite","Gall mites","🔴",0xd04050,37,[2,1.2,.2,0],"Red, pimple-like bumps all over the leaves. Maples get it most.",1);
 T_("vineweevil","Black vine weevils","🪲",0x2a2a2a,40,[1.2,1.8,.8,0],"Notched leaf edges on yews and rhododendrons. The grubs eat the roots.",1);
 /* pests of one kind of tree */
 T_("birchborer","Bronze birch borers","🪲",0x6a5030,39,[1.6,2,.6,0],"The birch dies back from the top down, with D-shaped holes and raised ridges in the white bark. Only birches get it.",1);
 T_("dogborer","Dogwood borers","🦟",0x203050,34,[2,1.6,.6,0],"Peeling bark and sawdust where the clear-winged moth's grubs tunnel. Mostly dogwoods, sometimes apples and oaks.",1);
 T_("peachborer","Peachtree borers","🍑",0x24386a,31,[1.4,2,1,0],"Gummy sap mixed with sawdust oozing at the foot of peach and cherry trees.",1);
 T_("crapescale","Crape myrtle bark scale","⚪",0xf0ecec,27,[1.4,2,1,0],"White felt-like bumps that bleed pink when squashed, and black trunks. Crape myrtles only.",1);
 T_("tulipscale","Tuliptree scale","🐢",0xb08a60,36,[1,2,1.4,0],"Turtle-shaped bumps lining the twigs of tulip poplars and magnolias, dripping honeydew.",1);
 T_("palmbronze","Lethal bronzing","🌴",0x9a6a34,50,[1,2,1,0],"The palm's fronds turn bronze from the bottom up. Injections every few months protect the ones that aren't too far gone.");
 /* ---------- beds ---------- */
 function R_(k,n,e,c,lv,w,t,x){var o={n:n,e:e,c:c,k:"plant",svc:"rock",rock:1,weed:1,t:t};for(var q in x||{})o[q]=x[q];A(k,o,lv,w)}
 R_("bindweed","Field bindweed","🔔",0xf0e0f0,26,[1.2,2,.8,0],"Twining vines with white trumpet flowers and roots that go down for yards.",{wide:1});
 R_("horsetail","Horsetail","🎋",0x5a8a4a,42,[1.8,1.2,.4,0],"Jointed, bottle-brush stems pushing up through the rocks.",{tall:1});
 R_("kudzu","Kudzu","🍃",0x3a8a3a,48,[.6,2,.8,0],"The vine that ate the South: big three-part leaves swallowing everything.",{tall:1});
 /* ---------- household, outdoor, wildlife and birds. "from" = the pest whose products also work, times m ---------- */
 var CP=[];function H(k,n,e,c,svc,kind,like,from,lv,w,t,x,f){var o={n:n,e:e,c:c,k:kind,svc:svc,t:t};if(like)o.like=like;for(var q in x||{})o[q]=x[q];A(k,o,lv,w);CP.push([k,from,f])}
 H("bbroach","Brown-banded roaches","🪳",0x9a6a3a,"pest","bug","roach","roach",18,null,"Small roaches with pale bands, up high in cabinets and electronics instead of the kitchen sink.",{mob:1,night:1});
 H("orroach","Oriental roaches","🪳",0x1a0f0a,"pest","bug","silverfish","amroach",24,[1.4,1.2,1,.6],"Shiny black 'water bugs' from drains, crawlspaces and damp basements.",{mob:1,night:1});
 H("pharaoh","Pharaoh ants","🐜",0xc89040,"pest","bug","roach","ant",29,null,"Tiny yellow ants in warm walls. Bait only: sprays make the colony split.",{mob:1},function(k){return PRs[k].form==="bait"||PRs[k].form==="gran"});
 H("widow","Black widow spiders","🕷️",0x0a0a0a,"pest","bug","spider","spider",33,[1,1.8,1.6,.4],"Glossy black with a red hourglass, in messy webs under decks and in meter boxes.");
 H("recluse","Brown recluse spiders","🕷️",0x9a7040,"pest","bug","silverfish","spider",44,[1.2,1.8,1,.6],"Plain brown with a violin on the back, hiding in boxes and closets.",{night:1});
 H("clothmoth","Clothes moths","🦋",0xd8c090,"pest","fly","silverfish","pantry",27,null,"Holes in the wool sweaters and little silk cases in the closet.");
 H("carpetbtl","Carpet beetles","🪲",0xa07040,"pest","bug","silverfish","silverfish",20,[2,1.2,1,.8],"Speckled little beetles on the windowsill and bristly larvae eating the rug.");
 H("springtail","Springtails","⚪",0x8a8a9a,"pest","bug","silverfish","silverfish",12,[2,1,1,.6],"Specks that jump like fleas around damp sinks and foundations.");
 H("booklice","Booklice","📖",0xe0d8c0,"pest","bug","silverfish","silverfish",15,[1,1.6,1,.6],"Pale, pinhead-size bugs in humid cupboards, books and boxes.");
 H("pillbug","Pill bugs","🔘",0x5a6068,"pest","bug","termite","millipede",7,[1.8,1.2,1,.2],"Little gray armadillos that roll up into a ball. They come in from wet mulch.");
 H("weevil","Rice & grain weevils","🌾",0x5a3018,"pest","bug","silverfish","pantry",21,null,"Snouted brown beetles in the rice, flour and birdseed.");
 H("clusterfly","Cluster flies","🪰",0x5a5a4a,"pest","fly","spider","fly",31,[1,.2,2.4,1.6],"Slow, sleepy flies crowding sunny attic windows in fall.");
 H("gnat","Fungus gnats","🪴",0x2a2a2a,"pest","fly","roach","fruitfly",13,null,"Tiny dark flies hovering over wet potted plants.");
 H("ladybeetle","Asian lady beetles","🐞",0xd8601a,"pest","bug","spider","boxelder",30,[1,.4,3,1.2],"Orange ladybugs with an 'M' on the head piling into the walls every fall. They smell and stain.");
 H("muddauber","Mud daubers","🏺",0x2a2a5a,"pest","fly","wasp","wasp",11,[1.4,2,.8,0],"Thin-waisted wasps building mud pipes under the eaves.",{nest:1});
 H("cicadakill","Cicada killers","🐝",0xc06a2a,"pest","fly",null,"yellowjacket",37,[0,2.4,.6,0],"Giant wasps digging burrows in dry, sunny dirt.",{at:"lawn",big:1});
 H("formosan","Formosan termites","🪵",0xd08a40,"termite","bug","termite","termite",22,[2,1.6,.8,.4],"Super-size colonies with orange, teardrop-headed soldiers and carton nests in the walls.");
 H("dampwood","Dampwood termites","🪵",0xb86a4a,"termite","bug","termite","drywood",36,[1,1.4,1,.4],"Large termites living in wet, rotting wood. Fix the leak too.");
 H("roofrat","Roof rats","🐀",0x2a2a2e,"rodent","bug","rodent","rodent",26,[1,1,1.8,2],"Sleek black climbers with long tails, running the wires and nesting in attics.",{mob:1,night:1,big:1});
 H("noseeum","No-see-ums","🦟",0x555555,"outdoor","fly",null,"mosquito",29,[1.6,2,.8,0],"Biting midges so small they fly through window screens.",{night:1});
 H("harvestant","Harvester ants","🐜",0xa03a1a,"outdoor","mound",null,"fireant",39,[1,2,.8,0],"Big red ants around a bare, gravelly circle. The sting really hurts.");
 H("groundhog","Groundhogs","🦫",0x7a5a3a,"wild","bug",null,"skunk",36,[1.6,1.6,1,0],"A big burrow under the shed and a garden eaten to the ground.",{mob:1,big:1,at:"yard"});
 H("rabbit","Rabbits","🐇",0x9a8468,"wild","bug",null,"skunk",30,[2,1.4,1,.6],"Clean-cut stems, little round droppings and nests in the lawn.",{mob:1,big:1,at:"lawn"});
 H("snake","Snakes","🐍",0x4a5a3a,"wild","bug",null,"skunk",42,[1.6,2,1,0],"A snake by the wood pile. Usually harmless, never welcome.",{mob:1,big:1,at:"yard"},function(k){return k!=="PR"});
 H("crow","Crows","🐦‍⬛",0x0f0f18,"bird","fly",null,"starling",33,[1,1,1.6,2],"Noisy roosts by the hundred and garbage bags torn open.",{big:1,at:"eave"});
 H("gull","Gulls","🕊️",0xf0f0f0,"bird","fly",null,"pigeon",41,[1.6,1.6,1,.8],"Flat roofs covered in nests, and stolen french fries.",{big:1,at:"eave"},function(k){return k!=="AVI"});
 H("swallow","Cliff swallows","🐦",0x2a4a8a,"bird","fly",null,"woodpecker",46,[2.4,1.4,0,0],"Mud nests under the eaves. They're protected, so you keep them away; you can't remove active nests.",{at:"eave"});
 H("batbug","Bat bugs","🛏️",0x6a2a1a,"bedbug","bug","bed","bed",47,null,"Bed bug look-alikes that came down from bats in the attic. The bats have to go too.");
 CP.forEach(function(c){Object.keys(PRs).forEach(function(k){var v=PRs[k].ok[c[1]];if(v&&(!c[2]||c[2](k)))PRs[k].ok[c[0]]=v})});
 delete PRs.WP.ok.swallow;PRs.NET.ok.swallow=2.2;PRs.BGL.ok.swallow=3.2;PRs.WP.ok.swallow=3;

 /* ---------- existing products: what else they treat ---------- */
 function M(k,o){if(PRs[k])for(var p in o)PRs[k].ok[p]=o[p]}
 M("FG",{largepatch:2.4,pythium:3.8,redthread:2.6,grayleaf:3,summerpatch:2.4,takeall:2.2,necroring:3,snowmold:3.2,springdead:3.5,melting:2.8});
 M("FLU",{largepatch:2.2,redthread:2.4,summerpatch:2.6,takeall:2.6,grayleaf:3.2});
 M("PRO",{redthread:3,snowmold:3,springdead:3.6,summerpatch:3.4,turfmildew:2.2,turfanth:3.2,necroring:3,applescab:3,cedarrust:2.8,treeanth:3.4,redtip:3});
 M("TEB",{springdead:2.4,largepatch:3,summerpatch:3,necroring:2.6,snowmold:3,takeall:3.4});
 M("CHL",{redthread:3.4,melting:2.6,grayleaf:3,snowmold:3.4,turfanth:3,slime:2.6,needlecast:2.4,blackspot:2.4,treeanth:2.6,boxblight:2.4,redtip:2.2,applescab:2.8,tarspot:3});
 M("SUL",{turfmildew:2.8,blackspot:3.4,applescab:3.6,turfmite:3.4,gallmite:3});
 M("TFG",{applescab:2.6,cedarrust:2.4,tarspot:2.6,treeanth:3,blackspot:3,redtip:2.6});
 M("TPR",{fireblight:2.8,blackspot:3.4,canker:2.2,boxblight:3,oakwilt:4.5,dutchelm:4,treeanth:3.4,fallweb:2.4,tarspot:3.4,needlecast:4});
 M("BFG",{cutworm:2.8,molecrk:3.4,spittlebug:2.6,turfmite:3,greenbug:3.4});
 M("B",{cutworm:3,spittlebug:2.8,turfmite:2.6,lanternfly:3,sawfly:3,barkbeetle:3.4,vineweevil:2.8});
 M("ID",{molecrk:3.2,greenbug:2.6,spittlebug:3});
 M("IMG",{cranefly:2.6,greenbug:2.8,molecrk:4});M("GRC",{cutworm:2.2,cranefly:2.8,molecrk:3.6});M("GR",{cutworm:3,cranefly:3.4});
 M("BT",{cutworm:3.4,spongy:2,fallweb:2.2});M("NEM",{molecrk:3,cutworm:3.2,cranefly:3,vineweevil:2.6});
 M("HO",{spidermite:2.6,adelgid:2.8,whitefly:3,mealybug:3,gallmite:2.6,sooty:2.8,lacebug:3.2});
 M("IS",{spidermite:3.2,lacebug:2.8,whitefly:2.8,mealybug:2.8,thrips:3.2,sooty:2.2,adelgid:3.4,greenbug:4});
 M("SYS",{adelgid:2.4,lacebug:2.2,whitefly:2.8,mealybug:3,leafminer:3,vineweevil:3});
 M("DIN",{adelgid:2,lanternfly:2.2,lacebug:2.2,whitefly:2.4,mealybug:2.6,leafminer:2.8,vineweevil:2.6});
 M("ACE",{spongy:2.8,thrips:2.4,sawfly:2.2,lacebug:2.6,fallweb:2.4,leafminer:2.8,vineweevil:2.4});
 M("EMA",{spongy:2.2,barkbeetle:2.8,fallweb:3,leafminer:3,sawfly:3});
 M("P",{});M("FAI",{harvestant:2,molecrk:3.8});
 M("TP",{oxalis:3.4,medic:2.6,knotweed:2.8,speedwell:3.4,burweed:2.6,groundivy:3.6,dollarweed:3.4});
 M("BL",{medic:3,burweed:3,wildonion:3.6});
 M("CQ",{torpedo:3.2,kyllinga:4.2,medic:3.2,speedwell:3.2,bindweed:2.8});
 M("TZ",{groundivy:2.2,oxalis:2.4,medic:2.4,knotweed:2.6,speedwell:2.6,dollarweed:3});
 M("SH",{kyllinga:2.4});M("SP",{kyllinga:3,goosegrass:3,wildonion:3.4,dollarweed:3.2,doveweed:3,sandbur:4});
 M("MES",{goosegrass:3.4,oxalis:3.6,groundivy:3.4,speedwell:3});M("TOP",{goosegrass:2,torpedo:3.8,speedwell:3});
 M("PO",{goosegrass:2.8,dallisgrass:3.4});M("FZ",{torpedo:3.8,sandbur:3.4});
 M("GL",{dallisgrass:2.4,torpedo:2.6,goosegrass:2,sandbur:2.2,wildonion:3.6,doveweed:3,bindweed:2.8,kudzu:3,horsetail:4});
 M("BK",{kudzu:2.2,bindweed:3,horsetail:3});M("VN",{kudzu:2,bindweed:2.8,horsetail:3.2});M("IMZ",{kudzu:2.4,bindweed:2.6,horsetail:2.6});M("AMC",{kudzu:2.2,bindweed:2.2,horsetail:3});
 /* ---------- new products ---------- */
 P("MEF","Subduo MX","Mefenoxam","liquid","lawn",3,95,"fung",{pythium:1.8,rootrot:2});
 P("CYZ","Segwave","Cyazofamid","liquid","lawn",3,110,"fung",{pythium:1.9,rootrot:2.6});
 P("TPM","Fungo-Flow 50","Thiophanate-methyl","liquid","lawn",2,58,"fung",{dollarspot:2.8,brownpatch:3.2,summerpatch:2.8,necroring:2.6,turfanth:3.2,snowmold:3.2,applescab:3,blackspot:2.8,leafspot:2.6,redtip:2.8});
 P("FLT","ProStarch 70","Flutolanil","liquid","lawn",3,92,"fung",{largepatch:1.9,brownpatch:2.2,fairyring:2.4,redthread:2.4,snowmold:2.8});
 P("FLX","Zempler","Fluxapyroxad","liquid","lawn",4,120,"fung",{largepatch:2,brownpatch:2.1,dollarspot:1.9,redthread:2,grayleaf:2.8,springdead:2.6});
 P("MYC","Eaglet 20EW","Myclobutanil","liquid","tree",1,48,"tree",{applescab:2,cedarrust:1.9,blackspot:2,mildew:2,turfmildew:2.4,rust:2.4,necroring:2.8,leafspot:2.8});
 P("PCN","Turfside 10G","Quintozene (PCNB)","gran","lawn",2,62,"fung",{snowmold:1.9,largepatch:2.8,springdead:3.4});
 P("IPR","Chipka 26","Iprodione","liquid","lawn",2,68,"fung",{melting:2,snowmold:2.4,brownpatch:2.8,dollarspot:2.6,redthread:2.8,turfanth:3.4});
 P("PHO","Alluda phosphite","Potassium phosphite","liquid","tree",1,44,"tree",{rootrot:2.2,pythium:2.8,treeanth:3.6});
 P("MAN","Dithy 75","Mancozeb","liquid","lawn",1,42,"fung",{melting:2.6,slime:2.2,rust:2.8,turfanth:3.6,applescab:2.6,cedarrust:2.4,needlecast:3,treeanth:2.8,blackspot:3});
 P("FLP","Indemnia","Fluopyram","liquid","lawn",4,150,"fung",{turfnema:2,springdead:2,necroring:2.4,takeall:3,dollarspot:2.6});
 P("COP","Kocidy 3000","Copper hydroxide","liquid","tree",1,38,"tree",{fireblight:2.6,treeanth:2.4,peachcurl:2.4,needlecast:2.6,leafspot:2.6,boxblight:3.4,tarspot:3,redtip:3.2});
 P("STR","Agri-Mice 17","Streptomycin","liquid","tree",2,72,"tree",{fireblight:1.8});
 P("OXY","Arbor-Biotix kit","Oxytetracycline trunk injection","device","tree",4,140,"tree",{leafscorch:2,fireblight:3});
 P("ALA","Alamoe infusion kit","Propiconazole trunk injection","device","tree",3,165,"tree",{oakwilt:2,dutchelm:2,tarspot:4});
 P("LSU","Dormant lime sulfur","Calcium polysulfide","liquid","tree",1,28,"tree",{peachcurl:2,gallmite:2.8,mildew:3,scale:3.4,canker:3.6});
 P("ABM","Avidity","Abamectin","liquid","tree",3,88,"tree",{spidermite:2,leafminer:2,lacebug:3,gallmite:2.4,thrips:3});
 P("HEX","Hexagone","Hexythiazox","liquid","tree",3,98,"tree",{spidermite:1.9});
 P("BFZ","Floramight","Bifenazate","liquid","tree",2,84,"tree",{spidermite:1.7});
 P("SPN","Conservo SC","Spinosad","liquid","tree",2,64,"tree",{sawfly:2,thrips:1.9,leafminer:2.4,spongy:2.4,fallweb:2.2,tentcat:2.2,cutworm:2.4,armyworm:2.4,webworm:2.4});
 P("PYX","Distantz IGR","Pyriproxyfen","liquid","tree",3,82,"tree",{whitefly:1.9,scale:2.2,mealybug:2.2,aphid:3.2});
 P("OXB","Onixx bark spray","Bifenthrin 23.4%","liquid","tree",3,105,"tree",{barkbeetle:1.9,lanternfly:1.9,borer:3,vineweevil:2.4,jbeetle:2.6,bagworm:2.6});
 P("ACL","Acelapro","Chlorantraniliprole 18.4%","liquid","lawn",4,130,"lins",{grubs:2,cutworm:1.9,webworm:1.8,armyworm:1.8,billbug:2,cranefly:2.6,spongy:2.4});
 P("FPG","Top Choise granules","Fipronil 0.0143%","gran","lawn",3,115,"lins",{molecrk:1.8,fireant:1.8});
 P("IDX","Advian cricket bait","Indoxacarb","bait","lawn",3,78,"lins",{molecrk:2.2,cutworm:2.6,harvestant:2.2});
 P("MSM","Mansion 60","Metsulfuron-methyl","liquid","lawn",2,58,"herb",{wildonion:2,dollarweed:2,burweed:2,oxalis:2.8,chickweed:2,henbit:2.2,plantain:2.6,groundivy:3});
 P("MSA","Bullseye MSMA","MSMA (sod farms & golf only)","liquid","lawn",3,66,"herb",{dallisgrass:2,goosegrass:2.6,sandbur:2.2,crabgrass:2.6});
 P("ATZ","Aatrix 4L","Atrazine","liquid","lawn",2,46,"herb",{burweed:2.2,doveweed:2.2,dollarweed:2.4,poa:2.8,henbit:2.4,speedwell:2.4});
 P("FLR","Vistaz","Fluroxypyr","liquid","lawn",2,74,"herb",{groundivy:2,oxalis:2,knotweed:2,medic:2,clover:2.2,speedwell:2.2,bindweed:2.4});
 P("SFS","Certainly Turf","Sulfosulfuron","liquid","lawn",3,96,"herb",{kyllinga:2,nutsedge:2.2,wildonion:2.6,torpedo:4});
 /* more granular choices: a fungicide you can get early, a systemic one, and fertilizer with insecticide in one bag */
 P("AZG","DiseaseOut lawn granules","Azoxystrobin 0.31%","gran","lawn",1,38,"fung",{brownpatch:2.6,largepatch:2.6,summerpatch:2.8,takeall:3,redthread:2.8,grayleaf:3.2,rust:3,turfanth:3.2,snowmold:3.4,pythium:4});
 P("PPG","Infuze lawn granules","Propiconazole 1.55%","gran","lawn",2,52,"fung",{dollarspot:2.6,brownpatch:3,rust:2.4,springdead:3.6,redthread:3,summerpatch:3.4,necroring:3,turfmildew:2.4,turfanth:3.2,snowmold:3.2});
 P("FBG","Feed + bug control 22-0-6","Nitrogen + bifenthrin","gran","lawn",2,62,"lfeed",{feed:2.6,chinch:2.8,armyworm:2.8,webworm:2.8,cutworm:2.8,billbug:3.2,fireant:3.6,flea:3.4,tick:3.4});
 /* what each new product adds to the older lists */
 PK=Object.keys(PRs);PEK=Object.keys(PE);CAT2.forEach(function(p){PE[p].ok={}});
 PK.forEach(function(k){for(var p in PRs[k].ok)if(PE[p]&&PE[p].ok)PE[p].ok[k]=PRs[k].ok[p]});
 /* weather and events */
 EVT.forEach(function(e){if(/Rainy/.test(e.n))e.b.push("pythium","redthread","applescab","treeanth","slime","dollarweed","springtail","pillbug");if(/Heat/.test(e.n))e.b.push("spidermite","summerpatch","turfmite");if(/Cold/.test(e.n))e.b.push("roofrat")});
 EMG.push({p:"widow",svc:"pest",n:"Black widows in the kids' playhouse"},{p:"fireblight",svc:"tree",n:"Fire blight spreading through the orchard row"},{p:"pythium",svc:"lawn",n:"Pythium taking the lawn before an open house"},{p:"snake",svc:"wild",n:"Snake in the garage"},{p:"oakwilt",svc:"tree",n:"The old oak is wilting"});
})();
/* pests of one kind of tree, with the real remedies: systemics for the beetle in birches and for scale, bark sprays for clearwing moths,
   antibiotic injections for palms (last, so every product above counts) */
[["birchborer","borer"],["dogborer","barkbeetle"],["peachborer","barkbeetle"],["crapescale","scale"],["tulipscale","scale"],["palmbronze","leafscorch"]].forEach(function(c){
 for(var k in PRs){var v=PRs[k].ok[c[1]];if(v){PRs[k].ok[c[0]]=v;PE[c[0]].ok[k]=v}}});
