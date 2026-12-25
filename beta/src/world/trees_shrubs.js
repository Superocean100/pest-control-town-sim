/* Shrubs (split from trees.js, loads after it) */
/* ---------- shrubs ---------- */
var SHRUB=[["boxwood","hydrangea","rose","juniperb","hosta"],["boxwood","azalea","hydrangea","holly","grassy","forsythia","burning"],["azalea","holly","grassy","lavender","rosemary","boxwood"]];
function drawBush(B,k,x,z,r,sn){var a=r()*6.28,i,win=sn===3;function dots(n,c,rd,y,s){for(var j=0;j<n;j++){var q=a+j*2.4;B.add(s,s,s,c,x+Math.cos(q)*rd,y+(j%3)*.13,z+Math.sin(q)*rd)}}
 function twigs(c){for(i=0;i<5;i++)B.limb([x,.05,z],[x+Math.cos(a+i*1.26)*.4,.75,z+Math.sin(a+i*1.26)*.4],.07,c,.03)}
 if(k==="boxwood")B.blob(x,.42,z,.52,.45,.52,win?0x3f6a44:0x3a7a3a,a);
 else if(k==="holly"){B.blob(x,.45,z,.5,.5,.5,0x24582e,a);if(sn>1)dots(7,0xd02020,.45,.35,.09)}
 else if(k==="hydrangea"){if(win)return twigs(0x9a8468);B.blob(x,.4,z,.52,.42,.52,sn===2?0x7a8a3a:0x4c9440,a);if(sn<2)dots(7,[0x7a9ae8,0xe88ab8,0xf4f4fa][Math.floor(r()*3)],.42,.42,.24)}
 else if(k==="azalea"){B.blob(x,.38,z,.55,.4,.55,sn===0?[0xe8609a,0xd83a5a,0xf4e8f0][Math.floor(r()*3)]:0x3c7a38,a);if(sn===0)dots(5,0x4a8a3c,.45,.25,.14)}
 else if(k==="rose"){if(win)return twigs(0x5a4a34);B.blob(x,.4,z,.42,.42,.42,0x3f7a34,a);if(sn<3)dots(6,[0xd02a3a,0xf0a0b8,0xf4d040][Math.floor(r()*3)],.36,.4,.16)}
 else if(k==="forsythia"){if(win)return twigs(0x9a7a44);B.blob(x,.5,z,.55,.52,.55,sn===0?0xf4d020:sn===2?0xa08a34:0x5a9a40,a)}
 else if(k==="burning"){if(win)return twigs(0x7a5a4a);B.blob(x,.5,z,.55,.5,.55,sn===2?0xd81e2a:0x4a8c3c,a)}
 else if(k==="grassy"||k==="lavender"||k==="rosemary"){var c=k==="grassy"?(sn>1?0xc8b070:0x8ab050):k==="lavender"?0x8a9a7a:0x5a7a5a;for(i=0;i<9;i++){var q=a+i*.7,h=k==="grassy"?.85:.5,p=[x+Math.cos(q)*.42,h,z+Math.sin(q)*.42];B.tri3([x-Math.sin(q)*.09,.05,z+Math.cos(q)*.09],[x+Math.sin(q)*.09,.05,z-Math.cos(q)*.09],p,c);if(k==="lavender"&&sn<2)B.add(.08,.2,.08,0x8a5ac8,p[0],h,p[2]);if(k==="grassy"&&i%3===0&&sn>0)B.add(.06,.24,.06,0xe0c8a0,p[0],h+.08,p[2])}}
 else if(k==="hosta"){if(win)return;for(i=0;i<8;i++){var q2=a+i*.785;B.tri3([x,.12,z],[x+Math.cos(q2-.3)*.36,.34,z+Math.sin(q2-.3)*.36],[x+Math.cos(q2+.12)*.58,.16,z+Math.sin(q2+.12)*.58],i%2?0x6aa850:0x4c8c44)}}
 else{B.blob(x,.24,z,.62,.24,.6,0x3f6f52,a);B.blob(x+.25,.3,z+.1,.32,.24,.32,0x4a7a5a,a+1)}
 if(win&&/boxwood|holly|juniperb/.test(k))B.blob(x,k==="juniperb"?.42:.74,z,.32,.12,.32,0xf2f6f8,a)}
var BU17=bush;bush=function(x,z){if(!tg17(x,z))return BU17.apply(this,arguments);RN();var r=rnd17(x,z),A=SHRUB[CHBLD?land17(x,z).r:region17(0,0)],b=h2(Math.floor(x/7),Math.floor(z/7),wsd()+1704);/* a bed keeps to one or two kinds */
 if(!WB.junk)grow17(["b",A[Math.floor((r()<.65?b:r())*A.length)],x,z])};

