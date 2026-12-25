/* Diesel rigs, car haulers, tow trucks, and how a new truck gets home. Loaded after coopfix.js.
   State lives on the fleet entries, so it saves and syncs in co-op like everything else:
   f.on = uid of the truck carrying or towing this one, or "ship" while it's being delivered (arrives on day f.sd)
   f.tow = uid of the truck this wrecker is pulling · f.trl.cars = [uid,...] on a car hauler, front spot first
   f.left = 1: left at a dealer when its driver drove a new truck home. */
/* ---------- models ---------- */
function rigModel(k,col){var t=TRUCKS[k],M=t.m,g=new T.Group(),L=M.L,W=M.W,hv=M.b==="semi"||M.hv,r=hv?.52:.46,pm=[],pm2=[],dk=darker(col),CH=0xcfd3d6,BK=0x1c1c1c,GL=0xa9d4ea,s,i;
 g.pm=pm;g.pm2=pm2;g.reels=[];g.tankM=[];function B(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)}function P(w,h,d,x,y,z){var m=B(w,h,d,col,x,y,z);pm.push(m);return m}function P2(w,h,d,x,y,z){var m=B(w,h,d,dk,x,y,z);pm2.push(m);return m}
 var ax=hv?[L/2-1,-L/2+1,-L/2+2.15]:[L/2-.95,-L/2+1.25];ax.forEach(function(z,n){[-1,1].forEach(function(q){cyl(r,.3,BK,q*(W/2-.17),r,z,g,"x");cyl(r*.5,.32,0xb8b8b8,q*(W/2-.16),r,z,g,"x");if(n)cyl(r,.3,BK,q*(W/2-.52),r,z,g,"x")})});
 B(W*.45,.26,L*.95,0x2a2a2a,0,r+.16,-.05);var hz=L/2-M.hood/2,ck=L/2-M.hood-M.cab/2,y0=r+(hv?.35:.2),hh=hv?1:.68;
 P(W*(hv?.74:.94),hh,M.hood,0,y0+hh/2,hz);[-1,1].forEach(function(q){if(hv)P2(.42,.5,1.5,q*(W/2-.22),r+.42,L/2-1);B(.3,.2,.06,0xfff3c4,q*W*(hv?.42:.34),r+.55,L/2+.02);B(.12,.12,.06,0xffa020,q*(W/2-.08),r+.35,L/2+.02);B(.08,.42,.14,BK,q*(W/2+.16),y0+hh+.45,L/2-M.hood-.05)});
 B(W+.04,.3,.2,CH,0,r+.05,L/2);var gw=W*(hv?.6:.72);B(gw,hh*.8,.05,M.gr==="cross"?CH:BK,0,y0+hh*.48,L/2+.01);
 if(M.gr==="cross"){B(gw*.96,.08,.08,BK,0,y0+hh*.5,L/2+.03);B(.08,hh*.76,.08,BK,0,y0+hh*.5,L/2+.03)}else if(M.gr==="crate")for(i=-2;i<3;i++)B(.04,hh*.76,.07,CH,i*gw/5.4,y0+hh*.5,L/2+.02);else{for(i=0;i<4;i++)B(gw*.94,.04,.07,CH,0,y0+hh*(.2+i*.19),L/2+.02);if(M.gr==="tok")B(.2,.13,.09,0xb02a2a,0,y0+hh*.6,L/2+.04)}
 var ch=hv?1.75:1.42;P(W*(hv?.92:.96),ch,M.cab,0,y0+ch/2,ck);B(W*.78,ch*.36,.05,GL,0,y0+ch*.76,ck+M.cab/2+.01);[-1,1].forEach(function(q){B(.05,ch*.34,M.cab*(M.crew?.72:.56),GL,q*(W*(hv?.46:.48)+.01),y0+ch*.76,ck);B(.03,.06,.2,CH,q*(W*.47+.02),y0+ch*.48,ck-.3)});
 P2(W*(hv?.93:.97),.16,M.cab+.02,0,y0+.36,ck);if(hv)for(i=-2;i<3;i++)B(.12,.07,.12,0xffa020,i*.36,y0+ch+.03,ck+M.cab/2-.15);
 var bk=ck-M.cab/2;if(M.slp){P(W*.94,2.1,M.slp,0,y0+1.05,bk-M.slp/2);[-1,1].forEach(function(q){B(.05,.35,.5,GL,q*(W*.47+.01),y0+1.35,bk-M.slp/2)});P2(W*.95,.16,M.slp,0,y0+.36,bk-M.slp/2);bk-=M.slp}
 if(hv)[-1,1].forEach(function(q){cyl(.09,2.3,CH,q*(W*.42),y0+1.3,bk-.12,g);cyl(.3,1.15,CH,q*(W/2-.32),r+.12,ck-.1,g,"z")});
 if(M.b==="semi"){fifthWheel(g,-L/2+1.575,r);B(.5,.14,.3,0x2a2a2a,0,r+.12,-L/2-.12);B(W*.9,.05,.9,0x9aa0a4,0,r+.36,bk-.7);[-1,1].forEach(function(q){B(.5,.05,2.4,BK,q*(W/2-.3),r*2+.06,-L/2+1.55);B(.16,.14,.05,0xc0262a,q*.5,r+.25,-L/2-.02)})}
 else{var bl=bk+L/2,bz=(bk-L/2)/2,yb=r+.62;/* wrecker body: side lockers, boom, winch, light bar and a wheel lift */
  [-1,1].forEach(function(q){P(.5,.72,bl,q*(W/2-.25),yb+.1,bz);for(i=0;i<3;i++)B(.02,.5,.03,0x444444,q*(W/2+.005),yb+.1,bk-(i+1)*bl/4);B(.14,.14,.05,0xc0262a,q*(W/2-.15),yb+.1,-L/2-.01)});B(W-1,.1,bl,0x6a6e74,0,yb,bz);
  var bm=B(.34,.34,bl*1.02,0xf2a900,0,yb+.95,bz-.25);bm.rotation.x=.2;B(.6,.7,.5,0x3a3a3a,0,yb+.4,bk-.5);cyl(.2,.7,0x7a7a7a,0,yb+.75,bk-.55,g,"x");B(.05,.9,.05,0x222222,0,yb+.75,-L/2-.38);B(W*.62,.14,.16,0xff9a20,0,y0+ch+.1,ck-.2);
  B(.16,.16,1.1,0x444444,0,r+.05,-L/2-.4);B(1.5,.14,.16,0x444444,0,r+.02,-L/2-.9)}
 return g}
var TMH=truckModel;truckModel=function(k,col,sk){var t=TRUCKS[k];return t&&(t.m.b==="semi"||t.m.b==="wreck")?rigModel(k,col):TMH(k,col,sk)};

