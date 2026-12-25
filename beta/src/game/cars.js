/* Custom sports cars: how they look, drive and sound. The cars themselves are in src/data/car_*.js.
   Each car on the fleet has f.cx = {own:{kitId:1}, kit:"" or kit id, up:{eng,tire,susp,brk,wt,dif}, tn:{...tune}, dy:{...last dyno run}}.
   The engine is worked out from its torque curve, gears, weight and drag; carSpec(f) puts stock numbers, kit, upgrades and tune together. */
function isCar(k){return !!CARS[k]}
function carKit(c,id){return id?c.kits.filter(function(q){return q.id===id})[0]||null:null}
function carX(f){if(!f.cx||typeof f.cx!=="object")f.cx={};var x=f.cx,c=CARS[f.t];x.own=x.own||{};x.up=x.up||{};x.tn=x.tn||{};if(x.kit&&(!x.own[x.kit]||!carKit(c,x.kit)))x.kit="";return x}
/* what a friend's phone needs to draw it: kit and ride height */
function carLook(f){var x=carX(f);return (x.kit||"-")+"|"+(x.up.susp?x.tn.ride||0:0)}

/* ---------- upgrades: prices are a share of the car's price ---------- */
var CUP={eng:{n:"Engine",e:"🔧",p:[.04,.08,.14],g:[.07,.17,.3],
  d:{turbo:["Stage 1: free-flowing intake and exhaust","Stage 2: bigger intercooler, injectors and fuel pump. Takes more boost and unlocks E85","Stage 3: bigger turbo with forged pistons and rods. Lots more top end, a little more lag"],
   supercharged:["Stage 1: free-flowing intake and exhaust","Stage 2: smaller pulley, injectors and fuel pump. Takes more boost and unlocks E85","Stage 3: bigger supercharger with forged pistons and rods"],
   na:["Stage 1: free-flowing intake, headers and exhaust","Stage 2: hotter cams, injectors and fuel pump. Unlocks E85","Stage 3: ported head, forged pistons and higher compression"]}},
 tire:{n:"Tires",e:"🛞",p:[.02,.04,.07],g:[.05,.1,.16],d:["Summer performance tires","Semi-slicks: more grip on pavement, a bit worse on dirt, rain and snow","Racing slicks: the most grip on pavement, poor on dirt, rain and snow"]},
 susp:{n:"Suspension",e:"🔩",p:[.02,.04,.07],g:[.02,.045,.075],d:["Coilovers. Unlocks ride height and camber tuning","Adjustable anti-roll bars. Unlocks balance tuning","Race dampers and stiffer bushings"]},
 brk:{n:"Brakes",e:"🛑",p:[.02,.045],g:[.12,.25],d:["Bigger discs and pads. Unlocks brake balance tuning","Race calipers that don't fade"]},
 wt:{n:"Weight reduction",e:"🪶",p:[.03,.06,.1],g:[.03,.06,.1],d:["Light seats and battery","Carbon hood and trunk, no back seats","Stripped cabin and light glass"]},
 dif:{n:"Limited-slip diff",e:"⚙️",p:[.045],g:[1],d:["Puts power down through both driven wheels. Unlocks final drive tuning"]}};
var CUPK=Object.keys(CUP);
function carUpCost(c,k,step){return Math.round(c.price*CUP[k].p[step]/1000)*1000}
function carUpText(c,k,step){var d=CUP[k].d;return Array.isArray(d)?d[step]:(d[c.engine.intake]||d.na)[step]}

/* ---------- tuning: name, range, stock value, what it needs ---------- */
var CTN={boost:{n:"Boost",u:" psi",min:8,max:30,s:.5,o:14,f:1,d:"More air, more power. Too much for the engine or fuel and it knocks."},
 tim:{n:"Ignition timing",u:"°",min:-6,max:8,s:.5,o:0,pm:1,d:"Earlier spark makes more power until it knocks."},
 afr:{n:"Air-fuel ratio",u:":1",min:11,max:13.5,s:.1,o:11.8,d:"Leaner is stronger up to about 12.3, but runs hotter and knocks sooner."},
 fin:{n:"Final drive",u:"×",min:.85,max:1.2,s:.01,o:1,n0:["dif",1],d:"Higher pulls harder, lower gives more top speed."},
 psi:{n:"Tire pressure",u:" psi",min:18,max:40,s:1,o:32,d:"About 28 grips best on pavement. Go lower for dirt."},
 ride:{n:"Ride height",u:" mm",min:-5,max:30,s:1,o:0,pm:1,n0:["susp",1],d:"Lower corners flatter. Raise it for dirt. Any lower and it would scrape on a hauler ramp."},
 cam:{n:"Camber",u:"°",min:-4,max:0,s:.1,o:-.8,n0:["susp",1],d:"Leans the tires in for corners. Too much costs braking and launch grip."},
 bal:{n:"Balance",u:"",min:-5,max:5,s:1,o:0,pm:1,n0:["susp",2],d:"Minus is steadier (understeer), plus is looser (oversteer)."},
 bias:{n:"Brake balance",u:"% front",min:50,max:80,s:1,o:66,n0:["brk",1],d:"More front is stable but slides wide. More rear helps it turn, then spins it."}};
