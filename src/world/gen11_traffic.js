/* Traffic everywhere (split from gen11.js, loads after it) */
/* ---------- traffic everywhere ---------- */
/* a car follows one road: an east-west road (z = roadZk), a north-south road (x = roadXk) or a highway */
var RCARS=[],RCT=0,RCOL=[0xd9534f,0x5bc0de,0xf0ad4e,0x8e8e8e,0x7a5cc2,0xeeeeee,0x2a2a2a,0x2e6b3a,0x8a2b2b,0xc8b070];
function rcPos(q){var x,z,dx,dz;if(q.r==="h"){var A=hwAt(q.H,q.s);x=A.x;z=A.z;dx=A.dx*q.d;dz=A.dz*q.d}
 else if(q.r==="z"){x=q.s;z=roadZk(q.k,x);var z2=roadZk(q.k,x+q.d);dx=q.d;dz=z2-z}else{z=q.s;x=roadXk(q.k,z);var x2=roadXk(q.k,z+q.d);dx=x2-x;dz=q.d}
 var l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;return {x:x+(-dz)*q.l,z:z+dx*q.l,dx:dx,dz:dz,cx:x,cz:z}}
function rcOn(q){if(q.r==="h")return q.s>2&&q.s<q.H.L-2;if(q.r==="z")return zLineOn(q.k,q.s);return xLineOn(q.k,q.s)}
function rcMax(){var n=[0,7,14,24][OPT.trf==null?2:OPT.trf]||0;if(typeof CO!=="undefined"&&CO&&typeof isNight==="function"&&isNight())n=Math.ceil(n/2);return n}
function rcFar(){return Math.max(110,(sc.fog?sc.fog.far:200)*.92)}
function rcSpawn(px,pz){for(var t=0;t<6;t++)if(rcTry(px,pz))return}
function rcTry(px,pz){var F=rcFar(),a=Math.random()*6.283,r=F*(.7+.25*Math.random()),x=px+Math.cos(a)*r,z=pz+Math.sin(a)*r;
 /* near a highway, half the cars start on it, out ahead or behind you along it */
 if(G11ON&&Math.random()<.5&&hwDist(px,pz)<F*.8&&HWQ){var H0=HWQ.H,s0=HWQ.s+(Math.random()<.5?1:-1)*F*(.72+.2*Math.random());if(s0>5&&s0<H0.L-5){var A0=hwAt(H0,s0);x=A0.x;z=A0.z}}
 if(Math.max(Math.abs(x),Math.abs(z))<TH+20)return false;var best=null,bd=30;
 kNear(z).forEach(function(k){if(!zLineOn(k,x))return;var d=Math.abs(roadZk(k,x)-z);if(d<bd){bd=d;best={r:"z",k:k,s:x}}});
 kNear(x).forEach(function(k){if(!xLineOn(k,z))return;var d=Math.abs(roadXk(k,z)-x);if(d<bd){bd=d;best={r:"x",k:k,s:z}}});
 var hd=hwDist(x,z);if(HWQ&&hd<bd+6&&Math.random()<.85){best={r:"h",H:HWQ.H,s:HWQ.s}}
 if(!best)return false;var q=best,hwy=q.r==="h";q.d=Math.random()<.5?1:-1;
 if(!hwy){var ow=oneWay(q.r==="z"?"z":"x",q.k,x,z);if(ow)q.d=ow}
 q.l=hwy?(Math.random()<.6?3.4:6.9):(oneWay(q.r,q.k,x,z)?0:2.6);
 var p=rcPos(q);if(Math.max(Math.abs(p.x),Math.abs(p.z))<TH+20)return false;if(Math.hypot(p.x-px,p.z-pz)<F*.6||!rcOn(q))return false;
 for(var i=0;i<RCARS.length;i++)if(Math.hypot(RCARS[i].x-p.x,RCARS[i].z-p.z)<25)return false;
 var town=townAt(p.x,p.z)&&TWd<1;q.vmax=hwy?(q.l>5?17.5:15)+Math.random()*2:town?7.5+Math.random()*2:11+Math.random()*3;q.v=q.vmax;
 var c=RCOL[Math.floor(Math.random()*RCOL.length)];q.g=car(c,Math.random()<.22?(Math.random()<.5?1:2):false,sc);q.x=p.x;q.z=p.z;q.kn=0;RCARS.push(q);rcPlace(q,p);return true}
