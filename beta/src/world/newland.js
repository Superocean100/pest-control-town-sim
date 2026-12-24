/* New content in worlds people already have.
   Land you've explored never changes. Land nobody has reached yet is made with the NEWEST world version, so an old
   world gets new things without starting over. The save keeps which areas (64 m chunks) have been made, and with which
   version, in CO.ex = {"15":{"bx,bz":"16 hex digits"}}: one bit per chunk in blocks of 8 by 8.
   RULES FOR FUTURE VERSIONS: raise NEWGEN and SETWT together, and make anything that differs per chunk ask
   chunkGen(cx,cz)>=N, never GEN>=N. GEN stays the version the world (and its starting town) was made with.
   A version that changes roads or ground must also join up with older land at the border.
   Worlds older than version 14 keep their own version everywhere, and so do versus worlds (every player builds the same land). */
var NEWGEN=17,EXO=null,EXM={},EXC=null,EXLIVE=false;
function exOn(){return GEN>=14&&!(typeof MP!=="undefined"&&MP.on&&MP.mode==="versus")}
function chunkGen(cx,cz){if(!exOn())return GEN;return EXM[cx+","+cz]||NEWGEN}
function exUse(o){EXO=o||{};EXM={};for(var v in EXO)for(var b in EXO[v]){var q=b.split(","),s=EXO[v][b];for(var i=0;i<64;i++)if(parseInt(s[i>>2],16)>>(i&3)&1)EXM[(+q[0]*8+(i&7))+","+(+q[1]*8+(i>>3))]=+v}}
function exMark(cx,cz,v){var k=cx+","+cz;if(!EXO||EXM[k])return;EXM[k]=v;var V=EXO[v]||(EXO[v]={}),bx=Math.floor(cx/8),bz=Math.floor(cz/8),b=bx+","+bz,s=V[b]||"0000000000000000",i=(cx-bx*8)+(cz-bz*8)*8,j=i>>2;
 V[b]=s.slice(0,j)+(parseInt(s[j],16)|1<<(i&3)).toString(16)+s.slice(j+1)}
/* a save from before this record existed: keep the land around everything we know the player has been to */
function exGuess(co,lotn){var o={},done={};EXO=o;EXM={};
 function area(cx,cz,r){var k=cx+","+cz+","+r;if(done[k])return;done[k]=1;for(var i=-r;i<=r;i++)for(var j=-r;j<=r;j++)exMark(cx+i,cz+j,co.gen)}
 function at(x,z){if(isFinite(x)&&isFinite(z))area(Math.floor(x/CS),Math.floor(z/CS),3)}
 function lot(i){i=+i;if(i>=lotn){var c=unspiral(Math.floor((i-lotn)/24));area(c[0],c[1],3)}}
 area(0,0,Math.ceil(TH/CS)+4);
 [co.cust,co.leads,co.calls].forEach(function(a){(a||[]).forEach(function(c){if(c)lot(c.lot)})});for(var k in co.owned||{})lot(k);
 for(k in co._fnd||{}){var q=k.split(",");if(q.length===2)area(+q[0],+q[1],3)}
 (co.fleet||[]).forEach(function(f){if(f)at(f.x,f.z)});(co.drops||[]).forEach(function(d){if(d)at(d.x,d.z)});if(co.pp)at(co.pp.x!=null?co.pp.x:co.pp[0],co.pp.z!=null?co.pp.z:co.pp[1]);
 for(k in co.brs||{}){var B=co.brs[k];if(B)at(B.x!=null?B.x:B.X,B.z!=null?B.z:B.Z)}
 return o}
function exFor(co,lotn){if(!co)return exUse({});if(!co.ex&&(co.gen||1)>=14)co.ex=exGuess(co,lotn);exUse(co.ex)}
/* pick the record before a world's land is made: the save being opened, or none for a new world */
var BTn=buildTown;buildTown=function(seed,opt){opt=opt||{};EXLIVE=false;EXC=opt.co||(BOOT&&BOOT.seed===seed&&(BOOT.gen||1)===(opt.gen||1)&&(BOOT.ms||1)===(opt.ms||1)?BOOT:null);return BTn.apply(this,arguments)};
var CIn=countryInit;countryInit=function(){exFor(EXC,LOTS.length);return CIn.apply(this,arguments)};
var CBn=chunkBuild;chunkBuild=function(cx,cz){var g=chunkGen(cx,cz),r=CBn.apply(this,arguments),C=CHK[cx+","+cz];if(C&&C.gv==null){C.gv=g;if(EXLIVE)exMark(cx,cz,g)}return r};
var FRn=fresh;fresh=function(){var r=FRn.apply(this,arguments);if(CO)CO.ex={};return r};
/* starting to play: if the land on screen was made from another record (another save, or before the host's record
   arrived), make it again from this save's own */
function exBegin(){EXLIVE=false;exFor(CO,LOTN);for(var k in CHK){var C=CHK[k];if(C.gv!=null&&C.gv!==chunkGen(C.cx,C.cz)){logEv("land remade from the save's record");buildTown(TOWN_SEED,{ms:MS,gen:GEN,co:CO});break}}
 if(!exOn())return;if(EXO!==CO.ex)exFor(CO,LOTN);for(k in CHK){C=CHK[k];if(C.gv!=null)exMark(C.cx,C.cz,C.gv)}EXLIVE=true}
/* co-op: the host's save remembers places friends explore; guests take over the host's record */
function exPeers(){if(!EXLIVE||!CO||!exOn()||!MP.on)return;if(coopGuest()){if(CO.ex&&CO.ex!==EXO){var m=EXM;exUse(CO.ex);for(var k in m)if(!EXM[k]){var q=k.split(",");exMark(+q[0],+q[1],m[k])}}return}
 for(var id in MP.peers){var g=MP.peers[id].g;if(!g)continue;var cx=Math.floor(g.position.x/CS),cz=Math.floor(g.position.z/CS);for(var i=-3;i<=3;i++)for(var j=-3;j<=3;j++)exMark(cx+i,cz+j,NEWGEN)}}
setInterval(function(){try{exPeers()}catch(e){logEv("exPeers "+e.message)}},1000);
document.addEventListener("DOMContentLoaded",function(){var BGn=begin;begin=function(){try{exBegin()}catch(e){logEv("exBegin "+e.message)}return BGn.apply(this,arguments)}});
