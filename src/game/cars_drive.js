/* Driving (split from cars.js, loads after it) */
/* ---------- driving ---------- */
var CARR={i:-1,g:1,rpm:900,sh:0,b:0,ax:0,thr:0,spin:0};
function carOn(){return drv>=0&&CO&&CO.fleet[drv]&&isCar(CO.fleet[drv].t)?CO.fleet[drv]:null}
function carGear(f,S,vF,thr,h){var c=CARS[f.t],G=c.gearbox.gears,E=c.engine,k=S.fin/S.r*9.549,vr=Math.abs(vF)*S.q,Q=CARR,me=drv+f.t;if(Q.i!==me||!(Q.g<=G.length)||!isFinite(Q.rpm)){Q.i=me;Q.g=1;Q.sh=0;Q.b=0;Q.ax=0;Q.rpm=E.idleRpm}
 if(Q.sh>0)Q.sh-=h;else{var up=E.redlineRpm*(thr>.7?.97:.45+.35*Math.max(0,thr)),dn=E.redlineRpm*(thr>.7?.52:.24);
  /* flat out: change up as soon as the next gear pulls harder */
  var pull=function(j){var q=vr*k*G[j-1];return q>E.redlineRpm?0:carTq(f,q)*G[j-1]};if(thr>.7&&Q.g<G.length&&vr*k*G[Q.g-1]>E.hpRpm*.9&&pull(Q.g+1)>pull(Q.g))up=0;if(thr>.7&&Q.g>1&&pull(Q.g-1)>pull(Q.g)*1.04)dn=1e9;
  if(Q.g<G.length&&vr*k*G[Q.g-1]>up){Q.g++;Q.sh=c.gearbox.type==="auto"?.07:.14;Q.new=1}else if(Q.g>1&&vr*k*G[Q.g-1]<dn&&vr*k*G[Q.g-2]<E.redlineRpm*.9){Q.g--;Q.sh=.08;Q.new=1}}
 var n=vr*k*G[Q.g-1],lo=thr>.1?E.idleRpm+(E.torqueRpm*.8-E.idleRpm)*Math.min(1,thr):E.idleRpm,tg=Math.max(lo*(Q.g===1?1:.6),n,E.idleRpm)*(1+Q.spin*.35);tg=Math.min(E.redlineRpm,tg);Q.rpm+=(tg-Q.rpm)*Math.min(1,(tg<Q.rpm?14:18)*h);return G[Q.g-1]}
function carStep(h,f,thr,st){var S=carSpec(f),c=CARS[f.t],m=TB.mk,g=9.8,mu=tireMu()*S.mu*(DRSURF<.9||GRIP<.9?S.dirt:1),fw=TB.getWorldVector(PV(0,1)),rt=PV(fw.y,-fw.x),v=TB.getLinearVelocity(),vF=v.x*fw.x+v.y*fw.y,vL=v.x*rt.x+v.y*rt.y,sp=Math.abs(vF),Q=CARR;
 var easy=OPT&&OPT.drive==="easy",slide=Math.min(1,Math.abs(Math.atan2(vL,sp+.5))*2);STEER+=(st*S.lock/(1+sp/(easy?26:17)*(1-.5*slide))-STEER)*Math.min(1,11*h);
 var cs=Math.cos(STEER),sn=Math.sin(STEER),fd=PV(fw.x*cs-fw.y*sn,fw.x*sn+fw.y*cs),fl=PV(fd.y,-fd.x);
 /* engine: torque through the gears to the driven wheels, minus wind and rolling drag */
 var ratio=carGear(f,S,vF,thr,h),K=CACC*S.H.accel*(1+2.4*Math.min(1,sp/S.top))/* the game's roads are short, so cars get through their gears faster than real ones */,vr=sp*S.q,D0=.5*CAIR*S.A*vr*vr+(sp>.3?m*g*CROLL:0),Fe=0,Fb=0,top=S.top*(f.cond<30?.8:1);
 if(thr>=.08&&vF>-.6){var nos=carNosTick(f,thr,h);if(nos)top+=1.4;var tgt=Math.pow(thr,1.6)*top,err=tgt-vF,want=Math.max(0,Math.min(1,err*1.1));
  Q.b+=((want>.3?1:0)-Q.b)*Math.min(1,S.lag*h*(want>.3?1:2.5));var F=(carTq(f,Q.rpm)+nos)*1.3558*ratio*S.fin*(1-S.ld)/S.r*(carBoosted(c)?.72+.28*Q.b:1)*(f.cond<30?.8:1)*(Q.sh>0?.12:1);
  Fe=Math.max(0,(F-D0)*K+D0*1.4)*want;if(err<0)Fb=Math.min(-err*m*2,m*4);if(S.kn>0&&thr>.6)f.cond=Math.max(0,f.cond-S.kn*h*.05)}
 else if(thr<=-.08){if(vF>.6)Fb=m*S.brk*Math.min(1,-thr*1.2);else{var t2=-Math.pow(-thr,1.6)*5-vF;Fe=Math.max(-m*5,Math.min(0,t2*m*3))}Q.b*=1-3*h}
 else{Fb=sp>.2?m*(sp>3?.9:3):0;Q.b*=1-3*h}
 /* a turbo sighs when you lift off the gas */
 if(carBoosted(c)&&c.engine.intake==="turbo"&&Q.thr>.55&&thr<.2&&Q.bk>.55){SFX.blow&&SFX.blow(Q.bk);Q.bk=0}if(thr>=.2)Q.bk=Q.b;Q.thr+=(thr-Q.thr)*Math.min(1,10*h);
 var drag=D0*1.4*Math.sign(vF);
 /* weight moves to the back when you speed up and to the front when you brake */
 var wt=Math.max(-.22,Math.min(.22,Q.ax*.46/S.wb/g)),Nf=m*g*(S.wf-wt),Nr=m*g*(1-S.wf+wt),mf=mu*S.gf*Nf,mr=mu*S.gr*Nr,sg=-Math.sign(vF);
 var xf=0,xr=0;if(c.drive==="fwd")xf=Fe;else if(c.drive==="awd"){xf=Fe*.42;xr=Fe*.58}else xr=Fe;if(Fb){xf+=sg*Fb*S.bias;xr+=sg*Fb*(1-S.bias)}
 var dF=mf*S.lsd*S.lng,dR=mr*S.lsd*S.lng,cap=physAssist()&&!HB?.75:0;if(cap){xf=Math.max(-mf*cap,Math.min(mf*cap,xf));xr=Math.max(-mr*cap,Math.min(mr*cap,xr))}
 function tire(x,mx,lim){var s=0;if(Math.abs(x)>lim){s=Math.min(1,(Math.abs(x)-lim)/lim);x=Math.sign(x)*lim*(1-.1*s)}return{x:x,s:s,l:Math.max(mx*(s?.5-.12*s:.35),Math.sqrt(Math.max(0,mx*mx-x*x))*(s?.62:1))}}
 var tf=tire(xf,mf,Fb?mf*S.lng:dF),tr=tire(xr,mr,Fb?mr*S.lng:dR);if(HB){tr.x=tr.x*(1-.5*HBA)-Math.sign(vF)*Math.min(mr*.3*HBA,sp*m*2);tr.l*=1-.74*HBA}
 Q.spin+=((Fe>0?(c.drive==="fwd"?tf.s:tr.s):0)-Q.spin)*Math.min(1,8*h);
 var lf=S.wb*(1-S.wf),lr=S.wb*S.wf,pf=TB.getWorldPoint(PV(0,lf)),pr=TB.getWorldPoint(PV(0,-lr)),vf=TB.getLinearVelocityFromWorldPoint(pf),v2=TB.getLinearVelocityFromWorldPoint(pr);
 var nf=-(vf.x*fl.x+vf.y*fl.y)*m*S.wf/h*.8,nr=-(v2.x*rt.x+v2.y*rt.y)*m*(1-S.wf)/h*.8,slip=Math.abs(nr)>tr.l*1.02;nf=Math.max(-tf.l,Math.min(tf.l,nf));nr=Math.max(-tr.l,Math.min(tr.l,nr));
 TB.applyForce(PV(fl.x*nf+fd.x*tf.x,fl.y*nf+fd.y*tf.x),pf,true);TB.applyForce(PV(rt.x*nr+fw.x*tr.x,rt.y*nr+fw.y*tr.x),pr,true);TB.applyForceToCenter(PV(-fw.x*drag,-fw.y*drag),true);
 Q.ax+=(((tf.x+tr.x)-drag)/m-Q.ax)*Math.min(1,7*h);return{bk:thr<-.08&&vF>.6?1:HB?HBA*.6:0,slipR:slip&&sp>4,vF:vF,vL:vL,pr:pr,rt:rt}}
