/* Treating a spot (split from jobs.js, loads after it) */
/* ---- per-frame hotspot logic ---- */
/* Pick the hotspot you're working on: nearest, but prefer one your selected product treats, and single spots over area rings */
function nearSpot(){var best=null,bd=99;if(drv>=0||jobsClosed())return null;var hk=curK();spots.forEach(function(s){if(s.done||(s.it.fl||0)!==PFL)return;if(PE[s.p].after&&spots.some(function(q){return q.c===s.c&&q.p===PE[s.p].after&&!q.done}))return;var d=Math.hypot(pl.position.x-s.x,pl.position.z-s.z),
  r=HOSE?(PE[s.p].svc==="tree"?7:4.5):s.zone?3.1:3.4;
  /* lawn-wide jobs: anywhere on that lawn counts */
  if(isSwath(s)){var R0=lawnRect(s);if(Math.abs(pl.position.x-R0.x)<R0.w/2+.6&&Math.abs(pl.position.z-R0.z)<R0.d/2+.6)d=Math.min(d,2.9);else if(d>=r)return}else if(isBorder(s)){var bd0=borderPt(s);if(bd0<1.9)d=Math.min(d,bd0+.6);else if(d>=r)return}else if(d>=r)return;
 var tw=toolOf(held()),sc2=d+(s.zone?1.2:0)-(s.i&&hk&&PE[s.p].ok[hk]?2.5:0)-(tw&&tw.w&&(PE[s.p].task===tw.w||tw.also&&tw.also.indexOf(PE[s.p].task)>=0)?3:0);if(sc2<bd){bd=sc2;best=s}});return best}
/* what you're spraying with: the hose's tank mix, or the product in your hand */
function curK(){if(HOSE){var t=hoseTank();return t&&t.g>0?t.k:null}return heldP()}
/* how fast your setup treats this spot: equipment, clothes and the off-hand tool all help */
function speedMul(k,sp){var p=PRs[k],P=PE[sp.p],m=1+.4*CO.eq.pow,w=CO.wear,o=offTool();m*=1+gearSp(p.form,sp);
 if(CO.eq.hose&&sp.zone&&(P.svc==="lawn"||P.svc==="rock"))m*=1.3;
 var hb=CLOTH[w.head].bonus;if(hb&&hb[sp.p])m*=1+hb[sp.p];var hf=CLOTH[w.head].fx;if(hf&&hf[p.form])m*=1+hf[p.form];
 if(CLOTH[w.feet].lawn&&(P.lawn||P.rock||sp.zone&&(P.svc==="lawn"||P.svc==="rock")))m*=1+CLOTH[w.feet].lawn;
 if(o==="meter"&&/termite|carpant|drywood|powderpost/.test(sp.p))m*=1.3;
 if(o==="uv"&&/scorpion|spider|cricket/.test(sp.p))m*=1.3;
 if(o==="pole"&&(/wasp|hornet|carpbee/.test(sp.p)||P.svc==="bird"))m*=1.3;
 if(o==="snare"&&P.svc==="wild")m*=1.3;return m*gearMul(k,sp)}