var CTNK=Object.keys(CTN);
function carBoosted(c){return c.engine.intake!=="na"}
function carTuneOK(f,k){var q=CTN[k],x=carX(f);return !(q.f&&!carBoosted(CARS[f.t]))&&!(q.n0&&(x.up[q.n0[0]]||0)<q.n0[1])}
function carTune(f,k){var q=CTN[k],v=carX(f).tn[k];return v==null||!isFinite(v)||!carTuneOK(f,k)?q.o:Math.max(q.min,Math.min(q.max,+v))}
function carE85(f){var x=carX(f);return !!(x.tn.e85&&(x.up.eng||0)>=2)}

/* ---------- the engine and the road ---------- */
var CLOSS={fwd:.13,rwd:.17,awd:.22},CAIR=1.2,CROLL=.013,CACC=1.9;
function curveAt(T0,r){if(r<=T0[0][0])return T0[0][1]*Math.max(.35,r/T0[0][0]);for(var i=1;i<T0.length;i++)if(r<=T0[i][0])return T0[i-1][1]+(T0[i][1]-T0[i-1][1])*(r-T0[i-1][0])/(T0[i][0]-T0[i-1][0]);var n=T0.length-1;return Math.max(0,T0[n][1]*(1-(r-T0[n][0])/900))}
/* knock: 0 or less is safe */
function carKnock(f){var c=CARS[f.t],x=carX(f),st=x.up.eng||0,e=carE85(f),b=carBoosted(c)?carTune(f,"boost")-([16,18,21,24][st]+(e?5:0)):-1.5;
 return .55*b+.45*(carTune(f,"tim")-(e?5:2))+1.6*(carTune(f,"afr")-12.2)}
/* torque at the crank in lb-ft; raw=1 is the untouched stock engine */
function carTq(f,r,raw){var c=CARS[f.t],E=c.engine,t=curveAt(E.torqueCurve,r);if(raw)return t;var x=carX(f),st=x.up.eng||0,hi=Math.max(0,Math.min(1,(r-1500)/1600)),rm=c.upgradeRoom.engine;
 if(st){var g=CUP.eng.g[st-1]*rm,sh=Math.max(0,Math.min(1,(r/E.redlineRpm-.25)/.4));t*=1+g*(.35+.65*sh)-(st===3?.07*(1-sh):0)}
 if(carBoosted(c))t*=1+((14.7+carTune(f,"boost"))/(14.7+CTN.boost.o)-1)*hi;
 var a=carTune(f,"tim"),l=carTune(f,"afr"),af=function(q){return 1-.018*(q-12.3)*(q-12.3)};t*=1+.01*a-.0009*a*a;t*=af(l)/af(CTN.afr.o);if(carE85(f))t*=1.04;
 var k=carKnock(f);if(k>0)t*=Math.max(.6,1-.07*k*(.4+.6*hi));return t}
