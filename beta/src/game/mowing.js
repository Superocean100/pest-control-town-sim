/* Mowing you can see.
   - Every mowing client's lawn has real grass standing on it, as tall as it has grown (c.gh, in inches). It drops to short stubble
     exactly where the mower deck passes, and the stripes stay behind.
   - The mower only thins the last half meter by walls, beds, walks and trees. The string trimmer (weed whacker) finishes that border
     and, held on its edge, cuts a thin brown line of bare soil where the lawn ends. A stick edger does the same job.
   - The border is one job ("trim" with it.bd set): walk around the lawn with the trimmer running.
   - The mowers here are the same models in your hands, under you and on the trailer. */
var GRS={},GRST=0,GRCOL=0x5a3a1e,GRNEED=.8;
function isBorder(s){return !!(s&&s.p==="trim"&&s.it&&s.it.bd&&lawnRect(s))}
function grKey(c){return "g"+c.lot}
/* blades of grass: a tuft is 6 leaning blades, dark at the root and light at the tip */
function tuftGeo(){var P=[],C=[],N=[];for(var i=0;i<6;i++){var a=i*1.05+.3,r=.05+.09*(i%3)/2,x=Math.cos(a)*r,z=Math.sin(a)*r,px=-Math.sin(a)*.035,pz=Math.cos(a)*.035,h=.75+.25*((i*7)%5)/4,lx=x+Math.cos(a)*.1,lz=z+Math.sin(a)*.1;
  P.push(x-px,0,z-pz,x+px,0,z+pz,lx,h,lz);C.push(.5,.5,.5,.5,.5,.5,1.18,1.18,1.1);for(var j=0;j<3;j++)N.push(0,1,0)}
 var g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setAttribute("normal",new T.Float32BufferAttribute(N,3));g.setAttribute("color",new T.Float32BufferAttribute(C,3));return g}
function grTall(gh){return .07+Math.max(0,Math.min(8,gh)-2)*.075}
var GRM=new T.Matrix4(),GRQ=new T.Quaternion(),GRP=new T.Vector3(),GRSc=new T.Vector3(),GRY=new T.Vector3(0,1,0);
function grSet(G,id,h){for(var t=0;t<2;t++){var n=id*2+t,q=G.tf[n];if(!q)return;GRP.set(q[0],.12,q[1]);GRQ.setFromAxisAngle(GRY,q[2]);GRSc.set(q[3],h*q[4],q[3]);GRM.compose(GRP,GRQ,GRSc);G.m.setMatrixAt(n,GRM)}G.dirt=1}
/* val: 0 open lawn, 2 under a building or tree, 3 the border only a trimmer can finish. st: 0 tall, 1 thinned by the mower, 2 short */
function grMake(c){var L=LOTS[c.lot],R0=L&&L.lawn;if(!R0)return null;var nx=Math.max(2,Math.round(R0.w/SWC)),nz=Math.max(2,Math.round(R0.d/SWC)),val=new Uint8Array(nx*nz),st=new Uint8Array(nx*nz),i,xi,zi,id;
 if(nx*nz>6000)return null;/* parks and fields keep the plain look */
 var near=CL.filter(function(q){return Math.abs(q[0]-R0.x)<R0.w/2+q[2]&&Math.abs(q[1]-R0.z)<R0.d/2+q[3]});
 for(zi=0;zi<nz;zi++)for(xi=0;xi<nx;xi++){var x=R0.x-R0.w/2+(xi+.5)*SWC,z=R0.z-R0.d/2+(zi+.5)*SWC;/* the front walk crosses the lawn: 1.6 m of concrete */if(Math.abs(x-L.x)<.8||near.some(function(q){return Math.abs(x-q[0])<q[2]&&Math.abs(z-q[1])<q[3]}))val[zi*nx+xi]=2}
 for(zi=0;zi<nz;zi++)for(xi=0;xi<nx;xi++){id=zi*nx+xi;if(val[id]===2)continue;var e=!xi||!zi||xi===nx-1||zi===nz-1;if(!e)for(i=0;i<4;i++)if(val[id+[1,-1,nx,-nx][i]]===2)e=true;if(e)val[id]=3}
 var n=nx*nz*2,geo=tuftGeo(),mt=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),m=new T.InstancedMesh(geo,mt,n);geo.boundingSphere=new T.Sphere(new T.Vector3(),Math.hypot(R0.w,R0.d)/2+1);m.position.set(R0.x,0,R0.z);
 var G={c:c.id,lot:c.lot,R:R0,nx:nx,nz:nz,val:val,st:st,m:m,tf:[],h:grTall(c.gh||3.6),wk:L.x-R0.x,ed:0,day:CO.day,dirt:1},rn=mulberry(c.lot*7919+13);
 for(id=0;id<nx*nz;id++){for(i=0;i<2;i++)G.tf.push(val[id]===2?null:[-R0.w/2+(id%nx+.25+i*.5+(rn()-.5)*.3)*R0.w/nx,-R0.d/2+(Math.floor(id/nx)+rn())*R0.d/nz,rn()*6.28,1.25+rn()*.5,.75+rn()*.5]);if(val[id]===2){GRM.makeScale(0,0,0);m.setMatrixAt(id*2,GRM);m.setMatrixAt(id*2+1,GRM)}else{grSet(G,id,G.h);if(val[id]===3)G.ed++}}
 /* the brown line: one short piece of bare soil for every half meter of the lawn's outer edge, shown as it's cut */
 var eg=new T.BufferGeometry(),mx=(nx+nz*2)*2*6;eg.setAttribute("position",new T.BufferAttribute(new Float32Array(mx*3),3));eg.setAttribute("color",new T.BufferAttribute(new Float32Array(mx*3),3));eg.setDrawRange(0,0);
 eg.boundingSphere=geo.boundingSphere;G.ln=new T.Mesh(eg,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));G.ln.position.set(R0.x,.145,R0.z);G.lk=0;sc.add(m);sc.add(G.ln);grTint(G);return G}
