/* The engine and the road (split from cars.js, loads after it) */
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

