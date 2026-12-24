/* Liquid tankers behind the diesel rigs, and the long parking bays for rigs and haulers. Loaded after trailerphys.js.
   f.trl.tk = one {k:product, g:gallons} per compartment. Fill at your shop or a Supply store, then pump into any truck's
   spray tanks or de-icer rig with the hose. */
function tnkT(f){var q=f&&f.trl&&TRAILERS[f.trl.t];return q&&q.gal?q:null}
function tnkGal(f){return f&&f.trl&&f.trl.tk?f.trl.tk.reduce(function(n,t){return n+(t.g||0)},0):0}
function tnkCap(f){var q=tnkT(f);return q?q.gal/q.cmp:0}
function tankerLook(i){var f=CO.fleet[i],q=tnkT(f),g=FL[i];if(!q||!g)return;if(g.trlM){g.remove(g.trlM);g.trlM=null}
 var t=new T.Group(),L=q.len,r=.62+.07*Math.min(5,q.gal/1000),b0=.55,b1=L-.45,bl=b1-b0+.9,zc=.45-bl/2,y=1.12+r,ST=0xe3e7ea,BD=0xaab0b5,FR=0x4a4e54,j;function B(w,h,d,c,x,yy,z){return box(w,h,d,c,x,yy,z,t)}
 coupler(t,2.4);cyl(r,bl,ST,0,y,zc,t,"z");cyl(r*.86,bl+.22,ST,0,y,zc,t,"z");cyl(r*.55,bl+.36,BD,0,y,zc,t,"z");
 for(j=0;j<=q.cmp*2;j++)cyl(r+.025,.07,BD,0,y,.4-(bl-.1)*j/(q.cmp*2),t,"z");/* stiffening rings */
 for(j=0;j<q.cmp;j++){var mz=.45-bl*(j+.5)/q.cmp;cyl(.26,.14,0x8d9296,0,y+r+.04,mz,t);B(.12,.05,.3,0x3a3d40,.2,y+r+.12,mz)}
 B(.5,.05,bl*.86,0x7b8085,0,y+r+.02,zc);/* walkway */B(.05,r*2+.2,.5,0x9aa0a4,r+.02,y,-L+1.1);
 [-1,1].forEach(function(s){B(.14,.24,L-2.2,FR,s*.5,.98,-L/2-.6);B(.05,.4,L*.36,0xc9ced2,s*1.12,.75,-L*.5);cyl(.17,L*.42,0x2f9d4a,s*1.02,1.12,-L*.52,t,"z");
  [0,1].forEach(function(n){var z=-(L-1.5)+(n?-.62:.62);cyl(.5,.28,0x1c1c1c,s*1.02,.5,z,t,"x");cyl(.5,.28,0x1c1c1c,s*.68,.5,z,t,"x");cyl(.25,.3,0xb8b8b8,s*1.03,.5,z,t,"x")});B(.42,.05,2.5,0x2a2a2a,s*.95,1.08,-(L-1.5));B(.16,.14,.05,0xc0262a,s*.95,.85,-L-.06)});
 B(2.3,.18,.12,0xd5d9dc,0,.62,-L);B(.6,.5,.7,0x2a6aaa,.75,.72,-L*.5+1.6);for(j=0;j<q.cmp;j++)cyl(.09,.22,0xc0392b,-.35+j*.24,.72,-L+.9,t);
 B(.36,.36,.03,0xf2a900,0,y-.1,-L+.02+(b1-L)).rotation.z=.785;
 t.position.z=hitchZ(f);g.add(t);g.trlM=t}

