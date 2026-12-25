/* Carried and towed trucks follow (split from carhaul.js, loads after it) */
/* ---------- every frame: carried and towed trucks follow ---------- */
function hitchYaw(g,f,ax){var s=Math.sin(g.rotation.y),c=Math.cos(g.rotation.y),hz=hitchZ(f),hx=g.position.x+s*hz,z=g.position.z+c*hz,A=g.axl,d;
 if(A)d=Math.hypot(A[0]-hx,A[1]-z);if(!A||A[2]!==ax||Math.abs(d-ax)>4||d<.5)A=g.axl=[hx-s*ax,z-c*ax,ax];d=Math.hypot(A[0]-hx,A[1]-z);A[0]=hx+(A[0]-hx)/d*ax;A[1]=z+(A[1]-z)/d*ax;
 var y=Math.atan2(hx-A[0],z-A[1]),r=y-g.rotation.y;while(r>Math.PI)r-=2*Math.PI;while(r<-Math.PI)r+=2*Math.PI;if(Math.abs(r)>1.25){r=1.25*Math.sign(r);y=g.rotation.y+r;A[0]=hx-Math.sin(y)*ax;A[1]=z-Math.cos(y)*ax}return{x:hx,z:z,y:y,r:r}}
function haulTick(){if(!CO||!CO.fleet)return;HAULF=drv>=0?haulFrac(drv):0;for(var i=0;i<CO.fleet.length;i++){var f=CO.fleet[i],g=FL[i];if(!g)continue;
  if(shipping(f)){g.visible=false;g.hld=1;continue}
  if(f.on==null&&g.hld){g.hld=0;g.visible=true;g.scale.set(1,1,1);g.rotation.set(0,f.h||0,0);g.position.set(f.x,gYat(f.x,f.z),f.z);g.axl=null}
  if(f.on!=null&&byUid(f.on)<0){setOff(i);continue}
  var q=carT(f);if(g.trlM&&f.trl&&f.on==null&&!f.tow){var H=trlYaw(i,g,f);g.trlM.rotation.y=H.r;}if(q&&g.trlM&&f.on==null){var D=DECK[q.cars];
   (f.trl.cars||[]).forEach(function(u,n){var j=byUid(u),c=FL[j],P=D.p[n];if(!c||!P)return;var M=TRUCKS[CO.fleet[j].t].m,s=Math.min(1,(D.S-.35)/M.L,D.up?1.95/M.H:1);place(j,c,H,P[0],g.position.y+P[1],P[2]||0,s)})}
  if(f.tow){var j=byUid(f.tow);if(j<0)f.tow=null;else if(FL[j]){var L=TRUCKS[CO.fleet[j].t].m.L,K=trlYaw(i,g,f);place(j,FL[j],K,-L/2,g.position.y+L*.062,-.125,1)}}}
 function place(j,c,H,dz,y,p,s){var x=H.x+Math.sin(H.y)*dz,z=H.z+Math.cos(H.y)*dz,F=CO.fleet[j];c.visible=true;c.hld=1;c.position.set(x,y,z);c.rotation.order="YXZ";c.rotation.set(p,H.y,0);c.scale.set(s,s,s);F.x=x;F.z=z;F.h=H.y}}
document.addEventListener("DOMContentLoaded",function(){var CUH=camUpd;camUpd=function(){try{haulTick()}catch(e){}return CUH.apply(this,arguments)}});

