/* b-1.0, world version 10 (new worlds only; versions 1-9 are untouched).
   Settlements on a planned grid from the world seed: big cities, mid-size towns, small rural towns, hamlets
   and crossroads stops, so you're never more than a couple of minutes from the next one.
   Recreation in context (lake camps with a pond, marinas on shores, fairgrounds at farm towns, golf and
   racetracks near towns), branch offices in towns and cities, signposts to the nearest town, and
   furnished homes. Everything is worked out from the seed and position only, so explored land always
   rebuilds the same in any order. */
var G10ON=false,RCC={},BRS={};
function s10(){return 1150+60*Math.min(WMS,10)}

/* ---------- the settlement grid: one settlement in every cell ---------- */
TWSUF.stop=[" Crossroads"," Corner"," Junction"," Stop"];
var TWS9=twS;twS=function(){return G10ON?s10():TWS9()};
var TWC9=twCell;twCell=function(gx,gz){if(!G10ON)return TWC9(gx,gz);var key=gx+","+gz;if(key in TWC)return TWC[key];TWC[key]=null;
 var s=wsd(),S=s10(),R0=null,c=h2(gx,gz,s+154),
  kind=c<.2?"stop":c<.4?"hamlet":c<.65?"village":c<.86?"town":"city",cls=kind==="city"?"city":kind==="town"?"town":"village",
  R=Math.min(S*.38,({stop:75,hamlet:115,village:190,town:300,city:420})[kind]*(.8+.2*Math.min(WMS,5)));
 /* up to 5 tries inside the cell to stay out of lakes */
 for(var a=0;a<5&&!R0;a++){var X=(gx+.28+.44*h2(gx,gz,s+155+a*3))*S,Z=(gz+.28+.44*h2(gx,gz,s+156+a*3))*S;
  if(Math.max(Math.abs(X),Math.abs(Z))<=TH+R+380)break;var b=BIO8(X,Z);if(b.l>=.35)continue;
  var ty=kind==="city"?"city":kind==="stop"?"stop":({mtn:"mountain",forest:"forest",lake:"lake",rural:"farm"})[b.t]||"suburb",L=TWSUF[ty];
  R0={gx:gx,gz:gz,X:X,Z:Z,R:R,cls:cls,kind:kind,ty:ty,id:"t"+gx+"_"+gz,
   name:DN1[Math.floor(h2(gx,gz,s+55)*DN1.length)]+L[Math.floor(h2(gx,gz,s+56)*L.length)],
   pop:Math.round(R*R*({stop:.004,hamlet:.008,village:.02,town:.05,city:.14})[kind]/10)*10+10}}
 TWC[key]=R0;return R0};
/* the nearest settlement to a point (any distance), with its distance from the centre */
function nearTown(x,z){var S=twS(),gx=Math.floor(x/S),gz=Math.floor(z/S),best=null,bd=1e9;
 for(var i=-2;i<=2;i++)for(var j=-2;j<=2;j++){var c=twCell(gx+i,gz+j);if(!c)continue;var d=Math.hypot(x-c.X,z-c.Z);if(d<bd){bd=d;best=c}}return best?{t:best,d:bd}:null}

/* small towns and stops get their own building mix */
var CWT10=JSON.parse(JSON.stringify(CWT9));
CWT10.village={house:4,farmhouse:.8,church:.7,gasstation:.6,diner:.6,grocery:.3,autoshop:.4,postoffice:.25,feedstore:.35,school:.2,motel:.2,storage:.2,firestation:.15,library:.1,daycare:.1};
CWT10.stop={gasstation:2,diner:1.6,motel:1.4,autoshop:.6,house:.5,storage:.3};
CPROB.village=.8;CPROB.stop=.9;CWT10.city.skyscraper=5.5;CWT10.city.office=(CWT10.city.office||2.5)*1.3;CWT10.city.plaza=1.3;CWT10.town.office=(CWT10.town.office||0)+.4;CWT10.town.apartment=(CWT10.town.apartment||.8)+.4;CWT10.town.stripmall=(CWT10.town.stripmall||.4)+.3;
var GA10=g9Apply;g9Apply=function(g){GA10(g);G10ON=g>=10;if(G10ON){["village","stop"].forEach(function(t){for(var k in CWT10[t])if(!PROP[k])delete CWT10[t][k]});CWT6=CWT10}};
var BT10=buildTown;buildTown=function(seed,opt){RCC={};BRS={};return BT10(seed,opt)};
var BIO9=bio;bio=function(x,z){var b=BIO9(x,z);if(!G10ON)return b;
 if(b.town&&b.td<1){var k=b.town.kind;if(k==="stop")b.t="stop";else if(k==="hamlet"||k==="village")b.t="village";else if(k==="city"&&b.td<.62)b.t="city";G9T=b.t}
 /* lake-camp ponds */
 var r=recNear(x,z,2);if(r&&r.pond){var d=Math.hypot(x-r.px,z-r.pz)/r.pr;if(d<2.4){var l=1.4*(1-sstep(.75,1.25,d));if(l>b.l){b.l=l;if(d<1.05)b.lr=Math.max(b.lr,.7)}/* the land around the pond settles down to it */b.m*=sstep(.9,2.3,d)}}
 return b};

