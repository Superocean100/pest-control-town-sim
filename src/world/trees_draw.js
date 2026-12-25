/* Drawing one tree (split from trees.js, loads after it) */
/* draw one tree. r = its own random numbers */
function drawTree(B,id,x,y,z,s,r,sn){var Q=TREES[id],a=r()*6.28,ca=Math.cos(a),sa=Math.sin(a),tone=.94+r()*.12,i,win=sn===3,bark=Q.t;function X(dx,dz){return x+(dx*ca+dz*sa)*s}function Z(dx,dz){return z+(-dx*sa+dz*ca)*s}function pt(dx,dy,dz){return[X(dx,dz),y+dy*s,Z(dx,dz)]}
 function shade(c){var k=new T.Color(c).multiplyScalar(tone);k.r=Math.min(1,k.r);k.g=Math.min(1,k.g);k.b=Math.min(1,k.b);return k.getHex()}
 function trunk(h,w2){B.limb([x,y-.3,z],[x,y+h*s,z],Q.w*s*1.15,bark,(w2||Q.w*.7)*s)}
 /* cones: spruces and firs */
 if(Q.v){var bare=win&&Q.k==="d",cc=Q.cs?Q.cs[Math.min(sn,2)]:Q.c;trunk(Q.h+(bare?1.4:.3));Q.v.forEach(function(v,j){if(bare){for(var q=0;q<3;q++){var an=j*1.3+q*2.1;B.limb(pt(0,v[0]+.3,0),pt(Math.cos(an)*v[1]*.9,v[0]+.45,Math.sin(an)*v[1]*.9),.07*s,bark,.03*s)}return}
   var c=shade(j%2?cc:mixC(cc,0x000000,.1));B.cone(x,y+v[0]*s,z,v[1]*s,v[2]*s,c,a+j*.5,7);if(win)B.cone(x,y+(v[0]+v[2]*.45)*s,z,v[1]*.6*s,v[2]*.6*s,0xeef3f6,a+j*.5,7)});return}
 var full=!(win&&Q.k==="d")&&Q.k!=="s",vase=Q.x==="vase",cl=Q.c?sn===2?Q.c[2][Math.floor(r()*Q.c[2].length)]:Q.c[Math.min(sn,1)]:0;if(win&&Q.k==="e")cl=Q.c[1];
 var fl=Q.f&&Q.f[0]===sn?Q.f[1+Math.floor(r()*(Q.f.length-1))]:null;
 if(Q.x==="palm"){var lx=(r()-.5)*.9,lz=(r()-.5)*.9,m=pt(lx*.35,Q.h*.5,lz*.35),e=pt(lx,Q.h,lz);B.limb([x,y-.3,z],m,Q.w*s*1.2,bark,Q.w*s*.9);B.limb(m,e,Q.w*s*.9,mixC(bark,0x5a4a34,.25),Q.w*s*.8);
  for(i=0;i<9;i++){var an=i*.698+r()*.2,up=i%2?.55:.15,c=shade(i%3?cl:mixC(cl,0xc8d060,.2)),p1=[e[0]+Math.cos(an)*.75*s,e[1]+up*s,e[2]+Math.sin(an)*.75*s],p2=[e[0]+Math.cos(an)*1.5*s,e[1]-(i%2?.15:.75)*s,e[2]+Math.sin(an)*1.5*s],nx=-Math.sin(an)*.2*s,nz=Math.cos(an)*.2*s;
   B.tri3([e[0]-nx*.3,e[1],e[2]-nz*.3],[p1[0]+nx,p1[1],p1[2]+nz],[p1[0]-nx,p1[1],p1[2]-nz],c);B.tri3([p1[0]+nx,p1[1],p1[2]+nz],p2,[p1[0]-nx,p1[1],p1[2]-nz],c)}B.blob(e[0],e[1],e[2],.24*s,.24*s,.24*s,0x8a7a4a,a);return}
 if(Q.x==="cypress"){B.cone(x,y-.1,z,.75*s,2*s,bark,a,6);trunk(5,.1);for(i=0;i<(full?4:0);i++)B.cone(x,y+(1.9+i*.95)*s,z,(1-i*.2)*s,1.5*s,shade(i%2?cl:mixC(cl,0,.1)),a+i*.6,6);if(!full)for(i=0;i<7;i++){var h=2+i*.42,w=1-i*.11;B.limb(pt(0,h,0),pt(Math.cos(i*2.2)*w,h+.25,Math.sin(i*2.2)*w),.09*s,bark,.03*s)}
  for(i=0;i<3;i++)B.cone(X(Math.cos(i*2.3)*1.1,Math.sin(i*2.3)*1.1),y-.1,Z(Math.cos(i*2.3)*1.1,Math.sin(i*2.3)*1.1),.13*s,.55*s,bark,a,5);return}
 if(Q.x==="stems"){for(i=0;i<3;i++)B.limb(pt(Math.cos(i*2.1)*.1,-.1,Math.sin(i*2.1)*.1),pt(Math.cos(i*2.1)*.42,Q.h+.7,Math.sin(i*2.1)*.42),Q.w*s,bark,Q.w*.6*s)}
 else if(vase){trunk(Q.h);Q.b.forEach(function(b){B.limb(pt(0,Q.h-.15,0),pt(b[0]*.85,b[1]-.1,b[2]*.85),Q.w*.6*s,bark,Q.w*.25*s)})}
 else trunk(Q.h+(full?.5:1.2),full?null:Q.w*.4);
 if(Q.x==="birch")for(i=0;i<4;i++)B.add(Q.w*1.02*s,.07*s,Q.w*1.02*s,0x3a3834,x,y+(.4+i*.62)*s,z);
 if(Q.x==="patch")for(i=0;i<4;i++)B.add(Q.w*.62*s,.4*s,Q.w*1.04*s,0x9c8a68,x+(i%2?.1:-.1)*s,y+(.35+i*.6)*s,z);
 if(Q.k==="s"||!full){var bh=Q.k==="s"?Q.h:Q.h+1.1,nb=Q.k==="s"?5:7;for(i=0;i<nb;i++){var h1=bh*(.55+.45*i/nb),an2=i*2.4,w1=(1.15-.09*i)*(Q.k==="s"?.7:1);B.limb(pt(0,h1,0),pt(Math.cos(an2)*w1,h1+.75,Math.sin(an2)*w1),.13*s,bark,.04*s)}if(win&&Q.k!=="s")B.limb(pt(0,bh,0),pt(.1,bh+1,.1),Q.w*.4*s,bark,.04*s);return}
 Q.b.forEach(function(b,j){var c=fl&&!(Q.x==="stems"&&j===0)?mixC(fl,cl,j%3===2?.25:.06):j%2?mixC(cl,0x000000,.08):cl;if(win)c=mixC(c,0xf2f6f8,j===Q.b.length-1?.6:.18);B.blob(X(b[0],b[2]),y+b[1]*s,Z(b[0],b[2]),b[3]*s,b[4]*s,b[5]*s,shade(c),a+j)});
 if(Q.x==="weep")for(i=0;i<10;i++){var a3=i*.628,rd=1.12+.16*(i%2),ln=1.7+.7*r();B.limb(pt(Math.cos(a3)*rd,3.8,Math.sin(a3)*rd),pt(Math.cos(a3)*(rd+.1),3.8-ln,Math.sin(a3)*(rd+.1)),.42*s,shade(i%2?cl:mixC(cl,0,.1)),.16*s)}
 if(Q.x==="moss")for(i=0;i<5;i++){var a4=i*1.26+.4;B.limb(pt(Math.cos(a4)*1,2.3,Math.sin(a4)*1),pt(Math.cos(a4)*1.02,1.5,Math.sin(a4)*1.02),.14*s,0xa8b09a,.04*s)}
 if(Q.x==="magn"&&sn<2)for(i=0;i<6;i++){var a5=i*1.05,hh=1.8+i*.35;B.add(.22*s,.18*s,.22*s,0xfaf6ea,X(Math.cos(a5)*1.02,Math.sin(a5)*1.02),y+hh*s,Z(Math.cos(a5)*1.02,Math.sin(a5)*1.02))}
 if(Q.x==="apple"&&sn>0&&sn<3)for(i=0;i<7;i++){var a6=i*.9;B.add(.14*s,.14*s,.14*s,0xd02a24,X(Math.cos(a6)*.95,Math.sin(a6)*.75),y+(1.75+(i%3)*.3)*s,Z(Math.cos(a6)*.95,Math.sin(a6)*.75))}}

