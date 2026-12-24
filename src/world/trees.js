/* World version 17: 40 kinds of trees, 13 shrubs and things on the forest floor.
   - Which kinds grow depends on the region (north, middle, south: a slow drift over thousands of meters from the seed), the kind of land
     (woods, yards, streets, water's edge) and the tree's exact place, so a tree is always the same tree.
   - Trees stand exactly where older versions put them and use the same random numbers; only the looks are new. Land explored before
     version 17 keeps its old trees (chunkGen).
   - Leaves follow the season: blossoms in spring, green in summer, color in fall, bare in winter. Evergreens stay green. */
function tg17(x,z){return (typeof chunkGen==="function"&&(CHBLD||typeof TTREES==="undefined"||!TTREES)?chunkGen(Math.floor(x/CS),Math.floor(z/CS)):GEN)>=17}
/* how much room a tree needs from a building */
function treeRoom(x,z){return tg17(x,z)?1.45:1.1}

/* ---------- shapes for the big world batches ---------- */
(function(){var t=(1+Math.sqrt(5))/2,l=Math.sqrt(1+t*t),V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(function(v){return[v[0]/l,v[1]/l,v[2]/l]}),
 F=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],TC={};
 function rgb(c){var k=TC[c];if(!k){k=new T.Color(c);TC[c]=k}return k}
 var P=Batch.prototype;
 P.tri3=function(a,b,c,col){var k=col.r!=null?col:rgb(col),ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,q=Math.hypot(nx,ny,nz)||1,o=this.p.length/3;nx/=q;ny/=q;nz/=q;
  this.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);for(var i=0;i<3;i++){this.n.push(nx,ny,nz);this.c.push(k.r,k.g,k.b)}this.i.push(o,o+1,o+2)};
 /* a faceted ball of leaves; a = turned by this much */
 P.blob=function(x,y,z,rx,ry,rz,c,a){var ca=Math.cos(a||0),sa=Math.sin(a||0),W=V.map(function(v){return[x+(v[0]*ca+v[2]*sa)*rx,y+v[1]*ry,z+(-v[0]*sa+v[2]*ca)*rz]}),k=rgb(c),top={r:Math.min(1,k.r*1.1),g:Math.min(1,k.g*1.1),b:Math.min(1,k.b*1.1)},low={r:k.r*.82,g:k.g*.82,b:k.b*.82};
  for(var i=0;i<20;i++){var f=F[i],h=(V[f[0]][1]+V[f[1]][1]+V[f[2]][1])/3;this.tri3(W[f[0]],W[f[1]],W[f[2]],h>.45?top:h<-.35?low:k)}};
 P.cone=function(x,y,z,r,h,c,a,n){n=n||6;for(var i=0;i<n;i++){var a0=(a||0)+i/n*6.2832,a1=(a||0)+(i+1)/n*6.2832;this.tri3([x+Math.cos(a1)*r,y,z+Math.sin(a1)*r],[x+Math.cos(a0)*r,y,z+Math.sin(a0)*r],[x,y+h,z],c)}};
 /* a limb from a to b, thinner at the end */
 P.limb=function(a,b,w,c,w2){w2=w2==null?w*.6:w2;var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz)||1,ux,uy,uz;if(Math.abs(dy)>.9*l){ux=1;uy=0;uz=0}else{ux=-dz;uy=0;uz=dx;var q=Math.hypot(ux,uz)||1;ux/=q;uz/=q}var vx=(dy*uz-dz*uy)/l,vy=(dz*ux-dx*uz)/l,vz=(dx*uy-dy*ux)/l,A=[],B2=[];
  [[1,1],[-1,1],[-1,-1],[1,-1]].forEach(function(s){A.push([a[0]+(ux*s[0]+vx*s[1])*w/2,a[1]+(uy*s[0]+vy*s[1])*w/2,a[2]+(uz*s[0]+vz*s[1])*w/2]);B2.push([b[0]+(ux*s[0]+vx*s[1])*w2/2,b[1]+(uy*s[0]+vy*s[1])*w2/2,b[2]+(uz*s[0]+vz*s[1])*w2/2])});
  for(var i=0;i<4;i++){var j=(i+1)%4;this.tri3(A[i],A[j],B2[j],c);this.tri3(A[i],B2[j],B2[i],c)}}})();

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

