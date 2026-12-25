/* Extra visual detail for the work trucks. Pure data: truckDetail(id, truck) returns {hide:[[w,h,d,x,y,z]], parts:[...]}.
   It only reads the truck's model sizes and never changes the truck. parts use the same format as the cars.
   Parts tagged "tank" belong to the factory tanks and reels: show them only while the factory tanks are fitted. */
(function(root){
const CH='#cfd3d6',BK='#1c1c1c',RB='#2b2d30',DG='#4a4e52',ST='#9aa0a4',GL='#a9d4ea',GD='#86b7d1',AM='#ffa020',RD='#c0262a',WH='#fff3c4',LT='#d5d8da',P='paint',D='paintDark',WD='#7a5534',WK='#4a3520';
function truckDetail(id,t){
const M=t.m,L=M.L,W=M.W,hide=[],parts=[],F=L/2,X=W/2;let tag='trim';
const n4=v=>Math.round(v*1e4)/1e4,both=f=>{f(1);f(-1);};
const B=(c,w,h,d,x,y,z,rx=0,ry=0,rz=0)=>parts.push({s:'box',w:n4(w),h:n4(h),d:n4(d),c,x:n4(x),y:n4(y),z:n4(z),rx:n4(rx),ry:n4(ry),rz:n4(rz),tag});
const C=(c,r,len,axis,x,y,z)=>parts.push({s:'cyl',r:n4(r),len:n4(len),axis,c,x:n4(x),y:n4(y),z:n4(z),rx:0,ry:0,rz:0,tag});
const beam=(c,w,h,a,b)=>{const d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d);B(c,w,h,l,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,Math.atan2(-d[1],d[2]),Math.asin(d[0]/l));};
/* a panel leaning back from (z0,y0) at the bottom to (z1,y1) at the top; f0,f1 = the part of its height to use, x = sideways shift */
const lean=(c,w,z0,y0,z1,y1,th,off=0,f0=0,f1=1,x=0)=>{const dy=y1-y0,dz=z1-z0,l=Math.hypot(dy,dz),a=Math.atan2(dz,dy),f=(f0+f1)/2,o=off-th/2;B(c,w,l*(f1-f0),th,x,y0+dy*f-Math.sin(a)*o,z0+dz*f+Math.cos(a)*o,a);};
const arch=(c,zc,yc,R,x0,x1,th,n,a0)=>both(s=>{for(let i=0;i<n;i++){const A=Math.PI-2*a0,a=a0+A*(i+.5)/n,q=R+th/2;B(c,x1-x0,th,2*(R+th)*Math.sin(A/n/2)+.004,s*(x0+x1)/2,yc+q*Math.sin(a),zc+q*Math.cos(a),Math.PI/2-a);}});
const wheel=(z,r,deep,lugs=4)=>both(s=>{const c=(col,q,e)=>C(col,q,.32+2*e,'x',s*(X-.148),r,z);c(BK,r,0);c(deep?ST:CH,r*.64,.004);c(deep?'#3c4043':'#7d8387',r*.52,.006);c(ST,r*.40,.008);c(CH,r*.17,.017);
 for(let i=0;i<lugs;i++){const a=i/lugs*2*Math.PI+.3;B('#5b6064',.024,.032,.032,s*(X+.010),r+r*.29*Math.sin(a),z+r*.29*Math.cos(a),a);}});
const well=(z,r,flare,a0=.12)=>{arch(BK,z,r,r+.004,X-.2,X+.006,.05,5,a0);if(flare)arch(flare,z,r,r+.05,X-.1,X+.03,.045,6,a0);};
const flap=(z,r)=>both(s=>{B(BK,.34,r*.95,.025,s*(X-.2),r*.98,z);B(ST,.34,.03,.03,s*(X-.2),r*.55,z);});
const axle=(z,r)=>{C(DG,.06,W-.5,'x',0,r,z);C(DG,.15,.24,'x',0,r,z);};
const plateR=(y,z,x=0)=>{B('#e9ecee',.32,.16,.015,x,y,z);B('#3b6ea5',.24,.05,.018,x,y,z);};
const tail=(x,y,z,h)=>{B(DG,.15,h+.03,.03,x,y,z+.004);B(RD,.13,h*.55,.03,x,y+h*.2,z);B(AM,.13,h*.2,.03,x,y-h*.19,z);B('#f2f4f5',.13,h*.18,.03,x,y-h*.4,z);};
const roofLamps=(y,z,n=5)=>{for(let i=0;i<n;i++)B(AM,.11,.035,.07,(i-(n-1)/2)*W*.19,y,z);};
const mirror=(y,z,h,out)=>both(s=>{B('#c4d6e0',.06,h*.82,.012,s*out,y,z-.076);beam(CH,.022,.022,[s*(X-.05),y-h*.42,z+.02],[s*out,y-h*.42,z]);beam(CH,.022,.022,[s*(X-.05),y+h*.42,z-.02],[s*out,y+h*.42,z]);});
const handle=(y,z,x=X)=>both(s=>{B(DG,.012,.075,.19,s*(x+.006),y,z);B(CH,.024,.03,.15,s*(x+.012),y+.008,z);});
const seam=(y0,y1,z,x=X)=>both(s=>B('#26282b',.012,y1-y0,.018,s*(x+.004),(y0+y1)/2,z));
const trim=(c,y,h,z0,z1,x=X)=>both(s=>B(c,.022,h,z1-z0,s*(x+.005),y,(z0+z1)/2));
const tankFit=(gal,x,y,z,ax)=>{if(!gal)return;const r=gal>=300?.6:gal>=200?.52:.4,l=gal>=300?2.1:gal>=200?1.7:1.1;tag='tank';
 for(const s of[-1,1]){const o=s*l*.35;C(ST,r+.012,.05,ax,ax==='x'?x+o:x,y+r,ax==='x'?z:z+o);const e=s*(l/2+.004);C('#dcd9cb',r*.82,.03,ax,ax==='x'?x+e:x,y+r,ax==='x'?z:z+e);}
 C(BK,.15,.07,'y',x,y+r*2+.012,z);
 for(let i=0;i<2;i++)ax==='z'?B('#8a8f86',.14,.012,.012,x,y+r*(.8+i*.4),z+l/2+.02):B('#8a8f86',.012,.012,.14,x+l/2+.02,y+r*(.8+i*.4),z);
 ax==='z'?C('#3b6ea5',.05,.08,'z',x,y+.14,z-l/2-.03):C('#3b6ea5',.05,.08,'z',x,y+.12,z-r-.02);tag='trim';};
const reelFit=(x,y,z)=>{tag='reel';for(const s of[-1,1])C('#8e2a20',.285,.02,'x',x+s*.165,y+.26,z);for(const o of[-.07,.07])C('#2f9d4a',.268,.10,'x',x+o,y+.26,z);C(ST,.05,.40,'x',x,y+.26,z);B(DG,.40,.05,.30,x,y+.015,z);B(ST,.05,.04,.10,x+.205,y+.26,z+.09);tag='trim';};
const panels=(x,z0,z1,y0,y1,zc,R,c=P)=>both(s=>{for(const[a,b]of[[z0,zc-R*.68],[zc+R*.68,z1]])if(b-a>.06)B(c,.06,y1-y0,b-a,s*(x-.03),(y0+y1)/2,(a+b)/2);});

if(M.b==='semi'||M.b==='wreck')rig();else{
const r=M.dual?.46:.42,cabo=M.b==='cabover',fz=cabo?F-.9:F-.85,rz=-F+(M.b==='stake'||cabo?1.6:1.2);
wheel(fz,r,0);wheel(rz,r,M.dual,M.dual?5:4);axle(rz,r);axle(fz,r);C(DG,.045,fz-rz-.2,'z',0,r+.02,(fz+rz)/2);
/* bumpers */
const bump=()=>{B(BK,W*.94,.045,.02,0,r+.12,F+.066);both(s=>{B(CH,.06,.25,.03,s*W*.24,r+.13,F+.062);B(DG,.07,.05,.05,s*W*.36,r+.0,F+.02);});B(RB,W*.86,.13,.05,0,r-.03,F-.04);
 B(BK,W*.62,.012,.13,0,r+.206,-F+.05);B(BK,.13,.10,.10,0,r+.02,-F+.04);C(CH,.035,.06,'y',0,r+.095,-F+.03);};
bump();
if(cabo)cabover();else if(M.b==='van')van();else if(M.b==='jeep')jeep();else conv();

function lampsFront(y,xf,w,h){both(s=>{B(CH,w+.05,h+.05,.05,s*xf,y,F+.018);for(const i of[-.6,.6])B('#e6d9a4',.012,h*.86,.012,s*xf+i*w*.27,y,F+.052);});}

function conv(){
 const hr=F-M.hood,cb=hr-M.cab/2,b0=hr-M.cab,bl=b0+F,bz=(b0-F)/2,uf=cb-.05+M.cab*.43,ub=cb-.05-M.cab*.43,g=M.gr;
 /* a windshield that leans back, instead of the flat pane */
 hide.push([W*.84,.5,.05,0,r+1.42,hr-.04]);
 const z0=hr-.005,y0=r+1.05,z1=uf+.012,y1=r+1.745,sl=(c,w,th,o,a,b,x)=>lean(c,w,z0,y0,z1,y1,th,o,a,b,x);
 sl(P,W*.94,.15,0);sl(BK,W*.875,.02,.008,.07,.93);sl(GL,W*.84,.02,.014,.10,.90);sl(GD,W*.84,.02,.017,.80,.90);
 for(const x of[-W*.22,W*.14]){const f=q=>[z0+(z1-z0)*q,y0+(y1-y0)*q],a=f(.11),b=f(.42);beam(BK,.018,.018,[x+.24,a[1]+.012,a[0]+.03],[x-.16,b[1]+.012,b[0]+.03]);}
 B(BK,W*.8,.07,.02,0,r+.98,hr+.004);
 /* hood */
 B('#26282b',W*.95,.012,.02,0,r+.911,hr+.03);B(P,W*.42,.03,M.hood*.84,0,r+.918,F-M.hood*.52);both(s=>{B(D,.02,.018,M.hood*.92,s*W*.37,r+.915,F-M.hood*.5);B('#26282b',.012,.014,M.hood*.92,s*W*.43,r+.911,F-M.hood*.5);});
 B(CH,W*.93,.03,.03,0,r+.905,F-.005);
 
 /* grille and lamps */
 if(g!=='cross'){B(CH,W*.75,.035,.05,0,r+.835,F+.022);B(CH,W*.75,.035,.05,0,r+.405,F+.022);both(s=>B(CH,.03,.44,.05,s*W*.165*(1),r+.62,F+.012));}
 if(!g){for(let i=0;i<4;i++)B(DG,W*.7,.014,.05,0,r+.47+i*.095,F+.014);}
 if(g==='crate')for(let i=0;i<3;i++)B(CH,W*.44,.016,.05,0,r+.50+i*.095+(i>1?.02:0),F+.014);
 if(g==='cross'){B(CH,W*.66,.04,.06,0,r+1.03,F+.004);for(let i=0;i<5;i++)B(DG,W*.56,.014,.03,0,r+.47+i*.11,F+.032);}
 if(g==='tok')for(let i=0;i<7;i++)B(DG,.014,.36,.05,(i-3)*W*.09,r+.62,F+.02);
 if(g==='crate')both(s=>{B(CH,.34,.30,.04,s*W*.36,r+.67,F+.018);B(BK,.012,.26,.012,s*W*.36,r+.67,F+.052);});else lampsFront(r+.68,W*.34,.34,.2);
 both(s=>{B(AM,.26,.05,.03,s*W*.34,r+.46,F+.016);B(AM,.02,.07,.16,s*(W*.48+.005),r+.62,F-.12);B(RD,.02,.05,.10,s*(X+.002),r+.36,-F+.2);});
 /* front fenders, rockers and moldings */
 well(fz,r,P);trim(RB,r+.43,.06,b0,Math.min(hr,fz-r-.1));B(D,W*.98,.10,M.cab-.1,0,r+.21,cb-.03);both(s=>B(BK,.16,.04,M.cab*.86,s*(X-.03),r+.17,cb-.06));
 trim(D,r+1.02,.03,b0+.02,hr-.01);
 /* cab: doors, handles, window frames, roof */
 const zf=cb+M.cab*.24,zq=cb-M.cab*.2,gx=W*.47;
 seam(r+.3,r+1.04,hr-.05);seam(r+.3,r+1.04,b0+.10);handle(r+.94,cb+.13);handle(r+.94,b0+.26);
 both(s=>{const gz=[[zf,M.cab*.36],[zq,M.cab*.32]];for(const[z,d]of gz){B(BK,.03,.035,d+.05,s*(gx+.012),r+1.18,z);B(BK,.03,.03,d+.05,s*(gx+.012),r+1.66,z);for(const e of[-1,1])B(BK,.03,.50,.025,s*(gx+.012),r+1.42,z+e*(d/2+.012));}
  B(BK,.034,.47,.018,s*(gx+.014),r+1.42,zf+M.cab*.10);B(CH,.03,.025,M.cab*.86,s*(gx+.012),r+1.725,cb-.05);});
 B(P,W*.80,.03,M.cab*.72,0,r+1.76,cb-.05);both(s=>B(D,.03,.018,M.cab*.72,s*W*.25,r+1.772,cb-.05));
 B(BK,W*.70,.44,.02,0,r+1.42,ub-.004);B(GL,W*.66,.38,.02,0,r+1.42,ub-.01);for(const x of[-W*.12,W*.12])B(BK,.025,.38,.02,x,r+1.42,ub-.016);
 mirror(r+1.45,F-M.hood-.1,.3,X+.14);
 if(M.dual)roofLamps(r+1.772,uf-.07);
 beam(BK,.012,.012,[W*.41,r+.91,hr+.14],[W*.43,r+1.74,hr+.02]);
 C(DG,.05,.5,'z',W*.30,r-.02,-F+.32);C(BK,.038,.505,'z',W*.30,r-.02,-F+.32);C(DG,.13,.7,'z',-W*.26,r+.02,cb-.2);
 if(M.b==='pickup')pickup();else if(M.b==='util')util();else stake();

 function pickup(){const x=W*.47+.04;
  panels(x,-F+.1,b0,r+.26,r+.56,rz,r+.07);well(rz,r,P);
  trim(RB,r+.43,.06,rz+r+.12,b0-.02,x);trim(D,r+.98,.025,-F+.06,b0-.02,x);
  both(s=>{B(BK,.10,.03,bl,s*W*.47,r+1.085,bz);for(let i=0;i<3;i++)C(CH,.022,.03,'y',s*W*.47,r+1.10,b0-.25-i*(bl-.5)/2);tail(s*W*.455,r+.82,-F-.004,.42);});
  B(BK,W*.86,.03,.09,0,r+1.085,-F+.04);B(D,W*.70,.30,.015,0,r+.80,-F-.002);B(P,W*.64,.24,.018,0,r+.80,-F-.006);B(DG,.24,.07,.02,0,r+.98,-F-.004);B(CH,.18,.03,.025,0,r+.985,-F-.008);plateR(r+.38,-F+.0);
  both(s=>B('#26282b',.016,.50,.02,s*W*.40,r+.8,-F-.002));B(DG,W*.60,.10,.05,0,r+.38,-F+.04);
  for(let i=0;i<7;i++)B('#3d4043',.05,.014,bl*.92,(i-3)*W*.125,r+.546,bz);
  B('#26282b',.012,.19,.19,-(x+.002),r+.82,b0-.32);B(P,.016,.165,.165,-(x+.004),r+.82,b0-.32);B(CH,.02,.02,.05,-(x+.006),r+.82,b0-.26);
  if(M.box){const z=b0-.3;B('#dfe2e4',W*.95,.03,.47,0,r+1.395,z);B(DG,W*.95,.012,.46,0,r+1.374,z);for(let i=-3;i<4;i++)B(ST,.03,.012,.42,i*W*.13,r+1.412,z);both(s=>{B(DG,.14,.09,.02,s*W*.28,r+1.26,z-.23);B(CH,.09,.03,.025,s*W*.28,r+1.27,z-.236);});}}

 function util(){const cw=.55,nd=bl>2.6?3:2,cy=r+.98;
  panels(X,-F+.1,b0,r+.26,r+.54,rz,r+.07);well(rz,r,P);
  both(s=>{const x=s*(X-cw/2);B(LT,cw+.02,.03,bl,x,r+1.44,bz);for(let i=0;i<3;i++)B(ST,cw*.86,.01,.03,x,r+1.457,b0-(i+.5)*bl/3);
   for(let j=0;j<nd;j++){const zc=b0-(j+.5)*bl/nd,w=bl/nd-.09;B(D,.012,.76,w,s*(X+.002),cy,zc);B(P,.016,.72,w-.045,s*(X+.004),cy,zc);B(DG,.02,.13,.13,s*(X+.008),r+1.2,zc);C(CH,.03,.04,'x',s*(X+.012),r+1.2,zc);B(CH,.02,.025,.14,s*(X+.022),r+1.2,zc);}
   B(P,cw*.86,.72,.015,x,cy,-F-.004);tail(s*(X-.11),r+.80,-F-.012,.34);C(RD,.035,.02,'z',s*(X-.40),r+1.32,-F-.012);
   for(const z of[b0-.12,-F+.12])B(ST,.05,.10,.05,s*(X-cw+.05),r+1.50,z);B(ST,.045,.04,bl-.2,s*(X-cw+.05),r+1.56,bz);});
  B(BK,W-cw*2,.03,.08,0,r+.96,-F+.03);B(DG,.20,.06,.02,0,r+.86,-F-.006);B(CH,.15,.028,.025,0,r+.865,-F-.01);plateR(r+.40,-F+.0);B(DG,W*.60,.12,.05,0,r+.38,-F+.04);
  for(let i=0;i<5;i++)B('#3d4043',.04,.012,bl*.94,(i-2)*(W-cw*2)*.19,r+.645,bz);
  both(s=>B('#ffffff',.02,.05,.10,s*(X+.002),r+.36,b0-.12));flap(rz-r-.12,r);
  if(t.tanks.length){tankFit(t.tanks[0],0,r+.95,bz+.15,'z');reelFit(0,r+.95,-F+.45);tag='tank';both(s=>{B(DG,.08,.32,.08,s*(X-cw-.12),r+.79,bz+.55);B(DG,.08,.32,.08,s*(X-cw-.12),r+.79,bz-.25);});B(DG,W-cw*2-.1,.05,Math.min(bl-.7,1.9),0,r+.935,bz+.15);B(DG,.44,.30,.34,0,r+.79,-F+.45);tag='trim';}}

 function stake(){
  for(let i=0;i<9;i++)B(i%2?'#6b4a2e':'#86603c',W/9-.012,.012,bl*.99,(i-4)*W/9,r+.775,bz);both(s=>{B(DG,.05,.16,bl+.01,s*(X-.005),r+.70,bz);
   for(const y of[r+.93,r+1.12])B('#6b4a2e',.045,.09,bl,s*(X-.04),y,bz);for(let q=0;q<5;q++)for(const y of[r+1.3])B(ST,.02,.025,.025,s*(X-.006),y,b0-.1-q*(bl-.2)/4);
   for(let i=0;i<4;i++)B(i%2?'#f2f4f5':RD,.02,.05,.22,s*(X+.018),r+.70,b0-.4-i*(bl-.8)/3);
   B(D,.012,.39,1.42,s*(X-.048),r+.32,b0-1.1);B(LT,.016,.35,.68,s*(X-.046),r+.32,b0-.75);B(LT,.016,.35,.68,s*(X-.046),r+.32,b0-1.45);for(const z of[b0-.75,b0-1.45]){B(DG,.02,.10,.12,s*(X-.040),r+.40,z);B(CH,.02,.03,.10,s*(X-.030),r+.40,z);}
   tail(s*(X-.12),r+.56,-F+.0,.26);B(WK,.07,.60,.07,s*X*.62,r+1.05,b0-.07);});
  /* headboard behind the cab */
  for(const y of[r+.95,r+1.15,r+1.35])B('#6b4a2e',W*.94,.12,.04,0,y,b0-.06);B(DG,W*.96,.05,.06,0,r+1.44,b0-.06);
  B(DG,W,.14,.05,0,r+.70,-F+.02);B(RD,.10,.05,.02,0,r+.72,-F-.008);both(s=>B(RD,.10,.05,.02,s*.2,r+.72,-F-.008));plateR(r+.42,-F+.0);
  arch(BK,rz,r,r+.03,X-.62,X-.005,.03,7,.35);flap(rz-r-.14,r);
  const zt=bz+.6;tankFit(t.tanks[0],-.48,r+.8,zt,'z');tankFit(t.tanks[1],.55,r+.8,bz+.4,'z');if(t.tanks.length)for(const x of[-.5,.5]){reelFit(x,r+1.05,-F+.4);tag='tank';B(DG,.40,.26,.30,x,r+.92,-F+.4);tag='trim';}}
}

function van(){
 const hr=F-M.hood,bl=L-M.hood,bz=-F+bl/2,top=r+M.H-.33,zs=hr+.36;
 hide.push([W*.86,.55,.05,0,r+1.45,hr-.01]);
 const sl=(c,w,th,o,a=0,b=1,x=0)=>lean(c,w,zs,r+.99,hr-.01,r+1.78,th,o,a,b,x);
 sl(P,W*.985,.31,0);sl(BK,W*.90,.02,.008,.05,.93);sl(GL,W*.86,.02,.014,.08,.90);sl(GD,W*.86,.02,.017,.80,.90);
 for(const x of[-W*.22,W*.14])beam(BK,.018,.018,[x+.24,r+1.08,zs-.0],[x-.18,r+1.33,zs-.11]);
 both(s=>{B(GL,.016,.26,.16,s*(W*.4925+.004),r+1.30,hr+.07);B(BK,.012,.30,.20,s*(W*.4925+.001),r+1.30,hr+.07);});
 B('#26282b',W*.98,.012,.02,0,r+1.004,zs+.04);both(s=>B('#26282b',.012,.012,M.hood*.6,s*W*.42,r+1.002,F-M.hood*.32));B(P,W*.5,.025,M.hood*.5,0,r+1.008,F-.29);
 B(CH,W*.74,.03,.04,0,r+.77,F+.01);B(CH,W*.74,.03,.04,0,r+.43,F+.01);for(let i=0;i<5;i++)B(ST,W*.68,.014,.04,0,r+.49+i*.055,F+.022);
 both(s=>{B(CH,.34,.22,.05,s*W*.33,r+.62,F+.012);B('#e6d9a4',.012,.15,.012,s*W*.33,r+.62,F+.047);B(AM,.30,.06,.04,s*W*.33,r+.46,F+.012);B(AM,.02,.07,.16,s*(X+.004),r+.62,F-.12);});
 well(fz,r,P);well(rz,r,P);
 const gz=hr-.5;both(s=>{const x=s*(X+.018);B(BK,.03,.03,.86,x,r+1.19,gz);B(BK,.03,.03,.86,x,r+1.71,gz);for(const e of[-.415,.415])B(BK,.03,.54,.025,x,r+1.45,gz+e);B(BK,.034,.5,.018,s*(X+.02),r+1.45,gz+.2);});
 seam(r+.2,r+1.8,hr-.04);seam(r+.2,r+1.8,hr-1.02);handle(r+1.02,hr-.88);
 trim(RB,r+.42,.06,rz+r+.12,fz-r-.12);trim(RB,r+.42,.06,-F+.05,rz-r-.12);both(s=>B(BK,.14,.04,1.0,s*(X-.03),r+.09,hr-.55));
 /* sliding door on the right, stamped side panels, roof ribs */
 const p0=hr-1.12,p1=-F+.12,np=3,pw=(p0-p1)/np;both(s=>{for(let i=0;i<np;i++){const z=p0-(i+.5)*pw;B(D,.012,.62,pw-.10,s*(X+.001),r+1.38,z);B(P,.016,.57,pw-.15,s*(X+.003),r+1.38,z);}});
 B('#26282b',.02,.03,pw*1.9,-(X+.006),r+1.00,p0-pw*1.05);B(CH,.024,.03,.15,-(X+.012),r+1.10,p0-.05);B('#26282b',.012,1.6,.018,-(X+.004),r+1.0,p0-pw);
 for(let i=0;i<6;i++)B(P,W*.90,.025,.07,0,top+.008,hr-.35-i*(bl-.7)/5);both(s=>B(CH,.03,.025,bl-.04,s*(X-.005),top-.04,bz));
 B('#26282b',.012,.19,.19,X+.002,r+.72,rz-.62);B(P,.016,.165,.165,X+.004,r+.72,rz-.62);
 /* rear doors */
 both(s=>{B(BK,W*.36,.52,.02,s*W*.23,r+1.42,-F-.002);B(GL,W*.32,.46,.02,s*W*.23,r+1.42,-F-.008);B(D,W*.36,.44,.012,s*W*.23,r+.70,-F-.001);B(P,W*.32,.39,.014,s*W*.23,r+.70,-F-.004);tail(s*(X-.09),r+.86,-F-.006,.44);for(const y of[r+.42,r+1.0,r+1.7])B(CH,.05,.07,.025,s*W*.455,y,-F-.006);});
 B(CH,.03,.18,.03,.05,r+1.04,-F-.014);plateR(r+.36,-F-.006,-.0);mirror(r+1.35,F-M.hood-.2,.3,X+.12);
 beam(BK,.012,.012,[W*.44,r+1.0,F-.4],[W*.45,r+1.75,F-.55]);C(DG,.05,.5,'z',W*.30,r-.02,-F+.3);C(BK,.038,.505,'z',W*.30,r-.02,-F+.3);flap(rz-r-.12,r);
}

function jeep(){
 const hd=1.25,hz=F-hd/2,tl=M.bed?2.1:L-hd-.2,tz=F-hd-tl/2,hr=F-hd,hx=W*.41,back=tz-tl/2;
 hide.push([W*.86,.45,.05,0,r+1.42,hr-.02]);
 both(s=>{const q=z=>z;/* fender flares */arch('#222222',fz,r,r+.07,X-.32,X+.02,.05,7,.25);arch('#222222',rz,r,r+.07,X-.28,X+.02,.05,7,.25);
  B('#222222',.12,.05,rz<fz?fz-rz-2*r-.3:0,s*(X-.03),r+.20,(fz+rz)/2);
  B(BK,.03,.10,.07,s*(hx+.005),r+.97,hz+.32);B(CH,.034,.03,.05,s*(hx+.008),r+1.0,hz+.32);B(BK,.03,.10,.07,s*(hx+.005),r+.97,hz-.36);
  for(let i=0;i<4;i++)B('#26282b',.012,.02,.20,s*(hx+.003),r+.78+i*.045,hr+.22);
  C(CH,.135,.05,'z',s*W*.34,r+.82,F+.022);C(AM,.05,.05,'z',s*W*.34,r+.60,F+.022);B(AM,.06,.04,.10,s*(X-.06),r+.775,F-.05);
  B(P,.05,.62,.05,s*W*.455,r+1.42,hr-.035);B('#26282b',.024,.07,.05,s*(W*.455+.02),r+1.16,hr-.0);
  B(DG,.03,.05,.07,s*(X+.008),r+.95,hr-.10);B(DG,.03,.05,.07,s*(X+.008),r+.66,hr-.10);
  tail(s*(X-.10),r+.80,-F-.004,.26);
  /* mirrors on the doors */
  B(BK,.06,.16,.10,s*(X+.015),r+1.34,hr-.12);B('#c4d6e0',.045,.13,.012,s*(X+.015),r+1.34,hr-.176);beam(BK,.025,.025,[s*(X-.02),r+1.18,hr-.12],[s*(X+.015),r+1.27,hr-.12]);
  beam(ST,.03,.03,[s*W*.2,r+.44,F+.02],[s*W*.2,r+.28,F+.09]);});
 B(P,W*.90,.05,.05,0,r+1.73,hr-.035);B(BK,W*.86,.56,.02,0,r+1.42,hr-.028);B(GL,W*.82,.50,.02,0,r+1.42,hr-.018);B(BK,.03,.50,.024,0,r+1.42,hr-.014);
 for(const x of[-W*.2,W*.2])beam(BK,.018,.018,[x+.16,r+1.19,hr+.0],[x-.12,r+1.33,hr+.0]);
 B(P,W*.36,.03,hd*.86,0,r+1.03,hz);B('#26282b',W*.82,.012,.02,0,r+1.022,hr+.05);both(s=>C(BK,.03,.03,'y',s*.2,r+1.05,F-.18));
 B(CH,W*.60,.03,.03,0,r+1.01,F+.004);for(let i=0;i<4;i++)B(BK,W*.24,.012,.03,0,r+1.048,hr+.14+i*.05);
 /* winch, plate, doors and soft top */
 C(ST,.06,.34,'x',0,r+.41,F+.02);C('#6a6e74',.07,.14,'x',0,r+.41,F+.02);B(DG,.50,.03,.12,0,r+.34,F+.02);
 const df=hr-.08,dr=M.bed?tz-.02:back+.75;seam(r+.56,r+1.13,df);seam(r+.56,r+1.13,dr);if(M.bed)seam(r+.56,r+1.13,back+.12);handle(r+1.05,dr+.17);if(M.bed)handle(r+1.05,back+.30);
 trim(RB,r+.62,.05,back+.02,hr-.02);
 for(let i=0;i<4;i++)B('#3a3a3a',W*.98,.03,.05,0,r+1.81,tz+tl*.38-i*tl*.25);both(s=>{for(let i=0;i<4;i++)B('#3a3a3a',.03,.60,.045,s*(W*.48+.004),r+1.50,tz+tl*.38-i*tl*.25);B('#3a3a3a',.03,.04,tl*.9,s*(W*.48+.006),r+1.18,tz-.05);});
 B(BK,W*.62,.38,.02,0,r+1.48,tz-.05-tl*.45-.004);B(GL,W*.56,.32,.02,0,r+1.48,tz-.05-tl*.45-.010);
 if(M.bed){const b3=L-hd-tl,z3=-F+b3/2;both(s=>{B(BK,.10,.03,b3,s*W*.46,r+1.085,z3);B(P,.06,.28,b3-.0,s*(W*.46+.01),r+.47,z3);});B(BK,W*.84,.03,.09,0,r+1.085,-F+.04);B(D,W*.60,.28,.015,0,r+.80,-F-.002);B(P,W*.55,.23,.018,0,r+.80,-F-.006);B(CH,.18,.03,.025,0,r+.985,-F-.008);plateR(r+.38,-F+.0);well(rz,r,0);
  if(t.tanks.length){tankFit(t.tanks[0],0,r+.6,z3+.1,'x');reelFit(0,r+.6,-F+.3);}}
 else{C(BK,.37,.10,'z',0,r+.9,-F-.14);C(CH,.20,.245,'z',0,r+.9,-F-.10);C('#7d8387',.15,.25,'z',0,r+.9,-F-.10);for(let i=0;i<5;i++){const a=i*1.257+.3;B(DG,.03,.03,.255,.09*Math.cos(a),r+.9+.09*Math.sin(a),-F-.10);}plateR(r+.44,-F-.008,-.55);
  if(t.tanks.length){tankFit(t.tanks[0],0,r+.75,-F+.75,'x');reelFit(.45,r+.75,-F+.3);}}
 beam(BK,.012,.012,[W*.40,r+1.0,hr+.12],[W*.42,r+1.75,hr+.06]);C(DG,.045,.4,'z',W*.30,r-.02,-F+.25);
}

function cabover(){
 const cz=F-.85,d0=cz-.85,dl=d0+F,dz=(d0-F)/2,y0=r+1.575,y1=r+2.31,zt=F-.10;
 hide.push([W*.86,.6,.05,0,r+1.95,F+.01]);
 const sl=(c,w,th,o,a=0,b=1,x=0)=>lean(c,w,F,y0,zt,y1,th,o,a,b,x);
 sl(P,W*.98,.09,0);sl(BK,W*.93,.02,.008,.05,.93);sl(GL,W*.90,.02,.014,.08,.90);sl(GD,W*.90,.02,.017,.80,.90);
 for(const x of[-W*.28,0,W*.28])beam(BK,.018,.018,[x+.16,y0+.07,F+.015],[x-.12,y0+.30,F-.012]);
 /* face */
 B(CH,W*.64,.03,.05,0,r+.775,F+.022);B(CH,W*.64,.03,.05,0,r+.43,F+.022);for(let i=0;i<4;i++)B(ST,W*.58,.016,.05,0,r+.50+i*.07,F+.026);
 both(s=>{B(CH,.36,.27,.05,s*W*.34,r+.55,F+.014);B('#e6d9a4',.012,.17,.012,s*W*.34,r+.55,F+.058);B(P,.04,.035,.18,s*W*.30,r+1.42,F+.0);B(BK,.03,.30,.03,s*W*.45,r+1.18,F+.02);});
 B(D,W*.96,.05,.02,0,r+1.06,F+.006);B('#26282b',W*.90,.012,.02,0,r+.86,F+.004);both(s=>B('#26282b',.012,.58,.02,s*W*.45,r+1.14,F+.004));
 B(P,W*.80,.03,1.2,0,r+2.335,cz-.03);roofLamps(r+2.345,F-.20);
 /* doors, steps, grab bars, side glass frames */
 well(fz,r,P,.35);both(s=>{const x=s*(X-.001),gz=cz+.25;for(const y of[r+1.695,r+2.205])B(BK,.03,.03,.76,s*(X+.016),y,gz);for(const e of[-.365,.365])B(BK,.03,.52,.025,s*(X+.016),r+1.95,gz+e);B(BK,.034,.5,.018,s*(X+.018),r+1.95,gz+.17);
  B(ST,.03,.55,.03,s*(X+.03),r+1.82,cz-.27);B(DG,.12,.04,.40,s*(X-.02),r+.34,cz-.62);B(CH,.03,.025,1.5,s*(W*.49+.006),r+2.30,cz-.03);B(AM,.02,.06,.14,s*(X+.004),r+.62,F-.10);});
 seam(r+.42,r+2.28,cz+.70);seam(r+.42,r+2.28,cz-.20);handle(r+1.22,cz-.08);mirror(r+1.9,F-.15,.4,X+.15);
 B(BK,W*.62,.42,.02,0,r+1.98,cz-.03-.777);B(GL,W*.56,.36,.02,0,r+1.98,cz-.03-.783);
 /* deck, lockers, rear */
 both(s=>{const cl=dl*.62,z=dz+.1,x=s*(X+.006);B(DG,.05,.14,dl,s*(X-.01),r+.75,dz);for(let i=0;i<3;i++){const zc=z+cl/2-(i+.5)*cl/3;B('#8f969a',.012,.56,cl/3-.05,x,r+.35,zc);B(LT,.016,.51,cl/3-.10,s*(X+.008),r+.35,zc);B(DG,.02,.11,.13,s*(X+.012),r+.50,zc);B(CH,.024,.03,.10,s*(X+.018),r+.50,zc);}
  tail(s*(X-.12),r+.56,-F+.0,.24);B(RD,.02,.05,.14,s*(X+.012),r+.75,-F+.12);B(AM,.02,.05,.14,s*(X+.012),r+.75,d0-.12);});
 arch(BK,rz,r,r+.02,X-.62,X-.52,.03,5,.4);flap(rz-r-.14,r);B(DG,W,.12,.05,0,r+.75,-F+.02);plateR(r+.42,-F+.0);for(let i=-1;i<2;i++)B(RD,.10,.045,.02,i*.2,r+.75,-F-.008);
 for(let i=0;i<4;i++)B('#5b5e61',W*.94,.012,.03,0,r+.815,-F+.3+i*dl*.17);
 /* tall locker behind the cab */
 const lz=d0-.33;B(ST,W*.93,.03,.62,0,r+1.81,lz);both(s=>{B('#8f969a',.012,.86,.50,s*(W*.46+.003),r+1.3,lz);B(LT,.016,.80,.44,s*(W*.46+.005),r+1.3,lz);B(CH,.024,.10,.03,s*(W*.46+.012),r+1.3,lz-.15);});for(let i=0;i<5;i++)B('#b4b9bc',W*.86,.014,.02,0,r+.95+i*.16,lz-.305);B(CH,.24,.03,.03,0,r+.92,lz-.31);
 if(M.tin){let zz=d0-.7;tag='tank';t.tanks.forEach(gal=>{tag='tank';const q=gal>=400?.8:gal>=300?.72:.62,y=r+.85+q,z=zz-q;C('#dfe2e3',q+.012,.03,'x',0,y,z);both(s=>{C('#b2b7ba',q*.86,.03,'x',s*(W*.47+.004),y,z);C('#c9ccce',q*.74,.034,'x',s*(W*.47+.006),y,z);B(DG,.10,.30,.50,s*W*.40,r+.95,z);});C(ST,.19,.05,'y',0,y+q+.045,z);B('#e07b20',.02,.22,.22,W*.47+.022,y,z,Math.PI/4);C('#3b6ea5',.05,.10,'z',W*.30,r+.92,z-q*.55-.12);zz-=q*2+.12;});
  tag='tank';for(const x of[-.7,0,.7])reelFit(x,r+1.05,-F+.35);tag='tank';both(s=>B(DG,.05,.28,.05,s*.95,r+.93,-F+.35));B(DG,1.9,.05,.34,0,r+1.04,-F+.35);tag='trim';}
 else{const n=t.tanks.length;tankFit(t.tanks[0],0,r+.82,d0-1.55,'z');tankFit(t.tanks[1],-.5,r+.82,-F+1.35,'z');if(n>2)tankFit(t.tanks[2],.5,r+.82,-F+1.35,'z');for(const x of[-.7,0,.7])reelFit(x,r+1.05,-F+.35);tag='tank';B(DG,1.8,.05,.34,0,r+1.035,-F+.35);both(s=>B(DG,.05,.24,.30,s*.85,r+.92,-F+.35));tag='trim';}
}
}

/* diesel rigs and tow trucks */
function rig(){
 const semi=M.b==='semi',hv=semi||M.hv,r=hv?.52:.46,axs=hv?[F-1,-F+1,-F+2.15]:[F-.95,-F+1.25],y0=r+(hv?.35:.2),hh=hv?1:.68,ch=hv?1.75:1.42,hr=F-M.hood,ck=hr-M.cab/2,cw=W*(hv?.46:.48),hw=W*(hv?.37:.47),b0=ck-M.cab/2,bk=b0-(M.slp||0),top=y0+ch;
 axs.forEach((z,i)=>{wheel(z,r,i,semi?5:4);axle(z,r);});C(DG,.05,axs[0]-axs[1]-.4,'z',0,r+.05,(axs[0]+axs[1])/2);
 if(hv){arch(P,axs[0],r,r+.05,X-.44,X-.0,.05,7,.15);arch(BK,axs[0],r,r+.01,X-.42,X-.02,.04,5,.15);}else{well(axs[0],r,P);well(axs[1],r,P);}
 /* bumper and face */
 B(BK,W*.9,.05,.02,0,r+.05,F+.095);both(s=>{B(DG,.08,.07,.04,s*W*.30,r-.02,F+.09);C(WH,.05,.03,'z',s*W*.40,r+.02,F+.095);C(CH,.065,.02,'z',s*W*.40,r+.02,F+.094);
  B(CH,.35,.25,.05,s*W*(hv?.42:.34),r+.55,F+.014);B('#e6d9a4',.012,.17,.012,s*W*(hv?.42:.34),r+.55,F+.052);});
 const gw=W*(hv?.6:.72),gy=y0+hh*.48,gh=hh*.8;for(const e of[-1,1]){B(CH,gw+.07,.04,.05,0,gy+e*(gh/2+.015),F+.02);B(CH,.04,gh+.06,.05,e*(gw/2+.015),gy,F+.02);}
 const cols=semi?11:hv?7:9;if(M.gr!=='crate')for(let i=0;i<cols;i++)B(M.gr==='cross'?DG:ST,.014,gh*.95,.03,(i-(cols-1)/2)*gw/cols,gy,F+.026);else for(let i=0;i<5;i++)B(ST,gw*.95,.016,.03,0,gy-gh*.36+i*gh*.18,F+.03);
 /* hood */
 const ht=y0+hh;B(P,hw*1.0,.04,M.hood*.9,0,ht+.012,F-M.hood*.5);B('#26282b',hw*2,.012,.02,0,ht+.003,hr+.03);both(s=>{B(D,.02,.02,M.hood*.94,s*hw*.72,ht+.005,F-M.hood*.5);for(let i=0;i<4;i++)B('#26282b',.012,.03,.34,s*(hw+.003),y0+hh*.42+i*.06,F-M.hood*.72);B(CH,.02,.03,M.hood*.92,s*(hw+.005),y0+hh*.86,F-M.hood*.5);B(BK,.03,.09,.06,s*(hw+.008),y0+hh*.3,hr+.14);B(AM,.02,.06,.14,s*(hv?X-.0:hw+.004),r+(hv?.72:.5),F-(hv?.55:.14));});
 B(CH,hw*1.9,.035,.04,0,ht-.005,F-.0);
 /* windshield frame, visor, wipers, doors */
 const gz=ck+M.cab/2+.01,wy=y0+ch*.76;B(BK,W*.81,ch*.36+.05,.03,0,wy,gz+.002);hide.push([W*.78,ch*.36,.05,0,wy,gz]);B(GL,W*.77,ch*.36,.03,0,wy,gz+.010);if(hv)B(BK,.04,ch*.36,.03,0,wy,gz+.016);B(GD,W*.77,.06,.03,0,wy+ch*.15,gz+.012);
 for(const x of[-W*.2,W*.2])beam(BK,.018,.018,[x+.16,wy-ch*.17,gz+.035],[x-.10,wy-ch*.03,gz+.035]);
 if(hv){B(P,W*.86,.03,.20,0,top-.10,gz+.09,.35);}
 both(s=>{const x=s*(cw+.02),d=M.cab*(M.crew?.72:.56);for(const e of[-1,1]){B(BK,.034,.03,d+.04,x,wy+e*ch*.18,ck);B(BK,.034,ch*.38,.025,x,wy,ck+e*(d/2+.01));}B(BK,.038,ch*.34,.02,x,wy,ck+(M.crew?0:d*.24));B(CH,.03,.025,M.cab,s*(cw+.004),top-.02,ck);});
 seam(y0+.05,top-.12,ck+M.cab/2-.10,cw);seam(y0+.05,top-.12,ck-M.cab/2+.12,cw);if(M.crew){seam(y0+.05,top-.12,ck,cw);handle(y0+ch*.56,ck+.12,cw);}
 trim(CH,y0+.46,.025,b0+.02,hr-.02,cw);B(P,W*.74,.03,M.cab*.8,0,top+.012,ck);
 mirror(y0+hh+.45,hr-.05,.42,X+.16);both(s=>{B(D,.26,.05,.8,s*(cw-.10),y0-.02,ck);B(ST,.18,.03,.5,s*(X-.10),r+(hv?-.12:.05),ck);});
 if(!hv)roofLamps(top+.02,ck+M.cab/2-.12);
 if(hv){both(s=>{/* fuel tank straps and steps, stacks, air cleaners, horns */const tx=s*(X-.32),tz=ck-.1;for(const e of[-.38,0,.38])C(ST,.308,.05,'z',tx,r+.12,tz+e);for(const e of[-1,1])C(LT,.26,1.17,'z',tx,r+.12,tz);B(DG,.24,.03,.55,s*(X-.12),r+.40,tz);C(CH,.05,.05,'y',tx,r+.44,tz+.42);
   const sx=s*W*.42,sz=bk-.12;C('#8d9296',.115,1.05,'y',sx,y0+.95,sz);for(let i=0;i<(semi?6:3);i++)B('#5b6064',.12,.05,.02,sx,y0+.55+i*(semi?.16:.36),sz-.108);C(BK,.075,2.305,'y',sx,y0+1.3,sz);C(ST,.105,.05,'y',sx,y0+1.56,sz);C(ST,.105,.05,'y',sx,y0+.40,sz);
   C(CH,.13,.5,'y',s*(hw+.14),y0+.72,hr+.18);if(semi){C(ST,.135,.05,'y',s*(hw+.14),y0+.60,hr+.18);C(ST,.135,.05,'y',s*(hw+.14),y0+.84,hr+.18);}C(DG,.08,.10,'y',s*(hw+.14),y0+1.0,hr+.18);
   if(semi){C(CH,.03,.42,'z',s*.18,top+.07,ck+.12);C(CH,.055,.06,'z',s*.18,top+.07,ck+.34);B(DG,.04,.05,.05,s*.18,top+.03,ck+.02);}});
  if(M.slp){const sz=b0-M.slp/2;both(s=>{B('#26282b',.012,1.8,.02,s*(W*.47+.004),y0+1.05,b0-.03);B(D,.012,.55,.70,s*(W*.47+.002),y0+.72,sz-.1);B(P,.016,.50,.65,s*(W*.47+.004),y0+.72,sz-.1);B(CH,.024,.03,.10,s*(W*.47+.012),y0+.86,sz+.12);for(const e of[-1,1]){B(BK,.034,.03,.54,s*(W*.47+.02),y0+1.35+e*.185,sz);B(BK,.034,.38,.025,s*(W*.47+.02),y0+1.35,sz+e*.26);}B(CH,.02,.025,M.slp-.06,s*(W*.47+.006),y0+.46,sz);});for(let i=0;i<3;i++)B(P,W*.8,.03,.08,0,y0+2.105,b0-.3-i*.45);B(DG,.6,.5,.02,0,y0+1.3,bk-.004);}
  else{B(BK,W*.56,ch*.32,.02,0,wy,b0-.004);B(GL,W*.50,ch*.27,.02,0,wy,b0-.010);}}
 if(semi){/* air lines, deck plate, tail */
  for(const[c,x]of[['#c0392b',-.16],['#2f6db0',0],['#2a2a2a',.16]]){beam(c,.03,.03,[x,y0+.95,bk-.03],[x,y0+.42,bk-.26]);beam(c,.03,.03,[x,y0+.42,bk-.26],[x,r+.55,bk-.62]);}B(DG,.5,.10,.05,0,y0+.97,bk-.03);
  for(let i=0;i<5;i++)B('#7d8488',W*.86,.012,.03,0,r+.39,bk-.38-i*.16);both(s=>{B(DG,.10,.20,.10,s*(X-.30),r*2-.06,-F+1.575);tail(s*(X-.35),r+.25,-F-.02,.16);});flap(-F+.42,r);plateR(r+.05,-F-.03);}
 else{const bl=bk+F,bz=(bk-F)/2,yb=r+.62,x=X;/* wrecker body */
  both(s=>{for(let i=0;i<4;i++){const zc=bk-(i+.5)*bl/4,w=bl/4-.07;if(!hv)B(D,.012,.52,w,s*(X+.002),yb+.12,zc);B(P,.016,.48,w-.04,s*(X+.004),yb+.12,zc);B(DG,.02,.09,.11,s*(X+.008),yb+.27,zc);B(CH,.022,.028,.09,s*(X+.016),yb+.27,zc);}
   B(LT,.52,.03,bl,s*(X-.25),yb+.475,bz);for(let i=0;i<3;i++)B(ST,.44,.01,.03,s*(X-.25),yb+.492,bk-(i+.5)*bl/3);tail(s*(X-.15),yb+.10,-F-.022,.26);
   B(ST,.04,.26,.04,s*(X-.46),yb+.61,bk-.12);B(ST,.04,.26,.04,s*(X-.46),yb+.61,-F+.12);B(ST,.045,.04,bl-.2,s*(X-.46),yb+.74,bz);
   for(let i=0;i<2;i++)B(i%2?'#f2f4f5':RD,.02,.045,.18,s*(X+.012),yb-.20,bk-.4-i*(bl-.8));
   C('#f2f4f5',.07,.06,'z',s*W*.30,y0+ch+.10,ck-M.cab/2+.02);
   beam(ST,.05,.05,[s*.30,yb+.1,bk-.7],[s*.16,yb+.80,bz-.1]);B(DG,.14,.10,.26,s*.62,r+.06,-F-.86);C(BK,.05,.18,'x',s*.62,r+.01,-F-.95);});
  if(!hv)B(DG,W*.60,.10,.05,0,r+.40,-F+.01);plateR(r+.36,-F-.02);flap(axs[1]-r-.12,r);
  /* light bar, boom head, winch and cable */
  B('#2a2c2e',W*.66,.04,.20,0,y0+ch+.03,ck-.2);both(s=>{B('#e0401c',.30,.12,.17,s*W*.21,y0+ch+.10,ck-.2);B(CH,.03,.15,.18,s*W*.31,y0+ch+.10,ck-.2);});B(CH,.12,.10,.17,0,y0+ch+.10,ck-.2);
  const Lb=bl*1.02,cy=yb+.95,cz=bz-.25,at=(z,o)=>[cy+o*Math.cos(.2)-z*Math.sin(.2),cz+o*Math.sin(.2)+z*Math.cos(.2)];
  for(const f of[-.30,.05,.38]){const q=at(Lb*f,0);B(BK,.36,.36,.06,0,q[0],q[1],.2);}
  const e=at(-Lb/2+.05,.0);both(s=>C(DG,.12,.05,'x',s*.09,e[0]+.06,e[1]+.02));C(CH,.05,.42,'x',0,e[0]+.06,e[1]+.02);
  const w0=at(Lb/2-.35,.22),w1=at(-Lb/2+.08,.22);beam('#5b6064',.022,.022,[0,w1[0],w1[1]],[0,w0[0],w0[1]]);
  C('#5b6064',.21,.05,'x',.2,yb+.75,bk-.55);C('#5b6064',.21,.05,'x',-.2,yb+.75,bk-.55);for(const o of[-.1,0,.1])C('#8d9296',.205,.03,'x',o,yb+.75,bk-.55);
  C('#e0a020',.05,.10,'x',0,yb+.28,-F-.38);B(CH,.05,.12,.05,0,yb+.22,-F-.38);}
}
return{hide,parts};}
root.truckDetail=truckDetail;if(typeof module!=='undefined')module.exports=truckDetail;
})(typeof window!=='undefined'?window:globalThis);
