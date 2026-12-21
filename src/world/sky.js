/* Day / night. The work day runs 8am-10pm. Dusk from 5pm, dark by 7:30pm.
   At night: darker lights, glowing windows and street lamps, light pools on the ground, and a flashlight / headlight pool. */
var NIGHT=0,_c1=new T.Color(),_c2=new T.Color();
var SKY_DAY=new T.Color(0x9fd3f0),SKY_DUSK=new T.Color(0xf0a070),SKY_NIGHT=new T.Color(0x0e1633);
var flash=new T.Mesh(new T.CircleGeometry(4.2,20),new T.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));
flash.rotation.x=-Math.PI/2;sc.add(flash);
function sstep(a,b,x){var t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function skyTick(t){var dusk=sstep(1020,1110,t),night=sstep(1110,1170,t);NIGHT=night;
 _c1.copy(SKY_DAY).lerp(SKY_DUSK,dusk*(1-night)).lerp(SKY_NIGHT,night);sc.background.copy(_c1);sc.fog.color.copy(_c1);
 hemi.intensity=.85-.5*night-.1*dusk;dl.intensity=.7-.55*night;dl.color.setHex(dusk>.3&&night<.6?0xffb070:0xfff2cc);
 var a=(t-480)/(1320-480)*Math.PI;dl.position.set(Math.cos(a)*80,20+Math.sin(a)*70,30);
 GMAT.emissive.setRGB(.95*night,.75*night,.35*night);
 if(POOLM)POOLM.material.opacity=.22*night;
 flash.material.opacity=.28*night;
 if(drv>=0&&FL[drv]){var f=CO.fleet[drv];flash.position.set(f.x+Math.sin(f.h)*7,.25,f.z+Math.cos(f.h)*7);flash.scale.set(1.3,1.6,1)}
 else{flash.position.set(pl.position.x+Math.sin(pl.rotation.y)*3,.25,pl.position.z+Math.cos(pl.rotation.y)*3);flash.scale.set(1,1,1)}
 flash.visible=night>.02&&(drv>=0||hasLight())}