function grTint(G){var l=LAWNS[G.lot];if(l&&l.material&&l.material.color)G.m.material.color.copy(l.material.color).multiplyScalar(1.05);var d=typeof isNight==="function"&&isNight()?.45:1;G.ln.material.color.setRGB(d,d,d)}
function grLine(G,id){var xi=id%G.nx,zi=Math.floor(id/G.nx),W=G.R.w/2,D=G.R.d/2,cw=G.R.w/G.nx,cd=G.R.d/G.nz,x0=-W+xi*cw,x1=x0+cw,z0=-D+zi*cd,z1=z0+cd,t=.13,p=G.ln.geometry.attributes.position,c=G.ln.geometry.attributes.color;
 function q(a,b,e,f){var o=G.lk*6,s=.85+((id*13)%7)*.05,V=[[a,b],[e,b],[e,f],[a,b],[e,f],[a,f]];if(o+6>p.count)return;for(var i=0;i<6;i++){p.setXYZ(o+i,V[i][0],0,V[i][1]);c.setXYZ(o+i,.40*s,.25*s,.13*s)}G.lk++}
 if(xi===0)q(-W,z0,-W+t,z1);if(xi===G.nx-1)q(W-t,z0,W,z1);if(zi===0)q(x0,-D,x1,-D+t);if(zi===G.nz-1)q(x0,D-t,x1,D);
 /* both sides of the front walk */if(xi+1<G.nx&&G.val[id+1]===2&&Math.abs(x1-G.wk+.8)<.6)q(G.wk-.8-t,z0,G.wk-.8,z1);if(xi>0&&G.val[id-1]===2&&Math.abs(x0-G.wk-.8)<.6)q(G.wk+.8,z0,G.wk+.8+t,z1);
 p.needsUpdate=c.needsUpdate=true;G.ln.geometry.setDrawRange(0,G.lk*6)}