function rcPlace(q,p){q.x=p.x;q.z=p.z;q.g.position.set(p.x,gH(p.x,p.z)+(q.kn>0?.05:0),p.z);if(!(q.kn>0))q.g.rotation.y=Math.atan2(p.dx,p.dz)}
function rcDrop(i){var q=RCARS[i];sc.remove(q.g);q.g.traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose()});RCARS.splice(i,1)}
function sigRed(L,ax){var t=(performance.now()/1000+(L.x*.37+L.z*.11)%20)%20;return ax==="x"?!(t<9):!(t>=10&&t<19)}
function rcTick(dt){if(!endlessOn()||mode!=="play"&&mode!=="menu"){if(RCARS.length&&mode==="title")while(RCARS.length)rcDrop(0);return}
 var px=pl.position.x,pz=pl.position.z,F=rcFar(),now=performance.now()/1000;
 /* traffic-light colours */
 for(var i=SIGL.length-1;i>=0;i--){var L=SIGL[i];if(!L.g.parent){SIGL.splice(i,1);continue}if(Math.abs(L.x-px)>F||Math.abs(L.z-pz)>F)continue;
  L.m.forEach(function(m){var red=sigRed(L,m.ax),c=red?0xd03030:0x30d050;if(m.material.color.getHex()!==c)m.material.color.setHex(c)})}
 RCT-=dt;if(RCT<=0){RCT=RCARS.length<rcMax()/2?.15:.4;if(RCARS.length<rcMax())rcSpawn(px,pz)}
 for(var i=RCARS.length-1;i>=0;i--){var q=RCARS[i];if(Math.hypot(q.x-px,q.z-pz)>F*1.05||RCARS.length>rcMax()+(rcMax()?2:0)){rcDrop(i);continue}
  /* knocked by your truck: slide, spin and settle, then carry on */
  if(q.kn>0){q.kn-=dt;q.kx*=1-2.5*dt;q.kz*=1-2.5*dt;q.x+=q.kx*dt;q.z+=q.kz*dt;q.g.position.set(q.x,gH(q.x,q.z),q.z);q.g.rotation.y+=q.kr*dt;q.kr*=1-2*dt;if(q.kn<=0){q.kn=0;q.v=0}continue}
  var p=rcPos(q),want=q.vmax;
  /* brake for you and for the car ahead in the same lane */
  var chk=function(ox,oz,lat,gap){var vx=ox-p.x,vz=oz-p.z,ah=vx*p.dx+vz*p.dz,lt=Math.abs(-vx*p.dz+vz*p.dx);if(ah>0&&ah<gap&&lt<lat)want=Math.min(want,ah<6?0:want*(ah-6)/(gap-6))};
  chk(px,pz,2.4,16);for(var j=0;j<RCARS.length;j++){var o=RCARS[j];if(o!==q)chk(o.x,o.z,1.6,14)}
  /* red lights downtown */
  if(q.r!=="h"&&G11ON)for(var j=0;j<SIGL.length;j++){var L=SIGL[j],vx=L.x-p.cx,vz=L.z-p.cz,ah=vx*p.dx+vz*p.dz,lt=Math.abs(-vx*p.dz+vz*p.dx);
   if(ah>5&&ah<18&&lt<3&&sigRed(L,q.r==="z"?"x":"z"))want=Math.min(want,ah<10?0:want*(ah-10)/8)}
  q.v+=(want-q.v)*Math.min(1,dt*(want<q.v?5:1.2));
  var step=q.v*dt;if(q.r==="h")q.s+=q.d*step;else{var m=Math.hypot(p.dx,p.dz)||1,lin=q.r==="z"?Math.abs(p.dx):Math.abs(p.dz);q.s+=q.d*step*Math.max(.3,lin)/m}
  if(!rcOn(q)){rcDrop(i);continue}var p2=rcPos(q);rcPlace(q,p2);
  /* your truck hits it */
  if(typeof drv!=="undefined"&&drv>=0&&Math.hypot(px-q.x,pz-q.z)<3.2&&Math.abs(tv)>2.5){var a=pl.rotation.y,ix=Math.sin(a)*tv,iz=Math.cos(a)*tv;q.kn=2.2;q.kx=ix*.8;q.kz=iz*.8;q.kr=(Math.random()-.5)*4;tv*=.55;
   if(typeof SFX!=="undefined")try{SFX.play("bump")}catch(e){}if(typeof haptic==="function")haptic("heavy")}}}
var CT11=chunkTick;chunkTick=function(dt){CT11(dt);try{rcTick(dt)}catch(e){if(!rcTick.err){rcTick.err=1;console.warn(e)}}};

/* airports keep clear of highways */
var APC11=apCell;apCell=function(gx,gz){var key=gx+","+gz,had=key in APC,A=APC11(gx,gz);if(!A||had||!G11ON)return A;
 for(var i=0;i<=8;i++)for(var j=0;j<=4;j++)if(hwDist(A.x0+i*56,A.z0+j*48)<40){APC[key]=null;return null}return A};
