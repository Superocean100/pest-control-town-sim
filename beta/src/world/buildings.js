/* One building = shell + walls + roof (3 draw calls) + a door. Roof hides when you get close.
   f = facing: +1 front door faces +z, -1 faces -z (the building is turned 180°).
   Windows go into GB (the town's glow batch) so they can light up at night. */
var DOORS=[];
function recolor(b,c){var B=new Batch();b.wl.forEach(function(w){B.add(w[3],w[4],w[5],c,w[0],w[1],w[2])});
 if(b.wm){ROOT.remove(b.wm);if(b.wm.geometry.dispose)b.wm.geometry.dispose()}b.wm=B.mesh(ROOT);b.wc=c}
function buildProp(key,x,z,f,wc,rc){var P=PROP[key],W=P.fl[0],D=P.fl[1],hw=W/2,hd=D/2,H=2.6,g=P.gap,S=new Batch(),Ro=new Batch(),wl=[],cx=-(hw+g/2)/2,fw=hw-g/2;
 f=f||1;
 S.add(W+.6,.2,D+.6,P.fc,x,.1,z);
 function w(px,pz,ww,dd){wl.push([x+px*f,H/2,z+pz*f,ww,H,dd]);col(x+px*f,z+pz*f,ww,dd)}
 w(0,-hd,W,.4);w(-hw,0,.4,D);w(hw,0,.4,D);w(cx,hd,fw,.4);w(-cx,hd,fw,.4);(P.iw||[]).forEach(function(a){w(a[0],a[1],a[2],a[3])});
 wl.push([x,(2.3+H)/2,z+hd*f,g,H-2.3,.4]);
 [cx,-cx].forEach(function(px){if(fw>3.2)GB.add(Math.min(1.8,fw-1.4),1.1,.1,0xbfe3f5,x+px*f,1.5,z+(hd+.22)*f)});
 [-W/4,W/4].forEach(function(px){GB.add(1.6,1.1,.1,0xbfe3f5,x+px*f,1.5,z-(hd+.22)*f)});
 [-hw-.22,hw+.22].forEach(function(px){GB.add(.1,1.1,1.6,0xbfe3f5,x+px*f,1.5,z+D/4*f)});
 (P.bx||[]).forEach(function(b){if(typeof b[8]==="string")vlPut(b[8],b[5],x+b[0]*f,.2,z+b[1]*f,f>0?0:Math.PI);else S.add(b[2],b[3],b[4],b[5],x+b[0]*f,(b[6]||0)+b[3]/2+.2,z+b[1]*f);if(!b[7])col(x+b[0]*f,z+b[1]*f,b[2],b[4])});
 if(P.units)P.units.forEach(function(u){S.add(9,.7,.15,u.sc,x+u.dx*f,2.1,z-2.7*f)});
 rc=rc||P.rc;var RH=P.st2?H*2:H,U=null,stair=null;
 if(P.st2){U=new Batch();var uc=wc||P.wc;if(P.stairX){var hx0=P.stair[0]-1.45,hx1=P.stair[0]+1.45,hz0=P.stair[1]-.7,hz1=P.stair[1]+.7,X0=-W/2-.15,X1=W/2+.15,Z0=-D/2-.15,Z1=D/2+.15;
  [[X0,hx0,Z0,Z1],[hx1,X1,Z0,Z1],[hx0,hx1,Z0,hz0],[hx0,hx1,hz1,Z1]].forEach(function(r){if(r[1]-r[0]>.05&&r[3]-r[2]>.05)U.add(r[1]-r[0],.25,r[3]-r[2],P.fc,x+(r[0]+r[1])/2*f,H+.12,z+(r[2]+r[3])/2*f)})}else U.add(W+.3,.25,D+.3,P.fc,x,H+.12,z);/* upstairs floor */
  [[0,-hd,W,.4],[-hw,0,.4,D],[hw,0,.4,D],[0,hd,W,.4]].concat(P.iw||[]).forEach(function(a){U.add(a[2],H,a[3],uc,x+a[0]*f,H+H/2+.12,z+a[1]*f)});(P.bx2||[]).forEach(function(b){U.add(b[2],b[3],b[4],b[5],x+b[0]*f,H+.25+(b[6]||0)+b[3]/2,z+b[1]*f)});
  [-W/3,0,W/3].forEach(function(px){GB.add(1.4,1,.1,0xbfe3f5,x+px*f,H+1.5,z+(hd+.22)*f);GB.add(1.4,1,.1,0xbfe3f5,x+px*f,H+1.5,z-(hd+.22)*f)});
  [-hw-.22,hw+.22].forEach(function(px){GB.add(.1,1,1.4,0xbfe3f5,x+px*f,H+1.5,z)});
  /* stairs: five steps against a wall; you walk up them (version 9 runs them along the front wall) */var sx=P.stair[0],sz=P.stair[1];if(P.stairX)for(var i=0;i<5;i++)S.add(.55,.52*(i+1),1.2,0x8b6b4a,x+(sx-1.1+i*.55)*f,.26*(i+1),z+sz*f);else for(var i=0;i<5;i++)S.add(1.2,.52*(i+1),.55,0x8b6b4a,x+sx*f,.26*(i+1),z+(sz-1.1+i*.55)*f);stair={x:x+sx*f,z:z+sz*f,ax:P.stairX?"x":"z",f:f}}
 Ro.add(W+1,.35,D+1,rc,x,RH+.2,z);if(P.pitch){Ro.gable(W+1.2,D+1.2,Math.min(W,D)*.32+.6,rc,x,RH+.37,z)}else if(P.st2)Ro.add(W*.7,1.2,D*.55,rc,x,RH+.9,z);if(P.chim)Ro.add(.9,1.6,.9,0x6b3a2a,x+W/3*f,RH+1,z-hd/2*f);
 if(P.sign!=null){Ro.add(W*.6,1.4,.3,P.sign,x,RH+1.1,z+(hd+.2)*f)}
 var b={x:x,z:z,f:f,r:Math.max(W,D)/2+6,wl:wl,key:key,D:D,hw:hw,hd:hd,st2:!!P.st2,stair:stair};b.S=S.mesh(ROOT);b.Ro=Ro.mesh(ROOT);if(U)b.U=U.mesh(ROOT);recolor(b,wc||P.wc);
 var pv=new T.Group();pv.position.set(x-g/2*f,0,z+hd*f);pv.base=f>0?0:Math.PI;pv.rotation.y=pv.base;box(g-.1,2.3,.14,0x7a5230,(g-.1)/2,1.15,0,pv);ROOT.add(pv);
 DOORS.push({p:pv,x:x,z:z+hd*f,o:0});return b}
function buildingsTick(dt,fx,fz){for(var i=0;i<BL.length;i++){var b=BL[i];if(!b)continue;var far=Math.hypot(fx-b.x,fz-b.z)>b.r+2;if(typeof OPT!=="undefined"&&OPT.inCam&&!OPT.fp){/* close indoor camera: roofs and upper floors stay on; only the floors above you hide */var inside=!far&&Math.abs(fx-b.x)<b.hw+.2&&Math.abs(fz-b.z)<b.hd+.2;/* towers: the tower shell hides while you are on an upper floor (its floor and ceiling are drawn for you) */b.Ro.visible=!(inside&&b.tower&&PFL>0);if(b.U)b.U.visible=true;continue}b.Ro.visible=far;if(b.U)b.U.visible=far||PFL===1}
 DOORS.forEach(function(d){var near=Math.hypot(fx-d.x,fz-d.z)<5?-1.6:0;d.o+=(near-d.o)*Math.min(1,8*dt);d.p.rotation.y=d.p.base+d.o})}
