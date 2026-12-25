/* Pop-up headlights: the hood lids of four Courgettes are drawn closed (car_*.js). When it's dark and someone is driving, a pod in the
   car's own paint rises through each one with a lit lamp on its front, and sinks again by day or when the car is parked.
   CPOP[car] = [inner x, outer x, back z, front z, hood height at the back, at the front]. Looks only. */
var CPOP={car_courgette_63:[.42,.68,1.78,1.98,.755,.722],car_courgette_69:[.41,.67,1.71,1.93,.757,.706],car_courgette_85:[.44,.71,1.67,1.93,.748,.690],car_courgette_99:[.455,.695,1.73,1.97,.744,.687]},CPOPG={},CPH=.105;
/* one pod: a paint shell and a lamp in a dark frame, standing on y=0 with its front at z=0 */
function carPopGeo(id){if(CPOPG[id])return CPOPG[id];var c=CPOP[id],w=c[1]-c[0],d=c[3]-c[2],b=function(k,W,H,D,y,z){return{tag:"headlight",c:k,w:W,h:H,d:D,x:0,y:y,z:z,rx:0,ry:0,rz:0}};
 var side=function(s){var q=b("paint",.018,CPH,d,CPH/2,-d/2);q.x=s*(w/2-.009);return q};
 return CPOPG[id]={p:carGeo([b("paint",w,.022,d,CPH-.011,-d/2),side(1),side(-1)]),
  l:carGeo([b("#0c0d0f",w-.03,CPH-.02,.02,CPH/2-.006,-.022),b("#fff6d8",w-.075,CPH-.052,.014,CPH/2-.004,-.008)])}}
function carPopAdd(g,B,id,col){if(!CPOP[id])return;var c=CPOP[id],G=carPopGeo(id);g.pop=[1,-1].map(function(s){var o=new T.Group(),m=new T.Mesh(G.p,carPaintMat(col));o.add(m);o.add(new T.Mesh(G.l,CARML));g.pm.push(m);o.position.set(s*(c[0]+c[1])/2,0,c[3]);o.visible=false;B.add(o);return{o:o,k:0}});carPop(g,0)}
function carPop(g,k,one){if(!g.pop)return;var c=CPOP[g.car];g.pop.forEach(function(p,i){if(one!=null&&one!==i)return;p.k=k;p.o.visible=k>.02;p.o.position.y=c[5]-CPH-.03+k*(CPH+.02)})}
/* the second lid follows the first a moment later, like the worn vacuum lines of the real thing */
function carPopTick(g,on,dt){var up=on&&isNight()?1:0;g.pop.forEach(function(p,i){var want=up;if(i===1&&g.pop[0].k!==up&&Math.abs(g.pop[0].k-up)>.45)want=p.k;if(p.k!==want)carPop(g,want>p.k?Math.min(want,p.k+dt*2.6):Math.max(want,p.k-dt*2.6),i)})}
(function(){var A0=carAnim;carAnim=function(g,f,i,dt){if(g.pop)carPopTick(g,i===drv||i===-9||MP.on&&typeof peerDriving==="function"&&peerDriving(i),dt||0);return A0(g,f,i,dt)}})();
