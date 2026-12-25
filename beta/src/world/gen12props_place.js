/* Where they appear and their layouts (split from gen12props.js, loads after it) */
/* ---------- where they appear (version 12 only) ---------- */
var MIX12={city:{coffee:1.1,bakery:.5,pizzeria:.6,taqueria:.5,icecream:.3,laundromat:.4,barber:.4,salon:.5,pharmacy:.5,florist:.3,petstore:.3,vet:.3,dentist:.4,bank:.6,bookstore:.3,brewery:.35,gym:.5,cinema:.25,bowling:.15,
  tattoo:.3,thrift:.3,furnstore:.3,hardware:.25,nursing:.25,funeral:.15,shelter:.1,commcenter:.15,museum:.25,busdepot:.15,trainstation:.12,carwash:.2,distcenter:.12,coldstore:.08},
 town:{coffee:.7,bakery:.4,pizzeria:.5,taqueria:.4,icecream:.25,laundromat:.35,barber:.35,salon:.35,pharmacy:.35,florist:.25,petstore:.2,vet:.3,dentist:.3,bank:.4,bookstore:.2,brewery:.25,gym:.3,cinema:.15,bowling:.15,
  tattoo:.2,thrift:.25,furnstore:.2,hardware:.35,nursing:.2,funeral:.15,shelter:.1,commcenter:.2,museum:.1,busdepot:.08,trainstation:.1,recycling:.1,carwash:.3,distcenter:.1,lumberyard:.15,gardencenter:.25},
 village:{coffee:.3,bakery:.2,pizzeria:.25,barber:.25,salon:.2,laundromat:.2,hardware:.25,vet:.15,florist:.1,icecream:.15,thrift:.15,funeral:.08,farmstand:.3,commcenter:.1,grainelev:.12,trainstation:.05},
 stop:{carwash:.25,icecream:.2,taqueria:.2,coffee:.2,farmstand:.15},
 suburb:{coffee:.2,dentist:.12,vet:.08,salon:.12,gym:.08,nursing:.06,carwash:.08,pizzeria:.08},
 rural:{farmstand:.6,dairy:.55,poultry:.4,hogfarm:.25,grainelev:.2,stable:.35,packshed:.2,gardencenter:.06,lumberyard:.05,recycling:.03},
 forest:{lumberyard:.15,stable:.1}};
var GA12p=g9Apply;g9Apply=function(g){GA12p(g);
 /* businesses get version 12 room layouts; their variants come from houseVar like the version 9 ones */
 K12.forEach(function(k){if(G12ON)HOMEK[k]=1;else delete HOMEK[k]});r12On(G12ON);
 if(G12ON&&window.CWT12&&!CWT12._p){CWT12._p=1;for(var t in MIX12){CWT12[t]=CWT12[t]||{};for(var k in MIX12[t])if(PROP[k])CWT12[t][k]=(CWT12[t][k]||0)+MIX12[t][k]}}};

/* ---------- version 12 business layouts: real rooms, real furniture ---------- */
var HV12=houseVar;houseVar=function(k){var key=HV12(k);if(!G12ON||HOME0[k])return key;var Q=PROP[key],P=PROP[k],CR=CROOMS[k];if(!Q||!CR)return key;
 /* size, room grid and room order are rolled per lot */
 var tight=Q.tight,W=Math.max(12.5,Math.round(P.fl[0]*(tight?rr(.9,1):rr(.92,1.15)))),D=Math.max(8.5,Math.round(P.fl[1]*rr(.92,1.18))),hw=W/2,hd=D/2;
 var rows=D>=10?2:1,cols=W>=24?4:W>=17?3:2,cw=W/cols,cd=D/rows,gap=1.7,iw=[];
 for(var a=1;a<cols;a++){var xb=-hw+a*cw;for(var j=0;j<rows;j++){var z0=-hd+j*cd,z1=z0+cd,zc=(z0+z1)/2;iw.push([xb,(z0+zc-gap/2)/2,.3,zc-gap/2-z0]);iw.push([xb,(zc+gap/2+z1)/2,.3,z1-zc-gap/2])}}
 for(var j2=1;j2<rows;j2++){var zb=-hd+j2*cd;for(var a2=0;a2<cols;a2++){var x0=-hw+a2*cw,x1=x0+cw,xc=(x0+x1)/2;iw.push([(x0+xc-gap/2)/2,zb,xc-gap/2-x0,.3]);iw.push([(xc+gap/2+x1)/2,zb,x1-xc-gap/2,.3])}}
 var cells=[];for(var a3=0;a3<cols;a3++)for(var b=0;b<rows;b++)cells.push([-hw+(a3+.5)*cw,-hd+(b+.5)*cd,a3,b]);
 function shuf(x){for(var i=x.length-1;i>0;i--){var j=Math.floor(RN()*(i+1)),t=x[i];x[i]=x[j];x[j]=t}return x}
 /* the main public room is at the front door (middle front cell); the rest are shuffled */
 var mid=Math.floor(cols/2),front=cells.filter(function(c){return c[3]===rows-1&&c[2]===mid})[0],rest=shuf(cells.filter(function(c){return c!==front}));
 var names=[CR[0]].concat(shuf(CR.slice(1))),rc=[],sites=[],cnt={},nm=function(n){cnt[n]=(cnt[n]||0)+1;return cnt[n]>1?n+" "+cnt[n]:n};
 [front].concat(rest).forEach(function(c,i){var n=i<names.length?names[i]:(i%2?CR[0]:names[1+(i%(names.length-1||1))]);rc.push([c[0],c[1],n]);sites.push([nm(n),c[0]+rr(-1,1),c[1]+rr(-.8,.8),ROOMS[n]||"spider"])});
 /* outside spots keep their kind, moved onto the new walls; old inside spots are replaced by the rooms */
 P.sites.forEach(function(st){var ox=st[1],oz=st[2],ohw=P.fl[0]/2,ohd=P.fl[1]/2;if(Math.abs(ox)<ohw-.2&&Math.abs(oz)<ohd-.2)return;
  var nx=Math.abs(ox)>=ohw-.2?Math.sign(ox)*(hw+(Math.abs(ox)-ohw)):ox*W/P.fl[0],nz=Math.abs(oz)>=ohd-.2?Math.sign(oz)*(hd+(Math.abs(oz)-ohd)):oz*D/P.fl[1];sites.push([st[0],nx,nz,st[3]])});
 var bx=[];rc.forEach(function(r){var n0=bx.length;furnishRoom(bx,r[0],r[1],cw,cd,gap,r[2],false);if(bx.length===n0)furnishRoom(bx,r[0],r[1],cw,cd,gap,"_small",false)});
 Q.fl=[W,D];Q.iw=iw;Q.sites=sites;Q.bx=bx;Q.rc10=rc;Q.up10=[];Q.cw=cw;Q.cd=cd;Q.gap=gap;Q.st2=0;return key};

