/* Road surfaces by place, version 13 worlds only.
   Highways stay paved. Town and city streets are paved; leaving town they turn to gravel, then to dirt lanes
   in the open country. The bigger the place, the further its paving reaches. */
var DIRT13=true;
function surf13(x,z){var e=townE(x,z),t=nearTown(x,z),big=t&&t.t.kind==="city"?.35:t&&t.t.kind==="town"?.2:0;return e<.12+big?0:e<.55+big?1:2}
/* the cross streets on either side of z along a north-south road */
function fullZ(x,z){var L=-1e9,R=1e9,seen={};[-480,-240,0,240,480].forEach(function(d){kNear(z+d).forEach(function(k){if(qk(k)||seen[k])return;seen[k]=1;var p=roadZk(k,x);if(p<=z&&p>L)L=p;if(p>=z&&p<R)R=p})});return [L,R]}
/* one surface per block: judged at the middle of the block, so a road never changes surface between two cross streets */
function blockSurf(p,ew){var b=ew?fullX(p[0],p[1]):fullZ(p[0],p[1]);if(b[0]<-1e8||b[1]>1e8||b[1]-b[0]>700)return surf13(p[0],p[1]);var m=(b[0]+b[1])/2;
 return ew?surf13(m,p[1]+(roadZk(0,m)-roadZk(0,p[0]))*0):surf13(p[0],m)}
var RM13=roadMesh;roadMesh=function(P){if(!G13ON||!DIRT13)return RM13(P);var ew=Math.abs(P[P.length-1][0]-P[0][0])>Math.abs(P[P.length-1][1]-P[0][1]);
 var runs=[],cur=null;P.forEach(function(p,i){var s=blockSurf(p,ew);if(!cur||cur.s!==s){var q=cur&&cur.P[cur.P.length-1];cur={s:s,P:q?[q]:[]};runs.push(cur)}cur.P.push(p)});
 var wn=typeof season==="function"&&CO&&season()===3;
 runs.forEach(function(R){if(R.P.length<2)return;var P2=R.P;
  if(R.s===0)return RM13(P2);
  if(R.s===1){/* gravel road: wide, pale stone, no paint */bStrip(WB,P2,-5.5,5.5,.03,wn?0xe4e9ed:0x8f8a7c);bStrip(WB,P2,-4.4,4.4,.055,wn?0xdde3e8:0xb3ab98);bStrip(WB,P2,-2.2,-1.4,.06,wn?0xd6dce1:0xa39b88);bStrip(WB,P2,1.4,2.2,.06,wn?0xd6dce1:0xa39b88);return}
  /* dirt lane: narrow brown track with two wheel ruts and grass down the middle */
  bStrip(WB,P2,-3.6,3.6,.03,wn?0xe4e9ed:0x8a6f4c);bStrip(WB,P2,-2.4,-1.2,.05,wn?0xd8dee3:0x6f5638);bStrip(WB,P2,1.2,2.4,.05,wn?0xd8dee3:0x6f5638);bStrip(WB,P2,-.5,.5,.05,wn?0xe4e9ed:0x6e9a48)})};
