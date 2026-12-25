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

