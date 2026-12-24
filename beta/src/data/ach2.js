/* 100+ more achievements that run deep into the end game. Built from tiers so each line is one goal. */
(function(){var A=[];function tier(id,e,name,desc,vals,rw,get){vals.forEach(function(v,i){A.push({id:id+v,e:e,n:name[i]||name[name.length-1]+" "+(i+1),d:desc.replace("#",v>=1e6?(v/1e6)+" million":v.toLocaleString()),rw:Math.round(rw(v,i)),f:function(){return get()>=v}})})}
 function S(k){return function(){return (CO.stats&&CO.stats[k])||0}}
 tier("jb","🧰",["Busy season","Hard worker","Pest pro","Route master","Five thousand stops","Unstoppable","Ten thousand club"],"Finish # jobs",[500,1000,2000,3500,5000,7500,10000],function(v){return v*4},S("jobs"));
 tier("er","💰",["Real money","Fifty grand","Six figures","Quarter million","Half a million","Millionaire","Multi-millionaire","Five million","Eight figures","Tycoon"],"Earn $# in total",[25000,50000,100000,250000,500000,1e6,2.5e6,5e6,1e7,2.5e7],function(v){return Math.min(250000,v*.02)},S("earned"));
 tier("pf","✨",["Clean sweep","Perfectionist","Spotless","Flawless","Master tech","Legendary service"],"Finish # perfect jobs",[25,100,250,500,1000,2500],function(v){return v*8},S("perfect"));
 tier("sp","🎯",["Hotspot hunter","Spot killer","Thousand spots","Sharpshooter","Bug blaster","Exterminator","Total control"],"Clear # hotspots",[100,500,1000,2500,5000,10000,25000],function(v){return v*1.2},S("spots"));
 tier("pe","🛡️",["Prevention","Barrier builder","Weed blocker","Pre-em pro","Weed-free town"],"Apply # pre-emergents",[25,100,250,500,1000],function(v){return v*6},S("pre"));
 tier("em","🚨",["First responder","On call","Emergency crew","Rapid response","Disaster pro"],"Handle # emergencies",[5,25,50,100,250],function(v){return v*40},S("emg"));
 tier("nt","🌙",["Night owl","After hours","Graveyard shift"],"Finish # jobs at night",[10,50,100],function(v){return v*30},S("night"));
 tier("dy","📅",["One month in","Two months","One full year","Two years","Three years","Five years","Ten years"],"Stay in business for # days",[30,60,100,200,300,500,1000],function(v){return v*25},function(){return CO.day});
 tier("lv","⭐",["Level 10","Level 12","Level 15","Level 20","Level 25","Level 30","Level 40","Level 50","Level 60"],"Reach level #",[10,12,15,20,25,30,40,50,60],function(v){return v*300},function(){return CO.lvl});
 tier("mn","🏦",["Savings","Rainy day fund","Bank vault","Half a million on hand","Cash millionaire","Money bin"],"Have $# at once",[10000,50000,100000,500000,1e6,5e6],function(){return 0/* savings earn monthly interest instead: src/game/savings.js */},function(){return CO.money});
 tier("rp","🌟",["Trusted","Top rated","Five-star town"],"Reach # reputation",[75,90,100],function(v){return v*40},function(){return CO.rep});
 tier("fl","🚚",["Small fleet","Growing fleet","Fleet manager","Big fleet","Fleet boss","Convoy"],"Own # trucks",[3,5,8,12,16,20],function(v){return v*500},function(){return CO.fleet.length});
 tier("st","👷",["Crew of three","Team of five","Full shift","Big crew","Company of sixteen","Army of twenty"],"Have # techs",[3,5,8,12,16,20],function(v){return v*400},function(){return CO.staff.length});
 tier("re","🏘️",["Landlord","Small portfolio","Property manager","Real estate mogul","Town owner"],"Own # rental properties",[1,3,5,10,20],function(v){return v*1500},function(){return Object.keys(CO.owned||{}).length});
 tier("cu","📋",["Ten clients","Steady book","Fifty accounts","Hundred accounts","Two hundred accounts"],"Have # contract customers at once",[10,25,50,100,200],function(v){return v*60},function(){return CO.cust.filter(function(c){return c.plan}).length});
 tier("lb","📖",["Bug spotter","Field guide","Know them all"],"Unlock # pests in your Labels book",[10,25,50],function(v){return v*50},function(){return typeof dexOf==="function"?Object.keys(dexOf().p).length:0});
 tier("so","🗓️",["Longer days","Packed routes","Route optimizer","Maxed out"],"Get a tech to # stops a day",[8,12,16,20],function(v){return v*200},function(){return typeof stopsNow==="function"?stopsNow():5});
 tier("ts","🌠",["Star tech","Star crew"],"Have # techs with a 5★ skill",[1,5],function(v){return v*600},function(){return CO.staff.filter(function(s){return s.st&&Object.keys(s.st).some(function(k){return s.st[k]>=5})}).length});
 A.push({id:"tsall",e:"🏆",n:"All-star",d:"Train a tech to 5★ in every service",rw:15000,f:function(){return CO.staff.some(function(s){return s.st&&Object.keys(SVC).every(function(k){return (s.st[k]||0)>=5})})}});
 A.push({id:"bs3",e:"🏭",n:"Three locations",d:"Own all three company properties",rw:8000,f:function(){return (CO.bases||[]).filter(Boolean).length>=3}});
 A.push({id:"br3",e:"🏁",n:"Brand collector",d:"Own a truck from every dealer",rw:5000,f:function(){var b={};CO.fleet.forEach(function(f){b[TRUCKS[f.t].br||"halstead"]=1});return Object.keys(b).length>=3}});
 A.push({id:"tin",e:"🛢️",n:"Tin-can tanker",d:"Own the Kato tin-can tanker",rw:6000,f:function(){return CO.fleet.some(function(f){return f.t==="tincan"})}});
 A.push({id:"jep",e:"🚙",n:"Trail rated",d:"Own a Jepson 4×4",rw:1000,f:function(){return CO.fleet.some(function(f){return f.t==="wrangle"||f.t==="gladius"})}});
 function brandTools(){var o={};allToolSpots().forEach(function(k){if(TOOLS[k]&&TOOLS[k].brand)o[k]=1});return Object.keys(o).length}
 tier("bt","🔧",["Name brand","Gear head","Tool collector"],"Own # different brand-name tools",[5,15,30],function(v){return v*200},function(){return typeof allToolSpots==="function"?brandTools():0});
 tier("ac","🎖️",["Achiever","Overachiever","Completionist","Hall of fame"],"Earn # achievements",[25,50,75,100],function(v){return v*150},function(){return Object.keys(CO.ach||{}).length});
 A.forEach(function(a){ACH.push(a)})})();