function grDrop(k){var G=GRS[k];if(!G)return;sc.remove(G.m);sc.remove(G.ln);G.m.geometry.dispose();G.m.material.dispose();G.ln.geometry.dispose();G.ln.material.dispose();if(G.sw)sc.remove(G.sw);if(G.m.dispose)G.m.dispose();delete GRS[k]}
function grFor(c){if(!c)return null;var k=grKey(c),G=GRS[k];if(G&&(G.R!==(LOTS[c.lot]||{}).lawn)){grDrop(k);G=null}if(!G){G=grMake(c);if(!G)return null;GRS[k]=G;
  /* coming back to a lawn that was mowed or edged earlier */
  if((c.gh||3.6)<2.9)grMowed(G);if(c.edg!=null&&CO.day-c.edg<(c.plan||7)&&!grPend(c,"trim"))grEdged(G)}return G}
function grPend(c,p){return !!(c&&c.job&&c.job.day===CO.day&&c.job.list.some(function(i){return i.p===p&&!i.done}))}
/* cut one square: how 1 = the mower, 2 = the trimmer. Returns true when something was really cut */
function grCut(G,id,how){var v=G.val[id],s=G.st[id];if(v===2)return false;if(v===3&&how===1){if(s>0)return false;G.st[id]=1;grSet(G,id,Math.max(.09,G.h*.5));return true}if(s===2)return false;
 if(v===0&&how===2)return false;G.st[id]=2;grSet(G,id,.055);if(v===3){G.eg=(G.eg||0)+1;grLine(G,id)}return true}
function grMowed(G){for(var i=0;i<G.val.length;i++)grCut(G,i,1);G.mw=1}
function grEdged(G){for(var i=0;i<G.val.length;i++)if(G.val[i]===3)grCut(G,i,2);G.eok=1}
/* which lawns get grass right now, and keep them in step with the clients (techs, friends and new days change them too) */
function grSync(){var w=season()===3,px=pl.position.x,pz=pl.position.z,on={};if(drv>=0){px=CO.fleet[drv].x;pz=CO.fleet[drv].z}
 if(!w)CO.cust.forEach(function(c){var L=LOTS[c.lot];if(!L||!L.lawn||!LAWNS[c.lot]||c.svc.indexOf("mow")<0)return;var d=Math.hypot(L.lawn.x-px,L.lawn.z-pz),k=grKey(c),G=GRS[k];if(d>(G?95:75))return;on[k]=1;
  var gh=c.gh||3.6;if(G&&G.c!==c.id){grDrop(k);G=null}if(G&&G.day!==CO.day&&(Math.abs(grTall(gh)-G.h)>.03||G.mw&&gh>=2.9)){grDrop(k);G=null}if(!G)G=grFor(c);if(!G)return;G.day=CO.day;
  if(gh<2.9&&!G.mw)grMowed(G);if(c.edg===CO.day&&!G.eok&&!grPend(c,"trim"))grEdged(G);grTint(G)});
 for(var k in GRS){var G=GRS[k];if(w||!on[k]&&(G.day!==CO.day||Math.hypot(G.R.x-px,G.R.z-pz)>95||!LAWNS[G.lot]))grDrop(k)}}
function grReset(){for(var k in GRS)grDrop(k);GRS={}}
var BTgr=buildTown;buildTown=function(){grReset();return BTgr.apply(this,arguments)};

