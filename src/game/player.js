/* Player model, fleet meshes, walking + driving */
var pl=new T.Group(),legL,legR;sc.add(pl);
box(.7,.9,.4,0xf2a900,0,1.2,0,pl);box(.3,.8,.3,0x2a3a5a,-.2,.4,0,pl);box(.3,.8,.3,0x2a3a5a,.2,.4,0,pl);legL=pl.children[1];legR=pl.children[2];
var hd=new T.Mesh(new T.IcosahedronGeometry(.28,0),mat(0xe0b090));hd.position.set(0,1.9,0);pl.add(hd);box(.6,.18,.6,0xffffff,0,2.15,0,pl);
var tkm=new T.Mesh(new T.CylinderGeometry(.22,.22,.8,6),mat(0x2f7d32));tkm.position.set(0,1.3,-.35);pl.add(tkm);box(.1,.1,1,0x555555,.35,1.3,.6,pl);
function mkFleet(i){var f=CO.fleet[i],g=car(PAINT[f.paint],true),s=TRUCKS[f.t].s;g.scale.set(s[0],s[1],s[2]);g.position.set(f.x,0,f.z);g.rotation.y=f.h;sc.add(g);FL[i]=g}
function clearFleet(){FL.forEach(function(g){sc.remove(g)});FL=[]}
function applyPaint(i){FL[i].pm.forEach(function(m){m.material=mat(PAINT[CO.fleet[i].paint])})}
function nearestTruck(r){var bi=-1,bd=r;CO.fleet.forEach(function(f,i){var d=Math.hypot(pl.position.x-f.x,pl.position.z-f.z);if(d<bd){bd=d;bi=i}});return bi}
function nearM(m,r){return Math.hypot(pl.position.x-m[0],pl.position.z-m[1])<(r||7)}
function actCtx(){if(drv>=0)return "Exit";var best=null,d0=3.4;
 spots.forEach(function(s){var d=Math.hypot(pl.position.x-s.x,pl.position.z-s.z);if(!s.done&&!s.i&&d<d0){d0=d;best=s}});
 if(best)return{s:best,l:"Inspect"};if(nearM(HQM))return "Office";if(nearM(SUPM))return "Shop";if(nearestTruck(4.5)>=0)return "Drive";return null}
function act(){var c=actCtx();if(!c||mode!=="play")return;
 if(c.s){c.s.i=true;toast("🔍 "+c.s.n+": "+PE[c.s.pest].t);return}
 if(c==="Exit"){var f=CO.fleet[drv];tv=0;pl.visible=true;pl.position.set(f.x+Math.cos(f.h)*3,0,f.z-Math.sin(f.h)*3);drv=-1;save();return}
 if(c==="Drive"){logEv("enter truck");drv=nearestTruck(4.5);tv=0;pl.visible=false;return}
 menu(c)}
function moveTick(dt){
 var mx=(keys.d?1:0)-(keys.a?1:0),my=(keys.s?1:0)-(keys.w?1:0);if(joy){mx+=joy.x;my+=joy.y}
 var mg=Math.hypot(mx,my);if(mg>1){mx/=mg;my/=mg;mg=1}
 if(keys.q)cy-=1.8*dt;if(keys.e)cy+=1.8*dt;
 if(drv>=0){var f=CO.fleet[drv],g=FL[drv],thr=-my,max=TRUCKS[f.t].spd;tv+=thr*22*dt;if(Math.abs(thr)<.1)tv*=1-2*dt;tv=Math.max(-6,Math.min(max,tv));
  f.h-=mx*1.7*dt*Math.min(1,Math.abs(tv)/6)*(tv>=0?1:-1);var p={x:f.x+Math.sin(f.h)*tv*dt,z:f.z+Math.cos(f.h)*tv*dt};if(push(p,2.2))tv*=.5;
  f.x=p.x;f.z=p.z;g.position.set(f.x,0,f.z);g.rotation.y=f.h;pl.position.set(f.x,0,f.z);
  dragT-=dt;if(dragT<=0){var df=Math.atan2(Math.sin(f.h+Math.PI-cy),Math.cos(f.h+Math.PI-cy));cy+=df*Math.min(1,3*dt)}return}
 var dx=mx*Math.cos(cy)+my*Math.sin(cy),dz=-mx*Math.sin(cy)+my*Math.cos(cy);
 if(mg>.1){var sp=5.2*dt;pl.position.x+=dx*sp;pl.position.z+=dz*sp;var ty=Math.atan2(dx,dz),df=Math.atan2(Math.sin(ty-pl.rotation.y),Math.cos(ty-pl.rotation.y));pl.rotation.y+=df*Math.min(1,12*dt);tt+=dt*10}
 legL.rotation.x=Math.sin(tt)*.7*mg;legR.rotation.x=-Math.sin(tt)*.7*mg;push(pl.position,.55)}
function camUpd(){var t=pl.position,d=drv>=0?11:7.5,hh=drv>=0?5.5:5;cam.position.set(t.x+Math.sin(cy)*d,hh,t.z+Math.cos(cy)*d);cam.lookAt(t.x,1.5,t.z)}