/* draw one tree. r = its own random numbers */
function drawTree(B,id,x,y,z,s,r,sn){var Q=TREES[id],a=r()*6.28,ca=Math.cos(a),sa=Math.sin(a),tone=.94+r()*.12,i,win=sn===3,bark=Q.t;function X(dx,dz){return x+(dx*ca+dz*sa)*s}function Z(dx,dz){return z+(-dx*sa+dz*ca)*s}function pt(dx,dy,dz){return[X(dx,dz),y+dy*s,Z(dx,dz)]}
 function shade(c){var k=new T.Color(c).multiplyScalar(tone);k.r=Math.min(1,k.r);k.g=Math.min(1,k.g);k.b=Math.min(1,k.b);return k.getHex()}
 function trunk(h,w2){B.limb([x,y-.3,z],[x,y+h*s,z],Q.w*s*1.15,bark,(w2||Q.w*.7)*s)}
 /* cones: spruces and firs */
 if(Q.v){var bare=win&&Q.k==="d",cc=Q.cs?Q.cs[Math.min(sn,2)]:Q.c;trunk(Q.h+(bare?1.4:.3));Q.v.forEach(function(v,j){if(bare){for(var q=0;q<3;q++){var an=j*1.3+q*2.1;B.limb(pt(0,v[0]+.3,0),pt(Math.cos(an)*v[1]*.9,v[0]+.45,Math.sin(an)*v[1]*.9),.07*s,bark,.03*s)}return}
   var c=shade(j%2?cc:mixC(cc,0x000000,.1));B.cone(x,y+v[0]*s,z,v[1]*s,v[2]*s,c,a+j*.5,7);if(win)B.cone(x,y+(v[0]+v[2]*.45)*s,z,v[1]*.6*s,v[2]*.6*s,0xeef3f6,a+j*.5,7)});return}
 var full=!(win&&Q.k==="d")&&Q.k!=="s",vase=Q.x==="vase",cl=Q.c?sn===2?Q.c[2][Math.floor(r()*Q.c[2].length)]:Q.c[Math.min(sn,1)]:0;if(win&&Q.k==="e")cl=Q.c[1];
 var fl=Q.f&&Q.f[0]===sn?Q.f[1+Math.floor(r()*(Q.f.length-1))]:null;
 if(Q.x==="palm"){var lx=(r()-.5)*.9,lz=(r()-.5)*.9,m=pt(lx*.35,Q.h*.5,lz*.35),e=pt(lx,Q.h,lz);B.limb([x,y-.3,z],m,Q.w*s*1.2,bark,Q.w*s*.9);B.limb(m,e,Q.w*s*.9,mixC(bark,0x5a4a34,.25),Q.w*s*.8);
  for(i=0;i<9;i++){var an=i*.698+r()*.2,up=i%2?.55:.15,c=shade(i%3?cl:mixC(cl,0xc8d060,.2)),p1=[e[0]+Math.cos(an)*.75*s,e[1]+up*s,e[2]+Math.sin(an)*.75*s],p2=[e[0]+Math.cos(an)*1.5*s,e[1]-(i%2?.15:.75)*s,e[2]+Math.sin(an)*1.5*s],nx=-Math.sin(an)*.2*s,nz=Math.cos(an)*.2*s;
   B.tri3([e[0]-nx*.3,e[1],e[2]-nz*.3],[p1[0]+nx,p1[1],p1[2]+nz],[p1[0]-nx,p1[1],p1[2]-nz],c);B.tri3([p1[0]+nx,p1[1],p1[2]+nz],p2,[p1[0]-nx,p1[1],p1[2]-nz],c)}B.blob(e[0],e[1],e[2],.24*s,.24*s,.24*s,0x8a7a4a,a);return}
 if(Q.x==="cypress"){B.cone(x,y-.1,z,.75*s,2*s,bark,a,6);trunk(5,.1);for(i=0;i<(full?4:0);i++)B.cone(x,y+(1.9+i*.95)*s,z,(1-i*.2)*s,1.5*s,shade(i%2?cl:mixC(cl,0,.1)),a+i*.6,6);if(!full)for(i=0;i<7;i++){var h=2+i*.42,w=1-i*.11;B.limb(pt(0,h,0),pt(Math.cos(i*2.2)*w,h+.25,Math.sin(i*2.2)*w),.09*s,bark,.03*s)}
  for(i=0;i<3;i++)B.cone(X(Math.cos(i*2.3)*1.1,Math.sin(i*2.3)*1.1),y-.1,Z(Math.cos(i*2.3)*1.1,Math.sin(i*2.3)*1.1),.13*s,.55*s,bark,a,5);return}
 if(Q.x==="stems"){for(i=0;i<3;i++)B.limb(pt(Math.cos(i*2.1)*.1,-.1,Math.sin(i*2.1)*.1),pt(Math.cos(i*2.1)*.42,Q.h+.7,Math.sin(i*2.1)*.42),Q.w*s,bark,Q.w*.6*s)}
 else if(vase){trunk(Q.h);Q.b.forEach(function(b){B.limb(pt(0,Q.h-.15,0),pt(b[0]*.85,b[1]-.1,b[2]*.85),Q.w*.6*s,bark,Q.w*.25*s)})}
 else trunk(Q.h+(full?.5:1.2),full?null:Q.w*.4);
 if(Q.x==="birch")for(i=0;i<4;i++)B.add(Q.w*1.02*s,.07*s,Q.w*1.02*s,0x3a3834,x,y+(.4+i*.62)*s,z);
 if(Q.x==="patch")for(i=0;i<4;i++)B.add(Q.w*.62*s,.4*s,Q.w*1.04*s,0x9c8a68,x+(i%2?.1:-.1)*s,y+(.35+i*.6)*s,z);
 if(Q.k==="s"||!full){var bh=Q.k==="s"?Q.h:Q.h+1.1,nb=Q.k==="s"?5:7;for(i=0;i<nb;i++){var h1=bh*(.55+.45*i/nb),an2=i*2.4,w1=(1.15-.09*i)*(Q.k==="s"?.7:1);B.limb(pt(0,h1,0),pt(Math.cos(an2)*w1,h1+.75,Math.sin(an2)*w1),.13*s,bark,.04*s)}if(win&&Q.k!=="s")B.limb(pt(0,bh,0),pt(.1,bh+1,.1),Q.w*.4*s,bark,.04*s);return}
 Q.b.forEach(function(b,j){var c=fl&&!(Q.x==="stems"&&j===0)?mixC(fl,cl,j%3===2?.25:.06):j%2?mixC(cl,0x000000,.08):cl;if(win)c=mixC(c,0xf2f6f8,j===Q.b.length-1?.6:.18);B.blob(X(b[0],b[2]),y+b[1]*s,Z(b[0],b[2]),b[3]*s,b[4]*s,b[5]*s,shade(c),a+j)});
 if(Q.x==="weep")for(i=0;i<10;i++){var a3=i*.628,rd=1.12+.16*(i%2),ln=1.7+.7*r();B.limb(pt(Math.cos(a3)*rd,3.8,Math.sin(a3)*rd),pt(Math.cos(a3)*(rd+.1),3.8-ln,Math.sin(a3)*(rd+.1)),.42*s,shade(i%2?cl:mixC(cl,0,.1)),.16*s)}
 if(Q.x==="moss")for(i=0;i<5;i++){var a4=i*1.26+.4;B.limb(pt(Math.cos(a4)*1,2.3,Math.sin(a4)*1),pt(Math.cos(a4)*1.02,1.5,Math.sin(a4)*1.02),.14*s,0xa8b09a,.04*s)}
 if(Q.x==="magn"&&sn<2)for(i=0;i<6;i++){var a5=i*1.05,hh=1.8+i*.35;B.add(.22*s,.18*s,.22*s,0xfaf6ea,X(Math.cos(a5)*1.02,Math.sin(a5)*1.02),y+hh*s,Z(Math.cos(a5)*1.02,Math.sin(a5)*1.02))}
 if(Q.x==="apple"&&sn>0&&sn<3)for(i=0;i<7;i++){var a6=i*.9;B.add(.14*s,.14*s,.14*s,0xd02a24,X(Math.cos(a6)*.95,Math.sin(a6)*.75),y+(1.75+(i%3)*.3)*s,Z(Math.cos(a6)*.95,Math.sin(a6)*.75))}}

