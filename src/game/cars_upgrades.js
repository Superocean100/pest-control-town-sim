/* Upgrades and tuning (split from cars.js, loads after it) */
/* ---------- upgrades: prices are a share of the car's price ---------- */
var CUP={eng:{n:"Engine",e:"🔧",p:[.04,.08,.14],g:[.07,.17,.3],
  d:{turbo:["Stage 1: free-flowing intake and exhaust","Stage 2: bigger intercooler, injectors and fuel pump. Takes more boost and unlocks E85","Stage 3: bigger turbo with forged pistons and rods. Lots more top end, a little more lag"],
   supercharged:["Stage 1: free-flowing intake and exhaust","Stage 2: smaller pulley, injectors and fuel pump. Takes more boost and unlocks E85","Stage 3: bigger supercharger with forged pistons and rods"],
   na:["Stage 1: free-flowing intake, headers and exhaust","Stage 2: hotter cams, injectors and fuel pump. Unlocks E85","Stage 3: ported head, forged pistons and higher compression"]}},
 tire:{n:"Tires",e:"🛞",p:[.02,.04,.07],g:[.05,.1,.16],d:["Summer performance tires","Semi-slicks: more grip on pavement, a bit worse on dirt, rain and snow","Racing slicks: the most grip on pavement, poor on dirt, rain and snow"]},
 susp:{n:"Suspension",e:"🔩",p:[.02,.04,.07],g:[.02,.045,.075],d:["Coilovers. Unlocks ride height and camber tuning","Adjustable anti-roll bars. Unlocks balance tuning","Race dampers and stiffer bushings"]},
 brk:{n:"Brakes",e:"🛑",p:[.02,.045],g:[.12,.25],d:["Bigger discs and pads. Unlocks brake balance tuning","Race calipers that don't fade"]},
 wt:{n:"Weight reduction",e:"🪶",p:[.03,.06,.1],g:[.03,.06,.1],d:["Light seats and battery","Carbon hood and trunk, no back seats","Stripped cabin and light glass"]},
 dif:{n:"Limited-slip diff",e:"⚙️",p:[.045],g:[1],d:["Puts power down through both driven wheels. Unlocks final drive tuning"]}};
var CUPK=Object.keys(CUP);
function carUpCost(c,k,step){return Math.round(c.price*CUP[k].p[step]/1000)*1000}
function carUpText(c,k,step){var d=CUP[k].d;return Array.isArray(d)?d[step]:(d[c.engine.intake]||d.na)[step]}

/* ---------- tuning: name, range, stock value, what it needs ---------- */
var CTN={boost:{n:"Boost",u:" psi",min:8,max:30,s:.5,o:14,f:1,d:"More air, more power. Too much for the engine or fuel and it knocks."},
 tim:{n:"Ignition timing",u:"°",min:-6,max:8,s:.5,o:0,pm:1,d:"Earlier spark makes more power until it knocks."},
 afr:{n:"Air-fuel ratio",u:":1",min:11,max:13.5,s:.1,o:11.8,d:"Leaner is stronger up to about 12.3, but runs hotter and knocks sooner."},
 fin:{n:"Final drive",u:"×",min:.85,max:1.2,s:.01,o:1,n0:["dif",1],d:"Higher pulls harder, lower gives more top speed."},
 psi:{n:"Tire pressure",u:" psi",min:18,max:40,s:1,o:32,d:"About 28 grips best on pavement. Go lower for dirt."},
 ride:{n:"Ride height",u:" mm",min:-5,max:30,s:1,o:0,pm:1,n0:["susp",1],d:"Lower corners flatter. Raise it for dirt. Any lower and it would scrape on a hauler ramp."},
 cam:{n:"Camber",u:"°",min:-4,max:0,s:.1,o:-.8,n0:["susp",1],d:"Leans the tires in for corners. Too much costs braking and launch grip."},
 bal:{n:"Balance",u:"",min:-5,max:5,s:1,o:0,pm:1,n0:["susp",2],d:"Minus is steadier (understeer), plus is looser (oversteer)."},
 bias:{n:"Brake balance",u:"% front",min:50,max:80,s:1,o:66,n0:["brk",1],d:"More front is stable but slides wide. More rear helps it turn, then spins it."}};
var CTNK=Object.keys(CTN);
function carBoosted(c){return c.engine.intake!=="na"}
function carTuneOK(f,k){var q=CTN[k],x=carX(f);return !(q.f&&!carBoosted(CARS[f.t]))&&!(q.n0&&(x.up[q.n0[0]]||0)<q.n0[1])}
function carTune(f,k){var q=CTN[k],v=carX(f).tn[k];return v==null||!isFinite(v)||!carTuneOK(f,k)?q.o:Math.max(q.min,Math.min(q.max,+v))}
function carE85(f){var x=carX(f);return !!(x.tn.e85&&(x.up.eng||0)>=2)}