/* ---------- the mower ---------- */
/* where the deck is under each mower: middle of the deck in front of you, half its length */
function deckAt(t){return t.ride?[t.k==="mow10"?1.35:.45,.55]:[t.deck>.8?1.3:1.1,.35]}
Object.keys(TOOLS).forEach(function(k){if(TOOLS[k].w==="mow")TOOLS[k].k=k.split("_")[0]});/* branded mowers share their base model, in the brand's color */
var MWL=null;
function mowPaint(s,k,dt){var c=custById(s.c),G=grFor(c),o=swathOf(s),t=TOOLS[k],D=deckAt(t),w=t.deck/2,ry=pl.rotation.y,x1=pl.position.x,z1=pl.position.z,cut=0,i,id;
 if(G&&!o.gr){o.gr=1;for(i=0;i<o.grid.length;i++)if(G.val[i]>1&&o.grid[i]!==2){o.grid[i]=G.val[i];o.tot--}o.tot=Math.max(1,o.tot);if(G.sw&&G.sw!==o.m)sc.remove(G.sw);G.sw=o.m;o.m.position.y=.14}
 var fx=Math.sin(ry),fz=Math.cos(ry),n=1,x0=x1,z0=z1;if(MWL&&MWL.s===s&&Math.hypot(MWL.x-x1,MWL.z-z1)<2.5){x0=MWL.x;z0=MWL.z;n=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/.25))}MWL={s:s,x:x1,z:z1};
 o.cx.fillStyle=Math.abs(fz)>=Math.abs(fx)?(fz>0?"rgba(170,230,140,.5)":"rgba(40,110,40,.45)"):(fx>0?"rgba(170,230,140,.5)":"rgba(40,110,40,.45)");
 for(var j=1;j<=n;j++){var px=x0+(x1-x0)*j/n,pz=z0+(z1-z0)*j/n;for(var a=D[0]-D[1];a<=D[0]+D[1]+.01;a+=.22)for(var b=-w;b<=w+1e-6;b+=Math.max(.1,w/Math.ceil(w/.2))){var x=px+fx*a+fz*b,z=pz+fz*a-fx*b,xi=Math.floor((x-(o.R.x-o.R.w/2))/o.R.w*o.nx),zi=Math.floor((z-(o.R.z-o.R.d/2))/o.R.d*o.nz);
   if(xi<0||zi<0||xi>=o.nx||zi>=o.nz)continue;id=zi*o.nx+xi;var v=o.grid[id];if(v===1||v===2||v===4)continue;if(v===3)o.grid[id]=4;else{o.grid[id]=1;o.done++}o.cx.fillRect(xi,zi,1,1);cut++;if(G)grCut(G,id,1)}}
 if(cut){o.tx.needsUpdate=true;clipFly(t,cut)}return o.done/o.tot}
var SPgr=swathPaint;swathPaint=function(s,k,dt){return s.p==="mow"&&TOOLS[k]&&TOOLS[k].w==="mow"?mowPaint(s,k,dt):SPgr.apply(this,arguments)};
/* the stripes stay on the lawn (with the grass) instead of fading after a minute */
var SCgr=swathClear;swathClear=function(s){var o=SWATH[s.c+"/"+s.p],c=custById(s.c),G=c&&GRS[grKey(c)];if(s.p==="mow"&&o&&G&&G.sw===o.m){delete SWATH[s.c+"/"+s.p];return}return SCgr.apply(this,arguments)};
/* clippings: out of the side, or a small puff into the bag */
function clipFly(t,n){var ry=pl.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry),D=deckAt(t);for(var i=0;i<Math.min(3,n);i++){var q=part();if(!q)return;q.m.visible=true;q.m.material.color.setHex(i%2?0x7fbf4a:0x5a9a3a);q.st=1;var o=t.deck/2+.1;
  if(t.bag){q.m.position.set(pl.position.x+fx*(D[0]-.4),.45,pl.position.z+fz*(D[0]-.4));q.v.set((Math.random()-.5)*.8,.8,(Math.random()-.5)*.8);q.L=q.l=.35}
  else{q.m.position.set(pl.position.x+fx*D[0]-fz*o,.25,pl.position.z+fz*D[0]+fx*o);q.v.set(-fz*(2+Math.random()*1.5),1+Math.random(),fx*(2+Math.random()*1.5));q.L=q.l=.7}q.g=6;q.gr=0;q.o=.9}}

