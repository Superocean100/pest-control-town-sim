/* Trailers and towed trucks as real bodies, joined to the truck by a pin. Loaded after carhaul.js.
   The trailer has its own weight, load and tires: it tracks inside on turns, pushes the truck when you brake, can jackknife,
   and backs up the way a real one does. Part-full tankers surge and slosh; baffles calm the front-to-back surge.
   Numbers: mix is 8.5 lb (3.86 kg) a gallon; trailers over 1,400 kg have their own brakes, tuned so an 80,000 lb rig needs
   about 250 ft from 60 mph (the US limit for loaded tractors); 15% of the weight rests on a ball hitch, 30% on a fifth wheel. */
var TRB=null,TRJ=null,TRK="",TNG=0,TRSP=null,TSX=0,TSY=0,TVX=0,TVZ=0,TVY=0,JKN=0,MIXKG=3.86;
function trlKg(f){var q=f.trl&&TRAILERS[f.trl.t],k=0;if(!q)return 0;
 if(q.cars)return q.cars*(q.cars>3?950:620)+carsLb(f)/2.205;if(q.gal)return 1900+q.gal*.62+tnkGal(f)*MIXKG;if(q.tank)return 350+q.tank*.7+(f.trl.g||0)*4.5;
 k={util:320,land:750,enc:1100,dump:1500,chip:1700}[f.trl.t]||700;return k+(f.dl||0)/2.205+((f.trl.mow||[]).length)*280}
/* length from the pin back, distance to the axles, width, weight, share of the weight on the truck */
function trlSpec(f){var j,M,q;if(f.tow){j=byUid(f.tow);if(j<0)return null;M=TRUCKS[CO.fleet[j].t].m;return{L:M.L,ax:M.L*.8,W:M.W,kg:truckLb(CO.fleet[j].t)/2.205,tw:.4,lim:.95}}
 q=f.trl&&TRAILERS[f.trl.t];if(!q)return null;var kg=trlKg(f),L;if(q.cars){var D=DECK[q.cars];return{L:D.L,ax:D.ax,W:2.4,kg:kg,tw:q.cars>2?.3:.14,lim:q.cars>2?1.5:1.25,br:1}}
 if(q.gal)return{L:q.len,ax:q.len-1.5,W:2.4,kg:kg,tw:.32,lim:1.5,br:1};
 L=q.tank?(q.tank>=1200?5:q.tank>=600?4.2:3.4):f.trl.t==="util"?2.4:f.trl.t==="land"?3.6:4.2;return{L:L+.25,ax:L/2+.25,W:2,kg:kg,tw:.14,lim:1.25,br:kg>1400?1:0}}
function camLen(i){var s=CO.fleet[i]&&trlSpec(CO.fleet[i]);return TRUCKS[CO.fleet[i].t].m.L+(s?Math.min(5,Math.max(0,s.L-4)*.3):0)}
function camUp(i){var s=CO.fleet[i]&&trlSpec(CO.fleet[i]);return s?Math.max(0,s.L-4)*.13:0}
function trlDrop(){if(TRB&&PW)PW.destroyBody(TRB);TRB=null;TRJ=null;TRK="";TNG=0;TSX=TSY=0}
/* yaw kept on the truck's model (g.axl = where the axles are), used when nobody here is driving it */
function trlYaw(i,g,f){var s=trlSpec(f);if(!s)return{x:g.position.x,z:g.position.z,y:g.rotation.y,r:0};if(TRB&&TBI===i&&drv===i){var y=-TRB.getAngle(),hz=hitchZ(f),x=g.position.x+Math.sin(g.rotation.y)*hz,z=g.position.z+Math.cos(g.rotation.y)*hz,r=Math.atan2(Math.sin(y-g.rotation.y),Math.cos(y-g.rotation.y));g.axl=[x-Math.sin(y)*s.ax,z-Math.cos(y)*s.ax,s.ax];return{x:x,z:z,y:y,r:r}}return hitchYaw(g,f,s.ax)}
function trlBody(f){var s=OPT.sway===false||OPT.sway===0?null:trlSpec(f);if(!s||!TB){if(TRB)trlDrop();return}var key=TBK+"|"+(f.tow?"w"+f.tow:f.trl.t);
 if(!TRB||TRK!==key){trlDrop();TRK=key;var g=FL[drv],H=hitchYaw(g,f,s.ax),hz=hitchZ(f),hp=TB.getWorldPoint(PV(0,hz)),y=f.h+H.r;
  TRB=PW.createBody({type:"dynamic",position:PV(hp.x-Math.sin(y)*s.L/2,hp.y-Math.cos(y)*s.L/2),angle:-y,linearDamping:.01,angularDamping:.25,bullet:true});
  TRB.createFixture(planck.Box(s.W/2,s.L/2-.15),{density:1,friction:.3,restitution:.05,filterCategoryBits:1,filterMaskBits:0xffff});TRB.mk=0;trlMass(s);TRB.setLinearVelocity(TB.getLinearVelocity());
  TRJ=PW.createJoint(planck.RevoluteJoint({enableLimit:true,lowerAngle:-s.lim,upperAngle:s.lim,collideConnected:false,localAnchorA:PV(0,hz),localAnchorB:PV(0,s.L/2),referenceAngle:0},TB,TRB));var v=TRB.getLinearVelocity();TVX=v.x;TVZ=v.y}
 else if(Math.abs(TRB.mk-s.kg)>s.kg*.03)trlMass(s);TRSP=s;TNG=s.kg*s.tw*9.8*.6}
