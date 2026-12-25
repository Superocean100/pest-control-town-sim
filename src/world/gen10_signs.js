/* Signposts to the nearest town (split from gen10.js, loads after it) */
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

