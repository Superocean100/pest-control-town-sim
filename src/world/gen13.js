/* World version 13: roads that connect.
   - Town side streets run on to the next cross street instead of stopping in a field at the town's edge.
   - Highways stop where they first meet a town street (a T-junction), never in the middle of a block.
   - Country roads curve smoothly: how winding a road is changes gradually, so roads no longer jump sideways where
     one town's area meets the next.
   Everything here is worked out from the seed alone, so chunks still rebuild the same in any order.
   Versions 1-12 are untouched. */
var G13ON=false;
var GA13=g9Apply;g9Apply=function(g){GA13(g);G13ON=g>=13};
/* smooth "how far from any town" value: the smallest of every nearby town's own distance (each smooth, so the minimum is too) */
function townE(x,z){var S=twS(),gx=Math.floor(x/S),gz=Math.floor(z/S),e=9;
 for(var i=-2;i<=2;i++)for(var j=-2;j<=2;j++){var c=twCell(gx+i,gz+j);if(!c)continue;var v=(Math.hypot(x-c.X,z-c.Z)-c.R)/Math.max(60,c.R);if(v<e)e=v}return e}
var WF13=windF;windF=function(x,z){if(!G13ON)return WF13(x,z);if(!G11ON)return 0;return sstep(.15,1,townE(x,z))*sstep(TH+250,TH+600,Math.max(Math.abs(x),Math.abs(z)))};
/* the full north-south streets (whole and half lines) on either side of x, at height z */
function fullX(x,z){var L=-1e9,R=1e9,seen={};[-480,-240,0,240,480].forEach(function(d){kNear(x+d).forEach(function(k){if(qk(k)||seen[k])return;seen[k]=1;var p=roadXk(k,z);if(p<=x&&p>L)L=p;if(p>=x&&p<R)R=p})});return [L,R]}
function inTownSt(x,z){return !!townAt(x,z)&&TWd<=.92}
/* a side street is on for a whole block (cross street to cross street) when any part of that block is in town
   (zqOn uses the seed only: no racetrack or airport checks, so highways can use it without going round in circles) */
function zqOn(k,x){var z=roadZk(k,x);if(inTownSt(x,z))return true;var b=fullX(x,z);if(b[0]<-1e8||b[1]>1e8)return false;
 return inTownSt(b[0]+1,roadZk(k,b[0]+1))||inTownSt(b[1]-1,roadZk(k,b[1]-1))||inTownSt((b[0]+b[1])/2,roadZk(k,(b[0]+b[1])/2))}
var ZL13=zLineOn;zLineOn=function(k,x){if(!G13ON||!qk(k))return ZL13(k,x);return zqOn(k,x)&&ZL8(k,x)};
/* is there a town street (not a highway) right here? seed-only checks, no lot or chunk state */
function streetNear(x,z,r){if(!inTownSt(x,z))return false;
 if(kNear(x).some(function(k){return Math.abs(roadXk(k,z)-x)<r&&(qk(k)?false:true)}))return true;
 return kNear(z).some(function(k){return Math.abs(roadZk(k,x)-z)<r&&(qk(k)?zqOn(k,x):true)})}
var HE13=hwEdge;hwEdge=function(gx,gz,dir){var H=HE13(gx,gz,dir);if(!G13ON||!H||H.c13)return H;H.c13=1;
 /* walk out from the middle toward each town; the highway ends at the first town street it meets */
 var P=H.P,n=P.length,m=n>>1,i0=0,i1=n-1;
 for(var i=m;i>=0;i--)if(streetNear(P[i][0],P[i][1],4)){i0=i;break}
 for(var j=m;j<n;j++)if(streetNear(P[j][0],P[j][1],4)){i1=j;break}
 if(i1-i0<4)return H;var P2=P.slice(i0,i1+1),cum=[0];for(var q=1;q<P2.length;q++)cum.push(cum[q-1]+Math.hypot(P2[q][0]-P2[q-1][0],P2[q][1]-P2[q-1][1]));
 var x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;P2.forEach(function(p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])});
 H.P=P2;H.cum=cum;H.L=cum[cum.length-1];H.x0=x0;H.x1=x1;H.z0=z0;H.z1=z1;return H};
/* bigger town-name generator (version 13): many first parts, type-based endings, and patterns like "New X", "Fort X", "X City".
   Picked from the seed and the town's cell, so a town always keeps its name. */
