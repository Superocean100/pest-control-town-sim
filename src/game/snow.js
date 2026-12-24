/* Winter (1.0): snow days, plowing (truck plows, snow blowers, shovels), brine booms on tank trucks,
   ice melt, the snowy look, and the winter-only gear. Also the new job pieces for rodents, aeration,
   overseeding and bare ground / vegetation programs. Loaded after landwork.js. */

/* ---------- weather ---------- */
/* each winter day: inches of new snow, an ice morning, and the low temperature (°F) */
function winterWx(){if(season()!==3){CO.snowIn=0;CO.ice=0;CO.temp=null;return}
 /* the forecast from yesterday (tomorrow.js) */if(CO.tmr&&CO.tmr.d===CO.day&&CO.tmr.w){CO.snowIn=CO.tmr.w[0];CO.ice=CO.tmr.w[1];CO.temp=CO.tmr.w[2];return}
 var r=Math.random();CO.snowIn=r<.7?R([1,2,3,4,4,5,6,6,8,10,12,14]):0;CO.ice=CO.snowIn===0&&r<.9?1:0;CO.temp=Math.round(-8+Math.random()*38)}
function wxText(){if(season()!==3)return "";return (CO.snowIn?"🌨️ "+CO.snowIn+"\" snow":CO.ice?"🧊 Icy morning":"☁️ No new snow")+" · 🌡️ "+CO.temp+"°F"}
/* the customers who have a snow contract (most homes, nearly every business) */
function snowCust(c){if(c.emg)return false;var L=LOTS[c.lot];if(!L)return false;var h=0,s=String(c.id);for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return (h%100)<(L.pave&&L.pave.w>6?92:75)}
function snowDue(c){return (CO.snowIn>0||CO.ice>0)&&snowCust(c)}
function snowPrice(c){var L=LOTS[c.lot],a=L&&L.pave?L.pave.w*L.pave.d:0;return Math.round((30+a*1.1*(.8+Math.min(CO.snowIn||0,14)/10)+(CO.ice?15:0))/5)*5}
function jobBase(c){return season()===3&&!c.emg?snowPrice(c):c.price+(c.job&&c.job.extra||0)}

/* ---------- where things go on a lot ---------- */
function walkPt(L){var P=PROP[L.prop],hd=P.fl[1]/2,hw=P.fl[0]/2;if(L.lawn&&!(L.pave&&L.pave.w>6))return[L.x+(Math.random()-.5)*.6,L.lawn.z+(Math.random()-.5)*L.lawn.d*.6];var sd=Math.random()<.5?-1:1;return lw(L,sd*(1.8+Math.random()*Math.max(.5,hw*.6)),hd+1)}
function stepsPt(L){var P=PROP[L.prop];return lw(L,(Math.random()-.5)*1.2,P.fl[1]/2+.7)}
function edgePt(L){var P=PROP[L.prop],hw=P.fl[0]/2,hd=P.fl[1]/2,sd=Math.random()<.5?-1:1;return lw(L,sd*(hw+2.4),(Math.random()-.5)*P.fl[1]*.9-hd*.2)}

/* ---------- the winter job: plow, de-ice, walks, steps ---------- */
function snowJob(c,L,add){
 if(L.pave&&CO.snowIn>=1){var big=L.pave.w>6;add("plow",[L.pave.x,L.pave.z],big?"Plow the lot":"Plow the driveway",{hp:CO.snowIn>=8?1.4:1})}
 if(L.pave)add("deice",[L.pave.x+.6,L.pave.z+.6],big?"De-ice the lot":"De-ice the driveway");
 if(CO.snowIn>=1)for(var i=0,n=L.pave&&L.pave.w>6?2:1;i<n;i++)add("walk",walkPt(L));
 add("steps",stepsPt(L))}

/* ---------- extra job pieces for the other seasons ---------- */
function extraJob(c,L,sv,add,s,day){
 if(sv==="rodent"){if(!(c.rst>=day))add("rodstn",zonePos(L,"rodstn"));
  if(Math.random()<.35)add("ratburrow",yardPt(L));
  if(L.lawn&&Math.random()<.5){var p=R(["mole","mole","vole","gopher"]);add(p,rectPt(L.lawn,.7),null,{lawn:1})}}
 if(sv==="lawn"&&L.lawn&&(s===0||s===2)&&!(c.aer>=day-20)&&Math.random()<.35&&pestOpen("aerate")){add("aerate",[L.lawn.x-.4,L.lawn.z-.4],null,{lawn:1});add("overseed",[L.lawn.x+.4,L.lawn.z+.4],null,{lawn:1});c.job0x=(c.job0x||0)+Math.round(L.lawn.w*L.lawn.d*.35/5)*5+40}
 if(sv==="veg"){var pre=c.preV>=day,n=rint(3,6);if(pre)n=Math.max(0,Math.round(n*.25+Math.random()*.6));
  if(!pre)add("bareground",zonePos(L,"bareground"));
  for(var i=0;i<n;i++){var r=Math.random();if(r<.4)add("fenceweed",edgePt(L));else if(r<.75||!L.pave)add("gravelweed",edgePt(L));else add("crackweed",rectPt(L.pave,.9))}}}
