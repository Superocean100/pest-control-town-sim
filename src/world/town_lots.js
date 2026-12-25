/* Placing a property (split from town.js, loads after it) */
function placeLot(key,x,z,f,blk){var BK=PROP[key].base||key,P=PROP[key],W=P.fl[0],D=P.fl[1],hw=W/2,hd=D/2,yd=P.yd,g=P.gap||3,
 wc=rpick(WALLC[BK]),rc=rpick(ROOFC[BK]),bi=BL.length,b=buildProp(key,x,z,f,wc,rc);BL.push(b);
 var L0={x:x,z:z,f:f,bi:bi,prop:key,dn:blk.name,bt:blk.t,wc:wc,lawn:null,rocks:[],h0:55+Math.round(RN()*35)};
 function lc(cx,cz,w,d){var p=lw(L0,cx,cz);return{x:p[0],z:p[1],w:w,d:d}}
 function add(cx,cz,w,h,d,c,y,solid){var p=lw(L0,cx,cz);WB.add(w,h,d,c,p[0],y==null?h/2:y,p[1]);if(solid)col(p[0],p[1],w,d)}
 var res=(BK==="shack"||BK==="house"||BK==="mansion")&&!P.tight;/* tight town lots (version 9) have no side fences */
 if(P.pave){var pw=key==="hq"?34:W+4;add(0,hd+yd/2+.3,pw,.05,yd-.6,0x56585c,.075);L0.pave=lc(0,hd+yd/2+.3,pw,yd-.6);
  if(key==="hq"){for(var i=0;i<5;i++){add(-14+7*i,hd+9.5,.25,.06,6,0xeeeeee,.1);add(-14+7*i,hd+17.5,.25,.06,6,0xeeeeee,.1)}}
  else for(var i=0;i<Math.floor(pw/5);i++)add(-pw/2+2.5+i*5,hd+yd/2+.5,.25,.06,4,0xeeeeee,.1);
  if(key==="restaurant"){[-6,6].forEach(function(px){add(px,hd+2.5,.15,2.2,.15,0x666666);add(px,hd+2.5,2.6,.2,2.6,rpick([0xd9534f,0x3b82d9,0xf2a900]),2.3)})}
  if(key==="mall"){[-15,15].forEach(function(px){add(px,hd+1.6,7,.45,2,0x8a7a6a);add(px-2,hd+1.6,1,.9,1,0x3f8a3a);add(px+2,hd+1.6,1,.9,1,0x3f8a3a)});
   for(var i=0;i<4;i++)if(RN()<.7)(function(){var p=lw(L0,-18+i*12,hd+8);carBox(p[0],p[1],rpick([0xd9534f,0x5bc0de,0xf0ad4e,0x8e8e8e,0x333333]))})()}}
 if(P.drive){var dr=lc(hw+3.2,hd+yd/2,3.4,yd);L0.pave=dr;WB.add(dr.w,.06,dr.d,0xb8b4aa,dr.x,.08,dr.z);
  if(RN()<.6){var cp=lw(L0,hw+3.2,hd+yd/2+.5);carBox(cp[0],cp[1],rpick([0xd9534f,0x5bc0de,0xf0ad4e,0x8e8e8e,0x7a5cc2,0x222222,0xeeeeee]))}
  add(hw+5.6,hd+yd-.8,.15,1.1,.15,0x555555);add(hw+5.6,hd+yd-.8,.5,.4,.8,rpick([0x333333,0x2f5d9a,0xaa3333]),1.2)}
 if(P.lawn){var x0=P.pool?-1:-hw-3,x1=P.drive?hw+1.3:hw+3;L0.lawn=lc((x0+x1)/2,hd+2.6+(yd-3.6)/2,x1-x0,yd-3.6);
  WB.add(1.6,.1,yd-2.6,0xcfc6b0,lw(L0,0,0)[0],.085,lw(L0,0,hd+1.3+(yd-2.6)/2)[1]);/* front path */
  if(RN()<.7){var tp=lw(L0,x1-1.8,hd+yd-2);tree(tp[0],tp[1],.8,true)}}
 if(P.pool){var pp=lc(-hw/2-1.5,hd+yd/2+.5,8,5);WB.add(8.6,.1,5.6,0xe8e4d8,pp.x,.08,pp.z);WB.add(8,.14,5,0x3fa9e0,pp.x,.1,pp.z)}
 if(P.rock){var a=-hw+.6,bb=-g/2-.5,c2=g/2+.5,d2=hw-.6;[[a,bb],[c2,d2]].forEach(function(s){if(s[1]-s[0]<1.5)return;var r=lc((s[0]+s[1])/2,hd+1.3,s[1]-s[0],1.8);L0.rocks.push(r);
   WB.add(r.w,.12,r.d,bedMulch(r)?0x5a3a24:0x9a9184,r.x,.1,r.z);WB.add(r.w+.2,.2,.15,0x7a7068,r.x,.12,r.z+.95*f);
   for(var i=0;i<Math.floor(r.w/1.6);i++){var px=r.x-r.w/2+.8+i*1.6;if(RN()<.5)bush(px,r.z);else WB.add(.4,.25,.35,0xb0a898,px,.25,r.z+(RN()-.5))}})}
 if(res){var fc=rpick([0xf4f1ea,0x9a7a52,0x7a6a5a]),xl=-lotLeft(key,1)+.4,xr=P.fl[0]/2+4+(P.drive?5:0)-.4,zb=-hd-2.9,zf=hd+.6,len=zf-zb;
  [xl,xr].forEach(function(px){add(px,zb+len/2,.15,.9,len,fc,.45,true)});add((xl+xr)/2,zb,xr-xl,.9,.15,fc,.45,true);
  if(RN()<.5){var sp=lw(L0,(xl+xr)/2+rr(-3,3),zb+1.6);WB.add(2.2,1.8,1.6,rpick([0x8a6a4a,0x6a7a8a]),sp[0],.9,sp[1]);col(sp[0],sp[1],2.2,1.6)}
  if(RN()<.5){var tp2=lw(L0,xl+2,zb+1.8);tree(tp2[0],tp2[1],.7,true)}}
 if(BK==="shack"&&RN()<.7){add(hw+1.4,hd+1.5,.6,.9,.6,0x3a5a3a,null,true);add(-hw-1.2,-hd-1,.7,.9,.7,0x5a5a5a,null,true)}
 if(key==="warehouse"){add(-hw-2.5,0,3.6,2.6,9,rpick([0xb33a3a,0x3a6ab3,0xe0e0e0]),null,true)}
 if(key==="hq"){HQ=L0;HQM=lw(L0,0,4)}
 if(key==="supply"){SUP=L0;SUPM=lw(L0,0,3);SUPS.push(SUPM);SUPLS.push(L0)}
 if(P.units)P.units.forEach(function(u,ui){var o={};for(var k in L0)o[k]=L0[k];o.u=u;o.ui=ui;o.lawn=null;o.rocks=[];LOTS.push(o)});
 else if(P.sites.length){L0.u=null;L0.ui=0;LOTS.push(L0)}
 return L0}

function filler(k,x,z,w,d,f){if(k==="tower"){var h=rr(12,30),c=rpick([0xc9b99a,0xa9b7c2,0xd4a373,0x9aa38a,0xb0b0b8]);WB.add(w,h,d,c,x,h/2,z);col(x,z,w,d);
  for(var y=3;y<h-1;y+=3.2)[-1,1].forEach(function(s){GB.add(w*.8,1.3,.1,0xbfe3f5,x,y,z+s*(d/2+.06))});WB.add(w*.5,1,d*.5,0x777777,x,h+.5,z)}
 else{for(var i=0;i<3;i++){var c=rpick([0xb33a3a,0x3a6ab3,0x3a9a5a,0xd09a3a]);WB.add(Math.min(w,12),2.6,2.5,c,x,1.3+(i===2?2.6:0),z-d/4+(i%2)*2.8);}col(x,z,Math.min(w,12),6)}}