/* ---------- shops, branch offices and recreation in each chunk ---------- */
function ensureBranch(t){var k="branch"+t;if(!PROP[k]&&PROP["base"+t]){var Q={};for(var q in PROP["base"+t])Q[q]=PROP["base"+t][q];Q.n="Branch office";Q.e="🏢";Q.svc=[];Q.sites=[];Q.buy=0;PROP[k]=Q;WALLC[k]=[Q.wc];ROOFC[k]=[Q.rc];NAMES[k]=["Branch office"]}return PROP[k]?k:null}
function townCore(tw){var ccx=Math.floor(tw.X/CS),ccz=Math.floor(tw.Z/CS),near=[];for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++)if(hasEW(ccx+i,ccz+j))near.push([ccx+i,ccz+j]);return near}
var CSH9=chunkShop;chunkShop=function(cx,cz){var r=CSH9(cx,cz);if(!G10ON)return r;var x=cx*CS+CS/2,z=cz*CS+CS/2,s=wsd(),tw=townAt(x,z),td=TWd;
 if(tw&&td<1){var k=tw.kind;
  if(r==="citypark"&&(k==="stop"||k==="hamlet"))return k==="stop"?"gasstation":"church";
  if((k==="town"||k==="city")&&r!=="citypark"&&r!=="supply"){var n=townCore(tw),bq=n[2];if(!bq){var ccx=Math.floor(tw.X/CS),ccz=Math.floor(tw.Z/CS);for(var i=-2;i<=2&&!bq;i++)for(var j=-2;j<=2&&!bq;j++)if((Math.abs(i)===2||Math.abs(j)===2)&&hasEW(ccx+i,ccz+j))bq=[ccx+i,ccz+j]}
   if(bq&&bq[0]===cx&&bq[1]===cz)return ensureBranch(k==="city"?2:1)}
  if(r)return r;
  if(td<.8&&h2(cx,cz,s+147)<({city:.3,town:.32,village:.3,hamlet:.35,stop:.4})[k]){var L=k==="stop"||k==="hamlet"?["supply","feedstore","equip","dealer","dealer4"]:["supply","equip","apparel","dealer","dealer2","dealer3","dealer4","realty","feedstore"];return L[Math.floor(h2(cx,cz,s+148)*L.length)]}
  return null}
 if(r)return r;
 /* recreation areas put their main place on the road chunk next to them */
 var gx=Math.floor(x/RCS),gz=Math.floor(z/RCS);for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var R=recCell(gx+i,gz+j);if(R&&!R.pond&&R.rcx===cx&&R.rcz===cz)return R.k}
 return null};

/* recreation areas: one chance per 900 m cell, the kind decided by what's around it */
var RCS=900;
function recCell(gx,gz){var key=gx+","+gz;if(key in RCC)return RCC[key];RCC[key]=null;var s=wsd();if(h2(gx,gz,s+160)>.5)return null;
 var X=(gx+.25+.5*h2(gx,gz,s+161))*RCS,Z=(gz+.25+.5*h2(gx,gz,s+162))*RCS;if(Math.max(Math.abs(X),Math.abs(Z))<TH+500)return null;
 var nt=nearTown(X,Z);if(nt&&nt.d<nt.t.R+160)return null;if(rvE(X,Z)<60||apAt(X,Z,120))return null;
 var b=BIO8(X,Z),k,pond=false,pr=0;
 if(b.l>.45)k="marina";
 else if(b.t==="forest"||b.t==="mtn"){k="campground";pond=true}
 else if(nt&&nt.d<nt.t.R+800&&nt.t.kind!=="city"&&h2(gx,gz,s+163)<.55)k="fairground";
 else{k="campground";pond=true}
 if(pond){pr=28+22*h2(gx,gz,s+164);var ok=false;for(var a=0;a<6&&!ok;a++){var ang=a*1.047+h2(gx,gz,s+165)*6.28,px=X+Math.cos(ang)*40*a,pz=Z+Math.sin(ang)*40*a;if(roadDist(px,pz)>pr+32){X=px;Z=pz;ok=true}}if(!ok)return null}
 /* the road chunk next to it gets the campground / marina / fairgrounds */
 var rx=null,rz=null;for(var d=pond?pr+10:10;d<260&&rx===null;d+=8)for(var a2=0;a2<8;a2++){var qx=X+Math.cos(a2*.785)*d,qz=Z+Math.sin(a2*.785)*d;if(roadDist(qx,qz)<6&&[[0,1],[0,-1],[1,0],[-1,0]].some(function(v){return flatAt(qx+v[0]*16,qz+v[1]*16)&&flatAt(qx+v[0]*32,qz+v[1]*32)&&flatAt(qx+v[0]*16+12,qz+v[1]*16+12)})){rx=qx;rz=qz;break}}if(rx===null)return null;
 RCC[key]={k:k,X:X,Z:Z,rx:rx,rz:rz,pond:pond,px:X,pz:Z,pr:pr,rcx:Math.floor(rx/CS),rcz:Math.floor(rz/CS)};return RCC[key]}
