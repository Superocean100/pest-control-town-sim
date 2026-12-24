/* Diesel rigs, tow trucks and car haulers.
   Rigs (rig:1) only pull trailers: no tanks, skids, jobs or tech work. Wreckers (wreck = the heaviest truck in lb they can tow)
   tow your other trucks. Loaded right after the brands, before levels.js. */
(function(){
function semi(k,br,n,e,price,lvl,spd,kg,L,sl,g,rel,d){TRUCKS[k]={n:n,e:e,br:br,price:price,lvl:lvl,xl:lvl,spd:spd,kg:kg,d:d,rig:1,comps:sl?[{n:"Cab",s:4},{n:"Sleeper",s:6}]:[{n:"Cab",s:4}],tanks:[],hose:0,m:{b:"semi",L:L,W:2.5,H:3,dual:1,hood:1.9,cab:1.7,slp:sl?1.5:0,gr:g},rel:rel}}
semi("rig_h","halstead","Hauler 9000 day cab","🚛",78000,48,20,9000,7.2,0,"bar",1,"Diesel day cab for pulling. Handles every trailer, up to the 8-car carrier.");
semi("rig_h2","halstead","Hauler 9000 sleeper","🚛",96000,54,20.4,9500,8.7,1,"bar",1,"Diesel sleeper with a big bunk and room for your things. Pulls every trailer.");
semi("rig_c","chevrel","Brigadeer 90 day cab","🚛",76000,49,20.8,8600,7.2,0,"crate",1.05,"The quickest day cab. Pulls every trailer.");
semi("rig_c2","chevrel","Brigadeer 90 sleeper","🚛",94000,56,21.2,9000,8.7,1,"crate",1.05,"Fast long-nose sleeper. Pulls every trailer.");
semi("rig_r","ramsey","Bighorn D-700 day cab","🚛",82000,50,19.6,10500,7.4,0,"cross",1,"The strongest day cab: a full load slows it least. Pulls every trailer.");
semi("rig_r2","ramsey","Bighorn D-700 sleeper","🚛",99000,57,20,11000,8.9,1,"cross",1,"Heavy-frame sleeper. A full load slows it least.");
semi("rig_t","tokara","Dainami 26 day cab","🚛",80000,51,20,8800,7,0,"tok",.7,"A diesel that rarely sees the mechanic. Pulls every trailer.");
semi("rig_t2","tokara","Dainami 26 sleeper","🚛",98000,58,20.4,9300,8.5,1,"tok",.7,"Reliable long-haul sleeper. Pulls every trailer.");
function wreck(k,br,n,price,lvl,spd,kg,L,heavy,g,rel){TRUCKS[k]={n:n,e:"🪝",br:br,price:price,lvl:lvl,xl:lvl,spd:spd,kg:kg,wreck:heavy?60000:13000,d:heavy?"Heavy wrecker on a diesel rig chassis. Tows anything you own, rigs included.":"Light wrecker. Tows trucks up to 13,000 lb: everything up to a 5500.",
 comps:[{n:"Cab",s:2},{n:"Tool lockers",s:4}],tanks:[],hose:0,m:{b:"wreck",L:L,W:heavy?2.5:2.2,H:heavy?3:2.3,dual:1,hood:heavy?1.9:1.6,cab:heavy?1.7:2.1,crew:heavy?0:1,hv:heavy?1:0,gr:g},rel:rel}}
wreck("wrk_h","halstead","Hauler 450 wrecker",27000,33,17.5,2700,7.4,0,"",1);wreck("wrk_h2","halstead","Hauler 9000 heavy wrecker",110000,59,19.6,9500,8.8,1,"bar",1);
wreck("wrk_c","chevrel","Chevrel 4500 wrecker",28500,34,18.1,2700,7.5,0,"crate",1.05);wreck("wrk_c2","chevrel","Brigadeer 90 heavy wrecker",108000,58,20.2,9000,8.8,1,"crate",1.05);
wreck("wrk_r","ramsey","Ramsey 5500 wrecker",31000,37,17.6,3900,7.6,0,"cross",1);wreck("wrk_r2","ramsey","Bighorn D-700 heavy wrecker",114000,60,19.4,11000,9,1,"cross",1);
wreck("wrk_t","tokara","Tokara D4500 wrecker",29500,35,17.7,2600,7.3,0,"tok",.7);wreck("wrk_t2","tokara","Dainami 26 heavy wrecker",112000,60,19.8,9200,8.7,1,"tok",.7);
})();
/* tow class: 0 compact, 1 = 1500, 2 = 2500, 3 = 3500 dually, 4 = 4500, 5 = 5500, 6 = 6500, 7 = diesel rig */
var TOWC={rancher:0,t_hilo:0,c10:0,dakar:0,wrangle:0,gladius:0,van:0,h150:1,c1500:1,t_t100:1,r1500:1,h250:2,c2500:2,t_s2500:2,r2500:2,h350:3,c3500:3,t_s3500:3,r3500:3,h450:4,c4500:4,t_d4500:4,r4500:4,h550:5,c5500:5,t_d5500:5,r5500:5,cabover:5,h650:6,c6500:6,t_d6500:6,r6500:6,tincan:6},
 TOWN_N=["compact pickup","1500","2500","3500 dually","4500","5500","6500","diesel rig"],TOWN_W=[3900,5300,6600,8600,10800,12800,16000,19000];
