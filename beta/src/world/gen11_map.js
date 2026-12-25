/* Highways on the map (split from gen11.js, loads after it) */
/* ---------- the map: highways ---------- */
var DM11=drawMap;drawMap=function(c,S,big,view){DM11(c,S,big,view);if(!G11ON||!c)return;var v=view||{cx:0,cz:0,z:1},g=c.getContext("2d"),W=c.width,H=c.height,k=H/(400*MS+(GEN>=3?70:0))*v.z,
 X=function(x){return (x-v.cx)*k+W/2},Z=function(z){return (z-v.cz)*k+H/2},Sz=twS(),hw=W/2/k,hh=H/2/k,gx0=Math.floor((v.cx-hw)/Sz)-2,gx1=Math.floor((v.cx+hw)/Sz)+1,gz0=Math.floor((v.cz-hh)/Sz)-2,gz1=Math.floor((v.cz+hh)/Sz)+1;
 if((gx1-gx0)*(gz1-gz0)>500)return;g.save();g.lineCap="round";g.lineJoin="round";
 [[Math.max(5,20*k),"#8a5a10"],[Math.max(3,15*k),"#f0b030"]].forEach(function(st){g.lineWidth=st[0];g.strokeStyle=st[1];
  for(var i=gx0;i<=gx1;i++)for(var j=gz0;j<=gz1;j++)for(var d=0;d<2;d++){var E=hwEdge(i,j,d);if(!E)continue;g.beginPath();E.P.forEach(function(p,n){var x=X(p[0]),z=Z(p[1]);n?g.lineTo(x,z):g.moveTo(x,z)});g.stroke()}});g.restore()};

