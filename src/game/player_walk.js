/* Walking and driving (split from player.js, loads after it) */
function moveTick(dt){if(rideTick())return;
 var mx=(keys.d?1:0)-(keys.a?1:0),my=(keys.s?1:0)-(keys.w?1:0);if(joy){mx+=joy.x;my+=joy.y}if(PADV){mx+=PADV.x;my+=PADV.y}
 var mg=Math.hypot(mx,my);if(mg>1){mx/=mg;my/=mg;mg=1}
 if(keys.q)camTurn(-1.8*dt);if(keys.r)camTurn(1.8*dt);/* + looks right, like dragging right or pushing the right stick right */
 GRIP=typeof gripNow==="function"&&CO?gripNow():1;if(drv>=0){var f=CO.fleet[drv],g=FL[drv],thr=OPT.thrLever&&!(keys.w||keys.s||(PADV&&Math.abs(PADV.y)>.15))?(LEV<0?LEV/.35:LEV):-my,WH=WHI.on&&!keys.w&&!keys.s&&!keys.a&&!keys.d&&!KH.gas&&!KH.brake,max=TRUCKS[f.t].spd*(f.cond<30?.8:1)*(1-.08*Math.min(1,truckKg(drv)/TRUCKS[f.t].kg));/* throttle: how far you push sets the speed you're aiming for (gentle at the start of the stick), so you can creep along or cruise */
  if(WH){thr=WHI.thr;mx=WHI.st}
  if(physOn()){var p=physDrive(dt,f,thr,mx,max);THR=thr}else{
  if(Math.abs(thr)<.08){tv*=1-1.4*dt;if(Math.abs(tv)<.15)tv=0}
  else{var tgt=thr>0?Math.pow(thr,1.6)*max:-Math.pow(-thr,1.6)*6,brk=(tv>.5&&thr<0)||(tv<-.5&&thr>0),acc=(brk?30:(Math.abs(tgt)>Math.abs(tv)?13:9))*Math.max(.35,GRIP);
   tv+=Math.max(-acc*dt,Math.min(acc*dt,tgt-tv))}
  tv=Math.max(-6,Math.min(max,tv));THR=thr;
  f.h-=mx*1.7*dt*Math.min(1,Math.abs(tv)/6)*(tv>=0?1:-1);/* grip: on wet roads, snow and ice the truck keeps sliding the way it was going and turns slowly into the new heading */
  if(DRI!==drv||DRH==null){DRI=drv;DRH=f.h}var dd=Math.atan2(Math.sin(f.h-DRH),Math.cos(f.h-DRH));DRH+=dd*Math.min(1,(1.2+20*GRIP*GRIP)*dt);if(GRIP<.9&&Math.abs(dd)>.18&&Math.abs(tv)>5){tv*=1-Math.min(.5,Math.abs(dd)*.5*dt);if(SKIDT<=0){haptic("light");SKIDT=1.2}}SKIDT-=dt;
  var mh=tv>=0?DRH:f.h,p={x:f.x+Math.sin(mh)*tv*dt,z:f.z+Math.cos(mh)*tv*dt};if(truckPush(f,p)){if(Math.abs(tv)>8){haptic("light");f.cond=Math.max(0,f.cond-.5);SFX.play("thunk");spillCheck(drv,Math.abs(tv))}tv*=.5}}
  f.odo=(f.odo||0)+Math.abs(tv)*dt;f.x=p.x;f.z=p.z;g.position.set(f.x,0,f.z);g.rotation.y=f.h;if(typeof feelTick==="function")feelTick(dt,drv,f,g);pl.position.set(f.x,0,f.z);SFX.engine(tv,true);
  dragT-=dt;if(dragT<=0){var df=Math.atan2(Math.sin(f.h+Math.PI-cy),Math.cos(f.h+Math.PI-cy));cy+=df*Math.min(1,3*dt)}return}
 var dx=mx*Math.cos(cy)+my*Math.sin(cy),dz=-mx*Math.sin(cy)+my*Math.cos(cy);
 if(mg>.1){var sp=5.2*(1+wornSum("spd"))*toolSpeed()*dt;pl.position.x+=dx*sp;pl.position.z+=dz*sp;var ty=Math.atan2(dx,dz),df=Math.atan2(Math.sin(ty-pl.rotation.y),Math.cos(ty-pl.rotation.y));pl.rotation.y+=df*Math.min(1,12*dt);tt+=dt*10}
 legL.rotation.x=Math.sin(tt)*.7*mg;legR.rotation.x=-Math.sin(tt)*.7*mg;push(pl.position,.55)}
var THR=0;
