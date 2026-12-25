/* Easter egg: your rival has a shop in every town, and nothing stops you from visiting.
   KEEP THIS OUT of What's new, the help pages, the map and PENDING-CHANGES.md (owner's rule): players find it themselves.
   The rival moves into a building that's already there. The sign, van, guard and furniture are placed when you come near,
   like wardrobes, and are never part of world building, so explored land stays as it is in every world version.
   CO.rvs = {townId:{i:lot number, x, z, t:town name, d:{s,c,v,b: day each thing was last hit}, no: on alert until this day}} */
var RIVCOOL=5,RIVALERT=3,RIVS=null,RIVR=null,RIVT=0,RIVACT=null,RIVASK={},RIVGO=0;
var RIVPICK=["office","storage","autoshop","warehouse","hardware","publicworks","stripmall","furnstore","thrift","gardencenter","lumberyard","laundromat","pharmacy","bookstore","petstore","gym","salon","barber","florist","tattoo","bakery","coffee","pizzeria","taqueria","icecream","diner","restaurant","gasstation","baitshop","motel","dentist","vet","bank","house","townhome","farmhouse","shack","cabin","apartment"];
function rvlProp(L){return L.prop.split("~")[0]}
function rvlUp(x,z){return Math.max(Math.abs(x),Math.abs(z))<=TH||!!(CHK[Math.floor(x/CS)+","+Math.floor(z/CS)]||{}).g}
/* which town you're in: the starting town, or a settlement once you're well inside it */
function rvlTown(){var X=pl.position.x,Z=pl.position.z;if(Math.max(Math.abs(X),Math.abs(Z))<TH)return{id:"home",n:CO.town};
 if(typeof townAt!=="function"||typeof G9ON==="undefined"||!G9ON)return null;var t=townAt(X,Z);return t&&TWd<=.8?{id:t.id||"g"+t.gx+"_"+t.gz,n:t.name,t:t}:null}
/* a building nobody else needs: not a client, not yours, not a store, not a public building */
function rvlFind(w){var u=usedLots(),best=-1,bs=1e9,X=pl.position.x,Z=pl.position.z;LOTI.forEach(function(i){var L=LOTS[i];if(!L||u[i]||w.id==="home"!==i<LOTN)return;var k=rvlProp(L),r=RIVPICK.indexOf(k);if(r<0||!rvlUp(L.x,L.z))return;
  if(w.t&&(townAt(L.x,L.z)!==w.t||TWd>1.3))return;var s=(k==="house"||r>RIVPICK.indexOf("house")?60:0)+r*.25+h2(i,7,TOWN_SEED%1e6)*9+Math.hypot(L.x-X,L.z-Z)*.03;if(s<bs){bs=s;best=i}});return best}
function rvlOk(r){var L=r&&LOTS[r.i];return !!L&&Math.abs(L.x-r.x)<1&&Math.abs(L.z-r.z)<1}
/* co-op: only the host's save changes, so guests ask the host */
function rvlOpen(id,i,x,z,t){if(!CO||!/^[\w-]{1,24}$/.test(String(id)))return;CO.rvs=CO.rvs||{};var o=CO.rvs[id];if(o&&!CO.owned[o.i])return;if(![i,x,z].every(isFinite)||CO.owned[i])return;
 CO.rvs[id]={i:+i,x:+x,z:+z,t:String(t||"").slice(0,40),d:o&&o.d||{},no:o&&o.no||0};mpNow();save()}
