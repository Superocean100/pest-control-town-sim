/* The car's model (split from cars.js, loads after it) */
/* what's been spent on kits and upgrades */
function carParts(f){var c=CARS[f.t],x=carX(f),n=0;c.kits.forEach(function(k){if(x.own[k.id])n+=k.price});CUPK.forEach(function(k){for(var i=0;i<(x.up[k]||0);i++)n+=carUpCost(c,k,i)});return n}

/* ---------- model: a few merged meshes, with wheels that turn ---------- */
var CARMP={},CARMV=null,CARML=null;
function carPaintMat(c){return CARMP[c]||(CARMP[c]=new T.MeshPhongMaterial({color:c,flatShading:true,shininess:70,specular:0x4a4a4a}))}
function carGeo(ps,own){var P=[],N=[],C=[];ps.forEach(function(p){var g,m=new T.Object3D();if(p.cyl){if(!CYLG)CYLG=new T.CylinderGeometry(1,1,1,14);g=CYLG;m.scale.set(p.r,p.len,p.r)}else{g=BG;m.scale.set(p.w,p.h,p.d)}
  var in1=new T.Group(),o2=new T.Group();if(p.cyl){if(p.ax==="x")m.rotation.z=Math.PI/2;else if(p.ax==="z")m.rotation.x=Math.PI/2}in1.add(m);in1.rotation.set(p.rx,p.ry,p.rz);in1.position.set(p.x-(own?own[0]:0),p.y-(own?own[1]:0),p.z-(own?own[2]:0));o2.add(in1);o2.updateMatrixWorld(true);
  var e=g.index?g.toNonIndexed():g.clone();e.applyMatrix4(m.matrixWorld);var a=e.attributes.position.array,b=e.attributes.normal.array,k=new T.Color(p.c==="paint"||p.c==="paintDark"?0xffffff:p.c);for(var i=0;i<a.length;i++){P.push(a[i]);N.push(b[i])}for(i=0;i<a.length/3;i++)C.push(k.r,k.g,k.b);e.dispose()});
 var G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(P,3));G.setAttribute("normal",new T.Float32BufferAttribute(N,3));G.setAttribute("color",new T.Float32BufferAttribute(C,3));return G}
var CARGEO={};
function carModel(id,col,sk){var c=CARS[id],a=String(sk||"").split("|"),K=carKit(c,a[0]),rh=(+a[1]||0)/1000,key=id+"|"+(K?K.id:""),Q=CARGEO[key];
 if(!Q){var ps=(K?c.parts.filter(function(p){return K.removes.indexOf(p.tag)<0}).concat(K.parts):c.parts).slice(),cnt={},fx=null;if(c.fixed){ps.forEach(function(p){if(/^(body|hood|fender|bumper|skirt)/.test(p.tag))cnt[p.c]=(cnt[p.c]||0)+1});fx=Object.keys(cnt).sort(function(q,w){return cnt[w]-cnt[q]})[0]}
  var S={p:[],d:[],x:[],l:[],b:[],g:[]},wh={};ps.forEach(function(p){if(/^wheel_/.test(p.tag))(wh[p.tag]=wh[p.tag]||[]).push(p);else if(p.c==="paint")S.p.push(p);else if(p.c==="paintDark")S.d.push(p);else if(fx&&p.c===fx)S.x.push(p);else if(p.tag==="headlight")S.l.push(p);else if(p.tag==="taillight")S.b.push(p);else S.g.push(p)});
  Q=CARGEO[key]={w:{}};for(var s in S)if(S[s].length)Q[s]=carGeo(S[s]);for(var t in wh){var n=wh[t].filter(function(p){return p.cyl}).sort(function(q,w){return w.r-q.r})[0]||wh[t][0],o=[n.x,n.y,n.z];Q.w[t]={o:o,r:n.r,g:carGeo(wh[t],o)}}}
 if(!CARMV){CARMV=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});CARMG=new T.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:90,specular:0x5a5a5a});CARML=new T.MeshBasicMaterial({vertexColors:true})}
 var g=new T.Group(),B=new T.Group();g.add(B);B.position.y=rh;g.pm=[];g.pm2=[];g.reels=[];g.tankM=[];g.car=id;function add(q,m){var o=new T.Mesh(q,m);B.add(o);return o}
 if(Q.p)g.pm.push(add(Q.p,carPaintMat(col)));if(Q.d)g.pm2.push(add(Q.d,carPaintMat(darker(col))));if(Q.x)add(Q.x,CARMG);if(Q.g)add(Q.g,CARMV);if(Q.l)add(Q.l,CARML);if(Q.b)g.tl=add(Q.b,CARMV);
 if(typeof carPopAdd==="function")carPopAdd(g,B,id,col);
 g.whl=[];for(var w in Q.w){var A=new T.Group(),L=new T.Group(),I=new T.Group(),M=new T.Mesh(Q.w[w].g,CARMV);I.add(M);L.add(I);A.add(L);/* steer, then lean in at the top, then roll, so leaning wheels don't wobble */L.rotation.z=(Q.w[w].o[0]>0?1:-1)*((K&&K.wheels||c.wheels).camber||0);A.position.set(Q.w[w].o[0],Q.w[w].o[1],Q.w[w].o[2]);g.add(A);g.whl.push({a:A,i:I,f:/wheel_f/.test(w),r:Q.w[w].r})}return g}
var CARMG=null;
(function(){var T0=truckModel;truckModel=function(k,col,sk){return isCar(k)?carModel(k,col,sk):T0(k,col,sk)};
 var A0=applyPaint;applyPaint=function(i){var f=CO.fleet[i];if(!isCar(f.t))return A0(i);var c=PAINT[f.paint];FL[i].pm.forEach(function(m){m.material=carPaintMat(c)});FL[i].pm2.forEach(function(m){m.material=carPaintMat(darker(c))})}})();
/* wheels roll as far as the car moved, front ones steer, brake lights glow */
function carAnim(g,f,i,dt){var x=g.position.x,z=g.position.z,h=g.rotation.y,L=g.cl;if(!L){g.cl=[x,z];return}var d=(x-L[0])*Math.sin(h)+(z-L[1])*Math.cos(h);L[0]=x;L[1]=z;if(Math.abs(d)>5)d=0;var me=i===drv,sp=me&&typeof DYN!=="undefined"&&DYN?DYN.w*dt:0,dr=f?CARS[f.t].drive:"";
 g.whl.forEach(function(w){var s=sp&&(dr==="awd"||(dr==="fwd")===w.f)?sp:d+(me&&CARR.spin>.05&&(dr==="awd"||(dr==="fwd")===w.f)?CARR.spin*8*dt:0);if(s)w.i.rotation.x+=s/w.r;if(w.f)w.a.rotation.y=me?-STEER:w.a.rotation.y*.9});
 if(g.tl){var on=me&&(THR<-.08&&tv>.6);if(on!==g.tlo){g.tlo=on;g.tl.material=on?CARML:CARMV}}}
function carsTick(dt){for(var i=0;i<FL.length;i++){var g=FL[i];if(g&&g.whl&&CO.fleet[i]&&CO.fleet[i].on==null&&Math.abs(g.position.x-pl.position.x)+Math.abs(g.position.z-pl.position.z)<160)carAnim(g,CO.fleet[i],i,dt)}
 if(typeof MP!=="undefined"&&MP.on)for(var k in MP.peers){var t=MP.peers[k].t;if(t&&t.whl&&t.visible)carAnim(t,null,-9,dt)}if(drv<0)CARR.i=-1;carHud();nosHud(dt)}

