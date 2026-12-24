/* "Boost & Body", the tuning shop at every racetrack: car showroom, body kits, upgrades, a tuning computer and a rolling-road dyno.
   Like the trucks on dealer lots, it's placed when you come near and is never part of world building, so no world's land changes.
   It stands in the strip beside the grandstand, always inside one chunk, open side facing the track (+z). */
var TSH={},TSHR=null,TSHT=0,TSHN="Tuning shop",TSW=24,TSD=11;
function tshPlace(T0){if(T0._ts)return T0._ts;var g=trackGates(T0)[0],s=[[32,0],[160,0]].map(function(q){var b=99;g.forEach(function(d){b=Math.min(b,Math.abs(d-q[0]))});return[q[0],b]}),x=s[1][1]>=s[0][1]?160:32;return T0._ts={x:T0.x0+x,z:T0.z0+5.5,key:T0.key,T0:T0}}
/* spots around the shop, from the middle of its back wall */
var TSP={dyno:[-6.6,5.4],pc:[1.7,3.3],show:[8,5.6],out:[9.6,17],park:[[2.6,17],[-1.4,17.4],[-11.6,17.4]]};
function tshBuild(s){var g=new T.Group(),B=new Batch(),R0=new Batch(),X=s.x,Z=s.z,W=TSW,D=TSD,H=4.8,WL=0xd9dce0,DK=0x2b2f36,RD=0xc23a2b,i;g.position.set(X,0,Z);
 B.add(W+1,.1,D+.6,0x8f949a,0,.05,D/2);B.add(W+1,.07,12.5,0x4a4d52,0,.04,D+6.4);[-9.8,-3.4].forEach(function(x){B.add(.14,.02,11.5,0xf2c230,x,.09,D+6)});[.6,4.6].forEach(function(x){B.add(.12,.02,6,0xf4f4f4,x,.09,D+6)});
 function wall(w,h,d,c,x,y,z,k){B.add(w,h,d,c,x,y,z);if(k)col(X+x,Z+z,w,d)}
 wall(W,H,.3,WL,0,H/2,.15,1);wall(.3,H,D,WL,-W/2+.15,H/2,D/2,1);wall(.3,H,D,WL,W/2-.15,H/2,D/2,1);wall(.24,H,6.4,WL,-1,H/2,3.4,1);wall(.5,H,.5,DK,-1,H/2,D-.3,1);B.add(W,.7,.3,RD,0,.4,.34);
 B.add(W+.3,1.5,.4,DK,0,H+.1,D);B.add(W+.3,.14,.46,RD,0,H-.6,D);
 /* dyno: steel plate, two pairs of drums, tie-down rails, fan and a wall screen */
 var y=.1,dx=TSP.dyno[0],dz=TSP.dyno[1];B.add(3.6,.05,6.6,0x6d7278,dx,y+.01,dz);[-1.32,1.32].forEach(function(o){B.add(2.7,.03,1.05,0x1a1c1f,dx,y+.04,dz+o)});[-1,1].forEach(function(q){B.add(.12,.12,6.6,0xf2c230,dx+q*1.86,y+.06,dz)});
 wall(1.5,1.5,.5,0x3a3f46,dx,.85,1,1);B.add(2.4,1.3,.08,0x15181c,dx,3.1,.36);GSET(g,dx,3.1,.41);
 /* tool boxes, tire racks, a lift post look and kit parts on the wall */
 wall(1.5,1.15,.6,RD,-10.6,.68,.7,1);B.add(1.4,.04,.62,0xe8e8e8,-10.6,1.27,.7);[.35,.65,.95].forEach(function(q){B.add(1.3,.03,.02,0x222222,-10.6,q,1.01)});wall(2,.12,.6,0x555a60,-2.7,1.3,.65,0);wall(2,.12,.6,0x555a60,-2.7,2.3,.65,1);
 for(i=0;i<8;i++){cyl(.34,.24,0x1c1c1c,-3.4+(i%4)*.45,i<4?1.7:2.7,.66,g,"x");cyl(.19,.25,0xb8bcc0,-3.4+(i%4)*.45,i<4?1.7:2.7,.66,g,"x")}
 [[0xd23a2a,3.4],[0x2a6fd6,6.4],[0xf2a900,9.4]].forEach(function(q,n){B.add(1.8,.34,.16,q[0],q[1],3.1,.4);B.add(1.5,.06,.34,q[0],q[1],3.75,.5);[-.6,.6].forEach(function(o){B.add(.06,.3,.1,DK,q[1]+o,3.6,.42)})});
 /* counter with the tuning computer */
 var cx=TSP.pc[0],cz=1.9;wall(2.6,1.05,.9,DK,cx,.62,cz,1);B.add(2.7,.07,1,0xe8e8e8,cx,1.17,cz);B.add(.95,.6,.06,0x15181c,cx-.3,1.66,cz-.1);B.add(.1,.2,.1,0x333333,cx-.3,1.28,cz-.1);B.add(.8,.03,.26,0x333333,cx-.3,1.22,cz+.26);B.add(.86,.5,.02,0x3987e5,cx-.3,1.66,cz-.06);B.add(.5,.03,.02,0xffffff,cx-.35,1.55,cz-.045);
 var mn=hndMan(2);if(mn.bx)mn.bx.visible=false;mn.position.set(cx+.6,.1,1);g.add(mn);
 /* turntable for the car on show */
 cyl(3,.12,0x3a3f46,TSP.show[0],.16,TSP.show[1],g);cyl(3.04,.05,RD,TSP.show[0],.13,TSP.show[1],g);
 B.mesh(g);R0.add(W+.4,.25,D+.4,0x4a4f57,0,H+.1,D/2);R0.add(W-1,.08,.2,0xfff6d8,0,H-.1,D*.35);R0.add(W-1,.08,.2,0xfff6d8,0,H-.1,D*.7);s.roof=R0.mesh(g);
 g.add(tshSign("BOOST & BODY","TUNING · BODY KITS · DYNO",W*.62,1.36,0,H+.12,D+.22));
 var ks=CARK.slice().sort(function(a,b){return CARS[a].price-CARS[b].price}),n=Math.floor(h2(s.T0.gx,s.T0.gz,wsd()+2210)*ks.length);
 s.cars=[[ks[n%ks.length],TSP.show[0],TSP.show[1],.6,.22,4.6],[ks[(n+1)%ks.length],TSP.out[0],TSP.out[1],Math.PI,.09,4.4]];if(ks.length<2)s.cars.length=1;
 var BR=PAINT.filter(function(c){return (c>>16&255)+(c>>8&255)+(c&255)>300});s.cars.forEach(function(q,j){var o=new T.Mesh(dlGeo(q[0],BR[(Math.floor(h2(s.T0.gx,s.T0.gz,wsd()+2211)*97)+j*3)%BR.length]),BMAT);o.position.set(q[1],q[4],q[2]);o.rotation.y=q[3];g.add(o);col(X+q[1],Z+q[2],j?2.1:4.2,j?4.7:4.2)});s.g=g;return s}
