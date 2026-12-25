/* Custom sports cars: how they look, drive and sound. The cars themselves are in src/data/car_*.js.
   Each car on the fleet has f.cx = {own:{kitId:1}, kit:"" or kit id, up:{eng,tire,susp,brk,wt,dif}, tn:{...tune}, dy:{...last dyno run}}.
   The engine is worked out from its torque curve, gears, weight and drag; carSpec(f) puts stock numbers, kit, upgrades and tune together. */
function isCar(k){return !!CARS[k]}
function carKit(c,id){return id?c.kits.filter(function(q){return q.id===id})[0]||null:null}
function carX(f){if(!f.cx||typeof f.cx!=="object")f.cx={};var x=f.cx,c=CARS[f.t];x.own=x.own||{};x.up=x.up||{};x.tn=x.tn||{};if(x.kit&&(!x.own[x.kit]||!carKit(c,x.kit)))x.kit="";return x}
/* what a friend's phone needs to draw it: kit and ride height */
function carLook(f){var x=carX(f);return (x.kit||"-")+"|"+(x.up.susp?x.tn.ride||0:0)}

