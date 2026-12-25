/* More detail for every tool, every product container and what you hold. Looks only.
   toolTrim(group): call it on a finished tool or mower (end of toolBuild, mowerModel and trimModel). It adds small parts as children of each
     piece, so they follow every turn and fold. Then merge each tool by colour.
   itemDetail(kind,color): extra boxes [w,h,d,color,dx,dy,dz,taper] for shGeo's item(); same meaning as its own b(...).
   heldDetail(form,color): extra boxes [w,h,d,color,x,y,z] for PM.hand while you hold a product.
   towerDetail(W,D,n): extra boxes [w,h,d,color|"wallDark",x,y,z] for an office tower with n floors, from its middle at ground level; hide them with the tower. */
(function(R){
function sh(c,f){var a=[c>>16&255,c>>8&255,c&255].map(function(v){return Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)))});return a[0]<<16|a[1]<<8|a[2]}
function lum(c){return((c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11)}
var ST=0xb4b9be,K=0x2a2a2e,W=0xf4f4f0;
function toolTrim(g){var T=R.T||R.THREE,L=[];g.traverse(function(m){if(m.isMesh&&m.material&&!m.material.isMeshBasicMaterial&&!m.userData.trim)L.push(m)});
 L.forEach(function(m){var s=m.scale,w=s.x,h=s.y,d=s.z,c=m.material.color.getHex(),dark=lum(c)<70,cy=/Cylinder/.test(m.geometry.type);
  function add(a,b,e,col,x,y,z,round){var q=new T.Mesh(round?CG(T):BG(T),mat(T,col));q.userData.trim=1;q.scale.set(a/w,b/h,e/d);q.position.set((x||0)/w,(y||0)/h,(z||0)/d);m.add(q)}
  function ring(r,len,col,y){add(r,len,r,col,0,y,0,1)}
  if(cy){var r=w,l=h;/* the length runs along local y */
   if(dark&&r>=.11&&l<=.35&&l>.03&&Math.abs(Math.abs(m.rotation.z)-Math.PI/2)<.01){/* a wheel: tread blocks, rim and bolts */
    for(var i=0;i<10;i++){var a=i*.6283,q=new T.Mesh(BG(T),mat(T,0x3a3d40));q.userData.trim=1;q.scale.set(.03/w,l*.9/h,r*.3/d);q.position.set(Math.cos(a)*(r-.008)/w,0,Math.sin(a)*(r-.008)/d);q.rotation.y=-a;m.add(q)}
    [-1,1].forEach(function(e){add(r*.2,.014,r*.2,0xe0b040,0,e*(l/2+.013),0,1);for(var j=0;j<4;j++)add(r*.12,.03,r*.12,ST,Math.cos(j*1.571+.78)*r*.33,e*(l/2+.006),Math.sin(j*1.571+.78)*r*.33)});return}
   if(l<=.05){ring(r*1.05,l*.5,sh(c,dark?.25:-.25),0);ring(r*.4,l*1.25,sh(c,dark?.35:-.4),0);return}
   if(dark&&l>=.1){for(var k=0;k<4;k++)ring(r*1.07,l*.07,0x43474b,(k-1.5)*l*.22);return}
   ring(r*1.05,Math.min(.03,l*.12),sh(c,-.3),l*.45);ring(r*1.05,Math.min(.03,l*.12),sh(c,-.3),-l*.45);if(l>.2||r>.06)ring(r*1.02,l*.14,l>.5?0x55595e:sh(c,.35),l*.1);return}
  var D=[w,h,d].slice().sort(function(a,b){return a-b}),ax=w===D[2]?0:h===D[2]?1:2;
  if(D[2]>D[1]*3&&D[1]<.1&&!(D[0]<.035&&D[1]>.05)){/* a bar or tube: a clamp at each end and a sleeve */[-.44,0,.44].forEach(function(t){var v=[w+.012,h+.012,d+.012],p=[0,0,0];v[ax]=Math.min(D[2]*.1,t?.03:.09);p[ax]=t*D[2];add(v[0],v[1],v[2],t?(dark?0x55595e:sh(c,-.3)):(dark?0x3a3e42:sh(c,.2)),p[0],p[1],p[2])});return}
  if(D[0]<.045&&D[1]>.05){/* a plate or blade: a stiff edge and rivets */var tx=w===D[0]?0:h===D[0]?1:2,u=(tx+1)%3,v2=(tx+2)%3,S=[w,h,d];[-1,1].forEach(function(e){var z=[0,0,0],p=[0,0,0];z[tx]=S[tx]+.01;z[u]=S[u]*.96;z[v2]=.02;p[v2]=e*(S[v2]/2-.012);add(z[0],z[1],z[2],sh(c,-.28),p[0],p[1],p[2]);var o=[0,0,0],y=[0,0,0];o[tx]=S[tx]+.022;o[u]=o[v2]=.022;y[u]=e*S[u]*.36;add(o[0],o[1],o[2],ST,y[0],y[1],y[2])});return}
  if(D[0]>=.09){/* a housing: seam, foot, lid, screws, vents and a label stripe */
   add(w+.012,.014,d+.012,sh(c,dark?.22:-.35),0,h*.14,0);add(w+.016,Math.min(.03,h*.12),d+.016,sh(c,dark?.12:-.25),0,-h/2+.02,0);add(w*.78,.014,d*.78,sh(c,.14),0,h/2+.004,0);
   [-1,1].forEach(function(e){if(dark)for(var i=0;i<3;i++)add(.01,h*.5,d*.1,0x4a4e53,e*(w/2+.003),-.02*h,(i-1)*d*.24);else{add(.01,h*.13,d*.72,W,e*(w/2+.003),-h*.12,0);add(.012,h*.05,d*.72,K,e*(w/2+.003),-h*.25,0)}
    add(.02,.02,.012,ST,e*(w/2-.03),h*.34,d/2+.003);if(d>.2)add(w*.5,.012,.012,K,0,-h*.1+e*h*.1,d/2+.003)});return}
  /* small bits: a base and a cap */add(w*1.08,h*.18,d*1.08,sh(c,dark?.2:-.3),0,-h*.34,0);add(w*.6,h*.2,d*.6,sh(c,.25),0,h*.45,0)});
 return g}
var MC={},B0=null,C0=null;function mat(T,c){return MC[c]||(MC[c]=R.mat?R.mat(c):new T.MeshLambertMaterial({color:c,flatShading:true}))}
function BG(T){return B0||(B0=new T.BoxGeometry(1,1,1))}function CG(T){return C0||(C0=new T.CylinderGeometry(1,1,1,12))}

function itemDetail(kind,c){var o=[],D=sh(c,-.35),E=sh(c,.35);function b(w,h,d,col,x,y,z,t){o.push([w,h,d,col,x,y,z,t||1])}
 /* a printed label: a stripe, lines of text and a little warning sign */
 function lab(w,h,y,z,ink){if(ink===1){/* the label already has a name bar in the middle */for(var j=0;j<2;j++){b(w*.55,h*.06,.006,K,-w*.1,y-h*(.26+j*.13),z);b(w*(.8-j*.3),h*.05,.006,K,0,y+h*(.36-j*.12),z)}b(h*.17,h*.17,.006,0xf2b705,w*.36,y-h*.32,z);b(h*.05,h*.1,.008,K,w*.36,y-h*.32,z);return}b(w,h*.2,.006,ink||D,0,y+h*.36,z);for(var i=0;i<3;i++)b(w*(.62-i*.1),h*.05,.006,K,-w*.1,y+h*(.08-i*.14),z);b(h*.17,h*.17,.006,0xf2b705,w*.32,y-h*.3,z);b(h*.05,h*.1,.008,K,w*.32,y-h*.3,z)}
 function cap(r,x,y,col){for(var i=-1;i<2;i++)b(r*.12,.05,r*1.06,sh(col,-.25),x+i*r*.3,y,0)}
 switch(kind){
  case "jug":lab(.15,.13,.13,.087);cap(.08,-.04,.3,c);b(.21,.02,.16,0xd8d8d0,0,.012,0);b(.21,.015,.16,0xe0e0d8,0,.215,0);b(.03,.09,.05,W,.095,.29,0);b(.012,.15,.02,0xb8ccd4,.1,.12,.05);break;
  case "bigjug":lab(.22,.16,.17,.132);cap(.09,-.07,.39,c);b(.31,.02,.25,0xd8d8d0,0,.012,0);b(.31,.015,.25,0xe0e0d8,0,.29,0);b(.16,.03,.05,W,.05,.42,0);[-.02,.12].forEach(function(x){b(.03,.06,.05,W,x,.385,0)});b(.012,.22,.02,0xb8ccd4,.15,.17,.08);break;
  case "trigger":lab(.1,.11,.11,.062);b(.14,.02,.11,0xd8d8d0,0,.012,0);b(.03,.07,.02,D,0,.255,.08);b(.04,.03,.03,0xf2b705,0,.31,.12);b(.055,.05,.05,D,0,.31,-.04);b(.075,.012,.065,D,0,.25,0);break;
  case "bag":lab(.2,.16,.2,.073);b(.33,.02,.14,D,0,.02,0);for(var i=0;i<6;i++)b(.02,.012,.035,W,-.11+i*.044,.42,0);b(.24,.03,.006,E,0,.335,.062);b(.2,.06,.012,D,0,.33,-.062);b(.018,.34,.1,D,.155,.19,0,.88);b(.018,.34,.1,D,-.155,.19,0,.88);break;
  case "saltbag":lab(.23,.15,.2,.083,W);b(.35,.02,.16,c,0,.02,0);b(.3,.03,.03,c,0,.42,0);for(i=0;i<3;i++){b(.05,.012,.006,0x5a9ad0,0,.335,.069+i*.0004);b(.012,.05,.006,0x5a9ad0,0,.335,.07)}b(.26,.02,.006,c,0,.295,.07);break;
  case "syringe":for(i=-1;i<2;i++){b(.052,.012,.052,D,i*.08,.15,0);b(.052,.012,.052,D,i*.08,.05,0);b(.07,.012,.055,W,i*.08,.24,0);b(.01,.04,.01,ST,i*.08,.315,0);b(.03,.02,.005,W,i*.08,.1,.029)}break;
  case "can":case "jetcan":case "foamcan":lab(.09,.09,.13,.06);b(.118,.012,.118,ST,0,.008,0);b(.118,.012,.118,ST,0,.268,0);b(.112,.012,.112,D,0,.205,0);b(.02,.03,.02,W,0,.33,0);if(kind!=="can"){b(.015,.015,.12,0xe83a2a,0,.312,.1);b(.05,.03,.05,D,0,.275,0)}break;
  case "station":b(.32,.02,.22,K,0,.01,0);b(.04,.012,.05,ST,0,.177,0);b(.1,.05,.012,W,.07,.075,.102);b(.07,.012,.012,c,.07,.08,.106);b(.08,.08,.006,D,-.07,.065,.104);b(.02,.03,.17,D,-.1,.165,0);b(.02,.03,.17,D,.1,.165,0);break;
  case "duster":lab(.1,.07,.08,.072);[.03,.09,.14].forEach(function(y){b(.165,.012,.125,c,0,y,0)});b(.06,.02,.06,ST,0,.18,0);b(.025,.05,.025,ST,0,.33,0);break;
  case "snap":[.03,.075,.12].forEach(function(y){b(.202,.008,.302,0x9a7440,0,y-.017,0)});b(.14,.012,.012,ST,0,.165,-.08);[-.07,.07].forEach(function(x){b(.012,.012,.1,ST,x,.16,-.04)});b(.03,.02,.03,0xf2c84b,0,.16,.08);b(.08,.006,.05,0xc0392b,0,.139,.12);break;
  case "cage":[-.17,.17].forEach(function(x){for(i=0;i<3;i++)b(.012,.22,.012,ST,x,.12,-.05+i*.05)});for(i=0;i<4;i++)b(.012,.012,.2,ST,-.12+i*.08,.245,0);for(i=0;i<2;i++)[-.095,.095].forEach(function(z){b(.36,.01,.01,ST,0,.08+i*.08,z)});b(.12,.02,.03,K,0,.27,0);[-.05,.05].forEach(function(x){b(.015,.03,.02,K,x,.25,0)});b(.08,.012,.1,c,.05,.03,0);break;
  case "spikes":for(i=0;i<6;i++){b(.01,.14,.01,ST,-.14+i*.056,.11,.035);b(.01,.14,.01,ST,-.14+i*.056,.11,-.035)}[-.12,.12].forEach(function(x){b(.03,.012,.03,K,x,.046,0)});break;
  case "stakes":for(i=0;i<4;i++){b(.05,.03,.05,W,-.12+i*.08,.24,0);b(.028,.03,.028,sh(c,-.5),-.12+i*.08,.275,0)}b(.34,.03,.055,0xd8c078,0,.1,0);b(.06,.05,.06,0xd8c078,0,.1,.01);break;
  case "roll":[.05,.17,.29].forEach(function(y){b(.176,.012,.176,D,0,y,0)});b(.12,.1,.006,W,0,.18,.088);b(.08,.02,.008,c,0,.2,.09);b(.05,.02,.05,K,0,.356,0);b(.02,.33,.05,E,.09,.17,.05);break;
  case "canister":case "tube":lab(.1,.09,.17,.066);b(.13,.015,.13,D,0,.01,0);b(.13,.015,.13,D,0,.335,0);b(.13,.012,.13,D,0,.26,0);b(.03,.03,.03,0xc0392b,0,.4,0);b(.04,.02,.09,ST,0,.37,.03);break;
  case "backpack":lab(.13,.11,.18,.1);cap(.16,0,.385,K);b(.29,.02,.19,D,0,.02,0);b(.29,.015,.19,D,0,.29,0);[-.09,.09].forEach(function(x){b(.03,.3,.02,K,x,.18,-.1)});b(.02,.02,.2,K,.15,.1,.03);b(.03,.12,.03,ST,.15,.17,.12);break;
  case "steamer":lab(.2,.06,.13,.111,K);[-.11,.11].forEach(function(x){b(.05,.07,.07,K,x,.03,.1);b(.05,.07,.07,K,x,.03,-.1)});b(.33,.015,.21,0xb8b8bc,0,.2,0);b(.16,.03,.03,K,-.03,.275,0);b(.05,.04,.05,c,.1,.38,.02);b(.03,.03,.008,0x40c060,-.12,.21,.103);break;
  case "scissor":[-.04,.04].forEach(function(x){for(i=0;i<3;i++)b(.056,.012,.056,ST,x,.05+i*.12,0)});b(.03,.03,.09,ST,0,.1,.005);b(.03,.06,.02,ST,-.06,.32,.02);b(.03,.06,.02,ST,.06,.32,.02);b(.19,.012,.09,D,0,.128,0);break;
  case "tub":lab(.18,.1,.11,.096,1);[.04,.08].forEach(function(y){b(.285,.01,.175,D,0,y-.03,0)});b(.3,.04,.19,W,0,.225,0);b(.24,.012,.13,D,0,.25,0);[-.15,.15].forEach(function(x){b(.012,.05,.03,ST,x,.19,0)});break;
  case "glue":lab(.18,.1,.11,.096,1);b(.24,.012,.14,0xf0e4a0,0,.232,0);b(.03,.012,.05,K,.03,.24,.01);b(.012,.012,.09,K,-.05,.24,0);b(.282,.012,.172,D,0,.19,0);break;
  case "light":lab(.18,.1,.11,.096,1);b(.2,.03,.03,0xb060ff,0,.245,0);[-.11,.11].forEach(function(x){b(.03,.05,.05,K,x,.245,0)});b(.282,.012,.172,D,0,.19,0);break;
  default:lab(.18,.1,.11,.096,1);b(.06,.224,.172,sh(c,.18),0,.111,0);b(.284,.012,.174,D,0,.2,0);b(.08,.012,.05,W,.08,.224,.02);b(.05,.08,.006,W,.115,.09,-.088)}
 return o}
function heldDetail(f,c){var o=[],D=sh(c,-.35);function b(w,h,d,col,x,y,z){o.push([w,h,d,col,x,y,z])}var i;
 if(f==="gran"){b(.74,.05,.54,D,-.45,-.39,.7);b(.6,.02,.4,0xd8c078,-.45,-.365,.7);b(.3,.12,.26,D,-.45,-.76,.7);[-.78,-.12].forEach(function(x){b(.08,.26,.26,K,x,-.77,.7);b(.1,.11,.11,ST,x,-.77,.7);b(.12,.075,.075,0x222222,x+(x<-.4?-.02:.02),.15,.35)});b(.4,.03,.4,ST,-.45,-.77,.7);b(.4,.14,.02,W,-.45,-.55,.96);b(.3,.03,.03,K,-.45,-.57,.96)}
 else if(f==="fog"||f==="steam"){[.15,.35,.55].forEach(function(z){b(.22,.22,.03,0x3a3d40,-.45,0,z)});b(.26,.26,.08,ST,-.45,0,.72);b(.07,.2,.08,K,-.45,-.18,.15);b(.12,.05,.2,D,-.45,.12,.2)}
 else if(f==="liquid"){b(.1,.1,.16,0x4a4e52,0,0,.12);b(.1,.1,.04,0x55595e,0,0,.5);b(.12,.12,.06,0xf2b705,0,0,.8);b(.04,.12,.05,0xc0392b,0,-.08,.2);b(.31,.03,.31,D,.05,-.56,-.05);b(.31,.03,.31,D,.05,-.16,-.05);b(.12,.06,.12,K,.05,-.1,-.05);b(.24,.18,.02,W,.05,-.36,.105);b(.18,.03,.022,D,.05,-.32,.107);b(.12,.02,.022,K,.05,-.38,.107)}
 else if(f==="aero"||f==="foam"){b(.19,.03,.19,ST,0,-.19,.1);b(.19,.03,.19,ST,0,.19,.1);b(.1,.06,.1,K,0,.23,.1);b(.03,.03,.05,W,0,.27,.13);b(.14,.16,.02,W,0,0,.19);b(.1,.03,.022,D,0,.04,.192)}
 else if(f==="dust"){[-.08,0,.08].forEach(function(z){b(.265,.265,.02,D,0,0,.15+z)});b(.09,.09,.05,ST,0,0,.3);b(.04,.04,.08,ST,0,0,.68);b(.16,.02,.12,W,0,.13,.15)}
 else{b(.36,.02,.31,D,0,.08,.15);b(.07,.255,.305,sh(c,.2),0,0,.15);b(.24,.12,.012,W,0,-.02,.303);b(.18,.03,.014,D,0,.01,.305);b(.12,.015,.014,K,-.02,-.04,.305)}
 return o}
function towerDetail(w,d,n){var o=[],y0=2.95,H=n*3.2,i,j,X=w/2,Z=d/2,LT=0xe8ecee,GR=0x5a666e;function a(ww,h,dd,c,x,y,z){o.push([ww,h,dd,c,x,y,z])}
 [-1,1].forEach(function(s){[-1,1].forEach(function(e){a(.5,H,.5,"wallDark",s*X,y0+H/2,e*Z)});
  for(j=0;j<5;j++){var u=(j-2)/2*.43;a(.12,H,.16,GR,u*w,y0+H/2,s*(Z+.1));a(.16,H,.12,GR,s*(X+.1),y0+H/2,u*d)}
  for(i=0;i<=n;i++){a(w+.3,.18,.18,i%4?"wallDark":LT,0,y0+i*3.2+.09,s*(Z+.1));a(.18,.18,d+.3,i%4?"wallDark":LT,s*(X+.1),y0+i*3.2+.09,0)}
  a(w+.5,.7,.25,LT,0,y0+H+.35,s*(Z+.1));a(.25,.7,d+.5,LT,s*(X+.1),y0+H+.35,0);a(w*.62,.12,.1,GR,0,y0+H+2.05,s*d*.3);
  a(1.6,1,1.2,0xb8bcc0,s*w*.39,y0+H+.5,-d*.2);a(1.1,.08,.8,K,s*w*.39,y0+H+1.04,-d*.2)});
 a(1.4,.5,.05,0xf2b705,0,y0+H+1.3,d*.3+.04);a(.16,.16,.16,0xe02020,-w*.28,y0+H+2.2,0);a(.05,1.6,.05,ST,w*.22,y0+H+2.8,0);a(.9,.06,.06,ST,w*.22,y0+H+3.3,0);a(.6,.06,.06,ST,w*.22,y0+H+3.05,0);
 return o}
var M={toolTrim:toolTrim,itemDetail:itemDetail,heldDetail:heldDetail,towerDetail:towerDetail};for(var k in M)R[k]=M[k];if(typeof module!=="undefined"&&module.exports)module.exports=M})(typeof window!=="undefined"?window:this);