/* the dyno's wall screen shows the last run */
function GSET(g,x,y,z){var cv=document.createElement("canvas");cv.width=384;cv.height=208;var tx=new T.CanvasTexture(cv),m=new T.Mesh(new T.PlaneGeometry(2.3,1.24),new T.MeshBasicMaterial({map:tx}));m.position.set(x,y,z);g.add(m);g.scr={cv:cv,tx:tx};dynDraw(cv,null)}
function tshSign(a,b,w,h,x,y,z){var cv=document.createElement("canvas");cv.width=1024;cv.height=Math.round(1024*h/w);var c=cv.getContext("2d");c.fillStyle="#1c2026";c.fillRect(0,0,cv.width,cv.height);c.textAlign="center";c.fillStyle="#fff";c.font="italic 900 "+Math.round(cv.height*.56)+"px system-ui,sans-serif";c.fillText(a,512,cv.height*.58);c.fillStyle="#f2c230";c.font="700 "+Math.round(cv.height*.24)+"px system-ui,sans-serif";c.fillText(b,512,cv.height*.88);
 var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}));m.position.set(x,y,z);return m}
function tshTick(dt){TSHT-=dt;if(TSHT>0)return;TSHT=.2;if(TSHR!==ROOT){TSHR=ROOT;TSH={}}if(typeof countryOn!=="function"||!countryOn()||!CARK.length)return;var X=pl.position.x,Z=pl.position.z,gx=Math.floor(X/TRS),gz=Math.floor(Z/TRS),a,b;
 for(a=-1;a<=1;a++)for(b=-1;b<=1;b++){var T0=trkCell(gx+a,gz+b);if(!T0)continue;var s=TSH[T0.key],p=s||tshPlace(T0),d=Math.max(Math.abs(p.x-X),Math.abs(p.z-Z));if(!s&&d<150){s=TSH[T0.key]=tshBuild({x:p.x,z:p.z,key:p.key,T0:T0});ROOT.add(s.g);s.on=1}}
 for(var k in TSH){s=TSH[k];d=Math.max(Math.abs(s.x-X),Math.abs(s.z-Z));if(s.on&&d>210){ROOT.remove(s.g);s.on=0}else if(!s.on&&d<170){ROOT.add(s.g);s.on=1}if(s.on)s.roof.visible=!(Math.abs(X-s.x)<TSW/2&&Z>s.z&&Z<s.z+TSD+1)}
 var w=CO.wpP;if(w&&w[2]==="tsh"&&Math.hypot(w[0]-X,w[1]-Z)<30)CO.wpP=null}
