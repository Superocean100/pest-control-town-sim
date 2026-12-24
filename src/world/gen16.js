/* World version 16: fewer truck dealers, so finding another brand means exploring.
   - a town or city has 1 or 2 dealers, never the same brand twice, decided from the seed and the town's place on the grid
   - villages, hamlets, truck stops and open country keep only a few of theirs
   - every other kind of shop stays exactly where it was; a dealer that's left out leaves an empty spot
   - a new world's starting town has the Halstead dealer and one other brand
   Everything asks chunkGen(cx,cz)>=16, so land already explored keeps the dealers it had. */
var DL16={},DK16=.28/* share of dealers kept outside towns */;
function dealerTown16(tw){var id=tw.id;if(DL16[id])return DL16[id];var s=wsd(),a=Math.floor(tw.X/CS),b=Math.floor(tw.Z/CS),r=Math.ceil(tw.R/CS)+1,C=[],E=[],out={};DL16[id]=out;
 var brq={};br13List(tw).slice(0,4).forEach(function(q){brq[q[0]+","+q[1]]=1});/* the branch office takes the first lot of one of these */
 for(var i=-r;i<=r;i++)for(var j=-r;j<=r;j++){var cx=a+i,cz=b+j,t=townAt(cx*CS+CS/2,cz*CS+CS/2);if(!t||t.id!==id||TWd>=1)continue;if(brq[cx+","+cz])continue;var k=CSH16(cx,cz);
  if(DLR15.indexOf(k)>=0)C.push([cx,cz,h2(cx,cz,s+1601)]);else if(!k&&Math.abs(i)<3&&Math.abs(j)<3&&hasEW(cx,cz))E.push([cx,cz,h2(cx,cz,s+1601)])}
 function o(p,q){return p[2]-q[2]||p[0]-q[0]||p[1]-q[1]}C.sort(o);E.sort(o);
 var b1=Math.floor(h2(a,b,s+1602)*4),n=h2(a,b,s+1603)<(tw.kind==="city"?.7:.35)?2:1,one=null,i2;
 for(i2=0;i2<C.length&&!one;i2++)if(fits16(C[i2]))one=C[i2];for(i2=0;i2<E.length&&!one;i2++)if(fits16(E[i2]))one=E[i2];
 if(!one)return out;out[one[0]+","+one[1]]=DLR15[b1];
 if(n>1){/* the second one as far from the first as this town allows */var far=C.filter(function(p){return p!==one}).sort(function(p,q){return Math.hypot(q[0]-one[0],q[1]-one[1])-Math.hypot(p[0]-one[0],p[1]-one[1])||o(p,q)});
  for(i2=0;i2<far.length;i2++)if(fits16(far[i2])){out[far[i2][0]+","+far[i2][1]]=DLR15[(b1+1+Math.floor(h2(a,b,s+1604)*3))%4];break}}
 return out}
/* would a dealer's lot really fit in this chunk? The shop is always the first lot tried, so stop at the first one placed. */
var TRY16=null;
function fits16(c){var cx=c[0],cz=c[1],sRN=RN,got=null;TRY16=cx+","+cz;RN=mulberry((wsd()^Math.imul(cx,73856093)^Math.imul(cz,19349663))>>>0);
 try{planChunk(cx,cz,{cx:cx,cz:cz,lots:[],bis:[],keys:[]},function(k){got=k;throw TRY16})}catch(e){if(e!==TRY16)throw e}finally{TRY16=null;RN=sRN}
 return got==="dealer"}
var CSH16=chunkShop;chunkShop=function(cx,cz){if(TRY16===cx+","+cz)return "dealer";var r=CSH16(cx,cz);if(chunkGen(cx,cz)<16)return r;if(r&&DLR15.indexOf(r)<0)return r;
 var w0=TWd,g0=G9T,x=cx*CS+CS/2,z=cz*CS+CS/2,tw=townAt(x,z),out=r;
 if(tw&&TWd<1&&(tw.kind==="town"||tw.kind==="city"))out=dealerTown16(tw)[cx+","+cz]||null;
 else if(r)out=h2(cx,cz,wsd()+1605)<DK16?DLR15[Math.floor(h2(cx,cz,wsd()+1606)*4)]:null;
 TWd=w0;G9T=g0;return out};
/* a new world's starting town: which brand joins Halstead */
function townDealer16(k){return GEN<16||k==="dealer"||k===DLR15[1+Math.floor(h2(7,16,TOWN_SEED+1607)*3)]}
var BT16=buildTown;buildTown=function(){DL16={};return BT16.apply(this,arguments)};