/* ---------- plants are kept as a list per area, in their own mesh, so they can change with the season where you stand ---------- */
var LST17=[],TW17=null,TWM17=[],SN17=-1,SQ17=[];
function grow17(o){if(!CHBLD&&TTREES)o.ti=o[0]==="t"?TTREES.length:-1;LST17.push(o)}
function plants17(L,parent){var B=new Batch(),sn=sn17(),M=[];L.forEach(function(o){if(o[0]==="t"){var r=rnd17(o[2],o[4]);r();r();r();drawTree(B,o[1],o[2],o[3],o[4],o[5],r,sn)}else if(o[0]==="b"){var q=rnd17(o[2],o[3]);q();q();drawBush(B,o[1],o[2],o[3],q,sn)}else floor17(o[1],o[2],B);
  if(B.p.length>5e5){M.push(B.mesh(parent));B=new Batch()}});if(B.p.length)M.push(B.mesh(parent));return M}
function wipe17(M){(M||[]).forEach(function(m){if(m.parent)m.parent.remove(m);m.geometry.dispose()})}
/* the starting town, once every building stands (L = the held-back trees from treefix.js) */
function town17(L){TW17=LST17.filter(function(o){return !(o.ti>=0&&L[o.ti]&&(L[o.ti][5].junk||inBuilding(o[2],o[4],treeRoom(o[2],o[4])*o[5])))});LST17=[];TWM17=plants17(TW17,ROOT);SN17=sn17()}
/* a new season: repaint the town and every loaded area, one at a time */
setInterval(function(){if(!CO||typeof ROOT==="undefined")return;var s=sn17();if(s!==SN17){SN17=s;SQ17=[];if(TW17)SQ17.push(null);for(var k in CHK)if(CHK[k].g&&CHK[k].t17)SQ17.push(CHK[k])}
 if(!SQ17.length)return;var C=SQ17.shift();if(!C){wipe17(TWM17);TWM17=plants17(TW17,ROOT)}else if(C.g&&C.t17){wipe17(C.tm);C.tm=plants17(C.t17,C.g)}},120);