/* the shop you're at (inside or on its apron) */
function tshNear(m){for(var k in TSH){var s=TSH[k];if(s.on&&Math.abs(pl.position.x-s.x)<TSW/2+(m||4)&&pl.position.z>s.z-3&&pl.position.z<s.z+TSD+13+(m||4))return s}return null}
function tshAtPc(){if(drv>=0||RIDE>=0||PFL)return null;var s=tshNear(1);return s&&Math.hypot(pl.position.x-s.x-TSP.pc[0],pl.position.z-s.z-TSP.pc[1])<2.4?s:null}
function tshLook(){if(drv>=0)return null;var s=tshNear(1);if(!s||!s.cars)return null;for(var i=0;i<s.cars.length;i++)if(Math.hypot(pl.position.x-s.x-s.cars[i][1],pl.position.z-s.z-s.cars[i][2])<4.2)return s.cars[i][0];return null}
function tshOnDyno(){var f=carOn();if(!f)return null;var s=tshNear(1);if(!s)return null;return Math.abs(f.x-s.x-TSP.dyno[0])<1.5&&Math.abs(f.z-s.z-TSP.dyno[1])<1.9&&Math.abs(Math.sin(f.h))<.35?s:null}
/* your cars parked at the shop */
function tshCars(){var s=tshNear();return s?CO.fleet.map(function(f,i){return i}).filter(function(i){var f=CO.fleet[i];return isCar(f.t)&&f.on==null&&Math.abs(f.x-s.x)<TSW/2+14&&Math.abs(f.z-s.z-9)<26}):[]}
function nearestTrack(){if(!CO||typeof trkCell!=="function"||!countryOn())return null;var gx=Math.floor(pl.position.x/TRS),gz=Math.floor(pl.position.z/TRS),b=null,bd=1e9;for(var r=0;r<16;r++){if(b&&(r-1)*TRS>bd)break;for(var a=-r;a<=r;a++)for(var c=-r;c<=r;c++){if(Math.max(Math.abs(a),Math.abs(c))!==r)continue;var T0=trkCell(gx+a,gz+c);if(!T0)continue;var d=Math.hypot(T0.X-pl.position.x,T0.Z-pl.position.z);if(d<bd){bd=d;b=T0}}}return b?{T0:b,d:bd}:null}
function tshGPS(){var n=nearestTrack();if(!n){toast("🏁 No racetrack nearby. Drive further out and try again.");return}var p=tshPlace(n.T0);CO.wp=null;CO.wpP=[p.x,p.z+18,"tsh"];resume();toast("🏁 GPS set: "+TRKI[n.T0.t].n+" and its tuning shop, "+Math.round(n.d)+" m away. Follow the blue arrow.")}

/* ---------- buying a car: the same three ways home as a truck ---------- */
function tshStore(){var s=tshNear(20);return s?{k:"tune",n:TSHN,tsh:s,m:[s.x,s.z+8],L:{x:s.x,z:s.z+6,f:1,prop:s.T0.prop,lot:0}}:null}
(function(){var B0=brandStore;brandStore=function(k){return isCar(k)?tshStore():B0(k)};
 var S0=storeSpot;storeSpot=function(s,k){if(!s.tsh)return S0(s,k);for(var i=0;i<TSP.park.length;i++){var q=[s.tsh.x+TSP.park[i][0],s.tsh.z+TSP.park[i][1]];if(ydEmpty([q[0],q[1],0]))return{p:q,h:0}}return{p:[s.tsh.x+2.6,s.tsh.z+22.5],h:Math.PI/2}};
 var T0=buyTruck;buyTruck=function(k,how){if(isCar(k)){if(hostOnlyBuy()){toast("👑 Only the host can buy sports cars");SFX.play("buzz");return}if(!tshStore()&&!MP.exec){toast("🏁 Sports cars are sold at racetrack tuning shops");return}how=how||"drive"}var n=CO.fleet.length,r=T0(k,how);if(isCar(k)&&CO.fleet.length>n){carX(CO.fleet[n]);CSH.u=truckUid(CO.fleet[n]);save()}return r};
 var J=TABS["Bring it home"];TABS["Bring it home"]=function(){var h=J();return BUYK&&isCar(BUYK)?h.replace("Back to the dealer","Back to the tuning shop").replace("at this dealer first","next to the tuning shop first").replace("Dealer delivery","Shop delivery").replace("The truck you came in","What you came in"):h};
 /* the buttons on foot */
 var A0=actCtx;actCtx=function(){var c=A0(),s;if(drv>=0||RIDE>=0)return c;if(tshAtPc())return{l:"Tune",tsh:1};if((!c||c.look||c.rv)&&tshLook())return{l:"Look",tcar:tshLook()};return c};
 var A1=act;act=function(){if(DYN){dynStop();return}var c=mode==="play"?actCtx():null;if(c&&c.tsh){SFX.play("click");CSH.v=tshCars().length?"tune":"show";menu(TSHN);return}
  if(c&&c.tcar){var q=CARS[c.tcar];SFX.play("click");toast(q.emoji+" <b>"+q.name+"</b>: "+money(q.price)+(CO.lvl<q.level?" · unlocks at level "+q.level:" · buy it at the counter"));return}return A1()};
 var P0=tblTabs;tblTabs=function(){var o=P0();if(tshNear())o.push(TSHN);return o};
 var G0=gearPage;gearPage=function(i){var f=CO.fleet[i];if(!f||!isCar(f.t))return G0(i);var x=carX(f),c=CARS[f.t],p=carPeaks(f,1),S=carSpec(f);
  return `<div class="box"><div class="btnrow">${btn("⬅ All trucks",1,"gearBack()")}</div><h3>${c.emoji} ${c.name} #${i+1}</h3>${carPic(f.t,f.paint,x.kit)}<div class="m">${c.desc}</div>`+row("Condition",Math.round(f.cond)+"%")+bar(f.cond/100,f.cond>60?"#6fcf74":f.cond>30?"#f2a900":"#e0533d")+(f.cond<99?`<div class="btnrow">${btn("🛠️ Tune-up "+money(tuneCost(f)),CO.money>=tuneCost(f),`tuneUp(${i})`,1)}</div>`:"")
   +row("Power (engine)",Math.round(p.hp)+" hp · "+Math.round(p.tq)+" lb-ft")+row("Weight",Math.round(S.kg/.4536).toLocaleString("en-US")+" lb")+row("Body kit",x.kit?carKit(c,x.kit).name:"Stock")+row("Storage",truckUsed(i)+"/"+truckSlots(i)+" slots")+`<div class="m">Body kits, upgrades and tuning are at the tuning shop beside every racetrack.</div>${btn("🏁 GPS to the nearest one",1,"tshGPS()")}</div>`
   +`<div class="box"><h3>💰 Sell this car</h3><div class="m">Pays 50% of the price, plus 50% of the kits and upgrades you bought for it.</div>${btn("Sell for "+money(truckWorth(f)),CO.fleet.length>1,"sellTruck("+i+")")}</div>`}})();

