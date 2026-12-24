/* Every problem a customer can have.
   k    = how it looks: bug (crawls), fly (in the air), plant (weed), patch (damaged turf), mound, zone (area treatment)
   svc  = the service it belongs to, mob = wanders around, night = more common after dark, big = bigger body
   lawn/rock = grows in the lawn / rock beds, weed = held back by pre-emergent, tall/wide = weed shape, nest = has a nest
   like = lives in the same spots as that pest (uses its building sites), at = where it shows up outside: yard, lawn, eave */
var PE={
roach:{n:"German roaches",e:"🪳",c:0x6b4a26,k:"bug",mob:1,night:1,svc:"pest",t:"Droppings like coffee grounds and a musty smell in the kitchen."},
amroach:{n:"American roaches",e:"🪳",c:0x7a2e14,k:"bug",mob:1,night:1,big:1,svc:"pest",like:"roach",t:"Big reddish 'palmetto bugs' coming up from drains and the basement."},
ant:{n:"Ants",e:"🐜",c:0x222222,k:"bug",mob:1,svc:"pest",t:"A busy trail of ants marching to food."},
carpant:{n:"Carpenter ants",e:"🐜",c:0x111111,k:"bug",mob:1,night:1,svc:"pest",like:"termite",t:"Big black ants and little piles of wood shavings ('frass')."},
spider:{n:"Spiders",e:"🕷️",c:0x111111,k:"bug",svc:"pest",t:"Webs and egg sacs in the corners."},
silverfish:{n:"Silverfish",e:"🐟",c:0xb8c0c8,k:"bug",mob:1,night:1,svc:"pest",t:"Tiny silver insects and yellow stains near damp spots."},
earwig:{n:"Earwigs",e:"🪲",c:0x6a3a1a,k:"bug",mob:1,night:1,svc:"pest",like:"silverfish",t:"Pincer bugs hiding under mats and in damp corners."},
cricket:{n:"Crickets",e:"🦗",c:0x5a4a2a,k:"bug",mob:1,night:1,svc:"pest",like:"spider",t:"Chirping all night from the garage and basement."},
centipede:{n:"House centipedes",e:"🐛",c:0xa08a5a,k:"bug",mob:1,night:1,svc:"pest",like:"silverfish",t:"Fast, leggy hunters in bathrooms and basements."},
millipede:{n:"Millipedes",e:"🐛",c:0x3a2a20,k:"bug",mob:1,svc:"pest",like:"termite",t:"Curled-up millipedes invading after rain."},
stinkbug:{n:"Stink bugs",e:"🪲",c:0x6a6a50,k:"bug",svc:"pest",like:"spider",t:"Shield-shaped bugs crowding the sunny walls in fall."},
boxelder:{n:"Boxelder bugs",e:"🪲",c:0xc0401a,k:"bug",svc:"pest",like:"spider",t:"Black-and-red bugs sunning on the siding."},
pantry:{n:"Pantry moths",e:"🦋",c:0xc8b890,k:"fly",svc:"pest",like:"silverfish",t:"Little moths and webbing in the cereal and flour."},
fly:{n:"House flies",e:"🪰",c:0x333333,k:"fly",svc:"pest",like:"roach",t:"Flies buzzing around the trash and food."},
fruitfly:{n:"Fruit flies",e:"🪰",c:0xb06a2a,k:"fly",svc:"pest",like:"roach",t:"Clouds of tiny flies over the fruit bowl and drains."},
drainfly:{n:"Drain flies",e:"🪰",c:0x777777,k:"fly",svc:"pest",like:"silverfish",t:"Fuzzy moth-like flies coming out of slow drains."},
wasp:{n:"Paper wasps",e:"🐝",c:0xe8c400,k:"fly",nest:1,svc:"pest",t:"A papery umbrella nest under the eave."},
hornet:{n:"Bald-faced hornets",e:"🐝",c:0x222222,k:"fly",nest:1,svc:"pest",like:"wasp",t:"A huge football-shaped grey nest. Very aggressive!"},
yellowjacket:{n:"Yellowjackets",e:"🐝",c:0xf0d000,k:"fly",svc:"pest",at:"lawn",t:"Wasps zooming in and out of a hole in the ground."},
carpbee:{n:"Carpenter bees",e:"🐝",c:0x2a2a3a,k:"fly",svc:"pest",like:"wasp",t:"Perfectly round holes drilled into the fascia boards."},
scorpion:{n:"Scorpions",e:"🦂",c:0xc89a50,k:"bug",mob:1,night:1,svc:"pest",t:"Sightings under rocks and in the garage after dark."},
flea:{n:"Fleas",e:"🐾",c:0x4a2a1a,k:"bug",mob:1,svc:"pest",t:"The pets are scratching and there are bites around the ankles."},
termite:{n:"Subterranean termites",e:"🪵",c:0xc9a66b,k:"bug",svc:"termite",t:"Mud tubes and hollow-sounding wood."},
drywood:{n:"Drywood termites",e:"🪵",c:0xd0a070,k:"bug",svc:"termite",like:"termite",t:"Little piles of pellets under the window trim."},
powderpost:{n:"Powderpost beetles",e:"🪲",c:0x7a5a3a,k:"bug",svc:"termite",like:"termite",t:"Pin-sized holes and flour-fine sawdust in hardwood."},
rodent:{n:"Rats",e:"🐀",c:0x777777,k:"bug",mob:1,night:1,big:1,svc:"rodent",t:"Big droppings, gnaw marks and greasy rub trails."},
mouse:{n:"Mice",e:"🐁",c:0x9a8a7a,k:"bug",mob:1,night:1,svc:"rodent",like:"rodent",t:"Tiny droppings in drawers and scratching in the walls."},
mosquito:{n:"Mosquitoes",e:"🦟",c:0x333333,k:"fly",night:1,svc:"outdoor",t:"Standing water and whining at dusk."},
tick:{n:"Ticks",e:"🕸️",c:0x6a3a2a,k:"bug",svc:"outdoor",t:"Tall grass edges. The dog keeps bringing them in."},
chigger:{n:"Chiggers",e:"🔴",c:0xd03a2a,k:"bug",svc:"outdoor",t:"Itchy red bites from the tall grass."},
fireant:{n:"Fire ants",e:"🔥",c:0xb0401a,k:"mound",svc:"outdoor",t:"A fluffy dirt mound that erupts with biting ants."},
/* lawn weeds */
dandelion:{n:"Dandelions",e:"🌼",c:0xf5d000,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Broadleaf weeds with yellow flowers."},
clover:{n:"Clover",e:"🍀",c:0xf4f4f4,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Clover patches with little white blooms."},
crabgrass:{n:"Crabgrass",e:"🌾",c:0xc8e070,k:"plant",svc:"lawn",lawn:1,weed:1,tall:1,wide:1,t:"Light-green grassy clumps. A pre-emergent would have stopped it."},
nutsedge:{n:"Nutsedge",e:"🌱",c:0x9ae070,k:"plant",svc:"lawn",lawn:1,weed:1,tall:1,t:"Shiny, fast-growing sedge with triangle stems."},
spurge:{n:"Spurge",e:"🌿",c:0x8a3a4a,k:"plant",svc:"lawn",lawn:1,weed:1,wide:1,t:"A flat mat of tiny leaves that loves hot, thin turf."},
chickweed:{n:"Chickweed",e:"🌿",c:0xe8f0e0,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Low mats with tiny white star flowers in cool weather."},
henbit:{n:"Henbit",e:"🌸",c:0xb070d0,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Square stems and little purple flowers in early spring."},
violet:{n:"Wild violets",e:"💜",c:0x7a4ac0,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Heart-shaped leaves and purple flowers. Very tough to kill."},
plantain:{n:"Plantain",e:"🍃",c:0x5a8a3a,k:"plant",svc:"lawn",lawn:1,weed:1,wide:1,t:"Broad flat leaves with tall seed spikes."},
poa:{n:"Poa annua",e:"🌾",c:0xe0e8a0,k:"plant",svc:"lawn",lawn:1,weed:1,tall:1,t:"Pale clumps of annual bluegrass with white seed heads."},
foxtail:{n:"Foxtail",e:"🌾",c:0xd8c070,k:"plant",svc:"lawn",lawn:1,weed:1,tall:1,t:"Bushy, fox-tail seed heads in summer."},
moss:{n:"Moss",e:"🟢",c:0x3a7a3a,k:"patch",svc:"lawn",lawn:1,t:"Moss filling in shady, acidic spots where grass is thin."},
/* lawn insects & disease */
grubs:{n:"Grubs",e:"🐛",c:0x8a6a3a,k:"patch",svc:"lawn",lawn:1,t:"Dead turf that peels up like carpet. White grubs underneath."},
chinch:{n:"Chinch bugs",e:"🪲",c:0xa08040,k:"patch",svc:"lawn",lawn:1,t:"Yellow-brown patches in the hot, sunny part of the lawn."},
armyworm:{n:"Armyworms",e:"🐛",c:0x6a7a3a,k:"patch",svc:"lawn",lawn:1,t:"Caterpillars chewing the lawn down overnight."},
webworm:{n:"Sod webworms",e:"🐛",c:0x9a8a5a,k:"patch",svc:"lawn",lawn:1,t:"Small brown spots and silky tunnels in the thatch."},
billbug:{n:"Billbugs",e:"🪲",c:0x4a4a4a,k:"patch",svc:"lawn",lawn:1,t:"Stems that snap off at the crown, with sawdust-like frass."},
brownpatch:{n:"Brown patch",e:"🍂",c:0x8a6a2a,k:"patch",svc:"lawn",lawn:1,t:"Brown rings in the grass: a fungus that loves heat and humidity."},
dollarspot:{n:"Dollar spot",e:"🪙",c:0xd0c080,k:"patch",svc:"lawn",lawn:1,t:"Silver-dollar sized bleached spots."},
fairyring:{n:"Fairy ring",e:"🍄",c:0x3a6a2a,k:"patch",svc:"lawn",lawn:1,t:"A dark-green ring with mushrooms popping up."},
rust:{n:"Lawn rust",e:"🟠",c:0xd07a2a,k:"patch",svc:"lawn",lawn:1,t:"Orange powder that rubs off on your shoes."},
thin:{n:"Thin turf",e:"🥀",c:0xc0b070,k:"patch",svc:"lawn",lawn:1,t:"Pale, thin grass. It needs feeding."},
/* rock beds */
bedweed:{n:"Bed weeds",e:"🌿",c:0x4a9a3a,k:"plant",svc:"rock",rock:1,weed:1,t:"Weeds poking up through the rocks."},
bedgrass:{n:"Grass in beds",e:"🌾",c:0x7ac04a,k:"plant",svc:"rock",rock:1,weed:1,tall:1,wide:1,t:"Grass creeping into the rock bed."},
bermuda:{n:"Bermudagrass runners",e:"🌾",c:0x6aa03a,k:"plant",svc:"rock",rock:1,weed:1,wide:1,t:"Wiry runners crawling across the rocks."},
thistle:{n:"Thistle",e:"🌵",c:0x9a6ac0,k:"plant",svc:"rock",rock:1,weed:1,tall:1,t:"Spiny thistle with purple flowers."},
vines:{n:"Wild vines",e:"🍃",c:0x3a8a2a,k:"plant",svc:"rock",rock:1,weed:1,tall:1,t:"Vines climbing the fence and smothering shrubs."},
ivy:{n:"Poison ivy",e:"🍃",c:0x2a7a2a,k:"plant",svc:"rock",rock:1,weed:1,t:"Leaves of three climbing the wall. Don't touch it!"},
/* bed bugs */
bed:{n:"Bed bugs",e:"🛏️",c:0x7a2e1e,k:"bug",svc:"bedbug",t:"Rusty stains and shed skins along the mattress seams."},
/* wildlife */
mole:{n:"Moles",e:"🦫",c:0x4a3a2a,k:"mound",svc:"wild",at:"lawn",t:"Raised tunnels and volcano-shaped dirt piles in the lawn."},
gopher:{n:"Pocket gophers",e:"🦫",c:0x8a6a4a,k:"mound",svc:"wild",at:"lawn",t:"Crescent-shaped dirt mounds and chewed roots."},
vole:{n:"Voles",e:"🐁",c:0x6a5a4a,k:"bug",mob:1,svc:"wild",at:"lawn",t:"Little runways chewed through the grass."},
squirrel:{n:"Squirrels in the attic",e:"🐿️",c:0x8a7a6a,k:"bug",mob:1,big:1,svc:"wild",at:"eave",t:"Scratching in the attic at dawn and a chewed soffit."},
raccoon:{n:"Raccoons",e:"🦝",c:0x5a5a5a,k:"bug",mob:1,night:1,big:1,svc:"wild",at:"yard",t:"Trash everywhere and something big in the crawlspace."},
skunk:{n:"Skunks",e:"🦨",c:0x111111,k:"bug",mob:1,night:1,big:1,svc:"wild",at:"yard",t:"That smell, and a den under the deck."},
opossum:{n:"Opossums",e:"🐀",c:0xbbbbbb,k:"bug",mob:1,night:1,big:1,svc:"wild",at:"yard",t:"An opossum living under the shed."},
armadillo:{n:"Armadillos",e:"🦔",c:0x9a8a7a,k:"bug",mob:1,night:1,big:1,svc:"wild",at:"lawn",t:"Little holes dug all over the lawn overnight."},
bat:{n:"Bats",e:"🦇",c:0x2a2a2a,k:"fly",night:1,svc:"wild",at:"eave",t:"Guano under the eave and bats flying out at dusk."},
/* birds */
pigeon:{n:"Pigeons",e:"🐦",c:0x8a8aa0,k:"fly",big:1,svc:"bird",at:"eave",t:"Pigeons roosting on the ledges. Droppings everywhere."},
sparrow:{n:"House sparrows",e:"🐦",c:0x9a7a5a,k:"fly",svc:"bird",at:"eave",t:"Nests stuffed into vents and signs."},
starling:{n:"Starlings",e:"🐦",c:0x2a2a3a,k:"fly",svc:"bird",at:"eave",t:"Noisy flocks and nests in the gutters."},
woodpecker:{n:"Woodpeckers",e:"🐦",c:0xc03030,k:"fly",svc:"bird",at:"eave",t:"Drumming holes in the siding at sunrise."},
goose:{n:"Canada geese",e:"🦢",c:0x4a4a4a,k:"bug",mob:1,big:1,svc:"bird",at:"lawn",t:"A flock grazing the lawn and leaving droppings everywhere."},
/* area treatments */
lawnpre:{n:"Lawn pre-emergent",e:"🛡️",c:0x4a8aff,k:"zone",svc:"lawn",zone:1,t:"Blanket the lawn so weed seeds can't sprout for weeks."},
feed:{n:"Fertilize lawn",e:"🌱",c:0x4fcf54,k:"zone",svc:"lawn",zone:1,t:"Feed the lawn to make it thicker and greener."},
rockpre:{n:"Rock bed pre-emergent",e:"🛡️",c:0x6a7aff,k:"zone",svc:"rock",zone:1,t:"Pre-emergent keeps the rock beds weed-free for weeks."},
barrier:{n:"Perimeter barrier",e:"🛡️",c:0xa06aff,k:"zone",svc:"pest",zone:1,t:"Spray a band around the foundation to keep bugs out for 10 days."},
trench:{n:"Termite trench",e:"🧱",c:0xe0b040,k:"zone",svc:"termite",zone:1,t:"Trench and treat the soil so termites stay away for 60 days."}};
var PEK=Object.keys(PE);
/* Build the reverse lookup: problem -> {product: seconds} */
PEK.forEach(function(p){PE[p].ok={}});
PK.forEach(function(k){for(var p in PRs[k].ok)if(PE[p])PE[p].ok[k]=PRs[k].ok[p]});
/* Which pests can live at a building site: the ones listed for it, plus the ones that live "like" them */
function sitePests(str){var a=str.split(" ").filter(function(p){return PE[p]});PEK.forEach(function(p){if(PE[p].like&&a.indexOf(PE[p].like)>=0&&a.indexOf(p)<0)a.push(p)});return a}
