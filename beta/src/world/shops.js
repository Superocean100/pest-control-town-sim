/* Shopping district: Workwear, Equipment, Truck dealer and Real Estate along the front street,
   and the three company properties (bases) with garages and storage shelves along the back street.
   Uses no random numbers so it never changes the rest of the town. */
var SHOPB=null,SHOPBS=[],STORES=[],BASEL=[],BASESIGN=[];
PROP.apparel={n:"Workwear",e:"👕",fl:[11,8],gap:2.6,fc:0xc8c0b0,wc:0xf0d8c8,rc:0xc0506a,sign:0xc0506a,iw:[],yd:5,pave:1,sites:[],
 bx:[[-3.2,-2.6,3,1.8,.8,0x8a6a4a],[2.6,-2.6,3.4,1.8,.8,0x8a6a4a],[-4.2,1.2,.6,1.6,2.4,0x6a6e74]]};
PROP.equip={n:"Equipment",e:"🔧",fl:[11,8],gap:2.6,fc:0xb8b8b0,wc:0xd0d8c8,rc:0x5a7a3a,sign:0x5a7a3a,iw:[],yd:5,pave:1,sites:[],
 bx:[[-3,-2.8,4,2,.7,0x6a6e74],[3,-2.8,4,2,.7,0x6a6e74],[3.2,1.4,2.6,1,1,0x8a5a3a]]};
PROP.dealer={n:"Truck dealer",e:"🚚",fl:[11,8],gap:3.4,fc:0xd8d8d8,wc:0xc8d8e8,rc:0x2a5a9a,sign:0x2a5a9a,iw:[],yd:5,pave:1,sites:[],
 bx:[[3,-2.5,3,1,1,0x8a5a3a]]};
PROP.dealer2={n:"Chevrel dealer",e:"🏁",fl:[11,8],gap:3.4,fc:0xd8d4c8,wc:0xe8e0c0,rc:0xc8a020,sign:0xc8a020,iw:[],yd:5,pave:1,sites:[],bx:[[3,-2.5,3,1,1,0x8a5a3a]]};
PROP.dealer3={n:"Ramsey dealer",e:"🐏",fl:[11,8],gap:3.4,fc:0xd0c8c8,wc:0xe0c8c0,rc:0x8a2a2a,sign:0x8a2a2a,iw:[],yd:5,pave:1,sites:[],bx:[[3,-2.5,3,1,1,0x8a5a3a]]};
/* the 4th dealer (world version 8+) */
PROP.dealer4={n:"Tokara dealer",e:"⛩️",fl:[11,8],gap:3.4,fc:0xe0dcd4,wc:0xf0ece4,rc:0xb02a2a,sign:0xb02a2a,iw:[],yd:5,pave:1,sites:[],bx:[[3,-2.5,3,1,1,0x8a5a3a]]};
PROP.realty={n:"Real estate",e:"🏡",fl:[11,8],gap:2.6,fc:0xc8b8a0,wc:0xe8e0c8,rc:0x8a6a2a,sign:0xd0a030,iw:[],yd:5,pave:1,sites:[],
 bx:[[-2.5,-2,2.6,.9,1.2,0x6b4f3a],[2.5,-2,2.6,.9,1.2,0x6b4f3a]]};
BASES.forEach(function(B,i){var W=B.fl[0],D=B.fl[1],sh=[],rows=i+1;
 for(var r=0;r<rows;r++)sh.push([-W/2+1.4,-D/2+2+r*3.2,1,2.4,2.2,0x6a6e74],[W/2-1.4,-D/2+2+r*3.2,1,2.4,2.2,0x6a6e74]);
 sh.push([0,-D/2+.9,W-4,2.4,.9,0x6a6e74]);
 PROP["base"+i]={n:B.n,e:B.e,fl:B.fl,gap:Math.min(W-4,4+i*2),fc:0x9a9a94,wc:[0xd8c8a8,0xb8bcc0,0xa8b0b8][i],rc:[0x7a4a3a,0x55585c,0x3a4a5a][i],sign:0x888888,iw:[],yd:7,pave:1,sites:[],bx:sh}});

