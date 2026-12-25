/* Parked trucks are drawn as one piece instead of 30 to 60 (speed only, they look the same).
   A truck's plain parts are joined into one mesh while nothing on it changes. The real parts stay where they are, just not
   drawn, so all the code that paints, loads, tilts or opens them keeps working: as soon as anything differs the joined
   mesh is made again, and the truck you're driving always uses its real parts. Glass, lights and pictures are never joined. */
var TKJ=new WeakMap(),TKJF=0,TKJM={},TKJL=[]/* the model each truck had last time, so a replaced one frees its joined copy */;
function tbMat(k){return TKJM[k]||(TKJM[k]=new T.MeshLambertMaterial({vertexColors:true,flatShading:k[0]==="1",side:+k.slice(1)}))}
function tbOK(o){var m=o.material,g=o.geometry;return o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&m&&!Array.isArray(m)&&m.isMeshLambertMaterial&&!m.transparent&&!m.map&&!m.alphaTest&&!m.wireframe&&m.visible!==false&&!(m.emissive&&m.emissive.getHex())&&g&&g.attributes.position&&(!m.vertexColors||g.attributes.color)}
/* a number that changes when any part moves, is hidden, repainted, added or removed */
function tbSig(g){var h=7,n=0;function a(v){h=Math.imul(h^(v*1e4|0),16777619)}
 function w(o){if(o.userData.tbk)return;n++;a(o.visible?1:2);if(!o.visible)return;var p=o.position,q=o.quaternion,s=o.scale;a(o.id);a(p.x);a(p.y);a(p.z);a(q.x);a(q.y);a(q.z);a(q.w);a(s.x);a(s.y);a(s.z);
  if(o.isMesh){a(o.geometry.id);var m=o.material;if(m.color){a(m.color.r);a(m.color.g);a(m.color.b);a(m.id)}}for(var i=0;i<o.children.length;i++)w(o.children[i])}
 for(var i=0;i<g.children.length;i++)w(g.children[i]);return h+":"+n}
function tbOff(g){var b=TKJ.get(g);if(!b||!b.on)return;b.on.forEach(function(m){g.remove(m);m.geometry.dispose()});b.hid.forEach(function(o){o.layers.mask=1});b.on=null;b.hid=null}
function tbOn(g,b){var S={},hid=[],inv=new T.Matrix4(),m=new T.Matrix4(),v=new T.Vector3(),nm=new T.Matrix3();g.updateMatrixWorld(true);inv.copy(g.matrixWorld).invert();
 (function w(o){if(!o.visible||o.userData.tbk)return;if(o!==g&&o.layers.mask===1&&tbOK(o))hid.push(o);o.children.forEach(w)})(g);
 /* where two surfaces share a spot the one drawn last shows, so join them in the order the game draws them */
 hid.sort(function(x,y){return x.renderOrder-y.renderOrder||x.material.id-y.material.id||x.id-y.id});
 hid.forEach(function(o){var M=o.material,k=(M.flatShading?"1":"0")+M.side,B=S[k]||(S[k]={p:[],n:[],c:[]}),G=o.geometry,A=G.attributes,I=G.index,dr=G.drawRange,cnt=I?I.count:A.position.count,st=dr.start||0;cnt=Math.min(cnt,st+dr.count);
   m.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(m);var fl=m.determinant()<0,vc=M.vertexColors&&A.color;
   for(var i=st;i+2<cnt;i+=3)for(var j=0;j<3;j++){var x=i+(fl?[0,2,1][j]:j);if(I)x=I.getX(x);v.fromBufferAttribute(A.position,x).applyMatrix4(m);B.p.push(v.x,v.y,v.z);if(A.normal){v.fromBufferAttribute(A.normal,x).applyMatrix3(nm).normalize();B.n.push(v.x,v.y,v.z)}else B.n.push(0,1,0);
    B.c.push(M.color.r*(vc?A.color.getX(x):1),M.color.g*(vc?A.color.getY(x):1),M.color.b*(vc?A.color.getZ(x):1))}});
 if(hid.length<8)return;b.hid=hid;b.on=[];hid.forEach(function(o){o.layers.mask=0});
 for(var k in S){var B=S[k],G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(B.p,3));G.setAttribute("normal",new T.Float32BufferAttribute(B.n,3));G.setAttribute("color",new T.Float32BufferAttribute(B.c,3));var q=new T.Mesh(G,tbMat(k));q.userData.tbk=1;g.add(q);b.on.push(q)}}
/* near you a truck is checked often, further away now and then; one truck is joined per pass so it never causes a hitch */
function tbTick(fx,fz){TKJF++;var made=false;for(var i=0;i<FL.length;i++){var g=FL[i];if(TKJL[i]!==g){if(TKJL[i]&&FL.indexOf(TKJL[i])<0)tbOff(TKJL[i]);TKJL[i]=g}if(!g)continue;var b=TKJ.get(g);if(!b)TKJ.set(g,b={on:null,hid:null,sig:"",n:0});if(i===drv){if(b.on)tbOff(g);b.n=0;continue}
  var near=Math.abs(g.position.x-fx)<16&&Math.abs(g.position.z-fz)<16;if((TKJF+i)%(near?4:40))continue;
  var s=tbSig(g);if(s!==b.sig){tbOff(g);b.sig=s;b.n=0;continue}if(b.on||made)continue;if(++b.n<(near?6:2))continue;tbOn(g,b);b.n=-200;made=!!b.on}}
var CFtb=clearFleet;clearFleet=function(){FL.concat(TKJL).forEach(function(g){if(g)tbOff(g)});TKJL=[];return CFtb.apply(this,arguments)};
var BTtb=buildingsTick;buildingsTick=function(dt,fx,fz){BTtb.apply(this,arguments);if(mode!=="title")try{tbTick(fx,fz)}catch(e){if(TKJF%300===0)logEv("truck join: "+e.message)}};
