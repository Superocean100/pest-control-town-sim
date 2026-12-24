/* Display trucks at every truck dealer, in every world: the brand's whole line-up parked behind the store
   (beside it when there's no room), so you can look before you buy.
   They are store stock, not land: placed when you come near and never part of world building, so no world's
   roads, buildings or trees change. A spot is only used when nothing else is there (walls, trees, other lots,
   roads, water, your own trucks). They stay out of the front, where lots get plowed. */
var DLB={dealer:"halstead",dealer2:"chevrel",dealer3:"ramsey",dealer4:"tokara"},DLR=null,DLT=0,DLGEO={},DLS=[];
/* one coloured mesh per truck instead of about 70 parts */
function dlGeo(k,c){var id=k+c;if(DLGEO[id])return DLGEO[id];var g=truckModel(k,c),p=[],n=[],q=[];g.updateMatrixWorld(true);
 g.traverse(function(o){if(!o.isMesh||o.visible===false||!o.geometry||!o.geometry.attributes.normal)return;var e=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();e.applyMatrix4(o.matrixWorld);
  var a=e.attributes.position.array,b=e.attributes.normal.array,m=o.material.color||{r:1,g:1,b:1},v=o.material.vertexColors&&e.attributes.color?e.attributes.color.array:null;for(var i=0;i<a.length;i++){p.push(a[i]);n.push(b[i])}for(var j=0;j<a.length/3;j++)q.push(m.r*(v?v[j*3]:1),m.g*(v?v[j*3+1]:1),m.b*(v?v[j*3+2]:1));e.dispose()});
 var G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(p,3));G.setAttribute("normal",new T.Float32BufferAttribute(n,3));G.setAttribute("color",new T.Float32BufferAttribute(q,3));return DLGEO[id]=G}
/* is this patch (centre x,z; half sizes a,b) empty ground? */
function dlFree(s,x,z,a,b,near,own){var i;
 for(i=0;i<near.length;i++){var c=near[i],t=c[2]<.6&&c[3]<.6?.9:0/* a tree: leave room for its branches */;if(Math.abs(x-c[0])<c[2]+a+t&&Math.abs(z-c[1])<c[3]+b+t)return false}
 for(i=0;i<own.length;i++){var r=own[i];if(x-a<r[2]&&x+a>r[0]&&z-b<r[3]&&z+b>r[1])return false}
 if(CO&&CO.fleet)for(i=0;i<CO.fleet.length;i++){var f=CO.fleet[i];if(Math.abs(f.x-x)<a+4.5&&Math.abs(f.z-z)<b+4.5)return false}
 if(Math.abs(pl.position.x-x)<a+1&&Math.abs(pl.position.z-z)<b+1)return false;
 if(!s.found)return SHOPBS.some(function(q){return x-a>q.x0+1&&x+a<q.x1-1&&z-b>q.z0+1&&z+b<q.z1-1});
 var h0=gH(x,z);if(h0<-.1)return false;
 for(var u=-1;u<=1;u++)for(var v=-1;v<=1;v++){var px=x+u*a,pz=z+v*b;if(!flatAt(px,pz)||Math.abs(gH(px,pz)-h0)>.35||roadDist(px,pz)<6.5)return false}
 return !(typeof trackHit==="function"&&trackHit(x-a,z-b,x+a,z+b))}