var RECING=false;function recNear(x,z,any){if(!G10ON||RECING)return null;RECING=true;var gx=Math.floor(x/RCS),gz=Math.floor(z/RCS),best=null,bd=1e9;
 try{for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var r=recCell(gx+i,gz+j);if(!r)continue;var d=Math.hypot(x-r.X,z-r.Z);if(d<bd&&(any===1||r.pond&&d<r.pr*2.5)){bd=d;best=r}}}finally{RECING=false}return any===1?(best&&bd<260?best:null):best}

/* more golf near towns */
function golfP(cx,cz){if(!G10ON)return .045;var nt=nearTown(cx*CS+32,cz*CS+32);if(!nt)return .03;var e=nt.d-nt.t.R;return e>40&&e<520&&nt.t.kind!=="stop"&&nt.t.kind!=="hamlet"?.13:.03}

/* more racetracks near towns */
var TK10=trkCell;trkCell=function(gx,gz){var key=gx+","+gz,had=key in TRKC,r=TK10(gx,gz);if(r||had||!G10ON)return r;
 var x0=gx*TRS,z0=gz*TRS,X=x0+TRS/2,Z=z0+TRS/2,s=wsd();if(!countryOn()||Math.max(Math.abs(X),Math.abs(Z))<TH+300||h2(gx,gz,s+191)>.3)return null;
 var nt=nearTown(X,Z);if(!nt||nt.d-nt.t.R>900||nt.d-nt.t.R<120)return null;
 for(var i=0;i<=8;i++)for(var j=0;j<=8;j++){var x=x0+i*TRS/8,z=z0+j*TRS/8,b=bio(x,z);if(b.t==="mtn"||b.t==="lake"||b.l>.3||!flatAt(x,z)||Math.abs(gH(x,z))>.05||rvE(x,z)<20||apAt(x,z,8))return null}
 if(townAt(X,Z)&&TWd<1.15)return null;var t=TRKT[Math.floor(h2(gx,gz,s+192)*4)];
 TRKC[key]={gx:gx,gz:gz,X:X,Z:Z,x0:x0,z0:z0,x1:x0+TRS,z1:z0+TRS,t:t,key:key,prop:t,cx:Math.floor(X/CS),cz:Math.floor((z0+8)/CS)};return TRKC[key]};

/* ---------- branch offices ---------- */
var PL10=placeLot;placeLot=function(k,x,z,f,blk){var r=PL10.apply(this,arguments);
 if(G10ON&&(k==="branch1"||k==="branch2")){var tw=townAt(x,z);if(tw){var t=+k.slice(6);BRS[tw.id]={x:x,z:z,f:f,t:t,town:tw.name};
   if(typeof CO!=="undefined"&&CO&&mode!=="title"){CO.brs=CO.brs||{};if(!CO.brs[tw.id]){CO.brs[tw.id]={x:x,z:z,f:f,t:t,town:tw.name};toast("🏢 Branch office for sale in "+tw.name+" (Real estate)")}}}}
 return r};
function brPrice(B){return Math.round(BASES[B.t].price*1.25)}
function buyBranch(id){var B=CO.brs&&CO.brs[id];if(!B||CO.br&&CO.br[id])return;var G=BASES[B.t],p=brPrice(B);
 if(lkd(G))return buyNo("🔒 Unlocks at level "+G.lvl+".");if(CO.money<p)return buyNo("💸 Not enough money: you need "+money(p)+".");if(!bigBuy(p,"the "+B.town+" branch"))return;
 CO.money-=p;CO.br=CO.br||{};CO.br[id]=1;if(typeof ledger==="function")try{ledger("prop",-p,B.town+" branch")}catch(e){}resizeInv();SFX.play("level");haptic("success");
 toast("🏢 The "+B.town+" branch is yours: +"+G.trk+" truck slots and +"+G.tch+" tech slots");save();if(mode==="menu")menu("Real estate")}
if(typeof MP_FNS!=="undefined")MP_FNS.push("buyBranch");
var GC10=garageCap;garageCap=function(){var n=GC10();if(CO&&CO.br&&CO.brs)for(var id in CO.br)if(CO.br[id]&&CO.brs[id])n+=BASES[CO.brs[id].t].gar;return n};
var PS10=parkSpot;parkSpot=function(i){var n=HQ_PARK;(CO.bases||[]).forEach(function(b,j){if(b&&BASEL[j])n+=BASES[j%3].gar});if(i<n||!CO.br||!CO.brs)return PS10(i);
 for(var id in CO.br){var B=CO.brs[id];if(!CO.br[id]||!B)continue;var G=BASES[B.t],P=PROP["base"+B.t];for(var j=0;j<G.gar;j++){if(n===i){var L={x:B.x,z:B.z,f:B.f,prop:"base"+B.t};return{p:lw(L,(j-(G.gar-1)/2)*(G.fl[0]/G.gar),G.fl[1]/2+(P?P.yd:7)/2),h:B.f>0?0:Math.PI}}n++}}
 return PS10(i)};
