/* The kinds of trees (split from trees.js, loads after it) */
/* ---------- the kinds ----------
   k: d = loses its leaves, e = keeps them. t: trunk color, w: trunk width, h: trunk height, b: balls of leaves [x,y,z,rx,ry,rz],
   c: [spring, summer, [fall colors]], f: blossom [season, color], x: extra parts */
var BARK=0x6b4a30,BARKG=0x7a7064;
var TREES={
oak:{n:"Red oak",k:"d",t:0x5f4630,w:.5,h:2.3,b:[[0,3.3,0,1.4,1.1,1.35],[.55,4.2,.25,.95,.8,.9],[-.55,4,-.3,.9,.75,.9]],c:[0x6a9e3e,0x3f7a30,[0x9c4a24,0x8a4a22,0xb0602a]]},
maple:{n:"Sugar maple",k:"d",t:BARK,w:.42,h:1.9,b:[[0,3.1,0,1.3,1.25,1.3],[0,4.4,0,.9,.95,.9]],c:[0x6fb544,0x3c8a38,[0xd8401f,0xe8762a,0xe6a21e]]},
sweetgum:{n:"Sweetgum",k:"d",t:0x6a5a48,w:.4,h:1.9,b:[[0,2.9,0,1.15,1,1.15],[0,4,0,.9,.95,.9],[0,5,0,.5,.65,.5]],c:[0x6cae42,0x3a8236,[0x7a2a4a,0xc0392b,0xd88a20]]},
beech:{n:"American beech",k:"d",t:0x9a9a94,w:.48,h:1.9,b:[[0,3,0,1.4,1.05,1.4],[.3,4.2,-.2,1,.9,1]],c:[0x86bf4e,0x4b8f3a,[0xc8902e,0xb8782a]]},
birch:{n:"Paper birch",k:"d",t:0xe9e6dc,w:.24,h:2.9,b:[[0,3.5,0,.85,1.05,.85],[.15,4.7,.1,.6,.8,.6]],c:[0x9ccc5a,0x6fab44,[0xe8c02a,0xf0d040]],x:"birch"},
aspen:{n:"Quaking aspen",k:"d",t:0xdedbcb,w:.22,h:3.2,b:[[0,4.1,0,.85,.95,.85],[0,5,0,.5,.55,.5]],c:[0xa4d060,0x7ab84c,[0xf2b81a,0xf5cc30]],x:"birch"},
willow:{n:"Weeping willow",k:"d",t:0x6a5638,w:.5,h:2.2,b:[[0,3.7,0,1.35,.95,1.35]],c:[0xb0cc5a,0x8ab048,[0xd8c040]],x:"weep"},
sycamore:{n:"Sycamore",k:"d",t:0xcfc8b4,w:.5,h:2.7,b:[[0,3.8,0,1.4,1.1,1.4],[-.3,5,.2,.95,.85,.95]],c:[0x8cba50,0x5f9a40,[0xb08838,0xa87830]],x:"patch"},
cottonwood:{n:"Cottonwood",k:"d",t:0x8a7c66,w:.5,h:2.6,b:[[0,3.7,0,1.25,1.2,1.25],[.3,5.1,0,.95,1,.95]],c:[0x9ccf5c,0x6da646,[0xf0c430,0xe0b028]]},
elm:{n:"American elm",k:"d",t:0x6a5844,w:.42,h:1.8,b:[[-.7,3.9,0,.85,.7,.95],[.75,4,.2,.85,.7,.95],[0,4.6,-.3,1.05,.7,1.05]],c:[0x7cb648,0x4a8c3a,[0xe0b830,0xd0a028]],x:"vase"},
locust:{n:"Honey locust",k:"d",t:0x5a4a3c,w:.32,h:2.2,b:[[-.55,3.2,.3,.8,.45,.8],[.6,3.8,-.2,.85,.45,.85],[0,4.5,.1,.8,.45,.8]],c:[0xa8d468,0x7cb850,[0xf0cc38]],x:"vase"},
hackberry:{n:"Hackberry",k:"d",t:0x86807a,w:.4,h:2,b:[[0,3.2,0,1.25,.95,1.25],[-.3,4.2,.3,.85,.75,.85]],c:[0x86b850,0x5a9440,[0xd8c048]]},
dogwood:{n:"Flowering dogwood",k:"d",t:0x6a5040,w:.24,h:1.2,b:[[-.3,1.9,.2,.95,.4,.9],[.3,2.5,-.2,.9,.4,.9],[0,3.1,0,.6,.35,.6]],c:[0x8cc060,0x4f9440,[0xa82a30,0xb83a3a]],f:[0,0xfaf6ee]},
cherry:{n:"Flowering cherry",k:"d",t:0x5a3a34,w:.28,h:1.5,b:[[-.45,2.6,0,.9,.7,.9],[.5,2.8,.25,.9,.7,.9],[0,3.4,-.2,.8,.6,.8]],c:[0x7cb84c,0x4a8e3c,[0xe07a30,0xd05a2a]],f:[0,0xf6b8cc],x:"vase"},
redbud:{n:"Eastern redbud",k:"d",t:0x4e3c34,w:.24,h:1.2,b:[[-.4,2.2,.1,.85,.6,.85],[.45,2.6,-.1,.85,.6,.85]],c:[0x7ab450,0x4f9a44,[0xe4c030]],f:[0,0xd0509a],x:"vase"},
pear:{n:"Callery pear",k:"d",t:0x6a5a4c,w:.28,h:1.3,b:[[0,2.5,0,.95,1.15,.95],[0,3.8,0,.55,.75,.55]],c:[0x74b048,0x3f8c3a,[0x9a2a3a,0xc04a28]],f:[0,0xffffff]},
crape:{n:"Crape myrtle",k:"d",t:0xb89c80,w:.16,h:1.5,b:[[-.35,2.5,0,.7,.7,.7],[.4,2.7,.2,.7,.7,.7],[0,3.3,-.1,.6,.6,.6]],c:[0x7ab44c,0x4c9040,[0xd8702a]],f:[1,0xe0508a,0xb060c8,0xf4f0f4],x:"stems"},
jmaple:{n:"Japanese maple",k:"d",t:0x5a4038,w:.2,h:.9,b:[[-.4,1.6,.1,.75,.4,.75],[.4,1.9,-.1,.75,.4,.75],[0,2.4,0,.6,.35,.6]],c:[0xb03030,0x8e2430,[0xd8281e]],x:"vase"},
ginkgo:{n:"Ginkgo",k:"d",t:0x7a6c5a,w:.32,h:1.8,b:[[0,2.7,0,.95,.8,.95],[0,3.8,0,.75,.8,.75],[0,4.7,0,.4,.6,.4]],c:[0x9ccc58,0x78b048,[0xf6d428]]},
apple:{n:"Apple tree",k:"d",t:0x6a5444,w:.28,h:1.1,b:[[-.35,2.1,.1,.85,.65,.85],[.4,2.3,-.1,.85,.65,.85]],c:[0x80b850,0x4c923c,[0xb8a040]],f:[0,0xfce4ea],x:"apple"},
poplar:{n:"Lombardy poplar",k:"d",t:0x7a7060,w:.3,h:.9,b:[[0,2.5,0,.55,1.7,.55],[0,4.7,0,.42,1.5,.42]],c:[0x8cc454,0x5a9e40,[0xecc430]]},
tulip:{n:"Tulip poplar",k:"d",t:0x807464,w:.44,h:3,b:[[0,4,0,1.1,1.05,1.1],[0,5.3,0,.8,.95,.8]],c:[0x90c850,0x5c9e40,[0xecbc28]]},
liveoak:{n:"Live oak",k:"e",t:0x5a4a3a,w:.6,h:1.5,b:[[-.65,2.6,.1,.95,.65,1],[.7,2.7,-.1,.95,.65,1],[0,3.2,0,1.2,.7,1.2]],c:[0x55803a,0x456f34,[0x456f34]],x:"moss"},
magnolia:{n:"Southern magnolia",k:"e",t:0x6e6258,w:.34,h:1,b:[[0,2.3,0,1.1,1.15,1.1],[0,3.8,0,.75,.95,.75]],c:[0x2f6e38,0x28602f,[0x28602f]],x:"magn"},
palm:{n:"Cabbage palm",k:"e",t:0x9a8666,w:.34,h:4.3,b:[],c:[0x4f9a40,0x4f9a40,[0x4f9a40]],x:"palm"},
cypress:{n:"Bald cypress",k:"d",t:0x8a6a50,w:.6,h:2.2,b:[],c:[0x8cbc58,0x5f9a4a,[0xb8602a]],x:"cypress"},
spruce:{n:"Norway spruce",k:"e",t:0x5a3e28,w:.32,h:.9,v:[[.7,1.35,1.9],[1.9,1.1,1.8],[3.1,.8,1.6],[4.2,.5,1.4]],c:0x24553a},
bluespruce:{n:"Blue spruce",k:"e",t:0x5c4634,w:.3,h:.6,v:[[.4,1.25,1.7],[1.5,1,1.6],[2.6,.7,1.5],[3.5,.42,1.2]],c:0x5c8c94},
fir:{n:"Balsam fir",k:"e",t:0x5e4a38,w:.28,h:.7,v:[[.5,1,1.6],[1.5,.85,1.6],[2.5,.68,1.5],[3.5,.5,1.4],[4.4,.32,1.3]],c:0x2c6844},
hemlock:{n:"Eastern hemlock",k:"e",t:0x5a4030,w:.34,h:.9,v:[[.8,1.4,1.5],[1.7,1.2,1.6],[2.8,.95,1.6],[3.9,.6,1.7]],c:0x3a6a3a},
whitepine:{n:"White pine",k:"e",t:0x55443a,w:.38,h:4.6,b:[[.4,2.7,0,1.05,.3,.9],[-.45,3.5,.2,1,.3,.85],[.2,4.3,-.3,.85,.3,.8],[0,5.1,0,.55,.45,.55]],c:[0x3f7a52,0x3f7a52,[0x3f7a52]]},
longleaf:{n:"Longleaf pine",k:"e",t:0x8a5a3c,w:.34,h:4.4,b:[[-.5,4.6,.1,.75,.55,.75],[.5,4.9,-.1,.75,.55,.75],[0,5.5,0,.7,.55,.7]],c:[0x4a8a3e,0x43803a,[0x43803a]]},
juniper:{n:"Red cedar",k:"e",t:0x7a4a34,w:.24,h:.4,b:[[0,1.5,0,.7,1.25,.7],[0,2.9,0,.45,1,.45]],c:[0x3c6a42,0x35623c,[0x4a6240]]},
arbor:{n:"Arborvitae",k:"e",t:0x6a4e38,w:.2,h:.3,v:[[.15,.62,2.1],[1.2,.5,2.1]],c:0x3c7a3e},
larch:{n:"Tamarack larch",k:"d",t:0x6a4c38,w:.28,h:3.6,v:[[.9,.95,1.5],[1.9,.78,1.5],[2.9,.55,1.5],[3.8,.32,1.2]],cs:[0x9cc864,0x6aa850,0xe4b02a]},
ash:{n:"White ash",k:"d",t:0x7a6e60,w:.38,h:2,b:[[0,3.2,0,1.2,1,1.2],[.35,4.1,.2,.9,.8,.9],[-.35,4.3,-.2,.8,.75,.8]],c:[0x80bc50,0x4a8e3e,[0xe0b030,0x9a4a6a]]},
linden:{n:"Linden",k:"d",t:0x6e6054,w:.4,h:1.5,b:[[0,2.8,0,1.2,1.1,1.2],[0,4,0,.85,.95,.85],[0,4.9,0,.45,.55,.45]],c:[0x8cc458,0x4f9644,[0xe8c840]]},
walnut:{n:"Black walnut",k:"d",t:0x4a4038,w:.42,h:2.3,b:[[-.4,3.5,.1,1.05,.85,1.1],[.5,3.8,-.1,1,.85,1],[0,4.6,0,.85,.65,.85]],c:[0x9cc858,0x64a044,[0xe0c038]],x:"vase"},
crab:{n:"Crabapple",k:"d",t:0x6a5048,w:.24,h:1,b:[[-.4,1.95,.1,.8,.6,.8],[.4,2.15,-.1,.8,.6,.8],[0,2.7,0,.6,.45,.6]],c:[0x7cb44c,0x4a8a3c,[0xd8a030]],f:[0,0xe86a9a,0xf8c8d8],x:"apple"},
peach:{n:"Peach tree",k:"d",t:0x6a4034,w:.24,h:.95,b:[[-.45,1.9,0,.8,.55,.8],[.45,2.1,.15,.8,.55,.8],[0,2.5,-.2,.65,.45,.65]],c:[0x90c458,0x5c9c48,[0xe0a838]],f:[0,0xf49ab4],x:"vase"},
heaven:{n:"Tree of heaven",k:"d",t:0x9a9080,w:.3,h:2.6,b:[[-.5,3.6,0,.85,.5,.85],[.5,4,.2,.85,.5,.85],[0,4.7,-.1,.8,.5,.8]],c:[0x9cc860,0x6aa84a,[0xd8c84a]],x:"vase"},
snag:{n:"Dead tree",k:"s",t:0x8a8278,w:.4,h:3.4,b:[]}};

