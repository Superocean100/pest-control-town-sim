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

