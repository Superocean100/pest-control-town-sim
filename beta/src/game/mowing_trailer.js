/* On and off the trailer (split from mowing.js, loads after it) */
/* ---------- on and off the trailer ---------- */
/* where the mowers stand on the trailer (in the trailer's own space) */
function trlSpots(f){var ty=f.trl.t,L=TRUCKS[f.t].m.L,len=ty==="util"?2.4:ty==="land"?3.6:4.2,w=ty==="util"?1.6:2,z0=-L/2-.6-len/2,n=TRAILERS[ty].mow,o=[];for(var j=0;j<n;j++)o.push([0,.62,z0+(n===1?0:len/2-len*(j+.5)/n),w]);return o}
function mowOnTrl(k,q,t){var g=mowerModel(k,true),d=TOOLS[k].ride?.3:1.1,s=Math.min(1,(q[3]-.12)/Math.max(TOOLS[k].deck+.12,.9)),p=new T.Group();g.position.z=-d;p.add(g);p.scale.set(s,1,TOOLS[k].ride?.8:1);p.position.set(q[0],q[1],q[2]);p.name="tmow";t.add(p);[-.3,.3].forEach(function(z){box(q[3]*.9,.03,.05,0xf2a900,0,(TOOLS[k].ride?.52:.42)+q[1],q[2]+z,t)});return p}
var MLA=[];/* mowers rolling up or down the ramp */
function rampGo(i,k,up){var f=CO.fleet[i],g=FL[i];if(!g||!g.trlM||f.trl.t==="enc"&&!up&&0)return;var q=trlSpots(f)[Math.max(0,f.trl.mow.length-(up?1:0))];if(!q)return;var m=mowerModel(k,true),r=new T.Group();m.position.z=-(TOOLS[k].ride?.3:1.1);r.add(m);sc.add(r);
 g.trlM.updateMatrixWorld(true);var v=new T.Vector3(q[0],q[1],q[2]),e=g.trlM.localToWorld(v.clone()),b=g.trlM.localToWorld(new T.Vector3(0,.62,trlSpots(f).slice(-1)[0][2]-(f.trl.t==="util"?1.2:1.1))),a=new T.Vector3(pl.position.x+Math.sin(pl.rotation.y),0,pl.position.z+Math.cos(pl.rotation.y));
 MLA.push({r:r,a:up?a:e,b:b,e:up?e:a,t:0,i:i,up:up});if(up)hideTm(i,true)}
function hideTm(i,h){var g=FL[i];if(!g||!g.trlM)return;var L=[];g.trlM.traverse(function(o){if(o.name==="tmow")L.push(o)});if(L.length)L[L.length-1].visible=!h}
function rampTick(dt){for(var j=MLA.length-1;j>=0;j--){var q=MLA[j];q.t+=dt/1.1;var u=Math.min(1,q.t),p=u<.5?q.a.clone().lerp(q.b,u*2):q.b.clone().lerp(q.e,u*2-1),d=u<.5?[q.b.x-q.a.x,q.b.z-q.a.z]:[q.e.x-q.b.x,q.e.z-q.b.z];q.r.position.copy(p);if(Math.hypot(d[0],d[1])>.05)q.r.rotation.y=Math.atan2(d[0],d[1])+(q.up?0:Math.PI);if(u>=1){sc.remove(q.r);if(q.up)hideTm(q.i,false);MLA.splice(j,1)}}}
var MLgr=mowerLoad;mowerLoad=function(i){var s=held(),k=s&&s.k,f=CO.fleet[i],n=f&&f.trl?f.trl.mow.length:0,r=MLgr.apply(this,arguments);if(f&&f.trl&&f.trl.mow.length>n&&TOOLS[k]&&TOOLS[k].w==="mow")rampGo(i,k,true);return r};
var MUgr=mowerUnload;mowerUnload=function(i){var f=CO.fleet[i],L=f&&f.trl&&f.trl.mow,n=L?L.length:0,k=n?L[n-1]:null,r=MUgr.apply(this,arguments);if(L&&L.length<n&&TOOLS[k]&&TOOLS[k].w==="mow")rampGo(i,k,false);return r};

/* ---------- every frame ---------- */
var MWON=0,MWS=null;/* MWS: the machine running this frame, for the sound */
document.addEventListener("DOMContentLoaded",function(){
 var MTgr=moveTick;moveTick=function(){var r=MTgr.apply(this,arguments);seatPose();return r};
 var JTgr=jobTick;jobTick=function(dt){MWS=null;var r=JTgr.apply(this,arguments),t=toolOf(held());GRST-=dt;if(GRST<=0){GRST=.5;grSync()}for(var k in GRS)if(GRS[k].dirt){GRS[k].dirt=0;GRS[k].m.instanceMatrix.needsUpdate=true}
  rampTick(dt);if(TRML){TRML.visible=!!MWS;TRML.rotation.z+=dt*30}var run=t&&(t.gas||t.bat&&MWS)&&/^(mow|trim|edge|blow|hedge)$/.test(t.w)&&drv<0?t:null,big=run&&run.w==="mow";SFX.tool(run&&(MWS||big)?(big?run.ride?62:88:run.bat?250:run.w==="blow"?150:190):0,run&&run.bat?.5:MWS?1:.45);return r}});
