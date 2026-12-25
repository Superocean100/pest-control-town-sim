/* The detailed looks for every vehicle, from src/data/truck_detail.js and src/data/vehicle_detail.js (pure shape lists).
   Looks only: sizes, colliders, physics, paint and world building stay exactly as they were.
   Shapes are merged into a few meshes per vehicle and each kind is built once and shared, so traffic stays quick.
   Cars further away than VLFAR show the old plain boxes. */
var VLG={},VLM=null,VLFAR=48,VLC={};
function vlMat(){return VLM||(VLM=new T.MeshLambertMaterial({vertexColors:true,flatShading:true}))}
/* one shared mesh shape from a list of parts; pal turns "paint" and "paintDark" into colours (white when a material tints them) */
function vlCyl(n){return VLC[n]||(VLC[n]=new T.CylinderGeometry(1,1,1,n).toNonIndexed())}
function vlGeo(ps,pal){var n=0,i,j,src=ps.map(function(p){var g=p.s==="cyl"?vlCyl(p.r<.07?6:p.r<.2?8:14):VLC.box||(VLC.box=BG.toNonIndexed());n+=g.attributes.position.count;return g});
 var P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),o=0,m=new T.Matrix4(),s=new T.Matrix4(),r=new T.Matrix4(),e=new T.Euler(),v=new T.Vector3(),nm=new T.Matrix3(),k=new T.Color();
 ps.forEach(function(p,q){var g=src[q],a=g.attributes.position,b=g.attributes.normal;
  if(p.s==="cyl"){s.makeScale(p.r,p.len,p.r);if(p.axis==="x"){r.makeRotationZ(Math.PI/2);s.premultiply(r)}else if(p.axis==="z"){r.makeRotationX(Math.PI/2);s.premultiply(r)}}else s.makeScale(p.w,p.h,p.d);
  e.set(p.rx||0,p.ry||0,p.rz||0);m.makeRotationFromEuler(e).multiply(s);m.elements[12]+=p.x;m.elements[13]+=p.y;m.elements[14]+=p.z;nm.getNormalMatrix(m);
  var c=p.c==="paint"?(pal?pal[0]:0xffffff):p.c==="paintDark"?(pal?pal[1]:0xffffff):p.c;k.set(c);
  for(i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m);j=(o+i)*3;P[j]=v.x;P[j+1]=v.y;P[j+2]=v.z;v.fromBufferAttribute(b,i).applyMatrix3(nm).normalize();N[j]=v.x;N[j+1]=v.y;N[j+2]=v.z;C[j]=k.r;C[j+1]=k.g;C[j+2]=k.b}o+=a.count});
 var G=new T.BufferGeometry();G.setAttribute("position",new T.BufferAttribute(P,3));G.setAttribute("normal",new T.BufferAttribute(N,3));G.setAttribute("color",new T.BufferAttribute(C,3));G.computeBoundingSphere();
 /* shared by many vehicles: dropping one of them must not throw the shape away */G.dispose=function(){};return G}
/* parts split by how they're coloured: p paint, d dark paint, t factory tanks, r factory hose reels, g the rest */
function vlSplit(key,make){if(VLG[key])return VLG[key];var S={p:[],d:[],t:[],r:[],g:[]};make().forEach(function(p){(p.tag==="tank"?S.t:p.tag==="reel"?S.r:p.c==="paint"?S.p:p.c==="paintDark"?S.d:S.g).push(p)});var Q=VLG[key]={};for(var k in S)if(S[k].length)Q[k]=vlGeo(S[k]);return Q}
function vlAdd(g,geo,m){var o=new T.Mesh(geo,m);g.add(o);return o}
/* one mesh with the colour baked in: parked cars, planes, tractors, boats */
function vlBake(kind,c){var key="b:"+kind+c;return VLG[key]||(VLG[key]=vlGeo(vehicleModel(kind).parts,[c,darker(c)]))}
function vlPut(kind,c,x,y,z,h,p){var o=new T.Mesh(vlBake(kind,c),vlMat());o.position.set(x,y,z);o.rotation.y=h||0;(p||ROOT).add(o);return o}

