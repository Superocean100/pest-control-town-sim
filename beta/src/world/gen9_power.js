/* Power lines and substations (split from gen9.js, loads after it) */
/* ---------- power lines: high-voltage right-of-ways with substations where they meet a road ---------- */
var PWS=1700;
function pwOnZ(j){return h2(j,5,wsd()+81)<.5}function pwOnX(i){return h2(i,8,wsd()+84)<.3}
function pwZ(j,x){return j*PWS+(h2(j,6,wsd()+82)-.5)*700+90*Math.sin(x/1900+h2(j,7,wsd()+83)*6)}
function pwX(i,z){return i*PWS+(h2(i,9,wsd()+85)-.5)*700+90*Math.sin(z/1900+h2(i,10,wsd()+86)*6)}
function rowOK(x,z){return Math.max(Math.abs(x),Math.abs(z))>=TH+300&&!(townAt(x,z)&&TWd<.9)}
function rowD(x,z){if(!G9ON)return 1e9;var d=1e9,j0=Math.round(z/PWS),i0=Math.round(x/PWS);
 for(var j=j0-1;j<=j0+1;j++)if(pwOnZ(j))d=Math.min(d,Math.abs(z-pwZ(j,x)));for(var i=i0-1;i<=i0+1;i++)if(pwOnX(i))d=Math.min(d,Math.abs(x-pwX(i,z)));
 return d<60&&!rowOK(x,z)?1e9:d}
/* substations: on east-west lines, where the line crosses a north-south road, on the road's east side */
function subSpots(x,z){var out=[],j0=Math.round(z/PWS);for(var j=j0-1;j<=j0+1;j++){if(!pwOnZ(j))continue;KN8(x).forEach(function(k){if(qk(k)||h2(Math.round(k*4),j,wsd()+87)>.55)return;
  var zc=pwZ(j,lineBase(k,MIDX)),xc=RX8(k,zc);zc=pwZ(j,xc);xc=RX8(k,zc);if(!XL8(k,zc)||!rowOK(xc,zc))return;var sx=xc+22,sz=zc+26;out.push([sx,sz,xc,zc])})}return out}
function subNear(x,z){if(!G9ON)return false;var S=subSpots(x,z);for(var i=0;i<S.length;i++)if(Math.abs(x-S[i][0])<26&&z>S[i][1]-24&&z<S[i][1]+30)return true;return false}
var FA8=flatAt;flatAt=function(x,z){if(!FA8(x,z))return false;if(!G9ON)return true;return rvE(x,z)>=9&&rowD(x,z)>=15&&!subNear(x,z)&&!apAt(x,z,12)};
var CTR8=ctree;ctree=function(x,z,s,pine,solid){if(G9ON&&(rowD(x,z)<14||rvE(x,z)<1||apAt(x,z,4)))return;return CTR8(x,z,s,pine,solid)};

