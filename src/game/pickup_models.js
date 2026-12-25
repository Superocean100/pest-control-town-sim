/* The table and the desk (split from pickup.js, loads after it) */
/* ---------- models ---------- */
var TBS={},TBR0=null,PCS={},PCR=null,TBT=0;
function tblTool(k){var t=TOOLS[k],g=new T.Group();try{if(t.w==="mow")g.add(mowerModel(k));else if(t.w==="trim"||t.w==="edge"){var h=new T.Group(),a=TRMH,c=TRML;trimModel(t,h);h.children[0].rotation.x=0;TRMH=a;TRML=c;h.rotation.y=Math.PI/2;g.add(h)}else{var q=new T.Group();if(!toolBuild(k,q,q))throw 0;q.rotation.y=Math.PI/2;g.add(q)}}catch(e){box(.4,.25,.3,0xb98a55,0,.12,0,g)}
 var B=new T.Box3().setFromObject(g),C=B.getCenter(new T.Vector3()),o=new T.Group();g.position.set(-C.x,-B.min.y,-C.z);o.add(g);o.sz=B.getSize(new T.Vector3());return o}
function tblModel(A){var g=new T.Group(),i,b=function(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)};b(2.7,.07,.86,0xd8d4c8,0,.88,0);b(2.74,.2,.03,0xf2a900,0,.8,.43);b(2.74,.2,.03,0x2f4a6b,0,.8,-.43);[-1.2,1.2].forEach(function(x){[-.32,.32].forEach(function(z){b(.07,.86,.07,0x5a6066,x,.43,z)})});b(2.4,.05,.6,0xa8a49a,0,.22,0);
 [-1.25,1.25].forEach(function(x){b(.07,2.3,.07,0x5a6066,x,1.15,-.36)});board(g,"PICKUP","#2f4a6b","#ffffff",2.4,.5,0,2.1,-.32,0);
 var P=[],n=0,fx=1.9,ux=0;A.forEach(function(s){if(s.t){var m=tblTool(s.k),t=TOOLS[s.k];if(!t.big&&t.w!=="mow"&&Math.max(m.sz.x,m.sz.z)>1.1&&ux<5){/* long tools stand against the end of the table */var h=new T.Group(),lx=m.sz.x>m.sz.z;m.rotation[lx?"z":"x"]=lx?Math.PI/2:-Math.PI/2;m.position[lx?"x":"z"]=0;m.position.y=Math.max(m.sz.x,m.sz.z)/2;h.add(m);h.position.set(-1.62-ux*.3,0,.1);h.rotation.x=-.16;ux++;g.add(h);return}if(t.big||t.w==="mow"||m.sz.x>1.3||m.sz.z>1.1||m.sz.y>1.2){if(fx<7){m.position.set(fx+m.sz.x/2,0,.1);fx+=m.sz.x+.35;g.add(m)}return}if(n>13)return;m.position.set(-1.12+(n%7)*.375,.92,n<7?.2:-.17);n++;g.add(m);return}
  var c=Math.min(4,Math.max(1,Math.round(s.u/PRs[s.k].size)));for(i=0;i<c;i++){if(n>13){/* overflow goes on the shelf under the table */if(n<21){P.push([s.k,-1.05+(n-14)*.35,.25,0,1]);n++}continue}P.push([s.k,-1.12+(n%7)*.375,.92,n<7?.2:-.17,1]);n++}});
 if(P.length)g.add(new T.Mesh(shGeo(P),BMAT));return g}
function pcModel(on,own){var g=new T.Group(),b=function(w,h,d,c,x,y,z){return box(w,h,d,c,x,y,z,g)},y=own?.8:1;if(own){b(1.7,.07,.75,0x9a6a3a,0,.77,0);[-.72,.72].forEach(function(x){b(.1,.75,.68,0x7a5230,x,.38,0)});b(1.5,.45,.05,0x7a5230,0,.5,-.3)}
 /* chair on the far side, papers */b(.46,.08,.44,0x2f4a6b,0,.48,-.85);b(.46,.55,.07,0x2f4a6b,0,.82,-1.06);b(.08,.44,.08,0x3a3d40,0,.24,-.85);b(.4,.05,.4,0x3a3d40,0,.03,-.85);b(.24,.02,.32,0xf4f4f0,.6,y+.02,.1);b(.07,.1,.07,0xc0392b,-.62,y+.06,.16);
 if(on){b(.5,.38,.42,0xd8d2c0,0,y+.32,-.06);b(.56,.44,.08,0xe4dece,0,y+.33,.14);var s=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x2a8a6a}));s.material.own=1;s.scale.set(.42,.3,.02);s.position.set(0,y+.35,.185);g.add(s);[[-.06,.08,.24],[0,.02,.3],[-.1,-.04,.16]].forEach(function(q){var l=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xc8ffe0}));l.material.own=1;l.scale.set(q[2],.02,.01);l.position.set(q[0],y+.35+q[1],.2);g.add(l)});
  b(.5,.1,.44,0xcfc8b6,0,y+.06,-.04);b(.46,.03,.17,0xe4dece,0,y+.03,.3);b(.4,.012,.12,0xb8b2a2,0,y+.05,.3);b(.07,.03,.1,0xe4dece,.33,y+.03,.3)}return g}
