/* Custom sports cars: end-game goals, designed in the owner's car chat. One file per car (car_<id>.js), checked and written by tools/add_car.js.
   Each car is also a TRUCKS entry (car:1), so parking, hauling, towing, storage, selling and saving work the same as for a truck.
   Loaded after rigs.js and before levels.js. */
var CARS={},CARK=[];
function addCar(j){var un=function(a){var y=a[2]==="cyl";return y?{tag:a[0],c:a[1],cyl:1,r:a[3],len:a[4],ax:a[5],x:a[6],y:a[7],z:a[8],rx:a[9],ry:a[10],rz:a[11]}:{tag:a[0],c:a[1],w:a[2],h:a[3],d:a[4],x:a[5],y:a[6],z:a[7],rx:a[8],ry:a[9],rz:a[10]}};
 j.parts=j.parts.map(un);j.kits.forEach(function(k){k.parts=k.parts.map(un)});j.fixed=!j.parts.some(function(p){return p.c==="paint"});CARS[j.id]=j;CARK.push(j.id);
 TRUCKS[j.id]={n:j.name,e:j.emoji,br:"car",car:1,price:j.price,lvl:j.level,xl:j.level,spd:j.topSpeed,kg:j.payloadKg,d:j.desc,rel:j.reliability,comps:j.storage.map(function(s){return{n:s.name,s:s.slots}}),tanks:[],hose:0,m:{b:"car",L:j.size.L,W:j.size.W,H:j.size.H,hood:1.2,cab:1.6}}}