var RH10=realtyHtml;realtyHtml=function(){var h=RH10();if(!G10ON)return h;var a='</div><div class="aisle"><div class="asign">Rental properties</div>';if(h.indexOf(a)<0)return h;
 var ids=Object.keys(CO.brs||{}),px=pl.position.x,pz=pl.position.z,rows="";ids.sort(function(p,q){return Math.hypot(CO.brs[p].x-px,CO.brs[p].z-pz)-Math.hypot(CO.brs[q].x-px,CO.brs[q].z-pz)});
 ids.forEach(function(id){var B=CO.brs[id],G=BASES[B.t],own=CO.br&&CO.br[id],p=brPrice(B),km=(Math.hypot(B.x-px,B.z-pz)/1000).toFixed(1);
  rows+=row(`🏢 <b>${B.town} branch</b><br><span class="m">+${G.trk} trucks · +${G.tch} techs · ${km} km away</span>`,own?`<span class="m">Yours ✅</span>`:lkd(G)?`<span class="m">🔒 Level ${G.lvl}</span>`:btn(money(p),CO.money>=p,`buyBranch('${id}')`,1))});
 if(!rows)rows=`<div class="m">🏢 Towns and cities have branch offices for sale. Explore to find them; they're listed here once you've driven past.</div>`;
 return h.replace(a,'</div><div class="aisle"><div class="asign">Branch offices</div>'+rows+a)};

/* ---------- signposts pointing to the nearest town ---------- */
function signAt(cx,cz){if(!G10ON)return null;var s=wsd();if(h2(cx,cz,s+171)>.3)return null;var x0=cx*CS,z0=cz*CS,xm=x0+CS/2;
 var tw=townAt(xm,z0+CS/2);if(tw&&TWd<1.25)return null;var out=null;
 kNear(z0+CS/2).forEach(function(k){if(out||qk(k)||!zLineOn(k,xm))return;var z=roadZk(k,xm);if(z<z0+8||z>z0+CS-8)return;var sz=z+7.5;if(rvE(xm,sz)<4||apAt(xm,sz,10))return;
  var nt=nearTown(xm,sz);if(!nt)return;out={x:xm,z:sz,t:nt.t,d:nt.d,a:Math.atan2(nt.t.Z-sz,nt.t.X-xm)}});return out}
var SIGNM=null;
var DC10=decorChunk;decorChunk=function(C,R){DC10(C,R);if(!G10ON)return;var S=signAt(C.cx,C.cz);if(!S)return;
 WB.add(.2,2.6,.2,0x6b4f3a,S.x,1.3,S.z);SIGNM=SIGNM||new T.MeshLambertMaterial({color:0x2f6a3a});
 var g=new T.Group(),b1=new T.Mesh(new T.BoxGeometry(2.2,.55,.1),SIGNM),tip=new T.Mesh(new T.BoxGeometry(.5,.5,.1),SIGNM);tip.position.x=1.1;tip.rotation.z=Math.PI/4;b1.add(tip);
 var st=new T.Mesh(new T.BoxGeometry(1.7,.1,.12),new T.MeshBasicMaterial({color:0xf0f0d0}));b1.add(st);g.add(b1);g.position.set(S.x,2.35,S.z);g.rotation.y=-S.a;ROOT.add(g)};
/* drive or walk past a signpost: it tells you where it points */
var SIGNSEEN={};
setInterval(function(){if(!G10ON||mode!=="play"||!CO)return;var x=pl.position.x,z=pl.position.z,cx=Math.floor(x/CS),cz=Math.floor(z/CS);
 for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var S=signAt(cx+i,cz+j);if(!S||Math.hypot(S.x-x,S.z-z)>14)continue;var k=(cx+i)+","+(cz+j);if(SIGNSEEN[k]&&Date.now()-SIGNSEEN[k]<60000)continue;SIGNSEEN[k]=Date.now();
  var nt=nearTown(x,z);if(!nt)return;var dirs=["E","SE","S","SW","W","NW","N","NE"],a=Math.atan2(nt.t.Z-z,nt.t.X-x),di=dirs[(Math.round(a/(Math.PI/4))+8)%8];
  toast("🪧 "+nt.t.name+" ("+kindName(nt.t)+") · "+(nt.d/1000).toFixed(1)+" km "+di);return}},700);
function kindName(t){return({stop:"crossroads stop",hamlet:"hamlet",village:"small town",town:"town",city:"city"})[t.kind]||"town"}