function trlMass(s){TRB.mk=s.kg;TRB.setMassData({mass:s.kg,center:PV(0,0),I:s.kg*(s.L*s.L+s.W*s.W)/12})}
/* the truck was moved by something else: keep the trailer on its pin */
function trlFollow(ex){if(!TRB||!TRSP)return;var f=CO.fleet[TBI],hp=TB.getWorldPoint(PV(0,hitchZ(f))),a=TRB.getAngle(),rel;if(ex>6){a=TB.getAngle()}rel=Math.atan2(Math.sin(a-TB.getAngle()),Math.cos(a-TB.getAngle()));a=TB.getAngle()+Math.max(-TRSP.lim,Math.min(TRSP.lim,rel));
 TRB.setTransform(PV(hp.x+Math.sin(a)*TRSP.L/2,hp.y-Math.cos(a)*TRSP.L/2),a);if(ex>3||tv===0){TRB.setLinearVelocity(PV(0,0));TRB.setAngularVelocity(0)}}
function trlSlow(k){if(!TRB)return;var v=TRB.getLinearVelocity();TRB.setLinearVelocity(PV(v.x*k,v.y*k))}
function trlStep(h,f,r){if(!TRB||!TRSP)return;var s=TRSP,m=s.kg,mu=tireMu()*.9,N=m*9.8*(1-s.tw),fw=TRB.getWorldVector(PV(0,1)),rt=PV(fw.y,-fw.x),p=TRB.getWorldPoint(PV(0,s.L/2-s.ax)),v=TRB.getLinearVelocityFromWorldPoint(p),vF=v.x*fw.x+v.y*fw.y,vL=v.x*rt.x+v.y*rt.y;
 /* the axles: roll freely, brake with the truck, and hold the road sideways until the tires let go */
 var c=TRB.getLinearVelocity(),d=s.L/2,I=m*(s.L*s.L+s.W*s.W)/12+m*d*d,mE=I/(s.ax*s.ax),Fx=-Math.sign(vF)*Math.min(Math.abs(vF)*m/h*.5,N*.012+(s.br?r.bk*m*2.6:0)),cap=mu*N,Fy=Math.max(-cap,Math.min(cap,-vL*mE/h*.8));
 Fx-=vF*Math.abs(vF)*m*.0004;TRB.applyForce(PV(fw.x*Fx+rt.x*Fy,fw.y*Fx+rt.y*Fy),p,true);
 if(OPT.hills&&typeof gH==="function"){var q=TRB.getPosition(),sl=(gH(q.x+fw.x*3,q.y+fw.y*3)-gH(q.x-fw.x*3,q.y-fw.y*3))/6;if(isFinite(sl)&&Math.abs(sl)>.004){sl=Math.max(-.3,Math.min(.3,sl));TRB.applyForceToCenter(PV(-fw.x*m*9.8*sl,-fw.y*m*9.8*sl),true)}}
 /* liquid: worst when a compartment is about half full, none when full or empty */
 var tk=f.trl&&f.trl.tk,ax=(c.x-TVX)/h,az=(c.y-TVZ)/h;TVX=c.x;TVZ=c.y;if(OPT.slosh&&tk&&!f.tow){var T0=TRAILERS[f.trl.t],cc=T0.gal/T0.cmp,mv=0;tk.forEach(function(t){var u=t.g/cc;mv+=4*u*(1-u)*t.g*MIXKG});if(mv>50){
   var aF=Math.max(-9,Math.min(9,ax*fw.x+az*fw.y)),aL=Math.max(-9,Math.min(9,ax*rt.x+az*rt.y));TSX+=(-aF*.8-TSX*4)*h;TSX*=1-1.1*h;TSY+=(-aL*.8-TSY*5)*h;TSY*=1-1.3*h;var X=Math.max(-1.2,Math.min(1.2,TSX)),Y=Math.max(-1.2,Math.min(1.2,TSY));
   TRB.applyForceToCenter(PV((fw.x*X*.9+rt.x*Y*1.2)*mv,(fw.y*X*.9+rt.y*Y*1.2)*mv),true)}else TSX=TSY=0}}
function trlAfter(){if(!TRB||!TRJ||!TRSP)return;var r=Math.abs(TRJ.getJointAngle());if(r>TRSP.lim-.12){if(!JKN){JKN=1;toast("⚠️ Jackknifed! Pull forward to straighten the trailer.");haptic("medium");SFX.play("thunk")}}else if(r<.7)JKN=0}
/* parked trailers and towed trucks are solid, like parked trucks */
function trlStatics(x,z){if(!OPT.parkSolid||!CO||!CO.fleet)return;CO.fleet.forEach(function(q,j){if(j===drv||q.on!=null||typeof RIDE!=="undefined"&&j===RIDE)return;var g=FL[j];if(!g||!g.axl||Math.abs(q.x-x)>60||Math.abs(q.z-z)>60)return;var s=trlSpec(q);if(!s)return;
 var hz=hitchZ(q),hx=q.x+Math.sin(q.h)*hz,hy=q.z+Math.cos(q.h)*hz,y=Math.atan2(hx-g.axl[0],hy-g.axl[1]),cx=hx-Math.sin(y)*s.L/2,cz=hy-Math.cos(y)*s.L/2,key="t"+j,e=PHSC[key];
 if(e&&(Math.abs(e.x-cx)>.08||Math.abs(e.z-cz)>.08||Math.abs(e.h-y)>.02)){PW.destroyBody(e.b);e=null;delete PHSC[key]}if(e){e.s=PST;return}
 var b=PW.createBody({position:PV(cx,cz),angle:-y});b.createFixture(planck.Box(s.W/2,s.L/2-.4),{friction:.4,restitution:.1,filterCategoryBits:2,filterMaskBits:0xffff});PHSC[key]={b:b,s:PST,x:cx,z:cz,h:y}})}
