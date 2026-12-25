/* Forest floor, meadows and water's edge (split from trees.js, loads after it) */
/* ---------- the forest floor, meadows and the water's edge ---------- */
function floor17(C,R,B){var x0=C.cx*CS,z0=C.cz*CS,L=land17(x0+1,z0+1),t=L.t,sn=sn17(),r=mulberry(Math.floor(h2(C.cx,C.cz,wsd()+1705)*4294967296)),n={forest:26,mtn:16,rural:12,lake:22,suburb:4}[t]||0,win=sn===3;
 for(var i=0;i<n;i++){var x=x0+2+r()*(CS-4),z=z0+2+r()*(CS-4),u=r(),a=r()*6.28,s=.7+r()*.7,j,q=mulberry(Math.floor(r()*1e9));if(Math.max(Math.abs(x),Math.abs(z))<TH+4||inRects(x,z,R,2)||inBuilding(x,z,1.2)||roadDist(x,z)<8)continue;var y=gH(x,z);
  if(y<-.1){/* cattails and lily pads */if(y>-1.1&&!win){for(j=0;j<5;j++){var cx=x+(q()-.5)*1.8,cz=z+(q()-.5)*1.8;B.limb([cx,y,cz],[cx+.1,1.1,cz],.05,0x6a9a44,.03);B.add(.1,.32,.1,0x6a4020,cx+.1,1.15,cz)}}continue}if(y>24)continue;
  if(t==="forest"||t==="mtn"){
   if(u<.12){var ca=Math.cos(a)*1.5*s,sa=Math.sin(a)*1.5*s;B.limb([x-ca,y+.25,z-sa],[x+ca,y+.25,z+sa],.5*s,0x6a5038,.42*s);if(!win)B.blob(x,y+.46*s,z,.4*s,.1,.3*s,0x6a9a44,a);if(q()<.5)for(j=0;j<3;j++){B.add(.05,.16,.05,0xf0e8d8,x+ca*.3*j,y+.55*s,z+sa*.3*j);B.cone(x+ca*.3*j,y+.6*s,z+sa*.3*j,.13,.1,0xc8502a,a,5)}}
   else if(u<.22){B.cone(x,y-.1,z,.42*s,.9*s,0x6a5038,a,6);B.add(.42*s,.08,.42*s,0xc8a878,x,y+.42*s,z)}
   else if(u<.32){B.blob(x,y+.2*s,z,.6*s,.42*s,.5*s,0x8a867c,a);if(!win)B.blob(x-.1,y+.42*s,z,.38*s,.24*s,.34*s,0x6f8f4a,a+1)}
   else if(u<.75){if(win)continue;for(j=0;j<7;j++){var f=a+j*.9,c=sn===2?0xa08a3a:j%2?0x4f9440:0x3f8038;B.tri3([x,y+.05,z],[x+Math.cos(f-.2)*.45*s,y+.42*s,z+Math.sin(f-.2)*.45*s],[x+Math.cos(f+.1)*.85*s,y+.2*s,z+Math.sin(f+.1)*.85*s],c)}}
   else drawBushAt(B,sn===2?"burning":"holly",x,y,z,q,sn,.9*s)}
  else{if(win)continue;if(u<.6){var fc=[0xf4d030,0xffffff,0xa060d0,0xe85a8a,0x5a80e0,0xf08030][Math.floor(q()*6)];for(j=0;j<8;j++){var fx=x+(q()-.5)*3.2,fz=z+(q()-.5)*3.2,fy=gH(fx,fz);B.add(.04,.3,.04,0x5a9a3c,fx,fy+.15,fz);B.add(.15,.1,.15,sn===2?mixC(fc,0xa08040,.6):fc,fx,fy+.33,fz)}}
   else for(j=0;j<8;j++){var g=a+j*.785;B.tri3([x-Math.sin(g)*.1,y,z+Math.cos(g)*.1],[x+Math.sin(g)*.1,y,z-Math.cos(g)*.1],[x+Math.cos(g)*.5*s,y+.9*s,z+Math.sin(g)*.5*s],sn>1?0xc8b070:0x8fb050)}}}}
function drawBushAt(B,k,x,y,z,r,sn,s){var W=new Batch();drawBush(W,k,0,0,r,sn);var o=B.p.length/3;for(var i=0;i<W.p.length;i+=3)B.p.push(x+W.p[i]*s,y+W.p[i+1]*s,z+W.p[i+2]*s);for(i=0;i<W.n.length;i++){B.n.push(W.n[i]);B.c.push(W.c[i])}for(i=0;i<W.i.length;i++)B.i.push(W.i[i]+o)}