var TN13A=["Maple","Oak","Cedar","Willow","Birch","Pine","Elm","Aspen","Juniper","Magnolia","Hickory","Sycamore","Cypress","Laurel","Chestnut","Spruce","Poplar","Alder","Hazel","Linden",
 "Ash","Holly","Briar","Clover","Fern","Heather","Thistle","Sage","Walnut","Pecan","Hawthorn","Bramble","Rowan","Mulberry",
 "Fox","Elk","Deer","Hawk","Raven","Bear","Wolf","Beaver","Otter","Quail","Heron","Eagle","Badger","Turkey","Bison","Crane",
 "Stone","Rock","Iron","Copper","Silver","Granite","Flint","Clay","Sand","Salt","Coal","Marble","Slate",
 "Red","Black","White","Green","Blue","Gray","Golden","Amber","Rusty","Sunny","Misty","Shady","Windy","Still","Clear","Cold","Dry",
 "Bell","Carter","Harlan","Mason","Porter","Walker","Fisher","Sawyer","Garrett","Holt","Reed","Barlow","Whitman","Lowell","Dalton","Prescott","Ashby","Kendall","Morrow","Tucker",
 "Brook","Meadow","Prairie","Valley","Canyon","Mesa","Bluff","River","Lake","Hill","Cliff","Pond","Creek","Marsh","Rapids","Forge","Mill","Bridge","Spring","Echo"];
/* joined endings: Oak+haven = Oakhaven */
var TN13J=["ville","ton","field","ford","burg","dale","wood","port","haven","wick","stead","worth","bury","mont","land","more","shire","by","ham","ridge","brook","view","crest","gate","side","well","water","hurst","ley","combe","mere","stone","berg","fall","hollow","glen","moor","holm","thorpe","wyn"];
/* second words, chosen to suit the land around the town */
var TN13W={farm:["Junction","Corners","Crossing","Plains","Prairie","Center","Flats","Fields","Acres","Meadows","Mills","Station"],lake:["Harbor","Bay","Landing","Shores","Point","Cove","Beach","Narrows","Inlet","Lakeside"],
 mountain:["Ridge","Gap","Summit","Springs","Peak","Pass","Heights","Bluffs","Canyon","Overlook"],forest:["Hollow","Glen","Grove","Falls","Woods","Thicket","Pines","Timbers","Creek","Clearing"],
 suburb:["Park","Heights","Hills","Estates","Commons","Village","Gardens","Terrace","Green","Square"],city:["City","Heights","Center","Metro","Harbor","Point"],stop:["Junction","Corners","Crossing","Stop","Station","Crossroads"]};
var TN13P=["New","Fort","Port","East","West","North","South","Old","Mount","Lake","Upper","Lower","Little","Great","Saint","Glen","Cape","Twin","Grand","Royal"];
var TN13ADJ={Red:1,Black:1,White:1,Green:1,Blue:1,Gray:1,Golden:1,Amber:1,Rusty:1,Sunny:1,Misty:1,Shady:1,Windy:1,Still:1,Clear:1,Cold:1,Dry:1};
var TN13MAN={Bell:1,Carter:1,Harlan:1,Mason:1,Porter:1,Walker:1,Fisher:1,Sawyer:1,Garrett:1,Holt:1,Reed:1,Barlow:1,Whitman:1,Lowell:1,Dalton:1,Prescott:1,Ashby:1,Kendall:1,Morrow:1,Tucker:1};
function tn13(gx,gz,ty){var s=wsd()+900,R=function(n,L){return L[Math.floor(h2(gx,gz,s+n)*L.length)]},W=TN13W[ty]||TN13W.suburb,r=h2(gx,gz,s+3);
 var a=R(1,TN13A),adj=!!TN13ADJ[a],man=!!TN13MAN[a];
 /* joined names use short roots only: Oakhaven yes, Rapidsholm no */
 var jr=a.length<=6&&!/s$/.test(a)?a:R(8,["Oak","Elm","Ash","Fox","Elk","Hawk","Stone","Iron","Red","Black","Green","Clay","Holt","Bell","Reed","Briar","Fern","Pine","Mill","Brook"]);
 var j=R(2,TN13J);if(jr.toLowerCase().slice(-j.length)===j||jr.toLowerCase().indexOf(j)>=0||(/[aeiouy]$/.test(jr)&&/^[aeiouy]/.test(j)))j=R(7,["ton","field","wood","ville","dale"]);
 var root=jr+j,pre=R(4,TN13P);if(pre==="Mount"&&ty!=="mountain")pre="New";if((pre==="Lake"||pre==="Cape"||pre==="Port")&&ty!=="lake"&&ty!=="city")pre="Fort";
 if(pre==="Saint"&&!man)pre="New";if(pre==="Glen"&&ty!=="forest"&&ty!=="mountain")pre="Old";
 if(r<.30)return root;                                    /* Oakhaven */
 if(r<.50)return a+" "+R(5,W);                            /* Cedar Ridge, Cold Corners */
 if(r<.65)return root+" "+R(6,W);                         /* Ashford Springs */
 if(r<.80)return pre+" "+root;                            /* New Elmwick */
 if(r<.90&&!adj)return pre+" "+a+" "+R(5,W);              /* North Fox Crossing */
 return adj?a+" "+R(6,W):pre+" "+a}                       /* Fort Mason */
