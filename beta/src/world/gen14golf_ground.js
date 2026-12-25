/* The course's ground (split from gen14golf.js, loads after it) */
/* which course (if any) is at x,z, with a margin */
function golfAt(x,z,m){if(!G14ON||GB13)return null;m=m||0;var S=twS(),gx=Math.floor(x/S),gz=Math.floor(z/S);
 if(Math.abs(x)<S*1.2&&Math.abs(z)<S*1.2){var G0=golfOf(startTown());if(G0&&x>=G0.x0-m&&x<G0.x1+m&&z>=G0.z0-m&&z<G0.z1+m)return G0}
 for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var t=twCell(gx+i,gz+j);if(!t)continue;var G=golfOf(t);if(G&&x>=G.x0-m&&x<G.x1+m&&z>=G.z0-m&&z<G.z1+m)return G}return null}
/* what the ball sits on */
function golfLie(G,x,z){if(!G||x<G.x0||x>=G.x1||z<G.z0||z>=G.z1)return "out";var p=gL(G,x,z),u=p[0],v=p[1];
 for(var i=0;i<G.ponds.length;i++){var P=G.ponds[i];if(Math.pow((u-P[0])/P[2],2)+Math.pow((v-P[1])/P[3],2)<1)return "water"}
 for(var h=0;h<9;h++){var H=G.holes[h];
  for(var b=0;b<H.bk.length;b++){var B=H.bk[b];if(Math.pow((u-B[0])/B[2],2)+Math.pow((v-B[1])/B[3],2)<1)return "sand"}
  if(Math.pow((u-H.green[0])/H.gr[0],2)+Math.pow((v-H.green[1])/H.gr[1],2)<1)return "green";
  if(Math.abs(u-H.tee[0])<5&&Math.abs(v-H.tee[1])<4)return "tee";
  for(var k=0;k<H.fw.length-1;k++){var a=H.fw[k],c=H.fw[k+1];if((u-a[0])*(u-c[0])<=0){var t=(u-a[0])/((c[0]-a[0])||1),vc=a[1]+(c[1]-a[1])*t;if(Math.abs(v-vc)<H.fwW/2)return "fairway"}}}
 if(u<62)return "rough";return "rough"}

/* the course's ground is level (it's shaped by the builders) */
var GH13=gH;gH=function(x,z){var h=GH13(x,z);if(!G14ON)return h;var G=golfAt(x,z,26);if(!G)return h;
 var e=Math.min(x-G.x0,G.x1-x,z-G.z0,G.z1-z);return h+(.02-h)*sstep(-26,4,e)};
/* roads stop at the course fence; lots, farms, trees and other places keep off it */
var TC13g=trackCut;trackCut=function(x,z){return TC13g(x,z)||!!golfAt(x,z,3)};
var THT13=trackHit;trackHit=function(a,b,c,d){if(THT13(a,b,c,d))return true;if(!G14ON)return false;var pts=[[a,b],[c,d],[a,d],[c,b],[(a+c)/2,(b+d)/2]];for(var i=0;i<5;i++)if(golfAt(pts[i][0],pts[i][1],4))return true;return false};
var FA13=flatAt;flatAt=function(x,z){if(!FA13(x,z))return false;return !(G14ON&&golfAt(x,z,6))};
var CTR13=ctree;ctree=function(x,z,s,pine,solid){if(G14ON&&golfAt(x,z,4))return;return CTR13(x,z,s,pine,solid)};
if(typeof landOK==="function"){var LOK13=landOK;landOK=function(x,z){return LOK13(x,z)&&!(G14ON&&golfAt(x,z,10))}}

