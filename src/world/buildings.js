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
 (P.bx||[]).forEach(function(b){S.add(b[2],b[3],b[4],b[5],x+b[0]*f,b[3]/2+.2,z+b[1]*f);col(x+b[0]*f,z+b[1]*f,b[2],b[4])});
 if(P.units)P.units.forEach(function(u){S.add(9,.7,.15,u.sc,x+u.dx*f,2.1,z-2.7*f)});
 rc=rc||P.rc;Ro.add(W+1,.35,D+1,rc,x,H+.2,z);if(P.chim)Ro.add(.9,1.6,.9,0x6b3a2a,x+W/3*f,H+1,z-hd/2*f);
 if(key==="hq"||key==="supply"){Ro.add(W*.6,1.4,.3,key==="hq"?0x3b6ea5:0x8a5cc0,x,H+1.1,z+(hd+.2)*f)}
 var b={x:x,z:z,f:f,r:Math.max(W,D)/2+6,wl:wl,key:key,D:D,hw:hw};b.S=S.mesh(ROOT);b.Ro=Ro.mesh(ROOT);recolor(b,wc||P.wc);
 var pv=new T.Group();pv.position.set(x-g/2*f,0,z+hd*f);pv.base=f>0?0:Math.PI;pv.rotation.y=pv.base;box(g-.1,2.3,.14,0x7a5230,(g-.1)/2,1.15,0,pv);ROOT.add(pv);
 DOORS.push({p:pv,x:x,z:z+hd*f,o:0});return b}
function buildingsTick(dt,fx,fz){for(var i=0;i<BL.length;i++){var b=BL[i];if(b)b.Ro.visible=Math.hypot(fx-b.x,fz-b.z)>b.r+2}
 DOORS.forEach(function(d){var near=Math.hypot(fx-d.x,fz-d.z)<5?-1.6:0;d.o+=(near-d.o)*Math.min(1,8*dt);d.p.rotation.y=d.p.base+d.o})}