function carHp(t,r){return t*r/5252}
function carLoss(c){return CLOSS[c.drive]+(c.gearbox.type==="auto"?.02:0)}
/* peaks: crank=1 for engine numbers, else at the wheels */
function carPeaks(f,crank,raw){var c=CARS[f.t],R=c.engine.redlineRpm,k=crank?1:1-carLoss(c),o={hp:0,hr:0,tq:0,tr:0};for(var r=1500;r<=R;r+=50){var t=carTq(f,r,raw)*k,h=carHp(t,r);if(t>o.tq){o.tq=t;o.tr=r}if(h>o.hp){o.hp=h;o.hr=r}}return o}
function carSpec(f){var c=CARS[f.t],x=carX(f),key=f.t+JSON.stringify([x.kit,x.up,x.tn]);if(f._cs&&f._cs.key===key)return f._cs;
 var K=carKit(c,x.kit),u=x.up,W=K&&K.wheels&&K.wheels.r?K.wheels:c.wheels,z=K&&K.size&&K.size.L?K.size:c.size,H={},R=c.upgradeRoom;["grip","accel","brake","drift"].forEach(function(q){H[q]=c.handling[q]*(K&&K.handling&&K.handling[q]||1)});
 var g=function(k){return u[k]?CUP[k].g[u[k]-1]:0},S={key:key,H:H,W:W,wb:W.frontZ-W.rearZ,wf:c.drive==="fwd"?.6:c.drive==="awd"?.55:.52};
 S.kg=(c.weightLb*(1-g("wt")*R.weight)+(K&&K.weightAdd||0))*.4536;S.A=.3*z.W*z.H*.8;S.fin=c.gearbox.final*carTune(f,"fin");S.ld=carLoss(c);S.r=W.r;
 /* how fast the untouched car really goes; the game's speed is a scaled-down version of that */
 S.vr0=carVmax(f,1,c.weightLb*.4536,.3*c.size.W*c.size.H*.8,c.gearbox.final,c.wheels.r,S.ld);S.q=S.vr0/(c.topSpeed+(K&&K.topSpeedAdd||0));S.top=carVmax(f,0,S.kg,S.A,S.fin,S.r,S.ld)/S.q;
 var p=carTune(f,"psi"),rd=carTune(f,"ride"),cb=carTune(f,"cam"),bl=carTune(f,"bal"),sl=u.tire||0,sg=g("susp")*R.suspension;
 S.mu=1.14*H.grip*(1+g("tire")*R.tires+sg)*(1-.00055*(p-28)*(p-28))*(1-rd*.0011)*(1+.012*(1-Math.pow((cb+2.2)/1.8,2)));
 S.dirt=(1-.045*Math.max(0,sl-1)*2)*(1-.0004*(p-21)*(p-21)+.0196)*(1+rd*.0025);S.lng=1-Math.max(0,-cb-1.5)*.02;
 S.gf=1+bl*.012;S.gr=(1-bl*.014)*(1-.05*(H.drift-1)/.25);S.brk=14*H.brake*(1+g("brk"));S.bias=carTune(f,"bias")/100;S.lsd=u.dif?1:.92;S.kn=carKnock(f);S.lag=(u.eng||0)>=3?1.9:3;S.lock=.62*(1+.35*(H.drift-1));
 Object.defineProperty(f,"_cs",{value:S,configurable:true,writable:true,enumerable:false});return S}
/* fastest speed in m/s where the wheels still push harder than the wind */
function carWheelF(f,vr,raw,fin,r,ld){var c=CARS[f.t],G=c.gearbox.gears,b=0;for(var i=0;i<G.length;i++){var n=vr/r*9.549*G[i]*fin;if(n>c.engine.redlineRpm)continue;var F=carTq(f,Math.max(1200,n),raw)*1.3558*G[i]*fin*(1-ld)/r;if(F>b)b=F}return b}
function carVmax(f,raw,kg,A,fin,r,ld){for(var v=20;v<140;v+=.5)if(carWheelF(f,v,raw,fin,r,ld)<.5*CAIR*A*v*v+kg*9.8*CROLL)return v;return 140}

/* ---------- driving ---------- */
var CARR={i:-1,g:1,rpm:900,sh:0,b:0,ax:0,thr:0,spin:0};
function carOn(){return drv>=0&&CO&&CO.fleet[drv]&&isCar(CO.fleet[drv].t)?CO.fleet[drv]:null}
function carGear(f,S,vF,thr,h){var c=CARS[f.t],G=c.gearbox.gears,E=c.engine,k=S.fin/S.r*9.549,vr=Math.abs(vF)*S.q,Q=CARR,me=drv+f.t;if(Q.i!==me||!(Q.g<=G.length)||!isFinite(Q.rpm)){Q.i=me;Q.g=1;Q.sh=0;Q.b=0;Q.ax=0;Q.rpm=E.idleRpm}
 if(Q.sh>0)Q.sh-=h;else{var up=E.redlineRpm*(thr>.7?.97:.45+.35*Math.max(0,thr)),dn=E.redlineRpm*(thr>.7?.52:.24);
  /* flat out: change up as soon as the next gear pulls harder */
  var pull=function(j){var q=vr*k*G[j-1];return q>E.redlineRpm?0:carTq(f,q)*G[j-1]};if(thr>.7&&Q.g<G.length&&vr*k*G[Q.g-1]>E.hpRpm*.9&&pull(Q.g+1)>pull(Q.g))up=0;if(thr>.7&&Q.g>1&&pull(Q.g-1)>pull(Q.g)*1.04)dn=1e9;
  if(Q.g<G.length&&vr*k*G[Q.g-1]>up){Q.g++;Q.sh=c.gearbox.type==="auto"?.07:.14;Q.new=1}else if(Q.g>1&&vr*k*G[Q.g-1]<dn&&vr*k*G[Q.g-2]<E.redlineRpm*.9){Q.g--;Q.sh=.08;Q.new=1}}
 var n=vr*k*G[Q.g-1],lo=thr>.1?E.idleRpm+(E.torqueRpm*.8-E.idleRpm)*Math.min(1,thr):E.idleRpm,tg=Math.max(lo*(Q.g===1?1:.6),n,E.idleRpm)*(1+Q.spin*.35);tg=Math.min(E.redlineRpm,tg);Q.rpm+=(tg-Q.rpm)*Math.min(1,(tg<Q.rpm?14:18)*h);return G[Q.g-1]}
