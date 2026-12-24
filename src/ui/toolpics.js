/* Pictures of the real models for the bag, the stores, the dealers and the Fleet page. Made once each, a few at a time. */
var MPIC={},MPQ=0,MPS=null;
/* k: "t:trim1" tool, "v:rancher" truck, "l:util" trailer */
function modelPic(k){if(MPIC[k]!=null)return MPIC[k];if(k[0]==="v"&&!TRUCKS[k.slice(2)]||k[0]==="l"&&!TRAILERS[k.slice(2)])return MPIC[k]="";
 try{if(!PREN)charShot();if(!MPS){MPS=new T.Scene();MPS.add(new T.HemisphereLight(0xffffff,0x8a9080,.8));var d=new T.DirectionalLight(0xffffff,.55);d.position.set(3,6,5);MPS.add(d)}
  var id=k.slice(2),g=new T.Group(),e=.42,fill=.92;
  if(k[0]==="t"){var t=TOOLS[id],b=toolBase(id);if(t.w==="mow"){g.add(mowerModel(id));g.rotation.y=-.75}
   else if(t.w==="trim"||t.w==="edge"){var h=new T.Group(),a=TRMH,c=TRML;trimModel(t,h);h.children[0].rotation.x=0;h.children[0].scale.set(1.9,1.9,.78);TRML.visible=true;TRML.parent.rotation.x=t.w==="edge"?0:-.5;TRMH=a;TRML=c;h.rotation.y=Math.PI/2;var p=new T.Group();p.add(h);p.rotation.z=-.7;g.add(p);e=.15}
   else{var q=TMK[b];if(!q)return MPIC[k]="";var h2=new T.Group();toolBuild(id,h2,h2);if(q[0]==="r"){g.add(h2);g.rotation.y=/^bp|^blow2/.test(b)?2.45:-.75}
    else{var B0=new T.Box3().setFromObject(h2).getSize(new T.Vector3()),ln=Math.max(B0.z,.01),th=ln>1?1.7:ln>.75?1.25:1;if(B0.y>B0.z*1.4||/^(gs1|lantern|uv2|smoker|flags|thermal|meter2|shov\d|probe)$/.test(b))h2.rotation.y=b==="thermal"?2.6:/^shov/.test(b)?-.8:.7;else{h2.scale.set(th,th,1);var y2=new T.Group();h2.rotation.y=Math.PI/2-.35;y2.add(h2);y2.rotation.z=.45;h2=y2;e=.3}g.add(h2)}}}
  else if(k[0]==="v"){g.add(truckModel(id,PAINT[TRUCKS[id].br==="chevrel"?1:TRUCKS[id].br==="ramsey"?2:TRUCKS[id].br==="tokara"?3:0],skidOK(id)?"none":undefined));g.rotation.y=-.8;e=.3}
  else if(k[0]==="c"){var cq=id.split("|");g.add(truckModel(cq[0],PAINT[+cq[1]]||PAINT[0],cq[2]+"|0"));g.rotation.y=-.72;e=.26}
  else if(k[0]==="h"){var hv=hndVan(false),hm=hndMan(+id);hv.position.set(-1.1,0,-1.6);hv.rotation.y=.35;hm.position.set(1.15,0,1.7);hm.scale.setScalar(1.25);g.add(hv);g.add(hm);g.rotation.y=-.25;e=.2}
  else if(k[0]==="l"){var n=CO.fleet.length,f={t:"rancher",trl:{t:id,mow:[]},x:0,z:0,h:0,paint:0,tanks:[],inv:[]},G=new T.Group();CO.fleet.push(f);FL[n]=G;try{trailerLook(n)}finally{CO.fleet.length=n;FL.length=n}if(!G.trlM)return MPIC[k]="";g.add(G.trlM);g.rotation.y=-.85;e=.35}
  MPS.add(g);g.updateMatrixWorld(true);var B=new T.Box3().setFromObject(g),C=B.getCenter(new T.Vector3()),R=B.getSize(new T.Vector3()).length()/2,W=0,i;
  PREN.setSize(k[0]==="c"?288:96,k[0]==="c"?288:96);PCAM.aspect=1;PCAM.far=Math.max(PCAM.far,240);PCAM.updateProjectionMatrix();var th2=PCAM.fov*Math.PI/360,D=R/Math.sin(th2);function put(D2){PCAM.position.set(C.x,C.y+D2*Math.sin(e),C.z+D2*Math.cos(e));PCAM.lookAt(C);PCAM.updateMatrixWorld(true)}put(D);
  /* zoom in until the corners of the parts touch the frame */
  var v=new T.Vector3(),x0=9,x1=-9,y0=9,y1=-9;g.traverse(function(m){if(!m.isMesh||m.visible===false)return;m.geometry.boundingBox||m.geometry.computeBoundingBox();var bb=m.geometry.boundingBox;for(i=0;i<8;i++){v.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(m.matrixWorld).project(PCAM);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}});
  W=Math.max(x1-x0,y1-y0)/2;var off=[(x0+x1)/2,(y0+y1)/2];PCAM.setViewOffset(96,96,48+off[0]*48-48*W/fill,48-off[1]*48-48*W/fill,96*W/fill,96*W/fill);PREN.render(MPS,PCAM);MPIC[k]=PREN.domElement.toDataURL();MPS.remove(g)}
 catch(e2){MPIC[k]="";logEv("modelPic "+k+" "+e2.message)}
 if(PCAM){PCAM.clearViewOffset();PREN.setSize(150,220);PCAM.aspect=150/220;PCAM.updateProjectionMatrix();PCAM.position.set(0,1.25,6.4);PCAM.lookAt(0,1.12,0)}return MPIC[k]}
var NOPX="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
function modelImg(k,cls,alt){if(MPIC[k]==="")return alt||"";mpFill();return '<img class="'+(cls||"pic")+'" alt="" '+(MPIC[k]?'src="'+MPIC[k]+'"':'data-mp="'+k+'" src="'+NOPX+'"')+'>'}
function mpFill(){if(MPQ)return;MPQ=setTimeout(function(){MPQ=0;var a=document.querySelectorAll("img[data-mp]");for(var i=0;i<a.length&&i<5;i++){var k=a[i].dataset.mp,u=modelPic(k);a[i].removeAttribute("data-mp");if(u)a[i].src=u;else a[i].replaceWith(document.createTextNode(k[0]==="t"?TOOLS[k.slice(2)].e:"🚚"))}if(a.length>5)mpFill()},20)}
function toolPic(k,cls){return modelImg("t:"+k,cls,TOOLS[k].e)}
var SEtp=slotEmoji;slotEmoji=function(s){return s&&s.t&&TOOLS[s.k]?toolPic(s.k):SEtp(s)};
/* dealers: a photo of each truck next to its name */
var DHtp=dealerHtml;dealerHtml=function(br){var h=DHtp.apply(this,arguments);for(var k in TRUCKS){var t=TRUCKS[k],n="<b>"+t.e+" "+t.n+"</b>";if(h.indexOf(n)>=0)h=h.split(n).join(modelImg("v:"+k,"vpic",t.e)+"<b>"+t.n+"</b>")}
 for(k in TRAILERS){t=TRAILERS[k];n=t.e+" "+t.n;if(h.indexOf(n)>=0)h=h.split(n).join(modelImg("l:"+k,"trpic",t.e)+" "+t.n)}return h};