/* ---------- the trimmer ---------- */
function trimReach(t){return t.rate>1.3?1.35:1.05}
function borderPt(s){var R0=lawnRect(s),px=pl.position.x-R0.x,pz=pl.position.z-R0.z,W=R0.w/2,D=R0.d/2;if(Math.abs(px)>W||Math.abs(pz)>D)return Math.hypot(Math.max(0,Math.abs(px)-W),Math.max(0,Math.abs(pz)-D));return Math.min(W-Math.abs(px),D-Math.abs(pz))}
function borderCut(s,t){var c=custById(s.c),G=grFor(c);if(!G||!G.ed){s.prog+=.02;return 0}var ry=pl.rotation.y,hx=pl.position.x+Math.sin(ry)*1.1-G.R.x+G.R.w/2,hz=pl.position.z+Math.cos(ry)*1.1-G.R.z+G.R.d/2,bx=pl.position.x-G.R.x+G.R.w/2,bz=pl.position.z-G.R.z+G.R.d/2,r=trimReach(t),cw=G.R.w/G.nx,cd=G.R.d/G.nz,n=0;
 for(var zi=Math.max(0,Math.floor((Math.min(hz,bz)-r)/cd));zi<G.nz&&zi*cd<Math.max(hz,bz)+r;zi++)for(var xi=Math.max(0,Math.floor((Math.min(hx,bx)-r)/cw));xi<G.nx&&xi*cw<Math.max(hx,bx)+r;xi++){var id=zi*G.nx+xi;if(G.val[id]!==3||G.st[id]===2)continue;var x=(xi+.5)*cw,z=(zi+.5)*cd;if(Math.hypot(x-hx,z-hz)>r&&Math.hypot(x-bx,z-bz)>r*.9)continue;
   if(grCut(G,id,2)){n++;if(Math.random()<.5){var q=part();if(q){q.m.visible=true;q.m.material.color.setHex(Math.random()<.5?0x6b4423:0x7fbf4a);q.m.position.set(G.R.x-G.R.w/2+x,.2,G.R.z-G.R.d/2+z);q.v.set((Math.random()-.5)*3,1.4+Math.random(),(Math.random()-.5)*3);q.st=1;q.L=q.l=.5;q.g=6;q.gr=0;q.o=1}}}}
 s.prog=Math.max(s.prog,(G.eg||0)/G.ed/GRNEED);return n}
/* trimming or mowing is finished: tidy up what's left and remember when the edges were cut */
var LDgr=landDone;landDone=function(cu,s,k){var r=LDgr.apply(this,arguments),G=GRS[grKey(cu)];if(s.p==="mow"&&G)grMowed(G);if(s.p==="trim"&&s.it.bd){cu.edg=CO.day;if(G)grEdged(G)}return r};
var TLgr=techLand;techLand=function(c,it){var r=TLgr.apply(this,arguments);if(it.p==="trim"&&it.bd)c.edg=CO.day;return r};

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

/* ---------- on and off the trailer ---------- */
/* where the mowers stand on the trailer (in the trailer's own space) */
function trlSpots(f){var ty=f.trl.t,L=TRUCKS[f.t].m.L,len=ty==="util"?2.4:ty==="land"?3.6:4.2,w=ty==="util"?1.6:2,z0=-L/2-.6-len/2,n=TRAILERS[ty].mow,o=[];for(var j=0;j<n;j++)o.push([0,.62,z0+(n===1?0:len/2-len*(j+.5)/n),w]);return o}
function mowOnTrl(k,q,t){var g=mowerModel(k,true),d=TOOLS[k].ride?.3:1.1,s=Math.min(1,(q[3]-.12)/Math.max(TOOLS[k].deck+.12,.9)),p=new T.Group();g.position.z=-d;p.add(g);p.scale.set(s,1,TOOLS[k].ride?.8:1);p.position.set(q[0],q[1],q[2]);p.name="tmow";t.add(p);[-.3,.3].forEach(function(z){box(q[3]*.9,.03,.05,0xf2a900,0,(TOOLS[k].ride?.52:.42)+q[1],q[2]+z,t)});return p}
var MLA=[];/* mowers rolling up or down the ramp */
function rampGo(i,k,up){var f=CO.fleet[i],g=FL[i];if(!g||!g.trlM||f.trl.t==="enc"&&!up&&0)return;var q=trlSpots(f)[Math.max(0,f.trl.mow.length-(up?1:0))];if(!q)return;var m=mowerModel(k,true),r=new T.Group();m.position.z=-(TOOLS[k].ride?.3:1.1);r.add(m);sc.add(r);
 g.trlM.updateMatrixWorld(true);var v=new T.Vector3(q[0],q[1],q[2]),e=g.trlM.localToWorld(v.clone()),b=g.trlM.localToWorld(new T.Vector3(0,.62,trlSpots(f).slice(-1)[0][2]-(f.trl.t==="util"?1.2:1.1))),a=new T.Vector3(pl.position.x+Math.sin(pl.rotation.y),0,pl.position.z+Math.cos(pl.rotation.y));
 MLA.push({r:r,a:up?a:e,b:b,e:up?e:a,t:0,i:i,up:up});if(up)hideTm(i,true)}
