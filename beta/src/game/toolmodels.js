/* A real model for every tool: what you hold, push or wear is what the picture in your bag and the store shows (toolpics.js).
   Hand tools: the grip is at 0,0,0 and +z points away from you. Machines (root): y 0 is the ground, +z is forward, handles near z .38. */
var TMK={};/* key -> [kind, builder(b, c, t)] ; kind h = in the hand, r = pushed, worn or ridden */
(function(){
 var BK=0x26282a,GY=0x8d9296,LG=0xc8ccd0,WD=0xa8783c,YL=0xf2b705,WH=0xf0f0ea;
 /* builder: b(w,h,d,color,x,y,z), b.c = cylinder (r,length,color,x,y,z,axis), b.bar = from point to point, b.w = wheel */
 function mk(g){function b(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)}b.c=function(r,l,c,x,y,z,ax){return cyl(r,l,c,x,y,z,g,ax)};
  b.bar=function(a,e,w,c){var dx=e[0]-a[0],dy=e[1]-a[1],dz=e[2]-a[2],m=box(w,w,Math.hypot(dx,dy,dz),c,(a[0]+e[0])/2,(a[1]+e[1])/2,(a[2]+e[2])/2,g);m.rotation.order="YXZ";m.rotation.y=Math.atan2(dx,dz);m.rotation.x=-Math.atan2(dy,Math.hypot(dx,dz));return m};
  b.w=function(r,w,x,z){b.c(r,w,BK,x,r,z,"x");b.c(r*.5,w+.02,LG,x,r,z,"x")};
  b.glow=function(w,h,d,c,x,y,z){var m=box(w,h,d,c,x,y,z,g);m.material=TMGL[c]||(TMGL[c]=new T.MeshBasicMaterial({color:c}));return m};b.g=g;return b}
 function H(ks,f){ks.split(" ").forEach(function(k){TMK[k]=["h",f]})}function M(ks,f){ks.split(" ").forEach(function(k){TMK[k]=["r",f]})}
 TMK._mk=mk;
 /* two handle bars back to your hands */
 function handles(b,hw,z0,y0,c){[-hw,hw].forEach(function(x){b.bar([x,y0,z0],[x,1.02,.38],.045,c||BK)});b(hw*2+.05,.05,.05,BK,0,1.02,.38)}
 /* a trigger grip with an engine: blowers, saws, hedge trimmers */
 function power(b,c){b(.2,.2,.3,c,0,0,0);b(.16,.1,.16,BK,0,-.13,-.04);b.bar([0,.1,-.12],[0,.2,-.02],.04,BK);b.bar([0,.2,-.02],[0,.2,.12],.04,BK);b.bar([0,.2,.12],[0,.09,.16],.04,BK)}
 /* ---- inspection ---- */
 H("flash",function(b){b.c(.045,.26,0x2f3338,0,0,.08,"z");b.c(.075,.09,0x3a3f45,0,0,.25,"z");b.glow(.09,.09,.01,0xfff6c0,0,0,.3);b(.03,.02,.05,0xc0392b,0,.05,.1)});
 H("lens",function(b){b.c(.018,.4,LG,0,0,.18,"z");b.c(.03,.14,BK,0,0,-.04,"z");b.c(.12,.02,BK,0,.02,.48).rotation.x=.5;b.c(.1,.025,0xbfe4f4,0,.025,.48).rotation.x=.5});
 H("hloupe",function(b){b.c(.03,.22,0x4a7a3a,0,0,0,"z");b.c(.13,.025,0x4a7a3a,0,0,.22);b.c(.11,.03,0xcfeefb,0,0,.22)});
 H("meter",function(b){b(.14,.07,.28,YL,0,0,.05);b.glow(.1,.01,.1,0xbfe8c0,0,.04,.1);b(.04,.02,.04,0xc0392b,0,.04,-.02);b.c(.008,.12,LG,-.03,0,.25,"z");b.c(.008,.12,LG,.03,0,.25,"z")});
 H("meter2",function(b){b(.3,.08,.36,0x2a5a8a,0,-.03,.12);b.glow(.2,.01,.16,0x7af0a0,0,.02,.16);b.bar([0,.02,-.04],[0,.16,-.02],.04,BK);b.bar([0,.16,-.02],[0,.16,.18],.05,BK);b.bar([0,.16,.18],[0,.02,.24],.04,BK);[-.11,.11].forEach(function(x){[-.02,.26].forEach(function(z){b.c(.03,.04,BK,x,-.08,z,"x")})})});
 H("uv",function(b){b.c(.05,.24,0x4a2a78,0,0,.08,"z");b.c(.085,.09,0x35205a,0,0,.24,"z");b.glow(.1,.1,.01,0xb060ff,0,0,.29)});
 H("uv2",function(b){b(.2,.05,.16,0x35205a,0,-.22,.05);b(.2,.05,.16,0x35205a,0,.12,.05);b.glow(.14,.28,.1,0xb060ff,0,-.05,.05);[-.09,.09].forEach(function(x){b(.015,.3,.015,BK,x,-.05,.05)});b.bar([-.08,.14,.05],[0,.24,.05],.02,BK);b.bar([.08,.14,.05],[0,.24,.05],.02,BK)});
 H("lantern",function(b){b(.2,.05,.2,0xc0392b,0,-.25,.05);b.c(.08,.24,0xffe9a0,0,-.1,.05).material=TMGL.l||(TMGL.l=new T.MeshBasicMaterial({color:0xffe9a0}));b(.2,.06,.2,0xc0392b,0,.05,.05);[-.09,.09].forEach(function(x){b(.015,.26,.015,BK,x,-.1,-.03);b(.015,.26,.015,BK,x,-.1,.13)});b.bar([-.09,.08,.05],[0,.2,.05],.02,GY);b.bar([.09,.08,.05],[0,.2,.05],.02,GY)});
 H("borescope",function(b){b(.18,.12,.08,0xe07b1a,0,.1,.08);b.glow(.14,.08,.01,0x9ad0f0,0,.1,.035);b(.06,.2,.06,BK,0,-.05,.06);var p=[0,.06,.14];[[.08,.02,.3],[-.02,-.1,.42],[.1,-.16,.56],[.06,-.06,.68]].forEach(function(q){b.bar(p,q,.022,BK);p=q});b.glow(.035,.035,.035,0xffffff,.06,-.06,.7)});
 H("thermal",function(b){b(.16,.14,.24,0xe0a020,0,.06,.12);b(.07,.22,.08,BK,0,-.1,.04);b.c(.05,.05,BK,0,.07,.26,"z");b.glow(.13,.1,.01,0xe04a8a,0,.07,-.005);b.glow(.06,.05,.011,0xffd040,0,.07,-.006)});
 H("probe",function(b){b(.3,.04,.04,BK,0,.1,.1);b.c(.018,.75,LG,0,-.28,.1);b.c(.03,.2,GY,0,-.72,.1);b(.03,.16,.02,0x5a3a20,0,-.72,.125)});
 H("dipper",function(b){b.c(.018,1.1,WD,0,0,.4,"z");b.c(.09,.12,WH,0,.01,.98);b.c(.075,.02,0x6a9ab0,0,.075,.98)});
 H("flags",function(b){for(var i=0;i<5;i++){var x=(i-2)*.045;b.bar([x*.4,-.15,.05],[x*2.2,.42,.1],.01,GY);b(.12,.08,.008,[0xe8402a,YL,0x2f8ae0,0xe8402a,0x3fae4a][i],x*2.2+.06,.4,.1+i*.012)}});
 /* ---- poles, traps and wildlife ---- */
 function pole(c,l){return function(b){b.c(.022,l,c,0,0,l*.38,"z");b.c(.03,.24,BK,0,0,-.05,"z");b.c(.028,.08,BK,0,0,l*.5,"z");var z=l*.88;b.bar([0,0,z],[0,.1,z+.05],.022,GY);b.bar([0,.1,z+.05],[0,.12,z-.06],.022,GY);b(.07,.05,.1,0xe07b1a,0,-.03,z-.03)}}
 H("pole",pole(0xc8ccd0,1.5));H("pole2",pole(0x33363c,1.8));
 function snare(c){return function(b){b.c(.022,1.2,c,0,0,.4,"z");b.c(.034,.2,BK,0,0,-.08,"z");b.c(.034,.16,0xe07b1a,0,0,.3,"z");var n=9,z=1.16,r=.15;for(var i=0;i<n;i++){var a=i/n*6.283,e=(i+1)/n*6.283;b.bar([Math.sin(a)*r,0,z-Math.cos(a)*r],[Math.sin(e)*r,0,z-Math.cos(e)*r],.016,GY)}}}
 H("snare",snare(0xc8ccd0));H("snare2",snare(0xd8b020));
 H("trapt",function(b){[-1,1].forEach(function(s){b.bar([s*.09,0,-.1],[s*.03,0,.16],.035,0xc0392b);b.bar([s*.03,0,.16],[s*.09,0,.36],.03,GY);b.bar([s*.09,0,.36],[s*.09,-.05,.42],.03,GY)});b.c(.03,.06,BK,0,0,.16)});
 H("laser",function(b){b.c(.05,.34,0x2a6a3a,0,.03,.1,"z");b.c(.035,.16,BK,0,.12,.08,"z");b(.05,.16,.06,BK,0,-.08,.02);b.glow(.03,.03,.02,0xff2a2a,0,.03,.28)});
 H("smoker",function(b){b.c(.1,.24,LG,0,0,.12);b.c(.105,.03,GY,0,.12,.12);b.c(.07,.12,LG,0,.19,.15).rotation.x=.5;b.c(.035,.1,GY,0,.26,.22,"z");b(.2,.22,.08,0x8a4a2a,0,0,-.03);b(.22,.24,.02,WD,0,0,-.08)});
 H("vac",function(b,c){b.c(.13,.34,0x2a5a8a,0,-.12,0);b.c(.135,.08,BK,0,-.3,0);b.c(.1,.06,BK,0,.08,0);b.bar([-.08,.1,0],[-.06,.18,0],.03,BK);b.bar([.08,.1,0],[.06,.18,0],.03,BK);b.bar([-.06,.18,0],[.06,.18,0],.035,BK);b.bar([0,-.02,.12],[0,.06,.34],.05,0x44484e);b.bar([0,.06,.34],[0,0,.7],.045,LG);b(.18,.04,.08,BK,0,-.01,.74)});
 H("drill",function(b){b(.11,.13,.3,0xe07b1a,0,.05,.06);b(.07,.2,.08,BK,0,-.09,-.02);b(.12,.07,.14,BK,0,-.2,0);b.c(.045,.08,BK,0,.05,.25,"z");b.c(.014,.36,LG,0,.05,.46,"z");b(.03,.03,.12,BK,.1,.02,.16)});
 H("multi",function(b){b(.09,.05,.3,0xd8a020,0,0,.04);b(.02,.055,.3,BK,0,0,.04);b.bar([0,0,.18],[0,.03,.38],.03,LG);b.bar([.03,0,.16],[.16,.05,.3],.025,LG);b.bar([-.03,0,.16],[-.16,.05,.3],.025,LG);b(.05,.02,.05,0xc0392b,-.17,.055,.32);b.c(.03,.01,WH,0,.03,.04)});
 H("crack",function(b){b(.08,.12,.2,0xe0d030,0,.02,.06);b(.06,.16,.07,BK,0,-.1,0);b.c(.055,.18,0xc0392b,0,-.02,-.08);b.c(.012,.34,LG,0,.04,.32,"z")});
 H("baitg",function(b){b(.06,.18,.07,0x2f7d32,0,-.08,0);b(.07,.07,.16,0x2f7d32,0,.03,.05);b.c(.045,.24,WH,0,.05,.24,"z");b.c(.047,.08,0xe07b1a,0,.05,.24,"z");b.c(.014,.12,BK,0,.05,.42,"z");b.c(.012,.2,LG,0,.05,-.1,"z");b.bar([0,0,.06],[0,-.1,.09],.025,BK)});
 function bulb(c){return function(b,c0){c=c0||c;var m=b.c(.11,.16,c,0,0,0,"z");b.c(.07,.06,darker(c),0,0,-.1,"z");b.c(.07,.06,darker(c),0,0,.1,"z");b.c(.016,.34,0xd8b060,0,0,.28,"z");return m}}
 H("bulbd",bulb(0xc0392b));H("du1",bulb(0xc0392b));
 H("du2",function(b,c){b.c(.13,.22,c,0,-.05,.05);b.c(.135,.03,darker(c),0,.07,.05);b.c(.02,.5,GY,0,-.1,.4,"z");b(.12,.05,.06,BK,0,-.1,.66);b.c(.025,.06,GY,.15,0,.05,"x");b.bar([.18,0,.05],[.18,.1,.05],.025,GY);b.c(.03,.07,WD,.21,.1,.05,"x");b(.05,.12,.05,BK,0,.14,.05)});
 H("du3",function(b,c){b(.16,.14,.28,c,0,.03,.05);b(.07,.18,.08,BK,0,-.12,-.02);b(.13,.06,.13,BK,0,-.22,-.02);b.c(.09,.18,WH,0,.18,.06);b.c(.095,.03,darker(c),0,.28,.06);b.c(.022,.4,GY,0,.03,.38,"z")});
 H("gs1",function(b,c){b.c(.12,.2,c,0,-.12,.08);b.c(.13,.03,darker(c),0,-.01,.08);b.c(.09,.03,GY,0,-.26,.1);b.bar([-.09,0,.08],[-.07,.1,.02],.03,BK);b.bar([.09,0,.08],[.07,.1,.02],.03,BK);b.bar([-.07,.1,.02],[.07,.1,.02],.035,BK);b.bar([.13,-.14,.1],[.2,-.08,.1],.02,GY);b.c(.02,.05,BK,.22,-.06,.1)});
 M("gs2",function(b,c){b(.5,.34,.3,c,0,1.2,.4);b(.52,.04,.32,darker(c),0,1.38,.4);b(.3,.12,.2,BK,0,.98,.4);b.c(.14,.03,GY,0,.9,.42);b.bar([.26,1.05,.42],[.36,1.05,.42],.03,GY);b.bar([.36,1.05,.42],[.36,1.16,.42],.03,GY);[-.24,.24].forEach(function(x){b.bar([x,1.34,.28],[x*.8,1.66,-.05],.05,BK)})});
 /* ---- backpack sprayers: the tank on your back and the wand in your hand ---- */
 function wand(b,o){b.bar([.24,.95,-.3],[.44,.9,.05],.028,BK);b.bar([.44,.9,.05],[.45,1.04,.3],.028,BK);b(.05,.06,.2,o||BK,.45,1.05,.4);b.bar([.45,1.05,.5],[.45,.86,1.2],.022,LG);b.bar([.45,.86,1.2],[.45,.78,1.24],.03,BK)}
 M("bp1 bp2",function(b,c,t){var p=/2/.test(t.base||"");b(.44,.52,.26,p?c:WH,0,1.2,-.36);b(.4,.1,.28,p?darker(c):c,0,.92,-.36);b.c(.09,.05,c,.08,1.48,-.36);b(.05,.4,.02,p?WH:0xa8c8d8,.16,1.2,-.495);b.bar([-.25,.95,-.36],[-.36,1,-.1],.03,GY);b.bar([-.36,1,-.1],[-.4,1.02,.12],.03,GY);b.c(.03,.12,BK,-.4,1.02,.16,"z");if(p)b.c(.05,.3,GY,-.16,1.05,-.52);wand(b)});
 M("bp3 bp4",function(b,c,t){b(.46,.5,.28,c,0,1.22,-.37);b(.42,.14,.3,BK,0,.9,-.37);b(.2,.08,.04,YL,0,.9,-.535);b.c(.1,.05,BK,0,1.49,-.37);b(.3,.2,.02,WH,0,1.26,-.515);if(/4/.test(t.base||"")){b.glow(.1,.06,.02,0x7af0a0,.12,1.08,-.52);b(.05,.5,.05,BK,-.24,1.2,-.37)}wand(b,YL)});
 M("bp5",function(b,c){b(.42,.36,.24,WH,0,1.42,-.38);b.c(.08,.05,c,0,1.62,-.38);b.c(.24,.18,c,0,1.02,-.42,"z");b.c(.12,.2,BK,0,1.02,-.44,"z");b(.2,.2,.2,BK,-.22,.92,-.42);b.bar([.2,1,-.4],[.42,.9,-.05],.13,BK);b.bar([.42,.9,-.05],[.45,1,.45],.13,BK);b.bar([.45,1,.45],[.45,1.02,1.05],.12,c);b.c(.09,.08,BK,.45,1.02,1.08,"z")});
 /* ---- lawn: blowers ---- */
 H("blow1",function(b,c){b.c(.16,.2,c,0,-.02,0,"x");b.c(.1,.22,BK,0,-.02,0,"x");b(.14,.16,.2,BK,0,-.02,-.17);b.bar([0,.12,-.14],[0,.24,-.04],.045,BK);b.bar([0,.24,-.04],[0,.22,.14],.045,BK);b.bar([0,.22,.14],[0,.08,.16],.045,BK);b.bar([0,-.06,.1],[0,-.18,.6],.12,BK);b.bar([0,-.18,.6],[0,-.25,.95],.1,BK);b(.17,.06,.06,BK,0,-.26,.96)});
 M("blow2",function(b,c){b(.48,.6,.08,BK,0,1.2,-.26);b.c(.25,.2,c,0,1.1,-.42,"z");b.c(.13,.22,BK,0,1.1,-.44,"z");b(.4,.2,.24,c,0,1.44,-.4);b(.3,.12,.22,WH,0,.82,-.4);b.bar([.24,1,-.42],[.42,.88,-.1],.13,BK);b.bar([.42,.88,-.1],[.45,1,.3],.13,BK);b.bar([.45,1,.3],[.45,.8,.85],.11,BK);b.bar([.45,.8,.85],[.45,.62,1.3],.1,c);b(.04,.14,.04,BK,.45,1.1,.36);[-.2,.2].forEach(function(x){b.bar([x,1.5,-.22],[x,1.62,.05],.05,BK)})});
 /* ---- shrubs and trees ---- */
 function blade(b,x,y,z,l){b(.05,.02,l,LG,x,y,z+l/2);for(var i=0;i<Math.floor(l/.1);i++){b(.13,.018,.03,GY,x,y,z+.06+i*.1)}}
 H("hedge1",function(b,c){power(b,c);b(.24,.03,.05,BK,0,.02,.17);b.bar([-.12,.02,.17],[-.12,.16,.17],.03,BK);b.bar([.12,.02,.17],[.12,.16,.17],.03,BK);b.bar([-.12,.16,.17],[.12,.16,.17],.035,BK);blade(b,0,-.04,.18,.8)});
 H("hedge0",function(b,c){b(.13,.14,.26,c,0,0,0);b(.11,.09,.14,BK,0,.01,-.2);b(.12,.05,.02,0xe8e8e8,0,.02,.14);b.bar([0,.05,-.12],[0,.17,-.02],.035,BK);b.bar([0,.17,-.02],[0,.15,.12],.035,BK);b(.2,.12,.02,BK,0,.06,.16);blade(b,0,-.04,.17,.62)});
 H("hedge2",function(b,c){b(.18,.18,.24,c,0,0,-.2);b(.12,.1,.1,BK,0,0,-.36);b.c(.022,1.1,0x55595e,0,0,.4,"z");b(.05,.08,.16,BK,0,0,.1);b(.1,.1,.12,BK,0,0,.96);var g2=new T.Group();g2.position.set(0,0,1);g2.rotation.x=.35;b.g.add(g2);blade(mk(g2),0,0,0,.6)});
 H("prun1",function(b){[-1,1].forEach(function(s){b.bar([s*.13,0,-.1],[s*.02,0,.36],.035,0xc0392b);b.c(.026,.18,BK,s*.125,0,-.08,"z");b.bar([s*.02,0,.36],[-s*.05,0,.54],.035,s>0?LG:GY)});b.c(.035,.05,BK,0,0,.37)});
 H("prun2",function(b){b(.05,.1,.16,WD,0,0,0);b.bar([0,.02,.08],[0,-.02,.3],.02,LG);var p=[0,.02,.08];[[0,.01,.24],[0,-.02,.4],[0,-.08,.56]].forEach(function(q){var m=b.bar(p,q,.05,LG);m.scale.x=.012;p=q});for(var i=0;i<7;i++)b(.014,.02,.025,GY,0,-.03-i*i*.0016,.14+i*.06)});
 H("prun3",function(b,c){b(.18,.18,.24,c,0,0,-.2);b(.12,.1,.1,BK,0,0,-.36);b.c(.022,1.3,0x55595e,0,0,.5,"z");b(.05,.08,.16,BK,0,0,.1);b(.12,.12,.14,c,0,0,1.16);b(.02,.08,.36,LG,.03,-.01,1.38);b(.03,.012,.36,BK,.03,.035,1.38);b(.03,.012,.36,BK,.03,-.055,1.38)});
 H("prun4",function(b,c){b(.18,.2,.32,c,0,-.02,0);b(.2,.1,.18,BK,0,-.12,-.04);b(.1,.06,.1,WH,0,.09,.02);b.bar([0,.02,-.16],[0,.08,-.32],.04,c);b.bar([0,.08,-.32],[0,-.1,-.32],.04,c);b.bar([0,-.1,-.32],[0,-.1,-.14],.04,c);b.bar([-.11,-.04,.06],[-.11,.18,.06],.035,BK);b.bar([-.11,.18,.06],[.11,.18,.06],.035,BK);b.bar([.11,.18,.06],[.11,-.04,.06],.035,BK);b(.2,.13,.02,BK,0,.12,.17);b(.022,.09,.56,LG,.04,-.03,.44);b(.032,.014,.58,BK,.04,.022,.44);b(.032,.014,.58,BK,.04,-.082,.44);b.c(.045,.024,LG,.04,-.03,.72,"x")});
 M("prun5",function(b,c){b(.7,.3,1.5,0xe07b1a,0,.5,1.2);b(.06,.08,.8,BK,0,.45,.2);b.c(.05,.1,BK,0,.45,-.18,"z");b.w(.26,.16,-.5,1.1);b.w(.26,.16,.5,1.1);[[-.5,.7],[.5,.7],[-.5,1.8],[.5,1.8]].forEach(function(q){b.bar([q[0]*.6,.5,q[1]],[q[0]*1.5,.03,q[1]+(q[1]>1?.3:-.2)],.05,YL);b.c(.09,.03,BK,q[0]*1.5,.02,q[1]+(q[1]>1?.3:-.2))});b.c(.2,.2,BK,0,.72,1.5);b.bar([0,.8,1.6],[0,1.9,.5],.16,WH);b.bar([0,1.9,.5],[0,2.7,1.9],.12,WH);b(.6,.06,.5,GY,0,2.45,2.2);b(.6,.5,.03,WH,0,2.7,1.96);b(.6,.5,.03,WH,0,2.7,2.44);b(.03,.5,.5,WH,-.3,2.7,2.2);b(.03,.5,.5,WH,.3,2.7,2.2)});
 /* ---- snow ---- */
 H("shov1",function(b){b.bar([0,.16,-.35],[0,-.72,.62],.035,WD);b(.18,.035,.035,BK,0,.18,-.38);b(.5,.34,.03,0x2f6ac0,0,-.86,.8).rotation.x=-.65;b(.5,.03,.03,LG,0,-1,.92)});
 H("shov2",function(b){b.bar([0,.1,-.3],[0,-.3,.1],.035,LG);b.bar([0,-.3,.1],[0,-.78,.7],.035,LG);b(.24,.035,.035,BK,0,.12,-.32);b(.8,.34,.03,0xe07b1a,0,-.84,.78).rotation.x=.2;b(.8,.03,.06,LG,0,-1,.82);b(.8,.05,.06,0xe07b1a,0,-.67,.8)});
 function chute(b,c,z,y){b.c(.08,.28,c,0,y+.14,z);b(.15,.16,.12,c,0,y+.34,z+.03).rotation.x=-.45}
 M("sb1",function(b,c,t){var w=t.deck;b(w,.34,.36,c,0,.28,1);b(w*.94,.24,.06,BK,0,.18,1.19);b(w*.9,.06,.05,0xc0392b,0,.18,1.22);b(.3,.2,.28,BK,0,.52,.94);chute(b,c,1.08,.42);b.w(.13,.07,-w/2-.02,.8);b.w(.13,.07,w/2+.02,.8);handles(b,.2,.86,.36)});
 M("sb2 sb3 sb4 sb5",function(b,c,t){var w=t.deck,k=t.base||t.k||"";b(w,.5,.3,c,0,.32,1.22);b(w*.94,.42,.05,BK,0,.3,1.38);for(var i=0;i<4;i++){var m=b(w*.23,.05,.06,0xe07b1a,(i-1.5)*w*.235,.28,1.41);m.rotation.z=i<2?.6:-.6}b(.04,.56,.34,darker(c),-w/2,.32,1.24);b(.04,.56,.34,darker(c),w/2,.32,1.24);b.c(.17,.2,c,0,.36,1.02,"z");chute(b,c,1.1,.56);b(.36,.26,.4,BK,0,.56,.72);b.c(.1,.12,GY,.02,.74,.7);b(.14,.1,.16,WH,-.14,.74,.72);
  if(k==="sb4")[-1,1].forEach(function(s){b(.13,.24,.62,BK,s*.27,.14,.74);b.c(.08,.15,LG,s*.27,.14,.52,"x");b.c(.08,.15,LG,s*.27,.14,.96,"x")});else{b.w(k==="sb5"?.26:.21,.13,-.27,.74);b.w(k==="sb5"?.26:.21,.13,.27,.74)}handles(b,.26,.6,.5);b(.4,.14,.1,c,0,.94,.44);if(k!=="sb2")b.glow(.1,.07,.02,0xfff6c0,0,.95,.5)});
 M("sb6",function(b,c,t){var w=t.deck;b.c(.24,w,0x2a4a7a,0,.24,1.3,"x");for(var i=0;i<6;i++)b.c(.255,.03,i%2?YL:BK,(i-2.5)*w/6,.24,1.3,"x");b(w+.06,.05,.42,c,0,.52,1.24);b(.36,.26,.42,BK,0,.52,.74);b.c(.1,.12,GY,0,.7,.72);b(.3,.12,.3,c,0,.36,.98);b.w(.21,.12,-.26,.7);b.w(.21,.12,.26,.7);handles(b,.26,.55,.5);b(.3,.08,.08,c,0,.98,.42)});
 M("sb7",function(b,c,t){var w=t.deck;b(w,.5,.32,0xe07b1a,0,.32,1.75);b(w*.94,.42,.05,BK,0,.3,1.92);chute(b,0xe07b1a,1.7,.56);b(.62,.36,1.1,c,0,.56,.85);b(.56,.06,1,darker(c),0,.77,.85);b(.42,.12,.03,0xfff6d0,0,.58,1.41);b(.78,.12,1.3,BK,0,.36,.2);b.bar([0,.68,.52],[0,1,.34],.04,BK);b.c(.17,.04,BK,0,1.02,.32);b(.48,.1,.44,0x3a3d40,0,.66,-.1);b(.48,.42,.08,0x3a3d40,0,.92,-.34);b.w(.31,.24,-.46,-.2);b.w(.31,.24,.46,-.2);b.w(.22,.16,-.42,1.05);b.w(.22,.16,.42,1.05);[[-.4,-.42],[.4,-.42],[-.4,.5],[.4,.5]].forEach(function(q){b(.05,1.3,.05,BK,q[0],1.32,q[1])});b(.95,.06,1.1,c,0,1.98,.04)});
 /* ---- aerators and seeders ---- */
 M("aer1",function(b,c){b.bar([-.17,.32,.62],[-.17,1.04,.42],.035,c);b.bar([.17,.32,.62],[.17,1.04,.42],.035,c);b(.42,.045,.045,BK,0,1.05,.42);b(.42,.05,.12,c,0,.3,.64);b.c(.028,.26,GY,-.12,.15,.66);b.c(.028,.26,GY,.12,.15,.66)});
 function tines(b,w,z,c){b.c(.1,w,GY,0,.2,z,"x");for(var i=0;i<5;i++)for(var j=0;j<6;j++){var a=j*1.047+i*.4,m=b.c(.018,.13,LG,(i-2)*w/5.2,.2+Math.cos(a)*.14,z+Math.sin(a)*.14);m.rotation.x=a}}
 M("aer2 aer3",function(b,c,t){var w=t.deck;tines(b,w,1,c);b(w+.1,.3,.6,c,0,.44,1);b(.34,.22,.32,BK,0,.7,1.02);b.c(.1,.08,GY,0,.85,1.02);b(w+.02,.12,.2,0x55595e,0,.66,.78);b.w(.15,.09,-w/2-.1,.72);b.w(.15,.09,w/2+.1,.72);b.w(.12,.08,0,1.38);if(t.deck>.55){b.c(.05,.3,LG,-.16,.56,1.36);b.c(.05,.3,LG,.16,.56,1.36)}handles(b,.24,.76,.52,darker(c))});
 function stand(b,c,w){b(.62,.42,.5,c,0,.62,.4);b(.42,.24,.36,BK,0,.92,.42);b(.6,.07,.36,BK,0,.16,-.08);b.bar([-.2,.9,.2],[-.2,1.18,.12],.045,BK);b.bar([.2,.9,.2],[.2,1.18,.12],.045,BK);b(.56,.05,.05,BK,0,1.18,.12);b.w(.25,.2,-.44,.2);b.w(.25,.2,.44,.2);tines(b,w,.95,c);b(w+.1,.22,.44,c,0,.4,.95);b(.1,.3,.5,BK,0,.42,1.28);b.w(.13,.1,-.2,1.42);b.w(.13,.1,.2,1.42)}
 M("aer4",function(b,c,t){stand(b,c,t.deck)});M("seed3",function(b,c,t){stand(b,c,t.deck);b(.6,.34,.4,0xf0e8d0,0,.72,1);b(.64,.05,.44,darker(c),0,.91,1)});
 M("seed1",function(b,c){b(.56,.12,.46,c,0,.78,.98);b(.48,.16,.38,c,0,.66,.98);b(.34,.14,.26,darker(c),0,.52,.98);b(.5,.02,.4,0xd8c078,0,.845,.98);b.c(.17,.025,GY,0,.36,1);b.w(.19,.08,-.28,.92);b.w(.19,.08,.28,.92);b.c(.02,.56,GY,0,.19,.92,"x");b.bar([0,.19,.92],[0,.05,.62],.03,GY);handles(b,.2,.85,.55,GY)});
 M("seed2",function(b,c,t){var w=t.deck;b(w+.12,.26,.6,c,0,.36,1);for(var i=0;i<6;i++)b.c(.12,.012,LG,(i-2.5)*w/6,.13,1.2,"x");b(w+.06,.34,.3,0xf0e8d0,0,.68,1.12);b(w+.1,.04,.34,darker(c),0,.87,1.12);b(.32,.22,.3,BK,0,.6,.82);b.w(.16,.09,-w/2-.1,.78);b.w(.16,.09,w/2+.1,.78);b.w(.1,.08,0,1.4);handles(b,.24,.74,.48,darker(c))});
})();
var TMGL={};
var TMCOL={trim1:0xc0392b,trim2:0xe07b1a,edge1:0xe07b1a,blow1:0xc0392b,blow2:0xe07b1a,hedge0:0x2f9a4a,hedge1:0xe0a020,hedge2:0xe0a020,prun3:0xe07b1a,prun4:0xe07b1a,sb1:0xc0392b,sb2:0xc0392b,sb3:0xc0392b,sb4:0x2f6ac0,sb5:0xe07b1a,sb6:0xf2b705,sb7:0x2f7d32,aer1:0x2f7d32,aer2:0xc0392b,aer3:0xe07b1a,aer4:0x2f7d32,seed1:0x2f7d32,seed2:0xc0392b,seed3:0xe07b1a};
function toolBase(k){var t=TOOLS[k]||{};return t.base||(TMK[k]||/^(mow|trim|edge)\d+$/.test(k)?k:k.split("_")[0])}
/* build a tool: hand tools go into hand, machines and backpacks into root */
function toolBuild(k,hand,root){var t=TOOLS[k],q=TMK[toolBase(k)];if(!t||!q)return false;var g=new T.Group();q[1](TMK._mk(g),t.c||TMCOL[toolBase(k)]||0xc0392b,t);if(q[0]==="r"){g.name="mowerM";root.add(g)}else hand.add(g);return true}
var TMtm=toolMesh;toolMesh=function(s,hand,root){if(s&&s.t&&TMK[toolBase(s.k)]){TRMH=TRML=null;return toolBuild(s.k,hand,root)}return TMtm.apply(this,arguments)};
/* the tool in your other hand is the real thing too (small tools only: machines and backpacks stay put) */
var HMtm=heldMesh;heldMesh=function(){var o0=_offK,r=HMtm.apply(this,arguments);if(_offK!==o0&&_offK){var q=TMK[toolBase(_offK)];if(q&&q[0]==="h"){while(PM.off.children.length)PM.off.remove(PM.off.children[0]);toolBuild(_offK,PM.off,PM.off)}}return r};

