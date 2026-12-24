/* Fixes from the hands-on playthrough after 1.0. Loaded last, before main.js. */

/* ---------- 1. outdoor camera never ends up inside a building ----------
   The camera used to sit 7.5 m behind you no matter what was there, so with a house behind it you saw only a wall.
   Now it stays outside every building: the closer the wall, the higher it goes, looking down at you. */
var CUF1=camUpd,CFD=null;
function camRoom(x,z,sx,sz,want){var best=want;for(var i=0;i<BL.length;i++){var b=BL[i];if(!b||!(b.hw>0)||!(b.hd>0))continue;var rx=b.x-x,rz=b.z-z;if(Math.abs(rx)>b.hw+want+1||Math.abs(rz)>b.hd+want+1)continue;
  var pad=.6,hx=b.hw+pad,hz=b.hd+pad;if(Math.abs(rx)<hx&&Math.abs(rz)<hz){hx=b.hw;hz=b.hd;if(Math.abs(rx)<hx&&Math.abs(rz)<hz)continue}
  var t0=0,t1=best;if(Math.abs(sx)<1e-6){if(Math.abs(rx)>hx)continue}else{var a=(rx-hx)/sx,c=(rx+hx)/sx;t0=Math.max(t0,Math.min(a,c));t1=Math.min(t1,Math.max(a,c))}
  if(Math.abs(sz)<1e-6){if(Math.abs(rz)>hz)continue}else{var a2=(rz-hz)/sz,c2=(rz+hz)/sz;t0=Math.max(t0,Math.min(a2,c2));t1=Math.min(t1,Math.max(a2,c2))}
  if(t0<t1&&t0<best)best=t0}return best}
camUpd=function(){CUF1();var golf=typeof GOLFG!=="undefined"&&GOLFG;if(OPT.fp||golf){CFD=null;return}
 var t=pl.position;if(!CAMIN||drv>=0){var ty=t.y||0,dx=cam.position.x-t.x,dz=cam.position.z-t.z,d0=Math.hypot(dx,dz);if(d0>.5){var h0=cam.position.y-ty-1.5,R=Math.hypot(d0,h0),sx=dx/d0,sz=dz/d0,room=camRoom(t.x,t.z,sx,sz,d0+.3),d=Math.max(.4,Math.min(d0,room-.3));
   if(CFD==null||CFD>d0)CFD=d0;CFD+=(d-CFD)*(d<CFD?.3:.07);if(CFD<d0-.05){cam.position.set(t.x+sx*CFD,ty+1.5+Math.sqrt(Math.max(h0*h0,R*R-CFD*CFD)),t.z+sz*CFD);cam.lookAt(t.x,1.5+ty,t.z)}}}
 else CFD=null;
 /* a wall right behind you indoors: don't fill the screen with your own back */
 if(drv<0&&RIDE<0){var near1=Math.hypot(cam.position.x-t.x,cam.position.z-t.z)<(pl.visible?1.9:2.2)&&cam.position.y-(t.y||0)<3;pl.visible=!near1;
  if(near1){var ux=Math.sin(cy),uz=Math.cos(cy);cam.position.y=(t.y||0)+1.7;cam.lookAt(t.x-ux*6,(t.y||0)+1.1,t.z-uz*6)}}};

/* ---------- 2. sell a truck (with the 10-second Undo) ---------- */
function truckWorth(f){var T0=TRUCKS[f.t];var tl=f.trl&&TRAILERS[f.trl.t]?TRAILERS[f.trl.t].price*.5:0;return Math.round((T0.price*.5*(.4+.6*Math.max(0,Math.min(100,f.cond))/100)+tl)/10)*10}
function sellTruck(i){var f=CO.fleet[i];if(!f)return;var T0=TRUCKS[f.t],why="";
 if(typeof MP!=="undefined"&&MP.on)why="Trucks can only be sold in a solo world";
 else if(CO.fleet.length<2)why="You need at least one truck";
 else if(i===drv)why="Get out of this truck first";
 else if((f.inv||[]).some(Boolean))why="Take the items out of this truck first (stand next to it and open 🎒 Inventory)";
 else if(f.trl&&((f.trl.mow||[]).length||(f.dl||0)>0))why="Unload its trailer first";
 else if(f.plow||(skidOK(f.t)&&skidOf(f)))why="Take the "+(f.plow?"plow":"skid or rig")+" off first (⚙️ Equipment & upgrades)";
 if(why){toast("🚚 "+why);SFX.play("buzz");return}
 var v=truckWorth(f);if(!confirm("Sell the "+T0.n+" #"+(i+1)+(f.trl?" and its trailer":"")+" for "+money(v)+"?"))return;
 reelIn(1);if(typeof XFER!=="undefined")XFER=null;
 CO.fleet.splice(i,1);if(drv>i)drv--;CO.money+=v;ledAdd("Truck sales",v);clearFleet();CO.fleet.forEach(function(g,j){mkFleet(j)});resizeInv();SFX.play("cash");GTI=-1;logEv("sell truck "+f.t);save();menu("Fleet");
 undoOffer("💰 Sold the "+T0.n+" for "+money(v)+".",function(){if(CO.money<v){toast("Not enough money to buy it back");return}CO.money-=v;ledBack("Truck sales",v);var at=Math.min(i,CO.fleet.length);CO.fleet.splice(at,0,f);if(drv>=at)drv++;clearFleet();CO.fleet.forEach(function(g,j){mkFleet(j)});resizeInv();toast("↩️ The "+T0.n+" is back")})}
