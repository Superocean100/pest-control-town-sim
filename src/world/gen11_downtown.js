/* Traffic lights and one-way streets (split from gen11.js, loads after it) */
/* ---------- downtown: traffic lights and one-way pairs ---------- */
function coreAt(x,z){var t=townAt(x,z);return t&&(t.kind==="city"||t.kind==="town")&&TWd<.5?t:null}
function oneWay(ax,k,x,z){if(!G11ON||k%1===0)return 0;var t=townAt(x,z);if(!t||t.kind!=="city"||TWd>.6)return 0;var h=h2(Math.round(k*4),ax==="x"?1:2,wsd()+211);return h<.5?0:h<.75?1:-1}
function xcross(kx,kz,x,z){for(var i=0;i<3;i++){x=roadXk(kx,z);z=roadZk(kz,x)}return [x,z]}
var SIGL=[],TXM={};
function txtMat(t,bg,fg,w,h){var key=t+bg+fg;if(TXM[key])return TXM[key];var c=document.createElement("canvas");c.width=w||256;c.height=h||64;var g=c.getContext("2d");g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
 g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(4,4,c.width-8,c.height-8);g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";var lines=t.split("\n");g.font="bold "+Math.floor(c.height/(lines.length+.6))+"px sans-serif";
 lines.forEach(function(l,i){g.fillText(l,c.width/2,c.height*(i+1)/(lines.length+1))});var tx=new T.CanvasTexture(c);return TXM[key]=new T.MeshBasicMaterial({map:tx})}
function board(G,t,bg,fg,w,h,x,y,z,ry){var m=new T.Mesh(new T.PlaneGeometry(w,h),txtMat(t,bg,fg,256,Math.round(256*h/w)));m.position.set(x,y,z);m.rotation.y=ry;G.add(m);
 var b=new T.Mesh(new T.PlaneGeometry(w,h),SIGNBK||(SIGNBK=new T.MeshLambertMaterial({color:0x777777})));b.position.set(x,y,z);b.rotation.y=ry+Math.PI;G.add(b);return m}