var SWTIP=0;function jobTick(dt){
 spots.forEach(function(s){if(s.g)s.g.visible=(s.it.fl||0)===PFL||s.done});hoseTick(dt);hoseHud(dt);dropsTick(dt);near=nearSpot();var did=false,hold=treat||keys[" "]||PADT,hs=held(),hk=curK(),tk=hoseTank();lastW-=dt;
 if(HOSE&&hold&&(!tk||tk.g<=0)&&lastW<=0){toast("🛢️ This tank is empty. Mix more at the truck (📦 Inventory next to it).");lastW=2}
 if(near&&hold){var cu=custById(near.c);
  if(PE[near.p].task){landTreat(near,cu,dt)}
  else if(!near.i){if(lastW<=0){toast("Inspect it first (tap INSPECT)");lastW=1.6}}
  else if(!hk){if(HOSE){}else if(lastW<=0){toast(hs?"That's a tool. Pick a product on your hotbar.":"Your hand is empty. Tap a product on your hotbar.");lastW=1.6}}
  else{var p=PRs[hk],ok=PE[near.p].ok[hk];
   {var sw=isSwath(near);did=true;if(!sw)pl.rotation.y=Math.atan2(near.x-pl.position.x,near.z-pl.position.z);
    var p0=near.prog||0,nr0=near;SWADD=0;
    if(HOSE){}
    else{hs.u=Math.max(0,hs.u-p.r*dt);if(hs.u<=0){CO.inv.hot[CO.hand]=null;toast("🫙 "+p.n+" is used up");SFX.play("buzz");rebar()}}
    if(ok&&tooCold(hk)){did=false;if(lastW<=0){toast("🥶 "+p.n+" doesn't work at "+CO.temp+"°F. Use calcium or magnesium chloride.");SFX.play("buzz");lastW=2}}
    else if(ok&&sw){var cov=swathPaint(near,hk,dt);near.prog=cov/SWNEED;near.idle=0;if(!SWTIP){SWTIP=1;toast("🟩 Walk the lawn in stripes: each pass covers a "+(HOSE?"6":swathWidth(hk)>2?"8":"4")+" ft swath. Covered: watch the job bar.")}if(near.prog>=1){swathClear(near);clearSpot(near,hk)}}
    else if(ok){near.prog+=dt/(ok*near.hp)*speedMul(hk,near)*(HOSE?1.5:1)*(HOSE||p.form==="liquid"?nozSpd(near):1);near.idle=0;near.scat=1;if(p.ns&&near.lawn)near.ns=1;if(near.prog>=1)clearSpot(near,hk)}
    else{if(lastW<=0){logEv("WRONG product "+hk+" on "+near.p);toast("✋ "+p.n+" doesn't work on "+PE[near.p].n.toLowerCase()+"."+(pestKnown(near.p)?" Check its page in 📄 Labels.":" Try another product."));SFX.play("buzz");haptic("warn");lastW=1.6;
     if(!near.wc&&cu){near.wc=1;if(coopGuest())mpCall("mpWrong",[cu.id]);else{cu.wrong++;cu.sat=Math.max(0,cu.sat-4)}}}}
    if(HOSE&&tk&&did){var gu=ok?hoseUse(sw,SWADD,(nr0.prog||0)-p0,nr0):.3*dt;tk.g=Math.max(0,tk.g-gu);if(tk.g<=0){toast("🛢️ Tank "+(HOSE.j+1)+" is empty");SFX.play("buzz")}}}}}
 else if(hold&&drv<0&&lastW<=0){toast("Walk up to a glowing hotspot to treat it");lastW=2}
 SFX.spray(did,did?(HOSE?"spray":PRs[hk].fx):null);if(did)emit(HOSE?Object.assign({},PRs[hk],{fx:"spray"}):PRs[hk],near&&!isSwath(near)?near:null,dt);
 partTick(dt);
 spots.forEach(function(s,i){if(s.done)return;var P=PE[s.p];s.idle+=dt;
  if(s.zone){s.m.material.opacity=.4+.2*Math.sin(tt*.6+i);s.m.scale.setScalar(1-s.prog*.3)}else s.m.material.opacity=.25+.15*Math.sin(tt*.6+i);
  /* progress fades back if you stop treating */
  if(s.idle>3&&s.prog>0&&!s.zone)s.prog=Math.max(0,s.prog-.05*dt);
  /* wanderers: follow them! they scatter faster when sprayed */
  if(P.mob&&!s.zone){s.turn-=dt;if(s.turn<=0){var a=Math.random()*6.28;s.vx=Math.cos(a);s.vz=Math.sin(a);s.turn=1+Math.random()*2}
   var dx=s.x-s.ox,dz=s.z-s.oz,dd=Math.hypot(dx,dz);if(dd>3){s.vx=-dx/dd;s.vz=-dz/dd}var sp=(s.scat?1.4:.45)*(1-s.prog*.5);s.x+=s.vx*sp*dt;s.z+=s.vz*sp*dt;s.g.position.set(s.x,FYs(s.it.fl||0),s.z)}
  if(s.idle>.5)s.scat=0;
  var f=Math.max(.15,1-s.prog*.85);
  s.pe.forEach(function(q){if(q.dr){q.m.geometry.setDrawRange(0,s.prog>0?Math.ceil(q.dr*Math.max(0,1-s.prog)/3)*3:Infinity);return}
   if(q.plant){q.m.scale.set(q.bs.x*(.6+.4*f),q.bs.y*f,q.bs.z*(.6+.4*f));return}
   if(q.patch){q.m.scale.set(q.bs.x*f,1,q.bs.z*f);return}if(q.st)return;
   q.a+=q.s*dt*(1-s.prog*.6)*(s.scat?2.5:1);var r=q.r*(s.scat?1.5:1)+.2*Math.sin(q.a*3);
   if(q.fx){q.m.position.set(Math.cos(q.a)*q.r,.5+.15*Math.sin(tt+q.a),Math.sin(q.a)*q.r);q.m.rotation.y+=dt*2;return}
   q.m.position.set(Math.cos(q.a)*r,q.fly?q.h+.3*Math.sin(q.a*2):q.m.position.y,Math.sin(q.a)*r);q.m.rotation.y=-q.a;
   if(!q.fly)q.m.scale.copy(q.bs).multiplyScalar(f)})})}
