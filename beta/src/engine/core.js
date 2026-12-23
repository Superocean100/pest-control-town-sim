/* Renderer, scene, lights, tiny helpers and collision. ROOT holds the current town so a new map can replace it. */
var T=THREE,sc=new T.Scene();sc.background=new T.Color(0x9fd3f0);sc.fog=new T.Fog(0x9fd3f0,50,170);
var cam=new T.PerspectiveCamera(60,1,.1,230),ren=new T.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));document.getElementById("gl").appendChild(ren.domElement);
/* Landscape only: if the phone is upright (or rotation-locked) the whole game is turned sideways */
/* real screen size: a Home Screen app on iPhone can report a height that is short by the status bar or home bar */
function scrFix(v,full){var d=full-v;return (typeof navigator!=="undefined"&&navigator.standalone&&/iPhone/.test(navigator.userAgent)&&d>0&&d<=100)?full:v}
function SCW(){var a=screen.width,b=screen.height;return scrFix(innerWidth,innerWidth>innerHeight?Math.max(a,b):Math.min(a,b))}
function SCH(){var a=screen.width,b=screen.height;return scrFix(innerHeight,innerWidth>innerHeight?Math.min(a,b):Math.max(a,b))}
var ROT=false;function VW(){return ROT?SCH():SCW()}function VH(){return ROT?SCW():SCH()}
function RTL(){return typeof OPT!=="undefined"&&OPT&&OPT.rotDir===1}
function rs(){ROT=innerHeight>innerWidth*1.05;var de=document.documentElement,rt=document.getElementById("root");de.style.height=document.body.style.height=SCH()+"px";if(rt){rt.style.width=VW()+"px";rt.style.height=VH()+"px"}de.style.setProperty("--vw",VW()/100+"px");if(window.scrollX||window.scrollY)scrollTo(0,0);document.body.classList.toggle("rot",ROT);document.body.classList.toggle("rotL",ROT&&RTL());document.documentElement.style.setProperty("--vh",VH()/100+"px");ren.setSize(VW(),VH());cam.aspect=VW()/VH();cam.updateProjectionMatrix()}
rs();addEventListener("resize",rs);addEventListener("orientationchange",function(){setTimeout(rs,250);setTimeout(rs,900)});addEventListener("pageshow",function(){setTimeout(rs,300)});if(window.visualViewport)visualViewport.addEventListener("resize",function(){setTimeout(rs,60)});
try{screen.orientation.lock("landscape").catch(function(){})}catch(e){}
/* screen point -> game point (handles the sideways turn) */
function LP(e){return ROT?(RTL()?{x:SCH()-e.clientY,y:e.clientX}:{x:e.clientY,y:SCW()-e.clientX}):{x:e.clientX,y:e.clientY}}
/* an element's box in game points (matches LP) */
function LR(el){var r=el.getBoundingClientRect();return ROT?(RTL()?{left:SCH()-r.bottom,top:r.left,width:r.height,height:r.width}:{left:r.top,top:SCW()-r.right,width:r.height,height:r.width}):{left:r.left,top:r.top,width:r.width,height:r.height}}
var hemi=new T.HemisphereLight(0xffffff,0x6a8a5a,.85);sc.add(hemi);var dl=new T.DirectionalLight(0xfff2cc,.7);dl.position.set(40,80,30);sc.add(dl);
var ROOT=new T.Group();sc.add(ROOT);
var BG=new T.BoxGeometry(1,1,1),MC={};
function mat(c){return MC[c]||(MC[c]=new T.MeshLambertMaterial({color:c,flatShading:true}))}
function box(w,h,d,c,x,y,z,p){var m=new T.Mesh(BG,mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);(p||ROOT).add(m);return m}
function R(a){return a[Math.floor(Math.random()*a.length)]}
function rint(a,b){return a+Math.floor(Math.random()*(b-a+1))}
/* Seeded random for the map, so a company always gets the same town back */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var CL=[];function col(x,z,w,d){CL.push([x,z,w/2,d/2])}
/* colliders are kept in a 16 m grid so a huge world still checks only the few nearby */
var CLG={},CLA=null,CLN=0,CLS=1;
function clAdd(c){var a=Math.floor((c[0]-c[2])/16),b=Math.floor((c[0]+c[2])/16),d=Math.floor((c[1]-c[3])/16),e=Math.floor((c[1]+c[3])/16);for(var x=a;x<=b;x++)for(var z=d;z<=e;z++){var k=x*65536+z;(CLG[k]||(CLG[k]=[])).push(c)}}
function clSync(){if(CLA!==CL||CL.length<CLN){CLG={};CLA=CL;CLN=0}while(CLN<CL.length)clAdd(CL[CLN++])}
function push(o,r){var hit=false;clSync();CLS++;var gx0=Math.floor((o.x-r)/16),gx1=Math.floor((o.x+r)/16),gz0=Math.floor((o.z-r)/16),gz1=Math.floor((o.z+r)/16);
 for(var gx=gx0;gx<=gx1;gx++)for(var gz=gz0;gz<=gz1;gz++){var cell=CLG[gx*65536+gz];if(!cell)continue;for(var i=0;i<cell.length;i++){var c=cell[i];if(c.s===CLS)continue;c.s=CLS;if(Math.abs(o.x-c[0])>c[2]+r||Math.abs(o.z-c[1])>c[3]+r)continue;
 var nx=Math.max(c[0]-c[2],Math.min(o.x,c[0]+c[2])),nz=Math.max(c[1]-c[3],Math.min(o.z,c[1]+c[3])),ex=o.x-nx,ez=o.z-nz,d=Math.hypot(ex,ez);
 if(d<r){hit=true;if(d>0){o.x+=ex/d*(r-d);o.z+=ez/d*(r-d)}else o.x+=r}}}
 o.x=Math.max(-LIM,Math.min(LIM,o.x));o.z=Math.max(-LIM,Math.min(LIM,o.z));return hit}
var MS=1,LIM=196,GEN=1;/* map scale (1x-3x), edge limit, town generator version */