function buildShops(b){var W=b.x1-b.x0,x0=b.x0;b.t="shops";b.name=b.name.split(" ")[0]+" Shopping District";
 WB.add(W+3,.05,b.z1-b.z0+3,0xa8a49a,(b.x0+b.x1)/2,.03,(b.z0+b.z1)/2);
 /* four stores facing the front street */
 ["apparel","equip","dealer","realty"].forEach(function(k,i){var P=PROP[k],x=x0+W/4*(i+.5),z=b.z1-P.yd-P.fl[1]/2,L={x:x,z:z,f:1,prop:k};
  BL.push(buildProp(k,x,z,1));STORES.push({k:k,n:P.n,e:P.e,L:L,m:lw(L,0,1)});
  WB.add(P.fl[0]+2,.1,P.yd,0x8f8f8a,x,.07,z+P.fl[1]/2+P.yd/2)});
 /* dealer display lot in the middle of the block */
 var cz=(b.z0+b.z1)/2+2,z4b=0;
 /* world version 15+: the Tokara dealer stands clear of the company building behind it, and the lot moves forward if the block is short */
 if(GEN>=15){var tw0=0,cu0;BASES.forEach(function(B){tw0+=B.fl[0]});cu0=x0+(W-tw0)/4;BASES.forEach(function(B,i){var bx=cu0+B.fl[0]/2;cu0+=B.fl[0]+(W-tw0)/4;if(Math.abs(bx-x0-W/2)<(B.fl[0]+PROP.dealer4.fl[0])/2+1)z4b=Math.max(z4b||-1e9,b.z0+PROP["base"+i].yd+B.fl[1])});
  z4b+=.9+PROP.dealer4.fl[1]/2;cz=Math.max(cz,z4b+PROP.dealer4.fl[1]/2+2.4+4.5)}
 WB.add(Math.min(30,W-6),.08,9,0x77777a,x0+W/2,.06,cz);
 /* the two rival dealers sit either side of the display lot, facing the front street */
 var lw2=Math.min(30,W-6);["dealer2","dealer3"].forEach(function(k,i){if(!townDealer16(k))return;var P=PROP[k],x=i?Math.min(b.x1-P.fl[0]/2-1.5,x0+W/2+lw2/2+P.fl[0]/2+1.5):Math.max(b.x0+P.fl[0]/2+1.5,x0+W/2-lw2/2-P.fl[0]/2-1.5),z=cz-1,L={x:x,z:z,f:1,prop:k};
  BL.push(buildProp(k,x,z,1));STORES.push({k:k,n:P.n,e:P.e,L:L,m:lw(L,0,1)});WB.add(P.fl[0]+2,.1,P.yd,0x8f8f8a,x,.07,z+P.fl[1]/2+P.yd/2);
  var sm=i?["r3500",0x8a2a2a]:["c1500",0xc8a020],g2=truckModel(sm[0],sm[1]);ROOT.add(g2);g2.position.set(x+3,0,z+P.fl[1]/2+P.yd/2);g2.rotation.y=Math.PI/2;col(x+3,z+P.fl[1]/2+P.yd/2,TRUCKS[sm[0]].m.L,TRUCKS[sm[0]].m.W)});
 /* world version 8+: the Tokara dealer sits behind the display lot, facing it */
 if(GEN>=8&&townDealer16("dealer4")){var P4=PROP.dealer4,x4=x0+W/2,z4=GEN>=15?Math.max(z4b,cz-15):Math.max(b.z0+P4.fl[1]/2+1.5,cz-15),L4={x:x4,z:z4,f:1,prop:"dealer4"};
  BL.push(buildProp("dealer4",x4,z4,1));STORES.push({k:"dealer4",n:P4.n,e:P4.e,L:L4,m:lw(L4,0,1)});WB.add(P4.fl[0]+2,.1,P4.yd,0x8f8f8a,x4,.07,z4+P4.fl[1]/2+P4.yd/2);
  if(GEN<15){var g4=truckModel("t_t100",0xb02a2a);ROOT.add(g4);g4.position.set(x4+3.4,0,z4+P4.fl[1]/2+P4.yd/2);g4.rotation.y=Math.PI/2;col(x4+3.4,z4+P4.fl[1]/2+P4.yd/2,TRUCKS.t_t100.m.L,TRUCKS.t_t100.m.W)}}
 var lot=[["rancher",0xd9534f],["h150",0x3b6ea5],["h250",0xffffff],["h350",0x2f7d32],["h450",0xffffff],["h650",0xf2a900]],sp=Math.min(3.6,(Math.min(30,W-6)-2)/lot.length);STORES.forEach(function(s){if(s.k==="dealer"&&!s.found&&!s.L.lot&&s.L.x>b.x0&&s.L.x<b.x1&&s.L.z>b.z0&&s.L.z<b.z1)s.L.lot=[x0+W/2,cz,sp*3.5]});
 lot.forEach(function(q,i){var g=truckModel(q[0],q[1]);ROOT.add(g);g.position.set(x0+W/2+(i-(lot.length-1)/2)*sp,0,cz);col(g.position.x,cz,TRUCKS[q[0]].m.W,TRUCKS[q[0]].m.L)});
 /* company properties facing the back street, with a garage apron */
 var tw=0;BASES.forEach(function(B){tw+=B.fl[0]});var gap=(W-tw)/4,cur=x0+gap;
 BASES.forEach(function(B,i){var k="base"+i,P=PROP[k],x=cur+B.fl[0]/2,z=b.z0+P.yd+B.fl[1]/2,L={x:x,z:z,f:-1,prop:k,i:i};cur+=B.fl[0]+gap;
  BL.push(buildProp(k,x,z,-1));WB.add(B.fl[0]+1,.1,P.yd,0x6f6f6a,x,.075,z-B.fl[1]/2-P.yd/2);
  for(var j=0;j<B.gar;j++){var gx=x+(j-(B.gar-1)/2)*(B.fl[0]/B.gar);WB.add(.15,.02,4.6,0xf4f4f4,gx+B.fl[0]/B.gar/2-.1,.09,z-B.fl[1]/2-P.yd/2)}
  var S=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x888888}));S.material.own=1;S.scale.set(B.fl[0]*.6,1.4,.3);S.position.set(x,4.3,z-B.fl[1]/2-.25);ROOT.add(S);BASESIGN.push(S);
  L.m=lw(L,0,B.fl[1]/2+1.5);BASEL.push(L)})}
/* where truck number i parks: 3 spots at HQ, then the garages of the bases you own */
function parkSpot(i){if(i<HQ_PARK)return{p:slot(i),h:slotH()};var n=HQ_PARK;
 for(var b=0;b<CO.bases.length;b++){if(!CO.bases[b]||!BASEL[b])continue;var B=BASES[b%3],L=BASEL[b];for(var j=0;j<B.gar;j++){if(n===i)return{p:[L.x+(j-(B.gar-1)/2)*(B.fl[0]/B.gar),L.z-B.fl[1]/2-PROP["base"+(b%3)].yd/2+.4],h:0};n++}}
 return{p:slot(i),h:slotH()}}
function updateBaseSigns(){BASESIGN.forEach(function(S,i){S.material.color.setHex(CO.bases[i]?0x2f9d4a:0x888888)})}
/* the storage room you're standing at (HQ closet or an owned base), or null */
function atStorage(){if(drv>=0)return false;if(nearM(HQM,7))return true;return BASEL.some(function(L,i){return CO.bases[i]&&nearM(L.m,7)})}
function storeAt(){if(drv>=0)return null;for(var i=0;i<STORES.length;i++)if(nearM(STORES[i].m,6))return STORES[i];return null}