function carStep(h,f,thr,st){var S=carSpec(f),c=CARS[f.t],m=TB.mk,g=9.8,mu=tireMu()*S.mu*(DRSURF<.9||GRIP<.9?S.dirt:1),fw=TB.getWorldVector(PV(0,1)),rt=PV(fw.y,-fw.x),v=TB.getLinearVelocity(),vF=v.x*fw.x+v.y*fw.y,vL=v.x*rt.x+v.y*rt.y,sp=Math.abs(vF),Q=CARR;
 var easy=OPT&&OPT.drive==="easy",slide=Math.min(1,Math.abs(Math.atan2(vL,sp+.5))*2);STEER+=(st*S.lock/(1+sp/(easy?26:17)*(1-.5*slide))-STEER)*Math.min(1,11*h);
 var cs=Math.cos(STEER),sn=Math.sin(STEER),fd=PV(fw.x*cs-fw.y*sn,fw.x*sn+fw.y*cs),fl=PV(fd.y,-fd.x);
 /* engine: torque through the gears to the driven wheels, minus wind and rolling drag */
 var ratio=carGear(f,S,vF,thr,h),K=CACC*S.H.accel*(1+2.4*Math.min(1,sp/S.top))/* the game's roads are short, so cars get through their gears faster than real ones */,vr=sp*S.q,D0=.5*CAIR*S.A*vr*vr+(sp>.3?m*g*CROLL:0),Fe=0,Fb=0,top=S.top*(f.cond<30?.8:1);
 if(thr>=.08&&vF>-.6){var nos=carNosTick(f,thr,h);if(nos)top+=1.4;var tgt=Math.pow(thr,1.6)*top,err=tgt-vF,want=Math.max(0,Math.min(1,err*1.1));
  Q.b+=((want>.3?1:0)-Q.b)*Math.min(1,S.lag*h*(want>.3?1:2.5));var F=(carTq(f,Q.rpm)+nos)*1.3558*ratio*S.fin*(1-S.ld)/S.r*(carBoosted(c)?.72+.28*Q.b:1)*(f.cond<30?.8:1)*(Q.sh>0?.12:1);
  Fe=Math.max(0,(F-D0)*K+D0*1.4)*want;if(err<0)Fb=Math.min(-err*m*2,m*4);if(S.kn>0&&thr>.6)f.cond=Math.max(0,f.cond-S.kn*h*.05)}
 else if(thr<=-.08){if(vF>.6)Fb=m*S.brk*Math.min(1,-thr*1.2);else{var t2=-Math.pow(-thr,1.6)*5-vF;Fe=Math.max(-m*5,Math.min(0,t2*m*3))}Q.b*=1-3*h}
 else{Fb=sp>.2?m*(sp>3?.9:3):0;Q.b*=1-3*h}
 /* a turbo sighs when you lift off the gas */
 if(carBoosted(c)&&c.engine.intake==="turbo"&&Q.thr>.55&&thr<.2&&Q.bk>.55){SFX.blow&&SFX.blow(Q.bk);Q.bk=0}if(thr>=.2)Q.bk=Q.b;Q.thr+=(thr-Q.thr)*Math.min(1,10*h);
 var drag=D0*1.4*Math.sign(vF);
 /* weight moves to the back when you speed up and to the front when you brake */
 var wt=Math.max(-.22,Math.min(.22,Q.ax*.46/S.wb/g)),Nf=m*g*(S.wf-wt),Nr=m*g*(1-S.wf+wt),mf=mu*S.gf*Nf,mr=mu*S.gr*Nr,sg=-Math.sign(vF);
 var xf=0,xr=0;if(c.drive==="fwd")xf=Fe;else if(c.drive==="awd"){xf=Fe*.42;xr=Fe*.58}else xr=Fe;if(Fb){xf+=sg*Fb*S.bias;xr+=sg*Fb*(1-S.bias)}
 var dF=mf*S.lsd*S.lng,dR=mr*S.lsd*S.lng,cap=physAssist()&&!HB?.75:0;if(cap){xf=Math.max(-mf*cap,Math.min(mf*cap,xf));xr=Math.max(-mr*cap,Math.min(mr*cap,xr))}
 function tire(x,mx,lim){var s=0;if(Math.abs(x)>lim){s=Math.min(1,(Math.abs(x)-lim)/lim);x=Math.sign(x)*lim*(1-.1*s)}return{x:x,s:s,l:Math.max(mx*(s?.5-.12*s:.35),Math.sqrt(Math.max(0,mx*mx-x*x))*(s?.62:1))}}
 var tf=tire(xf,mf,Fb?mf*S.lng:dF),tr=tire(xr,mr,Fb?mr*S.lng:dR);if(HB){tr.x=tr.x*(1-.5*HBA)-Math.sign(vF)*Math.min(mr*.3*HBA,sp*m*2);tr.l*=1-.74*HBA}
 Q.spin+=((Fe>0?(c.drive==="fwd"?tf.s:tr.s):0)-Q.spin)*Math.min(1,8*h);
 var lf=S.wb*(1-S.wf),lr=S.wb*S.wf,pf=TB.getWorldPoint(PV(0,lf)),pr=TB.getWorldPoint(PV(0,-lr)),vf=TB.getLinearVelocityFromWorldPoint(pf),v2=TB.getLinearVelocityFromWorldPoint(pr);
 var nf=-(vf.x*fl.x+vf.y*fl.y)*m*S.wf/h*.8,nr=-(v2.x*rt.x+v2.y*rt.y)*m*(1-S.wf)/h*.8,slip=Math.abs(nr)>tr.l*1.02;nf=Math.max(-tf.l,Math.min(tf.l,nf));nr=Math.max(-tr.l,Math.min(tr.l,nr));
 TB.applyForce(PV(fl.x*nf+fd.x*tf.x,fl.y*nf+fd.y*tf.x),pf,true);TB.applyForce(PV(rt.x*nr+fw.x*tr.x,rt.y*nr+fw.y*tr.x),pr,true);TB.applyForceToCenter(PV(-fw.x*drag,-fw.y*drag),true);
 Q.ax+=(((tf.x+tr.x)-drag)/m-Q.ax)*Math.min(1,7*h);return{bk:thr<-.08&&vF>.6?1:HB?HBA*.6:0,slipR:slip&&sp>4,vF:vF,vL:vL,pr:pr,rt:rt}}
