/* Services you can sell, the licenses that unlock them, seasons, daily events, emergencies,
   achievements, daily goal templates and the tutorial. */
var LIC={
pest:{n:"Structural pest",e:"🪳",lvl:1,cost:0},
termite:{n:"Termite",e:"🪵",lvl:1,cost:0},
lawn:{n:"Lawn care",e:"🌱",lvl:2,cost:400},
rock:{n:"Weed & rock bed",e:"🪨",lvl:2,cost:350},
rodent:{n:"Rodent control",e:"🐀",lvl:3,cost:450},
bird:{n:"Bird control",e:"🐦",lvl:3,cost:500},
outdoor:{n:"Mosquito & outdoor",e:"🦟",lvl:4,cost:600},
wild:{n:"Wildlife removal",e:"🦝",lvl:4,cost:650},
bedbug:{n:"Bed bug specialist",e:"🛏️",lvl:5,cost:900}};
var LK=Object.keys(LIC);
var SVC={pest:{n:"General pest",m:1},termite:{n:"Termite",m:1.3},lawn:{n:"Lawn care",m:.9},rock:{n:"Rock bed care",m:.6},
rodent:{n:"Rodent",m:1.1},bird:{n:"Bird control",m:1.2},wild:{n:"Wildlife",m:1.4},outdoor:{n:"Mosquito & outdoor",m:.9},bedbug:{n:"Bed bugs",m:2}};

/* Each season lasts 7 days. w = how likely each problem is (1 = normal). */
var SEAS=[
{n:"Spring",e:"🌷",w:{ant:2,carpant:2,termite:2,drywood:1.5,dandelion:2.5,clover:1.5,crabgrass:2,henbit:2.5,chickweed:2,violet:2,poa:1.5,bedweed:2,thistle:1.5,brownpatch:.6,dollarspot:1,mole:2,goose:2,carpbee:2.5,millipede:1.5,fly:.6,armyworm:.3,webworm:.3}},
{n:"Summer",e:"☀️",w:{wasp:2,hornet:1.5,yellowjacket:2,mosquito:2.5,fireant:2,chinch:2,grubs:1.5,brownpatch:2,dollarspot:1.8,nutsedge:2,spurge:2.5,foxtail:2,crabgrass:1.5,flea:1.5,tick:2,chigger:2,scorpion:1.5,fly:2,fruitfly:2,armyworm:1.8,webworm:1.8,billbug:1.5,bermuda:2,vines:1.8,cricket:1.2,henbit:.2,chickweed:.2,poa:.3,moss:.5}},
{n:"Fall",e:"🍂",w:{rodent:2,mouse:2.5,spider:2,stinkbug:3,boxelder:3,cricket:2,grubs:2,clover:1.5,dandelion:1.5,crabgrass:.3,spurge:.5,silverfish:1.3,squirrel:2,raccoon:1.5,yellowjacket:2,rust:2,fairyring:1.5,chickweed:1.5,armyworm:1.5,poa:2,pantry:1.5}},
{n:"Winter",e:"❄️",w:{rodent:2.5,mouse:3,roach:1.5,amroach:1.2,bed:1.5,silverfish:1.5,pantry:2,squirrel:2,opossum:1.5,starling:1.5,pigeon:1.5,dandelion:.3,clover:.3,crabgrass:0,foxtail:0,spurge:0,nutsedge:0,mosquito:.2,wasp:.3,hornet:0,yellowjacket:.2,carpbee:0,fireant:.4,chinch:0,grubs:.3,brownpatch:0,dollarspot:0,rust:.2,armyworm:0,webworm:0,billbug:0,bedweed:.5,bermuda:.2,vines:.3,tick:.5,chigger:0,fly:.3,fruitfly:.5,moss:2,chickweed:2,poa:2,henbit:1.5,stinkbug:1.5,boxelder:1.5,bat:.2}}];
var WEEDS=[4,4,3,1];/* base weeds per lawn visit by season */

/* s = seasons it can happen in (none = any). b = problems boosted. pay = property types paying +25%. */
var EVT=[
{n:"Quiet day",t:"Nothing special today."},
{n:"Heat wave",t:"Ants, wasps, fire ants and chinch bugs are everywhere.",b:["ant","wasp","chinch","fireant"],s:[1]},
{n:"Rainy week",t:"Termites swarm, mosquitoes breed and lawn fungus spreads.",b:["termite","mosquito","brownpatch"],s:[0,1,2]},
{n:"Cold snap",t:"Rodents and roaches are moving indoors.",b:["rodent","roach"],s:[2,3]},
{n:"Health inspections",t:"Restaurants, food courts and groceries pay 25% more.",pay:["restaurant","food","grocery"]},
{n:"Lawn fever",t:"Neighbors are competing for the best yard. Lawn and rock bed jobs pay 25% more.",paySvc:["lawn","rock"],s:[0,1,2]},
{n:"Weed explosion",t:"Weeds are popping up everywhere, except where you put down pre-emergent.",weeds:2,s:[0,1]},
{n:"Supply sale",t:"Everything at the Supply Store is 20% off today.",sale:.8}];