/* which of a lot's beds are mulch (fixed by position, so everyone sees the same) */
function bedMulch(r){var h=Math.floor(Math.abs(r.x*7.31+r.z*3.17))%10;return h<4}

/* ---------- winter gear on trucks ---------- */
function plowFits(f,k){return TRUCKS[f.t].kg>=PLOWS[k].kg}
function buyPlow(ti,k){var f=CO.fleet[ti],P=PLOWS[k];if(!f||!P||season()!==3||lkd(P))return;if(!plowFits(f,k)){toast("That plow is too heavy for this truck");return}
 var tr=f.plow?Math.round(PLOWS[f.plow].price*.3):0;if(CO.money+tr<P.price){toast("Not enough money");return}if(typeof bigBuy==="function"&&!bigBuy(P.price-tr,"the "+P.n))return;
 CO.money-=P.price-tr;ledAdd("Snow gear",-(P.price-tr));f.plow=k;SFX.play("cash");haptic("success");toast("❄️ "+P.n+" mounted on "+TRUCKS[f.t].n+" #"+(ti+1)+(tr?" (old plow traded in for "+money(tr)+")":"")+". Drive over a snowy driveway or lot to plow it.");logEv("buy plow "+k+" truck "+ti);save();menu(tab)}
function buyBoom(ti,k){var f=CO.fleet[ti],B=BOOMS[k];if(!f||!B||season()!==3||lkd(B))return;if(coopGuest()){toast("Only the host can buy rigs in co-op");return}
 if(!skidOK(f.t)){toast("De-icer rigs need a 350-class or bigger truck");return}if(!skidFits("rig_"+k,f.t)){toast("Too heavy: the full "+B.tank+"-gal tank needs "+skidMinKg("rig_"+k)+" kg payload");return}
 if((f.tanks||[]).some(function(t){return t.g>0})){toast("Drain this truck's tanks first, so its skid can come off");return}
 if(CO.money<B.price){toast("Not enough money");return}if(typeof bigBuy==="function"&&!bigBuy(B.price,"the "+B.n))return;
 CO.money-=B.price;ledAdd("Snow gear",-B.price);var had=skidOf(f);mountSkid(ti,{k:"rig_"+k,inv:[]});SFX.play("cash");haptic("success");
 toast("🧂 "+B.n+" mounted on "+TRUCKS[f.t].n+" #"+(ti+1)+(had?" (its old skid went back to your shop)":"")+". Mix a liquid de-icer in its "+B.tank+"-gal tank, then drive over plowed pavement.");logEv("buy rig "+k+" truck "+ti);save();menu(tab)}
function plowAisle(){if(season()!==3)return `<div class="aisle"><div class="asign">❄️ Snow plows & brine booms</div><div class="m" style="padding:6px">Back in stock when winter comes. Winter lasts 10 days after fall.</div></div>`;
 var h=`<div class="aisle"><div class="asign">❄️ Snow plows (winter only)</div><div class="m" style="padding:4px 6px">Pick a plow, then tap the truck to mount it on. Heavy blades need heavy trucks. Your old plow is traded in for 30%.</div>`;
 PLK.forEach(function(k){var P=PLOWS[k],lk=lkd(P);h+=`<div class="row tdeal"><span><b>${P.n}</b><br><span class="m">${P.type} · ${P.d}</span><br><span class="chips"><i>↔️ ${Math.round(P.w/.3048*10)/10} ft pass</i><i>🏁 ${Math.round(P.spd*2.237)} mph plowing</i><i>🏋️ truck load ${P.kg}+ kg</i>${P.v?"<i>💪 deep snow</i>":""}${P.box?"<i>📦 no spill</i>":""}</span></span><span class="btnrow">`
  +(lk?`<span class="m">🔒 Level ${P.lvl}</span>`:CO.fleet.map(function(f,i){return f.plow===k?`<span class="m">#${i+1} ✅</span>`:plowFits(f,k)?btn(money(P.price)+" → #"+(i+1),CO.money>=P.price-(f.plow?PLOWS[f.plow].price*.3:0),`buyPlow(${i},'${k}')`,1):""}).join(""))+`</span></div>`});
 h+=`</div><div class="aisle"><div class="asign">🧂 Liquid de-icer rigs (winter only, 350-class trucks and bigger)</div><div class="m" style="padding:4px 6px">Each rig is a complete system: its own tank, pump and a boom on the rear bumper. It mounts in place of your spray skid, which goes back to your shop (swap it back in spring from Fleet). Mix brine, magnesium chloride or calcium chloride in the rig tank and drive over plowed pavement.</div>`;
 BMK.forEach(function(k){var B=BOOMS[k],lk=lkd(B);h+=`<div class="row tdeal"><span><b>${B.n}</b><br><span class="m">${B.d}</span><br><span class="chips"><i>↔️ ${Math.round(B.w/.3048)} ft spray</i><i>🛢️ ${B.tank}-gal tank</i><i>💧 ${B.gpa} gal / 100 m²</i><i>🏋️ needs ${skidMinKg("rig_"+k)} kg payload</i></span></span><span class="btnrow">`
  +(lk?`<span class="m">🔒 Level ${B.lvl}</span>`:CO.fleet.map(function(f,i){return !skidFits("rig_"+k,f.t)?"":boomOf(f)===k?`<span class="m">#${i+1} ✅</span>`:btn(money(B.price)+" → #"+(i+1),CO.money>=B.price,`buyBoom(${i},'${k}')`,1)}).join("")||`<span class="m">Needs a 350-class or bigger truck that can carry it</span>`)+`</span></div>`});
 return h+`</div>`}
