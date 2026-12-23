/* Product catalogue: every product you can buy at the Supply Store.
   ok   = problem -> seconds to clear it (lower = better match). Missing = wrong product.
   lic  = license needed, lvl = company level needed, $ = price per container, ais = store aisle
   form = what the container is; it decides size, how it's applied, whether it needs 2 hands and how it looks.
   ns   = non-selective: kills weeds AND the grass around them.  dur = days a pre-emergent / preventive lasts. */
var FORMS={
liquid:{n:"1 gal jug",size:100,r:6,fx:"spray",hands:1,stack:4,e:"🧴",how:"Hand sprayer"},
gran:{n:"25 lb bag",size:120,r:5,fx:"gran",hands:2,stack:2,e:"🛍️",how:"Push spreader (2 hands)"},
bait:{n:"bait pack",size:60,r:3,fx:"bait",hands:1,stack:6,e:"💉",how:"Bait placement"},
dust:{n:"bulb duster",size:60,r:4,fx:"dust",hands:1,stack:6,e:"🧂",how:"Hand duster"},
aero:{n:"aerosol can",size:40,r:8,fx:"spray",hands:1,stack:6,e:"🧯",how:"Aerosol"},
foam:{n:"foam can",size:40,r:7,fx:"spray",hands:1,stack:6,e:"🧯",how:"Foam injector"},
trap:{n:"box",size:40,r:2.5,fx:"trap",hands:1,stack:6,e:"🪤",how:"Set traps"},
device:{n:"kit",size:50,r:3,fx:"trap",hands:1,stack:4,e:"🧰",how:"Install"},
fog:{n:"mister tank",size:100,r:8,fx:"fog",hands:2,stack:2,e:"🌫️",how:"Backpack mister (2 hands)"},
steam:{n:"steamer refill",size:100,r:7,fx:"steam",hands:2,stack:2,e:"♨️",how:"Steamer (2 hands)"}};
var AISLES={ins:"Liquid insecticides",bait:"Baits, dusts & IGRs",aero:"Aerosols & foams",term:"Termite",rod:"Rodenticides & traps",mosq:"Mosquito & outdoor",
lfeed:"Fertilizer & weed-and-feed",pre:"Pre-emergents",herb:"Herbicides",lins:"Lawn insects & grubs",fung:"Lawn fungicides",bird:"Bird control & avicides",wild:"Wildlife",bb:"Bed bug"};
var PRs={};
function P(k,n,d,form,lic,lvl,price,ais,ok,x){var p={n:n,d:d,form:form,lic:lic,lvl:lvl,jug:price,ais:ais,ok:ok};var F=FORMS[form];
 p.size=F.size;p.r=F.r;p.fx=F.fx;p.hands=F.hands;p.m=F.how;
 var h=0;for(var i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;p.c=new T.Color().setHSL((h%360)/360,.6,.58).getHex();
 if(x)for(var q in x)p[q]=x[q];PRs[k]=p}
/* ---- Liquid insecticides ---- */
P("B","Mifen I/T","Bifenthrin 7.9%","liquid","pest",1,40,"ins",{ant:3.5,spider:3,wasp:3.5,flea:4,tick:3.5,scorpion:5,barrier:5,chinch:4.5,earwig:3.5,millipede:3.5},{c:0x4aa3ff});
P("P","Shantom","Chlorfenapyr","liquid","pest",1,85,"ins",{roach:3,amroach:3,bed:4,ant:4,silverfish:3,scorpion:4,carpant:4},{c:0xc07aff});
P("PM","Permethrin 36.8%","Permethrin","liquid","pest",1,30,"ins",{spider:3.5,flea:3.5,tick:3,fly:4,mosquito:4.5,barrier:6,earwig:3.5,cricket:4,millipede:4});
P("EO","Botanical spray","Essential oils (organic)","liquid","pest",1,35,"ins",{roach:5,ant:4.5,spider:4.5,fly:4,fruitfly:3.5,drainfly:4,stinkbug:4.5});
P("D","Lemand CS","Lambda-cyhalothrin","liquid","pest",2,55,"ins",{spider:2.5,wasp:3,scorpion:3,tick:3,mosquito:4,barrier:3.5,cricket:3,centipede:3},{c:0xff9a6b});
P("CY","Cypermethrin 25.4% EC","Cypermethrin","liquid","pest",2,45,"ins",{ant:3.5,spider:2.8,roach:4,earwig:3,cricket:3,millipede:3,centipede:3,stinkbug:3.5,boxelder:3,barrier:4.5});
P("DL","Deltamethrin SC","Deltamethrin","liquid","pest",2,55,"ins",{carpant:3.5,ant:3,spider:3,stinkbug:3,boxelder:2.8,barrier:4});
P("ID","Imidacloprid + Bifenthrin","Dual-action residual","liquid","pest",3,80,"ins",{carpant:2.8,stinkbug:2.5,boxelder:2.5,chinch:3.5,barrier:3.8});
P("FP","Fipronil perimeter","Fipronil 9.1%","liquid","pest",3,95,"ins",{ant:2,carpant:2.5,barrier:3.2,termite:6});
P("LC","Lambda-cy wettable powder","Lambda-cyhalothrin WP","liquid","pest",4,70,"ins",{scorpion:2.5,spider:2.2,cricket:2.5,centipede:2.5,barrier:3.2});
/* ---- Baits, dusts & IGRs ---- */
P("GB","Ant bait granules","Hydramethylnon","gran","pest",1,35,"bait",{ant:3,fireant:3.5});
P("RG","Roach gel bait","Abamectin 0.05%","bait","pest",1,30,"bait",{roach:3,amroach:3.5});
P("AGL","Liquid ant bait stations","Sodium tetraborate","bait","pest",1,40,"bait",{ant:2.6,carpant:3.5});
P("BA","Boric acid dust","Orthoboric acid","dust","pest",1,15,"bait",{roach:4,amroach:3.5,silverfish:3,ant:5});
P("DE","Diatomaceous earth","Amorphous silica","dust","pest",1,18,"bait",{bed:5,flea:4.5,silverfish:3.5,earwig:4,millipede:4,centipede:4});
P("AG","Edvion Gel","Indoxacarb","bait","pest",2,60,"bait",{roach:2.2,ant:2.5,amroach:2.8},{c:0x7be07b});
P("X","Olpine Dust","Dinotefuran","dust","pest",2,70,"bait",{wasp:2,roach:3,bed:3.5,silverfish:2.5,carpbee:2.5},{c:0xeeeeee});
P("DD","Deltamethrin dust","Deltamethrin 0.05%","dust","pest",2,40,"bait",{wasp:2.5,yellowjacket:2.2,carpbee:2,carpant:3,bed:4,roach:3.5});
P("FB","Fly bait granules","Imidacloprid scatter bait","gran","pest",2,35,"bait",{fly:2.5,fruitfly:3.5});
P("DG","Drain gel","Bio-enzymatic foam","bait","pest",2,45,"bait",{drainfly:2,fruitfly:2.5});
P("PT","Pantry pest traps","Pheromone glue traps","trap","pest",2,30,"bait",{pantry:3});
P("IG","Bentrol IGR","Hydroprene","liquid","pest",3,65,"bait",{flea:2.5,roach:3.5,bed:4},{c:0x9fe0d0});
P("FL","Fly lights & glue boards","UV light traps","device","pest",3,70,"bait",{fly:3,fruitfly:2.5,drainfly:3.5});
P("MT","Pantry pest spray","Pyrethrin + IGR","liquid","pest",3,60,"bait",{pantry:2.4,fruitfly:3});
P("F","ULV Fogger","Pyrethrins","fog","pest",4,75,"bait",{roach:2.5,flea:2.5,mosquito:2.5,bed:3.5,fly:2.2,fruitfly:2.2},{c:0xaaddff});
/* ---- Aerosols & foams ---- */
P("WF","Rasp Freeze","Prallethrin","aero","pest",1,25,"aero",{wasp:1.6,hornet:2.5,yellowjacket:3},{c:0xfff07a});
P("HJ","Hornet jet foam","Tetramethrin foam","aero","pest",1,20,"aero",{hornet:1.8,wasp:2,yellowjacket:3});
P("PA","Pyrethrin flush aerosol","Pyrethrins + PBO","aero","pest",1,22,"aero",{roach:3.5,amroach:3,silverfish:3,fly:3.5,pantry:3.5});
P("CB","Carpenter bee foam","Bifenthrin foam","foam","pest",2,28,"aero",{carpbee:1.8,carpant:3});
P("SC","Scorpion & cricket aerosol","Cyfluthrin","aero","pest",2,26,"aero",{scorpion:3,cricket:2.5,centipede:2.5});
/* ---- Termite ---- */
P("T","Fermidor SC","Fipronil","liquid","termite",1,110,"term",{termite:5,trench:5,ant:3.5},{c:0xf0c040});
P("TI","Imidacloprid 2F termiticide","Imidacloprid","liquid","termite",1,70,"term",{termite:5.5,trench:5.5,carpant:4});
P("BF","Borate wood foam","Disodium octaborate","foam","termite",2,90,"term",{termite:3,drywood:3,powderpost:3},{c:0xe8e0c8});
P("TF","Termite foam","Fipronil foam","foam","termite",2,65,"term",{termite:3,drywood:3.5});
P("TBR","Borate wood dust","Borate powder","dust","termite",2,40,"term",{powderpost:2.5,drywood:3.5});
P("TB","Termite bait stations","Noviflumuron","device","termite",3,120,"term",{termite:3.5,trench:7},{c:0xc8a060,dur:120});
P("TO","Orange-oil treatment","D-limonene","liquid","termite",3,85,"term",{drywood:2.5,powderpost:3.5});
/* ---- Rodenticides & traps ---- */
P("R","Snap traps","Mechanical","trap","rodent",1,30,"rod",{rodent:4,mouse:3.5},{c:0xbbbbbb});
P("RT","Heavy rat traps","Mechanical (large)","trap","rodent",1,35,"rod",{rodent:3.5});
P("GT","Glue boards (24)","Non-toxic glue","trap","rodent",1,20,"rod",{mouse:3.5,cricket:4,spider:5});
P("MS","Multi-catch mouse traps","Wind-up repeater","trap","rodent",1,45,"rod",{mouse:2.8});
P("EX","Exclusion kit","Steel wool + sealant","device","rodent",1,45,"rod",{rodent:3.2,mouse:3,scorpion:4.5},{c:0x8a8f99});
P("BS","Tamper-resistant bait stations","Locked stations","bait","rodent",2,50,"rod",{rodent:3,mouse:3});
P("RB","Rodent bait blocks","Bromethalin","bait","rodent",3,55,"rod",{rodent:2.6,mouse:2.6},{c:0x6fbf6f});
P("BP","Bait pellets","Diphacinone","bait","rodent",3,40,"rod",{rodent:3.2,mouse:2.8,vole:3});
P("SM","Soft bait","Bromadiolone","bait","rodent",3,50,"rod",{rodent:2.6,mouse:2.4});
P("CO2","CO₂ burrow treatment","Carbon dioxide","device","rodent",4,110,"rod",{rodent:2.2,gopher:3,vole:3});
/* ---- Mosquito & outdoor ---- */
P("MB","Mosquito barrier","Deltamethrin","fog","outdoor",1,60,"mosq",{mosquito:2,tick:3,chigger:3,barrier:4.5},{c:0x7ad0ff});
P("MD","Larvicide dunks","Bti","bait","outdoor",1,30,"mosq",{mosquito:3},{c:0xd0f0ff});
P("FA","Fire ant bait","Abamectin","gran","outdoor",1,45,"mosq",{fireant:2,ant:3.5},{c:0xd08a50});
P("CH","Chigger & tick spray","Permethrin","liquid","outdoor",1,35,"mosq",{chigger:2.5,tick:2.8});
P("YJ","Yellowjacket nest dust","Deltamethrin dust","dust","outdoor",1,25,"mosq",{yellowjacket:1.8,wasp:3});
P("TG","Flea & tick granules","Bifenthrin 0.2G","gran","outdoor",2,50,"mosq",{tick:2.5,flea:2.5,chinch:3,fireant:4,chigger:2.5},{c:0xa0b0ff});
P("FAI","Fire ant mound drench","Acephate","liquid","outdoor",2,40,"mosq",{fireant:1.6});
P("MG","Larvicide granules","Bti + S-methoprene","gran","outdoor",2,45,"mosq",{mosquito:2.5});
P("MI","Mosquito IGR","Pyriproxyfen","liquid","outdoor",3,60,"mosq",{mosquito:2.2,flea:3});
/* ---- Fertilizer & weed-and-feed ---- */
P("FT","Lawn fertilizer 24-0-11","Slow-release nitrogen","gran","lawn",1,40,"lfeed",{feed:4,thin:2.5},{c:0x6fcf74});
P("WFG","Weed & Feed 28-0-3","Fertilizer + 2,4-D granules","gran","lawn",1,48,"lfeed",{feed:5,dandelion:3.5,clover:4,chickweed:3.5,plantain:3.5,violet:5});
P("CPF","Crabgrass preventer + fertilizer","Prodiamine + 30-0-4","gran","lawn",1,55,"lfeed",{lawnpre:4.5,feed:6});
P("LF","Liquid fertilizer 16-4-8","Liquid NPK","liquid","lawn",1,35,"lfeed",{feed:3.5,thin:2.2});
P("OF","Organic fertilizer 6-4-0","Heat-dried biosolids","gran","lawn",1,30,"lfeed",{feed:5.5,thin:3});
P("LM","Pelletized lime","Calcium carbonate","gran","lawn",1,15,"lfeed",{thin:3,moss:4.5});
P("IR","Chelated iron greener","Iron + sulfur","liquid","lawn",2,40,"lfeed",{feed:4,thin:2,moss:4});
P("WFL","Liquid weed & feed","Fertilizer + 3-way herbicide","liquid","lawn",2,55,"lfeed",{feed:4.5,dandelion:3,clover:3.5,henbit:3,chickweed:3});
P("SD","Grass seed + starter fertilizer","Seed mix + 18-24-12","gran","lawn",2,60,"lfeed",{thin:1.8,feed:6});
/* ---- Pre-emergents ---- */
P("PD","Prodiamine 65 WDG","Prodiamine","liquid","lawn",1,70,"pre",{lawnpre:5,rockpre:5},{c:0x5aa0ff,dur:21});
P("PG","Prodiamine 0.37% granular","Prodiamine","gran","lawn",1,40,"pre",{lawnpre:5,rockpre:5.5},{dur:21});
P("CG","Corn gluten meal","Organic pre-emergent","gran","lawn",1,30,"pre",{lawnpre:7,feed:7},{dur:14});
P("IX","Bed pre-emergent","Isoxaben + Trifluralin","gran","rock",1,65,"pre",{rockpre:3.5},{c:0x7a9aff,dur:21});
P("DT","Dithiopyr","Dithiopyr","liquid","lawn",2,85,"pre",{lawnpre:4,crabgrass:4},{c:0x5a7aff,dur:28});
P("PEN","Pendimethalin 3.8","Pendimethalin","liquid","lawn",2,65,"pre",{lawnpre:4,rockpre:4.5},{dur:21});
P("OXA","Oxadiazon granular","Oxadiazon","gran","rock",3,75,"pre",{rockpre:3.5},{dur:35});
P("IND","Indaziflam","Indaziflam (long-lasting)","liquid","lawn",4,130,"pre",{lawnpre:3,rockpre:3},{dur:42});
/* ---- Herbicides ---- */
P("TP","3-way broadleaf","2,4-D + MCPP + Dicamba","liquid","lawn",1,40,"herb",{dandelion:2.2,clover:2.5,chickweed:2.5,henbit:2.5,plantain:2.5,spurge:3,thistle:3.5});
P("BL","Broadleaf killer","2,4-D + Dicamba","liquid","lawn",1,45,"herb",{dandelion:2,clover:2.5,plantain:2.5},{c:0x9adf5a});
P("CQ","Crabgrass killer","Quinclorac","liquid","lawn",1,55,"herb",{crabgrass:2.5,foxtail:3,clover:3.5},{c:0xc6e86a});
P("GL","Glyphosate 41%","Glyphosate","liquid","rock",1,45,"herb",{bedweed:2,bedgrass:2.5,ivy:3.5,crabgrass:2,dandelion:2,clover:2,nutsedge:3,bermuda:3.5,thistle:2.5,vines:3,foxtail:2},{ns:1,c:0xff7a7a});
P("DIQ","Diquat","Diquat dibromide (fast)","liquid","rock",1,35,"herb",{bedweed:1.8,bedgrass:3,foxtail:2.5,vines:4,thistle:3},{ns:1});
P("PAA","Pelargonic acid","Organic burndown","liquid","rock",1,40,"herb",{bedweed:2.5,bedgrass:3.5,moss:2.5},{ns:1});
P("VIN","Horticultural vinegar 20%","Acetic acid","liquid","rock",1,25,"herb",{bedweed:3,moss:3,chickweed:3.5},{ns:1});
P("TZ","Triclopyr + Clopyralid","Wild violet & clover","liquid","lawn",2,60,"herb",{violet:2.2,clover:2,ivy:3,plantain:2.5});
P("FZ","Grass-out","Fluazifop","liquid","rock",2,55,"herb",{bedgrass:1.8,crabgrass:3.5,bermuda:2.8},{c:0xffb07a});
P("BK","Brush killer","Triclopyr ester","liquid","rock",2,60,"herb",{ivy:2,clover:3,vines:2.2},{c:0xd07aff});
P("CL","Clethodim","Grass killer for beds","liquid","rock",2,60,"herb",{bedgrass:1.6,bermuda:2.2,foxtail:2});
P("VN","Vine & stump killer","Triclopyr concentrate","liquid","rock",2,45,"herb",{vines:2,ivy:2.2,thistle:3});
P("SH","Sedge killer","Halosulfuron","liquid","lawn",3,80,"herb",{nutsedge:2.5},{c:0x8fd0a0});
P("SP","Spurge & sedge control","Sulfentrazone","liquid","lawn",3,75,"herb",{spurge:2,nutsedge:3,violet:3});
P("MES","Mesotrione","Mesotrione","liquid","lawn",3,85,"herb",{crabgrass:3,poa:3.5,nutsedge:4,lawnpre:6},{dur:14});
P("IMZ","Imazapyr","Total vegetation control","liquid","rock",3,110,"herb",{bermuda:2.5,bedgrass:2,ivy:3,vines:2.5,rockpre:6},{ns:1,dur:60});
P("TOP","Topramezone","Topramezone","liquid","lawn",4,95,"herb",{crabgrass:2,foxtail:2.2});
P("PO","Poa annua control","Foramsulfuron","liquid","lawn",4,90,"herb",{poa:2});
/* ---- Lawn insects & grubs ---- */
P("BFG","Bifenthrin lawn granules","Bifenthrin 0.2%","gran","lawn",1,38,"lins",{chinch:3,armyworm:3,webworm:3,ant:4,flea:3.5,tick:3.5,billbug:3.5});
P("BT","Bt caterpillar spray","Bacillus thuringiensis","liquid","lawn",1,30,"lins",{armyworm:2.2,webworm:2});
P("GR","Grub control","Chlorantraniliprole","gran","lawn",2,65,"lins",{grubs:2.5,chinch:4,billbug:3},{c:0xd0a070});
P("GRC","Grub killer (curative)","Trichlorfon","gran","lawn",2,55,"lins",{grubs:1.8,armyworm:2.5,webworm:2.5});
P("IMG","Grub preventer","Imidacloprid 0.5G","gran","lawn",2,50,"lins",{grubs:3,billbug:2.5,chinch:4});
P("NEM","Beneficial nematodes","Live nematodes","liquid","lawn",3,70,"lins",{grubs:2.5,billbug:3,flea:4});
/* ---- Lawn fungicides ---- */
P("SUL","Sulfur dust","Organic sulfur","dust","lawn",1,20,"fung",{rust:3,dollarspot:4});
P("PRO","Propiconazole","Propiconazole","liquid","lawn",2,65,"fung",{dollarspot:2.2,brownpatch:3,rust:2.2,fairyring:4});
P("CHL","Chlorothalonil","Chlorothalonil","liquid","lawn",2,60,"fung",{dollarspot:2.5,brownpatch:2.8,rust:2.8});
P("FG","Lawn fungicide","Azoxystrobin","liquid","lawn",3,90,"fung",{brownpatch:2.5,fairyring:3},{c:0x6fd0c0});
P("TEB","Tebuconazole granular","Tebuconazole","gran","lawn",3,70,"fung",{fairyring:2.5,brownpatch:3.5,dollarspot:3.5});
P("FLU","Fluoxastrobin","Fluoxastrobin","liquid","lawn",4,100,"fung",{brownpatch:2,fairyring:2.2,dollarspot:3,rust:3});
/* ---- Bird control & avicides ---- */
P("SPK","Bird spikes","Stainless steel strips","device","bird",1,40,"bird",{pigeon:3,starling:4});
P("WP","Woodpecker deterrent","Reflective tape + decoy owl","device","bird",1,25,"bird",{woodpecker:2.5});
P("BTR","Pigeon live trap","Walk-in cage","trap","bird",1,70,"bird",{pigeon:3.5,sparrow:3.5});
P("NET","Bird netting","UV-stable mesh","device","bird",2,60,"bird",{pigeon:2.5,sparrow:2.5,starling:2.8});
P("BGL","Optical bird gel","Reflective repellent gel","device","bird",2,55,"bird",{pigeon:2.2,starling:2.5,sparrow:3});
P("MA","Bird repellent fog","Methyl anthranilate","fog","bird",2,50,"bird",{goose:2.2,starling:3,pigeon:4});
P("GSD","Goose deterrent kit","Laser + coyote decoys","device","bird",3,90,"bird",{goose:2});
P("AVI","Avicide bait (restricted use)","4-Aminopyridine","bait","bird",4,120,"bird",{pigeon:1.8,sparrow:2,starling:2});
/* ---- Wildlife ---- */
P("LT","Live cage trap","Large cage trap","trap","wild",1,65,"wild",{raccoon:3,opossum:2.8,skunk:3.5,squirrel:3.5,armadillo:3.5});
P("MBT","Mole bait worms","Bromethalin worms","bait","wild",1,30,"wild",{mole:2.5});
P("GTR","Gopher box traps","Mechanical","trap","wild",1,40,"wild",{gopher:2.6});
P("CR","Castor-oil repellent","Castor oil granules","gran","wild",1,30,"wild",{mole:3.5,vole:3,gopher:4,armadillo:3,skunk:4});
P("ODD","One-way exclusion door","Exit-only door","device","wild",2,45,"wild",{squirrel:2.2,bat:2,raccoon:3.5});
P("MTR","Mole scissor traps","Mechanical","trap","wild",2,40,"wild",{mole:2,vole:3.5});
P("GPB","Gopher probe bait","Zinc phosphide","bait","wild",2,45,"wild",{gopher:2.2,vole:3});
P("PR","Predator-urine repellent","Coyote urine","liquid","wild",2,35,"wild",{raccoon:3.2,skunk:3,opossum:3,squirrel:4,armadillo:3.5});
P("HCL","Hardware cloth & sealant","Galvanized mesh","device","wild",3,55,"wild",{bat:2.8,squirrel:2.6,skunk:2.8,opossum:3});
/* ---- Bed bug ---- */
P("BBM","Bed bug monitors","Interceptor cups","trap","bedbug",1,25,"bb",{bed:4.5});
P("MEN","Mattress encasements","Zippered bug-proof covers","device","bedbug",1,40,"bb",{bed:3.5});
P("CS","Drossfire","Clothianidin + Metofluthrin","liquid","bedbug",1,95,"bb",{bed:2.2},{c:0xff6fa0});
P("ST","Dry steamer refill","Heat (no chemical)","steam","bedbug",1,40,"bb",{bed:2.8,flea:3.5},{c:0xffffff});
P("SG","Silica gel dust","Amorphous silica gel","dust","bedbug",2,35,"bb",{bed:2.6,silverfish:2.5,flea:4});
P("BBH","Heat treatment unit","Whole-room heat","steam","bedbug",3,150,"bb",{bed:1.6,flea:2.5});
var PK=Object.keys(PRs);
function hex(c){return "#"+c.toString(16).padStart(6,"0")}
