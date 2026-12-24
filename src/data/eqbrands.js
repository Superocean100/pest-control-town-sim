/* Equipment brands (parody names). Every powered tool comes in several brands: same job, different
   colour, price and speed. Plus spray gear: backpack sprayers and dusters that speed up liquid and dust work
   while they ride on your hotbar. Brands and spray rigs are inspired by the real pro lineup sold to pest and
   lawn pros (B&G, FlowZone, Chapin, Birchmeier, Solo backpack sprayers and dusters). */
var EQB={
 draft:{n:"Draftsman",c:0xc0262a,p:.8,r:.9,g:"budget",d:"Budget pick, a bit slower."},
 ryobee:{n:"Ryobee",c:0x9cc93a,p:.85,r:.95,g:"budget",bat:1,d:"Cheap battery tools. No gas."},
 eggo:{n:"Eggo",c:0x2a9a9a,p:1.15,r:1.05,bat:1,d:"Quiet battery power. No gas."},
 miss:{n:"Mississippi",c:0xb01e24,p:1.3,r:1.12,bat:1,d:"Pro battery tools. Fast, no gas."},
 dewaltz:{n:"DeWaltz",c:0xf2c200,p:1.25,r:1.1,bat:1,d:"Tough yellow battery tools."},
 stile:{n:"Stile",c:0xf26a1b,p:1.35,r:1.18,d:"Top pro gas power."},
 husk:{n:"Huskwarden",c:0xe8621a,p:1.25,r:1.14,d:"Pro gas power, built for crews."},
 ekko:{n:"Ekko",c:0xff7a00,p:1.1,r:1.06,d:"Reliable commercial gas tools."},
 taro:{n:"Taro",c:0xd0202a,p:1.1,r:1.06,m:1,d:"Lawn pro favourite."},
 steer:{n:"John Steer",c:0x367c2b,p:1.3,r:1.1,m:1,d:"Green and yellow, holds its value."},
 swag:{n:"Swag",c:0xf28a1b,p:1.45,r:1.2,m:1,d:"Commercial zero-turn king."},
 exmarsh:{n:"Exmarsh",c:0xc8202a,p:1.4,r:1.18,m:1,d:"Clean cut, pro build."},
 hondo:{n:"Hondo",c:0xcc1f2a,p:1.15,r:1.05,m:1,d:"Smooth engines that always start."},
 cubby:{n:"Cub Cadette",c:0xf2c400,p:.95,r:1,m:1,d:"Homeowner favourite."},
 kubono:{n:"Kubono",c:0xf26a1b,p:1.5,r:1.22,m:1,big:1,d:"Diesel muscle."}};
var EQBK=Object.keys(EQB);
/* which brands make which tools */
var EQFIT={mow:["draft","cubby","taro","hondo","steer","exmarsh","swag","kubono","eggo","ryobee"],trim:["draft","ryobee","eggo","miss","dewaltz","ekko","husk","stile"],edge:["draft","ryobee","eggo","ekko","husk","stile"],
 blow:["draft","ryobee","eggo","miss","dewaltz","ekko","husk","stile"],hedge:["ryobee","eggo","miss","dewaltz","ekko","husk","stile"],prune:["ryobee","eggo","miss","dewaltz","ekko","husk","stile"],
 aerate:["draft","taro","steer","exmarsh","husk"],seed:["draft","taro","steer","exmarsh"],plow:["draft","cubby","taro","hondo","ekko","husk","ryobee","eggo"]};