/* blade on the front, boom on the back, reels hidden: only in winter */
function snowGearSync(){var w=season()===3;FL.forEach(function(g,i){var f=CO.fleet[i];if(!g||!f)return;var sig=(w?"w":"s")+(f.plow||"")+"/"+(f.boom||"")+"/"+(f.skid||"");if(g._sg===sig)return;g._sg=sig;
 if(g._sgm){g.remove(g._sgm);g._sgm=null}(g.reelMs||[]).forEach(function(m){m.visible=!w});if(!w)return;var M=TRUCKS[f.t].m,G=new T.Group();g._sgm=G;g.add(G);
 if(f.plow){var P=PLOWS[f.plow],bl=box(P.w,.75,.18,P.col,0,.55,M.L/2+.75,G);if(P.v){bl.scale.x=P.w/2+.05;bl.position.x=-P.w/4;bl.rotation.y=-.25;var b2=box(P.w/2+.05,.75,.18,P.col,P.w/4,.55,M.L/2+.75,G);b2.rotation.y=.25}
  if(P.box){box(.12,.75,.9,P.col,-P.w/2,.55,M.L/2+.4,G);box(.12,.75,.9,P.col,P.w/2,.55,M.L/2+.4,G)}box(.5,.3,.6,0x333333,0,.55,M.L/2+.35,G);box(.08,.9,.08,0x222222,-.6,.9,M.L/2+.3,G);box(.08,.9,.08,0x222222,.6,.9,M.L/2+.3,G)}
 if(f.boom&&!(skidOf(f)&&SKIDS[skidOf(f)].rig)){var B=BOOMS[f.boom];box(B.w,.1,.1,0x777777,0,.55,-M.L/2-.35,G);box(.12,.5,.12,0x555555,0,.8,-M.L/2-.25,G);for(var x=-B.w/2+.2;x<=B.w/2;x+=.45)box(.06,.12,.06,0x2a6aaa,x,.46,-M.L/2-.35,G)}})}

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

/* ---------- the snowy look ---------- */
var SNOWP=null,SNOWG=null,WLOOK=null;
function snowFx(dt){var w=season()===3;if(w!==WLOOK){WLOOK=w;winterLook(w)}
 var fall=w&&(CO.snowIn>0)&&OPT.fx!==0;if(!SNOWP&&fall){var n=700,g=new T.BufferGeometry(),a=new Float32Array(n*3);for(var i=0;i<n*3;i+=3){a[i]=(Math.random()-.5)*60;a[i+1]=Math.random()*24;a[i+2]=(Math.random()-.5)*60}
  g.setAttribute("position",new T.BufferAttribute(a,3));SNOWP=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:.85,depthWrite:false}));sc.add(SNOWP)}
 if(!SNOWP)return;SNOWP.visible=fall;if(!fall)return;var me=npcMe(),p=SNOWP.geometry.attributes.position,a2=p.array,sp=1.4+Math.min(CO.snowIn,12)*.12;SNOWP.position.set(me.x,0,me.z);
 for(var i=0;i<a2.length;i+=3){a2[i+1]-=sp*dt;a2[i]+=Math.sin(a2[i+1]+i)*.3*dt;if(a2[i+1]<0){a2[i+1]=24;a2[i]=(Math.random()-.5)*60;a2[i+2]=(Math.random()-.5)*60}}p.needsUpdate=true}