(function(){var T0=tireStep;tireStep=function(h,f,thr,st,max){return isCar(f.t)?carStep(h,f,thr,st):T0(h,f,thr,st,max)};
 var M0=truckMass;truckMass=function(i){var f=CO.fleet[i];return isCar(f.t)?carSpec(f).kg+75+(typeof truckKg==="function"?truckKg(i):0):M0(i)};
 var L0=truckLb;truckLb=function(k){return isCar(k)?CARS[k].weightLb:L0(k)};
 var E0=engRpm;engRpm=function(sp){var f=typeof carOn==="function"&&carOn();if(!f)return E0(sp);var c=CARS[f.t],n=+(c.engine.layout.match(/\d+/)||[4])[0],s=CARR.new;CARR.new=0;return{f:Math.max(24,CARR.rpm/60*n/2*(n>6?.62:.86)),sh:!!s}};
 var W0=truckWorth;truckWorth=function(f){return W0(f)+(isCar(f.t)?Math.round(carParts(f)*.5):0)};
 var H0=haulOnly;haulOnly=function(f){return H0(f)||!!(f&&isCar(f.t))};
 var B0=truckLabel;truckLabel=function(f,i){return B0(f,i).replace(isCar(f.t)?"(hauling only)":"\u0000","(sports car: no jobs)")};
 var P0=pullOK;pullOK=function(k,tk){return !isCar(k)&&P0(k,tk)};
 var D0=bedLbs;bedLbs=function(f){return isCar(f.t)?0:D0(f)};
 var C0=tuneCost;tuneCost=function(f){return isCar(f.t)?Math.round((100-f.cond)*CARS[f.t].price*.00002+250):C0(f)};
 var R0=probCost;probCost=function(f){return R0(f)*(isCar(f.t)?20:1)};
 var G0=logoDecal;logoDecal=function(g,k){if(!isCar(k))return G0.apply(this,arguments)};
 var N0=ensure;ensure=function(s){var r=N0.apply(this,arguments);if(s&&s.fleet)s.fleet.forEach(function(f){if(isCar(f.t)){carX(f);if(CARS[f.t].fixed)f.paint=f.paint||0}});return r};
 var T1=paintTruck;paintTruck=function(i){var f=CO.fleet[i];if(f&&isCar(f.t)&&CARS[f.t].fixed){toast("🎨 The "+CARS[f.t].name+" only comes in its own color");SFX.play("buzz");return}return T1.apply(this,arguments)}})();