/* ---------- filling ---------- */
function liquids(){return Object.keys(PRs).filter(function(k){return PRs[k].form==="liquid"&&!lkd(PRs[k])})}
function tnkHere(f){if(!f)return false;if(atOwn(f.x,f.z,80))return true;return SUPLS.concat(STORES.filter(function(s){return s.k==="supply"}).map(function(s){return s.L})).some(function(L){return L&&Math.hypot(L.x-f.x,L.z-f.z)<75})}
function tnkGuest(){if(coopGuest()){toast("Only the host can fill or drain tankers in co-op");SFX.play("buzz");return true}return false}
function tnkSlot(ti,c,k){var f=CO.fleet[ti],q=tnkT(f),t=q&&f.trl.tk&&f.trl.tk[c];if(!t||!PRs[k])return null;if(!tnkHere(f)){toast("Park the tanker at one of your shops or a Supply store to fill it");return null}if(t.g>=1&&t.k!==k){toast("That compartment has "+PRs[t.k].n+" in it. Pump it out or drain it first.");return null}return t}
function tnkFill(ti,c,k,gal){if(tnkGuest())return;var t=tnkSlot(ti,c,k),f=CO.fleet[ti];if(!t||lkd(PRs[k]))return;gal=Math.floor(Math.min(gal,tnkCap(f)-t.g));if(gal<1){toast("That compartment is full");return}
 var c0=Math.ceil(gal*prodPrice(k)/MIXG);if(CO.money<c0)return buyNo("💸 Not enough money: you need "+money(c0)+".");CO.money-=c0;ledAdd("Bulk product",-c0);t.k=k;t.g+=gal;mpNow();SFX.play("pour");toast("🛢️ "+gal.toLocaleString("en-US")+" gal of "+PRs[k].n+" loaded for "+money(c0));logEv("tanker fill "+k+" "+gal);save();if(mode==="menu")menu(tab)}
/* use the jugs you carry, and the shop's stock when you're at it: 1 jug makes 25 gallons, same as a spray tank */
function tnkSrc(){return atStorage()?["hot","pk","st"]:["hot","pk"]}
function tnkJugs(k){return Math.floor(tnkSrc().reduce(function(n,a){return n+invArr(a).slice(0,invCap(a)).reduce(function(m,s){return m+(s&&!s.t&&s.k===k?s.u:0)},0)},0)/PRs[k].size+.001)}
function tnkMix(ti,c,k){if(tnkGuest())return;var t=tnkSlot(ti,c,k),f=CO.fleet[ti];if(!t)return;var n=Math.min(tnkJugs(k),Math.floor((tnkCap(f)-t.g)/MIXG));if(n<1){toast(tnkJugs(k)?"That compartment is full":"You need a full jug of "+PRs[k].n+" for each 25 gallons");return}
 useFrom(tnkSrc(),k,n*PRs[k].size);t.k=k;t.g+=n*MIXG;mpNow();SFX.play("pour");rebar();toast("🛢️ Mixed "+(n*MIXG)+" gal of "+PRs[k].n+" from "+n+" jug"+(n>1?"s":""));save();if(mode==="menu")menu(tab)}
function tnkDrain(ti,c){if(tnkGuest())return;var f=CO.fleet[ti],t=f&&f.trl&&f.trl.tk&&f.trl.tk[c];if(!t||!t.g)return;if(!confirm("Drain compartment "+(c+1)+"? The "+Math.round(t.g)+" gallons are lost."))return;t.g=0;t.k=null;mpNow();SFX.play("pour");save();menu(tab)}

/* ---------- pumping: grab the hose, walk to a truck, connect ---------- */
var XT=null,XTT=0,TNKI=null,TNKP={};
function tnkEnd(i,back){var f=CO.fleet[i],A=haulAxis(i),L=trlSpec(f).L-(back||0);return[A.x-Math.sin(A.a)*L,A.z-Math.cos(A.a)*L]}
function tnkNear(){if(drv>=0)return -1;var me=pl.position;for(var i=0;i<CO.fleet.length;i++){var f=CO.fleet[i];if(!tnkT(f)||f.on!=null||Math.hypot(f.x-me.x,f.z-me.z)>25)continue;var A=haulAxis(i),dx=me.x-A.x,dz=me.z-A.z,al=-(dx*Math.sin(A.a)+dz*Math.cos(A.a)),ac=Math.abs(dx*Math.cos(A.a)-dz*Math.sin(A.a));if(al>1.5&&al<tnkT(f).len+2.5&&ac<3.4)return i}return -1}
function tnkGrab(ti,c){var f=CO.fleet[ti],t=f&&f.trl&&f.trl.tk&&f.trl.tk[c];if(!t||t.g<1){toast("That compartment is empty");return}if(tnkNear()!==ti){toast("Walk up to the tanker to grab its hose");return}if(HOSE)reelIn(1);HOSE={ti:ti,j:0,haul:2,c:c};HOSETIP=0;resume();SFX.play("click");toast("🧵 Tanker hose out: "+PRs[t.k].n+". Walk to a truck with a tank (30 m) and press ACT to connect.")}
function tnkTakes(b,k){var f=CO.fleet[b],s=skidOf(f),C=tankCaps(f);if(!f.tanks||!C.length)return "That truck has no tank to fill";if(s&&SKIDS[s].rig&&!(PRs[k].ok&&PRs[k].ok.deice))return "A de-icer rig only takes de-icer";
 var room=f.tanks.some(function(t,j){return C[j]-t.g>.5&&(!t.g||t.k===k)});return room?"":f.tanks.every(function(t,j){return C[j]-t.g<=.5})?"Those tanks are already full":"Its tanks have a different mix in them. Drain one first."}
