/* Liquid tankers behind the diesel rigs, and the long parking bays for rigs and haulers. Loaded after trailerphys.js.
   f.trl.tk = one {k:product, g:gallons} per compartment. Fill at your shop or a Supply store, then pump into any truck's
   spray tanks or de-icer rig with the hose. */
function tnkT(f){var q=f&&f.trl&&TRAILERS[f.trl.t];return q&&q.gal?q:null}
function tnkGal(f){return f&&f.trl&&f.trl.tk?f.trl.tk.reduce(function(n,t){return n+(t.g||0)},0):0}
function tnkCap(f){var q=tnkT(f);return q?q.gal/q.cmp:0}
function tankerLook(i){var f=CO.fleet[i],q=tnkT(f),g=FL[i];if(!q||!g)return;if(g.trlM){g.remove(g.trlM);g.trlM=null}
 var t=new T.Group(),L=q.len,r=.62+.07*Math.min(5,q.gal/1000),b0=.55,b1=L-.45,bl=b1-b0+.9,zc=.45-bl/2,y=1.12+r,ST=0xe3e7ea,BD=0xaab0b5,FR=0x4a4e54,j;function B(w,h,d,c,x,yy,z){return box(w,h,d,c,x,yy,z,t)}
 coupler(t,2.4);cyl(r,bl,ST,0,y,zc,t,"z");cyl(r*.86,bl+.22,ST,0,y,zc,t,"z");cyl(r*.55,bl+.36,BD,0,y,zc,t,"z");
 for(j=0;j<=q.cmp*2;j++)cyl(r+.025,.07,BD,0,y,.4-(bl-.1)*j/(q.cmp*2),t,"z");/* stiffening rings */
 for(j=0;j<q.cmp;j++){var mz=.45-bl*(j+.5)/q.cmp;cyl(.26,.14,0x8d9296,0,y+r+.04,mz,t);B(.12,.05,.3,0x3a3d40,.2,y+r+.12,mz)}
 B(.5,.05,bl*.86,0x7b8085,0,y+r+.02,zc);/* walkway */B(.05,r*2+.2,.5,0x9aa0a4,r+.02,y,-L+1.1);
 [-1,1].forEach(function(s){B(.14,.24,L-2.2,FR,s*.5,.98,-L/2-.6);B(.05,.4,L*.36,0xc9ced2,s*1.12,.75,-L*.5);cyl(.17,L*.42,0x2f9d4a,s*1.02,1.12,-L*.52,t,"z");
  [0,1].forEach(function(n){var z=-(L-1.5)+(n?-.62:.62);cyl(.5,.28,0x1c1c1c,s*1.02,.5,z,t,"x");cyl(.5,.28,0x1c1c1c,s*.68,.5,z,t,"x");cyl(.25,.3,0xb8b8b8,s*1.03,.5,z,t,"x")});B(.42,.05,2.5,0x2a2a2a,s*.95,1.08,-(L-1.5));B(.16,.14,.05,0xc0262a,s*.95,.85,-L-.06)});
 B(2.3,.18,.12,0xd5d9dc,0,.62,-L);B(.6,.5,.7,0x2a6aaa,.75,.72,-L*.5+1.6);for(j=0;j<q.cmp;j++)cyl(.09,.22,0xc0392b,-.35+j*.24,.72,-L+.9,t);
 B(.36,.36,.03,0xf2a900,0,y-.1,-L+.02+(b1-L)).rotation.z=.785;
 t.position.z=hitchZ(f);g.add(t);g.trlM=t}