/* what's been spent on kits and upgrades */
function carParts(f){var c=CARS[f.t],x=carX(f),n=0;c.kits.forEach(function(k){if(x.own[k.id])n+=k.price});CUPK.forEach(function(k){for(var i=0;i<(x.up[k]||0);i++)n+=carUpCost(c,k,i)});return n}

/* ---------- model: a few merged meshes, with wheels that turn ---------- */
var CARMP={},CARMV=null,CARML=null;
function carPaintMat(c){return CARMP[c]||(CARMP[c]=new T.MeshPhongMaterial({color:c,flatShading:true,shininess:70,specular:0x4a4a4a}))}
function carGeo(ps,own){var P=[],N=[],C=[];ps.forEach(function(p){var g,m=new T.Object3D();if(p.cyl){if(!CYLG)CYLG=new T.CylinderGeometry(1,1,1,14);g=CYLG;m.scale.set(p.r,p.len,p.r)}else{g=BG;m.scale.set(p.w,p.h,p.d)}
  var in1=new T.Group(),o2=new T.Group();if(p.cyl){if(p.ax==="x")m.rotation.z=Math.PI/2;else if(p.ax==="z")m.rotation.x=Math.PI/2}in1.add(m);in1.rotation.set(p.rx,p.ry,p.rz);in1.position.set(p.x-(own?own[0]:0),p.y-(own?own[1]:0),p.z-(own?own[2]:0));o2.add(in1);o2.updateMatrixWorld(true);
  var e=g.index?g.toNonIndexed():g.clone();e.applyMatrix4(m.matrixWorld);var a=e.attributes.position.array,b=e.attributes.normal.array,k=new T.Color(p.c==="paint"||p.c==="paintDark"?0xffffff:p.c);for(var i=0;i<a.length;i++){P.push(a[i]);N.push(b[i])}for(i=0;i<a.length/3;i++)C.push(k.r,k.g,k.b);e.dispose()});
 var G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(P,3));G.setAttribute("normal",new T.Float32BufferAttribute(N,3));G.setAttribute("color",new T.Float32BufferAttribute(C,3));return G}
var CARGEO={};
function carModel(id,col,sk){var c=CARS[id],a=String(sk||"").split("|"),K=carKit(c,a[0]),rh=(+a[1]||0)/1000,key=id+"|"+(K?K.id:""),Q=CARGEO[key];
 if(!Q){var ps=(K?c.parts.filter(function(p){return K.removes.indexOf(p.tag)<0}).concat(K.parts):c.parts).slice(),cnt={},fx=null;if(c.fixed){ps.forEach(function(p){if(/^(body|hood|fender|bumper|skirt)/.test(p.tag))cnt[p.c]=(cnt[p.c]||0)+1});fx=Object.keys(cnt).sort(function(q,w){return cnt[w]-cnt[q]})[0]}
  var S={p:[],d:[],x:[],l:[],b:[],g:[]},wh={};ps.forEach(function(p){if(/^wheel_/.test(p.tag))(wh[p.tag]=wh[p.tag]||[]).push(p);else if(p.c==="paint")S.p.push(p);else if(p.c==="paintDark")S.d.push(p);else if(fx&&p.c===fx)S.x.push(p);else if(p.tag==="headlight")S.l.push(p);else if(p.tag==="taillight")S.b.push(p);else S.g.push(p)});
  Q=CARGEO[key]={w:{}};for(var s in S)if(S[s].length)Q[s]=carGeo(S[s]);for(var t in wh){var n=wh[t].filter(function(p){return p.cyl}).sort(function(q,w){return w.r-q.r})[0]||wh[t][0],o=[n.x,n.y,n.z];Q.w[t]={o:o,r:n.r,g:carGeo(wh[t],o)}}}
 if(!CARMV){CARMV=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});CARMG=new T.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:90,specular:0x5a5a5a});CARML=new T.MeshBasicMaterial({vertexColors:true})}
 var g=new T.Group(),B=new T.Group();g.add(B);B.position.y=rh;g.pm=[];g.pm2=[];g.reels=[];g.tankM=[];g.car=id;function add(q,m){var o=new T.Mesh(q,m);B.add(o);return o}
 if(Q.p)g.pm.push(add(Q.p,carPaintMat(col)));if(Q.d)g.pm2.push(add(Q.d,carPaintMat(darker(col))));if(Q.x)add(Q.x,CARMG);if(Q.g)add(Q.g,CARMV);if(Q.l)add(Q.l,CARML);if(Q.b)g.tl=add(Q.b,CARMV);
 if(typeof carPopAdd==="function")carPopAdd(g,B,id,col);
 g.whl=[];for(var w in Q.w){var A=new T.Group(),L=new T.Group(),I=new T.Group(),M=new T.Mesh(Q.w[w].g,CARMV);I.add(M);L.add(I);A.add(L);/* steer, then lean in at the top, then roll, so leaning wheels don't wobble */L.rotation.z=(Q.w[w].o[0]>0?1:-1)*((K&&K.wheels||c.wheels).camber||0);A.position.set(Q.w[w].o[0],Q.w[w].o[1],Q.w[w].o[2]);g.add(A);g.whl.push({a:A,i:I,f:/wheel_f/.test(w),r:Q.w[w].r})}return g}