function towClass(k){var t=TRUCKS[k];if(t.rig||t.wreck>20000)return 7;if(t.wreck)return TOWC[k]!=null?TOWC[k]:t.kg>3500?5:4;return TOWC[k]||0}
function truckLb(k){var t=TRUCKS[k];return t.rig?18500+(t.m.slp?2000:0):t.wreck>20000?30000:t.wreck?14000:k==="van"?4600:TOWN_W[TOWC[k]||0]}
/* car haulers: cars = how many trucks, cap = load limit in lb, minc = smallest tow class, minc2 = needed for anything over 4,500 lb */
TRAILERS.car1={n:"Tiltback 1-car trailer",e:"🛻",price:4800,lvl:18,lbs:0,mow:0,cars:1,cap:9000,minc:1,minc2:3,d:"Tilt-deck trailer for one truck."};
TRAILERS.car2={n:"Twin-Deck 2-car flatbed",e:"🛻",price:11500,lvl:30,lbs:0,mow:0,cars:2,cap:18000,minc:4,d:"Tandem flatbed for two trucks."};
TRAILERS.car3={n:"Longneck 3-car gooseneck",e:"🛻",price:19500,lvl:40,lbs:0,mow:0,cars:3,cap:28000,minc:5,d:"Gooseneck for three trucks."};
TRAILERS.car4={n:"Skyline 4-car carrier",e:"🚚",price:36000,lvl:49,lbs:0,mow:0,cars:4,cap:46000,minc:7,d:"Car carrier for four trucks."};
TRAILERS.car6={n:"Skyline 6-car two-deck carrier",e:"🚚",price:54000,lvl:53,lbs:0,mow:0,cars:6,cap:68000,minc:7,d:"Two decks, six trucks."};
TRAILERS.car8={n:"Skyline 8-car two-deck carrier",e:"🚚",price:74000,lvl:57,lbs:0,mow:0,cars:8,cap:90000,minc:7,d:"Two full decks, eight trucks."};
/* liquid tankers, semi only. Water-based mix weighs about 8.5 lb a gallon, so 5,500 gal is about the most that stays under 80,000 lb on the road.
   gal = capacity, cmp = compartments, len = metres from kingpin to bumper */
[[1500,1,26000,48,7],[2500,2,34000,51,8.4],[3500,2,45000,54,9.8],[4500,3,59000,56,11.1],[5500,4,78000,59,12.6]].forEach(function(a,i){TRAILERS["tnk"+(i+1)]={n:"Silverline "+a[0].toLocaleString("en-US")+"-gal tanker",e:"🛢️",price:a[2],lvl:a[3],lbs:0,mow:0,gal:a[0],cmp:a[1],len:a[4],minc:7,d:"Hauls spray mix or liquid de-icer in "+a[1]+" compartment"+(a[1]>1?"s":"")+", with a pump and 30 m of hose."}});
TRLK=Object.keys(TRAILERS);
function pullsWith(k){var T0=TRAILERS[k];if(!T0.minc)return "";return T0.minc>=7?"Pulls with: diesel rigs only":T0.minc2?"Pulls with: a "+TOWN_N[T0.minc]+" or bigger for a compact, a "+TOWN_N[T0.minc2]+" or bigger for a full-size truck":"Pulls with: a "+TOWN_N[T0.minc]+" or bigger"}
