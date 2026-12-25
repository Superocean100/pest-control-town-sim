/* Machine models (split from mowing.js, loads after it) */
/* ---------- machine models ---------- */
/* seen from behind, +z is forward, y 0 is the ground. fold: walk-behind handles folded for the trailer */
function mowerModel(k,fold){var t=TOOLS[k],g=new T.Group(),w=t.deck;k=t.k||k;var BK=0x26282a,GY=0x8d9296,RD=t.c||{mow1:0x2f7d32,mow2:0xc0392b,mow3:0xc0392b,mow4:0x2f7d32,mow5:0xe07b1a,mow6:0x2f7d32,mow7:0xf2b705,mow8:0xc0392b,mow9:0xe07b1a,mow10:0xc0392b}[k]||0xd84a2a;
 function W(r,wd,x,z,c){cyl(r,wd,c||BK,x,r,z,g,"x");cyl(r*.5,wd+.02,c?BK:0xd8d8d0,x,r,z,g,"x")}
 function bar(x,z0,y0,z1,y1,c){var l=Math.hypot(z1-z0,y1-y0),b=box(.045,.045,l,c||BK,x,(y0+y1)/2,(z0+z1)/2,g);b.rotation.x=-Math.atan2(y1-y0,z1-z0);return b}
 if(k==="mow1"){for(var i=0;i<5;i++){var a=i*1.2566,bl=box(w,.02,.05,0xc8ccd0,0,.17+Math.sin(a)*.1,1.1+Math.cos(a)*.1,g);bl.rotation.x=-a}W(.17,.06,-w/2-.05,1.1);W(.17,.06,w/2+.05,1.1);box(w+.1,.05,.08,RD,0,.33,1.05,g);cyl(.04,w,0x7a5a3a,0,.06,.9,g,"x")}
 else if(!t.ride){var z=t.deck>.8?1.3:1.1,ln=t.deck>.8?.75:.6;box(w,.16,ln,RD,0,.2,z,g);box(w*.9,.05,ln*.9,darker(RD),0,.3,z,g);box(.26,.18,.26,BK,0,.4,z,g);cyl(.1,.06,GY,0,.52,z,g);box(.1,.08,.12,0xe8e8e8,.16,.42,z-.02,g);
  var wr=t.deck>.7?.17:.12;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){W(q[1]<0?wr:wr*.8,.07,q[0]*(w/2+.02),z+q[1]*ln*.45)});if(t.big)box(.24,.05,.3,BK,w/2+.12,.18,z,g).rotation.z=-.3;
  if(t.bag){box(Math.min(.55,w*.85),.36,.45,0x2f3338,0,.42,z-ln/2-.22,g);box(Math.min(.5,w*.8),.04,.4,0x565c62,0,.62,z-ln/2-.22,g)}}
 if(!t.ride){var hw=Math.min(.26,w*.42),z0=(k==="mow1"?1.05:t.deck>.8?1.3-.35:.85);if(fold){[-hw,hw].forEach(function(x){bar(x,z0,.34,z0+.5,.62)});box(hw*2+.05,.05,.05,BK,0,.62,z0+.5,g)}else{[-hw,hw].forEach(function(x){bar(x,z0,.3,.38,1.02)});box(hw*2+.05,.05,.05,BK,0,1.02,.38,g);box(.1,.07,.07,RD,hw*.6,1.06,.4,g)}return g}
 /* ride-ons */
 if(k==="mow6"){box(w,.14,.8,RD,0,.2,.45,g);box(.62,.3,.85,RD,0,.55,.95,g);box(.56,.06,.8,darker(RD),0,.72,.95,g);box(.4,.12,.03,0xf4f0c8,0,.56,1.39,g);box(.72,.1,1.1,BK,0,.4,.2,g);bar(0,.62,.72,.35,.98);cyl(.17,.04,BK,0,1,.33,g).rotation.x=.5;box(.46,.1,.42,0x3a3d40,0,.66,-.12,g);box(.46,.4,.08,0x3a3d40,0,.9,-.36,g);box(.62,.1,.5,RD,0,.56,-.2,g);
  W(.27,.22,-.42,-.2);W(.27,.22,.42,-.2);W(.18,.14,-.36,1.15);W(.18,.14,.36,1.15);box(.85,.55,.5,0x2f3338,0,.6,-.72,g);box(.85,.05,.5,0x565c62,0,.9,-.72,g);return g}
 if(k==="mow8"){box(w,.14,.75,RD,0,.2,.5,g);box(.6,.42,.5,RD,0,.62,.38,g);box(.42,.24,.36,BK,0,.92,.42,g);box(.6,.07,.36,BK,0,.16,-.08,g);bar(-.2,.2,.9,.12,1.18);bar(.2,.2,.9,.12,1.18);box(.56,.05,.05,BK,0,1.18,.12,g);W(.25,.2,-.45,.18);W(.25,.2,.45,.18);W(.14,.1,-w*.36,1.02);W(.14,.1,w*.36,1.02);return g}
 var out=k==="mow10",dz=deckAt(t)[0],fz=out?1.95:1.25;box(w,.15,out?.95:.8,RD,0,.2,dz,g);[-w*.3,0,w*.3].forEach(function(x){cyl(.09,.08,darker(RD),x,.31,dz,g)});box(.3,.05,.34,BK,w/2+.12,.17,dz,g).rotation.z=-.3;
 box(.66,.12,out?1.5:1.7,BK,0,.38,out?.1:.25,g);box(.72,.4,.55,RD,0,.62,-.62,g);box(.5,.16,.4,BK,0,.9,-.62,g);[-.42,.42].forEach(function(x){box(.18,.22,.7,RD,x,.52,-.05,g);bar(x*.72,.1,.6,.3,1.02);box(.05,.05,.24,BK,x*.72,1.02,.2,g)});box(.5,.1,.46,0x3a3d40,0,.68,-.08,g);box(.5,.44,.09,0x3a3d40,0,.94,-.33,g);
 if(out){box(.5,.08,.9,BK,0,.42,.7,g);W(.3,.24,-.5,.45);W(.3,.24,.5,.45);W(.2,.16,-.4,-.75);W(.2,.16,.4,-.75);[-.3,.3].forEach(function(x){box(.05,1.05,.05,GY,x,1.2,-.45,g)});box(.65,.05,.05,GY,0,1.72,-.45,g)}
 else{W(.29,.26,-.55,-.35);W(.29,.26,.55,-.35);W(.15,.12,-w*.33,fz-.12);W(.15,.12,w*.33,fz-.12);[-w*.33,w*.33].forEach(function(x){box(.06,.22,.06,BK,x,.36,fz-.18,g)});box(w*.72,.06,.08,BK,0,.44,fz-.2,g);if(k==="mow9"){[-.3,.3].forEach(function(x){box(.05,1.05,.05,GY,x,1.2,-.42,g)});box(.65,.05,.05,GY,0,1.72,-.42,g)}}
 return g}