var SIGNBK=null,LAMPM=null;
var DC11=decorChunk;decorChunk=function(C,R){DC11(C,R);if(!G11ON)return;var x0=C.cx*CS,z0=C.cz*CS,G=ROOT;
 /* traffic lights and one-way signs where downtown streets cross */
 kNear(x0+CS/2).forEach(function(kx){kNear(z0+CS/2).forEach(function(kz){var p=xcross(kx,kz,roadXk(kx,z0+CS/2),roadZk(kz,x0+CS/2));if(p[0]<x0||p[0]>=x0+CS||p[1]<z0||p[1]>=z0+CS)return;
  if(!xLineOn(kx,p[1])||!zLineOn(kz,p[0])||!coreAt(p[0],p[1]))return;var L={x:p[0],z:p[1],m:[]};
  [[1,1],[-1,-1]].forEach(function(q){var px=p[0]+q[0]*6.2,pz=p[1]+q[1]*6.2;WB.add(.25,5,.25,0x333333,px,2.5,pz);WB.add(.5,1.4,.5,0x222222,px,4.6,pz);
   ["x","z"].forEach(function(ax,i){var m=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x226622}));m.material.own=1;m.scale.set(.34,.34,.34);m.position.set(px+(ax==="z"?-q[0]*.27:0),4.6+(i?.3:-.3)*0,pz+(ax==="x"?-q[1]*.27:0));m.ax=ax;G.add(m);L.m.push(m)})});
  L.g=G;SIGL.push(L);
  var o1=oneWay("z",kz,p[0],p[1]),o2=oneWay("x",kx,p[0],p[1]);
  if(o1){var b1=board(G,o1>0?"ONE WAY  ➜":"⬅  ONE WAY","#111","#fff",2.2,.6,p[0]+7,3,p[1]-6.5,0);WB.add(.15,3,.15,0x555555,p[0]+7,1.5,p[1]-6.6)}
  if(o2){board(G,o2>0?"ONE WAY  ➜":"⬅  ONE WAY","#111","#fff",2.2,.6,p[0]-6.5,3,p[1]+7,Math.PI/2);WB.add(.15,3,.15,0x555555,p[0]-6.6,1.5,p[1]+7)}})});
 /* highways */
 var segs=hwSegs(C.cx,C.cz),by={};segs.forEach(function(s){(by[s[0].id]=by[s[0].id]||[s[0],[]])[1].push(s[1])});
 for(var id in by){var H=by[id][0],qs=by[id][1].sort(function(a,b){return a-b}),q0=Math.max(0,qs[0]-1),q1=Math.min(H.P.length-1,qs[qs.length-1]+2),P=H.P.slice(q0,q1+1);
  var wn=typeof season==="function"&&CO&&season()===3;bStrip(WB,P,-11.5,11.5,.035,wn?0xe4e9ed:0xa89c86);bStrip(WB,P,-9.6,9.6,.065,0x3e4044);
  bStrip(WB,P,-1.4,1.4,.07,wn?0xe8edf0:0x5f8f45);/* grass median */
  [-8.9,8.9].forEach(function(o){bStrip(WB,P,o-.1,o+.1,.075,0xeeeeee)});[-1.6,1.6].forEach(function(o){bStrip(WB,P,o-.1,o+.1,.075,0xf2c230)});[-5.2,5.2].forEach(function(o){bDash(WB,P,o,.14,.08,0xeeeeee,3,6)});
  for(var q=q0;q<q1;q++){var p=H.P[q],r=H.P[q+1],mx=(p[0]+r[0])/2,mz=(p[1]+r[1])/2;if(mx<x0||mx>=x0+CS||mz<z0||mz>=z0+CS)continue;var dx=r[0]-p[0],dz=r[1]-p[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;
   /* bridges: guardrails and piers where it crosses water */
   var wet=BIO8(mx,mz).l>.45||rvE(mx,mz)<4;if(wet){[-10.4,10.4].forEach(function(o){bStrip(WB,[[p[0],p[1]],[r[0],r[1]]].map(function(v){return v}),o-.15,o+.15,.95,0xb8bcc0);WB.add(.25,.95,.25,0x8a8f94,mx+nx*o,.48,mz+nz*o)});
    if(q%3===0)[-6,6].forEach(function(o){WB.add(1.2,2.4,1.2,0x9a9a90,mx+nx*o,-1.2,mz+nz*o)})}
   else if(q%4===0)[-11.2,11.2].forEach(function(o){WB.add(.12,.7,.12,0x8a8f94,mx+nx*o,.35,mz+nz*o)});/* delineator posts */
   /* streetlights within 500 m of a town */
   var sA=H.cum[q];if(q%3===0&&(sA<500||H.L-sA<500)){WB.add(.2,7,.2,0x6a6e72,mx,3.5,mz);WB.add(3.2,.15,.3,0x6a6e72,mx+nx*1.5,7,mz+nz*1.5);WB.add(.6,.15,.4,0xfff2b0,mx+nx*3,6.9,mz+nz*3)}}
  /* green guide signs ~400 m before each end, on the right of the traffic heading that way */
  [[H.L-400,1,H.b],[400,-1,H.a]].forEach(function(e){if(H.L<1000)return;var A=hwAt(H,e[0]);if(A.x<x0||A.x>=x0+CS||A.z<z0||A.z>=z0+CS)return;var fx=A.dx*e[1],fz=A.dz*e[1],rx=-fz,rz=fx;
   var bx=A.x+rx*11.8,bz=A.z+rz*11.8;WB.add(.3,6.4,.3,0x6a6e72,bx,3.2,bz);board(G,e[2].name+"\nEXIT ½ MILE","#1f6f3f","#fff",5,1.9,A.x+rx*7.6,6.2,A.z+rz*7.6,Math.atan2(-fx,-fz));
   WB.add(7.8,.2,.2,0x6a6e72,A.x+rx*7.8,5.3,A.z+rz*7.8)});
 }
 /* rest area / weigh station drives */
 restSpots(C.cx,C.cz).forEach(function(S){bStrip(WB,[[S.hx,S.hz],[S.x,S.z]],-3,3,.06,0x3e4044)})};

