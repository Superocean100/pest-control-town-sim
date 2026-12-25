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