/* ---------- which tree stands here ---------- */
var T17B={k:null,t:"",r:1};
function land17(x,z){var a=Math.floor(x/CS),b=Math.floor(z/CS),k=a+","+b+","+TOWN_SEED;if(T17B.k!==k){var w0=typeof TWd!=="undefined"?TWd:0,g0=G9T,q=bio(a*CS+CS/2,b*CS+CS/2);TWd=w0;G9T=g0;T17B={k:k,t:q.t,r:region17(a*CS+CS/2,b*CS+CS/2)}}return T17B}
function rnd17(x,z){return mulberry(Math.floor(h2(Math.round(x*8),Math.round(z*8),wsd()+1701)*4294967296))}
/* where: "w" wild (pine or not), "s" street, "y" yard, "t" the woods around the starting town */
function pick17(x,z,pine,where,r){var L=where==="t"?{t:"forest",r:region17(0,0)}:land17(x,z),u=r(),m;
 if(where==="w"&&(gH(x+7,z)<-.35||gH(x-7,z)<-.35||gH(x,z+7)<-.35||gH(x,z-7)<-.35))m="wet";
 else if(where==="s")m="street";else if(where==="y")m="yard";else if(pine)m="pine";else if(L.t==="forest"||L.t==="mtn")m="wood";else if(L.t==="lake")m="wet";else m="open";
 if((m==="wood"||m==="pine")&&u<.025)return "snag";var A=TMIX[m][L.r],k=A[Math.floor(r()*A.length)];
 /* the woods are stands of one or two kinds, not a salad */
 if(m==="wood"||m==="pine"){var g=h2(Math.floor(x/46),Math.floor(z/46),wsd()+1703+(pine?1:0));if(r()<.6)k=A[Math.floor(g*A.length)]}return k}
var CT17=ctree;ctree=function(x,z,s,pine,solid){if(!tg17(x,z))return CT17.apply(this,arguments);s=s||1;if(!pine)RN();/* the old version's color pick */
 var r=rnd17(x,z),st=!pine&&s<=.9&&solid===true&&/suburb|city|town/.test(land17(x,z).t);if(!WB.junk)grow17(["t",pick17(x,z,pine,st?"s":"w",r),x,gH(x,z),z,s]);if(solid)col(x,z,.7*s,.7*s)};
var TR17=tree;tree=function(x,z,s,solid){if(!tg17(x,z))return TR17.apply(this,arguments);s=s||1;RN();var pine=RN()<.25,r=rnd17(x,z);
 var out=!CHBLD&&Math.max(Math.abs(x),Math.abs(z))>176*MS;grow17(["t",pick17(x,z,pine,out?"t":"y",r),x,0,z,s]);if(solid)col(x,z,.6*s,.6*s)};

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