/* trimmer and edger: engine by your elbow, long shaft, guard, and the line (upright when it's cutting an edge) */
function trimModel(t,hand){var g=new T.Group(),BK=0x26282a,c=t.c||(t.w==="edge"?0xe07b1a:t.rate>1.3?0xe07b1a:0xc0392b),L=1.5;box(.2,.2,.28,c,0,.02,-.12,g);box(.14,.1,.12,BK,0,.02,-.3,g);cyl(.022,L,0x55595e,0,0,L/2,g,"z");box(.3,.04,.04,BK,0,.1,.42,g);box(.04,.12,.04,BK,.13,.05,.42,g);
 var h=new T.Group();h.position.set(0,0,L);g.add(h);cyl(.06,.09,BK,0,0,0,h);box(.3,.03,.24,c,0,.05,-.1,h);var ln=new T.Mesh(new T.CircleGeometry(t.w==="edge"?.12:.24,10),new T.MeshBasicMaterial({color:t.w==="edge"?0xc8ccd0:0xf2f2e6,transparent:true,opacity:.55,side:T.DoubleSide}));ln.rotation.x=-Math.PI/2;ln.position.y=-.05;ln.visible=false;h.add(ln);g.rotation.x=.72;g.position.y=.02;h.rotation.x=-.72;hand.add(g);TRMH=h;TRML=ln;if(t.w==="edge")h.rotation.z=Math.PI/2}
var TRMH=null,TRML=null;
var TMgr=toolMesh;toolMesh=function(s,hand,root){var t=toolOf(s);TRMH=TRML=null;if(t&&t.w==="mow"){var g=mowerModel(s.k);g.name="mowerM";root.add(g);return true}if(t&&(t.w==="trim"||t.w==="edge")){trimModel(t,hand);return true}return TMgr.apply(this,arguments)};

/* sitting on a ride-on: legs forward, no walking. On the stand-on you stand. Runs after the player moved */
var SEAT=0;
function seatPose(){var t=drv<0&&RIDE<0?toolOf(held()):null,on=t&&t.w==="mow"&&t.ride;if(on&&t.k!=="mow8"){SEAT=1;[legL,legR].forEach(function(l,i){l.rotation.x=-1.35;l.position.set(i?.2:-.2,.74,.28)})}
 else{if(on){legL.rotation.x=legR.rotation.x=0}if(SEAT){SEAT=0;legL.position.set(-.2,.4,0);legR.position.set(.2,.4,0);legL.rotation.x=legR.rotation.x=0}}}