function dlRect(L){var P=PROP[L.prop];return P?[L.x-P.fl[0]/2-1,L.z-P.fl[1]/2-1,L.x+P.fl[0]/2+1,L.z+P.fl[1]/2+1]:null}
function dlPlan(s){var L=s.L,P=PROP[L.prop],hw=P.fl[0]/2,hd=P.fl[1]/2,out=[],own=[],cx=Math.floor(L.x/CS),cz=Math.floor(L.z/CS);
 var near=CL.filter(function(c){return Math.abs(c[0]-L.x)<c[2]+45&&Math.abs(c[1]-L.z)<c[3]+45});
 STORES.forEach(function(q){if(Math.abs(q.L.x-L.x)<60&&Math.abs(q.L.z-L.z)<60)own.push(dlRect(q.L))});
 BASEL.concat(LOTI.map(function(i){return LOTS[i]}).filter(Boolean)).forEach(function(q){if(Math.abs(q.x-L.x)<60&&Math.abs(q.z-L.z)<60){var r=dlRect(q);if(r)own.push(r)}});
 if(s.found)for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var C=CHK[(cx+i)+","+(cz+j)];if(C&&C.rects)C.rects.forEach(function(r){if(!(L.x>r[0]&&L.x<r[2]&&L.z>r[1]&&L.z<r[3]))own.push(r)})}
 if(CO)for(var yk in CO.yd||{})(CO.yd[yk]||[]).forEach(function(q){own.push([q[0]-2,q[1]-4.6,q[0]+2,q[1]+4.6])});for(yk in CO.yb||{})(CO.yb[yk]||[]).forEach(function(q){own.push(bayRect(q))});/* parking at your own shops */
 var line=Object.keys(TRUCKS).filter(function(k){return (TRUCKS[k].br||"halstead")===DLB[s.k]}).sort(function(a,b){return TRUCKS[a].price-TRUCKS[b].price}),sp=[],x,r;
 if(s.k==="dealer"&&!s.found&&L.lot){/* the starting town's main dealer already shows six trucks: the other two go at the ends of that lot */
  line=["van","h550"];sp=[[-1,0],[1,0]].map(function(q){return{x:L.lot[0]+q[0]*L.lot[2],z:L.lot[1],rot:0}})}
 else{for(r=0;r<2;r++)for(x=0;x<5;x++)sp.push({lx:[0,-3.6,3.6,-7.2,7.2][x],back:hd+2.6+r*10.2});
  for(x=0;x<4;x++)[-1,1].forEach(function(d){sp.push({lx:d*(hw+2.6+x*3.5),back:null})})}
 for(var t=0,k=0;t<sp.length&&k<line.length;t++){var M=TRUCKS[line[k]].m,q=sp[t],px,pz,a=M.W/2+.45,b=M.L/2+.5;
  if(q.lx===undefined){px=q.x;pz=q.z}else{var w=lw(L,q.lx,q.back===null?hd-M.L/2:-(q.back+M.L/2));px=w[0];pz=w[1]}
  if(!dlFree(s,px,pz,a,b,near,own))continue;
  var c=PAINT[(k*5+Math.floor(h2(Math.round(L.x),Math.round(L.z),wsd()+1510)*PAINT.length))%PAINT.length];
  out.push({k:line[k],x:px,z:pz,c:c,rot:q.lx===undefined?0:(q.back===null?L.f>0:L.f<0)?0:Math.PI});col(px,pz,M.W,M.L);near.push([px,pz,M.W/2,M.L/2]);k++}
 return out}
function dlReady(s){if(!s.found)return true;var cx=Math.floor(s.L.x/CS),cz=Math.floor(s.L.z/CS);for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){if(!chunkIn(cx+i,cz+j))continue;var C=CHK[(cx+i)+","+(cz+j)];if(!C||!C.g)return false}return true}
function dealerLots(dt){DLT-=dt;if(DLT>0)return;DLT=.12;if(DLR!==ROOT){DLR=ROOT;DLS=[]}
 var X=pl.position.x,Z=pl.position.z;
 for(var i=0;i<STORES.length;i++){var s=STORES[i];if(!DLB[s.k])continue;var d=Math.max(Math.abs(s.L.x-X),Math.abs(s.L.z-Z)),e=s._dl;
  if(e&&e.root!==ROOT)e=s._dl=null;
  if(d<85){if(!e){if(!dlReady(s))continue;e=s._dl={root:ROOT,t:dlPlan(s),g:new T.Group(),on:0};DLS.push(e);return}
   if(!e.on){ROOT.add(e.g);e.on=1}
   var m=e.g.children.length/2;if(m<e.t.length){/* one truck per pass, so there's never a stutter */var q=e.t[m],M=TRUCKS[q.k].m,y=s.found?gH(q.x,q.z):0,o=new T.Mesh(dlGeo(q.k,q.c),BMAT),b=new T.Mesh(BG,mat(0x77777a));
    b.scale.set(M.W+1.2,.08,M.L+1);b.position.set(q.x,y+.05,q.z);o.position.set(q.x,y+.06,q.z);o.rotation.y=q.rot;e.g.add(b);e.g.add(o);return}}
  else if(e&&e.on&&d>120){ROOT.remove(e.g);e.on=0}}}
/* walk up to one and look at it */
function dlNear(){if(typeof PFL!=="undefined"&&PFL)return null;for(var i=0;i<DLS.length;i++)if(DLS[i].on)for(var j=0;j<DLS[i].t.length;j++){var q=DLS[i].t[j],M=TRUCKS[q.k].m;if(Math.abs(pl.position.x-q.x)<M.W/2+1.3&&Math.abs(pl.position.z-q.z)<M.L/2+1.3)return q.k}return null}
var ACX15=actCtx;actCtx=function(){var c=ACX15();if(c||drv>=0)return c;var k=dlNear();return k?{l:"Look",look:k}:c};
var ACT15=act;act=function(){var c=mode==="play"?actCtx():null;if(c&&c.look){var t=TRUCKS[c.look];SFX.play("click");toast(t.e+" <b>"+t.n+"</b>: $"+t.price.toLocaleString("en-US")+(lkd(t)?" · unlocks at level "+t.lvl:" · buy it inside"));return}return ACT15()};