var CARMG=null;
(function(){var T0=truckModel;truckModel=function(k,col,sk){return isCar(k)?carModel(k,col,sk):T0(k,col,sk)};
 var A0=applyPaint;applyPaint=function(i){var f=CO.fleet[i];if(!isCar(f.t))return A0(i);var c=PAINT[f.paint];FL[i].pm.forEach(function(m){m.material=carPaintMat(c)});FL[i].pm2.forEach(function(m){m.material=carPaintMat(darker(c))})}})();
/* wheels roll as far as the car moved, front ones steer, brake lights glow */
function carAnim(g,f,i,dt){var x=g.position.x,z=g.position.z,h=g.rotation.y,L=g.cl;if(!L){g.cl=[x,z];return}var d=(x-L[0])*Math.sin(h)+(z-L[1])*Math.cos(h);L[0]=x;L[1]=z;if(Math.abs(d)>5)d=0;var me=i===drv,sp=me&&typeof DYN!=="undefined"&&DYN?DYN.w*dt:0,dr=f?CARS[f.t].drive:"";
 g.whl.forEach(function(w){var s=sp&&(dr==="awd"||(dr==="fwd")===w.f)?sp:d+(me&&CARR.spin>.05&&(dr==="awd"||(dr==="fwd")===w.f)?CARR.spin*8*dt:0);if(s)w.i.rotation.x+=s/w.r;if(w.f)w.a.rotation.y=me?-STEER:w.a.rotation.y*.9});
 if(g.tl){var on=me&&(THR<-.08&&tv>.6);if(on!==g.tlo){g.tlo=on;g.tl.material=on?CARML:CARMV}}}
function carsTick(dt){for(var i=0;i<FL.length;i++){var g=FL[i];if(g&&g.whl&&CO.fleet[i]&&CO.fleet[i].on==null&&Math.abs(g.position.x-pl.position.x)+Math.abs(g.position.z-pl.position.z)<160)carAnim(g,CO.fleet[i],i,dt)}
 if(typeof MP!=="undefined"&&MP.on)for(var k in MP.peers){var t=MP.peers[k].t;if(t&&t.whl&&t.visible)carAnim(t,null,-9,dt)}if(drv<0)CARR.i=-1;carHud();nosHud(dt)}

/* ---------- gauges: gear, revs and speed (as fast as the real car would be going) ---------- */
function carHud(){var e=document.getElementById("tach");if(!e)return;var f=mode==="play"&&carOn();if(!f){if(e.style.display!=="none")e.style.display="none";if(CARR.wh){CARR.wh=0;SFX.whine&&SFX.whine(0)}return}
 if(e.style.display!=="flex"){e.style.display="flex";e.innerHTML='<b class="tg"></b><span class="tkb"><i></i></span><span class="ts"></span>'}var S=carSpec(f),R=CARS[f.t].engine.redlineRpm,q=CARR.rpm/R,mph=Math.round(Math.abs(tv)*S.q*2.237);
 e.children[0].textContent=tv<-.4?"R":Math.abs(tv)<.3&&!(typeof DYN!=="undefined"&&DYN)?"N":CARR.g;var b=e.children[1].firstChild;b.style.width=Math.round(Math.min(1,q)*100)+"%";b.style.background=q>.9?"#e0533d":"#f2a900";e.children[2].textContent=(typeof DYN!=="undefined"&&DYN?Math.round(CARR.rpm)+" rpm":mph+" mph");
 if(CARS[f.t].engine.intake==="turbo"&&SFX.whine){SFX.whine(CARR.b*Math.max(0,q-.2));CARR.wh=1}}