/* Emergency calls that pop up during the day */
var EMG=[
{p:"wasp",svc:"pest",n:"Wasp nest over the front door"},
{p:"scorpion",svc:"pest",n:"Scorpion in the nursery"},
{p:"roach",svc:"pest",n:"Roaches before a health inspection"},
{p:"termite",svc:"termite",n:"Termite swarm in the living room"},
{p:"rodent",svc:"rodent",n:"Rat in the kitchen"},
{p:"fireant",svc:"outdoor",n:"Fire ant mound by the playset"},
{p:"mosquito",svc:"outdoor",n:"Mosquitoes ruining a backyard party"},
{p:"bed",svc:"bedbug",n:"Bed bugs in the guest room"},
{p:"ivy",svc:"rock",n:"Poison ivy taking over the walkway"},
{p:"grubs",svc:"lawn",n:"Grubs destroying the lawn before a wedding"},
{p:"hornet",svc:"pest",n:"Hornet nest by the school bus stop"},
{p:"yellowjacket",svc:"pest",n:"Yellowjackets swarming a kid's birthday party"},
{p:"armyworm",svc:"lawn",n:"Armyworms eating the lawn overnight"},
{p:"pigeon",svc:"bird",n:"Pigeons nesting over the café entrance"},
{p:"goose",svc:"bird",n:"Aggressive geese chasing customers"},
{p:"raccoon",svc:"wild",n:"Raccoon stuck in the chimney"},
{p:"bat",svc:"wild",n:"Bat flying around the bedroom"},
{p:"skunk",svc:"wild",n:"Skunk under the porch before an open house"}];

/* Achievements: checked every couple of seconds */
var ACH=[
{id:"j1",e:"🎉",n:"First customer",d:"Finish your first job",rw:100,f:function(){return CO.stats.jobs>=1}},
{id:"j10",e:"🧰",n:"Getting busy",d:"Finish 10 jobs",rw:300,f:function(){return CO.stats.jobs>=10}},
{id:"j50",e:"🏅",n:"Local favorite",d:"Finish 50 jobs",rw:1000,f:function(){return CO.stats.jobs>=50}},
{id:"j200",e:"👑",n:"Pest legend",d:"Finish 200 jobs",rw:4000,f:function(){return CO.stats.jobs>=200}},
{id:"p10",e:"🎯",n:"By the label",d:"10 jobs without using a wrong product",rw:500,f:function(){return CO.stats.perfect>=10}},
{id:"pre10",e:"🛡️",n:"Prevention pays",d:"Apply 10 pre-emergent treatments",rw:600,f:function(){return CO.stats.pre>=10}},
{id:"t3",e:"🚚",n:"Fleet owner",d:"Own 3 trucks",rw:500,f:function(){return CO.fleet.length>=3}},
{id:"s3",e:"👷",n:"Crew boss",d:"Employ 3 technicians",rw:500,f:function(){return CO.staff.length>=3}},
{id:"pr1",e:"🏠",n:"Landlord",d:"Buy a property",rw:300,f:function(){return Object.keys(CO.owned).length>=1}},
{id:"pr5",e:"🏙️",n:"Property empire",d:"Own 5 properties",rw:2000,f:function(){return Object.keys(CO.owned).length>=5}},
{id:"m10",e:"💰",n:"Five figures",d:"Have $10,000 in the bank",rw:500,f:function(){return CO.money>=10000}},
{id:"r90",e:"⭐",n:"Five-star service",d:"Reach 90 reputation",rw:800,f:function(){return CO.rep>=90}},
{id:"lic",e:"📜",n:"Fully licensed",d:"Own every license",rw:2500,f:function(){return LK.every(function(k){return CO.lic[k]})}},
{id:"e5",e:"🚨",n:"First responder",d:"Finish 5 emergency calls",rw:800,f:function(){return CO.stats.emg>=5}},
{id:"n5",e:"🌙",n:"Night shift",d:"Finish 5 jobs after dark",rw:400,f:function(){return CO.stats.night>=5}},
{id:"lawn",e:"🏌️",n:"Golf-course green",d:"Get a customer's lawn to 100% health",rw:600,f:function(){return CO.cust.some(function(c){return c.health>=100&&c.svc.indexOf("lawn")>=0})}},
{id:"riv",e:"🥊",n:"Top dog",d:"Beat the rival by 30 reputation",rw:1500,f:function(){return CO.rep>=CO.rival.rep+30}},
{id:"d30",e:"📅",n:"One month in business",d:"Reach day 30",rw:1000,f:function(){return CO.day>=30}}];