/* ---------- your trucks: on top of the game's own model ---------- */
var TMvl=truckModel;truckModel=function(k,col,sk){var G=TMvl(k,col,sk),t=TRUCKS[k];if(!t||typeof isCar==="function"&&isCar(k))return G;
 var D=VLG["d:"+k]||(VLG["d:"+k]=truckDetail(k,t)),Q=vlSplit("t:"+k,function(){return D.parts}),own=!!(t.tanks||[]).length&&(sk===undefined||!skidOK(k)||sk==="fac_"+k);
 D.hide.forEach(function(q){for(var i=0;i<G.children.length;i++){var o=G.children[i],s=o.scale,p=o.position;if(o.geometry===BG&&Math.abs(s.x-q[0])<.002&&Math.abs(s.y-q[1])<.002&&Math.abs(s.z-q[2])<.002&&Math.abs(p.x-q[3])<.002&&Math.abs(p.y-q[4])<.002&&Math.abs(p.z-q[5])<.002){G.remove(o);[G.pm,G.pm2].forEach(function(l){var j=l?l.indexOf(o):-1;if(j>=0)l.splice(j,1)});i--}}});
 if(Q.p)G.pm.push(vlAdd(G,Q.p,mat(col)));if(Q.d)G.pm2.push(vlAdd(G,Q.d,mat(darker(col))));if(Q.g)vlAdd(G,Q.g,vlMat());
 if(own){if(Q.t)vlAdd(G,Q.t,vlMat());if(Q.r)(G.reelMs=G.reelMs||[]).push(vlAdd(G,Q.r,vlMat()))}return G};

/* ---------- trailers: hang the extra parts on the trailer, so they turn with it ---------- */
var TLvl=trailerLook;trailerLook=function(i){TLvl(i);var f=CO.fleet[i],g=FL[i],t=f&&f.trl&&TRAILERS[f.trl.t];if(!g||!g.trlM||!t)return;var k=f.trl.t,D=VLG["d:"+k]||(VLG["d:"+k]=trailerDetail(k,t)),Q=vlSplit("l:"+k,function(){return D.parts.map(function(p){return p.tag==="tank"?Object.assign({},p,{tag:"trim"}):p})}),G=new T.Group();
 (D.hide||[]).forEach(function(q){g.trlM.traverse(function(o){var s=o.scale,p=o.position;if(o.geometry===BG&&Math.abs(s.x-q[0])<.002&&Math.abs(s.y-q[1])<.002&&Math.abs(s.z-q[2])<.002&&Math.abs(p.x-q[3])<.002&&Math.abs(p.y-q[4])<.002&&Math.abs(p.z-q[5])<.002)o.visible=false})});
 if(Q.p)vlAdd(G,Q.p,mat(t.c||0xd8a020));if(Q.d)vlAdd(G,Q.d,mat(darker(t.c||0xd8a020)));if(Q.g)vlAdd(G,Q.g,vlMat());
 /* car haulers and tankers are drawn from the hitch, the rest from the truck's back bumper */
 if(!t.cars&&!t.gal)G.position.z=-TRUCKS[f.t].m.L/2-hitchZ(f);g.trlM.add(G)};

/* ---------- ride-on machines ---------- */
function vlMach(g,k,t,c){var q=vlSplit("m:"+k+":"+(t.deck||0),function(){return machineDetail(k,t).parts});if(q.p)vlAdd(g,q.p,mat(c));if(q.d)vlAdd(g,q.d,mat(darker(c)));if(q.g)vlAdd(g,q.g,vlMat())}
var VLMOW={mow6:0x2f7d32,mow7:0xf2b705,mow8:0xc0392b,mow9:0xe07b1a,mow10:0xc0392b};
var MWvl=mowerModel;mowerModel=function(k,fold){var g=MWvl(k,fold),t=TOOLS[k],b=t&&t.k||k;if(t&&VLMOW[b])vlMach(g,b,t,t.c||VLMOW[b]);return g};
var TBvl=toolBuild;toolBuild=function(k,hand,root){var n=root.children.length,r=TBvl(k,hand,root),b=toolBase(k);if(r&&/^(sb7|aer4|seed3|prun5)$/.test(b)&&root.children.length>n)vlMach(root.children[root.children.length-1],b,TOOLS[k],TOOLS[k].c||TMCOL[b]||0xc0392b);return r};

