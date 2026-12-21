/* Product catalogue.
   ok  = problem -> seconds to clear it (lower = better match). Missing = wrong product.
   lic = license needed, lvl = company level needed, jug = price per 100 units, r = units used per second.
   fx  = how it looks when applied. ns = non-selective herbicide: kills weeds AND the lawn around them. */
var PRs={
/* Structural pest */
B:{n:"Bifen I/T",m:"Perimeter spray",d:"Bifenthrin",lic:"pest",lvl:1,jug:40,c:0x4aa3ff,r:7,fx:"spray",ok:{ant:3.5,spider:3,wasp:3.5,flea:4,tick:3.5,scorpion:5,barrier:5,chinch:4.5}},
P:{n:"Phantom",m:"Crack & crevice",d:"Chlorfenapyr",lic:"pest",lvl:1,jug:85,c:0xc07aff,r:6,fx:"spray",ok:{roach:3,bed:4,ant:4,silverfish:3,scorpion:4}},
WF:{n:"Wasp Freeze",m:"Jet aerosol",d:"Prallethrin",lic:"pest",lvl:1,jug:25,c:0xfff07a,r:9,fx:"spray",ok:{wasp:1.6}},
GB:{n:"Ant bait granules",m:"Granular bait",d:"Hydramethylnon",lic:"pest",lvl:1,jug:35,c:0xe0c080,r:4,fx:"gran",ok:{ant:3,fireant:3.5}},
AG:{n:"Advion Gel",m:"Bait placement",d:"Indoxacarb",lic:"pest",lvl:2,jug:60,c:0x7be07b,r:3,fx:"bait",ok:{roach:2.2,ant:2.5}},
D:{n:"Demand CS",m:"Residual spray",d:"Lambda-cyhalothrin",lic:"pest",lvl:2,jug:55,c:0xff9a6b,r:6,fx:"spray",ok:{spider:2.5,wasp:3,scorpion:3,tick:3,mosquito:4,barrier:3.5}},
X:{n:"Alpine Dust",m:"Duster, voids",d:"Dinotefuran",lic:"pest",lvl:2,jug:70,c:0xeeeeee,r:4,fx:"dust",ok:{wasp:2,roach:3,bed:3.5,silverfish:2.5}},
IG:{n:"Gentrol IGR",m:"Growth regulator",d:"Hydroprene",lic:"pest",lvl:3,jug:65,c:0x9fe0d0,r:5,fx:"spray",ok:{flea:2.5,roach:3.5,bed:4}},
F:{n:"ULV Fogger",m:"Fog treatment",d:"Pyrethrins",lic:"pest",lvl:4,jug:75,c:0xaaddff,r:10,fx:"fog",ok:{roach:2.5,flea:2.5,mosquito:2.5,bed:3.5}},
/* Termite */
T:{n:"Termidor SC",m:"Soil trench",d:"Fipronil",lic:"termite",lvl:1,jug:110,c:0xf0c040,r:9,fx:"spray",ok:{termite:5,trench:5,ant:3.5}},
BF:{n:"Borate wood foam",m:"Wood treatment",d:"Disodium octaborate",lic:"termite",lvl:2,jug:90,c:0xe8e0c8,r:5,fx:"dust",ok:{termite:3}},
TB:{n:"Termite bait stations",m:"In-ground bait",d:"Noviflumuron",lic:"termite",lvl:3,jug:120,c:0xc8a060,r:3,fx:"bait",ok:{termite:3.5,trench:7}},
/* Rodent */
R:{n:"Snap traps",m:"Trap line",d:"Mechanical",lic:"rodent",lvl:1,jug:30,c:0xbbbbbb,r:2,fx:"trap",ok:{rodent:4}},
EX:{n:"Exclusion kit",m:"Seal entry points",d:"Steel wool + sealant",lic:"rodent",lvl:1,jug:45,c:0x8a8f99,r:3,fx:"dust",ok:{rodent:3.2,scorpion:4.5}},
RB:{n:"Rodent bait blocks",m:"Locked bait stations",d:"Bromethalin",lic:"rodent",lvl:3,jug:55,c:0x6fbf6f,r:2.5,fx:"bait",ok:{rodent:2.6}},
/* Mosquito & outdoor */
MB:{n:"Mosquito barrier",m:"Backpack mister",d:"Deltamethrin",lic:"outdoor",lvl:1,jug:60,c:0x7ad0ff,r:8,fx:"fog",ok:{mosquito:2,tick:3,barrier:4.5}},
MD:{n:"Larvicide dunks",m:"Standing water",d:"Bti",lic:"outdoor",lvl:1,jug:30,c:0xd0f0ff,r:2,fx:"bait",ok:{mosquito:3}},
FA:{n:"Fire ant bait",m:"Broadcast granules",d:"Abamectin",lic:"outdoor",lvl:1,jug:45,c:0xd08a50,r:4,fx:"gran",ok:{fireant:2,ant:3.5}},
TG:{n:"Flea & tick granules",m:"Yard granules",d:"Bifenthrin 0.2G",lic:"outdoor",lvl:2,jug:50,c:0xa0b0ff,r:5,fx:"gran",ok:{tick:2.5,flea:2.5,chinch:3,fireant:4}},
/* Lawn care */
BL:{n:"Broadleaf killer",m:"Selective spray",d:"2,4-D + Dicamba",lic:"lawn",lvl:1,jug:45,c:0x9adf5a,r:6,fx:"spray",ok:{dandelion:2,clover:2.5}},
CQ:{n:"Crabgrass killer",m:"Selective spray",d:"Quinclorac",lic:"lawn",lvl:1,jug:55,c:0xc6e86a,r:6,fx:"spray",ok:{crabgrass:2.5}},
PD:{n:"Prodiamine 65 WDG",m:"Pre-emergent",d:"Prodiamine",lic:"lawn",lvl:1,jug:70,c:0x5aa0ff,r:6,fx:"spray",ok:{lawnpre:5,rockpre:5}},
FT:{n:"Lawn fertilizer",m:"24-0-11 granular",d:"Slow-release nitrogen",lic:"lawn",lvl:1,jug:40,c:0x6fcf74,r:6,fx:"gran",ok:{feed:4,thin:2.5}},
DT:{n:"Dithiopyr",m:"Pre + early post",d:"Dithiopyr",lic:"lawn",lvl:2,jug:85,c:0x5a7aff,r:6,fx:"spray",ok:{lawnpre:4,crabgrass:4}},
GR:{n:"Grub control",m:"Granular",d:"Chlorantraniliprole",lic:"lawn",lvl:2,jug:65,c:0xd0a070,r:5,fx:"gran",ok:{grubs:2.5,chinch:4}},
SH:{n:"Sedge killer",m:"Selective spray",d:"Halosulfuron",lic:"lawn",lvl:3,jug:80,c:0x8fd0a0,r:5,fx:"spray",ok:{nutsedge:2.5}},
FG:{n:"Lawn fungicide",m:"Disease spray",d:"Azoxystrobin",lic:"lawn",lvl:3,jug:90,c:0x6fd0c0,r:6,fx:"spray",ok:{brownpatch:2.5}},
/* Weed & rock bed */
GL:{n:"Glyphosate 41%",m:"Non-selective spray",d:"Glyphosate",lic:"rock",lvl:1,jug:45,c:0xff7a7a,r:6,fx:"spray",ns:1,ok:{bedweed:2,bedgrass:2.5,ivy:3.5,crabgrass:2,dandelion:2,clover:2,nutsedge:3}},
IX:{n:"Bed pre-emergent",m:"Granular pre-emergent",d:"Isoxaben + Trifluralin",lic:"rock",lvl:1,jug:65,c:0x7a9aff,r:5,fx:"gran",ok:{rockpre:3.5}},
FZ:{n:"Grass-out",m:"Grass-selective spray",d:"Fluazifop",lic:"rock",lvl:2,jug:55,c:0xffb07a,r:6,fx:"spray",ok:{bedgrass:1.8,crabgrass:3.5}},
BK:{n:"Brush killer",m:"Woody vines",d:"Triclopyr",lic:"rock",lvl:2,jug:60,c:0xd07aff,r:6,fx:"spray",ok:{ivy:2,clover:3}},
/* Bed bugs */
CS:{n:"Crossfire",m:"Bed bug spray",d:"Clothianidin + Metofluthrin",lic:"bedbug",lvl:1,jug:95,c:0xff6fa0,r:6,fx:"spray",ok:{bed:2.2}},
ST:{n:"Dry steamer refill",m:"Steam (no chemical)",d:"Heat",lic:"bedbug",lvl:1,jug:40,c:0xffffff,r:7,fx:"steam",ok:{bed:2.8,flea:3.5}}};
var PK=Object.keys(PRs);
function hex(c){return "#"+c.toString(16).padStart(6,"0")}
