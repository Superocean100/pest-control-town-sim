/* Furnished homes (split from gen10.js, loads after it) */
/* ---------- furnished homes ---------- */
/* each piece: parts [dx, dz, w, h, d, colour, y] around the piece's own centre; w x d is its footprint */
var WOOD=[0x8a5a3a,0x6b4f3a,0xa8784a,0x5a3a2a],FAB=[0x5b6b8a,0x8a5a5a,0x6a8a6a,0x8a8f99,0xb8a888,0x4a4a5a],METAL=[0xd8dcdf,0xbfc4c8,0x2a2a2a];
function pc(n){return FURN[n]}
var FURN={
 bed:function(c){return{w:1.6,d:2.0,p:[[0,0,1.6,.35,2,c.w,0],[0,.05,1.5,.22,1.85,0xf2f0ea,.35],[0,.05,1.52,.06,1.3,c.f,.57],[-.38,-.75,.5,.12,.32,0xffffff,.57],[.38,-.75,.5,.12,.32,0xffffff,.57],[0,-.98,1.6,.9,.08,c.w,0]]}},
 bed1:function(c){return{w:1,d:1.95,p:[[0,0,1,.35,1.95,c.w,0],[0,.05,.92,.2,1.8,0xf2f0ea,.35],[0,.15,.94,.06,1.3,c.f,.55],[0,-.75,.5,.12,.3,0xffffff,.55]]}},
 sofa:function(c){return{w:2.1,d:.9,p:[[0,.08,2.1,.42,.75,c.f,0],[0,-.33,2.1,.5,.24,c.f,.42],[-.95,.08,.2,.28,.75,c.f,.42],[.95,.08,.2,.28,.75,c.f,.42]]}},
 armchair:function(c){return{w:.9,d:.9,p:[[0,.08,.9,.42,.75,c.f,0],[0,-.33,.9,.5,.24,c.f,.42],[-.38,.08,.16,.26,.75,c.f,.42],[.38,.08,.16,.26,.75,c.f,.42]]}},
 tv:function(c){return{w:1.4,d:.45,p:[[0,0,1.4,.5,.45,c.w,0],[0,0,1.2,.7,.07,0x111111,.5]]}},
 shelf:function(c){return{w:1,d:.35,p:[[0,0,1,1.8,.35,c.w,0],[0,.12,.9,.25,.12,0xb04a3a,.3],[0,.12,.9,.25,.12,0x3a6ab0,.75],[0,.12,.9,.25,.12,0x5a9a5a,1.2]]}},
 fridge:function(c){return{w:.8,d:.75,p:[[0,0,.8,1.8,.75,c.m,0],[.3,.39,.05,.5,.04,0x888888,1]]}},
 stove:function(){return{w:.76,d:.65,p:[[0,0,.76,.9,.65,0xeeeeee,0],[0,0,.72,.04,.6,0x1a1a1a,.9],[0,-.3,.76,.25,.06,0xdddddd,.9]]}},
 counter:function(c){return{w:1.6,d:.62,p:[[0,0,1.6,.88,.62,c.w,0],[0,0,1.64,.05,.66,0xd8d4c8,.88],[-.3,-.05,.45,.03,.35,0xbfc4c8,.93]]}},
 table:function(c){return{w:1.3,d:1.3,p:[[0,0,.9,.06,.9,c.w,.72],[0,0,.14,.72,.14,c.w,0],[0,-.55,.4,.45,.4,c.w,0],[0,.55,.4,.45,.4,c.w,0],[-.55,0,.4,.45,.4,c.w,0],[.55,0,.4,.45,.4,c.w,0]]}},
 desk:function(c){return{w:1.2,d:.9,p:[[0,-.15,1.2,.06,.6,c.w,.72],[-.55,-.15,.08,.72,.55,c.w,0],[.55,-.15,.08,.72,.55,c.w,0],[0,-.3,.5,.32,.04,0x1a1a1a,.78],[0,.3,.45,.45,.45,0x333333,0]]}},
 dresser:function(c){return{w:1,d:.5,p:[[0,0,1,.9,.5,c.w,0],[0,.26,.9,.03,.02,0x333333,.3],[0,.26,.9,.03,.02,0x333333,.6]]}},
 night:function(c){return{w:.45,d:.45,p:[[0,0,.45,.55,.45,c.w,0],[0,0,.18,.3,.18,0xf0e0a0,.55]]}},
 toilet:function(){return{w:.45,d:.7,p:[[0,.08,.4,.42,.5,0xf4f4f4,0],[0,-.25,.42,.4,.18,0xf4f4f4,.3]]}},
 tub:function(){return{w:1.6,d:.75,p:[[0,0,1.6,.55,.75,0xf4f4f4,0],[0,0,1.4,.02,.55,0x9ac8e0,.5]]}},
 vanity:function(c){return{w:.9,d:.5,p:[[0,0,.9,.85,.5,c.w,0],[0,0,.4,.04,.3,0xeeeeee,.85],[0,-.23,.7,.6,.04,0xc8e4f0,1.05]]}},
 washer:function(){return{w:1.45,d:.7,p:[[-.37,0,.7,.9,.7,0xf4f4f4,0],[.37,0,.7,.9,.7,0xeeeeee,0],[-.37,.36,.4,.4,.02,0x445566,.3],[.37,.36,.4,.4,.02,0x556677,.3]]}},
 crib:function(){return{w:1.2,d:.7,p:[[0,0,1.2,.9,.7,0xf0f0f0,0],[0,0,1.05,.1,.55,0xb8d8f0,.35]]}},
 toys:function(){return{w:.8,d:.45,p:[[0,0,.8,.45,.45,0xe0b030,0],[.25,0,.25,.25,.25,0xd04040,.45],[-.2,0,.2,.2,.2,0x4070d0,.45]]}},
 piano:function(){return{w:1.5,d:.6,p:[[0,0,1.5,1.1,.6,0x1a1a1a,0],[0,.32,1.3,.05,.12,0xf4f4f4,.72]]}},
 pool:function(){return{w:2.2,d:1.2,p:[[0,0,2.2,.7,1.2,0x5a3a2a,0],[0,0,2,.06,1,0x2a7a3a,.7]]}},
 tread:function(){return{w:1.8,d:.8,p:[[0,0,1.8,.25,.8,0x2a2a2a,0],[0.8,0,.1,1.1,.7,0x3a3a3a,.25]]}},
 bench:function(){return{w:1.4,d:.5,p:[[0,0,1.4,.45,.35,0x2a2a2a,0],[0,0,1.6,.04,.04,0xbfc4c8,1.1],[-.7,0,.06,1.1,.06,0x444444,0],[.7,0,.06,1.1,.06,0x444444,0]]}},
 wine:function(){return{w:1,d:.4,p:[[0,0,1,1.8,.4,0x4a2a1a,0],[0,.15,.9,.9,.12,0x6a1a2a,.4]]}},
 plant:function(){return{w:.45,d:.45,p:[[0,0,.4,.4,.4,0xb06a3a,0],[0,0,.55,.6,.55,0x3a8a3a,.4]]}},
 boxes:function(){return{w:1.2,d:.7,p:[[-.3,0,.6,.5,.6,0xc8a870,0],[.32,.05,.55,.45,.55,0xb89860,0],[0,0,.55,.4,.55,0xd0b080,.5]]}},
 heater:function(){return{w:.6,d:.6,p:[[0,0,.55,1.5,.55,0xdddddd,0],[0,0,.15,.3,.15,0x888888,1.5]]}},
 pantry:function(c){return{w:1.2,d:.45,p:[[0,0,1.2,1.9,.45,c.w,0],[0,.15,1.1,.18,.14,0xe0c070,.6],[0,.15,1.1,.18,.14,0xd06040,1.2]]}},
 coat:function(c){return{w:1.2,d:.45,p:[[0,0,1.2,.45,.4,c.w,0],[0,-.18,1.2,1.4,.06,c.w,.45],[-.3,-.1,.3,.6,.12,0x4a5a7a,1]]}},
 arcade:function(){return{w:.7,d:.7,p:[[0,0,.7,1.7,.7,0x2a2a6a,0],[0,.3,.55,.4,.05,0x40e0d0,1.15]]}},
 lounge:function(c){return{w:.7,d:1.6,p:[[0,0,.7,.3,1.6,c.f,0],[0,-.6,.7,.5,.3,c.f,.3]]}},
 file:function(){return{w:.5,d:.6,p:[[0,0,.5,1.3,.6,0x8a8f99,0]]}},
 rug:function(c){return{w:0,d:0,flat:1,p:[[0,0,1.8,.02,1.2,c.r,0]]}}};
