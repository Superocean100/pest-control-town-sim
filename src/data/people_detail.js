/* More shapes for people. Pure data, looks only, boxes only. Meters, y=0 ground, +z = the way they face.
   Row: [w,h,d,color,x,y,z,limb]   x,y,z = centre of the box from the person's feet.   limb: 0 torso+arms, 1 head, 2 legs
   Merge each limb into ONE mesh (vertex colors) and add them in that order, so children[0..2] mean what they do now.
   The legs mesh turns around y=.4, as now: put it at (0,.4,0) and take .4 off y. */
(function(R){'use strict';
var SKIN=[0xe0b090,0xc08a60,0x8a5a3a,0xf0c8a0],HAIR=[0x2a1c14,0x5a3a22,0x8a5a2a,0xc89a4a,0x1a1614,0x9a9a9a,0x8a3a1a],PANT=[0x2a3a5a,0x3a3a40,0x6a5a42,0x4a5a7a,0x2c4438,0x5a5a62],SHOE=[0x3a2a1c,0xe8e8e4,0x222226,0x8a3030];
function sh(c,f){var a=[c>>16&255,c>>8&255,c&255].map(function(v){return Math.max(0,Math.min(255,Math.round(f>0?v+(255-v)*f:v*(1+f))))});return a[0]<<16|a[1]<<8|a[2]}
/* c = shirt color (same as now). n = any whole number: picks skin, hair, clothes. o.skin forces the skin color.
   o.job: "tech" (cap, badge, belt, arms out for the box) or "guard" (belt and radio, right arm forward; the game adds the cap and flashlight) */
function personDetail(c,n,o){o=o||{};n=Math.abs(n|0);var job=o.job,P=[],L=0,sk=o.skin!=null?o.skin:SKIN[n%4],hr=(n%4===1||n%4===2)&&o.skin==null?[0x1a1614,0x2a1c14,0x3a2418,0x8a8a8a][(n>>2)%4]:HAIR[(n*5+(n>>2))%7],pt=job?0x2a3a5a:PANT[(n*7+(n>>3))%6],so=job?0x2a2018:SHOE[(n*3+(n>>1))%4],top=job?"work":["tee","polo","jacket","hoodie","shirt","stripe"][(n+(n>>2))%6],hs=job?0:(n*3+(n>>2))%6,D=sh(c,-.28),S2=sh(sk,-.16),W=0xf4f4f0,K=0x1c1a1c;
 function b(w,h,d,col,x,y,z){P.push([w,h,d,col,x,y,z,L])}
 function two(f){f(-1);f(1)}
 /* torso */
 b(.5,.6,.3,c,0,1.13,0);b(.56,.16,.31,c,0,1.36,0);b(.47,.1,.29,sh(pt,-.12),0,.84,0);b(.5,.05,.31,0x3a2a1c,0,.88,0);b(.07,.06,.02,0xc8b060,0,.88,.16);b(.18,.1,.18,S2,0,1.47,0);
 if(top==="tee"){b(.24,.03,.25,D,0,1.445,.02);b(.2,.16,.012,sh(c,.45),0,1.2,.153);b(.51,.03,.31,D,0,.93,0)}
 if(top==="polo"||top==="work"){two(function(s){b(.1,.05,.06,job?D:W,s*.07,1.45,.13)});b(.05,.18,.012,sh(c,.25),0,1.33,.155);b(.02,.02,.02,K,0,1.36,.16);b(.02,.02,.02,K,0,1.29,.16);b(.12,.12,.012,D,.14,1.25,.154);b(.13,.03,.02,sh(c,.2),.14,1.31,.156)}
 if(top==="jacket"){b(.12,.56,.012,W,0,1.13,.153);two(function(s){b(.07,.2,.02,D,s*.095,1.32,.156);b(.13,.1,.014,D,s*.16,.98,.154)});b(.53,.07,.33,D,0,.92,0);b(.3,.05,.3,D,0,1.45,0)}
 if(top==="hoodie"){b(.34,.13,.14,D,0,1.44,-.13);b(.3,.15,.02,D,0,1,.156);two(function(s){b(.018,.15,.014,W,s*.05,1.34,.157)});b(.52,.05,.32,D,0,.92,0)}
 if(top==="shirt"){two(function(s){b(.09,.05,.05,sh(c,.3),s*.06,1.45,.13)});b(.03,.5,.012,sh(c,.3),0,1.15,.153);[1.32,1.2,1.08,.96].forEach(function(y){b(.018,.018,.02,W,0,y,.156)});b(.11,.11,.012,D,-.14,1.25,.154)}
 if(top==="stripe")[1.36,1.24,1.12,1].forEach(function(y,i){b(i?.512:.572,.05,i?.312:.322,i%2?D:W,0,y,0)});
 /* arms */
 var lg=top==="jacket"||top==="hoodie"||top==="shirt";
 two(function(s){var fwd=job==="tech"||(job==="guard"&&s>0),x=s*.325;b(.15,.3,.19,c,x,1.27,0);
  if(fwd){b(.12,.13,.3,sk,x,1.12,.14);b(.13,.03,.08,D,x,1.12,.03);b(job==="tech"?.13:.12,.12,.1,S2,job==="tech"?s*.29:x+.01,1.12,.33)}
  else{b(.155,.035,.195,D,x,lg?.86:1.13,.01);b(lg?.14:.12,.27,lg?.17:.15,lg?c:sk,x,.985,.015);b(.12,.11,.14,sk,x,.8,.025);b(.04,.07,.05,S2,x-s*.06,.82,.08)}});
 if(!job&&n%5===1){b(.125,.03,.155,K,-.325,.89,.015);b(.05,.05,.02,0xd8d8d8,-.325,.89,.095)}
 if(!job&&n%7===3){b(.36,.42,.15,sh(c,-.5),0,1.18,-.225);b(.26,.18,.05,sh(c,-.4),0,1.08,-.32);two(function(s){b(.05,.42,.015,sh(c,-.5),s*.15,1.2,.16)})}
 if(!job&&n%7===5){b(.12,.22,.26,0x7a3a2a,.42,.72,.02);b(.02,.18,.02,0x5a2a1c,.42,.9,.1);b(.02,.18,.02,0x5a2a1c,.42,.9,-.06)}
 if(job){b(.09,.09,.02,0xe8c040,-.14,1.27,.16);b(.52,.07,.33,0x2a2018,0,.88,0);b(.1,.14,.07,K,.24,.82,.1);b(.1,.12,.07,0x5a4028,-.24,.82,.1);b(.24,.12,.012,W,0,1.25,-.156)}
 /* head */
 L=1;b(.38,.4,.38,sk,0,1.72,0);b(.3,.06,.3,S2,0,1.51,.01);two(function(s){b(.04,.1,.09,S2,s*.205,1.71,-.01);b(.08,.06,.012,W,s*.09,1.75,.192);b(.04,.05,.016,K,s*.085,1.747,.196);b(.1,.022,.02,sh(hr,-.1),s*.09,1.81,.194)});b(.06,.09,.05,S2,0,1.69,.205);b(.14,.025,.012,0x9a5040,0,1.6,.192);
 var by=job==="guard"?1.9:1.925;b(.41,job==="guard"?.06:.09,.41,hr,0,by,-.01);b(.41,.26,.08,hr,0,1.8,-.17);
 if(hs===0)two(function(s){b(.03,.12,.12,hr,s*.198,1.82,-.08)});
 if(hs===1){b(.42,.36,.1,hr,0,1.68,-.18);two(function(s){b(.05,.36,.2,hr,s*.205,1.7,-.09)});b(.34,.05,.03,hr,.02,1.87,.195)}
 if(hs===2){b(.14,.14,.12,hr,0,1.86,-.26);b(.07,.05,.05,c,0,1.84,-.21);b(.1,.22,.09,hr,0,1.7,-.28);two(function(s){b(.03,.14,.16,hr,s*.198,1.82,-.06)})}
 if(hs===3){b(.42,.06,.42,sh(c,-.35),0,1.9,0);b(.4,.09,.4,sh(c,-.25),0,1.96,0);b(.3,.03,.2,sh(c,-.35),0,1.885,.28);b(.08,.07,.012,W,0,1.95,.204)}
 if(hs===4){[-.13,0,.13].forEach(function(x){[-.12,.04].forEach(function(z){b(.13,.09,.14,sh(hr,.08),x,1.965,z)})});two(function(s){b(.05,.16,.2,hr,s*.2,1.83,-.05)})}
 if(hs===5){b(.4,.05,.06,hr,.03,1.89,.19);b(.16,.07,.2,sh(hr,.12),-.08,1.97,.05);two(function(s){b(.03,.1,.1,hr,s*.198,1.84,-.06)})}
 if(!job&&n%4===2){two(function(s){b(.11,.022,.016,K,s*.09,1.785,.21);b(.11,.022,.016,K,s*.09,1.715,.21);b(.018,.06,.016,K,s*.14,1.75,.21);b(.015,.02,.22,K,s*.196,1.77,.1)});b(.05,.018,.016,K,0,1.76,.225)}
 if(!job&&n%6===4){b(.32,.07,.03,hr,0,1.545,.19);b(.2,.03,.03,hr,0,1.635,.205);two(function(s){b(.03,.14,.14,hr,s*.196,1.6,.09)})}
 if(job==="tech"){b(.43,.1,.43,0xf2a900,0,1.965,0);b(.32,.03,.2,sh(0xf2a900,-.2),0,1.915,.29);b(.12,.07,.012,W,0,1.965,.22);b(.05,.02,.05,sh(0xf2a900,-.2),0,2.025,0)}
 /* legs */
 L=2;two(function(s){var x=s*.125;b(.215,.4,.25,pt,x,.62,0);b(.195,.32,.225,sh(pt,-.08),x,.27,0);b(.205,.03,.235,sh(pt,-.25),x,.12,0);b(.21,.09,.33,so,x,.065,.035);b(.225,.035,.35,sh(so,so===0xe8e8e4?-.25:-.45),x,.018,.035);b(.1,.02,.08,so===0xe8e8e4?0x8a8a8a:W,x,.115,.1);b(.012,.13,.1,sh(pt,-.28),x+s*.106,.7,.02)});
 return P}
/* the player (and other players): added on top of the parts the game has. The ball head is hidden: this has its own. Same row, but limb is "body", "legL" or "legR",
   and color may be "skin", "top", "topDark", "legs", "legsDark" (follow the clothes), or "sleeve": the "top" color for the shirts in LONG and for jumpsuits, else "skin". show: "sneak" = only when wearing plain sneakers. */
var LONG=["work","flannel","hoodie","denimj","leather","xmas","varsity","puffer","labcoat","suit","tux"];
function playerDetail(){var P=[],K=0x1c1a1c;function b(w,h,d,c,x,y,z,l,s){P.push([w,h,d,c,x,y,z,l||"body",s||""])}
 b(.42,.42,.4,"skin",0,1.865,0);b(.32,.05,.32,"skin",0,1.64,0);b(.2,.14,.2,"skin",0,1.65,0);[-1,1].forEach(function(s){b(.17,.36,.22,"top",s*.435,1.42,0);b(.175,.04,.225,"topDark",s*.435,1.24,0);b(.15,.14,.19,"sleeve",s*.435,1.16,.02);b(.145,.14,.2,"sleeve",s*.44,1.1,.12);b(.14,.13,.1,"skin",s*.45,1.06,.26);b(.05,.05,.08,"skin",s*.375,1.1,.27);
  b(.075,.06,.03,0xf4f4f0,s*.095,1.93,.195);b(.04,.05,.04,K,s*.09,1.927,.198);b(.1,.025,.04,0x4a2e1c,s*.095,1.995,.195);b(.05,.1,.09,"skin",s*.23,1.87,0);
  var l=s<0?"legL":"legR",x=s*.2;b(.02,.72,.31,"legsDark",x+s*.142,.42,0,l);b(.16,.14,.02,"legsDark",x,.62,-.15,l);b(.31,.04,.31,"legsDark",x,.14,0,l);b(.22,.13,.02,"legsDark",x,.42,.15,l);
  b(.32,.1,.42,0xf0f0ec,x,.07,.05,l,"sneak");b(.33,.04,.44,0x8a8f96,x,.02,.05,l,"sneak");b(.325,.04,.12,0x3b6ea5,x,.08,.05,l,"sneak");b(.14,.02,.12,0x8a8f96,x,.125,.12,l,"sneak")});
 b(.07,.09,.09,"skin",0,1.87,.22);b(.15,.03,.02,0x9a5040,0,1.765,.2);b(.3,.05,.42,"topDark",0,1.63,0);b(.705,.04,.405,"topDark",0,.78,0);return P}
/* the hired shopkeeper (hndMan): added on top. limb "body", "legL", "legR" (from the feet; the leg groups sit at y .86) */
function handDetail(hair,skin){var P=[],NV=0x2f4a6b,K=0x1a1a1a;function b(w,h,d,c,x,y,z,l){P.push([w,h,d,c,x,y,z,l||"body"])}
 [-1,1].forEach(function(s){var l=s<0?"legL":"legR",x=s*.15;b(.25,.04,.29,sh(NV,-.25),x,.19,0,l);b(.18,.12,.012,sh(NV,-.18),x,.46,.146,l);b(.16,.14,.012,sh(NV,-.25),x,.7,-.146,l);b(.28,.04,.42,0x1a120c,x,.02,.05,l);b(.12,.02,.1,0xc8b890,x,.165,.14,l);
  b(.175,.04,.225,0xc8c2b0,s*.4,.955,0);b(.06,.06,.02,0xd8c060,s*.18,1.27,.215);b(.09,.05,.06,0xffffff,s*.07,1.55,.17);b(.05,.1,.09,sh(skin,-.16),s*.225,1.77,0);b(.09,.022,.02,hair,s*.1,1.88,.216);b(.03,.14,.14,hair,s*.216,1.84,-.08);b(.04,.08,.05,sh(skin,-.16),s*.34,.9,.08)});
 b(.2,.1,.2,sh(skin,-.16),0,1.56,0);b(.06,.09,.05,sh(skin,-.16),0,1.75,.225);b(.12,.02,.03,0x6a4a20,.1,1.16,.21);b(.02,.12,.02,0xf4f4f0,.14,1.24,.216);b(.1,.08,.02,0xc8ccd2,0,.84,.21);b(.48,.03,.48,0xc88a00,0,1.95,0);b(.06,.02,.06,0xc88a00,0,2.11,0);b(.14,.07,.012,0xf4f4f0,0,2.03,.236);b(.1,.12,.08,0x5a4028,-.3,.8,.12);return P}
var M={LONG_SLEEVES:LONG,personDetail:personDetail,playerDetail:playerDetail,handDetail:handDetail,psShade:sh};if(typeof module!=="undefined"&&module.exports)module.exports=M;else for(var k in M)R[k]=M[k]})(typeof window!=="undefined"?window:this);
