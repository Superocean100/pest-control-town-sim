var DOORS=[];
function recolor(b,c){var B=new Batch();b.wl.forEach(function(w){B.add(w[3],w[4],w[5],c,w[0],w[1],w[2])});if(b.wm){sc.remove(b.wm);if(b.wm.geometry.dispose)b.wm.geometry.dispose()}b.wm=B.mesh(sc);b.wc=c}
/* One building = 3 draw calls (shell, walls, roof) + a door. Roof hides when you get close. */
function buildProp(key,x,z){var P=PROP[key],W=P.fl[0],D=P.fl[1],hw=W/2,hd=D/2,H=2.6,g=P.gap,S=new Batch(),Ro=new Batch(),wl=[],cx=-(hw+g/2)/2,fw=hw-g/2;
 S.add(W+.6,.2,D+.6,P.fc,x,.1,z);
 function w(px,pz,ww,dd){wl.push([x+px,H/2,z+pz,ww,H,dd]);col(x+px,z+pz,ww,dd)}
 w(0,-hd,W,.4);w(-hw,0,.4,D);w(hw,0,.4,D);w(cx,hd,fw,.4);w(-cx,hd,fw,.4);(P.iw||[]).forEach(function(a){w(a[0],a[1],a[2],a[3])});
 wl.push([x,(2.3+H)/2,z+hd,g,H-2.3,.4]);
 [cx,-cx].forEach(function(px){if(fw>3.2)S.add(Math.min(1.8,fw-1.4),1.1,.1,0xbfe3f5,x+px,1.5,z+hd+.22)});
 [-W/4,W/4].forEach(function(px){S.add(1.6,1.1,.1,0xbfe3f5,x+px,1.5,z-hd-.22)});
 [-hw-.22,hw+.22].forEach(function(px){S.add(.1,1.1,1.6,0xbfe3f5,x+px,1.5,z+D/4)});
 (P.bx||[]).forEach(function(b){S.add(b[2],b[3],b[4],b[5],x+b[0],b[3]/2+.2,z+b[1]);col(x+b[0],z+b[1],b[2],b[4])});
 (P.deco||[]).forEach(function(d){var t=d[0];
  if(t==="pool"){S.add(d[3]+.6,.1,d[4]+.6,0xe8e4d8,x+d[1],.06,z+d[2]);S.add(d[3],.14,d[4],0x3fa9e0,x+d[1],.1,z+d[2])}
  else if(t==="trash"){S.add(.6,.9,.6,0x3a5a3a,x+d[1],.45,z+d[2]);col(x+d[1],z+d[2],.6,.6)}
  else if(t==="car"){S.add(1.8,.7,3.6,d[3],x+d[1],.55,z+d[2]);S.add(1.5,.6,1.8,0xbfe3f5,x+d[1],1.15,z+d[2]);col(x+d[1],z+d[2],1.8,3.6)}});
 if(P.units)P.units.forEach(function(u){S.add(9,.7,.15,u.sc,x+u.dx,2.1,z-2.7)});
 Ro.add(W+1,.35,D+1,P.rc,x,H+.2,z);if(P.chim)Ro.add(.9,1.6,.9,0x6b3a2a,x+W/3,H+1,z-hd/2);
 var b={x:x,z:z,r:Math.max(W,D)/2+6,wl:wl,key:key,D:D,hw:hw};b.S=S.mesh(sc);b.Ro=Ro.mesh(sc);recolor(b,P.wc);
 var pv=new T.Group();pv.position.set(x-g/2,0,z+hd);box(g-.1,2.3,.14,0x7a5230,(g-.1)/2,1.15,0,pv);sc.add(pv);DOORS.push({p:pv,x:x,z:z+hd,o:0});return b}
function buildingsTick(dt,fx,fz){for(var i=0;i<BL.length+2;i++){var b=i<BL.length?BL[i]:i===BL.length?HQB:SPB;if(b)b.Ro.visible=Math.hypot(fx-b.x,fz-b.z)>b.r+2}
 DOORS.forEach(function(d){var near=Math.hypot(fx-d.x,fz-d.z)<5?-1.6:0;d.o+=(near-d.o)*Math.min(1,8*dt);d.p.rotation.y=d.o})}
