/* Putting the models in the world and in pictures (split from plantlook.js, loads after it) */
/* ---------- putting it in the world ---------- */
function plMat(){return PLMAT||(PLMAT=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))}
/* geometry for one look, built the first time it's needed */
function plGeo(kind,k,v){var id=kind+"_"+k+"_"+(v||0)+(kind==="y"&&OPT.gq==="low"?"l":"");if(PLC[id])return PLC[id];var b=new PLB(id),low=kind==="y"&&OPT.gq==="low",fin=low?function(){}:plDetail(b,kind,k);
 if(kind==="c")PLCR[k][1](b);else if(kind==="w")PLWD[k](b);else if(kind==="p")PLPT[k](b);else if(kind==="m")PLMD[k](b);else if(kind==="t")PLTR.SP[k].f(b);else{var sp=v?spShape(v,k==="cedarrust"&&v==="juniper"?"gall":""):PLTR.SP[PLTR.Y[k][0]];if(v==="juniper"&&k==="cedarrust")sp.gall=1;PLTR.Y[k][1](b,sp)}
 fin();return PLC[id]=b.done(kind==="y")}
function plMesh(kind,k,g,v){var m=new T.Mesh(plGeo(kind,k,v),plMat());g.add(m);return m}
/* an overlay needs its own draw range, so spots borrow a copy that shares the same data */
function plOver(k,s,sp){var pk=k+(sp?"/"+sp:""),a=PLPOOL[pk]=PLPOOL[pk]||[],G=plGeo("y",k,sp||0),f=a.find(function(q){return !q.s||q.s.done||spots.indexOf(q.s)<0});
 if(!f){f={g:new T.BufferGeometry()};for(var n in G.attributes)f.g.setAttribute(n,G.attributes[n]);a.push(f)}f.s=s;f.g.setDrawRange(0,Infinity);var m=new T.Mesh(f.g,plMat());s.g.add(m);return m}
function plHas(p){return !!(PLCR[p]||PLWD[p]||PLPT[p]||PLTR.Y[p])}
/* draw this spot's pest. false = no model, so makeSpot draws its plain shapes */
function pestLook(s,P,g,n){var p=s.p,i,q;
 function crit(k,m,o){for(var i=0;i<m;i++){var f=PLCR[k],q={a:Math.random()*6.28,r:o.r0+Math.random()*o.r1,s:o.s0+Math.random()*o.s1};if(o.fly){q.fly=1;q.h=o.h0+Math.random()*o.h1}q.m=plMesh("c",k,g);var z=f[0]*(.9+Math.random()*.2);q.m.scale.set(z,z,z);q.m.position.y=o.fly?1.5:o.y||.06;s.pe.push(q)}}
 if(P.k==="tree"){var Y=PLTR.Y[p];if(!Y)return false;var hk=s.it.sp||Y[0],TK2=!!TREES[hk],tm,r=Math.random()*6.28,ov=plOver(p,s,s.it.sp?hk:0),low=!TK2&&PLTR.SP[hk].low;if(TK2){tm=new T.Mesh(treeGeo(hk,sn17()),plMat());g.add(tm)}else tm=plMesh("t",hk,g);tm.rotation.y=ov.rotation.y=r;s.pe.push({m:ov,st:1,dr:ov.geometry.attributes.position.count});if(Y[2])crit(Y[2],4,{r0:1.1,r1:.5,s0:.5,s1:.6,fly:1,h0:low?.9:2.2,h1:1.4});return true}
 if(P.k==="plant"||P.k==="patch"&&PLWD[p]&&!PLPT[p]){if(!PLWD[p])return false;var W=PLWS[p]||[3,1];for(i=0;i<W[0];i++){var a=Math.random()*6.28,d=W[0]>1?.2+Math.random()*.55:0,m=plMesh("w",p,g,i%2),z=W[1]*(W[0]>1?.9+Math.random()*.35:1);m.position.set(Math.cos(a)*d,.1,Math.sin(a)*d);m.rotation.y=Math.random()*6.28;m.scale.set(z,z,z);s.pe.push({m:m,st:1,plant:1})}return true}
 if(P.k==="patch"){if(!PLPT[p])return false;m=plMesh("p",p,g);m.rotation.y=Math.random()*6.28;z=.95+Math.random()*.25;m.scale.set(z,1,z);s.pe.push({m:m,st:1,patch:1});if(PLCR[p])crit(p,3,{r0:.3,r1:.6,s0:.2,s1:.2,y:.15});return true}
 var c=p==="ratburrow"?"rodent":p;if(!PLCR[c])return false;
 if(PLMD[p]){q=plMesh("m",p,g);q.rotation.y=P.nest?0:Math.random()*6.28;s.pe.push({m:q,fx:1,st:1})}
 var big=P.big||P.k==="mound"&&/mole|gopher|ratburrow/.test(p);
 if(P.k==="fly")crit(c,big?n:n+1,{r0:.4,r1:.9,s0:big?1:1.4,s1:big?1:1.8,fly:1,h0:p==="cicadakill"?.4:1,h1:1.6});
 else crit(c,big?Math.max(1,Math.min(n,P.k==="mound"?1:p==="snake"||p==="groundhog"?1:2)):n,{r0:P.k==="mound"?.75:.3,r1:P.k==="mound"?.4:.9,s0:big?.35:.5,s1:big?.4:.9});
 return true}

