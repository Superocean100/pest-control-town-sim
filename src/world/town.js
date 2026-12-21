var BL=[],LOTS=[],SIGNS=[],HQB,SPB,WB,seed=7;
function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
function lotDoor(L){return[L.x,L.z+PROP[L.prop].fl[1]/2+3]}
function buildTown(){
 var gr=new T.Mesh(new T.PlaneGeometry(440,440),mat(0x6fae55));gr.rotation.x=-Math.PI/2;sc.add(gr);
 WB=new Batch();DIST.forEach(function(d){WB.add(d.p[2],.04,d.p[3],d.c,d.p[0],.02,d.p[1])});
 [-100,0,100].forEach(function(v){WB.add(10,.1,430,0x44464a,v,.06,0);WB.add(430,.1,10,0x44464a,0,.07,v);[-6.5,6.5].forEach(function(o){WB.add(3,.14,430,0xbdb8aa,v+o,.08,0);WB.add(430,.14,3,0xbdb8aa,0,.09,v+o)})});
 BLD.forEach(function(b,bi){BL[bi]=buildProp(b[2],b[0],b[1]);var P=PROP[b[2]];
  if(P.units)P.units.forEach(function(u,ui){LOTS.push({x:b[0],z:b[1],bi:bi,prop:b[2],u:u,ui:ui,d:b[3]})});else LOTS.push({x:b[0],z:b[1],bi:bi,prop:b[2],u:null,ui:0,d:b[3]})});
 HQB=buildProp("hq",HQP[0],HQP[1]);SPB=buildProp("supply",SUPP[0],SUPP[1]);
 function bld(x,z,w,d,h,c){WB.add(w,h,d,c,x,h/2,z);col(x,z,w,d)}
 function tree(x,z){WB.add(.5,2,.5,0x7a5230,x,1,z);WB.add(2.6,2,2.6,0x2f8a3a,x,3,z);WB.add(1.6,1.6,1.6,0x3a9a45,x,4.6,z)}
 var fc=[0xc9b99a,0xa9b7c2,0xd4a373,0x9aa38a];
 [-185,-160,160,185].forEach(function(x){for(var z=-180;z<=180;z+=40)if(rnd()>.35)bld(x+(rnd()-.5)*6,z,10+rnd()*8,10+rnd()*8,6+rnd()*12,fc[Math.floor(rnd()*4)])});
 [-100,-50,50,100].forEach(function(x){[-170,-135,135,170].forEach(function(z){if(rnd()>.3)bld(x+(rnd()-.5)*10,z,10+rnd()*8,10+rnd()*8,6+rnd()*10,fc[Math.floor(rnd()*4)])})});
 for(var i=0;i<110;i++){var x=(rnd()-.5)*380,z=(rnd()-.5)*380,ok=true;
  [-100,0,100].forEach(function(v){if(Math.abs(x-v)<10||Math.abs(z-v)<10)ok=false});
  LOTS.forEach(function(l){var P=PROP[l.prop];if(Math.abs(x-l.x)<P.fl[0]/2+7&&Math.abs(z-l.z)<P.fl[1]/2+7)ok=false});
  if(Math.abs(x+130)<16&&Math.abs(z+14)<16||Math.abs(x-130)<16&&Math.abs(z+14)<16||(x<-110&&x>-160&&z>0&&z<30))ok=false;
  for(var k=0;ok&&k<CL.length;k++){var c=CL[k];if(Math.abs(x-c[0])<c[2]+3&&Math.abs(z-c[1])<c[3]+3)ok=false}
  if(ok)tree(x,z)}
 WB.mesh(sc);
 LOTS.forEach(function(L){var S=new T.Group(),P=PROP[L.prop];box(.15,2,.15,0x555555,0,1,0,S);S.b=new T.Mesh(BG,new T.MeshBasicMaterial({color:0xd9534f}));S.b.scale.set(1.2,.7,.1);S.b.position.set(0,2,0);S.add(S.b);
  S.position.set(L.x+P.fl[0]/2*.8+(L.u?(L.ui-1.5)*2.5-P.fl[0]*.3:0),0,L.z+P.fl[1]/2+2.2);sc.add(S);SIGNS.push(S)})}
