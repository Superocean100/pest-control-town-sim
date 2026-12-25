/* Which tree stands where (split from trees.js, loads after it) */
/* ---------- which tree stands here ---------- */
var T17B={k:null,t:"",r:1};
function land17(x,z){var a=Math.floor(x/CS),b=Math.floor(z/CS),k=a+","+b+","+TOWN_SEED;if(T17B.k!==k){var w0=typeof TWd!=="undefined"?TWd:0,g0=G9T,q=bio(a*CS+CS/2,b*CS+CS/2);TWd=w0;G9T=g0;T17B={k:k,t:q.t,r:region17(a*CS+CS/2,b*CS+CS/2)}}return T17B}
function rnd17(x,z){return mulberry(Math.floor(h2(Math.round(x*8),Math.round(z*8),wsd()+1701)*4294967296))}
/* where: "w" wild (pine or not), "s" street, "y" yard, "t" the woods around the starting town */
function pick17(x,z,pine,where,r){var L=where==="t"?{t:"forest",r:region17(0,0)}:land17(x,z),u=r(),m;
 if(where==="w"&&(gH(x+7,z)<-.35||gH(x-7,z)<-.35||gH(x,z+7)<-.35||gH(x,z-7)<-.35))m="wet";
 else if(where==="s")m="street";else if(where==="y")m="yard";else if(pine)m="pine";else if(L.t==="forest"||L.t==="mtn")m="wood";else if(L.t==="lake")m="wet";else m="open";
 if((m==="wood"||m==="pine")&&u<.025)return "snag";var A=TMIX[m][L.r],k=A[Math.floor(r()*A.length)];
 /* the woods are stands of one or two kinds, not a salad */
 if(m==="wood"||m==="pine"){var g=h2(Math.floor(x/46),Math.floor(z/46),wsd()+1703+(pine?1:0));if(r()<.6)k=A[Math.floor(g*A.length)]}return k}
var CT17=ctree;ctree=function(x,z,s,pine,solid){if(!tg17(x,z))return CT17.apply(this,arguments);s=s||1;if(!pine)RN();/* the old version's color pick */
 var r=rnd17(x,z),st=!pine&&s<=.9&&solid===true&&/suburb|city|town/.test(land17(x,z).t);if(!WB.junk)grow17(["t",pick17(x,z,pine,st?"s":"w",r),x,gH(x,z),z,s]);if(solid)col(x,z,.7*s,.7*s)};
var TR17=tree;tree=function(x,z,s,solid){if(!tg17(x,z))return TR17.apply(this,arguments);s=s||1;RN();var pine=RN()<.25,r=rnd17(x,z);
 var out=!CHBLD&&Math.max(Math.abs(x),Math.abs(z))>176*MS;grow17(["t",pick17(x,z,pine,out?"t":"y",r),x,0,z,s]);if(solid)col(x,z,.6*s,.6*s)};

