/* The mower (split from mowing.js, loads after it) */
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