/* ---------- kits, upgrades and tuning (the host's phone does the change in co-op) ---------- */
function carDo(u,what,a,b){var i=byUid(u),f=CO.fleet[i];if(!f||!isCar(f.t))return;var c=CARS[f.t],x=carX(f),K,cost;
 if(what==="kit+"||what==="up"){if(hostOnlyBuy()){toast("👑 Only the host can buy kits and upgrades");SFX.play("buzz");return}}
 if(what==="kit+"){K=carKit(c,a);if(!K||x.own[a])return;if(CO.money<K.price)return buyNo("💸 Not enough money: you need "+money(K.price)+".");CO.money-=K.price;ledAdd("Car parts",-K.price);x.own[a]=1;x.kit=a;SFX.play("level");toast("🏎️ "+K.name+" kit fitted to the "+c.name);logEv("kit "+f.t+" "+a)}
 else if(what==="kit"){if(a&&!x.own[a])return;x.kit=a||"";SFX.play("latch")}
 else if(what==="up"){var n=x.up[a]||0;if(!CUP[a]||n>=CUP[a].p.length)return;cost=carUpCost(c,a,n);if(CO.money<cost)return buyNo("💸 Not enough money: you need "+money(cost)+".");CO.money-=cost;ledAdd("Car parts",-cost);x.up[a]=n+1;SFX.play("level");toast(CUP[a].e+" "+CUP[a].n+" upgraded on the "+c.name);logEv("carup "+f.t+" "+a+x.up[a])}
 else if(what==="tune"){if(a==="e85"){if((x.up.eng||0)<2)return;x.tn.e85=b?1:0}else if(a==="reset")x.tn={};else if(CTN[a]&&isFinite(b)&&carTuneOK(f,a))x.tn[a]=Math.round(Math.max(CTN[a].min,Math.min(CTN[a].max,+b))*100)/100}
 else if(what==="dyno"&&a&&a.length===4){x.dy=a.map(function(q){return Math.round(+q)||0})}else return;
 if(what!=="dyno"){if(what!=="tune"||a==="ride"||a==="reset")refreshTruck(i);if(i===drv)physDrop()}save();if(mode==="menu"&&!MP.exec)menu(tab)}
MP_FNS.push("carDo");CPQ.carDo=function(u,what,a){var f=CO.fleet[byUid(u)];if(!f||!isCar(f.t))return true;var c=CARS[f.t],K=what==="kit+"&&carKit(c,a);if(K)return bigBuy(K.price,"the "+K.name+" kit");if(what==="up"&&CUP[a]&&(carX(f).up[a]||0)<CUP[a].p.length)return bigBuy(carUpCost(c,a,carX(f).up[a]||0),CUP[a].n.toLowerCase()+" upgrade");return true};
/* bought here and now (not through a friend's phone): ask first */
function carBuy(u,what,a){if(!coopGuest()&&!CPQ.carDo(u,what,a))return;window.carDo(u,what,a)}