function clearSpot(s,k,remote){logEv("spot cleared "+s.n+" ("+s.p+") with "+k);if(!PE[s.p].task)dexSee(s.p);s.done=true;s.it.done=1;s.m.visible=false;
 if(coopGuest()&&!remote){var gc=custById(s.c);s.pe.forEach(function(q){DY.push({m:q.m,t:0})});SFX.play("chime");haptic("light");toast("✅ "+s.n+" cleared");if(gc&&gc.job)mpCall("mpClear",[s.c,gc.job.list.indexOf(s.it),k,s.ns?1:0]);return}
 s.pe.forEach(function(q){if(q.st&&!q.plant&&!q.patch){q.m.visible=false;return}DY.push({m:q.m,t:0})});
 if(PRs[k]&&PRs[k].fx==="trap"){sbox(.5,.15,.3,0x8a6a4a,0,.1,0,s.g)}
 var cu=custById(s.c),P=PE[s.p];
 if(cu&&P.task)landDone(cu,s,k);
 if(cu){if(P.task){}else if(P.zone)applyZone(cu,s.p,k);else if(P.lawn){cu.health=Math.min(100,cu.health+3)}
  if(s.ns){cu.health=Math.max(0,cu.health-15);cu.sat=Math.max(0,cu.sat-10);toast("☠️ "+PRs[k].n+" killed the grass around that weed! Use a selective product on lawns.");SFX.play("buzz");haptic("warn")}
  updateLawn(cu.lot)}
 CO.stats.spots++;addXP(Math.round(5*(1+((P.lvl||1)-1)/15)));goalEv("spot",P.svc);SFX.play("chime");haptic("light");toast("✅ "+s.n+" cleared");
 if(cu&&cu.job&&cu.job.list.every(function(i){return i.done})){var lt=lateDays(cu),rv=finishCust(cu,false);toast("🎉 "+cu.name+" complete! +"+money(rv)+(lt?"<br>⏰ "+lt+" day"+(lt>1?"s":"")+" late: no tip, and they're only half as pleased":cu.wrong===0&&cu.sat>=60?" (tip included)":""));SFX.play("cash");haptic("success");updateSigns();save();if(!coopGuest()&&!CO.cust.some(function(c){return due(c)&&!c.done}))setTimeout(function(){toast("🏁 All of today's stops are done! Restock, take new calls, or end the day from 📱 Menu → Jobs.")},2600)}}

/* spray gear on your hotbar (backpack sprayers, dusters, granule spreaders) speeds up that kind of product */
function gearSp(form,sp){var best=0,h=CO.inv.hot;for(var i=0;i<hotSize();i++){var x=h[i];if(!x||!x.t)continue;var t=TOOLS[x.k];if(!t||!t.sp)continue;
 var f=t.f==="liquid"?(form==="liquid"||form==="fog"):t.f===form;if(!f)continue;var v=t.sp*(t.mos&&sp&&/mosq/.test(sp.p)?1.5:1);if(v>best)best=v}return best}
