/* Procedural town. Every company gets its own seed, so its town is random but always the same when you come back.
   Roads form an uneven grid; each block becomes a neighborhood type (suburb, poor, rich, downtown, industrial,
   park, mall, HQ, supply) and is filled with lots that have yards, lawns, rock beds, driveways and fences. */
var SUPS=[],SUPLS=[],BL=[],LOTS=[],SIGNS=[],LAWNS={},BLOCKS=[],ROADX=[],ROADZ=[],LAMPS=[],HQ=null,SUP=null,HQM=[0,0],SUPM=[0,0],TOWN_SEED=0,TOWN_NAME="",WB,GB,POOLM=null,RN=Math.random;
function rr(a,b){return a+RN()*(b-a)}
function rpick(a){return a[Math.floor(RN()*a.length)]}
function wpick(o){var t=0,k;for(k in o)t+=o[k];var r=RN()*t;for(k in o){r-=o[k];if(r<=0)return k}return k}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(RN()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* local (building) coordinates -> world */
function lw(L,dx,dz){return[L.x+dx*L.f,L.z+dz*L.f]}
function lotDoor(L){return lw(L,0,PROP[L.prop].fl[1]/2+3)}
function lotSites(L){return (L.u?L.u.sites:PROP[L.prop].sites).map(function(s){var p=lw(L,s[1],s[2]);return[s[0],p[0],p[1],s[3],s[4]||0]})}
function rectPt(r,m){m=m||.8;return[r.x+(Math.random()-.5)*r.w*m,r.z+(Math.random()-.5)*r.d*m]}
function zonePos(L,k){var P=PROP[L.prop],hw=P.fl[0]/2,hd=P.fl[1]/2;
 if(k==="lawnpre"&&L.lawn)return[L.lawn.x-L.lawn.w/4,L.lawn.z];
 if(k==="feed"&&L.lawn)return[L.lawn.x+L.lawn.w/4,L.lawn.z];
 if(k==="rockpre"&&L.rocks&&L.rocks.length)return[L.rocks[0].x,L.rocks[0].z+1.2*L.f];
 if(k==="trench")return lw(L,hw+1.8,-hd+2.5);
 return lw(L,-hw-1.8,hd-1.5)}
function yardPt(L){if(L.lawn&&Math.random()<.7)return rectPt(L.lawn);var P=PROP[L.prop];return lw(L,(Math.random()-.5)*P.fl[0],-P.fl[1]/2-1.6)}
function lotW(k,f){var P=PROP[k];if(k==="hq")return 34;return P.fl[0]+8+(P.drive?5:0)}
function lotLeft(k,f){var P=PROP[k];if(k==="hq")return 17;return P.fl[0]/2+4+(f<0&&P.drive?5:0)}
function lotD(k){var P=PROP[k];return P.fl[1]+P.yd+3}
var BCOL={suburb:0x86b86a,poor:0x8f9a6a,rich:0x7fc46a,downtown:0x9d9d98,industrial:0x8d8d86,park:0x5fa04a,shops:0xa8a49a,mall:0xa8a49a,hq:0x9aa6b0,supply:0x9aa6b0};
var BTYPES={poor:{shack:3,house:1},suburb:{house:4,shack:1},rich:{mansion:3,house:1},downtown:{restaurant:3,tower:2},industrial:{warehouse:3,depot:1},
 hq:{house:3,shack:1},supply:{restaurant:2,house:1,tower:1},mall:{restaurant:2,tower:2}};

function clearTown(){sc.remove(ROOT);for(var pk in PROP)if(pk.indexOf("~")>0)delete PROP[pk];VARN=0;if(typeof PFL!=="undefined"){PFL=0;if(pl)pl.position.y=0}
 ROOT.traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose();if(o.material&&o.material.own)o.material.dispose()});
 ROOT=new T.Group();sc.add(ROOT);BL=[];LOTS=[];SIGNS=[];LAWNS={};BLOCKS=[];ROADX=[];ROADZ=[];LAMPS=[];CL=[];DOORS=[];CHK={};LOTI=[];peds=[];cars=[];SUPS=[];SUPLS=[];STORES=[];BASEL=[];BASESIGN=[];SHOPBS=[];if(typeof TW!=="undefined"){TW.forEach(function(w){sc.remove(w.g)});TW=[]}}

function tree(x,z,s,solid){s=s||1;var tc=rpick([0x2f8a3a,0x3a9a45,0x2a7a35,0x4a8a3a]);
 if(RN()<.25){WB.add(.4*s,1.6*s,.4*s,0x6a4a2a,x,.8*s,z);WB.add(2*s,1.6*s,2*s,0x2a6a3a,x,2.2*s,z);WB.add(1.4*s,1.4*s,1.4*s,0x2a6a3a,x,3.4*s,z);WB.add(.8*s,1*s,.8*s,0x2a6a3a,x,4.4*s,z)}
 else{WB.add(.5*s,2*s,.5*s,0x7a5230,x,1*s,z);WB.add(2.6*s,2*s,2.6*s,tc,x,3*s,z);WB.add(1.6*s,1.6*s,1.6*s,tc,x,4.6*s,z)}
 if(solid)col(x,z,.6*s,.6*s)}
function bush(x,z){WB.add(.9,.7,.9,rpick([0x3f8a3a,0x4f9a40,0x5aa04a]),x,.45,z)}
function carBox(x,z,c,rot){var a=rot?4.2:2,b=rot?2:4.2;WB.add(a,.9,b,c,x,.8,z);WB.add(rot?2:1.8,.8,rot?1.8:2,0xbfe3f5,x,1.6,z);col(x,z,a,b)}