var ROOMF={Kitchen:[["fridge","stove","counter"],["counter","table"],["pantry","plant"]],"Living room":[["sofa","tv"],["armchair","shelf"],["plant"]],Dining:[["table"],["shelf","plant"]],
 Bedroom:[["bed"],["dresser","night"],["night","plant"]],"Kids' room":[["bed1"],["toys","desk"],["shelf"]],Nursery:[["crib"],["dresser","toys"],["armchair"]],
 Bathroom:[["toilet","vanity"],["tub"]],Laundry:[["washer"],["shelf","heater"]],Office:[["desk"],["shelf","file"],["armchair","plant"]],Pantry:[["pantry"],["pantry","boxes"]],
 Mudroom:[["coat"],["bench","plant"]],"Game room":[["pool"],["arcade","sofa"],["tv"]],"Home gym":[["tread"],["bench"]],Sunroom:[["lounge","plant"],["lounge","plant"]],
 Library:[["shelf","shelf"],["armchair","shelf"],["desk"]],"Wine cellar":[["wine","wine"],["table"]],Basement:[["boxes","heater"],["shelf","washer"]],Attic:[["boxes","boxes"],["boxes","dresser"]]};
/* put a room's pieces against the walls in its corners, away from the doorways in the middle of each wall and the middle of the room */
var FUID=0;
function furnishRoom(out,cx,cz,cw,cd,gap,name,upst){var sets=ROOMF[name]||ROOMF.Bedroom,c={w:WOOD[Math.floor(RN()*4)],f:FAB[Math.floor(RN()*FAB.length)],m:METAL[Math.floor(RN()*3)],r:[0x8a3a3a,0x3a5a8a,0x7a6a4a,0x5a7a5a][Math.floor(RN()*4)]};
 var corners=[[-1,-1],[1,-1],[-1,1],[1,1]];for(var i=3;i>0;i--){var j=Math.floor(RN()*(i+1)),t=corners[i];corners[i]=corners[j];corners[j]=t}
 var ci=0,maxW=cw/2-gap/2-.35,maxD=cd/2-gap/2-.35;
 function put(n){var P=FURN[n]&&FURN[n](c);if(!P)return;if(P.flat){P.p.forEach(function(q){out.push([cx,cz,Math.min(q[2],cw-1.6),q[3],Math.min(q[4],cd-1.6),q[5],q[6],1])});return}
  while(ci<4){var cn=corners[ci++],rot=false,w=P.w,d=P.d;if(w>maxW||d>Math.min(maxD,1.25)){if(d<=maxW&&w<=Math.min(maxD,1.25)){rot=true;w=P.d;d=P.w}else continue}
   /* against the wall on the z side (or the x side when turned) */
   var ox=cx+cn[0]*(cw/2-.3-w/2),oz=cz+cn[1]*(cd/2-.3-d/2),fz=cn[1],fx=cn[0];
   /* fu: which piece a row belongs to, so worldlooks.js can swap in the detailed one when you're near */var fu={id:++FUID,k:n,c:c,p:P.p,n:P.p.length,at:function(q){var dx=q[0],dz=q[1]*-fz,pw=q[2],pd=q[4];if(rot){var t=dx;dx=q[1]*-fx;dz=t;pw=q[4];pd=q[2]}return[ox+dx,oz+dz,pw,q[3],pd,q[5],q[6],1]}};P.p.forEach(function(q){var r=fu.at(q);r.fu=fu;out.push(r)});
   /* one collider per piece, a little smaller than it */
   if(!upst)out.push([ox,oz,Math.max(.2,w-.15),.01,Math.max(.2,d-.15),c.w,-.19,0]);return}}
 sets.forEach(function(s){if(RN()<.85)s.forEach(put)});if(/Living|Bedroom|Office|Library|Kids/.test(name)&&RN()<.7)put("rug")}
