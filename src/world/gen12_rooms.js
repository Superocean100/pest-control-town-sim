/* Airport furniture (split from gen12.js, loads after it) */
/* version 12 copies of the regional terminal and hangar, furnished (older worlds keep theirs exactly as they were) */
["airport","hangar"].forEach(function(k){var Q={};for(var q in PROP[k])Q[q]=PROP[k][q];Q.sites=PROP[k].sites.map(function(x){return x.slice()});if(k==="airport"){Q.lawn=0;Q.svc=["pest","rodent","bird","rock","wild","outdoor","veg","snow"];Q.sites[Q.sites.length-1]=["Taxiway cracks",22,-34,"bedweed bedgrass thistle"]}PROP[k+"11"]=Q;WALLC[k+"11"]=WALLC[k];ROOFC[k+"11"]=ROOFC[k];NAMES[k+"11"]=NAMES[k]||[Q.n]});
/* furniture: [x, z, width, height, depth, colour, height off the floor, 1 = you can walk through it] */
function seats(out,x,z,n,c){for(var i=0;i<n;i++){out.push([x+i*.75-n*.375+.37,z,.65,.45,.65,c,0,1]);out.push([x+i*.75-n*.375+.37,z-.3,.65,.55,.1,c,.45,1])}out.push([x,z,n*.75,.08,.7,0x555555,0,1])}
function tables(out,x,z){out.push([x,z,1,.06,1,0xc8b070,.72,1]);out.push([x,z,.12,.72,.12,0x666666,0,1]);[[-.8,0],[.8,0],[0,-.8],[0,.8]].forEach(function(o){out.push([x+o[0],z+o[1],.45,.45,.45,0xc04040,0,1])})}
function plant(out,x,z){out.push([x,z,.5,.5,.5,0xb06a3a,0,1]);out.push([x,z,.7,.9,.7,0x3a8a3a,.5,1])}
var FT=[];
FT.push(["intlterminal",(function(){var o=[];[-6,-3,0,3].forEach(function(x){o.push([x,6.4,2.4,1.1,.8,0x8a8f99]);o.push([x,7.6,.6,1.3,.2,0x2050a0,0,1])});
 o.push([-5,-1.5,6,.7,2.2,0x555555,0,1]);o.push([-5,-1.5,5,.08,1.4,0x222222,.7,1]);[5.5,7.5].forEach(function(x){o.push([x,1.5,1.2,2.2,2.4,0x9aa0a8,0,1])});
 [16,22,27].forEach(function(x){seats(o,x,-1.5,6,0x2a4a7a);seats(o,x,1.5,6,0x2a4a7a)});[-19,-16.5,-14].forEach(function(x){tables(o,x,0)});tables(o,-18,2.5);
 [-28,-25.5].forEach(function(x){o.push([x,2,2,2.4,1.6,0xd0a040,0,1])});o.push([-10,-8.7,6,1.4,.2,0x111111,2.6,1]);o.push([18,-8.7,6,1.4,.2,0x111111,2.6,1]);
 [-29,29,-8,8].forEach(function(x){plant(o,x,-7.8)});o.push([-27,6.5,3,1,1.2,0xb08050]);return o})()]);
FT.push(["airport11",(function(){var o=[];[-2,1].forEach(function(x){o.push([x,4.6,2.4,1.1,.8,0x8a8f99]);o.push([x,5.6,.6,1.3,.2,0x2050a0,0,1])});o.push([0,-.5,5,.7,2,0x555555,0,1]);
 [10,13].forEach(function(x){seats(o,x,.5,5,0x2a4a7a)});tables(o,-11,0);tables(o,-12,3);o.push([-13.5,-1,1.6,2.2,1.2,0xd0a040,0,1]);o.push([3,-6.7,5,1.2,.2,0x111111,2.5,1]);plant(o,-14,-6);plant(o,14,-6);return o})()]);
FT.push(["hangar11",(function(){var o=[];/* a plane in for service */o.push([0,4,1.3,1.3,7,0x2050a0,.45,1,"plane"]);
 [[-12,3],[-12,6],[12,3],[12,6]].forEach(function(p){o.push([p[0],p[1],1.2,.95,2.4,0x8a3a2a])});o.push([-12,-1,.8,1.2,1.8,0xc03030]);o.push([12,-1,.8,1.2,1.8,0xc03030]);
 [[-11,-8],[-9.5,-8]].forEach(function(p){o.push([p[0],p[1],1.2,2.2,.8,0x8a8f99])});[[11,7.5],[10,7.5],[11,6.5]].forEach(function(p){o.push([p[0],p[1],.7,.95,.7,0x2a5a9a,0,1])});o.push([4,-7.6,2.2,1.8,1,0xb08050]);return o})()]);
FT.push(["airfield",(function(){var o=[];o.push([-4.5,2.5,2.4,.8,.9,0x6a5a8a]);o.push([-4.5,2.1,2.4,.5,.25,0x6a5a8a,.8,1]);o.push([-4.5,1,1.2,.4,.6,0x8a5a3a,0,1]);o.push([4,1.5,1.6,.75,.8,0x8a5a3a]);o.push([4,2.3,.5,.9,.5,0x333333,0,1]);
 o.push([2.5,-3.5,2.5,1,.7,0x8a8f99]);o.push([-6,-3.6,.9,1.8,.4,0x8a5a3a]);o.push([0,-4.3,3,1.2,.08,0xe8e0c0,1.2,1]);o.push([6,3.5,.7,1.7,.7,0xd8dcdf]);return o})()]);
FT.push(["cargo",(function(){var o=[];[-12,0,12].forEach(function(x){o.push([x,-5.6,4,3.2,1.6,0x3a6aa0]);[0,1.1,2.2].forEach(function(y){o.push([x,-5.6,3.6,.8,1.3,0xc8a870,y+.1,1])})});
 [[-3,1],[2,0],[4,2]].forEach(function(p){o.push([p[0],p[1],1.2,.15,1.2,0x8a6a44,0,1]);o.push([p[0],p[1],1.1,1,1.1,0xc8a870,.15,1])});o.push([0,-2,1.2,1.4,2.2,0xe0b030,0,0,"fork"]);
 o.push([12,4,3,1,1.2,0x8a8f99]);plant(o,14,6);return o})()]);
FT.push(["ctower",(function(){var o=[];o.push([0,-3.1,4,1,.8,0x333a44]);o.push([0,-2.7,3.6,.5,.1,0x40e0d0,1,1]);o.push([0,-1.9,.6,.9,.6,0x222222,0,1,1]);o.push([3.3,-1,.6,1.8,.6,0x2a2a2a]);o.push([-3.2,1.5,.5,1.2,1,0x8a8f99]);return o})()]);
FT.forEach(function(e){PROP[e[0]].bx=e[1]});
/* pest names the game doesn't know are dropped from the sites */