/* ---------- pages ---------- */
var CSH={v:"show",u:0,c:0,pv:null};
function carPic(k,p,kit,cls){return modelImg("c:"+k+"|"+(p||0)+"|"+(kit||""),cls||"cpic",CARS[k].emoji)}
function cshGo(v){CSH.v=v;CSH.pv=null;SFX.play("click");ui.scrollTop=0;menu(tab)}
function carStatBars(c,H){var o=[["Top speed",(c.topSpeed-16)/10],["Acceleration",(H.accel-.7)/.7],["Grip",(H.grip-.7)/.7],["Brakes",(H.brake-.7)/.7],["Drift",(H.drift-.7)/.7]];return `<div class="cst">${o.map(function(q){return `<span>${q[0]}</span><i><b style="width:${Math.round(Math.max(.05,Math.min(1,q[1]))*100)}%"></b></i>`}).join("")}</div>`}
function carChips(c){var E=c.engine;return `<span class="chips"><i>${E.hp} hp · ${E.torqueLbFt} lb-ft</i><i>${E.liters.toFixed(1)}L ${E.layout}${E.intake==="na"?"":" "+E.intake}</i><i>${c.drive.toUpperCase()}</i><i>${c.gearbox.gears.length}-speed ${c.gearbox.type}</i><i>${c.weightLb.toLocaleString("en-US")} lb</i><i>${c.storage.reduce(function(n,s){return n+s.slots},0)} slots</i></span>`}
function carCard(k,buy){var c=CARS[k],lk=CO.lvl<c.level,own=CO.fleet.filter(function(f){return f.t===k}).length,cl=c.fixed?0:CSH.c;return `<div class="box ccard">${carPic(k,cl,"")}<div><h3>${c.emoji} ${c.name}${own?" ✅":""}</h3><div class="m">${c.desc}</div>${carChips(c)}${carStatBars(c,c.handling)}<div class="row"><b>${money(c.price)}</b>${lk?`<span class="m">🔒 Level ${c.level}</span>`:buy?btn("Buy",CO.money>=c.price&&CO.fleet.length<garageCap(),`truckAsk('${k}')`,1):`<span class="m">Sold at racetracks</span>`}</div>${c.fixed?`<div class="m">Comes in its own color only.</div>`:""}</div></div>`}
function carSwatch(fn,cur){return `<div class="btnrow">${PAINT.map(function(c,i){return `<button class="sw${i===cur?" on":""}" aria-label="Color ${i+1}" style="background:${hex(c)}" onclick="${fn(i)}"></button>`}).join("")}</div>`}
TABS.Cars=function(){var my=CO.fleet.map(function(f,i){return i}).filter(function(i){return isCar(CO.fleet[i].t)}),L=CARK.slice().sort(function(a,b){return CARS[a].level-CARS[b].level||CARS[a].price-CARS[b].price});
 var h=`<div class="box"><h3>🏎️ Sports cars</h3><div class="m">Something to save up for while your techs earn. Buy them, fit body kits, and tune them on the dyno at the Boost &amp; Body shop beside any racetrack. You can race them, drive them on the road and carry them on your car haulers. They don't do jobs.</div>${btn("🏁 GPS to the nearest racetrack",1,"tshGPS()",1)}</div>`;
 if(my.length)h+=`<div class="box"><h3>Your cars</h3>${my.map(function(i){var f=CO.fleet[i],x=carX(f),c=CARS[f.t];return `<div class="row"><span>${carPic(f.t,f.paint,x.kit,"vpic")}<b>${c.name} #${i+1}</b><br><span class="m">${x.kit?carKit(c,x.kit).name+" kit":"Stock body"} · ${x.dy?x.dy[0]+" hp at the wheels":Math.round(carPeaks(f,1).hp)+" hp"} · ${Math.round(f.cond)}%</span></span>${btn("Open",1,`menu('Fleet');gearOpen(${i})`,1)}</div>`}).join("")}</div>`;
 return h+L.map(function(k){return carCard(k,!!tshStore())}).join("")};
TABS[TSHN]=function(){var L=tshCars(),i=byUid(CSH.u);if(L.indexOf(i)<0){i=drv>=0&&L.indexOf(drv)>=0?drv:L.length?L[0]:-1;CSH.u=i>=0?truckUid(CO.fleet[i]):0}
 var V=[["show","🏎️ Showroom"],["kit","🧩 Body kits"],["up","🔧 Upgrades"],["tune","💻 Tune"]],v=CSH.v,f=CO.fleet[i],h=`<div class="box"><h3>🏁 Boost &amp; Body</h3><div class="btnrow">${V.map(function(q){return btn(q[1],1,`cshGo('${q[0]}')`,q[0]===v)}).join("")}</div>`;
 if(v!=="show"){if(!f)return h+`<div class="m">Park one of your sports cars here first, inside or in front of the shop.</div></div>`;
  h+=(L.length>1?`<div class="btnrow">${L.map(function(n){return btn(CARS[CO.fleet[n].t].name+" #"+(n+1),1,`CSH.u=${truckUid(CO.fleet[n])};CSH.pv=null;menu(tab)`,n===i)}).join("")}</div>`:"")}
 h+=`</div>`;if(v==="show")return h+`<div class="box"><b>Color</b>${carSwatch(function(n){return `CSH.c=DPC=${n};menu(tab)`},CSH.c)}</div>`+CARK.slice().sort(function(a,b){return CARS[a].price-CARS[b].price}).map(function(k){return carCard(k,1)}).join("");
 return h+(v==="kit"?cshKits(f,i):v==="up"?cshUps(f):cshTune(f,i))};