function tnkGo(a,c,b){var f=CO.fleet[a],r=CO.fleet[b],t=f&&f.trl&&f.trl.tk&&f.trl.tk[c];if(!t||!r||t.g<.5)return;var w=tnkTakes(b,t.k);if(!w&&truckRoomKg(b)<5)w="That truck is at its load limit";if(w){toast("🛢️ "+w);SFX.play("buzz");return}XT={a:a,c:c,b:b,n:0};XTT=0;SFX.play("click");toast("🔁 Pumping "+PRs[t.k].n+" into the "+TRUCKS[r.t].n+"…")}
function tnkStop(m){XT=null;mpNow();if(m)toast(m);save()}
function tnkTick(dt){if(!XT||coopGuest())return;var f=CO.fleet[XT.a],r=CO.fleet[XT.b],t=f&&f.trl&&f.trl.tk&&f.trl.tk[XT.c];if(!t||!r){XT=null;return}var e=tnkEnd(XT.a);if(Math.hypot(e[0]-r.x,e[1]-r.z)>40)return tnkStop("🧵 The hose pulled off: the trucks moved too far apart");
 var C=tankCaps(r),q=Math.min(40*dt,t.g,Math.max(0,truckRoomKg(XT.b)/GALKG)),q0=q;r.tanks.forEach(function(k,j){if(q<=0||k.g&&k.k!==t.k)return;var n=Math.min(q,C[j]-k.g);if(n<=0)return;k.k=t.k;k.g+=n;q-=n;t.g-=n;XT.n+=n});
 XTT+=dt;if(XTT>1.4){XTT=0;SFX.play("pour");mpNow()}if(t.g<.05){t.g=0;t.k=null;return tnkStop("🛢️ That compartment is empty. "+Math.round(XT.n)+" gal pumped.")}if(q0-q<=1e-4)return tnkStop(truckRoomKg(XT.b)<GALKG?"⚖️ That's all this truck can carry: "+Math.round(XT.n)+" gal pumped":"✅ Tank full: "+Math.round(XT.n)+" gal pumped")}
MP_FNS.push("tnkGo");
var HRPT=hoseReelPt;hoseReelPt=function(){if(HOSE&&HOSE.haul===2){var f=CO.fleet[HOSE.ti];if(!tnkT(f))return null;var e=tnkEnd(HOSE.ti,.9);return new T.Vector3(e[0],gYat(e[0],e[1])+.8,e[1])}return HRPT()};
var ACTXTN=actCtx;actCtx=function(){var i;if(drv<0&&HOSE&&HOSE.haul===2){i=nearestTruck(6);if(i>=0&&i!==HOSE.ti&&CO.fleet[i].tanks&&CO.fleet[i].tanks.length)return{l:"Connect",tcn:i};if(tnkNear()===HOSE.ti)return{l:"Reel in",trl0:1}}
 var c=ACTXTN();if(drv<0&&RIDE<0&&(!c||c.look)&&(i=tnkNear())>=0)return{l:"Tanker",tnk:i};return c};
