/* A model for every pest, weed and disease. Each look is built once from simple shapes, merged into one coloured mesh and
   shared by every spot that uses it, so it costs no more to draw than the old plain boxes.
   pestLook(s,P,g,n) fills a spot; makeSpot calls it. pestPic(k) is the picture for the Labels book. Critters face +z.
   A sick tree is a healthy tree plus an overlay of symptoms that disappears piece by piece as you treat it (q.dr). */
var PLMAT=null,PLC={},PLPOOL={},PLPIC={};
var PLB=(function(){
 var G={},M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),P=new T.Vector3(),S=new T.Vector3(),V=new T.Vector3(),Nn=new T.Vector3(),NM=new T.Matrix3(),K=new T.Color(),Z=new T.Vector3(0,0,1);
 function tri(g){g=g.index?g.toNonIndexed():g;g.computeVertexNormals();return g}
 function geo(k){return G[k]||(G[k]=tri(k==="box"?new T.BoxGeometry(1,1,1):k==="ball"?new T.OctahedronGeometry(1,1):k==="orb"?new T.OctahedronGeometry(1,0):new T.PlaneGeometry(1,1)))}
 function B(seed){this.p=[];this.n=[];this.c=[];this.k=[];var a=7;for(var i=0;i<seed.length;i++)a=(a*31+seed.charCodeAt(i))>>>0;this.a=a}
 var b=B.prototype;
 b.r=function(){this.a=(this.a+0x6D2B79F5)|0;var t=Math.imul(this.a^this.a>>>15,1|this.a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 b.rr=function(a,c){return a+(c-a)*this.r()};b.pick=function(l){return l[Math.floor(this.r()*l.length)]};
 b.put=function(g,c,m){var p=g.attributes.position,n=g.attributes.normal;K.set(c);NM.getNormalMatrix(m);this.k.push(this.p.length/3);
  for(var i=0;i<p.count;i++){V.fromBufferAttribute(p,i).applyMatrix4(m);Nn.fromBufferAttribute(n,i).applyMatrix3(NM).normalize();this.p.push(V.x,V.y,V.z);this.n.push(Nn.x,Nn.y,Nn.z);this.c.push(K.r,K.g,K.b)}return this};
 b.at=function(g,c,sx,sy,sz,x,y,z,rx,ry,rz){return this.put(g,c,M.compose(P.set(x,y,z),Q.setFromEuler(E.set(rx||0,ry||0,rz||0)),S.set(sx,sy,sz)))};
 b.box=function(c,w,h,d,x,y,z,rx,ry,rz){return this.at(geo("box"),c,w,h,d,x,y,z,rx,ry,rz)};
 b.ball=function(c,rx,ry,rz,x,y,z,ax,ay,az){return this.at(geo("ball"),c,rx,ry,rz,x,y,z,ax,ay,az)};
 b.orb=function(c,r,x,y,z){return this.at(geo("orb"),c,r,r,r,x,y,z)};
 /* a tube or cone standing at y (its middle), r1 on top and r0 at the bottom */
 b.cyl=function(c,r1,r0,h,x,y,z,rx,ry,rz){var k="c"+(r1/Math.max(r0,r1)).toFixed(2)+"_"+(r0/Math.max(r0,r1)).toFixed(2),m=Math.max(r0,r1);G[k]=G[k]||tri(new T.CylinderGeometry(r1/m,r0/m,1,7));return this.at(G[k],c,m,h,m,x,y,z,rx,ry,rz)};
 /* a stick between two points */
 b.seg=function(c,w,x1,y1,z1,x2,y2,z2){V.set(x2-x1,y2-y1,z2-z1);var l=V.length()||.001;return this.put(geo("box"),c,M.compose(P.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2),Q.setFromUnitVectors(Z,V.divideScalar(l)),S.set(w,w,l)))};
 /* a flat square facing (nx,ny,nz) */
 b.tag=function(c,w,h,x,y,z,nx,ny,nz,roll){V.set(nx,ny,nz).normalize();Q.setFromUnitVectors(Z,V);if(roll)Q.multiply(new T.Quaternion().setFromAxisAngle(Z,roll));return this.put(geo("quad"),c,M.compose(P.set(x,y,z),Q,S.set(w,h,1)))};
 /* one triangle or a leaf (diamond) from its base point, in direction ry, rising by up, w wide and l long */
 b.t3=function(c,a,d,e){K.set(c);this.k.push(this.p.length/3);V.set((d[1]-a[1])*(e[2]-a[2])-(d[2]-a[2])*(e[1]-a[1]),(d[2]-a[2])*(e[0]-a[0])-(d[0]-a[0])*(e[2]-a[2]),(d[0]-a[0])*(e[1]-a[1])-(d[1]-a[1])*(e[0]-a[0])).normalize();var up=V.y>=0;if(!up)V.negate();
  var s=this;(up?[a,d,e]:[a,e,d]).forEach(function(q){s.p.push(q[0],q[1],q[2]);s.n.push(V.x,V.y,V.z);s.c.push(K.r,K.g,K.b)});return this};
 b.leaf=function(c,l,w,x,y,z,ry,up,mid){var s=Math.sin(ry),q=Math.cos(ry),m=mid||.5,u=Math.sin(up||0),f=Math.cos(up||0),a=[x,y,z],e=[x+s*l*f,y+l*u,z+q*l*f],mx=x+s*l*m*f,my=y+l*m*u*1.15,mz=z+q*l*m*f,L=[mx+q*w/2,my,mz-s*w/2],R2=[mx-q*w/2,my,mz+s*w/2];this.t3(c,a,L,e);var n=this.k.length;this.t3(c,a,e,R2);this.k.length=n;return this};
 b.disc=function(c,r,x,y,z,k,st){var N=k||10,o=st||1,i0=this.k.length;for(var i=0;i<N;i++){var a=i/N*6.2832,d=(i+1)/N*6.2832;this.t3(c,[x,y,z],[x+Math.cos(a)*r*o,y,z+Math.sin(a)*r],[x+Math.cos(d)*r*o,y,z+Math.sin(d)*r])}this.k.length=i0+1;return this};
 b.ring=function(c,r0,r1,x,y,z,k){var N=k||16,i0=this.k.length;for(var i=0;i<N;i++){var a=i/N*6.2832,d=(i+1)/N*6.2832,p=function(t,r){return[x+Math.cos(t)*r,y,z+Math.sin(t)*r]};this.t3(c,p(a,r0),p(a,r1),p(d,r1));this.t3(c,p(a,r0),p(d,r1),p(d,r0))}this.k.length=i0+1;return this};
 /* finished geometry; mix = shuffle the pieces so they can vanish one by one */
 b.done=function(mix){var p=this.p,n=this.n,c=this.c;if(mix){var k=this.k.concat([p.length/3]),o=[],i;for(i=0;i<k.length-1;i++)o.push(i);for(i=o.length-1;i>0;i--){var j=Math.floor(this.r()*(i+1)),t=o[i];o[i]=o[j];o[j]=t}
   var p2=[],n2=[],c2=[];o.forEach(function(q){for(var v=k[q]*3;v<k[q+1]*3;v++){p2.push(p[v]);n2.push(n[v]);c2.push(c[v])}});p=p2;n=n2;c=c2}
  var g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));return g};
 return B})();