/* ---------- the map: town names, branch offices, and an arrow to the nearest town ---------- */
var DM10=drawMap;drawMap=function(c,S,big,view){DM10(c,S,big,view);if(!G10ON||!c||!CO)return;var v=view||{cx:0,cz:0,z:1},g=c.getContext("2d"),W=c.width,H=c.height,k=H/(400*MS+(GEN>=3?70:0))*v.z,
 X=function(x){return (x-v.cx)*k+W/2},Z=function(z){return (z-v.cz)*k+H/2},Sz=twS(),hw=W/2/k,hh=H/2/k,gx0=Math.floor((v.cx-hw)/Sz)-1,gx1=Math.floor((v.cx+hw)/Sz)+1,gz0=Math.floor((v.cz-hh)/Sz)-1,gz1=Math.floor((v.cz+hh)/Sz)+1;
 var LBL=[];if((gx1-gx0)*(gz1-gz0)<400){g.textAlign="center";var TL=[];for(var i=gx0;i<=gx1;i++)for(var j=gz0;j<=gz1;j++){var t0=twCell(i,j);if(t0)TL.push(t0)}TL.sort(function(p,q){return q.R-p.R});TL.forEach(function(t){var sx=X(t.X),sz=Z(t.Z);if(sx<-60||sx>W+60||sz<-30||sz>H+30)return;
   var big2=t.kind==="city"||t.kind==="town";g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=1;g.beginPath();g.arc(sx,sz,Math.max(3,t.R*k),0,6.283);g.stroke();
   var show=big2?(big||k>.25):(big&&k>.35);if(show){var fs=Math.round(Math.max(10,S/(big2?30:42)));g.font=(big2?"bold ":"")+fs+"px sans-serif";var tw2=g.measureText(t.name).width,bx0=sx-tw2/2-3,bz0=sz-fs,bx1=sx+tw2/2+3,bz1=sz+4;
    if(!LBL.some(function(q){return bx0<q[2]&&bx1>q[0]&&bz0<q[3]&&bz1>q[1]})){LBL.push([bx0,bz0,bx1,bz1]);g.fillStyle="rgba(0,0,0,.55)";g.fillText(t.name,sx+1,sz+1);g.fillStyle=big2?"#fff":"#e8e8d8";g.fillText(t.name,sx,sz)}}});g.textAlign="start"}
 for(var id in (CO.brs||{})){var B=CO.brs[id],bx=X(B.x),bz=Z(B.z);if(bx<0||bx>W||bz<0||bz>H)continue;g.fillStyle=CO.br&&CO.br[id]?"#2f9d4a":"#777";g.fillRect(bx-11*k,bz-7*k,22*k,14*k);if(big){g.font=Math.round(S/22)+"px sans-serif";g.fillText("🏢",bx-S/44,bz+S/60)}}
 /* nearest town off the edge of the map: a small arrow with its name */
 var nt=nearTown(pl.position.x,pl.position.z);if(nt&&!(townAt(pl.position.x,pl.position.z)&&TWd<1)){var sx2=X(nt.t.X),sz2=Z(nt.t.Z),m=18;if(sx2<m||sx2>W-m||sz2<m||sz2>H-m){var a=Math.atan2(sz2-H/2,sx2-W/2),c2=Math.cos(a),s2=Math.sin(a),tt=Math.min(Math.abs((W/2-m)/(c2||1e-6)),Math.abs((H/2-m)/(s2||1e-6))),ex=W/2+c2*tt,ez=H/2+s2*tt;
   g.save();g.translate(ex,ez);g.rotate(a);g.fillStyle="#7fd1ff";g.beginPath();g.moveTo(9,0);g.lineTo(-6,-6);g.lineTo(-6,6);g.closePath();g.fill();g.restore();
   g.font="bold "+Math.round(Math.max(9,S/(big?42:16)))+"px sans-serif";g.fillStyle="#7fd1ff";g.textAlign=c2>0?"right":"left";g.fillText(nt.t.name+" "+(nt.d/1000).toFixed(1)+"km",ex-c2*14,ez-s2*14+4);g.textAlign="start"}}};