function rvlReady(r,k){return !(r.d[k]&&CO.day-r.d[k]<RIVCOOL)&&!(r.no>CO.day)}
/* what you walk away with, or what it costs you */
function rvlDo(id,k){var r=CO&&CO.rvs&&CO.rvs[id];if(!r)return;var V=CO.rival,n;
 if(k==="x"){if(r.no>CO.day)return;r.no=CO.day+RIVALERT;n=Math.min(Math.max(0,Math.floor(CO.money)),Math.max(75,Math.min(2500,Math.round(CO.money*.04))));CO.money-=n;if(n)ledAdd("\"Misunderstandings\"",-n);CO.rep=Math.max(0,CO.rep-4);
  toast("🚨 <b>Caught red-handed!</b> "+V.n+" wants "+money(n)+" to forget about it. Reputation −4");SFX.play("siren");haptic("light");mpNow();save();return}
 if(["s","c","v","b"].indexOf(k)<0||!rvlReady(r,k))return;
 if(k==="s"){resizeInv();var P=PK.filter(function(q){return !lkd(PRs[q])&&prodPrice(q)<=60+CO.lvl*12});if(!P.length)P=PK.filter(function(q){return !lkd(PRs[q])});var q=R(P),w=rint(1,3)*PRs[q].size,left=addItem({k:q,u:w},["hot","pk"]);if(left>=w){toast("🎒 No room in your pockets. Come back with a free slot.");SFX.play("buzz");return}
  toast("🤫 You \"borrowed\" "+Math.max(1,Math.round((w-left)/PRs[q].size))+" × <b>"+PRs[q].n+"</b>");SFX.play("drop")}
 if(k==="c"){n=rint(30,60)+Math.min(60,CO.lvl)*rint(6,14);CO.money+=n;ledAdd("Found money",n);toast("💵 The till was open. +"+money(n));SFX.play("cash")}
 if(k==="v"){n=Math.min(V.cust,rint(1,2));V.cust-=n;CO.ads=(CO.ads||0)+1;toast("🛞 <b>Pssssst.</b> That van isn't going anywhere tomorrow. Their clients will be calling around.");SFX.play("pour")}
 if(k==="b"){n=rint(4,7);V.rep=Math.max(5,V.rep-n);toast("🪳 You opened the roach box. "+V.n+" has a bug problem. Their reputation −"+n);SFX.play("pop")}
 r.d[k]=CO.day;mpNow();rebar();save()}
if(typeof MP_FNS!=="undefined")MP_FNS.push("rvlOpen","rvlDo");
/* the rival's buildings don't call you for service */
var ULRV=usedLots;usedLots=function(){var u=ULRV();for(var k in CO.rvs||{})u[CO.rvs[k].i]=1;return u};

/* ---------- models ---------- */
function rvlVan(){var g=new T.Group(),b=function(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)};b(2,1.5,3.1,0xa01e1e,0,1.25,-.75);b(2,.85,1.5,0xa01e1e,0,.92,1.5);b(1.8,.62,.9,0xbfe3f5,0,1.62,1.05);b(2.03,.22,4.6,0xffffff,0,.95,.02);b(1.5,.12,2.2,0x5a6066,0,2.06,-.8);b(1.9,.25,.15,0x333333,0,.5,2.28);
 b(.3,.2,.06,0xfff2b0,-.7,.9,2.27);b(.3,.2,.06,0xfff2b0,.7,.9,2.27);var W=[];[[-1,-1.45],[1,-1.45],[-1,1.45],[1,1.45]].forEach(function(w){W.push(b(.3,.76,.76,0x222222,w[0],.38,w[1]))});g.wh=W;return g}
