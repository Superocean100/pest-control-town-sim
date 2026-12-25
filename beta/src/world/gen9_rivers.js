/* Rivers (split from gen9.js, loads after it) */
/* ---------- rivers ---------- */
var RVS=1400;
function rvOnX(i){return h2(i,1,wsd()+61)<.45}function rvOnZ(j){return h2(2,j,wsd()+64)<.3}
function rvX(i,z){var s=wsd(),b=i*RVS+(h2(i,3,s+62)-.5)*700,p=h2(i,4,s+63)*6.28;return b+80*Math.sin(z/360+p)+30*Math.sin(z/117+p*2.3)}
function rvZ(j,x){var s=wsd(),b=j*RVS+(h2(5,j,s+65)-.5)*700,p=h2(6,j,s+66)*6.28;return b+80*Math.sin(x/380+p)+30*Math.sin(x/121+p*2.1)}
function rvW(i,t){return 13+9*vn(t/500,i*3.1,wsd()+67)}
/* how far outside the nearest river bank this point is (negative = in the water) */
function rvE(x,z){if(!G9ON||Math.max(Math.abs(x),Math.abs(z))<TH+260)return 1e9;var e=1e9,i0=Math.round(x/RVS),j0=Math.round(z/RVS);
 for(var i=i0-1;i<=i0+1;i++)if(rvOnX(i)){var d=Math.abs(x-rvX(i,z))-rvW(i,z)/2;if(d<e)e=d}
 for(var j=j0-1;j<=j0+1;j++)if(rvOnZ(j)){var d2=Math.abs(z-rvZ(j,x))-rvW(j+50,x)/2;if(d2<e)e=d2}return e}
var GH8=gH;gH=function(x,z){var h=GH8(x,z);if(!G9ON)return h;var e=rvE(x,z);if(e>=6)return h;var k=1-sstep(-4,6,e);return h+(-1.7-h)*k*sstep(5.5,9,roadDist(x,z))};
var NL8=nearLake;nearLake=function(x,z){var r=NL8(x,z);if(r||!G9ON)return r;for(var a=0;a<8;a++){var px=x+Math.cos(a*.785)*38,pz=z+Math.sin(a*.785)*38;if(rvE(px,pz)<-3)return [px,pz]}return null};

