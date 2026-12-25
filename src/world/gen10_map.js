/* Town names on the map (split from gen10.js, loads after it) */
/* ---------- the map: town names, branch offices, and an arrow to the nearest town ---------- */
var DM10=drawMap;drawMap=function(c,S,big,view){DM10(c,S,big,view);if(!G10ON||!c||!CO)return;var v=view||{cx:0,cz:0,z:1},g=c.getContext("2d"),W=c.width,H=c.height,k=H/(400*MS+(GEN>=3?70:0))*v.z,
 X=function(x){return (x-v.cx)*k+W/2},Z=function(z){return (z-v.cz)*k+H/2},Sz=twS(),hw=W/2/k,hh=H/2/k,gx0=Math.floor((v.cx-hw)/Sz)-1,gx1=Math.floor((v.cx+hw)/Sz)+1,gz0=Math.floor((v.cz-hh)/Sz)-1,gz1=Math.floor((v.cz+hh)/Sz)+1;
 var LBL=[];if((gx1-gx0)*(gz1-gz0)<400){g.textAlign="center";var TL=[];for(var i=gx0;i<=gx1;i++)for(var j=gz0;j<=gz1;j++){var t0=twCell(i,j);if(t0)TL.push(t0)}TL.sort(function(p,q){return q.R-p.R});TL.forEach(function(t){var sx=X(t.X),sz=Z(t.Z);if(sx<-60||sx>W+60||sz<-30||sz>H+30)return;
   var big2=t.kind==="city"||t.kind==="town";g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=1;g.beginPath();g.arc(sx,sz,Math.max(3,t.R*k),0,6.283);g.stroke();
   var show=big2?(big||k>.25):(big&&k>.35);if(show){var fs=Math.round(Math.max(10,S/(big2?30:42)));g.font=(big2?"bold ":"")+fs+"px sans-serif";var tw2=g.measureText(t.name).width,bx0=sx-tw2/2-3,bz0=sz-fs,bx1=sx+tw2/2+3,bz1=sz+4;
    if(!LBL.some(function(q){return bx0<q[2]&&bx1>q[0]&&bz0<q[3]&&bz1>q[1]})){LBL.push([bx0,bz0,bx1,bz1]);g.fillStyle="rgba(0,0,0,.55)";g.fillText(t.name,sx+1,sz+1);g.fillStyle=big2?"#fff":"#e8e8d8";g.fillText(t.name,sx,sz)}}});g.textAlign="start"}
 for(var id in (CO.brs||{})){var B=CO.brs[id],bx=X(B.x),bz=Z(B.z);if(bx<0||bx>W||bz<0||bz>H)continue;g.fillStyle=CO.br&&CO.br[id]?"#2f9d4a":"#777";g.fillRect(bx-11*k,bz-7*k,22*k,14*k);if(big){g.font=Math.round(S/22)+"px sans-serif";g.fillText("🏢",bx-S/44,bz+S/60)}}
 /* nearest town off the edge of the map: a small arrow with its name */
 var nt=nearTown(pl.position.x,pl.position.z);if(nt&&!(townAt(pl.position.x,pl.position.z)&&TWd<1)){var sx2=X(nt.t.X),sz2=Z(nt.t.Z),m=18;if(sx2<m||sx2>W-m||sz2<m||sz2>H-m){var a=Math.atan2(sz2-H/2,sx2-W/2),c2=Math.cos(a),s2=Math.sin(a),tt=Math.min(Math.abs((W/2-m)/(c2||1e-6)),Math.abs((H/2-m)/(s2||1e-6))),ex=W/2+c2*tt,ez=H/2+s2*tt;
   g.save();g.translate(ex,ez);g.rotate(a);g.fillStyle="#7fd1ff";g.beginPath();g.moveTo(9,0);g.lineTo(-6,-6);g.lineTo(-6,6);g.closePath();g.fill();g.restore();
   g.font="bold "+Math.round(Math.max(9,S/(big?42:16)))+"px sans-serif";g.fillStyle="#7fd1ff";g.textAlign=c2>0?"right":"left";g.fillText(nt.t.name+" "+(nt.d/1000).toFixed(1)+"km",ex-c2*14,ez-s2*14+4);g.textAlign="start"}}};