/* the desk goes on a free piece of floor: not by the door, the shelves or the wardrobe */
function pcPlace(s){if(s.id==="hq"){var h=lw(s.L,6,-4);return[h[0],h[1],1]}var W=s.fl[0]/2,D=s.fl[1]/2,C=[],x,z;for(z=D-2.2;z>-D+1.8;z-=.6)for(x=W-1.5;x>-W+1.4;x-=.6)C.push([x,z]);C.sort(function(a,b){return (Math.abs(b[0])-Math.abs(a[0]))*1.2+(b[1]-a[1])});
 for(var i=0;i<C.length;i++){var c=C[i];if(Math.abs(c[0])<2.3)continue;var p=lw(s.L,c[0],c[1]);if(!CL.some(function(q){return q[2]<30&&q[3]<30&&Math.abs(p[0]-q[0])<q[2]+1&&Math.abs(p[1]-(s.L.f>0?.3:-.3)-q[1])<q[3]+1.15}))return p}return lw(s.L,Math.max(2.4,W-2.6),0)}
function tblSolid(x,z,w,d){var c=[x,z,w,d];CL.push(c);return c}
function tblDrop(M,k){var w=M[k];if(w.g.parent)w.g.parent.remove(w.g);var i=CL.indexOf(w.c);if(i>=0)CL.splice(i,1);delete M[k]}
function tblTick(dt){TBT-=dt;if(TBT>0)return;TBT=.4;if(!CO||!HQ)return;if(TBR0!==ROOT){TBR0=ROOT;TBS={}}if(PCR!==ROOT){PCR=ROOT;PCS={}}var X=pl.position.x,Z=pl.position.z,seen={},ps={};
 function up(L){return !(Math.max(Math.abs(L.x),Math.abs(L.z))>TH&&!(CHK[Math.floor(L.x/CS)+","+Math.floor(L.z/CS)]||{}).g)}
 function far(L){return Math.max(Math.abs(L.x-X),Math.abs(L.z-Z))>70}
 SUPLS.concat(STORES.filter(function(s){return s.k==="equip"}).map(function(s){return s.L})).forEach(function(L){if(!L||far(L)||!up(L))return;var key=tblKey(L),A=tblItems(key),sg=A.map(function(s){return s.k+(s.t?"":Math.min(4,Math.round(s.u/PRs[s.k].size)))}).join();seen[key]=1;if(TBS[key]){if(TBS[key].sg===sg)return;tblDrop(TBS,key)}
  var fl=PROP[L.prop||"supply"].fl,p=null;[fl[0]/2-1.9,-fl[0]/2+1.9].some(function(dx){var q=lw(L,dx,fl[1]/2+.95);p=p||q;if(CL.some(function(c){return c[2]<30&&c[3]<30&&Math.abs(q[0]-c[0])<c[2]+1.3&&Math.abs(q[1]-c[1])<c[3]+.3}))return false;p=q;return true});
  var g=tblModel(A);g.position.set(p[0],gYat(p[0],p[1])+.1,p[1]);g.rotation.y=L.f>0?0:Math.PI;ROOT.add(g);TBS[key]={g:g,c:tblSolid(p[0],p[1],1.35,.42),x:p[0],z:p[1],sg:sg}});
 for(var k in TBS)if(!seen[k])tblDrop(TBS,k);
 ownShops().forEach(function(s){if(far(s.L)||!up(s.L)||!WDS[s.id])return;var on=pcHas(s.id);ps[s.id]=1;if(PCS[s.id]){if(PCS[s.id].on===on)return;tblDrop(PCS,s.id)}var p=pcPlace(s),g=pcModel(on,!p[2]);g.position.set(p[0],(s.found?gH(p[0],p[1]):0)+.2,p[1]);g.rotation.y=s.L.f>0?0:Math.PI;ROOT.add(g);PCS[s.id]={g:g,c:tblSolid(p[0],p[1],p[2]?.1:.86,p[2]?.1:.42),x:p[0],z:p[1],on:on}});
 for(k in PCS)if(!ps[k])tblDrop(PCS,k)}
document.addEventListener("DOMContentLoaded",function(){var L0=dealerLots;dealerLots=function(dt){try{tblTick(dt)}catch(e){if(!tblTick.er){tblTick.er=1;logEv("pickup "+e.message)}}return L0.apply(this,arguments)}});
(function(){var E0=ensure;ensure=function(s){var r=E0.apply(this,arguments);if(!s)return r;s.pcs=s.pcs||{};var B=s.tbl&&typeof s.tbl==="object"?s.tbl:{};s.tbl={};for(var k in B){var A=(Array.isArray(B[k])?B[k]:[]).filter(function(q){return q&&(q.t?TOOLS[q.k]:PRs[q.k]&&q.u>.5)});if(A.length&&/^-?\d+,-?\d+$/.test(k))s.tbl[k]=A}return r}})();
/* these replace functions the money ledger already wrapped, so wrap them again (money is still counted once) */
ledWrap();
