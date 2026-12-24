/* No trees inside buildings (every world version).
   Trees keep their exact places and the random numbers are used the same way as before, so nothing else in a world
   moves; a tree is only left out when its trunk or leaves would be inside a building.
   - In the starting town, trees are held back until every building stands (the office and stores too), then drawn.
   - In the countryside a building can reach into the next area, so the areas around one are planned before it's drawn. */
var BFP={},BFPR=null,TTREES=null;
var BPt=buildProp;buildProp=function(key,x,z){var b=BPt.apply(this,arguments);if(BFPR!==ROOT&&!CHBLD){BFPR=ROOT;BFP={}}
 var P=PROP[key],hw=P.fl[0]/2,hd=P.fl[1]/2,id=x.toFixed(1)+","+z.toFixed(1);
 for(var a=Math.floor((x-hw-3)/32);a<=Math.floor((x+hw+3)/32);a++)for(var c=Math.floor((z-hd-3)/32);c<=Math.floor((z+hd+3)/32);c++){var L=BFP[a+","+c]||(BFP[a+","+c]=[]);if(!L.some(function(q){return q[4]===id}))L.push([x,z,hw,hd,id])}return b};
/* is this point inside a building, or within m of its walls? */
function inBuilding(x,z,m){var L=BFP[Math.floor(x/32)+","+Math.floor(z/32)];if(!L)return false;for(var i=0;i<L.length;i++){var q=L[i];if(Math.abs(x-q[0])<q[2]+m&&Math.abs(z-q[1])<q[3]+m)return true}return false}
/* does a box (half sizes hw, hd) overlap any building? */
function boxHitsBuilding(x,z,hw,hd){for(var a=Math.floor((x-hw)/32);a<=Math.floor((x+hw)/32);a++)for(var c=Math.floor((z-hd)/32);c<=Math.floor((z+hd)/32);c++){var L=BFP[a+","+c];if(L&&L.some(function(q){return Math.abs(x-q[0])<q[2]+hw+.6&&Math.abs(z-q[1])<q[3]+hd+.6}))return true}return false}
var CHBLD=0,CBt=chunkBuild;chunkBuild=function(cx,cz,mesh){var L17=LST17;LST17=[];CHBLD++;try{
 if(mesh){var C=CHK[cx+","+cz];if(!C||!C.g)for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){if(!i&&!j)continue;var N=CHK[(cx+i)+","+(cz+j)];if((!N||!N.reg)&&chunkIn(cx+i,cz+j))chunkBuild(cx+i,cz+j,false)}}
 var r=CBt.apply(this,arguments),Q=CHK[cx+","+cz];if(Q&&Q.g&&LST17.length){Q.t17=LST17;Q.tm=plants17(LST17,Q.g)}return r}finally{CHBLD--;LST17=L17}};
var CTt=ctree;ctree=function(x,z,s){if(!inBuilding(x,z,treeRoom(x,z)*(s||1)))return CTt.apply(this,arguments);
 /* left out, but still made into a throwaway batch so the random numbers (and everything after it) stay the same */
 var w=WB,c=CL.length;WB=new Batch();WB.junk=1;try{CTt.apply(this,arguments)}finally{WB=w;CL.length=c}};
/* starting town: keep each tree's shapes and its collider number, decide at the end */
var TRt=tree;tree=function(x,z,s){if(CHBLD||!TTREES)return TRt.apply(this,arguments);var w=WB,n=CL.length;WB=new Batch();TRt.apply(this,arguments);TTREES.push([x,z,s||1,WB,CL.length>n?n:-1,w]);WB=w};
var CIt=countryInit;countryInit=function(){CIt.apply(this,arguments);var L=TTREES;TTREES=null;if(!L)return;if(GEN>=17)town17(L);else{TW17=null;TWM17=[]}var B=new Batch();
 L.forEach(function(t){if(t[5].junk)return;if(inBuilding(t[0],t[1],treeRoom(t[0],t[1])*t[2])){if(t[4]>=0)CL[t[4]]=[1e9,1e9,0,0];return}
  var o=t[3],n=B.p.length/3;for(var i=0;i<o.p.length;i++){B.p.push(o.p[i]);B.n.push(o.n[i]);B.c.push(o.c[i])}for(i=0;i<o.i.length;i++)B.i.push(o.i[i]+n);if(B.p.length>4e5){B.mesh(ROOT);B=new Batch()}});
 if(B.p.length)B.mesh(ROOT)};
/* version 17: what grows on the ground, after everything else in the area is in place */
var DCt=decorChunk;decorChunk=function(C,R){DCt(C,R);if(chunkGen(C.cx,C.cz)>=17)LST17.push(["f",C,R])};
var BTt=buildTown;buildTown=function(){TTREES=[];LST17=[];TW17=null;TWM17=[];SQ17=[];try{return BTt.apply(this,arguments)}finally{TTREES=null}};