/* ---------- bagging or mulching ---------- */
/* s.mu on the mower: 1 = mulch (no bag). CO.bg = how full the bag is, in pounds */
function mowBag(){var s=held(),t=toolOf(s);return t&&t.w==="mow"&&t.bag&&!s.mu?t.bag:0}
function lawnLbs(c){var P=PE.mow,L=LOTS[c.lot];return Math.round(P.debris*(PROP[L.prop].fl[0]/12))}
function bagToggle(){var s=held(),t=toolOf(s);if(!t||t.w!=="mow"||!t.bag)return nozNext();s.mu=s.mu?0:1;SFX.play("latch");haptic("light");toast(s.mu?"🌱 Mulching: clippings go back into the lawn as free fertilizer. A big lawn may need a blower after.":"🧺 Bagging: clippings go in the bag and end up in a pile to load on your truck.");nozHud(1)}
var MPtm=mowPaint;mowPaint=function(s,k,dt){var o=swathOf(s),n=o.done,r=MPtm.apply(this,arguments),B=mowBag();if(B&&o.done>n){var c=custById(s.c);if(c){var h=held(),lb=lawnLbs(c)*(o.done-n)/o.tot;h.bg=(h.bg||0)+lb;if(h.bg>=B){h.bg=0;pileAdd(c,B);c.bgd=(c.bgd||0)+B;SFX.play("drop");haptic("light");toast("🧺 The bag is full: emptied "+B+" lb onto the pile.")}}}return r};
/* finishing the lawn: the rest of the bag goes on the pile; what was already emptied isn't counted twice */
var LDtm=landDone;landDone=function(cu,s,k){if(s.p!=="mow")return LDtm.apply(this,arguments);var h=held(),t=TOOLS[k],me=h&&h.t&&h.k===k,p0=cu.pile||0;
 if(me&&h.mu&&t&&t.bag){var b0=t.bag;t.bag=0;try{LDtm.apply(this,arguments)}finally{t.bag=b0}cu.health=Math.min(100,(cu.health||0)+2);return}
 LDtm.apply(this,arguments);if(me&&t&&t.bag){if(cu.bgd){cu.pile=Math.max(p0,p0+lawnLbs(cu)-cu.bgd);pileMesh(cu)}h.bg=0}delete cu.bgd};
var NHtm=nozHud;nozHud=function(force){var s=mode==="play"&&drv<0?held():null,t=toolOf(s);if(t&&t.w==="mow"&&t.bag){var el=document.getElementById("noz");if(!el)return;NZT-=force?1:.016;if(!force&&NZT>0)return;NZT=.2;el.style.display="flex";var x=s.mu?"🌱<br><small>Mulch</small>":"🧺<br><small>"+Math.round(Math.min(1,(s.bg||0)/t.bag)*100)+"%</small>";if(el.innerHTML!==x)el.innerHTML=x;return}return NHtm.apply(this,arguments)};
