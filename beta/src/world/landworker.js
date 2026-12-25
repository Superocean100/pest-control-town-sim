/* Runs on a second core (a Web Worker): works out slow facts about land nobody has reached yet, using the game's own
   world files unchanged, so the answers are the same ones the game would get by itself. See src/world/landahead.js.
   It never draws, saves, plays sound or goes online: everything it would need for that is a dummy. */
var window=self,NOP;
(function(){var f=function(){return NOP};NOP=new Proxy(f,{get:function(t,k){
   if(k===Symbol.toPrimitive)return function(){return ""};if(k===Symbol.iterator)return function(){return [][Symbol.iterator]()};
   if(k==="length"||k==="size")return 0;if(k==="then"||k==="firstChild"||k==="nextSibling"||k==="parentNode")return null;
   if(k==="forEach")return function(){};if(k==="prototype")return t.prototype;return k in t&&typeof k==="string"&&k!=="name"?t[k]:NOP},
  set:function(){return true},has:function(){return true},deleteProperty:function(){return true},construct:function(){return NOP}})})();
(function(){function put(k,v){try{Object.defineProperty(self,k,{value:v,writable:true,configurable:true})}catch(e){}}
 var none={getItem:function(){return null},setItem:function(){},removeItem:function(){},key:function(){return null},length:0};
 put("Storage",function(){});Storage.prototype=none;put("document",NOP);put("localStorage",none);put("sessionStorage",none);put("screen",{width:800,height:600});put("innerWidth",800);put("innerHeight",600);put("devicePixelRatio",1);
 put("requestAnimationFrame",function(){return 0});put("setInterval",function(){return 0});put("setTimeout",function(){return 0});put("addEventListener",function(){});
 put("fetch",function(){return new Promise(function(){})});put("WebSocket",function(){return NOP});put("matchMedia",function(){return {matches:false,addEventListener:function(){},addListener:function(){}}});
 put("Image",function(){return NOP});put("Audio",function(){return NOP});put("MutationObserver",function(){return NOP});put("alert",function(){});put("confirm",function(){return false});put("caches",NOP)})();
/* what the game remembers about land once it has worked it out: towns, highways, tracks, airports, lakes, golf, farms, dealers */
var LWC=["TWC","APC","HWC","TRKC","RCC","GOLF","FSC","FPC","DL16"],LWok=false,LWS={},LWN=250;
/* send only what's new, in small parts, and only plain facts */
function lwPlain(o,d){if(o===null||typeof o!=="object")return typeof o!=="function";if(d>9||!(Array.isArray(o)||Object.getPrototypeOf(o)===Object.prototype))return false;for(var k in o)if(!lwPlain(o[k],d+1))return false;return true}
function lwSend(w){var part={},n=0;LWC.forEach(function(c){var C=self[c],S=LWS[c]||(LWS[c]={});for(var k in C){var v=C[k],f=v&&typeof v==="object"?Object.keys(v).length:0;if(S[k]===f)continue;S[k]=f;if(!lwPlain(v,0))continue;
  (part[c]=part[c]||{})[k]=v;if(++n>=LWN){postMessage({t:"facts",w:w,f:part});part={};n=0}}});if(n)postMessage({t:"facts",w:w,f:part})}
self.onmessage=function(e){var m=e.data;try{
 if(m.t==="load"){m.src.forEach(function(s){importScripts(s);if(/three\.min\.js/.test(s)&&self.THREE)THREE.WebGLRenderer=function(){return NOP}});
  /* no company is open here, and lawns only need one for their colour */
  if(!self.CO)self.CO={cust:[],leads:[],calls:[],fleet:[],bases:[],owned:{},brs:{},ex:{}};self.updateLawn=self.updateLawns=function(){};
  /* the only drawing helper land needs from a file loaded after fastcache.js (vlooks.js): parked vehicles as scenery */
  self.vlPut=function(){return new THREE.Object3D()};
  LWok=true;postMessage({t:"ready"});return}
 if(!LWok)return;
 if(m.t==="world"){EXLIVE=false;LWS={};buildTown(m.seed,{ms:m.ms,gen:m.gen,co:{seed:m.seed,ms:m.ms,gen:m.gen,ex:m.ex}});lwSend(m.w);postMessage({t:"world",w:m.w});return}
 if(m.t==="land"){m.l.forEach(function(q){if(chunkIn(q[0],q[1]))chunkDrop(chunkBuild(q[0],q[1],true));lwSend(m.w)});postMessage({t:"done",w:m.w});return}
 }catch(x){postMessage({t:"err",m:m.t+": "+(x&&x.message||x)+" @"+String(x&&x.stack||"").split("\n").slice(1,4).join(" < ")})}};