/* what grows where: 0 north, 1 middle, 2 south */
var TMIX={wood:[["birch","aspen","maple","aspen","birch","beech"],["oak","maple","beech","sweetgum","tulip","hackberry","elm","oak","dogwood","sycamore","ash","walnut"],["liveoak","sweetgum","oak","magnolia","tulip","dogwood","liveoak"]],
 pine:[["spruce","fir","whitepine","spruce","larch","hemlock"],["whitepine","hemlock","spruce","juniper","whitepine"],["longleaf","longleaf","juniper","longleaf"]],
 yard:[["maple","birch","bluespruce","apple","spruce","arbor","aspen","crab","ash"],["maple","oak","dogwood","cherry","redbud","apple","jmaple","bluespruce","arbor","willow","pear","crab","peach","birch","ash"],["crape","magnolia","liveoak","palm","redbud","dogwood","palm","juniper"]],
 street:[["maple","birch","locust","elm","linden","ash"],["locust","maple","ginkgo","pear","cherry","elm","redbud","linden","crab"],["crape","palm","liveoak","palm","magnolia"]],
 open:[["aspen","birch","spruce","maple"],["oak","cottonwood","hackberry","juniper","elm","poplar","walnut","heaven"],["liveoak","longleaf","juniper","sweetgum"]],
 wet:[["willow","birch","larch","aspen"],["willow","sycamore","cottonwood","cypress"],["cypress","willow","cypress","palm"]]};
function region17(x,z){var v=fbm(x/2600+3.3,z/2600-1.7,wsd()+1702);return v<.44?0:v<.57?1:2}
function sn17(){return typeof season==="function"&&CO?season():1}
function mixC(c,d,k){return new T.Color(c).lerp(new T.Color(d),k).getHex()}