function cshKits(f,i){var c=CARS[f.t],x=carX(f),pv=CSH.pv==null?x.kit:CSH.pv,K=carKit(c,pv);
 var h=`<div class="box ckit">${carPic(f.t,f.paint,pv,"cbig")}<div><h3>${K?K.name:"Stock body"}${pv===x.kit?" ✅ on your car":""}</h3><div class="m">${K?K.desc:"The way it left the factory."}</div>`;
 if(K){var d=[];[["grip","grip"],["accel","acceleration"],["brake","braking"],["drift","drift"]].forEach(function(q){var n=Math.round(((K.handling&&K.handling[q[0]]||1)-1)*100);if(n)d.push((n>0?"+":"−")+Math.abs(n)+"% "+q[1])});if(K.weightAdd)d.push((K.weightAdd>0?"+":"−")+Math.abs(K.weightAdd)+" lb");if(K.topSpeedAdd)d.push((K.topSpeedAdd>0?"higher":"lower")+" top speed");h+=`<span class="chips">${(CNOS[f.t]===pv?"<i>🧴 comes with nitrous</i>":"")+d.map(function(q){return "<i>"+q+"</i>"}).join("")||"<i>looks only</i>"}</span>`}
 h+=`<div class="btnrow">${pv===x.kit?"":K&&!x.own[pv]?btn("Buy and fit · "+money(K.price),CO.money>=K.price,`carBuy(${f.uid},'kit+','${pv}')`,1):btn(K?"Fit it (yours)":"Back to stock (free)",1,`carDo(${f.uid},'kit','${pv}')`,1)}</div></div></div><div class="box"><b>Try one on</b><div class="btnrow">`+[{id:"",name:"Stock",price:0}].concat(c.kits).map(function(k){return `<button class="b kpk${k.id===pv?" p":""}" onclick="CSH.pv='${k.id}';SFX.play('click');menu(tab)">${carPic(f.t,f.paint,k.id,"kpic")}<br>${k.name}<br><span class="m">${!k.id||x.own[k.id]?"Yours":money(k.price)}</span></button>`}).join("")+`</div><div class="m">Kits you buy stay yours. Switch between them, or back to stock, for free.</div></div>`;
 return h+(c.fixed?"":`<div class="box"><b>Paint</b> <span class="m">$150</span>${carSwatch(function(n){return `paintTruck(${i},${n})`},f.paint)}</div>`)}
function cshUps(f){var c=CARS[f.t],x=carX(f);return `<div class="box">`+CUPK.map(function(k){var U=CUP[k],n=x.up[k]||0,m=U.p.length;return `<div class="row"><span><b>${U.e} ${U.n}</b> <span class="cdt">${U.p.map(function(_,j){return j<n?"●":"○"}).join("")}</span><br><span class="m">${n<m?carUpText(c,k,n):"Fully upgraded"}</span></span>${n<m?btn(money(carUpCost(c,k,n)),CO.money>=carUpCost(c,k,n),`carBuy(${f.uid},'up','${k}')`,1):`<span class="m">Max ✅</span>`}</div>`}).join("")+`</div>`}
function cshTune(f,i){var c=CARS[f.t],x=carX(f),k=carKnock(f),b=carPeaks(f,0),dl=x.dy;
 var ks=k<=-1?["✅ No knock","Room to go further"]:k<=0?["✅ No knock","Right at the edge"]:k<1.5?["⚠️ Light knock","Losing power and slowly wearing the engine"]:["🛑 Heavy knock","Losing a lot of power and damaging the engine"];
 var h=`<div class="box"><div class="row"><span><b>${CTN_K[k<=0?0:k<1.5?1:2]}${ks[0].slice(ks[0].indexOf(" ")+1)}</b><br><span class="m">${ks[1]}</span></span><span style="text-align:right"><b>${dl?dl[0]+" hp · "+dl[2]+" lb-ft":"Not measured yet"}</b><br><span class="m">${dl?"last dyno run, at the wheels":"drive it onto the dyno"}</span></span></div><div class="m">Change something, then drive onto the rollers in the left bay and run the dyno to see what it did.</div></div><div class="box">`;
 CTNK.forEach(function(q){var t=CTN[q];if(t.f&&!carBoosted(c))return;var v=carTune(f,q),dp=t.s<.05?2:t.s<1?1:0,ok=carTuneOK(f,q),sg=t.pm&&v>0?"+":"";
  h+=ok?`<div class="row sld"><span><b>${t.n}</b><br><span class="m">${t.d}</span></span><span class="sv"><button class="b sm" onclick="carDo(${f.uid},'tune','${q}',${(v-t.s).toFixed(2)})">−</button><input type="range" min="${t.min}" max="${t.max}" step="${t.s}" value="${v}" onchange="carDo(${f.uid},'tune','${q}',+this.value)" oninput="this.parentNode.querySelector('b').textContent=(${t.pm?1:0}&&this.value>0?'+':'')+(+this.value).toFixed(${dp})+'${t.u}'"><button class="b sm" onclick="carDo(${f.uid},'tune','${q}',${(v+t.s).toFixed(2)})">+</button><b>${sg+v.toFixed(dp)+t.u}</b></span></div>`
   :`<div class="row"><span><b>${t.n}</b></span><span class="m">🔒 ${CUP[t.n0[0]].n}${t.n0[1]>1?" stage "+t.n0[1]:""}</span></div>`});
 h+=`<div class="row"><span><b>Fuel</b><br><span class="m">E85 resists knock, so it takes more boost and timing.</span></span>${(x.up.eng||0)>=2?`<span>${btn("93 pump",1,`carDo(${f.uid},'tune','e85',0)`,!carE85(f))} ${btn("E85",1,`carDo(${f.uid},'tune','e85',1)`,carE85(f))}</span>`:`<span class="m">🔒 Engine stage 2</span>`}</div><div class="btnrow">${btn("↺ Back to stock tune",1,`carDo(${f.uid},'tune','reset')`)}</div></div>`;return h}