/* spray gear: backpack sprayers and dusters (sold at Equipment). sp = faster liquid (or dust) treating while on your hotbar */
var SPRAYB={bz:{n:"B&Z",c:0x2a5a9a},flozen:{n:"FloZen",c:0x1e7ac8},chapman:{n:"Chapman",c:0xe8e0d0},birch:{n:"Birchmeyer",c:0xd02a2a},polo:{n:"Polo",c:0x2a8a3a},jacko:{n:"Jacko",c:0xe0a020}};
var SPRAYT=[
 {k:"bp1",n:"4-gal pump backpack sprayer",e:"🎒",w:"bpk",f:"liquid",sp:.12,price:110,lvl:1,kg:3,d:"Pump it by hand. A little faster than a hand can."},
 {k:"bp2",n:"Piston pro backpack sprayer",e:"🎒",w:"bpk",f:"liquid",sp:.2,price:190,lvl:2,kg:4,d:"Steady pressure with every pump."},
 {k:"bp3",n:"Battery backpack sprayer",e:"🔋",w:"bpk",f:"liquid",sp:.3,price:330,lvl:2,kg:5,d:"Constant pressure all day, no pumping."},
 {k:"bp4",n:"Variable-pressure battery sprayer",e:"🔋",w:"bpk",f:"liquid",sp:.38,price:420,lvl:3,kg:5,d:"Dial the pressure: crack-and-crevice or a fan."},
 {k:"bp5",n:"Backpack mist blower",e:"🌫️",w:"bpk",f:"liquid",sp:.45,mos:1,price:640,lvl:4,kg:11,gas:1,d:"Mosquito and big-yard work. Fastest liquid gear."},
 {k:"du1",n:"Bulb hand duster",e:"🧂",w:"dst",f:"dust",sp:.15,price:25,lvl:1,kg:.5,d:"Puff dust into cracks and voids."},
 {k:"du2",n:"2-quart crank duster",e:"🧂",w:"dst",f:"dust",sp:.3,price:170,lvl:2,kg:2,d:"Even, steady dusting in attics and voids."},
 {k:"du3",n:"Electric duster",e:"⚡",w:"dst",f:"dust",sp:.45,price:480,lvl:3,kg:3,d:"Fills wall voids fast."},
 {k:"gs1",n:"Hand granule spreader",e:"🫙",w:"gsp",f:"gran",sp:.15,price:40,lvl:1,kg:1,d:"Shake out bait granules and spot treatments."},
 {k:"gs2",n:"Chest-mount spreader",e:"🫙",w:"gsp",f:"gran",sp:.3,price:120,lvl:2,kg:3,d:"Spread granules over beds and lawns faster."}];
(function(){var n=0;
 /* branded versions of every powered tool */
 Object.keys(TOOLS).slice().forEach(function(k){var t=TOOLS[k],fit=EQFIT[t.w];if(!fit||t.brand||t.nob)return;if(t.w==="prune"&&!t.gas)return;
  fit.forEach(function(bk){var B=EQB[bk];if(t.ride&&B.g==="budget"&&bk!=="draft")return;if(B.bat&&t.ride&&bk!=="eggo")return;if(B.big&&!t.big&&!t.ride)return;
   var v={};for(var x in t)v[x]=t[x];v.brand=bk;v.base=k;v.n=B.n+" "+t.n;v.c=B.c;v.price=Math.round(t.price*B.p/5)*5;v.rate=+(t.rate*B.r).toFixed(2);if(t.spd)v.spd=+(t.spd*(1+(B.r-1)*.5)).toFixed(2);
   if(B.bat){delete v.gas;v.bat=1}v.d=t.d+" "+B.d;var key=k+"_"+bk;TOOLS[key]=v;TK.push(key);n++})});
 /* spray gear in every spray brand */
 SPRAYT.forEach(function(s){Object.keys(SPRAYB).forEach(function(bk,i){var B=SPRAYB[bk],v={};for(var x in s)v[x]=s[x];var q=[1,1.2,1.1,1.25,.95,.9][i],key=s.k+"_"+bk;
  v.brand=bk;v.base=s.k;v.n=B.n+" "+s.n;v.c=B.c;v.price=Math.round(s.price*q/5)*5;v.sp=+(s.sp*(1+(q-1)*.6)).toFixed(3);delete v.k;TOOLS[key]=v;TK.push(key);n++})});
 window.EQN=n})();
