/* Every problem a customer can have.
   k   = how it looks: bug (crawls), fly (swarms in the air), plant (weed), patch (damaged turf), mound, zone (area treatment)
   svc = the service it belongs to, mob = wanders around, night = more common after dark
   lawn/rock = grows in the lawn / rock beds, weed = held back by pre-emergent */
var PE={
roach:{n:"Cockroaches",e:"🪳",c:0x5b3a1e,k:"bug",mob:1,night:1,svc:"pest",t:"Droppings like coffee grounds and a musty smell."},
ant:{n:"Ants",e:"🐜",c:0x222222,k:"bug",mob:1,svc:"pest",t:"A busy trail of ants marching to food."},
spider:{n:"Spiders",e:"🕷️",c:0x111111,k:"bug",svc:"pest",t:"Webs and egg sacs in the corners."},
silverfish:{n:"Silverfish",e:"🐟",c:0xb8c0c8,k:"bug",mob:1,night:1,svc:"pest",t:"Tiny silver insects and yellow stains near damp spots."},
wasp:{n:"Wasps",e:"🐝",c:0xe8c400,k:"fly",svc:"pest",t:"A papery nest and angry buzzing."},
scorpion:{n:"Scorpions",e:"🦂",c:0xc89a50,k:"bug",mob:1,night:1,svc:"pest",t:"Sightings under rocks and in the garage after dark."},
flea:{n:"Fleas",e:"🐾",c:0x4a2a1a,k:"bug",mob:1,svc:"pest",t:"The pets are scratching and there are bites around the ankles."},
termite:{n:"Termites",e:"🪵",c:0xc9a66b,k:"bug",svc:"termite",t:"Mud tubes and hollow-sounding wood."},
rodent:{n:"Rodents",e:"🐀",c:0x777777,k:"bug",mob:1,night:1,big:1,svc:"rodent",t:"Droppings, gnaw marks and greasy rub trails."},
mosquito:{n:"Mosquitoes",e:"🦟",c:0x333333,k:"fly",night:1,svc:"outdoor",t:"Standing water and whining at dusk."},
tick:{n:"Ticks",e:"🕸️",c:0x6a3a2a,k:"bug",svc:"outdoor",t:"Tall grass edges. The dog keeps bringing them in."},
fireant:{n:"Fire ants",e:"🔥",c:0xb0401a,k:"mound",svc:"outdoor",t:"A fluffy dirt mound that erupts with biting ants."},
dandelion:{n:"Dandelions",e:"🌼",c:0xf5d000,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Broadleaf weeds with yellow flowers."},
clover:{n:"Clover",e:"🍀",c:0xf4f4f4,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Clover patches with little white blooms."},
crabgrass:{n:"Crabgrass",e:"🌾",c:0xc8e070,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Light-green grassy clumps. A pre-emergent would have stopped it."},
nutsedge:{n:"Nutsedge",e:"🌱",c:0x9ae070,k:"plant",svc:"lawn",lawn:1,weed:1,t:"Shiny, fast-growing sedge with triangle stems."},
grubs:{n:"Grubs",e:"🐛",c:0x8a6a3a,k:"patch",svc:"lawn",lawn:1,t:"Dead turf that peels up like carpet. White grubs underneath."},
chinch:{n:"Chinch bugs",e:"🪲",c:0xa08040,k:"patch",svc:"lawn",lawn:1,t:"Yellow-brown patches in the hot, sunny part of the lawn."},
brownpatch:{n:"Brown patch",e:"🍂",c:0x8a6a2a,k:"patch",svc:"lawn",lawn:1,t:"Brown rings in the grass: a fungus that loves heat and humidity."},
thin:{n:"Thin turf",e:"🥀",c:0xc0b070,k:"patch",svc:"lawn",lawn:1,t:"Pale, thin grass. It needs feeding."},
bedweed:{n:"Bed weeds",e:"🌿",c:0x4a9a3a,k:"plant",svc:"rock",rock:1,weed:1,t:"Weeds poking up through the rocks."},
bedgrass:{n:"Grass in beds",e:"🌾",c:0x7ac04a,k:"plant",svc:"rock",rock:1,weed:1,t:"Grass creeping into the rock bed."},
ivy:{n:"Poison ivy",e:"🍃",c:0x2a7a2a,k:"plant",svc:"rock",rock:1,weed:1,t:"Leaves of three climbing the wall. Don't touch it!"},
bed:{n:"Bed bugs",e:"🛏️",c:0x7a2e1e,k:"bug",svc:"bedbug",t:"Rusty stains and shed skins along the mattress seams."},
lawnpre:{n:"Lawn pre-emergent",e:"🛡️",c:0x4a8aff,k:"zone",svc:"lawn",zone:1,t:"Blanket the lawn so weed seeds can't sprout for 3 weeks."},
feed:{n:"Fertilize lawn",e:"🌱",c:0x4fcf54,k:"zone",svc:"lawn",zone:1,t:"Feed the lawn to make it thicker and greener."},
rockpre:{n:"Rock bed pre-emergent",e:"🛡️",c:0x6a7aff,k:"zone",svc:"rock",zone:1,t:"Pre-emergent keeps the rock beds weed-free for 3 weeks."},
barrier:{n:"Perimeter barrier",e:"🛡️",c:0xa06aff,k:"zone",svc:"pest",zone:1,t:"Spray a band around the foundation to keep bugs out for 10 days."},
trench:{n:"Termite trench",e:"🧱",c:0xe0b040,k:"zone",svc:"termite",zone:1,t:"Trench and treat the soil so termites stay away for 60 days."}};
var PEK=Object.keys(PE);
/* Build the reverse lookup: problem -> {product: seconds} */
PEK.forEach(function(p){PE[p].ok={}});
PK.forEach(function(k){for(var p in PRs[k].ok)if(PE[p])PE[p].ok[k]=PRs[k].ok[p]});