var ACTTN=act;act=function(){var c=mode==="play"?actCtx():null;if(c&&c.tcn!=null){var H=HOSE;reelIn(1);window.tnkGo(H.ti,H.c,c.tcn);return}if(c&&c.trl0){reelIn();return}if(c&&c.tnk!=null){TNKI=c.tnk;SFX.play("click");menu("Tanker");return}return ACTTN()};
function tnkBox(i,page){var f=CO.fleet[i],q=tnkT(f),cap=tnkCap(f),here=tnkHere(f),L=liquids(),near=tnkNear()===i;
 var h=`<div class="box"><h3>${q.e} ${q.n}</h3><div class="m">Behind ${TRUCKS[f.t].n} #${i+1} · ${Math.round(tnkGal(f)).toLocaleString("en-US")} / ${q.gal.toLocaleString("en-US")} gal · ${Math.round(tnkGal(f)*MIXKG*2.205).toLocaleString("en-US")} lb of liquid. ${here?"":"Park at one of your shops or a Supply store to fill it."}</div>`;
 f.trl.tk.forEach(function(t,c){var g=Math.round(t.g),k=t.g>=1?t.k:TNKP[c]&&!lkd(PRs[TNKP[c]])?TNKP[c]:L[0],need=Math.floor(cap-t.g),cost=k?Math.ceil(need*prodPrice(k)/MIXG):0,jg=k?tnkJugs(k):0;
  h+=`<div class="row" style="display:block"><b>${q.cmp>1?"Compartment "+(c+1):"Tank"}</b>: ${g.toLocaleString("en-US")} / ${Math.round(cap).toLocaleString("en-US")} gal${t.g>=1?" of "+PRs[t.k].n:" · empty"}<div class="tkbar"><span style="width:${Math.round(t.g/cap*100)}%"></span></div>`
  +(t.g<1&&here?`<select class="tksel" onchange="TNKP[${c}]=this.value;menu(tab)">${L.map(function(p){return `<option value="${p}"${p===k?" selected":""}>${PRs[p].n}${PRs[p].ok&&PRs[p].ok.deice?" (de-icer)":""}</option>`}).join("")}</select>`:"")
  +`<div class="btnrow">${here&&need>0&&k?btn("Fill "+need.toLocaleString("en-US")+" gal · "+money(cost),CO.money>=cost&&!coopGuest(),`tnkFill(${i},${c},'${k}',${need})`,1)+(need>=500?btn("+250 gal · "+money(Math.ceil(250*prodPrice(k)/MIXG)),CO.money>=Math.ceil(250*prodPrice(k)/MIXG)&&!coopGuest(),`tnkFill(${i},${c},'${k}',250)`):"")+(jg?btn("Mix from my jugs ("+jg+")",!coopGuest(),`tnkMix(${i},${c},'${k}')`):""):""}${t.g>=1?btn("🧵 Grab the hose",near,`tnkGrab(${i},${c})`,1)+btn("Drain",!coopGuest(),`tnkDrain(${i},${c})`):""}</div></div>`});
 return h+`<div class="m">To fill a truck: walk to the tanker, press ACT, grab the hose, then press ACT at a truck with a spray skid or de-icer rig. It pumps 40 gallons a second.</div></div>`}
TABS.Tanker=function(){return TNKI!=null&&tnkT(CO.fleet[TNKI])?tnkBox(TNKI,1):""};
var FLTNK=TABS.Fleet;TABS.Fleet=function(){var h=FLTNK.apply(this,arguments),b=CO.fleet.map(function(f,i){return tnkT(f)?tnkBox(i):""}).join("");return b?h+`<h3>🛢️ Liquid tankers</h3>`+b:h};
var ENTNK=ensure;ensure=function(s){var r=ENTNK.apply(this,arguments);if(s&&s.fleet){if(!s.yb)s.yb={};s.fleet.forEach(function(f){var q=tnkT(f);if(!q)return;var a=Array.isArray(f.trl.tk)?f.trl.tk:[];a=a.slice(0,q.cmp);while(a.length<q.cmp)a.push({k:null,g:0});a.forEach(function(t){t.g=Math.max(0,Math.min(q.gal/q.cmp,+t.g||0));if(!PRs[t.k]){t.k=null;t.g=0}});f.trl.tk=a})}return r};

