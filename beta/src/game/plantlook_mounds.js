/* Mounds and nests (split from plantlook.js, loads after it) */
/* ---------- mounds and nests: they stay put and vanish when treated ---------- */
var PLMD={
 mole:function(b){b.cyl(0x7a5636,.12,.6,.34,0,.17,0);for(var i=0;i<9;i++){var a=i*2.4;b.orb(0x8a6440,b.rr(.05,.1),Math.cos(a)*.45,.12,Math.sin(a)*.45)}for(var k=0;k<2;k++){var p=[0,0];for(i=1;i<8;i++){var q=[(k?-1:1)*i*.22,Math.sin(i*.8+k)*.3+(k?.3:-.2)*i*.4];b.seg(i%2?0x6a8a3c:0x7a6a3c,.17,p[0],.05,p[1],q[0],.05,q[1]);p=q}}},
 gopher:function(b){for(var i=0;i<9;i++){var a=-1.2+i*.3;b.ball(i%2?0x8a6440:0x7a5636,.26,.14,.26,Math.sin(a)*.42,.08,Math.cos(a)*.42)}b.ball(0x8a6440,.4,.24,.36,0,.08,.16);b.disc(0x1c120a,.13,0,.03,-.2,9);b.ball(0x6a4a2c,.13,.06,.13,0,.03,-.2)},
 ratburrow:function(b){b.ball(0x7a5c3c,.5,.2,.42,0,.03,.24);b.disc(0x0c0806,.17,0,.17,-.06,10);b.ring(0x5a3e26,.16,.26,0,.16,-.06,12);for(var i=0;i<9;i++)b.cyl(0x241a12,.02,.02,.07,b.rr(-.6,.6),.03,b.rr(-.7,-.2),1.57,b.rr(0,3))},
 fireant:function(b){b.ball(0xa86a40,.6,.42,.55,0,.02,0);for(var i=0;i<26;i++){var a=b.rr(0,6.28),u=b.rr(.2,1.3);b.orb(b.pick([0xb87a4c,0x94582f]),.05,Math.cos(a)*Math.cos(u)*.56,Math.sin(u)*.4,Math.sin(a)*Math.cos(u)*.52)}},
 harvestant:function(b){b.disc(0xc8a878,1.1,0,.03,0,16);b.cyl(0xb89464,.1,.5,.2,0,.12,0);b.disc(0x1c120a,.07,0,.225,0,8);for(var i=0;i<30;i++){var a=b.rr(0,6.28),r=b.rr(.4,1.05);b.orb(b.pick([0xd8c0a0,0xa88860,0x8a7050]),.035,Math.cos(a)*r,.05,Math.sin(a)*r)}},
 cicadakill:function(b){b.disc(0x14100a,.1,0,.05,0,9);for(var i=0;i<8;i++){var a=-1.1+i*.31;b.ball(0xc8a068,.2,.1,.2,Math.sin(a)*.3,.03,Math.cos(a)*.3)}},
 wasp:function(b){b.seg(0x6a6058,.05,0,2.85,0,0,2.62,0);b.cyl(0xa89c8a,.24,.32,.16,0,2.54,0);for(var i=0;i<12;i++){var a=i*2.4,r=.07*Math.sqrt(i);b.cyl(i%3?0x6a6054:0xf0ece0,.05,.05,.03,Math.cos(a)*r,2.45,Math.sin(a)*r)}},
 hornet:function(b){for(var i=0;i<6;i++)b.cyl(i%2?0xb8b0a4:0x8c8478,[.18,.34,.44,.44,.36,.2][5-i],[.18,.34,.44,.44,.36,.2][Math.max(0,4-i)],.25,0,1.72+i*.23,0,0,i);b.disc(0x14100c,.08,0,1.58,0);b.orb(0x14100c,.07,.32,1.85,.18)},
 yellowjacket:function(b){for(var i=0;i<5;i++)b.cyl(i%2?0xc0b498:0x9c9078,[.12,.3,.38,.32,.16][4-i],[.12,.3,.38,.32,.16][Math.max(0,3-i)],.2,0,2+i*.18,0);b.orb(0x14100c,.08,0,1.9,.06)},
 muddauber:function(b){for(var i=0;i<6;i++){b.cyl(i%2?0x9a7452:0x86623f,.08,.08,.72,-.38+i*.15,2.4+(i%2)*.06,0);b.cyl(0x20140c,.045,.045,.02,-.38+i*.15,2.03+(i%2)*.06,0);for(var j=0;j<4;j++)b.cyl(0x7a5838,.086,.086,.03,-.38+i*.15,2.16+j*.16+(i%2)*.06,0)}},
 swallow:function(b){for(var i=0;i<3;i++){var x=-.4+i*.4;b.ball(0x9a7452,.22,.24,.22,x,2.5,0);b.cyl(0x7a5838,.08,.1,.14,x,2.46,.22,1.2);b.orb(0x140c08,.06,x,2.44,.28);for(var j=0;j<6;j++)b.orb(0x86623f,.05,x+b.rr(-.17,.17),b.rr(2.36,2.66),b.rr(.06,.16))}}
};
PLMD.bat=null;

