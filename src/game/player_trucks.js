/* Trucks near you (split from player.js, loads after it) */
function mkFleet(i){var f=CO.fleet[i],g=truckModel(f.t,PAINT[f.paint],isCar(f.t)?carLook(f):skidOK(f.t)?(skidOf(f)||"none"):undefined);sc.add(g);g.position.set(f.x,0,f.z);g.rotation.y=f.h;setTimeout(function(){trailerLook(i)},0);
 g.mk=box(.6,.6,.6,0xff3030,0,3.6,0,g);g.mk.material=new T.MeshBasicMaterial({color:0xff3030});g.mk.position.y=TRUCKS[f.t].m.H+1.6;g.mk.visible=!!f.prob;FL[i]=g;bedLoad(i)}
function clearFleet(){FL.forEach(function(g){sc.remove(g)});FL=[]}
function applyPaint(i){var c=PAINT[CO.fleet[i].paint];FL[i].pm.forEach(function(m){m.material=mat(c)});(FL[i].pm2||[]).forEach(function(m){m.material=mat(darker(c))})}
function nearestTruck(r){var bi=-1,bd=99;CO.fleet.forEach(function(f,i){var d=Math.hypot(pl.position.x-f.x,pl.position.z-f.z)-Math.max(0,TRUCKS[f.t].m.L/2-2.3);if(d<r&&d<bd){bd=d;bi=i}});return bi}
function gearTruck(){return drv>=0?drv:nearestTruck(8)}
function nearM(m,r){return !!m&&Math.hypot(pl.position.x-m[0],pl.position.z-m[1])<(r||7)}
function inspR(){var o=offTool();return Math.max(3.4,o&&TOOLS[o].look||0,CLOTH[CO.wear.head].look||0)}
