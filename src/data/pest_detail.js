/* More detail for every pest, weed, lawn disease, nest and sick tree. Looks only: size, speed, spots and treatment stay the same.
   In plGeo:  var b=new PLB(id);  ->  var b=new PLB(id),fin=plDetail(b,kind,k);   and before b.done(...):  fin();
   It listens to each shape a model already draws and adds finer ones, so every present and later model gets it.
   It never uses b.r(), so the random layout of each model stays exactly as it was. */
(function(R){
var FUR=/^(rodent|roofrat|mouse|vole|mole|gopher|squirrel|raccoon|skunk|opossum|armadillo|groundhog|rabbit|bat)$/,BIRD=/^(pigeon|sparrow|starling|woodpecker|goose|crow|gull|swallow)$/,NOFACE=/^(scale|adelgid|turfnema|snake|tick|flea|mealybug|gallmite)$/;
function sh(c,f){var r=c>>16&255,g=c>>8&255,b=c&255;function q(v){return Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)))}return q(r)<<16|q(g)<<8|q(b)}
var FINE=null,FORB=null;
function fine(o){if(!FINE){FINE=new o.OctahedronGeometry(1,2);FINE.computeVertexNormals();FORB=new o.OctahedronGeometry(1,1);FORB.computeVertexNormals()}return FINE}
/* lite: for the little crowds crawling on a sick tree */
function plDetail(b,kind,k,lite){var P=Object.getPrototypeOf(b),T3=R.T||R.THREE,crit=kind==="c",fur=crit&&FUR.test(k),bird=crit&&BIRD.test(k),bug=crit&&!fur&&!bird&&k!=="snake",MARK=crit&&/^(widow|recluse|spider)$/.test(k),/* keep their markings clear */heads=[],eyed=0,nose=null,n=0;fine(T3);
 /* f = draw the base shape, x = the extras: they belong to the same piece, so they vanish with it */
 function keep(f,x){f();var L=b.k.length;x();b.k.length=L;return b}
 function orb(c,r,x,y,z){P.orb.call(b,c,r,x,y,z)}
 function seg(c,w,x1,y1,z1,x2,y2,z2){P.seg.call(b,c,w,x1,y1,z1,x2,y2,z2)}
 function blob(c,rx,ry,rz,x,y,z,ax,ay,az){if(lite||MARK)return P.ball.call(b,c,rx,ry,rz,x,y,z,ax,ay,az);P.at.call(b,FINE,c,rx,ry,rz,x,y,z,ax,ay,az)}
 b.ball=function(c,rx,ry,rz,x,y,z,ax,ay,az){return keep(function(){blob(c,rx,ry,rz,x,y,z,ax,ay,az)},function(){var flat=!ax&&!ay&&!az;
  if(crit&&Math.abs(x)<.03)heads.push([z+rz,rx,ry,rz,x,y,z]);
  if(bug&&!MARK&&flat&&rx>=.09&&rz>=.12){(lite&&!/lacebug|lanternfly|mealybug|thrips|clearwing/.test(k)?[-.4,.05]:[-.5,.05,.5]).forEach(function(t){var q=Math.sqrt(1-t*t)*1.025;P.ball.call(b,sh(c,t===.05?.16:-.28),rx*q,ry*q,rz*.055,x,y,z+t*rz)})}
  if(fur){if(rx>=.12&&rz>=.26&&Math.abs(x)<.01){for(var i=0;i<14;i++){var u=(i%7)/6*1.5-.75,s=i<7?-.42:.42,q=Math.sqrt(Math.max(.05,1-u*u-s*s)),X=x+s*rx,Y=y+q*ry*.98,Z=z+u*rz;b.t3(sh(c,i%2?-.22:.16),[X-.02,Y,Z],[X+.02,Y,Z],[X+s*.03,Y+.035,Z-.07])}}
   else if(rx<.09&&rz<.04&&y>.12)P.ball.call(b,0xe0a898,rx*.6,ry*.62,rz*.7,x,y,z+rz*.75)}
  if(bird&&rz>.2)for(var j=0;j<6;j++)P.leaf.call(b,sh(c,j%2?-.16:.14),.1,.06,x+(j%3-1)*rx*.55,y+ry*(.72-.14*Math.abs(j%3-1)),z+(j<3?.02:-.12),3.14,.05);
  if(kind==="m"&&rx>.14)for(var m=0;m<5;m++){var a=m*1.257+rx*9;orb(sh(c,m%2?-.25:.18),rx*.13,x+Math.cos(a)*rx*.86,Math.max(.03,y+ry*.25),z+Math.sin(a)*rz*.86)}})};
 b.orb=function(c,r,x,y,z){return keep(function(){if(!lite&&r>.045||!crit&&r>.018)P.at.call(b,FORB,c,r,r,r,x,y,z);else orb(c,r,x,y,z)},function(){if(!crit)return;
  if(Math.abs(x)<.01){heads.push([z+r,r,r,r,x,y,z]);if(fur&&c===0x1a1010)nose=[y,z]}
  else if(r<=.075&&z>.14){eyed++;orb(0xffffff,r*.38,x+(x>0?1:-1)*r*.35,y+r*.6,z+r*.62)}})};
 b.seg=function(c,w,x1,y1,z1,x2,y2,z2){return keep(function(){seg(c,w,x1,y1,z1,x2,y2,z2)},function(){var dx=x2-x1,dy=y2-y1,dz=z2-z1,l=Math.sqrt(dx*dx+dy*dy+dz*dz)||.01;
  if(!crit){if(l<=.05)orb(sh(c,.2),w*.7,x2,y2,z2);else{orb(sh(c,.14),w*(kind==="m"?.5:.8),x2,y2,z2);seg(sh(c,-.2),w*1.35,x1+dx*.46,y1+dy*.46,z1+dz*.46,x1+dx*.54,y1+dy*.54,z1+dz*.54)}return}
  if(fur)return;if(lite){orb(sh(c,-.2),w,x2,y2,z2);if(/turfnema|lacebug|lanternfly|mealybug|thrips/.test(k))orb(sh(c,.2),w,x1,y1,z1);return}if(l<.06||k==="mealybug"){orb(sh(c,-.15),w*.9,x2,y2,z2);if(k==="mealybug")seg(sh(c,-.12),w*.8,x1,y1+.02,z1,x2,y2+.03,z2);return}if(k==="snake"||k==="turfnema"){/* scales: a dark saddle and a pale belly line */seg(sh(c,-.3),w*.7,x1,y1+w*.2,z1,x2,y2+w*.2,z2);seg(sh(c,.3),w*.8,x1,y1-w*.14,z1,x2,y2-w*.14,z2);return}if(y2<=0&&y1>y2){/* a leg: knee joint, foot and two toes */orb(sh(c,.18),w*.85,x1,y1,z1);var o=x2<0?-1:1;[-.7,.7].forEach(function(t){seg(sh(c,-.3),w*.55,x2,y2+w*.3,z2,x2+o*w*1.5,y2+w*.2,z2+t*w*2.2)})}
  else if(w<=.045)orb(sh(c,-.2),w*.95,x2,y2,z2);else seg(sh(c,-.22),w*1.1,x1+dx*.42,y1+dy*.42,z1+dz*.42,x1+dx*.58,y1+dy*.58,z1+dz*.58)})};
 b.cyl=function(c,r1,r0,h,x,y,z,rx,ry,rz){return keep(function(){P.cyl.call(b,c,r1,r0,h,x,y,z,rx,ry,rz)},function(){
  if(fur&&r0===.045&&!rx){/* a paw with claws */P.ball.call(b,sh(c,.12),.055,.035,.075,x,.035,z+.035);[-1,0,1].forEach(function(t){seg(0xe8e0d0,.014,x+t*.03,.03,z+.09,x+t*.034,.008,z+.14)})}
  else if(!crit&&(rx||rz||h<=.05)){var e=(rx?0:h*.5);P.cyl.call(b,sh(c,-.3),r1*.62,r0*.62,h*1.12,x,y,z,rx,ry,rz);if(k==="wasp"||k==="ratburrow"||k==="muddauber")P.cyl.call(b,sh(c,.2),r1*1.06,r0*1.06,h*.3,x,y,z,rx,ry,rz)}
  else if(!rx&&!rz&&h>.05&&!crit){[-.32,.1,.36].forEach(function(t){var r=(r0+(r1-r0)*(t+.5))*1.05;P.cyl.call(b,sh(c,t===.1?.12:-.2),r,r,h*.05,x,y+h*t,z)})}})};
 b.leaf=function(c,l,w,x,y,z,ry,up,mid){return keep(function(){P.leaf.call(b,c,l,w,x,y,z,ry,up,mid)},function(){var s=Math.sin(ry),q=Math.cos(ry),u=Math.sin(up||0),f=Math.cos(up||0),e=Math.min(.01,w*.12);if(u<0){}
  function v(t,L,W2){P.leaf.call(b,sh(c,t?-.18:kind==="c"?-.3:.22),L,W2,x-s*u*e,y+f*e,z-q*u*e,ry+t,up,mid)}
  v(0,l*.94,w*.17);if(!crit){v(.12,l*.7,w*.1);if(k==="spurge"||k==="gravelweed")v(-.12,l*.7,w*.1)}if(crit&&l>.25){v(.13,l*.8,w*.09);v(-.13,l*.8,w*.09)}})};
 b.tag=function(c,w,h,x,y,z,nx,ny,nz,roll){return keep(function(){P.tag.call(b,c,w,h,x,y,z,nx,ny,nz,roll)},function(){var l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1,e=.012/l;P.tag.call(b,sh(c,-.22),w*.4,h*.4,x+nx*e,y+ny*e,z+nz*e,nx,ny,nz,(roll||0)+.8)})};
 b.disc=function(c,r,x,y,z,N,st){return keep(function(){P.disc.call(b,c,r,x,y,z,(N||10)*2,st)},function(){if(kind==="m")P.ring.call(b,sh(c,.25),r*.96,r*1.05,x,y+.003,z,20)})};
 b.ring=function(c,a,d,x,y,z,N){return keep(function(){P.ring.call(b,c,a,d,x,y,z,(N||16)*2)},function(){})};
 b.box=function(c,w,h,d,x,y,z,rx,ry,rz){return keep(function(){P.box.call(b,c,w,h,d,x,y+(bug&&h<=.05?.012:0),z,rx,ry,rz)},function(){if(kind==="p"||kind==="w"){P.box.call(b,sh(c,-.2),w*1.04,h*.3,d*1.04,x,y-h*.2,z,rx,ry,rz)}if(!crit||w>.06)P.box.call(b,sh(c,.16),w*.7,h*1.12,d*.7,x,y+(bug&&h<=.05?.012:0),z,rx,ry,rz)})};
 return function(){delete b.k_;if(!crit)return;var L=b.k.length;
  if(nose)[-1,1].forEach(function(s){for(var i=0;i<3;i++)seg(0xe8e4dc,.007,s*.03,nose[0]-.01,nose[1]-.05,s*.17,nose[0]+(i-1)*.045,nose[1]-.09)});
  if(bug&&!NOFACE.test(k)&&heads.length){/* a face for every bug that hasn't got one */heads.sort(function(a,c){return c[0]-a[0]});var h=heads[0],r=Math.min(h[1],h[2]);
   [-1,1].forEach(function(s){if(!eyed){orb(0x0c0c0c,r*.34,h[4]+s*h[1]*.62,h[5]+h[2]*.42,h[6]+h[3]*.55);orb(0xffffff,r*.13,h[4]+s*h[1]*.74,h[5]+h[2]*.66,h[6]+h[3]*.74)}
    if(!/moth|fly|mosquito|gnat|aphid|thrips/.test(k))seg(0x2a1a10,r*.2,h[4]+s*r*.45,h[5]-h[2]*.35,h[6]+h[3]*.75,h[4]+s*r*.12,h[5]-h[2]*.45,h[6]+h[3]*1.25)})}
  b.k.length=L}}
R.plDetail=plDetail;if(typeof module!=="undefined"&&module.exports)module.exports={plDetail:plDetail}})(typeof window!=="undefined"?window:this);
