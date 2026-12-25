/* The map and places out of town (split from country.js, loads after it) */
/* ---------- the map ---------- */
var BIOC={mtn:"#7d7a6a",forest:"#3f7a34",lake:"#3f8fc0",suburb:"#5c9a45",rural:"#8ab05a"};
function drawCountry(g,X,Z,k,W,H,v){if(!countryOn())return;var x0=v.cx-W/2/k,x1=v.cx+W/2/k,z0=v.cz-H/2/k,z1=v.cz+H/2/k,step=Math.max(16,Math.min(64,4/k));
 if(!endlessOn()){x0=Math.max(x0,-RING);x1=Math.min(x1,RING);z0=Math.max(z0,-RING);z1=Math.min(z1,RING)}
 if((x1-x0)/step*(z1-z0)/step>12000)step=Math.sqrt((x1-x0)*(z1-z0)/12000);
 for(var x=Math.floor(x0/step)*step;x<x1;x+=step)for(var z=Math.floor(z0/step)*step;z<z1;z+=step){var cx=x+step/2,cz=z+step/2;if(Math.max(Math.abs(cx),Math.abs(cz))<TH)continue;
  var b=bio(cx,cz),h=gH(cx,cz);g.fillStyle=h>30?"#e8e8e8":season()===3&&b.t!=="lake"?(h>6?"#cfd4d8":"#dfe6ec"):h>6?"#8a8478":BIOC[b.t];g.fillRect(X(x),Z(z),step*k+1,step*k+1)}
 g.strokeStyle="#666";g.lineWidth=Math.max(2,10*k);var ks={};
 for(var sx=x0;sx<=x1+100;sx+=100)kNear(Math.min(sx,x1)).forEach(function(q){ks[q]=1});for(var q in ks){q=+q;g.beginPath();var st=0;for(var z=Math.max(z0,-1e6);z<=z1;z+=16){if(!xLineOn(q,z)){st=0;continue}var px=X(roadXk(q,z)),pz=Z(z);if(!st){g.moveTo(px,pz);st=1}else g.lineTo(px,pz)}g.stroke()}
 ks={};for(var sz=z0;sz<=z1+100;sz+=100)kNear(Math.min(sz,z1)).forEach(function(q){ks[q]=1});for(var q in ks){q=+q;g.beginPath();var st=0;for(var x=x0;x<=x1;x+=16){if(!zLineOn(q,x)){st=0;continue}var px=X(x),pz=Z(roadZk(q,x));if(!st){g.moveTo(px,pz);st=1}else g.lineTo(px,pz)}g.stroke()}}

/* ---------- new places out of town ---------- */
NP("golfclub",{n:"Golf club",e:"⛳",price:440,buy:0,fl:[16,10],yd:24,lawn:1,rock:1,civ:1,gap:6,drive:1,svc:["lawn","rock","pest","outdoor","wild","bird","tree"],
 sites:[["Clubhouse kitchen",-4,-2,"roach ant rodent fly"],["Pro shop",4,-2,"spider ant silverfish"],["Cart barn",0,-7.5,"rodent spider wasp"],["Patio",0,6.5,"wasp ant fly"],["Course pond",-9,10,"tick ant"]]});
NP("campground",{n:"Campground",e:"🏕️",price:300,buy:0,fl:[9,6],yd:20,lawn:1,civ:1,gap:5,svc:["pest","outdoor","wild","rodent","tree","lawn","bird"],
 sites:[["Bathhouse",-2,0,"roach spider silverfish"],["Camp store",2.5,0,"ant rodent roach"],["Tent sites",0,9,"tick ant wasp"],["Woodpile",-6,-4,"termite spider ant"],["Dumpster pad",5,-5,"rodent fly wasp"]]});
NP("marina",{n:"Marina",e:"⚓",price:330,buy:0,fl:[12,7],yd:14,rock:1,civ:1,gap:5,pave:1,svc:["pest","bird","rodent","outdoor","wild"],
 sites:[["Bait shop",-3,0,"fly roach ant"],["Boat storage",3,0,"spider rodent wasp"],["Fuel dock",0,6,"spider wasp"],["Boathouse",0,-5.5,"spider rodent termite"]]});
NP("fairground",{n:"County fairgrounds",e:"🎡",price:520,buy:0,fl:[20,10],yd:22,lawn:1,rock:1,civ:1,gap:8,svc:["pest","rodent","bird","outdoor","lawn","tree","wild"],
 sites:[["Livestock barn",-6,-2,"fly rodent spider"],["Exhibit hall",6,-2,"roach ant silverfish"],["Grandstand",0,6.5,"wasp spider ant"],["Food stands",-9,5,"roach ant wasp fly"],["Hay storage",9,-6,"rodent termite"]]});
NP("ranch",{n:"Ranch",e:"🐎",price:240,buy:7000,fl:[14,10],yd:16,lawn:1,drive:1,chim:1,svc:["pest","termite","rodent","lawn","outdoor","wild","bird","tree"],
 sites:sites4(14,10,["Kitchen","roach ant rodent"],["Tack room","rodent spider"],["Bunkhouse","bed spider flea"],["Horse barn","fly rodent wasp spider"])});
WALLC.golfclub=[0xf0ece0,0xe0e8d8];WALLC.campground=[0x8a6a4a,0x7a5a3a];WALLC.marina=[0xe0e8f0,0xf0f0f0];WALLC.fairground=[0xd8c8a8,0xc04a3a];WALLC.ranch=[0xb87a4a,0xf0e8d8,0x9a5a3a];
["golfclub","campground","marina","fairground","ranch"].forEach(function(k){ROOFC[k]=[0x5a5a62,0x6a3a2a,0x2a4a3a]});
NAMES.golfclub=["Pine Valley Golf Club","Eagle Creek Golf Course","Lakeside Country Club","Rolling Hills Golf"];NAMES.campground=["Bear Creek Campground","Lazy Pines Camp","Lakeview RV Park","Timber Trails"];
NAMES.marina=["Harbor Point Marina","Bluegill Marina","Cove Boat Club"];NAMES.fairground=["County Fairgrounds"];NAMES.ranch=["Double R Ranch","Silver Spur Ranch","Lone Oak Ranch","Hart Ranch"];