function rvlShelf(){var g=new T.Group(),b=function(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)};[-.78,.78].forEach(function(x){b(.08,1.7,.5,0x5a6066,x,.85,0)});[.25,.8,1.35].forEach(function(y,j){b(1.6,.05,.5,0x8a9096,0,y,0);for(var i=0;i<5;i++)b(.22,.24+.05*((i+j)%3),.24,[0xa01e1e,0xf2a900,0xffffff,0x2f7d32,0x3b6ea5][(i*2+j)%5],-.6+i*.3,y+.17,0)});return g}
function rvlTill(){var g=new T.Group(),b=function(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)};b(1.5,.85,.6,0x7a2020,0,.43,0);b(1.6,.06,.7,0xd8d2c0,0,.88,0);b(.5,.2,.4,0x3a3d40,-.3,1.01,0);b(.44,.05,.16,0x9fe0b0,-.3,1.16,-.1);b(.3,.03,.2,0x6fbf6f,.35,.93,.05);return g}
function rvlTub(){var g=new T.Group(),b=function(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)};b(1.1,.5,.7,0xb98a55,0,.25,0);b(1.14,.08,.74,0x8a6236,0,.54,0);b(.7,.26,.02,0xf4e04a,0,.27,.36);b(.16,.05,.08,0x4a2a18,-.12,.28,.38);b(.16,.05,.08,0x4a2a18,.16,.22,.38);return g}
function rvlGuard(){var g=person(0xa01e1e,ROOT,{job:"guard"}),t=box(.52,.12,.62,0x7a1212,0,1.98,.06,g);g.legs=g.children[2];t=box(.12,.12,.35,0x222222,.36,1.05,.25,g);var m=new T.Mesh(new T.PlaneGeometry(.9,.9),txtMat("!","#d92020","#ffffff",64,64));m.position.y=2.7;m.visible=false;g.add(m);g.bang=m;return g}

/* ---------- laying the shop out ---------- */
function rvlHit(x,z,r){for(var i=0;i<CL.length;i++){var c=CL[i];if(c[2]<40&&c[3]<40&&Math.abs(x-c[0])<c[2]+r&&Math.abs(z-c[1])<c[3]+r)return true}return false}
/* floor you can really walk to from the front door (0.5 m squares, in the building's own directions) */
function rvlReach(L,W,D){var o={},Q=[[0,D+1]],near=CL.filter(function(c){return c[2]<40&&c[3]<40&&Math.abs(c[0]-L.x)<W+c[2]+3&&Math.abs(c[1]-L.z)<D+c[3]+3}),n=0;function k(a,b){return a.toFixed(1)+","+b.toFixed(1)}
 function free(a,b){var p=lw(L,a,b);return !near.some(function(c){return Math.abs(p[0]-c[0])<c[2]+.5&&Math.abs(p[1]-c[1])<c[3]+.5})}
 o[k(0,D+1)]=1;while(Q.length){var q=Q.pop();if(q[1]<D-.4)n++;[[.5,0],[-.5,0],[0,.5],[0,-.5]].forEach(function(d){var a=q[0]+d[0],b=q[1]+d[1],s=k(a,b);if(o[s]||Math.abs(a)>W||b<-D||b>D+1||b>D-.4&&Math.abs(a)>1.5||!free(a,b))return;o[s]=1;Q.push([a,b])})}
 return{o:o,n:n,cells:function(){return Object.keys(o).map(function(s){return s.split(",").map(Number)}).filter(function(c){return c[1]<D-.4})}}}
/* put something against a back wall or corner where it blocks nothing and you can still stand next to it */
function rvlPut(S,g,hw,hd,own){var L=S.L,W=S.W,D=S.D,A=rvlReach(L,W,D),C=A.cells().map(function(c){var e=Math.min(W-Math.abs(c[0]),c[1]+D);return[c[0],c[1],e*1.4+c[1]*.12-Math.min(6,S.at.reduce(function(m,q){return Math.min(m,Math.hypot(q[0]-c[0],q[1]-c[1]))},6))*.8]}).sort(function(a,b){return a[2]-b[2]}),i,p,c;
 for(i=0;i<C.length&&i<60;i++){if(Math.abs(C[i][0])<1.4&&C[i][1]>D-3)continue;p=lw(L,C[i][0],C[i][1]);if(CL.some(function(q){return q[2]<40&&q[3]<40&&Math.abs(p[0]-q[0])<q[2]+hw-.05&&Math.abs(p[1]-q[1])<q[3]+hd-.05}))continue;c=[p[0],p[1],hw,hd];CL.push(c);var B=rvlReach(L,W,D),near=B.cells().some(function(q){return Math.hypot(q[0]-C[i][0],q[1]-C[i][1])<hw+1.2});
  if(near&&B.n>=A.n-14-Math.round(8*hw)){S.c.push(c);S.at.push([C[i][0],C[i][1]]);rvlAdd(S,g,p,L.f>0?0:Math.PI,1);return p}CL.splice(CL.indexOf(c),1)}
 /* a tight room: stand it somewhere reachable without blocking the way */
 if(!C.length)return null;c=C[Math.min(C.length-1,3)];p=lw(L,c[0],c[1]);S.at.push([c[0],c[1]]);rvlAdd(S,g,p,L.f>0?0:Math.PI,1);return p}