/* ---------- long bays: a rig and its trailer fit nose to tail ---------- */
var BAYN={"-1":2,0:1,1:3,2:4},BAYW=4.4;
function comboLen(f){var M=TRUCKS[f.t].m,s=f.trl||f.tow?trlSpec(f):null;return s?M.L/2-hitchZ(f)+s.L:M.L}
function longRig(f){return haulOnly(f)&&!!TRUCKS[f.t].rig||comboLen(f)>13}
function bayRect(b){var c=Math.abs(Math.cos(b[2]))>.5;return[b[0]-(c?BAYW/2:b[3]/2),b[1]-(c?b[3]/2:BAYW/2),b[0]+(c?BAYW/2:b[3]/2),b[1]+(c?b[3]/2:BAYW/2)]}
function bayHits(r,x0,z0,x1,z1){return x0<r[2]&&x1>r[0]&&z0<r[3]&&z1>r[1]}
function bayPlan(s){var L=s.L,fr=ydCtx(s,1),out=[],C=[],own=((CO.yd||{})[s.id]||[]).map(function(q){return[q[0]-1.7,q[1]-4.7,q[0]+1.7,q[1]+4.7]}),n=BAYN[s.t],a,b,i;
 for(i in CO.yb||{})if(i!==s.id)(CO.yb[i]||[]).forEach(function(q){own.push(bayRect(q))});
 for(a=-28;a<=28;a++)for(b=-28;b<=28;b++)C.push([L.x+a*2.2,L.z+b*2.2]);C.sort(function(p,q){return Math.hypot(p[0]-L.x,p[1]-L.z)-Math.hypot(q[0]-L.x,q[1]-L.z)});
 /* a clear way out at one end */
 function clear(x,z,h){for(var d=2;d<11;d+=3){var px=x+Math.sin(h)*d,pz=z+Math.cos(h)*d;for(var k=0;k<CL.length;k++){var c=CL[k];if(Math.abs(px-c[0])<c[2]+1.5&&Math.abs(pz-c[1])<c[3]+1.5)return false}for(k=0;k<own.length;k++)if(px>own[k][0]-1&&px<own[k][2]+1&&pz>own[k][1]-1&&pz<own[k][3]+1)return false}return true}
 [33,28,23,18].forEach(function(len){for(var i=0;i<C.length&&out.length<n;i++)for(var o=0;o<2&&out.length<n;o++){var x=C[i][0],z=C[i][1],h=o?Math.PI/2:0,q=[x,z,h,len],r=bayRect(q),bad=false,k;
   for(k=0;k<own.length&&!bad;k++)bad=bayHits(own[k],r[0]-.2,r[1]-.2,r[2]+.2,r[3]+.2);if(bad)continue;
   for(k=0;k<7&&!bad;k++){var d=(k/6-.5)*(len-4);bad=!fr(x+Math.sin(h)*d,z+Math.cos(h)*d,o?2:BAYW/2,o?BAYW/2:2)}if(bad)continue;
   var e=len/2;if(!clear(x+Math.sin(h)*e,z+Math.cos(h)*e,h)){h+=Math.PI;if(!clear(x+Math.sin(h)*e,z+Math.cos(h)*e,h))continue}
   q=[Math.round(x*10)/10,Math.round(z*10)/10,Math.round(h*1000)/1000,len];out.push(q);own.push(bayRect(q))}});return out}
function baySave(id,a){if(!CO||!Array.isArray(a)||a.length>8)return;CO.yb=CO.yb||{};if(!CO.yb[id]){CO.yb[id]=a;save()}}MP_FNS.push("baySave");
function bays(s){CO.yb=CO.yb||{};var b=CO.yb[s.id];if(b)return b;if(!(CO.yd||{})[s.id])return [];b=bayPlan(s);if(ydGuest())window.baySave(s.id,b);else CO.yb[s.id]=b;return b}
function bayFree(q,skip){var r=bayRect(q);return !CO.fleet.some(function(f,i){if(i===skip||f.on!=null)return false;var s=Math.sin(f.h||0),c=Math.cos(f.h||0),M=TRUCKS[f.t].m,n=comboLen(f);for(var d=M.L/2;d>=M.L/2-n;d-=2)if(bayHits(r,f.x+s*d-.6,f.z+c*d-.6,f.x+s*d+.6,f.z+c*d+.6))return true;return false})}
var YDPB=ydPark;ydPark=function(i,x,z,only){var f=CO.fleet[i];if(!f||!longRig(f))return YDPB(i,x,z,only);var n=comboLen(f),S=ownShops().filter(function(s){return !only||s.id===only}).sort(function(a,b){return Math.hypot(a.L.x-x,a.L.z-z)-Math.hypot(b.L.x-x,b.L.z-z)}),best=null;
 S.forEach(function(s){if(best&&best.fit)return;if(!s.found)ydOpen(s.L.x,s.L.z,s.id,i);var B=(CO.yb||{})[s.id]||(!s.found?bays(s):[]);B.forEach(function(q){if(best&&best.fit||!bayFree(q,i))return;var fit=q[3]>=n;if(!best||fit)best={q:q,s:s,fit:fit}})});
 if(!best)return YDPB(i,x,z,only);var q=best.q,o=q[3]/2-TRUCKS[f.t].m.L/2-.6;f.h=q[2];f.x=q[0]+Math.sin(q[2])*o;f.z=q[1]+Math.cos(q[2])*o;var g=FL[i];if(g){g.axl=null;g.position.set(f.x,gYat(f.x,f.z),f.z);g.rotation.y=f.h}return best.s};