/* ---------- furnished homes ---------- */
/* each piece: parts [dx, dz, w, h, d, colour, y] around the piece's own centre; w x d is its footprint */
var WOOD=[0x8a5a3a,0x6b4f3a,0xa8784a,0x5a3a2a],FAB=[0x5b6b8a,0x8a5a5a,0x6a8a6a,0x8a8f99,0xb8a888,0x4a4a5a],METAL=[0xd8dcdf,0xbfc4c8,0x2a2a2a];
function pc(n){return FURN[n]}
var FURN={
 bed:function(c){return{w:1.6,d:2.0,p:[[0,0,1.6,.35,2,c.w,0],[0,.05,1.5,.22,1.85,0xf2f0ea,.35],[0,.05,1.52,.06,1.3,c.f,.57],[-.38,-.75,.5,.12,.32,0xffffff,.57],[.38,-.75,.5,.12,.32,0xffffff,.57],[0,-.98,1.6,.9,.08,c.w,0]]}},
 bed1:function(c){return{w:1,d:1.95,p:[[0,0,1,.35,1.95,c.w,0],[0,.05,.92,.2,1.8,0xf2f0ea,.35],[0,.15,.94,.06,1.3,c.f,.55],[0,-.75,.5,.12,.3,0xffffff,.55]]}},
 sofa:function(c){return{w:2.1,d:.9,p:[[0,.08,2.1,.42,.75,c.f,0],[0,-.33,2.1,.5,.24,c.f,.42],[-.95,.08,.2,.28,.75,c.f,.42],[.95,.08,.2,.28,.75,c.f,.42]]}},
 armchair:function(c){return{w:.9,d:.9,p:[[0,.08,.9,.42,.75,c.f,0],[0,-.33,.9,.5,.24,c.f,.42],[-.38,.08,.16,.26,.75,c.f,.42],[.38,.08,.16,.26,.75,c.f,.42]]}},
 tv:function(c){return{w:1.4,d:.45,p:[[0,0,1.4,.5,.45,c.w,0],[0,0,1.2,.7,.07,0x111111,.5]]}},
 shelf:function(c){return{w:1,d:.35,p:[[0,0,1,1.8,.35,c.w,0],[0,.12,.9,.25,.12,0xb04a3a,.3],[0,.12,.9,.25,.12,0x3a6ab0,.75],[0,.12,.9,.25,.12,0x5a9a5a,1.2]]}},
 fridge:function(c){return{w:.8,d:.75,p:[[0,0,.8,1.8,.75,c.m,0],[.3,.39,.05,.5,.04,0x888888,1]]}},
 stove:function(){return{w:.76,d:.65,p:[[0,0,.76,.9,.65,0xeeeeee,0],[0,0,.72,.04,.6,0x1a1a1a,.9],[0,-.3,.76,.25,.06,0xdddddd,.9]]}},
 counter:function(c){return{w:1.6,d:.62,p:[[0,0,1.6,.88,.62,c.w,0],[0,0,1.64,.05,.66,0xd8d4c8,.88],[-.3,-.05,.45,.03,.35,0xbfc4c8,.93]]}},
 table:function(c){return{w:1.3,d:1.3,p:[[0,0,.9,.06,.9,c.w,.72],[0,0,.14,.72,.14,c.w,0],[0,-.55,.4,.45,.4,c.w,0],[0,.55,.4,.45,.4,c.w,0],[-.55,0,.4,.45,.4,c.w,0],[.55,0,.4,.45,.4,c.w,0]]}},
 desk:function(c){return{w:1.2,d:.9,p:[[0,-.15,1.2,.06,.6,c.w,.72],[-.55,-.15,.08,.72,.55,c.w,0],[.55,-.15,.08,.72,.55,c.w,0],[0,-.3,.5,.32,.04,0x1a1a1a,.78],[0,.3,.45,.45,.45,0x333333,0]]}},
 dresser:function(c){return{w:1,d:.5,p:[[0,0,1,.9,.5,c.w,0],[0,.26,.9,.03,.02,0x333333,.3],[0,.26,.9,.03,.02,0x333333,.6]]}},
 night:function(c){return{w:.45,d:.45,p:[[0,0,.45,.55,.45,c.w,0],[0,0,.18,.3,.18,0xf0e0a0,.55]]}},
 toilet:function(){return{w:.45,d:.7,p:[[0,.08,.4,.42,.5,0xf4f4f4,0],[0,-.25,.42,.4,.18,0xf4f4f4,.3]]}},
 tub:function(){return{w:1.6,d:.75,p:[[0,0,1.6,.55,.75,0xf4f4f4,0],[0,0,1.4,.02,.55,0x9ac8e0,.5]]}},
 vanity:function(c){return{w:.9,d:.5,p:[[0,0,.9,.85,.5,c.w,0],[0,0,.4,.04,.3,0xeeeeee,.85],[0,-.23,.7,.6,.04,0xc8e4f0,1.05]]}},
 washer:function(){return{w:1.45,d:.7,p:[[-.37,0,.7,.9,.7,0xf4f4f4,0],[.37,0,.7,.9,.7,0xeeeeee,0],[-.37,.36,.4,.4,.02,0x445566,.3],[.37,.36,.4,.4,.02,0x556677,.3]]}},
 crib:function(){return{w:1.2,d:.7,p:[[0,0,1.2,.9,.7,0xf0f0f0,0],[0,0,1.05,.1,.55,0xb8d8f0,.35]]}},
 toys:function(){return{w:.8,d:.45,p:[[0,0,.8,.45,.45,0xe0b030,0],[.25,0,.25,.25,.25,0xd04040,.45],[-.2,0,.2,.2,.2,0x4070d0,.45]]}},
 piano:function(){return{w:1.5,d:.6,p:[[0,0,1.5,1.1,.6,0x1a1a1a,0],[0,.32,1.3,.05,.12,0xf4f4f4,.72]]}},
 pool:function(){return{w:2.2,d:1.2,p:[[0,0,2.2,.7,1.2,0x5a3a2a,0],[0,0,2,.06,1,0x2a7a3a,.7]]}},
 tread:function(){return{w:1.8,d:.8,p:[[0,0,1.8,.25,.8,0x2a2a2a,0],[0.8,0,.1,1.1,.7,0x3a3a3a,.25]]}},
 bench:function(){return{w:1.4,d:.5,p:[[0,0,1.4,.45,.35,0x2a2a2a,0],[0,0,1.6,.04,.04,0xbfc4c8,1.1],[-.7,0,.06,1.1,.06,0x444444,0],[.7,0,.06,1.1,.06,0x444444,0]]}},
 wine:function(){return{w:1,d:.4,p:[[0,0,1,1.8,.4,0x4a2a1a,0],[0,.15,.9,.9,.12,0x6a1a2a,.4]]}},
 plant:function(){return{w:.45,d:.45,p:[[0,0,.4,.4,.4,0xb06a3a,0],[0,0,.55,.6,.55,0x3a8a3a,.4]]}},
 boxes:function(){return{w:1.2,d:.7,p:[[-.3,0,.6,.5,.6,0xc8a870,0],[.32,.05,.55,.45,.55,0xb89860,0],[0,0,.55,.4,.55,0xd0b080,.5]]}},
 heater:function(){return{w:.6,d:.6,p:[[0,0,.55,1.5,.55,0xdddddd,0],[0,0,.15,.3,.15,0x888888,1.5]]}},
 pantry:function(c){return{w:1.2,d:.45,p:[[0,0,1.2,1.9,.45,c.w,0],[0,.15,1.1,.18,.14,0xe0c070,.6],[0,.15,1.1,.18,.14,0xd06040,1.2]]}},
 coat:function(c){return{w:1.2,d:.45,p:[[0,0,1.2,.45,.4,c.w,0],[0,-.18,1.2,1.4,.06,c.w,.45],[-.3,-.1,.3,.6,.12,0x4a5a7a,1]]}},
 arcade:function(){return{w:.7,d:.7,p:[[0,0,.7,1.7,.7,0x2a2a6a,0],[0,.3,.55,.4,.05,0x40e0d0,1.15]]}},
 lounge:function(c){return{w:.7,d:1.6,p:[[0,0,.7,.3,1.6,c.f,0],[0,-.6,.7,.5,.3,c.f,.3]]}},
 file:function(){return{w:.5,d:.6,p:[[0,0,.5,1.3,.6,0x8a8f99,0]]}},
 rug:function(c){return{w:0,d:0,flat:1,p:[[0,0,1.8,.02,1.2,c.r,0]]}}};
