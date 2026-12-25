/* The trimmer (split from mowing.js, loads after it) */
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