var GPF1=gearPage;gearPage=function(i){var h=GPF1(i),f=CO.fleet[i];if(!f||GTI<0)return h;return h+`<div class="box"><h3>💰 Sell this truck</h3><div class="m">Pays about half the new price, less for wear. Frees a garage space.</div>${btn("Sell for "+money(truckWorth(f)),CO.fleet.length>1,"sellTruck("+i+")")}</div>`};

/* ---------- 3. a new truck never parks inside another one ---------- */
function spotFree(p,skip){return !CO.fleet.some(function(f,i){return i!==skip&&Math.hypot(f.x-p[0],f.z-p[1])<2.6})}
var BTF1=buyTruck;buyTruck=function(k){var n=CO.fleet.length;BTF1(k);if(CO.fleet.length===n)return;var f=CO.fleet[n];if(spotFree([f.x,f.z],n))return;
 for(var j=0;j<garageCap();j++){var s=parkSpot(j);if(!s||!spotFree(s.p,n))continue;f.x=s.p[0];f.z=s.p[1];f.h=s.h;if(FL[n]){FL[n].position.set(f.x,0,f.z);FL[n].rotation.y=f.h}save();return}};

/* saves that already have trucks parked inside each other: move the extra one to a free space */
setInterval(function(){if(mode!=="play"||!CO||!CO.fleet||typeof parkSpot!=="function"||(typeof coopGuest==="function"&&coopGuest()))return;
 for(var i=1;i<CO.fleet.length;i++){var f=CO.fleet[i];if(i===drv||f.on!=null)continue;var hit=false;for(var k=0;k<i;k++){var g=CO.fleet[k];if(g.on!=null)continue;if(k!==drv&&Math.hypot(f.x-g.x,f.z-g.z)<1.2)hit=true}if(!hit)continue;
  for(var j=0;j<garageCap();j++){var s=parkSpot(j);if(!s||!spotFree(s.p,i))continue;f.x=s.p[0];f.z=s.p[1];f.h=s.h;if(FL[i]){FL[i].position.set(f.x,0,f.z);FL[i].rotation.y=f.h}break}}},4000);

/* ---------- 4. trucks are sold with a bare bed: don't describe tanks they don't come with ---------- */
(function(){var D={h350:"One-ton dually with cabinets and a hose-ready bed for a spray skid.",h450:"Bigger cabinets and room for a mid-size spray skid.",h550:"Heavy-duty with big cabinets. Carries a large spray skid.",h650:"Medium-duty flatbed with underbody toolboxes. Carries the biggest skids.",
 cabover:"Flat-nose cabover with closed compartments that keep everything put. Made for multi-tank skids.",c3500:"Fast one-ton dually with a bed ready for a skid.",tincan:"Cabover with a long, low deck and closed lockers underneath. Carries the biggest skids.",
 r3500:"Hauls the most of any pickup in its class.",c4500:"Square-nosed medium-duty. Quickest truck in its class.",c5500:"Big cabinets and a strong frame for a large skid.",c6500:"Medium-duty stake bed. Carries the biggest skids.",
 r4500:"Turbo diesel with heavy springs for a heavy skid.",r5500:"Carries more than any other 5500, with deep cabinets.",r6500:"The heaviest hauler, with a stake deck.",t_s3500:"One-ton dually that rarely sees the mechanic.",t_d4500:"Short flat-nose cabover that turns tight in town, with closed lockers.",
 t_d5500:"Mid-size cabover with closed lockers. Made for multi-tank skids.",t_d6500:"Big cabover with lockers all round. Carries the biggest skids."};for(var k in D)if(TRUCKS[k]&&skidOK(k))TRUCKS[k].d=D[k]})();

/* ---------- 5. pop-up messages sit under the pest card, not on top of it ---------- */
setInterval(function(){var e=document.getElementById("toast");if(!e||e.style.display!=="block")return;var y=0;
 if(mode==="play")["hint","gfh","rch"].forEach(function(id){var h=document.getElementById(id);if(h&&getComputedStyle(h).display!=="none"&&h.innerText)y=Math.max(y,h.getBoundingClientRect().bottom)});
 e.style.top=y?Math.round(y+6)+"px":""},150);

/* ---------- 7. no rain or snow falling inside buildings ---------- */
(function(){var S0=snowFx,R0=rainFx;function dry(){return typeof CAMIN!=="undefined"&&CAMIN&&drv<0&&mode!=="title"}
 snowFx=function(){S0.apply(this,arguments);if(SNOWP&&dry())SNOWP.visible=false};
 rainFx=function(){R0.apply(this,arguments);if(RAINP&&dry())RAINP.visible=false}})();