var HV10=houseVar;houseVar=function(k){var key=HV10(k);if(!G10ON)return key;var Q=PROP[key];if(!Q||!Q.rc10)return key;
 var bx=[],cw=Q.cw,cd=Q.cd,gap=Q.gap||2.2;Q.rc10.forEach(function(r){if(Q.stc&&Math.abs(r[0]-Q.stc[0])<.01&&Math.abs(r[1]-Q.stc[1])<.01)return;furnishRoom(bx,r[0],r[1],cw,cd,gap,r[2],false)});
 var b2=[];(Q.up10||[]).forEach(function(r){if(Q.stc&&Math.abs(r[0]-Q.stc[0])<.01&&Math.abs(r[1]-Q.stc[1])<.01)return;furnishRoom(b2,r[0],r[1],cw,cd,gap,r[2],true)});
 Q.bx=bx;Q.bx2=b2;return key};

/* lake camps: the campground sits on the pond shore facing the water, with a boat ramp on another side */
function campSpots(R){if(R.spots)return R.spots;var out=[],a0=Math.atan2(R.rz-R.Z,R.rx-R.X);
 [["campground",R.pr+22,0,[-12,-14,12,14]],["boatramp",R.pr+12,Math.PI*.75,[-9,-9,9,9]],["baitshop",R.pr+16,-Math.PI*.75,[-8,-9,8,9]]].forEach(function(q,i){
  for(var t=0;t<5;t++){var a=a0+q[2]+(t%2?1:-1)*Math.ceil(t/2)*.45,x=R.X+Math.cos(a)*q[1],z=R.Z+Math.sin(a)*q[1],r=[x+q[3][0],z+q[3][1],x+q[3][2],z+q[3][3]];
   if(![[r[0],r[1]],[r[2],r[1]],[r[0],r[3]],[r[2],r[3]],[x,z]].every(function(p){return flatAt(p[0],p[1])&&bio(p[0],p[1]).l<.5&&roadDist(p[0],p[1])>7}))continue;
   if(out.some(function(o){return r[0]<o.r[2]+4&&r[2]>o.r[0]-4&&r[1]<o.r[3]+4&&r[3]>o.r[1]-4}))continue;out.push({k:q[0],x:x,z:z,f:z<R.Z?1:-1,r:r});break}
  if(i===0&&!out.length)return});
 R.spots=out;return out}
var PC10=planChunk;planChunk=function(cx,cz,C,place){var Rr=PC10(cx,cz,C,place);if(!G10ON)return Rr;var x0=cx*CS,z0=cz*CS,gx=Math.floor((x0+CS/2)/RCS),gz=Math.floor((z0+CS/2)/RCS);
 for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var R=recCell(gx+i,gz+j);if(!R||!R.pond)continue;campSpots(R).forEach(function(S){if(S.x<x0||S.x>=x0+CS||S.z<z0||S.z>=z0+CS)return;
   if(Rr.some(function(q){return S.r[0]<q[2]&&S.r[2]>q[0]&&S.r[1]<q[3]&&S.r[3]>q[1]}))return;Rr.push(S.r);place(S.k,S.x,S.z,S.f,null,{name:regionName(cx,cz),t:"rural"})})}
 return Rr};