var ROOMF={Kitchen:[["fridge","stove","counter"],["counter","table"],["pantry","plant"]],"Living room":[["sofa","tv"],["armchair","shelf"],["plant"]],Dining:[["table"],["shelf","plant"]],
 Bedroom:[["bed"],["dresser","night"],["night","plant"]],"Kids' room":[["bed1"],["toys","desk"],["shelf"]],Nursery:[["crib"],["dresser","toys"],["armchair"]],
 Bathroom:[["toilet","vanity"],["tub"]],Laundry:[["washer"],["shelf","heater"]],Office:[["desk"],["shelf","file"],["armchair","plant"]],Pantry:[["pantry"],["pantry","boxes"]],
 Mudroom:[["coat"],["bench","plant"]],"Game room":[["pool"],["arcade","sofa"],["tv"]],"Home gym":[["tread"],["bench"]],Sunroom:[["lounge","plant"],["lounge","plant"]],
 Library:[["shelf","shelf"],["armchair","shelf"],["desk"]],"Wine cellar":[["wine","wine"],["table"]],Basement:[["boxes","heater"],["shelf","washer"]],Attic:[["boxes","boxes"],["boxes","dresser"]]};
/* put a room's pieces against the walls in its corners, away from the doorways in the middle of each wall and the middle of the room */
var FUID=0;
function furnishRoom(out,cx,cz,cw,cd,gap,name,upst){var sets=ROOMF[name]||ROOMF.Bedroom,c={w:WOOD[Math.floor(RN()*4)],f:FAB[Math.floor(RN()*FAB.length)],m:METAL[Math.floor(RN()*3)],r:[0x8a3a3a,0x3a5a8a,0x7a6a4a,0x5a7a5a][Math.floor(RN()*4)]};
 var corners=[[-1,-1],[1,-1],[-1,1],[1,1]];for(var i=3;i>0;i--){var j=Math.floor(RN()*(i+1)),t=corners[i];corners[i]=corners[j];corners[j]=t}
 var ci=0,maxW=cw/2-gap/2-.35,maxD=cd/2-gap/2-.35;
 function put(n){var P=FURN[n]&&FURN[n](c);if(!P)return;if(P.flat){P.p.forEach(function(q){out.push([cx,cz,Math.min(q[2],cw-1.6),q[3],Math.min(q[4],cd-1.6),q[5],q[6],1])});return}
  while(ci<4){var cn=corners[ci++],rot=false,w=P.w,d=P.d;if(w>maxW||d>Math.min(maxD,1.25)){if(d<=maxW&&w<=Math.min(maxD,1.25)){rot=true;w=P.d;d=P.w}else continue}
   /* against the wall on the z side (or the x side when turned) */
   var ox=cx+cn[0]*(cw/2-.3-w/2),oz=cz+cn[1]*(cd/2-.3-d/2),fz=cn[1],fx=cn[0];
   /* fu: which piece a row belongs to, so worldlooks.js can swap in the detailed one when you're near */var fu={id:++FUID,k:n,c:c,p:P.p,n:P.p.length,at:function(q){var dx=q[0],dz=q[1]*-fz,pw=q[2],pd=q[4];if(rot){var t=dx;dx=q[1]*-fx;dz=t;pw=q[4];pd=q[2]}return[ox+dx,oz+dz,pw,q[3],pd,q[5],q[6],1]}};P.p.forEach(function(q){var r=fu.at(q);r.fu=fu;out.push(r)});
   /* one collider per piece, a little smaller than it */
   if(!upst)out.push([ox,oz,Math.max(.2,w-.15),.01,Math.max(.2,d-.15),c.w,-.19,0]);return}}
 sets.forEach(function(s){if(RN()<.85)s.forEach(put)});if(/Living|Bedroom|Office|Library|Kids/.test(name)&&RN()<.7)put("rug")}