/* Daily goal templates. k = event that counts, svc = only for that service */
var GOALT=[
{k:"spot",n:[5,8,12],t:"Clear {n} hotspots",rw:1},
{k:"spotsvc",n:[3,5],t:"Clear {n} {svc} hotspots",rw:1.2},
{k:"job",n:[2,3,4],t:"Finish {n} jobs yourself",rw:1.3},
{k:"perfect",n:[1,2,3],t:"Finish {n} jobs with no wrong product",rw:1.5},
{k:"earn",n:[400,700,1000],t:"Earn ${n} today",rw:1},
{k:"zone",n:[1,2],t:"Do {n} preventive treatments (pre-emergent, barrier, trench or feed)",rw:1.4},
{k:"emg",n:[1],t:"Finish an emergency call",rw:2},
{k:"night",n:[1],t:"Finish a job after dark",rw:1.5}];

/* Tutorial for a new company. d() returns true when the step is done. */
var TUT=[
{t:"👋 Welcome! Drag on the <b>left side</b> of the screen to walk to your truck.",d:function(){return drv<0&&nearestTruck(5)>=0}},
{t:"Tap <b>DRIVE</b> to get in.",d:function(){return drv>=0}},
{t:"You start with no clients. Tap <b>📱 Menu → Jobs</b>, <b>Accept</b> a new call, then tap <b>GPS</b> on it.",d:function(){return !!CO.wp}},
{t:"Follow the <b>yellow beacon</b>. Drag the <b>right side</b> to look around.",d:function(){var w=CO.wp&&custById(CO.wp);if(!w)return true;var p=lotDoor(LOTS[w.lot]);return Math.hypot(p[0]-pl.position.x,p[1]-pl.position.z)<22}},
{t:"Tap <b>EXIT</b>, walk to a glowing hotspot and tap <b>INSPECT</b>.",d:function(){return spots.some(function(s){return s.i&&!PE[s.p].zone})}},
{t:"Tap a product with a <b>✓</b> on your <b>hotbar</b> to hold it, then <b>hold TREAT</b>.",d:function(){return CO.stats.spots>=1}},
{t:"Clear every hotspot at the stop to finish the job. Shields 🛡️ are area treatments: stand inside the ring and treat.",d:function(){return CO.stats.jobs>=1}},
{t:"Nice! Tap 🎒 to open your pockets and truck. Buy more products at the 🧪 <b>Supply Store</b> (they wait on the pickup table out front), and get contracts at the 🏢 <b>Office</b>.",d:function(){return CO._tutT>9}}];

var TECHN=["Ana","Ben","Carla","Dev","Eli","Fatima","Gus","Hana","Ivan","Jade","Kofi","Lena","Marco","Nia","Omar","Priya","Quinn","Rosa","Sam","Tariq","Uma","Vic","Wes","Yara","Zoe"];
var SPECN={all:"All-rounder",pest:"Pest",termite:"Termite",lawn:"Lawn",rock:"Rock bed",rodent:"Rodent",bird:"Bird",wild:"Wildlife",outdoor:"Outdoor",bedbug:"Bed bug"};
var RIVALS=["Buzzkill Pest Co.","Critter Ridders","BugBusters","Swat Team Pest","Nope Pest Control"];
var DN1=["Maple","Oak","Cedar","Willow","Birch","Pine","Elm","Aspen","Juniper","Magnolia","Hickory","Sycamore","Cypress","Laurel","Chestnut","Spruce","Poplar","Alder","Hazel","Linden"];
var DN2={suburb:["Grove","Park","Meadows","Heights"],poor:["Flats","Row","Bottoms","Hollow"],rich:["Estates","Ridge","Hills","Manor"],downtown:["Square","Center","Plaza","Market"],
industrial:["Works","Docks","Yards","Junction"],park:["Park","Commons","Green"],mall:["Galleria","Crossing"],hq:["Corners","Village"],supply:["Point","Landing"]};
var TOWNN=["Falls","Springs","Harbor","Valley","Creek","Bluff","Ford","Port"];