var CTN_K=["✅ ","⚠️ ","🛑 "];

/* ---------- the dyno: a full-throttle pull on the rollers, measured at the wheels ---------- */
var DYN=null,DYL={};
function dynStart(){var s=tshOnDyno(),f=carOn();if(!s||!f||DYN||Math.abs(tv)>1.5)return;var c=CARS[f.t],R=c.engine.redlineRpm,P=[],k=1-carLoss(c),u=truckUid(f);for(var r=1500;r<=R;r+=100){var t=carTq(f,r)*k;P.push([r,carHp(t,r),t])}
 f.x=s.x+TSP.dyno[0];f.z=s.z+TSP.dyno[1];f.h=Math.cos(f.h)>0?0:Math.PI;tv=0;physDrop();var g=FL[drv];g.position.set(f.x,.12,f.z);g.rotation.set(0,f.h,0);DYN={t:-.8,D:5.5,P:P,R:R,s:s,f:f,u:u,w:0,old:DYL[u],gear:c.gearbox.gears.reduce(function(b,q,i){return Math.abs(q-1.2)<Math.abs(c.gearbox.gears[b]-1.2)?i:b},0)};CARR.i=drv;document.getElementById("dyn").style.display="block";SFX.play("latch");logEv("dyno "+f.t)}
function dynStop(){if(!DYN)return;DYN=null;document.getElementById("dyn").style.display="none";SFX.engine(0,false)}
function dynTick(dt){var Q=DYN,nf=CO.fleet[drv];/* co-op updates replace the truck list, so go by the car's id */if(!nf||nf.uid!==Q.u){dynStop();return}Q.f=nf;var c=CARS[Q.f.t],S=carSpec(Q.f);Q.t+=dt;var q=Math.max(0,Math.min(1,Q.t/Q.D)),done=Q.t>Q.D,rp=done?Math.max(c.engine.idleRpm,Q.R-(Q.t-Q.D)*4200):1500+(Q.R-1500)*q*(.75+.25*q);
 CARR.rpm=Q.t<0?1200:rp;CARR.g=Q.gear+1;CARR.b=done?0:Math.min(1,q*4);Q.w=CARR.rpm/9.549/(c.gearbox.gears[Q.gear]*S.fin)*S.r*.35;SFX.engine(8+q*8,true);Q.n=done?Q.P.length:Q.P.filter(function(p){return p[0]<=rp&&Q.t>0}).length;
 FL[drv].position.y=.12+(done?0:Math.sin(Q.t*70)*.006);pl.position.set(Q.f.x,0,Q.f.z);if(done&&!Q.bl){Q.bl=1;SFX.blow&&c.engine.intake==="turbo"&&SFX.blow(1)}
 if((Q.dt=(Q.dt||0)-dt)<=0){Q.dt=.05;var cv=document.getElementById("dyng");dynDraw(cv,Q)}
 if(Q.t>Q.D+1.6){var p=dynPeak(Q.P),nw=[p.hp,p.hr,p.tq,p.tr];DYL[Q.u]=Q.P;var o=Q.old&&dynPeak(Q.old);dynDraw(Q.s.g.scr?Q.s.g.scr.cv:null,Q);if(Q.s.g.scr)Q.s.g.scr.tx.needsUpdate=true;toast("📈 <b>"+Math.round(p.hp)+" hp</b> at "+p.hr+" rpm · <b>"+Math.round(p.tq)+" lb-ft</b> at "+p.tr+" rpm, at the wheels"+(o&&Math.abs(p.hp-o.hp)>=.5?" ("+(p.hp>o.hp?"+":"−")+Math.abs(Math.round(p.hp-o.hp))+" hp)":""));if(S.kn>0)toast("⚠️ It's knocking: lower the boost or timing, or run it richer");SFX.play("chime");var u=Q.u;dynStop();window.carDo(u,"dyno",nw);setTimeout(function(){if(mode==="play"&&tshOnDyno()&&!DYN){CSH.v="tune";CSH.u=u;menu(TSHN)}},2600)}}