var HV10=houseVar;houseVar=function(k){var key=HV10(k);if(!G10ON)return key;var Q=PROP[key];if(!Q||!Q.rc10)return key;
 var bx=[],cw=Q.cw,cd=Q.cd,gap=Q.gap||2.2;Q.rc10.forEach(function(r){if(Q.stc&&Math.abs(r[0]-Q.stc[0])<.01&&Math.abs(r[1]-Q.stc[1])<.01)return;furnishRoom(bx,r[0],r[1],cw,cd,gap,r[2],false)});
 var b2=[];(Q.up10||[]).forEach(function(r){if(Q.stc&&Math.abs(r[0]-Q.stc[0])<.01&&Math.abs(r[1]-Q.stc[1])<.01)return;furnishRoom(b2,r[0],r[1],cw,cd,gap,r[2],true)});
 Q.bx=bx;Q.bx2=b2;return key};

/* lake camps: the campground sits on the pond shore facing the water, with a boat ramp on another side */
function campSpots(R){if(R.spots)return R.spots;var out=[],a0=Math.atan2(R.rz-R.Z,R.rx-R.X);
 [["campground",R.pr+22,0,[-12,-14,12,14]],["boatramp",R.pr+12,Math.PI*.75,[-9,-9,9,9]],["baitshop",R.pr+16,-Math.PI*.75,[-8,-9,8,9]]].forEach(function(q,i){
  for(var t=0;t<5;t++){var a=a0+q[2]+(t%2?1:-1)*Math.ceil(t/2)*.45,x=R.X+Math.cos(a)*q[1],z=R.Z+Math.sin(a)*q[1],r=[x+q[3][0],z+q[3][1],x+q[3][2],z+q[3][3]];
   if(![[r[0],r[1]],[r[2],r[1]],[r[0],r[3]],[r[2],r[3]],[x,z]].every(function(p){return flatAt(p[0],p[1])&&bio(p[0],p[1]).l<.5&&roadDist(p[0],p[1])>7}))continue;
   if(out.some(function(o){return r[0]<o.r[2]+4&&r[2]>o.r[0]-4&&r[1]<o.r[3]+4&&r[3]>o.r[1]-4}))continue;out.push({k:q[0],x:x,z:z,f:z<R.Z?1:-1,r:r});break}
  if(i===0&&!out.length)return});
 R.spots=out;return out}
var PC10=planChunk;planChunk=function(cx,cz,C,place){var Rr=PC10(cx,cz,C,place);if(!G10ON)return Rr;var x0=cx*CS,z0=cz*CS,gx=Math.floor((x0+CS/2)/RCS),gz=Math.floor((z0+CS/2)/RCS);
 for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var R=recCell(gx+i,gz+j);if(!R||!R.pond)continue;campSpots(R).forEach(function(S){if(S.x<x0||S.x>=x0+CS||S.z<z0||S.z>=z0+CS)return;
   if(Rr.some(function(q){return S.r[0]<q[2]&&S.r[2]>q[0]&&S.r[1]<q[3]&&S.r[3]>q[1]}))return;Rr.push(S.r);place(S.k,S.x,S.z,S.f,null,{name:regionName(cx,cz),t:"rural"})})}
 return Rr};