/* first person: the driver's own seat */
(function(){var F0=camFP;camFP=function(){var f=carOn();if(!f)return F0();var c=CARS[f.t].camera,y=(pl.position.y||0)+c.y,s=Math.sin(f.h),k=Math.cos(f.h),x=f.x+s*c.z+k*c.x,z=f.z+k*c.z-s*c.x;cam.position.set(x,y,z);cam.lookAt(x+s*10,y-.25,z+k*10)}})();

/* racetrack rivals bring sports cars when you do: as quick as your car was new, plus part of what you've added since */
function carRival(f,I){var S=carSpec(f),B=carSpec({t:f.t,cx:{own:{},kit:"",up:{},tn:{}},cond:100}),q=.35,mix=function(a,b){return a+(b-a)*q},mu=mix(B.mu*(I.g<.9?B.dirt:1),S.mu*(I.g<.9?S.dirt:1));return{v:mix(B.top,S.top)*.99,c:(I.g<.9?9.6:13)*mu/1.2,a:5.8*mix(1,Math.pow(carPeaks(f,1).hp/CARS[f.t].engine.hp,.6))}}
function carRivalMesh(i){var k=CARK[(i+Math.floor(Math.random()*CARK.length))%CARK.length],K=CARS[k].kits,kt=K.length&&Math.random()<.6?K[Math.floor(Math.random()*K.length)].id:"",g=new T.Group();g.add(truckModel(k,RACECOL[i],kt+"|0"));sc.add(g);return g}

/* nitrous: a 60 hp shot that comes with some kits. Hold the button at full throttle above 2,500 rpm. The bottle lasts about 12 seconds
   and is refilled overnight, or for free at a tuning shop. */
var CNOS={car_fjord_pocus:"widebody"},NOSB=0,NOSK=0,NOSON=0,NOSL=12;
function carHasNos(f){return !!f&&isCar(f.t)&&!!CNOS[f.t]&&carX(f).kit===CNOS[f.t]}
function carNosLeft(f){var x=carX(f);return x.nd===CO.day?Math.max(0,1-(x.nu||0)):1}
function carNosTick(f,thr,h){NOSON=0;if(!(NOSB||NOSK||NOSP)||thr<.7||CARR.rpm<2500||!carHasNos(f))return 0;var l=carNosLeft(f);if(l<=0)return 0;var x=carX(f);if(x.nd!==CO.day){x.nd=CO.day;x.nu=0}x.nu=Math.min(1,x.nu+h/NOSL);NOSON=1;return Math.min(85,60*5252/CARR.rpm)}
function nosHud(dt){var e=document.getElementById("nosb");if(!e)return;var f=mode==="play"&&carOn(),on=f&&carHasNos(f);if(e.style.display!==(on?"flex":"none")){e.style.display=on?"flex":"none";if(!on)NOSB=0}if(!on)return;var l=carNosLeft(f);if(l<1&&Math.abs(tv)<1&&typeof tshNear==="function"&&tshNear(1)){carX(f).nu=0;toast("🧴 Nitrous bottle refilled");SFX.play("latch");l=1}
 e.firstChild.style.height=Math.round(l*100)+"%";e.classList.toggle("on",!!NOSON);if(NOSON){NOSS-=dt;if(NOSS<=0){NOSS=.32;SFX.blow&&SFX.blow(.45)}if(l<=0)toast("🧴 The nitrous bottle is empty. It's refilled overnight or at a tuning shop")}if(Math.abs(tv)<.1)NOSON=0}
var NOSS=0;
(function(){var e=document.getElementById("nosb");if(e){var up=function(){NOSB=0};e.addEventListener("pointerdown",function(v){v.preventDefault();NOSB=1;try{e.setPointerCapture(v.pointerId)}catch(x){}haptic("medium")});["pointerup","pointercancel","lostpointercapture"].forEach(function(n){e.addEventListener(n,up)});e.addEventListener("contextmenu",function(v){v.preventDefault()})}
 addEventListener("keydown",function(v){if(v.key&&v.key.toLowerCase()===keyOf("nos")&&!/INPUT|TEXTAREA/.test(v.target&&v.target.tagName||""))NOSK=1});addEventListener("keyup",function(v){if(v.key&&v.key.toLowerCase()===keyOf("nos"))NOSK=0});addEventListener("blur",function(){NOSB=NOSK=0})})();
