var T=THREE,sc=new T.Scene();sc.background=new T.Color(0x9fd3f0);sc.fog=new T.Fog(0x9fd3f0,50,160);
var cam=new T.PerspectiveCamera(60,1,.1,220),ren=new T.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));document.getElementById("gl").appendChild(ren.domElement);
function rs(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}rs();addEventListener("resize",rs);
sc.add(new T.HemisphereLight(0xffffff,0x6a8a5a,.85));var dl=new T.DirectionalLight(0xfff2cc,.7);dl.position.set(40,80,30);sc.add(dl);
var BG=new T.BoxGeometry(1,1,1),MC={};
function mat(c){return MC[c]||(MC[c]=new T.MeshLambertMaterial({color:c,flatShading:true}))}
function box(w,h,d,c,x,y,z,p){var m=new T.Mesh(BG,mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);(p||sc).add(m);return m}
function R(a){return a[Math.floor(Math.random()*a.length)]}
var CL=[];function col(x,z,w,d){CL.push([x,z,w/2,d/2])}
function push(o,r){var hit=false;for(var i=0;i<CL.length;i++){var c=CL[i];if(Math.abs(o.x-c[0])>c[2]+r||Math.abs(o.z-c[1])>c[3]+r)continue;
 var nx=Math.max(c[0]-c[2],Math.min(o.x,c[0]+c[2])),nz=Math.max(c[1]-c[3],Math.min(o.z,c[1]+c[3])),ex=o.x-nx,ez=o.z-nz,d=Math.hypot(ex,ez);
 if(d<r){hit=true;if(d>0){o.x+=ex/d*(r-d);o.z+=ez/d*(r-d)}else o.x+=r}}
 o.x=Math.max(-205,Math.min(205,o.x));o.z=Math.max(-205,Math.min(205,o.z));return hit}