var YDDB=ydDraw;ydDraw=function(s,Y){var G=YDDB(s,Y),B=new Batch(),f=s.found,YL=0xf2b21a;bays(s).forEach(function(q){var c=Math.abs(Math.cos(q[2]))>.5,y=(f?gH(q[0],q[1]):0),w=c?BAYW:q[3],d=c?q[3]:BAYW,sx=Math.sin(q[2]),sz=Math.cos(q[2]),e=q[3]/2;
  B.add(w,.05,d,0x5c5e61,q[0],y+(f?.1:.085),q[1]);[-1,1].forEach(function(k){B.add(c?.14:q[3]-.6,.05,c?q[3]-.6:.14,YL,q[0]+(c?k*(BAYW/2-.08):0),y+(f?.115:.1),q[1]+(c?0:k*(BAYW/2-.08)))});
  B.add(c?BAYW-.3:.14,.05,c?.14:BAYW-.3,YL,q[0]-sx*(e-.3),y+(f?.115:.1),q[1]-sz*(e-.3));for(var k=-1;k<=1;k+=2)B.add(c?.25:1.6,.05,c?1.6:.25,YL,q[0]+sx*(e-2.2)+(c?k*.42:0),y+(f?.115:.1),q[1]+sz*(e-2.2)+(c?0:k*.42));
  /* a small sign at the back corner */var bx=q[0]-sx*(e+.35)+(c?BAYW/2:0),bz=q[1]-sz*(e+.35)+(c?0:BAYW/2);B.add(.09,1.7,.09,0x777777,bx,y+.85,bz);B.add(c?.95:.07,.55,c?.07:.95,YL,bx,y+1.75,bz);B.add(c?.7:.09,.1,c?.09:.7,0x222222,bx,y+1.8,bz)});B.mesh(G);return G};
document.addEventListener("DOMContentLoaded",function(){var LPT=dealerLots;dealerLots=function(dt){tnkTick(dt);return LPT.apply(this,arguments)}});

/* ---------- techs pump too ----------
   Each morning, techs whose truck is at a shop with a tanker parked there top up their skid tanks (or de-icer rig), but only when a
   tanker there holds a product that treats something on today's jobs (de-icer rigs: de-icer, in winter). No tanker, an empty one or
   the wrong product: they leave it alone and use jugs as always. A tank with another mix in it is never topped up with something else.
   Empty tanks each get a different product, for the work the truck's other tanks don't cover; if there's none, the tank stays empty. On jobs they spray from their own tanks first, then
   refill from a tanker at one of your shops, then open jugs. 25 gallons of mix = 1 jug. */
