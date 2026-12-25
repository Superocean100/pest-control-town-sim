/* Spray tanks and hoses (split from truckgear.js, loads after it) */
/* ---------- spray tanks and hoses ---------- */
var HOSE=null,HOSEL=null,HOSEW=0,HOSETIP=0;
function tankName(f,j){var t=f.tanks[j];return "Tank "+(j+1)+" ("+tankCaps(f)[j]+" gal)"+(t.k&&t.g>0?": "+PRs[t.k].n+" mix, "+Math.round(t.g)+" gal":": empty")}
/* liquid products you can mix from here: hotbar, pockets, this truck, and the storage room if you're at it */
function mixSrc(ti){var a=["hot","pk","tr"+ti];if(atStorage())a.push("st");return a}
function mixOpts(ti){var have={};mixSrc(ti).forEach(function(a){invArr(a).slice(0,invCap(a)).forEach(function(s){if(s&&!s.t&&PRs[s.k].form==="liquid")have[s.k]=(have[s.k]||0)+s.u})});return have}
/* 1 jug of concentrate makes 25 gallons of spray mix */
var MIXG=25;
function mixTank(ti,j,k,jugs){var f=CO.fleet[ti],t=f.tanks[j],cap=tankCaps(f)[j];if(!t||!PRs[k])return;if(coopGuest()){toast("Only the host can mix tanks in co-op");return}
 if(t.k&&t.k!==k&&t.g>0){toast("That tank has a different mix in it. Drain it first.");return}
 var room=Math.floor((cap-t.g)/MIXG);jugs=Math.min(jugs,room);if(jugs<1){toast("That tank is full");return}
 var kgRoom=truckRoomKg(ti);jugs=Math.min(jugs,Math.floor((kgRoom+jugs*FORMKG.liquid)/(MIXG*GALKG)));if(jugs<1){toast("Too heavy: this truck is at its load limit");return}
 var need=jugs*PRs[k].size,have=mixOpts(ti)[k]||0;if(have<need){jugs=Math.floor(have/PRs[k].size);need=jugs*PRs[k].size}if(jugs<1){toast("You need a full jug of "+PRs[k].n+" for each 25 gallons");return}
 useFrom(mixSrc(ti),k,need);t.k=k;t.g+=jugs*MIXG;SFX.play("pour");haptic("light");toast("🛢️ Mixed "+jugs*MIXG+" gal of "+PRs[k].n+" in tank "+(j+1));logEv("mix "+k+" "+jugs+" tank "+j);rebar();save();menu("Inventory")}
function drainTank(ti,j){var t=CO.fleet[ti].tanks[j];if(!t||!t.g)return;if(!confirm("Drain and rinse tank "+(j+1)+"? The "+Math.round(t.g)+" gallons of mix are lost."))return;t.g=0;t.k=null;SFX.play("pour");save();menu("Inventory")}
function grabHose(ti,j){var f=CO.fleet[ti],t=f.tanks[j];if(skidOf(f)&&SKIDS[skidOf(f)].rig){toast("❄️ A de-icer rig sprays from its rear boom: drive over plowed pavement");return}if(!t||!t.g){toast("Mix something in that tank first");return}HOSE={ti:ti,j:j};HOSETIP=0;SFX.play("click");(function(){var c=near&&near.c?near.c:(spots.find(function(s){return !s.done})||{}).c;if(c){var g=custGal(c);if(g>0)setTimeout(function(){toast("🛢️ About "+g+" gal of mix left to spray at this stop · "+NOZZLES[noz()].e+" "+NOZZLES[noz()].n+" tip")},900)}})();haptic("light");logEv("grab hose "+ti+"/"+j);
 resume();toast("🚿 Hose from tank "+(j+1)+": "+PRs[t.k].n+". Hold TREAT to spray. Up to "+TRUCKS[f.t].hose+" m from the truck. Walk lawns in stripes: each pass sprays a 6 ft swath.")}
function reelIn(q){if(!HOSE)return;HOSE=null;if(HOSEL){sc.remove(HOSEL);HOSEL=null}if(!q){SFX.play("click");toast("🧵 Hose reeled in")}rebar()}
function hoseTank(){if(!HOSE||HOSE.haul)return null;var f=CO.fleet[HOSE.ti];return f&&f.tanks?f.tanks[HOSE.j]:null}
function hoseReelPt(){var f=CO.fleet[HOSE.ti],g=FL[HOSE.ti];if(!g)return null;if(HOSE.haul){var L=TRUCKS[f.t].m.L+5;return new T.Vector3(f.x-Math.sin(f.h)*L/2,1,f.z-Math.cos(f.h)*L/2)}var r=g.reels[Math.min(HOSE.j,g.reels.length-1)]||new T.Vector3(0,1,-TRUCKS[f.t].m.L/2);var v=r.clone();v.applyAxisAngle(new T.Vector3(0,1,0),f.h);v.x+=f.x;v.z+=f.z;return v}
function hoseTick(dt){if(!HOSE)return;var f=CO.fleet[HOSE.ti];if(!f||drv>=0||mode!=="play"&&mode!=="menu"){reelIn(1);return}
 var a=hoseReelPt();if(!a){reelIn(1);return}var len=HOSE.haul&&haulT(f)?haulHose(haulT(f)):TRUCKS[f.t].hose||30,dx=pl.position.x-a.x,dz=pl.position.z-a.z,d=Math.hypot(dx,dz);
 if(d>len){pl.position.x=a.x+dx/d*len;pl.position.z=a.z+dz/d*len;HOSEW-=dt;if(HOSEW<=0){toast("🧵 That's all the hose there is ("+len+" m)");HOSEW=4}}
 /* draw the hose sagging along the ground */
 var ry=pl.rotation.y,hx=pl.position.x+Math.sin(ry)*.45+Math.cos(ry)*.3,hz=pl.position.z+Math.cos(ry)*.45-Math.sin(ry)*.3,n=24,pts=[];
 for(var i=0;i<=n;i++){var u=i/n,y=(1-u)*a.y+u*1.05;y=Math.max(.04,y-Math.sin(u*Math.PI)*Math.min(a.y,1.2));pts.push(a.x+(hx-a.x)*u,y,a.z+(hz-a.z)*u)}
 if(!HOSEL){HOSEL=new T.Group();HOSEL.segs=[];var hm=new T.MeshLambertMaterial({color:0x2f9d4a});if(!CYLG)CYLG=new T.CylinderGeometry(1,1,1,14);
  for(var q=0;q<n;q++){var sm=new T.Mesh(CYLG,hm);HOSEL.add(sm);HOSEL.segs.push(sm)}sc.add(HOSEL)}
 var up=new T.Vector3(0,1,0),A=new T.Vector3(),Bv=new T.Vector3(),D=new T.Vector3();
 for(var j=0;j<n;j++){A.set(pts[j*3],pts[j*3+1],pts[j*3+2]);Bv.set(pts[j*3+3],pts[j*3+4],pts[j*3+5]);D.subVectors(Bv,A);var ln=D.length()||.001,sm=HOSEL.segs[j];
  sm.position.copy(A).addScaledVector(D,.5);sm.scale.set(.045,ln,.045);sm.quaternion.setFromUnitVectors(up,D.divideScalar(ln))}}