function hideTm(i,h){var g=FL[i];if(!g||!g.trlM)return;var L=[];g.trlM.traverse(function(o){if(o.name==="tmow")L.push(o)});if(L.length)L[L.length-1].visible=!h}
function rampTick(dt){for(var j=MLA.length-1;j>=0;j--){var q=MLA[j];q.t+=dt/1.1;var u=Math.min(1,q.t),p=u<.5?q.a.clone().lerp(q.b,u*2):q.b.clone().lerp(q.e,u*2-1),d=u<.5?[q.b.x-q.a.x,q.b.z-q.a.z]:[q.e.x-q.b.x,q.e.z-q.b.z];q.r.position.copy(p);if(Math.hypot(d[0],d[1])>.05)q.r.rotation.y=Math.atan2(d[0],d[1])+(q.up?0:Math.PI);if(u>=1){sc.remove(q.r);if(q.up)hideTm(q.i,false);MLA.splice(j,1)}}}
var MLgr=mowerLoad;mowerLoad=function(i){var s=held(),k=s&&s.k,f=CO.fleet[i],n=f&&f.trl?f.trl.mow.length:0,r=MLgr.apply(this,arguments);if(f&&f.trl&&f.trl.mow.length>n&&TOOLS[k]&&TOOLS[k].w==="mow")rampGo(i,k,true);return r};
var MUgr=mowerUnload;mowerUnload=function(i){var f=CO.fleet[i],L=f&&f.trl&&f.trl.mow,n=L?L.length:0,k=n?L[n-1]:null,r=MUgr.apply(this,arguments);if(L&&L.length<n&&TOOLS[k]&&TOOLS[k].w==="mow")rampGo(i,k,false);return r};

/* ---------- every frame ---------- */
var MWON=0,MWS=null;/* MWS: the machine running this frame, for the sound */
document.addEventListener("DOMContentLoaded",function(){
 var MTgr=moveTick;moveTick=function(){var r=MTgr.apply(this,arguments);seatPose();return r};
 var JTgr=jobTick;jobTick=function(dt){MWS=null;var r=JTgr.apply(this,arguments),t=toolOf(held());GRST-=dt;if(GRST<=0){GRST=.5;grSync()}for(var k in GRS)if(GRS[k].dirt){GRS[k].dirt=0;GRS[k].m.instanceMatrix.needsUpdate=true}
  rampTick(dt);if(TRML){TRML.visible=!!MWS;TRML.rotation.z+=dt*30}var run=t&&(t.gas||t.bat&&MWS)&&/^(mow|trim|edge|blow|hedge)$/.test(t.w)&&drv<0?t:null,big=run&&run.w==="mow";SFX.tool(run&&(MWS||big)?(big?run.ride?62:88:run.bat?250:run.w==="blow"?150:190):0,run&&run.bat?.5:MWS?1:.45);return r}});