function tnkYard(){return CO.fleet.filter(function(f){return tnkT(f)&&f.on==null&&f.trl.tk&&tnkGal(f)>=1&&!!atOwn(f.x,f.z,80)})}
function tnkFrom(L,k,gal){var n=0;L.forEach(function(f){(f.trl.tk||[]).forEach(function(t){if(t.k!==k||n>=gal)return;var q=Math.min(t.g,gal-n);t.g-=q;n+=q;if(t.g<.05){t.g=0;t.k=null}})});return n}
/* today's pests that take a product: {pest: how many} */
function tnkNeeds(){var n={};CO.cust.forEach(function(c){if(!due(c)||c.done||!c.job)return;c.job.list.forEach(function(it){if(!it.done&&PE[it.p]&&PE[it.p].ok&&!PE[it.p].task)n[it.p]=(n[it.p]||0)+1})});return n}
function techPump(){var Y=tnkYard();if(!Y.length)return;var need=null;techPairs().forEach(function(p){var f=CO.fleet[p.ti],C=tankCaps(f),s=atOwn(f.x,f.z,80),rig=skidOf(f)&&SKIDS[skidOf(f)].rig,got={};if(!s||!f.tanks||!C.length)return;
  var L=Y.filter(function(y){return Math.hypot(y.x-f.x,y.z-f.z)<110});if(!L.length)return;
  need=need||tnkNeeds();
  /* how much of today's work product k does; with "skip", only the work no other tank on this truck covers yet, so each tank gets a different job */
  function wants(k,skip){var P=PRs[k],v=0;if(!P||P.form!=="liquid"||!P.ok)return 0;if(rig)return P.ok.deice&&season()===3&&!(skip&&skip.length)?1:0;
   for(var p in need){var q=PE[p].ok[k];if(q&&!(skip&&skip.some(function(o){return PE[p].ok[o]})))v+=need[p]/q}return v}
  function pump(t,k,cap){var n=tnkFrom(L,k,Math.min(cap-t.g,Math.max(0,truckRoomKg(p.ti)/GALKG)));if(!(n>0))return;t.k=k;t.g+=n;got[k]=(got[k]||0)+n}
  f.tanks.forEach(function(t,j){if(t.g>=1&&C[j]-t.g>=1&&wants(t.k))pump(t,t.k,C[j])});
  f.tanks.forEach(function(t,j){if(t.g>=1||!(C[j]>=1))return;var on=f.tanks.filter(function(u){return u.g>=1&&u.k}).map(function(u){return u.k}),k=null,b=0;
   L.forEach(function(y){y.trl.tk.forEach(function(u){if(!(u.g>=1))return;var v=wants(u.k,on);if(v>b){b=v;k=u.k}})});if(k)pump(t,k,C[j])});
  for(var k in got)CO.techLog.push(p.s.name+" pumped "+Math.round(got[k])+" gal of "+PRs[k].n+" from the tanker")});mpNow()}
var MLTNK=morningLoad;morningLoad=function(){var r=MLTNK.apply(this,arguments);try{if(CO.staff.length)techPump()}catch(e){logEv("tech pump "+e.message)}return r};
var TDTNK=techDo;techDo=function(tech,c){var ti=techTruckOf(tech),me=ti>=0?CO.fleet[ti]:null,Y=tnkYard(),S0=stockAll,U0=useStock;
 function mine(k){return me&&me.tanks?me.tanks.reduce(function(n,t){return n+(t.k===k?t.g:0)},0):0}
 function yard(k){return Y.reduce(function(n,f){return n+f.trl.tk.reduce(function(m,t){return m+(t.k===k?t.g:0)},0)},0)}
 stockAll=function(k){var n=S0(k);if(PRs[k]&&PRs[k].form==="liquid")n+=(mine(k)+yard(k))/MIXG*PRs[k].size;return n};
 useStock=function(k,n){if(PRs[k]&&PRs[k].form==="liquid"){var g=n/PRs[k].size*MIXG;if(me&&me.tanks)me.tanks.forEach(function(t){if(t.k!==k||g<=0)return;var q=Math.min(t.g,g);t.g-=q;g-=q;if(t.g<.05){t.g=0;t.k=null}});if(g>0)g-=tnkFrom(Y,k,g);n=g/MIXG*PRs[k].size;if(n<.01)return 0}return U0(k,n)};
 try{return TDTNK(tech,c)}finally{stockAll=S0;useStock=U0}};
/* the low-stock warning counts what's in a tanker at your shop */
var OPTNK=ownedProds;ownedProds=function(){var s=OPTNK.apply(this,arguments);if(CO&&CO.fleet)tnkYard().forEach(function(f){f.trl.tk.forEach(function(t){if(t.k&&t.g>=1)s[t.k]=1})});return s};
