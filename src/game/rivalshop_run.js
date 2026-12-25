/* Running it (split from rivalshop.js, loads after it) */
/* ---------- running it ---------- */
function rvlTick(dt){if(!CO||!HQ||mode!=="play")return;if(RIVR!==ROOT){RIVR=ROOT;RIVS=null;RIVACT=null;rvlBar();RIVASK={}}
 RIVT-=dt;if(RIVT<=0){RIVT=.5;rvlPlace()}
 if(RIVS){rvlWalk(RIVS,Math.min(dt,.1));rvlWork(dt)}}
function rvlPlace(){var X=pl.position.x,Z=pl.position.z,R0=CO.rvs||{},w=rvlTown(),k,r,bk=null,bd=85;
 if(w){r=R0[w.id];if((!r||CO.owned[r.i])&&!(RIVASK[w.id]>Date.now())){RIVASK[w.id]=Date.now()+4000;var i=rvlFind(w);if(i>=0)rvlOpen(w.id,i,LOTS[i].x,LOTS[i].z,w.n)}}
 for(k in R0){r=R0[k];if(CO.owned[r.i])continue;var d=Math.hypot(r.x-X,r.z-Z);if(d<bd&&rvlUp(r.x,r.z)&&rvlOk(r)){bd=d;bk=k}}
 if(RIVS&&(RIVS.id!==bk||RIVS.r.i!==R0[bk].i))rvlDrop();if(bk&&!RIVS)RIVS=rvlBuild(bk,R0[bk]);if(RIVS){RIVS.r=R0[bk];if(RIVS.van){var flat=RIVS.r.d.v&&CO.day-RIVS.r.d.v<2;if(RIVS.flat!==flat){RIVS.flat=flat;RIVS.van.position.y=gYat(RIVS.van.position.x,RIVS.van.position.z)-(flat?.16:0)}}}}
function rvlWalk(S,dt){var g=S.gd,w=S.w[S.k],al=S.r.no>CO.day,sp=al?2:1.35,dx=w[0]-S.px,dz=w[1]-S.pz,d=Math.hypot(dx,dz),fw=S.L.f>0?0:Math.PI,tgt=S.face;
 if(d>.08){var m=Math.min(d,sp*dt);S.px+=dx/d*m;S.pz+=dz/d*m;tgt=Math.atan2(dx,dz)+fw;S.ph=(S.ph||0)+dt*7;S.wait=w[2]}
 else if(S.wait>0){S.wait-=dt;var inn=S.k===2;tgt=inn?Math.PI+fw+Math.sin(S.wait*1.9)*1.1:fw+Math.sin(S.wait*2)*.6}else S.k=(S.k+1)%S.w.length;
 var df=Math.atan2(Math.sin(tgt-S.face),Math.cos(tgt-S.face));S.face+=df*Math.min(1,7*dt);var p=lw(S.L,S.px,S.pz);S.gx=p[0];S.gz=p[1];g.position.set(p[0],gYat(p[0],p[1])+(S.pz<S.D+.2?.2:.05)+Math.abs(Math.sin(S.ph||0))*.05,p[1]);g.rotation.y=S.face;
 g.bang.visible=S.see>0;if(S.see>0)g.bang.rotation.y=Math.atan2(cam.position.x-p[0],cam.position.z-p[1])-S.face}
/* can the guard see you: in range, in front of them, and no wall or van in the way */
function rvlSees(S){var dx=pl.position.x-S.gx,dz=pl.position.z-S.gz,d=Math.hypot(dx,dz);if(typeof PFL!=="undefined"&&PFL)return false;if(d<1.3)return true;if(d>(CO.t>=WORKEND?7:11))return false;
 var a=Math.atan2(dx,dz)-S.face;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))>.9)return false;var n=Math.ceil(d/.3);for(var i=2;i<n-1;i++)if(rvlHit(S.gx+dx*i/n,S.gz+dz*i/n,0))return false;return true}
var RIVL={s:["Swipe","🤫 Helping yourself...",3.2],c:["Till","💵 Going through the till...",3.6],v:["Tires","🛞 Letting the air out...",3.8],b:["Roaches","🪳 Opening the roach box...",3]};
function rvlNear(){if(!RIVS||drv>=0||RIDE>=0||typeof PFL!=="undefined"&&PFL)return null;var b=null,bd=9;for(var k in RIVS.sp){if(!rvlReady(RIVS.r,k))continue;var p=RIVS.sp[k],d=k==="v"?Math.hypot(Math.max(0,Math.abs(pl.position.x-p[0])-2.3),Math.max(0,Math.abs(pl.position.z-p[1])-1))+.4:Math.hypot(pl.position.x-p[0],pl.position.z-p[1]);if(d<2.2&&d<bd){bd=d;b=k}}return b}
function rvlWork(dt){var S=RIVS,A=RIVACT;if(!A){S.see=Math.max(0,S.see-dt*2);return}
 if(rvlNear()!==A.k){RIVACT=null;rvlBar();toast("🚶 You backed off");return}
 A.t+=dt;if(rvlSees(S))S.see+=dt;else S.see=Math.max(0,S.see-dt*.7);
 if(S.see>.75){S.see=0;RIVACT=null;rvlBar();rvlDo(S.id,"x");return}
 if(A.t>=RIVL[A.k][2]){RIVACT=null;rvlBar();S.see=0;RIVGO=Date.now()+1200;rvlDo(S.id,A.k);return}rvlBar(A,S)}
function rvlBar(A,S){var e=document.getElementById("rvb");if(!A){if(e)e.style.display="none";return}if(!e){e=document.createElement("div");e.id="rvb";e.innerHTML="<b></b><i><u></u></i>";(document.getElementById("undo")||document.body.lastChild).parentNode.appendChild(e)}
 e.style.display="block";var t=S.see>0?"👀 They're looking! Back off!":RIVL[A.k][1];if(e.firstChild.textContent!==t)e.firstChild.textContent=t;e.className=S.see>0?"hot":"";e.querySelector("u").style.width=Math.min(100,A.t/RIVL[A.k][2]*100)+"%"}
var ACRV=actCtx;actCtx=function(){var c=ACRV();if(c&&!(c.tab||c.look)||RIVACT||Date.now()<RIVGO)return c;var k=rvlNear();return k?{l:RIVL[k][0],rv:k}:c};
var ATRV=act;act=function(){var c=mode==="play"?actCtx():null;if(c&&c.rv){if(c.rv==="s"&&!["hot","pk"].some(function(w){return (CO.inv[w]||[]).some(function(q){return !q})})){toast("🎒 No free slot in your pockets. Make room first.");SFX.play("buzz");return}RIVACT={k:c.rv,t:0};SFX.play("latch");haptic("light");return}return ATRV()};
document.addEventListener("DOMContentLoaded",function(){var L0=dealerLots;dealerLots=function(dt){try{rvlTick(dt)}catch(e){if(!rvlTick.er){rvlTick.er=1;logEv("rv "+e.message)}}return L0.apply(this,arguments)}});
(function(){var E0=ensure;ensure=function(s){var r=E0.apply(this,arguments);if(!s)return r;var o=s.rvs&&typeof s.rvs==="object"?s.rvs:{};s.rvs={};for(var k in o){var q=o[k];if(q&&isFinite(q.i)&&isFinite(q.x)&&isFinite(q.z)){q.d=q.d&&typeof q.d==="object"?q.d:{};q.no=q.no||0;s.rvs[k]=q}}return r}})();