function dynPeak(P){var o={hp:0,hr:0,tq:0,tr:0};P.forEach(function(p){if(p[1]>o.hp){o.hp=p[1];o.hr=p[0]}if(p[2]>o.tq){o.tq=p[2];o.tr=p[0]}});return o}
/* the graph: power and torque against engine speed, on one scale; the run before is dashed */
function dynDraw(cv,Q){if(!cv)return;var g=cv.getContext("2d"),W=cv.width,H=cv.height,u=W/384,L=34*u,R=W-10*u,T1=30*u,B=H-24*u;g.setTransform(1,0,0,1,0,0);g.fillStyle="#14181d";g.fillRect(0,0,W,H);g.font=Math.round(12*u)+"px system-ui,sans-serif";
 if(!Q){g.fillStyle="#c3c2b7";g.textAlign="center";g.font="700 "+Math.round(20*u)+"px system-ui,sans-serif";g.fillText("DYNO READY",W/2,H*.48);g.font=Math.round(13*u)+"px system-ui,sans-serif";g.fillText("Drive onto the rollers",W/2,H*.64);return}
 var mx=100,i;[Q.P,Q.old||[]].forEach(function(P){P.forEach(function(p){mx=Math.max(mx,p[1],p[2])})});mx=Math.ceil(mx/50)*50+(mx%50>40?50:0);var X=function(r){return L+(r-1500)/(Q.R-1500)*(R-L)},Y=function(v){return B-v/mx*(B-T1)},st=mx>400?200:mx>200?100:50;
 g.lineWidth=1*u;g.strokeStyle="#2c3239";g.fillStyle="#9a9a92";g.textAlign="right";for(i=0;i<=mx;i+=st){g.beginPath();g.moveTo(L,Y(i));g.lineTo(R,Y(i));g.stroke();g.fillText(i,L-5*u,Y(i)+4*u)}g.textAlign="center";for(i=2000;i<=Q.R;i+=1000)g.fillText(i/1000+"k",X(i),B+15*u);
 function line(P,j,c,n,d){if(n<2)return;g.strokeStyle=c;g.lineWidth=(d?1.5:2.4)*u;g.setLineDash(d?[4*u,4*u]:[]);g.globalAlpha=d?.55:1;g.beginPath();for(var a=0;a<n;a++)g[a?"lineTo":"moveTo"](X(P[a][0]),Y(P[a][j]));g.stroke();g.setLineDash([]);g.globalAlpha=1}
 if(Q.old){line(Q.old,1,"#3987e5",Q.old.length,1);line(Q.old,2,"#d95926",Q.old.length,1)}line(Q.P,1,"#3987e5",Q.n,0);line(Q.P,2,"#d95926",Q.n,0);
 var c=Q.P[Math.max(0,Q.n-1)],pk=dynPeak(Q.P.slice(0,Math.max(1,Q.n)));g.textAlign="left";g.font="700 "+Math.round(13*u)+"px system-ui,sans-serif";[["#3987e5",Math.round(Q.n?pk.hp:0)+" hp",L],["#d95926",Math.round(Q.n?pk.tq:0)+" lb-ft",L+90*u]].forEach(function(q){g.fillStyle=q[0];g.fillRect(q[2],12*u,12*u,4*u);g.fillStyle="#fff";g.fillText(q[1],q[2]+17*u,18*u)});
 g.font=Math.round(11*u)+"px system-ui,sans-serif";g.fillStyle="#c3c2b7";g.textAlign="right";g.fillText(Q.old?"at the wheels · dashed = last run":"best so far, at the wheels",R,18*u)}
(function(){var M0=moveTick;moveTick=function(dt){if(DYN){dynTick(dt);return}return M0(dt)};var N0=menu;menu=function(){if(DYN)dynStop();return N0.apply(this,arguments)};
 var H0=hudTick;hudTick=function(){H0.apply(this,arguments);var b=document.getElementById("dynb");if(b){var on=!DYN&&drv>=0&&Math.abs(tv)<1.5&&tshOnDyno()?"block":"none";if(b.style.display!==on)b.style.display=on}if(DYN){var a=document.getElementById("act");a.style.display="flex";a.textContent="STOP"}};
 var D0=dealerLots;dealerLots=function(dt){D0(dt);try{tshTick(dt);carsTick(dt)}catch(e){logEv("cars "+e.message)}}})();