(function(){var T0=tireStep;tireStep=function(h,f,thr,st,max){return isCar(f.t)?carStep(h,f,thr,st):T0(h,f,thr,st,max)};
 var M0=truckMass;truckMass=function(i){var f=CO.fleet[i];return isCar(f.t)?carSpec(f).kg+75+(typeof truckKg==="function"?truckKg(i):0):M0(i)};
 var L0=truckLb;truckLb=function(k){return isCar(k)?CARS[k].weightLb:L0(k)};
 var E0=engRpm;engRpm=function(sp){var f=typeof carOn==="function"&&carOn();if(!f)return E0(sp);var c=CARS[f.t],n=+(c.engine.layout.match(/\d+/)||[4])[0],s=CARR.new;CARR.new=0;return{f:Math.max(24,CARR.rpm/60*n/2*(n>6?.62:.86)),sh:!!s}};
 var W0=truckWorth;truckWorth=function(f){return W0(f)+(isCar(f.t)?Math.round(carParts(f)*.5):0)};
 var H0=haulOnly;haulOnly=function(f){return H0(f)||!!(f&&isCar(f.t))};
 var B0=truckLabel;truckLabel=function(f,i){return B0(f,i).replace(isCar(f.t)?"(hauling only)":"\u0000","(sports car: no jobs)")};
 var P0=pullOK;pullOK=function(k,tk){return !isCar(k)&&P0(k,tk)};
 var D0=bedLbs;bedLbs=function(f){return isCar(f.t)?0:D0(f)};
 var C0=tuneCost;tuneCost=function(f){return isCar(f.t)?Math.round((100-f.cond)*CARS[f.t].price*.00002+250):C0(f)};
 var R0=probCost;probCost=function(f){return R0(f)*(isCar(f.t)?20:1)};
 var G0=logoDecal;logoDecal=function(g,k){if(!isCar(k))return G0.apply(this,arguments)};
 var N0=ensure;ensure=function(s){var r=N0.apply(this,arguments);if(s&&s.fleet)s.fleet.forEach(function(f){if(isCar(f.t)){carX(f);if(CARS[f.t].fixed)f.paint=f.paint||0}});return r};
 var T1=paintTruck;paintTruck=function(i){var f=CO.fleet[i];if(f&&isCar(f.t)&&CARS[f.t].fixed){toast("🎨 The "+CARS[f.t].name+" only comes in its own color");SFX.play("buzz");return}return T1.apply(this,arguments)}})();