function winterLook(on){if(MC[0x5f9e4a])MC[0x5f9e4a].color.setHex(on?0xe6ecf0:0x5f9e4a);
 if(SNOWG){ROOT.remove(SNOWG);SNOWG=null}
 if(on&&typeof BLOCKS!=="undefined"){SNOWG=new T.Group();var m=new T.MeshLambertMaterial({color:0xeef2f5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});BLOCKS.forEach(function(b){var q=new T.Mesh(BG,m);q.scale.set(b.x1-b.x0+3,.02,b.z1-b.z0+3);q.position.set((b.x0+b.x1)/2,.05,(b.z0+b.z1)/2);SNOWG.add(q)});ROOT.add(SNOWG)}
 updateLawns();for(var k in CHK){if(CHK[k].g)chunkDrop(CHK[k])}}
function updateSnowLawn(m){if(season()===3)m.material.color.setHex(0xf2f5f8)}

/* ---------- wrappers around the existing game ---------- */
/* commercial, public and rural properties can buy bare ground / vegetation programs (fence lines, gravel lots, cracks) */
["restaurant","warehouse","mall","hotel","gasstation","office","grocery","school","church","cityhall","library","firestation","hospital","citypark","ballpark","golfclub","campground","marina","fairground","ranch","apartment","farmhouse"].forEach(function(k){var Q=PROP[k];if(Q&&Q.svc&&Q.svc.indexOf("veg")<0)Q.svc.push("veg")});
(function(){
 var lt=landTick,cvT=0;landTick=function(dt){lt(dt);if(season()===3&&CO.snowIn==null)winterWx();snowGearSync();snowFx(dt);driveSnow(dt);
  /* snow sits on every driveway and lot that still needs plowing */
  cvT-=dt;if(cvT<=0){cvT=1;spots.forEach(function(s){if(s.done||s.p!=="plow"||!lawnRect(s))return;var o=SWATH[s.c+"/"+s.p];if(!o||o.s!==s)swathOf(s)})}};
 var ul=updateLawn;updateLawn=function(li){ul(li);var m=LAWNS[li];if(m)updateSnowLawn(m)};
 var tc=tcol;tcol=function(x,z,h,b){var c=tc(x,z,h,b);if(season&&CO&&season()===3&&h>-.25){var k=new T.Color(c).lerp(new T.Color(0xeef2f5),h>30?.95:.9);return k.getHex()}return c};
 var ld=landDone;landDone=function(cu,s,k){ld(cu,s,k);var t=TOOLS[k]||{};
  if(s.p==="aerate"){cu.health=Math.min(100,cu.health+6);cu.aer=CO.day}
  if(s.p==="overseed"){cu.health=Math.min(100,cu.health+(t.seedx?18:10));var cost=Math.round(LOTS[cu.lot].lawn.w*LOTS[cu.lot].lawn.d*.08);CO.money-=cost;ledAdd("Products",-cost);toast("🌱 Seed used: "+money(cost))}};
 var gh=grabHose;grabHose=function(ti,j){if(season()===3){toast("❄️ In winter the hose reels are off. Your tank feeds the de-icer boom: drive over plowed pavement to spray.");SFX.play("buzz");return}gh(ti,j)};
 var ok0=ownKind;ownKind=function(w,tier){var r=ok0(w,tier);if(r)return r;var best=null;allToolSpots().forEach(function(k){var t=TOOLS[k];if(t&&t.also&&t.also.indexOf(w)>=0)best=k});if(best)return best;
  if(w==="plow"&&CO.fleet.some(function(f){return f.plow}))return "truckplow";return null};
 var gj=genJob;genJob=function(c){var j=gj(c);if(c.job0x){j.extra=c.job0x;c.job0x=0}return j}})();

/* beta only: jump to the start of a season to try it (never in the live game) */
function betaSeason(i){if(CHANNEL!=="beta"||coopGuest())return;var st=[1,31,61,91][i],y=Math.floor((CO.day-1)/100)*100;if(!confirm("Beta test: skip to the start of "+SEAS[i].n+"? The day ends now."))return;CO.day=y+st-1;if(CO.day<1)CO.day=y+100+st-1;endDay()}
setTimeout(function(){if(CHANNEL!=="beta"||typeof TABS==="undefined")return;var J=TABS.Jobs;TABS.Jobs=function(){return J.apply(this,arguments)+`<div class="box"><h3>🧪 Beta tester</h3><div class="m">Only in beta. Skip to the start of a season, or add money to try new things.</div><div class="btnrow">${SEAS.map(function(S,i){return `<button class="b" onclick="betaSeason(${i})">${S.e} ${S.n}</button>`}).join("")}</div><div class="btnrow">${[1000,10000,100000,1000000].map(function(v){return `<button class="b" onclick="betaMoney(${v})">💵 +${money(v)}</button>`}).join("")}</div></div>`}},0);

function betaMoney(v){if(CHANNEL!=="beta"||coopGuest())return;CO.money+=v;ledAdd("Beta test money",v);SFX.play("cash");toast("🧪 Beta test money: +"+money(v));save();menu("Jobs")}