function rvlAdd(S,g,p,h,inn){g.position.set(p[0],gYat(p[0],p[1])+(inn?.2:0),p[1]);g.rotation.y=h;ROOT.add(g);S.g.push(g)}
function rvlSign(n){var w=n.toUpperCase().split(" ");return w.length>1?w.slice(0,Math.ceil(w.length/2)).join(" ")+"\n"+w.slice(Math.ceil(w.length/2)).join(" "):w[0]}
function rvlBuild(id,r){var L=LOTS[r.i],P=PROP[L.prop],W=P.fl[0]/2,D=P.fl[1]/2,S={id:id,r:r,L:L,W:W,D:D,g:[],c:[],at:[],sp:{}},p,i,j;
 /* sign over the door */
 var sw=Math.min(9,Math.max(5,W*1.3)),G=new T.Group();board(G,rvlSign(CO.rival.n),"#a01e1e","#ffffff",sw,sw/3.2,0,.2,0,0);[-sw/2+.3,sw/2-.3].forEach(function(x){box(.12,1.2,.12,0x4a4a4a,x,-.7,-.1,G)});p=lw(L,0,D+.75);rvlAdd(S,G,p,L.f>0?0:Math.PI);G.position.y+=3.6;S.sign=G;
 /* inside */
 if(p=rvlPut(S,rvlShelf(),.85,.3))S.sp.s=p;if(p=rvlPut(S,rvlTill(),.8,.35))S.sp.c=p;if(p=rvlPut(S,rvlTub(),.58,.38))S.sp.b=p;
 /* the van, out front and clear of the door */
 var best=null;for(j=D+3.2;j<=D+Math.max(3.4,P.yd-1.6);j+=.6)for(i=3.2;i<=W+4;i+=.8)[i,-i].forEach(function(x){if(best)return;var q=lw(L,x,j);if(!CL.some(function(c){return c[2]<40&&c[3]<40&&Math.abs(q[0]-c[0])<c[2]+2.7&&Math.abs(q[1]-c[1])<c[3]+1.4}))best=q});
 if(best){var v=rvlVan();rvlAdd(S,v,best,Math.PI/2);var vc=[best[0],best[1],2.35,1.05];CL.push(vc);S.c.push(vc);S.sp.v=best;S.van=v}
 /* guard's beat: along the front, then a look inside */
 function run(d){var x=0;for(;Math.abs(x)<W+3;x+=.4*d){var q=lw(L,x+.4*d,D+1.5);if(rvlHit(q[0],q[1],.42))break}return x}
 var a=run(-1),b=run(1);S.w=[[a,D+1.5,1.6],[0,D+1.5,0],[0,D-1.4,3.4],[0,D+1.5,0],[b,D+1.5,1.6],[0,D+1.5,0]];if(rvlHit.apply(null,lw(L,0,D-1.4).concat(.35)))S.w[2]=[0,D+.6,3.4];
 var gd=rvlGuard();S.g.push(gd);S.gd=gd;S.k=0;S.px=a;S.pz=D+1.5;S.wait=1;S.face=L.f>0?0:Math.PI;S.see=0;return S}
function rvlDrop(){if(!RIVS)return;var S=RIVS;RIVS=null;RIVACT=null;rvlBar();S.g.forEach(function(g){if(g.parent)g.parent.remove(g);g.traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose()})});S.c.forEach(function(c){var i=CL.indexOf(c);if(i>=0)CL.splice(i,1)})}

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
