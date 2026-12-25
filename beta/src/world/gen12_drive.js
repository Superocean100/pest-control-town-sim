/* The airport drive (split from gen12.js, loads after it) */
/* the airport drive: from the front gate to the first road beyond it */
function apRoad(A){if(A.R!==undefined)return A.R;A.R=null;apLots(A);var x=A.gate,best=1e9,ks=kNear(A.z1+90).concat(kNear(A.z1+250));
 ks.forEach(function(k){var z=roadZk(k,x);if(z>A.z1+10&&z<A.z1+420&&z<best&&(k!==0||Math.abs(x)>=TH-6))best=z});if(best<1e9)A.R={x:x,z0:A.z1-4,z1:best};return A.R}
function apRoadsNear(x,z){var out=[],gx=Math.floor(x/APS);for(var dz=0;dz<=1;dz++){var A=apCell(gx,Math.floor(z/APS)-dz);if(A&&A.v11){var R=apRoad(A);if(R&&out.indexOf(R)<0)out.push(R)}}return out}
var RDap=roadDist;roadDist=function(x,z){var d=RDap(x,z);if(!G12ON)return d;apRoadsNear(x,z).forEach(function(R){if(z>R.z0-2&&z<R.z1+2)d=Math.min(d,Math.abs(x-R.x)-4)});return d};
var DCap=decorChunk;decorChunk=function(C,Rr){DCap(C,Rr);if(!G12ON)return;var x0=C.cx*CS,z0=C.cz*CS;
 apRoadsNear(x0+CS/2,z0+CS/2).concat(apRoadsNear(x0+CS/2,z0-CS)).forEach(function(R){if(R.x<x0-6||R.x>=x0+CS+6)return;var za=Math.max(R.z0,z0),zb=Math.min(R.z1,z0+CS);if(zb<=za)return;
  var P=[[R.x,za],[R.x,zb]];bStrip(WB,P,-5,5,.035,0x8a8478);bStrip(WB,P,-4,4,.065,0x3e4044);bDash(WB,P,0,.14,.08,0xf2c230,3,5);
  if(R.z1>=z0&&R.z1<z0+CS){WB.add(.12,2.6,.12,0x888888,R.x+6,1.3,R.z1-14);WB.add(2.4,1,.1,0x2a6a3a,R.x+6,2.6,R.z1-14)}})};
NP("airfield",{n:"Rural airfield",e:"🛩️",price:380,buy:0,civ:1,fl:[14,9],yd:8,pave:1,lawn:1,rock:1,svc:["pest","rodent","bird","lawn","rock","wild","outdoor","veg","mow","snow"],
 sites:[["Pilot lounge",-3,-2,"roach ant spider"],["Fuel shed",5,-2,"wasp yellowjacket"],["Hangar eaves",0,3.5,"wasp hornet pigeon"],["Runway grass",-6,-12,"mole vole goose"],["Fence line",6,-12,"rodent vines"]]});
NP("intlterminal",{n:"International airport terminal",e:"✈️",price:1800,buy:0,civ:1,fl:[60,18],yd:16,pave:1,rock:1,svc:["pest","rodent","bird","rock","wild","outdoor","veg","snow","termite","bedbug"],
 sites:[["Food court",-22,-5,"roach fly rodent"],["Kitchen",-12,4,"roach rodent fly"],["Baggage claim",0,-5,"rodent roach cricket"],["Restrooms",10,4,"drainfly roach"],["Gate lounges",22,-5,"ant spider"],["Airline lounge",-24,5,"bed flea spider"],
  ["Jet bridges",14,-8,"pigeon starling sparrow"],["Apron edge",0,-22,"goose pigeon starling"],["Retention pond",-30,-24,"mosquito goose"],["Taxiway cracks",30,-24,"bedweed bedgrass thistle"]]});
NP("cargo",{n:"Air cargo center",e:"📦",price:620,buy:0,civ:1,fl:[30,14],yd:10,pave:1,rock:1,svc:["pest","rodent","bird","rock","outdoor","veg","snow"],
 sites:sites4(30,14,["Loading docks","rodent pigeon"],["Cold storage","rodent roach"],["Dispatch office","ant roach"],["Pallet yard","wasp spider"])});
NP("ctower",{n:"Air traffic control tower",e:"🗼",price:340,buy:0,civ:1,fl:[8,8],yd:6,pave:1,rock:1,svc:["pest","rodent","bird","rock","snow"],
 sites:[["Tower cab",0,0,"fly spider boxelder"],["Stairwell",-2.5,1,"spider cricket"],["Equipment room",2.5,1.5,"rodent silverfish"],["Base plantings",0,-5,"ant wasp"]]});
WALLC.airfield=[0xd8d0c0,0xc8d0d8];WALLC.intlterminal=[0xe8eef2,0xd8e0e8];WALLC.cargo=[0xc8ccd0,0xb0b8c0];WALLC.ctower=[0xd8d8d8];
["airfield","intlterminal","cargo","ctower"].forEach(function(k){ROOFC[k]=[0x5a5a62,0x4a4a52];NAMES[k]=[PROP[k].n];PROP[k].svc=PROP[k].svc.filter(function(v){return typeof SVC==="undefined"||SVC[v]})});
