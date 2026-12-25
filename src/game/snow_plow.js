/* Plowing and spraying while you drive (split from snow.js, loads after it) */
/* ---------- plowing and spraying while you drive ---------- */
function paintLine(o,px,pz,h,w,a0,a1,clear,col){var fx=Math.sin(h),fz=Math.cos(h),added=0;if(col)o.cx.fillStyle=col;
 for(var a=a0;a<=a1;a+=.3)for(var b=-w/2;b<=w/2+1e-6;b+=SWC*.8){var x=px+fx*a+fz*b,z=pz+fz*a-fx*b,xi=Math.floor((x-(o.R.x-o.R.w/2))/SWC),zi=Math.floor((z-(o.R.z-o.R.d/2))/SWC);
  if(xi<0||zi<0||xi>=o.nx||zi>=o.nz)continue;var id=zi*o.nx+xi;if(o.grid[id])continue;o.grid[id]=1;o.done++;added++;if(clear)o.cx.clearRect(xi,zi,1,1);else o.cx.fillRect(xi,zi,1,1)}
 if(added)o.tx.needsUpdate=true;return added}
function inRect(R0,x,z,m){return Math.abs(x-R0.x)<R0.w/2+m&&Math.abs(z-R0.z)<R0.d/2+m}
var SNOWW=0;
function driveSnow(dt){if(drv<0||season()!==3||jobsClosed())return;var f=CO.fleet[drv];if(!f)return;var M=TRUCKS[f.t].m,sp=Math.abs(tv);SNOWW-=dt;
 var fx=Math.sin(f.h),fz=Math.cos(f.h),pushing=false;
 if(f.plow&&sp>.6){var P=PLOWS[f.plow],bx=f.x+fx*(M.L/2+.7),bz=f.z+fz*(M.L/2+.7);
  spots.forEach(function(s){if(s.done||s.p!=="plow")return;var R0=lawnRect(s);if(!R0||!inRect(R0,bx,bz,P.w/2))return;pushing=true;var o=swathOf(s);paintLine(o,bx,bz,f.h,P.w,-.3,.6,true);s.prog=o.done/o.tot/SWNEED;
   if(s.prog>=1){swathClear(s);clearSpot(s,"plow")}});
  if(pushing){/* deeper snow is heavier to push; V and containment plows cut through it better. Smaller trucks have less power, so they push slower. */
   var dep=Math.max(0,(CO.snowIn||0)-2),df=Math.max(.45,1-dep*(P.v||P.box?.025:.045)),r=TRUCKS[f.t].kg/Math.max(1,P.kg),pf=Math.max(.6,Math.min(1.15,.55+.25*r));
   var cap=P.spd*df*pf;if(SNOWW<=0&&tv>cap+1){toast("❄️ "+(CO.snowIn||0)+"\" of snow"+(pf<.85?" and a small truck":"")+": pushing at "+Math.round(cap*2.237)+" mph");SNOWW=6}if(tv>cap)tv=cap;if(Math.random()<dt*4)haptic("light")}}
 var bk=boomOf(f);if(bk&&sp>.6){var B=BOOMS[bk],tk=null,j=-1;(f.tanks||[]).forEach(function(t,i){if(!tk&&t&&t.k&&t.g>0&&PRs[t.k].ok.deice){tk=t;j=i}});
  var rx=f.x-fx*(M.L/2+.4),rz=f.z-fz*(M.L/2+.4);
  spots.forEach(function(s){if(s.done||s.p!=="deice")return;var R0=lawnRect(s);if(!R0||!inRect(R0,rx,rz,B.w/2))return;
   if(spots.some(function(q){return q.c===s.c&&q.p==="plow"&&!q.done})){if(SNOWW<=0){toast("❄️ Plow it first, then spray the brine");SNOWW=3}return}
   if(!tk){if(SNOWW<=0){toast("🛢️ No liquid de-icer in your tanks. Mix brine in a tank (📦 Inventory next to the truck).");SNOWW=3}return}
   if(tooCold(tk.k)){if(SNOWW<=0){toast("🥶 "+PRs[tk.k].n+" doesn't work at "+CO.temp+"°F. Use magnesium or calcium chloride.");SNOWW=3}return}
   var o=swathOf(s),n=paintLine(o,rx,rz,f.h+Math.PI,B.w,-.3,.3,false,"rgba(70,110,170,.35)");tk.g=Math.max(0,tk.g-n*SWC*SWC/100*B.gpa*3);s.prog=o.done/o.tot/SWNEED;SFX.spray(true,"spray");
   if(s.prog>=1){swathClear(s);clearSpot(s,tk.k)}})}}
function tooCold(k){var p=PRs[k];return p&&p.cold!=null&&CO.temp!=null&&season()===3&&CO.temp<p.cold}

