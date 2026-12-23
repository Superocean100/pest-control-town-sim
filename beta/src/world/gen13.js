/* World version 13: roads that connect.
   - Town side streets run on to the next cross street instead of stopping in a field at the town's edge.
   - Highways stop where they first meet a town street (a T-junction), never in the middle of a block.
   - Country roads curve smoothly: how winding a road is changes gradually, so roads no longer jump sideways where
     one town's area meets the next.
   Everything here is worked out from the seed alone, so chunks still rebuild the same in any order.
   Versions 1-12 are untouched. */
var G13ON=false;
var GA13=g9Apply;g9Apply=function(g){GA13(g);G13ON=g>=13};
/* smooth "how far from any town" value: the smallest of every nearby town's own distance (each smooth, so the minimum is too) */
function townE(x,z){var S=twS(),gx=Math.floor(x/S),gz=Math.floor(z/S),e=9;
 for(var i=-2;i<=2;i++)for(var j=-2;j<=2;j++){var c=twCell(gx+i,gz+j);if(!c)continue;var v=(Math.hypot(x-c.X,z-c.Z)-c.R)/Math.max(60,c.R);if(v<e)e=v}return e}
var WF13=windF;windF=function(x,z){if(!G13ON)return WF13(x,z);if(!G11ON)return 0;return sstep(.15,1,townE(x,z))*sstep(TH+250,TH+600,Math.max(Math.abs(x),Math.abs(z)))};
/* the full north-south streets (whole and half lines) on either side of x, at height z */
function fullX(x,z){var L=-1e9,R=1e9,seen={};[-480,-240,0,240,480].forEach(function(d){kNear(x+d).forEach(function(k){if(qk(k)||seen[k])return;seen[k]=1;var p=roadXk(k,z);if(p<=x&&p>L)L=p;if(p>=x&&p<R)R=p})});return [L,R]}
function inTownSt(x,z){return !!townAt(x,z)&&TWd<=.92}
/* a side street is on for a whole block (cross street to cross street) when any part of that block is in town
   (zqOn uses the seed only: no racetrack or airport checks, so highways can use it without going round in circles) */
function zqOn(k,x){var z=roadZk(k,x);if(inTownSt(x,z))return true;var b=fullX(x,z);if(b[0]<-1e8||b[1]>1e8)return false;
 return inTownSt(b[0]+1,roadZk(k,b[0]+1))||inTownSt(b[1]-1,roadZk(k,b[1]-1))||inTownSt((b[0]+b[1])/2,roadZk(k,(b[0]+b[1])/2))}
var ZL13=zLineOn;zLineOn=function(k,x){if(!G13ON||!qk(k))return ZL13(k,x);return zqOn(k,x)&&ZL8(k,x)};
/* is there a town street (not a highway) right here? seed-only checks, no lot or chunk state */
function streetNear(x,z,r){if(!inTownSt(x,z))return false;
 if(kNear(x).some(function(k){return Math.abs(roadXk(k,z)-x)<r&&(qk(k)?false:true)}))return true;
 return kNear(z).some(function(k){return Math.abs(roadZk(k,x)-z)<r&&(qk(k)?zqOn(k,x):true)})}
var HE13=hwEdge;hwEdge=function(gx,gz,dir){var H=HE13(gx,gz,dir);if(!G13ON||!H||H.c13)return H;H.c13=1;
 /* walk out from the middle toward each town; the highway ends at the first town street it meets */
 var P=H.P,n=P.length,m=n>>1,i0=0,i1=n-1;
 for(var i=m;i>=0;i--)if(streetNear(P[i][0],P[i][1],4)){i0=i;break}
 for(var j=m;j<n;j++)if(streetNear(P[j][0],P[j][1],4)){i1=j;break}
 if(i1-i0<4)return H;var P2=P.slice(i0,i1+1),cum=[0];for(var q=1;q<P2.length;q++)cum.push(cum[q-1]+Math.hypot(P2[q][0]-P2[q-1][0],P2[q][1]-P2[q-1][1]));
 var x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;P2.forEach(function(p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])});
 H.P=P2;H.cum=cum;H.L=cum[cum.length-1];H.x0=x0;H.x1=x1;H.z0=z0;H.z1=z1;return H};