var TWC13=twCell;twCell=function(gx,gz){var c=TWC13(gx,gz);if(c&&G13ON&&!c.n13){c.n13=1;c.name=tn13(gx,gz,c.ty)}return c};
/* version 13: a company property for sale in every settlement, small ones included, so you and your techs
   always have a base close to the work. Villages, hamlets and roadside stops get a small branch (a Small shop);
   towns and cities keep their bigger branch offices. The spot is worked out once per town from the seed. */
/* The branch takes over the first lot built in the town's middle chunk (any lot big enough), drawn as a compact office,
   so it always appears. It's worked out from the seed and the chunk's own build order, so it's the same every visit. */
var BR13={},CB13=null;
function br13Key(t){var k="br13_"+t;if(!PROP[k]&&PROP["base"+t]){var Q={};for(var q in PROP["base"+t])Q[q]=PROP["base"+t][q];Q.n=t===0?"Small branch":t===1?"Branch office":"Regional office";Q.e="🏢";
  Q.fl=[10,9];Q.yd=6;Q.drive=0;Q.svc=[];Q.sites=[];Q.buy=0;PROP[k]=Q;WALLC[k]=[Q.wc||0xd8d0c0];ROOFC[k]=[Q.rc||0x4a4a52];NAMES[k]=[Q.n]}return k}
/* the town's chunks in a fixed order (middle first); the branch goes in the first one that builds a lot */
function br13List(tw){if(tw.id in BR13)return BR13[tw.id];var ccx=Math.floor(tw.X/CS),ccz=Math.floor(tw.Z/CS),L=[];
 for(var i=-2;i<=2;i++)for(var j=-2;j<=2;j++){var cx=ccx+i,cz=ccz+j,t=townAt(cx*CS+CS/2,cz*CS+CS/2);if(t!==tw||TWd>1)continue;L.push([cx,cz,Math.abs(i)+Math.abs(j)+h2(cx,cz,wsd()+913)*.5])}
 L.sort(function(a,b){return a[2]-b[2]});BR13[tw.id]=L;return L}
function br13Spot(tw){var L=br13List(tw);return L.length?[L[0][0],L[0][1]]:null}
var CSH13=chunkShop;chunkShop=function(cx,cz){var r=CSH13(cx,cz);if(G13ON&&(r==="branch1"||r==="branch2"))return null;return r};
var CBD13=chunkBuild;chunkBuild=function(cx,cz,mesh){var prev=CB13,me=null;CB13=null;
 if(G13ON){var tw=townAt(cx*CS+CS/2,cz*CS+CS/2);if(tw&&TWd<=1){var L=br13List(tw),taken=false;
   for(var q=0;q<L.length;q++){if(L[q][0]===cx&&L[q][1]===cz){me={tw:tw,done:false};break}var E=chunkBuild(L[q][0],L[q][1],false);if(E&&E.br13){taken=true;break}}
   if(taken)me=null}}
 CB13=me;try{var C=CBD13.apply(this,arguments);if(me&&me.done&&C)C.br13=1;return C}finally{CB13=prev}};
var BIG13={supply:1,golfclub:1,citypark:1,gasstation:1,grandstand:1};
var PL13=placeLot;placeLot=function(k,x,z,f,blk){
 if(G13ON&&CB13&&!CB13.done&&PROP[k]&&!BIG13[k]&&!/^br|^branch|^base|^hq$/.test(k)){var tw=CB13.tw,t=tw.kind==="city"?2:tw.kind==="town"?1:0,bk=br13Key(t),P=PROP[k],B=PROP[bk];
  if(B&&lotW(bk,f)<=lotW(k,f)&&B.fl[1]+B.yd<=P.fl[1]+P.yd){CB13.done=true;var a=x-lotLeft(k,f),edge=z+f*(P.yd+P.fl[1]/2),bx=a+lotLeft(bk,f),bz=edge-f*(B.yd+B.fl[1]/2);
   var r=PL13.call(this,bk,bx,bz,f,blk);BRS[tw.id]={x:bx,z:bz,f:f,t:t,town:tw.name};
   if(typeof CO!=="undefined"&&CO&&mode!=="title"){CO.brs=CO.brs||{};if(!CO.brs[tw.id]){CO.brs[tw.id]={x:bx,z:bz,f:f,t:t,town:tw.name};toast("🏢 "+B.n+" for sale in "+tw.name+" (Real estate)")}}return r}}
 return PL13.apply(this,arguments)};
var BT13=buildTown;buildTown=function(){BR13={};return BT13.apply(this,arguments)};
