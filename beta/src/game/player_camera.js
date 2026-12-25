/* The camera (split from player.js, loads after it) */
/* first person: the camera sits at your eyes (or the driver's seat) and looks the way you face */
function camFP(){var t=pl.position;if(drv>=0){var f=CO.fleet[drv],M=TRUCKS[f.t].m,fz=M.b==="cabover"?M.L/2-.7:M.L/2-(M.hood||0)-.55,fx=-.35;
  var ex=f.x+Math.sin(f.h)*fz+Math.cos(f.h)*fx,ez=f.z+Math.cos(f.h)*fz-Math.sin(f.h)*fx;cam.position.set(ex,(t.y||0)+1.85,ez);cam.lookAt(ex+Math.sin(f.h)*10,(t.y||0)+1.5,ez+Math.cos(f.h)*10);return}
 var a=cy+Math.PI;cam.position.set(t.x,t.y+1.62,t.z);cam.lookAt(t.x+Math.sin(a)*10,t.y+1.2,t.z+Math.cos(a)*10)}
var FPHID=-1;
var DRH=null,DRI=-2,SKIDT=0,GRIP=1;
function camUpd(){var hid=OPT.fp&&drv>=0?drv:-1;if(hid!==FPHID){if(FPHID>=0&&FL[FPHID])FL[FPHID].visible=true;FPHID=hid}if(hid>=0&&FL[hid])FL[hid].visible=false;/* every frame: a co-op update or a repaint can swap in a new model */
 if(OPT.fp){camFP();if(pl.visible&&drv<0&&RIDE<0)pl.visible=false;return}else if(!pl.visible&&drv<0&&RIDE<0)pl.visible=true;var t=pl.position,k=OPT.camD/100;if(OPT.inCam&&drv<0&&RIDE<0&&camIn(t,k))return;var cr=carOn(),d=(cr?8.8:drv>=0?11*Math.max(1,camLen(drv)/5):7.5)*k,hh=(cr?3.9:drv>=0?5.5+camUp(drv):5)*(.4+.6*k);cam.position.set(t.x+Math.sin(cy)*d,hh+t.y,t.z+Math.cos(cy)*d);cam.lookAt(t.x,1.5+t.y,t.z);if(typeof feelCam==="function")feelCam(1/60)}
/* pick a hotbar slot to hold */
function selSlot(i){if(i<0||i>=hotSize())return;CO.hand=i;SFX.play("click");rebar()}

/* long trucks collide at the front and the back, not just the middle */
function truckPush(f,p){var M=TRUCKS[f.t].m,r=M.W*.6,o=Math.max(0,M.L/2-r),sx=Math.sin(f.h)*o,sz=Math.cos(f.h)*o,hit=false;
 for(var k=0;k<2;k++){[1,-1].forEach(function(e){var q={x:p.x+sx*e,z:p.z+sz*e};if(push(q,r)){hit=true;p.x+=q.x-(p.x+sx*e);p.z+=q.z-(p.z+sz*e)}})}return hit}

/* indoor camera: when you're inside a building the camera comes in close behind you, below the ceiling, and stops at walls */
var CAMIN=null;
function inBld(x,z){for(var i=0;i<BL.length;i++){var b=BL[i];if(b&&Math.abs(x-b.x)<b.hw-.05&&Math.abs(z-b.z)<b.hd-.05)return b}return null}
function wallAt(b,x,z,y){for(var i=0;i<b.wl.length;i++){var w=b.wl[i];if(Math.abs(x-w[0])<w[3]/2+.15&&Math.abs(z-w[2])<w[5]/2+.15&&(y==null||PFL>0||y<w[1]+w[4]/2))return true}return false}
function camIn(t,k){var b=inBld(t.x,t.z);if(!b){if(CAMIN){CAMIN=null}return false}CAMIN=b;var want=Math.max(1.6,2.8*k),sx=Math.sin(cy),sz=Math.cos(cy),d=.3;
 while(d<want){var nx=t.x+sx*(d+.25),nz=t.z+sz*(d+.25);if(Math.abs(nx-b.x)>b.hw-.35||Math.abs(nz-b.z)>b.hd-.35||wallAt(b,nx,nz))break;d+=.2}
 var y=t.y+2.05;cam.position.set(t.x+sx*d,y,t.z+sz*d);cam.lookAt(t.x,t.y+1.25,t.z);return true}
