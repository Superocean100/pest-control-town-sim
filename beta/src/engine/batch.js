/* Merges many boxes into ONE mesh (one draw call). Use for all static world geometry.
   GMAT is the "glow" material: windows and street lamps, lit up at night by sky.js. */
var FACES=[[[1,0,0],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],[[-1,0,0],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],[[0,1,0],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],[[0,-1,0],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]]];
var BMAT=null,GMAT=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,emissive:0x000000});
function Batch(){this.p=[];this.n=[];this.c=[];this.i=[]}
Batch.prototype.add=function(w,h,d,c,x,y,z){var k=new T.Color(c),hx=w/2,hy=h/2,hz=d/2;
 for(var f=0;f<6;f++){var F=FACES[f],b=this.p.length/3;
  for(var j=0;j<4;j++){var q=F[1][j];this.p.push(x+q[0]*hx,y+q[1]*hy,z+q[2]*hz);this.n.push(F[0][0],F[0][1],F[0][2]);this.c.push(k.r,k.g,k.b)}
  this.i.push(b,b+1,b+2,b,b+2,b+3)}};
Batch.prototype.mesh=function(parent,m2){var g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(this.p,3));g.setAttribute("normal",new T.Float32BufferAttribute(this.n,3));g.setAttribute("color",new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);
 BMAT=BMAT||new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide});var m=new T.Mesh(g,m2||BMAT);(parent||ROOT).add(m);return m};
