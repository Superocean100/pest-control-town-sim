/* Building the town (split from town.js, loads after it) */
/* opt: {ms: map size 1-3, gen: 1 = the original generator (old saves), 2 = more property types} */
function buildTown(seed,opt){opt=opt||{};MS=opt.ms||1;GEN=opt.gen||1;LIM=196+(MS-1)*200+(GEN>=3?32:0);TH=Math.ceil((200*MS+40)/64)*64;RING=TH+256;if(GEN>=4)LIM=GEN>=5?1e9:RING-3;clearTown();TOWN_SEED=seed;RN=mulberry(seed);WB=new Batch();GB=new Batch();HQ=SUP=SHOPB=null;
 var GS=GEN>=4?2*TH:440*MS+(GEN>=3?80:0),gr=new T.Mesh(new T.PlaneGeometry(GS,GS),mat(0x5f9e4a));gr.rotation.x=-Math.PI/2;ROOT.add(gr);
 function lines(){var n=RN()<.5?4:5;if(MS>1)n=Math.round((n-1)*MS)+1;var a=[],sp=340*MS/(n-1);for(var i=0;i<n;i++)a.push(Math.round(-170*MS+i*sp+(i>0&&i<n-1?rr(-9,9):0)));return a}
 ROADX=lines();ROADZ=lines();MIDX=ROADX[Math.floor(ROADX.length/2)];MIDZ=ROADZ[Math.floor(ROADZ.length/2)];
 var dn=shuffle(DN1.slice());TOWN_NAME=rpick(DN1)+" "+rpick(TOWNN);
 for(var i=0;i<ROADX.length-1;i++)for(var j=0;j<ROADZ.length-1;j++)BLOCKS.push({x0:ROADX[i]+8.5,x1:ROADX[i+1]-8.5,z0:ROADZ[j]+8.5,z1:ROADZ[j+1]-8.5});
 shuffle(BLOCKS);BLOCKS[0].t="hq";for(var si=1;si<=MS;si++)BLOCKS[si].t="supply";/* one Supply Store per map size step */
 var mi=BLOCKS.findIndex(function(b,i){return i>MS&&b.x1-b.x0>=56&&(b.z1-b.z0)*.62>=41});if(mi>0)BLOCKS[mi].t="mall";
 var parks=MS===1?(BLOCKS.length>12?2:1):MS*2;BLOCKS.forEach(function(b){if(b.t)return;if(parks>0){b.t="park";parks--;return}b.t=wpick(GEN>=2?DTYPES2:{suburb:3,poor:2,rich:2,downtown:2,industrial:1.5})});
 BLOCKS.forEach(function(b,i){b.name=dn[i%dn.length]+" "+rpick(DN2[b.t]);WB.add(b.x1-b.x0+3,.04,b.z1-b.z0+3,BCOL[b.t],(b.x0+b.x1)/2,.02,(b.z0+b.z1)/2)});
 /* roads, sidewalks, crosswalks, lane dashes, lamps */
 var E=-170*MS-16,F=170*MS+16;
 function segs(a){var s=[E].concat(a,[F]),o=[];for(var i=0;i<s.length-1;i++)o.push([s[i]+(i>0?8:0),s[i+1]-(i<s.length-2?8:0)]);return o}
 ROADX.forEach(function(v){WB.add(10,.1,F-E,0x44464a,v,.06,0);segs(ROADZ).forEach(function(sg,si){var L=sg[1]-sg[0],m=(sg[0]+sg[1])/2;
  [-6.5,6.5].forEach(function(o){WB.add(3,.14,L,0xbdb8aa,v+o,.08,m)});for(var z=sg[0]+3;z<sg[1]-2;z+=7)WB.add(.25,.11,3,0xeeeecc,v,.065,z);
  for(var z=sg[0]+10,k=0;z<sg[1]-6;z+=34,k++)lamp(v+(k%2?7.2:-7.2),z,k%2?-1:1,0)})});
 ROADZ.forEach(function(v){WB.add(F-E,.1,10,0x44464a,0,.062,v);segs(ROADX).forEach(function(sg){var L=sg[1]-sg[0],m=(sg[0]+sg[1])/2;
  [-6.5,6.5].forEach(function(o){WB.add(L,.14,3,0xbdb8aa,m,.081,v+o)});for(var x=sg[0]+3;x<sg[1]-2;x+=7)WB.add(3,.11,.25,0xeeeecc,x,.066,v);
  for(var x=sg[0]+10,k=0;x<sg[1]-6;x+=34,k++)lamp(x,v+(k%2?7.2:-7.2),0,k%2?-1:1)})});
 if(GEN>=4){/* the middle streets run on out of town as highways */[[E,-TH],[F,TH]].forEach(function(s){var a=Math.min(s[0],s[1]),b=Math.max(s[0],s[1]),L=b-a,m=(a+b)/2;
  WB.add(10,.1,L,0x44464a,MIDX,.06,m);WB.add(L,.1,10,0x44464a,m,.062,MIDZ);for(var t=a+2;t<b-1;t+=4){WB.add(.14,.11,2,0xf2c230,MIDX-.2,.065,t);WB.add(.14,.11,2,0xf2c230,MIDX+.2,.065,t);WB.add(2,.11,.14,0xf2c230,t,.066,MIDZ-.2);WB.add(2,.11,.14,0xf2c230,t,.066,MIDZ+.2)}})}
 ROADX.forEach(function(x){ROADZ.forEach(function(z){for(var i=-2;i<=2;i++){WB.add(.9,.12,2.4,0xf4f4f4,x+i*1.8,.07,z-9.2);WB.add(.9,.12,2.4,0xf4f4f4,x+i*1.8,.07,z+9.2);
  WB.add(2.4,.12,.9,0xf4f4f4,x-9.2,.07,z+i*1.8);WB.add(2.4,.12,.9,0xf4f4f4,x+9.2,.07,z+i*1.8)}})});
 function lamp(x,z,ax,az){WB.add(.25,4.6,.25,0x4a4a4a,x,2.3,z);WB.add(.15+Math.abs(ax)*1.2,.15,.15+Math.abs(az)*1.2,0x4a4a4a,x+ax*.6,4.6,z+az*.6);
  GB.add(.7,.25,.7,0xfff3c0,x+ax*1.2,4.5,z+az*1.2);col(x,z,.4,.4);LAMPS.push([x+ax*1.2,z+az*1.2])}
 /* fill blocks */
 BLOCKS.forEach(function(b){var D=b.z1-b.z0;if(MS>1&&WB.p.length>4e5){WB.mesh(ROOT);WB=new Batch()}/* big maps: split into chunks the GPU can skip when off screen */
  if(b.t==="park"){if(SHOPBS.length<MS){/* the first park becomes the shopping district. park() still runs (into a throwaway batch) so the
    random numbers, and so every lot after it, stay exactly the same as before: older saves keep their town */
    var wb=WB,cl=CL.length;WB=new Batch();WB.junk=1;park(b);WB=wb;CL.length=cl;SHOPB=b;SHOPBS.push(b);buildShops(b);return}if(GEN>=2&&parkLot(b))return;park(b);return}
  var ft=b.t==="hq"||b.t==="supply"||b.t==="mall"?b.t:null,fd=ft?Math.max(D*.62,lotD(ft)+1):D/2-.5,bd=ft?D-fd-1:D/2-.5;
  fillRow(b,true,fd,ft);fillRow(b,false,bd,null);
  for(var i=0;i<10;i++){var x=rr(b.x0+2,b.x1-2),z=rr(b.z0+2,b.z1-2),ok=true;for(var k=0;ok&&k<CL.length;k++){var c=CL[k];if(Math.abs(x-c[0])<c[2]+2.5&&Math.abs(z-c[1])<c[3]+2.5)ok=false}
   LOTS.forEach(function(L){if(Math.abs(x-L.x)<PROP[L.prop].fl[0]/2+6&&Math.abs(z-L.z)<PROP[L.prop].fl[1]/2+PROP[L.prop].yd+2)ok=false});if(ok)tree(x,z,rr(.8,1.2),true)}});
 buildDumps();
 /* one-way streets (new worlds): one north-south and one east-west street, never the highways */
 ONEW={};if(GEN>=4){var ox=ROADX.filter(function(v){return v!==MIDX}),oz=ROADZ.filter(function(v){return v!==MIDZ});
  [[ox,"z"],[oz,"x"]].forEach(function(q){if(!q[0].length)return;var v=rpick(q[0]),d=RN()<.5?1:-1;ONEW[q[1]+v]=d;
   for(var t=-170*MS;t<170*MS;t+=17){if((q[1]==="z"?ROADZ:ROADX).some(function(w){return Math.abs(w-t)<13}))continue;[-2.6,2.6].forEach(function(o){
    if(q[1]==="z"){WB.add(.35,.11,2.4,0xf4f4f4,v+o,.068,t);WB.add(1.3,.11,.45,0xf4f4f4,v+o,.068,t+d*1.4);WB.add(.7,.11,.4,0xf4f4f4,v+o,.068,t+d*1.8)}
    else{WB.add(2.4,.11,.35,0xf4f4f4,t,.068,v+o);WB.add(.45,.11,1.3,0xf4f4f4,t+d*1.4,.068,v+o);WB.add(.4,.11,.7,0xf4f4f4,t+d*1.8,.068,v+o)}})}
   (q[1]==="z"?ROADZ:ROADX).forEach(function(w){[-1,1].forEach(function(sd){var sx=q[1]==="z"?v+sd*6.2:w+sd*10.5,sz=q[1]==="z"?w+sd*10.5:v+sd*6.2;
    WB.add(.12,2.4,.12,0x555555,sx,1.2,sz);WB.add(q[1]==="z"?.08:1.5,.5,q[1]==="z"?1.5:.08,0x111111,sx,2.3,sz);WB.add(q[1]==="z"?.1:.9,.12,q[1]==="z"?.9:.1,0xffffff,sx,2.3,sz)})})})}
 /* forest edge */
 if(GEN>=4){for(var x=-TH+4;x<=TH-4;x+=11)for(var z=-TH+4;z<=TH-4;z+=11){if(Math.abs(x)<180*MS&&Math.abs(z)<180*MS)continue;var tx=x+rr(-3,3),tz=z+rr(-3,3);
   if(Math.abs(tx-MIDX)<11||Math.abs(tz-MIDZ)<11||DUMPS.some(function(d){return Math.abs(tx-d.m[0])<19&&Math.abs(tz-d.m[1])<19})||RN()<.35)continue;tree(tx,tz,rr(.9,1.5),true)}}
 else for(var x=-198*MS;x<=198*MS;x+=8)for(var z=-198*MS;z<=198*MS;z+=8){if(Math.abs(x)<180*MS&&Math.abs(z)<180*MS)continue;tree(x+rr(-3,3),z+rr(-3,3),rr(.9,1.5),true)}
 WB.mesh(ROOT);GB.mesh(ROOT,GMAT);
 /* lawns (own material so their color can show lawn health) */
 LOTS.forEach(function(L,i){if(!L.lawn)return;var m=new T.Mesh(BG,new T.MeshLambertMaterial({color:0x4fa83a,flatShading:true}));m.material.own=1;m.scale.set(L.lawn.w,.06,L.lawn.d);m.position.set(L.lawn.x,.1,L.lawn.z);ROOT.add(m);LAWNS[i]=m});
 /* customer signs */
 var SP=new Batch();
 LOTS.forEach(function(L){var P=PROP[L.prop],hd=P.fl[1]/2,p=lw(L,L.u?(L.ui-1.5)*3.2:-P.fl[0]/2-2,hd+P.yd-1);SP.add(.15,2,.15,0x555555,p[0],1,p[1]);
  var S=new T.Mesh(BG,new T.MeshBasicMaterial({color:0x9a9a9a}));S.material.own=1;S.scale.set(1.2,.7,.1);S.position.set(p[0],2,p[1]);ROOT.add(S);SIGNS.push(S)});SP.mesh(ROOT);
 /* light pools under street lamps (one mesh, faded in at night) */
 var pos=[],seg=12;LAMPS.forEach(function(l){var r=4.6;for(var s=0;s<seg;s++){var a0=s/seg*6.283,a1=(s+1)/seg*6.283;pos.push(l[0],.2,l[1],l[0]+Math.cos(a1)*r,.2,l[1]+Math.sin(a1)*r,l[0]+Math.cos(a0)*r,.2,l[1]+Math.sin(a0)*r)}});
 var pg=new T.BufferGeometry();pg.setAttribute("position",new T.Float32BufferAttribute(pos,3));
 POOLM=new T.Mesh(pg,new T.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));POOLM.material.own=1;ROOT.add(POOLM);
 if(!HQ||!SUP){logEv("town retry "+seed);buildTown(seed+1,opt);return}
 countryInit();makeNpcs();RN=Math.random;logEv("town "+seed+" "+TOWN_NAME+" lots "+LOTS.length+" blocks "+BLOCKS.length+" colliders "+CL.length)}
/* Parking spaces at HQ for the fleet */
function slot(i){var hd=PROP.hq.fl[1]/2;return lw(HQ,-10.5+7*(i%4),hd+6+8*Math.floor(i/4))}
function slotH(){return HQ.f>0?0:Math.PI}