/* ---------- the forest floor, meadows and the water's edge ---------- */
function floor17(C,R,B){var x0=C.cx*CS,z0=C.cz*CS,L=land17(x0+1,z0+1),t=L.t,sn=sn17(),r=mulberry(Math.floor(h2(C.cx,C.cz,wsd()+1705)*4294967296)),n={forest:26,mtn:16,rural:12,lake:22,suburb:4}[t]||0,win=sn===3;
 for(var i=0;i<n;i++){var x=x0+2+r()*(CS-4),z=z0+2+r()*(CS-4),u=r(),a=r()*6.28,s=.7+r()*.7,j,q=mulberry(Math.floor(r()*1e9));if(Math.max(Math.abs(x),Math.abs(z))<TH+4||inRects(x,z,R,2)||inBuilding(x,z,1.2)||roadDist(x,z)<8)continue;var y=gH(x,z);
  if(y<-.1){/* cattails and lily pads */if(y>-1.1&&!win){for(j=0;j<5;j++){var cx=x+(q()-.5)*1.8,cz=z+(q()-.5)*1.8;B.limb([cx,y,cz],[cx+.1,1.1,cz],.05,0x6a9a44,.03);B.add(.1,.32,.1,0x6a4020,cx+.1,1.15,cz)}}continue}if(y>24)continue;
  if(t==="forest"||t==="mtn"){
   if(u<.12){var ca=Math.cos(a)*1.5*s,sa=Math.sin(a)*1.5*s;B.limb([x-ca,y+.25,z-sa],[x+ca,y+.25,z+sa],.5*s,0x6a5038,.42*s);if(!win)B.blob(x,y+.46*s,z,.4*s,.1,.3*s,0x6a9a44,a);if(q()<.5)for(j=0;j<3;j++){B.add(.05,.16,.05,0xf0e8d8,x+ca*.3*j,y+.55*s,z+sa*.3*j);B.cone(x+ca*.3*j,y+.6*s,z+sa*.3*j,.13,.1,0xc8502a,a,5)}}
   else if(u<.22){B.cone(x,y-.1,z,.42*s,.9*s,0x6a5038,a,6);B.add(.42*s,.08,.42*s,0xc8a878,x,y+.42*s,z)}
   else if(u<.32){B.blob(x,y+.2*s,z,.6*s,.42*s,.5*s,0x8a867c,a);if(!win)B.blob(x-.1,y+.42*s,z,.38*s,.24*s,.34*s,0x6f8f4a,a+1)}
   else if(u<.75){if(win)continue;for(j=0;j<7;j++){var f=a+j*.9,c=sn===2?0xa08a3a:j%2?0x4f9440:0x3f8038;B.tri3([x,y+.05,z],[x+Math.cos(f-.2)*.45*s,y+.42*s,z+Math.sin(f-.2)*.45*s],[x+Math.cos(f+.1)*.85*s,y+.2*s,z+Math.sin(f+.1)*.85*s],c)}}
   else drawBushAt(B,sn===2?"burning":"holly",x,y,z,q,sn,.9*s)}
  else{if(win)continue;if(u<.6){var fc=[0xf4d030,0xffffff,0xa060d0,0xe85a8a,0x5a80e0,0xf08030][Math.floor(q()*6)];for(j=0;j<8;j++){var fx=x+(q()-.5)*3.2,fz=z+(q()-.5)*3.2,fy=gH(fx,fz);B.add(.04,.3,.04,0x5a9a3c,fx,fy+.15,fz);B.add(.15,.1,.15,sn===2?mixC(fc,0xa08040,.6):fc,fx,fy+.33,fz)}}
   else for(j=0;j<8;j++){var g=a+j*.785;B.tri3([x-Math.sin(g)*.1,y,z+Math.cos(g)*.1],[x+Math.sin(g)*.1,y,z-Math.cos(g)*.1],[x+Math.cos(g)*.5*s,y+.9*s,z+Math.sin(g)*.5*s],sn>1?0xc8b070:0x8fb050)}}}}
function drawBushAt(B,k,x,y,z,r,sn,s){var W=new Batch();drawBush(W,k,0,0,r,sn);var o=B.p.length/3;for(var i=0;i<W.p.length;i+=3)B.p.push(x+W.p[i]*s,y+W.p[i+1]*s,z+W.p[i+2]*s);for(i=0;i<W.n.length;i++){B.n.push(W.n[i]);B.c.push(W.c[i])}for(i=0;i<W.i.length;i++)B.i.push(W.i[i]+o)}