/* ---------- traffic and parked cars ---------- */
var VLKIND=["sedan","sedan","sedan","hatch","hatch","suv","suv","suv","pickup","pickup","wagon","minivan"];
/* the plain far-away version: the old boxes */
function vlFar(tru){var key="f:"+tru;if(VLG[key])return VLG[key];function b(w,h,d,c,x,y,z){return{s:"box",w:w,h:h,d:d,c:c,x:x,y:y,z:z}}var p=[b(2,.7,4.2,"paint",0,.75,0)],g=[b(1.8,.8,2,"#bfe3f5",0,1.4,tru?.6:-.2)];
 if(tru){p.push(b(1.9,1.3,2.4,"paint",0,1.7,-.9));g.push(b(2.02,.3,4.22,tru===2?"#ffffff":"#2f7d32",0,.9,0),b(1.9,1,1.5,"#3b6ea5",0,1.6,1.3))}
 [[-.85,-1.35],[.85,-1.35],[-.85,1.35],[.85,1.35]].forEach(function(w){g.push(b(.3,.7,.7,"#222222",w[0],.36,w[1]))});return VLG[key]={p:vlGeo(p),g:vlGeo(g)}}
car=function(c,tru,p){var g=new T.Group(),k=tru?(tru===2?"boxrival":"boxgreen"):R(VLKIND),Q=vlSplit("v:"+k,function(){return vehicleModel(k).parts}),F=vlFar(tru?(tru===2?2:1):0),L=new T.LOD(),A=new T.Group(),B=new T.Group();g.pm=[];g.pm2=[];
 if(Q.p)g.pm.push(vlAdd(A,Q.p,mat(c)));if(Q.d)g.pm2.push(vlAdd(A,Q.d,mat(darker(c))));if(Q.g)vlAdd(A,Q.g,vlMat());g.pm.push(vlAdd(B,F.p,mat(c)));vlAdd(B,F.g,vlMat());
 L.addLevel(A,0);L.addLevel(B,VLFAR);g.add(L);g.vk=k;(p||ROOT).add(g);return g};
/* parked cars: same spot, size and collider as before. The kind comes from the spot, so it's the same every visit and for every player */
function vlSpot(x,z,s){return h2(Math.round(x*10),Math.round(z*10),s)}
carBox=function(x,z,c,rot){var a=rot?4.2:2,b=rot?2:4.2;if(!WB.junk){var k=VLKIND[Math.floor(vlSpot(x,z,71)*VLKIND.length)%VLKIND.length],fk="fb:"+c,F=VLG[fk]||(VLG[fk]=vlGeo([{s:"box",w:2,h:.7,d:4.2,c:c,x:0,y:.75,z:0},{s:"box",w:1.8,h:.8,d:2,c:"#bfe3f5",x:0,y:1.4,z:-.2}])),L=new T.LOD();
  L.addLevel(new T.Mesh(vlBake(k,c),vlMat()),0);L.addLevel(new T.Mesh(F,vlMat()),VLFAR);L.position.set(x,.05,z);L.rotation.y=(rot?Math.PI/2:0)+(vlSpot(x,z,72)<.5?0:Math.PI);ROOT.add(L)}
 col(x,z,a,b)};

/* the red vans at the other shops */
if(typeof rvlVan==="function")rvlVan=function(){var g=new T.Group();vlAdd(g,VLG.rv||(VLG.rv=vlGeo(vehicleModel("rivalvan").parts)),vlMat());return g};