/* ---------- the picture of a pest, for the Labels book and pop-ups ---------- */
var PLR=null;
function pestPic(k){if(PLPIC[k])return PLPIC[k];var P=PE[k];if(!P||!plHas(k)&&k!=="ratburrow")return "";
 try{if(!PLR){var r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(192,192);var S=new T.Scene();S.add(new T.HemisphereLight(0xffffff,0x8a9080,.72));var d=new T.DirectionalLight(0xffffff,.5);d.position.set(3,6,4);S.add(d);PLR={r:r,S:S,c:new T.PerspectiveCamera(26,1,.05,60)}}
  var g=new T.Group(),c=k==="ratburrow"?"rodent":k,Y=PLTR.Y[k];if(P.k==="tree"&&Y){g.add(new T.Mesh(plGeo("t",Y[0]),plMat()));g.add(new T.Mesh(plGeo("y",k),plMat()))}else if(PLWD[k])plMesh("w",k,g);else if(P.k==="patch"&&!PLCR[k])plMesh("p",k,g);else plMesh("c",c,g);
  g.rotation.y=P.k==="tree"||P.k==="plant"||P.k==="patch"&&!PLCR[k]?.4:.85;PLR.S.add(g);var B3=new T.Box3().setFromObject(g),C=B3.getCenter(new T.Vector3()),R=B3.getSize(new T.Vector3()).length()/2,D=R/Math.sin(.227)*.86,e=P.k==="patch"&&!PLCR[k]?.95:.5;
  PLR.c.position.set(C.x,C.y+D*Math.sin(e),C.z+D*Math.cos(e));PLR.c.lookAt(C);PLR.r.render(PLR.S,PLR.c);PLR.S.remove(g);return PLPIC[k]=PLR.r.domElement.toDataURL()}catch(e2){logEv("pestPic "+e2.message);return PLPIC[k]=""}}
/* an <img> that fills itself in a few at a time, so opening a long list stays quick */
function pestImg(k,cls){if(!plHas(k)&&k!=="ratburrow")return PE[k]?PE[k].e:"";if(PLPIC[k])return '<img class="'+(cls||"pic")+'" src="'+PLPIC[k]+'" alt="">';plFill();return '<img class="'+(cls||"pic")+'" data-pest="'+k+'" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="">'}
var PLFT=0;
function plFill(){if(PLFT)return;PLFT=setTimeout(function(){PLFT=0;var a=document.querySelectorAll("img[data-pest]"),i=0;for(;i<a.length&&i<6;i++){var u=pestPic(a[i].dataset.pest);a[i].removeAttribute("data-pest");if(u)a[i].src=u}if(a.length>6)plFill()},30)}
