/* Every front door can be walked through (every world version).
   Buildings with an even number of rooms across had an inside wall ending in the middle of the front doorway, so you
   couldn't get in. The piece of wall and any furniture standing in the doorway are left out when the building is made.
   No random numbers are used and nothing moves, so the rest of a world stays exactly the same. */
var DFX=new WeakSet();
function doorClear(P){if(!P||!P.fl||DFX.has(P))return;DFX.add(P);var g=P.gap||3,hd=P.fl[1]/2,cut=0,z1=hd;if(!P.iw)return;
 P.iw=P.iw.map(function(a){var x=a[0],z=a[1],w=a[2],d=a[3],f=z+d/2;if(w>.7||f<hd-1.4||Math.max(x-w/2+g/2,g/2-x-w/2)>=1.3||Math.abs(x)>g/2+w/2)return a;cut=1;if(d<6){z1=Math.min(z1,z-d/2);return null}z1=Math.min(z1,hd-2.6);return[x,z-1.3,w,d-2.6]}).filter(Boolean);
 /* furniture: keep the way in clear, and the new opening between the two front rooms */
 if(P.bx)P.bx=P.bx.filter(function(b){var l=Math.abs(b[0])-b[2]/2,f=b[1]+b[4]/2;return !(f>hd-1.9&&l<g/2+.05||cut&&f>z1+.2&&l<.9)})}
var BPd=buildProp;buildProp=function(key){doorClear(PROP[key]);return BPd.apply(this,arguments)};
