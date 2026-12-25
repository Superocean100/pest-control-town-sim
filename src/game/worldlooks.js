/* New looks for people, buildings, furniture, pests, products and tools (looks only).
   The shapes come from src/data/people_detail.js, shop_detail.js, pest_detail.js and item_detail.js; this file puts them on
   the game's own models. Nothing here adds colliders, changes a price or uses the world's random numbers.
   Speed: every model is built once and shared, merged into as few pieces as possible. Building and furniture detail is
   only made when you come near and is thrown away when you leave, so far-away places cost the same as before.
   The Low graphics setting shortens those distances and leaves out the shelf labels and the finest insects. */
function wlLow(){return OPT.gq==="low"}
var WLM=null,WLC={};
function wlMat(){return WLM||(WLM=new T.MeshLambertMaterial({vertexColors:true,flatShading:true}))}
/* boxes [w,h,d,color,x,y,z] (middle) merged into one geometry; ox,oy,oz = where its own zero point is; sx,sy,sz undo a stretched parent */
function wlGeo(L,ox,oy,oz,sx,sy,sz){var B=new Batch();L.forEach(function(r){B.add(r[0],r[1],r[2],r[3],r[4]-(ox||0),r[5]-(oy||0),r[6]-(oz||0))});
 if(sx)for(var i=0;i<B.p.length;i+=3){B.p[i]/=sx;B.p[i+1]/=sy;B.p[i+2]/=sz}
 var g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(B.p,3));g.setAttribute("normal",new T.Float32BufferAttribute(B.n,3));g.setAttribute("color",new T.Float32BufferAttribute(B.c,3));g.setIndex(B.i);return g}
function wlMesh(k,f){return new T.Mesh(WLC[k]||(WLC[k]=f()),wlMat())}

/* ---------- people on the street, techs carrying boxes ---------- */
var PSNwl=person;person=function(c,p,o){var g=new T.Group(),job=o&&o.job||"",n=job?job==="guard"?2:Math.floor(Math.random()*4):Math.floor(Math.random()*42),k="p"+c+"_"+n+"_"+job,G=WLC[k];
 if(!G){var R3=[[],[],[]];personDetail(c,n,o).forEach(function(r){R3[r[7]].push(r)});var sk=[0xe0b090,0xc08a60,0x8a5a3a,0xf0c8a0][n%4];
  G=WLC[k]={n:[wlGeo(R3[0]),wlGeo(R3[1]),wlGeo(R3[2],0,.4,0)],f:[wlGeo([[.6,.9,.35,c,0,1,0]]),wlGeo([[.45,.5,.45,sk,0,1.72,0]]),wlGeo([[.5,.8,.3,0x2a3a5a,0,0,0]])]}}
 for(var i=0;i<3;i++){var m=new T.Mesh(G.n[i],wlMat());if(i===2)m.position.y=.4;g.add(m)}g.wl=G;(p||ROOT).add(g);return g};
/* far away they're the plain old shapes */
var WLPT=0,NPCwl=npcTick;npcTick=function(dt,fx,fz){NPCwl(dt,fx,fz);WLPT-=dt;if(WLPT>0)return;WLPT=.35;peds.forEach(function(q){if(!q.g.wl)return;var p=q.g.position,far=Math.hypot(p.x-fx,p.z-fz)>(wlLow()?18:48);if(q.g.wlf===far)return;q.g.wlf=far;for(var i=0;i<3;i++)q.g.children[i].geometry=q.g.wl[far?"f":"n"][i]})};

/* ---------- you, the preview in the store and other players: on top of the clothes ---------- */
function wlBody(M,L,topc){var lg=CLOTH[L.legs]||CLOTH.jeans,tp=CLOTH[L.top]||CLOTH.tee,full=lg.full&&!L.tv,t=topc!=null?topc:full?lg.c:tp.c,sk=0xe0b090,slv=full||LONG_SLEEVES.indexOf(L.top)>=0,sn=L.feet==="sneak"||!CLOTH[L.feet];
 M.torso.parent.children.forEach(function(m){if(m.geometry===hd.geometry)m.visible=false});
 M.deco.children.concat(M.legL.children,M.legR.children).forEach(function(m){if(m.wl)m.parent.remove(m)});
 var C={skin:sk,sleeve:slv?t:sk,top:t,topDark:psShade(t,-.25),legs:lg.c,legsDark:psShade(lg.c,-.25)},k="y"+[t,lg.c,slv?1:0].join("_");
 function part(l,x){var q=l==="body";return wlMesh(k+l+(q?"":sn?1:0),function(){var R3=playerDetail().filter(function(r){return r[7]===l&&(r[8]!=="sneak"||sn)}).map(function(r){var s=r.slice();if(C[s[3]]!=null)s[3]=C[s[3]];return s});return q?wlGeo(R3):wlGeo(R3,x,.4,0,.3,.8,.3)})}
 var b=part("body");b.wl=1;M.deco.add(b);[["legL",-.2],["legR",.2]].forEach(function(q){var m=part(q[0],q[1]);m.wl=m.lk=1;M[q[0]].add(m)})}
var DBwl=dressBody;dressBody=function(M,L){DBwl(M,L);wlBody(M,L)};
/* until a friend's clothes arrive they wear their player color */
var APwl=addPeer;addPeer=function(p){var r=APwl.apply(this,arguments),q=MP.peers[p.id];if(q&&q.b&&!q.lk)wlBody(q.b,{top:"tee",legs:"jeans",feet:"sneak"},PCOL[p.slot||0]);return r};
/* the shop hand */
var HMwl=hndMan;hndMan=function(px){var g=HMwl(px),i=HNDPX[px||0]?px||0:0,c=HNDPX[i];
 ["body","legL","legR"].forEach(function(l,j){var m=wlMesh("h"+i+l,function(){return wlGeo(handDetail(c[1],c[0]).filter(function(r){return r[7]===l}),j?(j===1?-.15:.15):0,j?.86:0,0)});(j?g.legs[j-1]:g).add(m)});return g};

/* ---------- what you hold, tools and mowers ---------- */
var HDwl=heldMesh;heldMesh=function(){var k0=_heldK,r=HDwl.apply(this,arguments),s=held();if(_heldK!==k0&&s&&!s.t&&PRs[s.k]){var p=PRs[s.k];PM.hand.add(wlMesh("i"+p.form+"_"+p.c,function(){return wlGeo(heldDetail(p.form,p.c))}))}return r};
/* toolTrim hangs many small parts on each piece. They're baked into one mesh per moving part, once per tool */
function wlTrim(g,key){var N=[],C=WLC["t"+key];g.updateMatrixWorld(true);g.traverse(function(o){if(!o.isMesh)N.push(o)});
 if(!C){toolTrim(g);g.updateMatrixWorld(true);C=WLC["t"+key]=N.map(function(n){var P=[],K=[],inv=new T.Matrix4().copy(n.matrixWorld).invert(),m=new T.Matrix4(),v=new T.Vector3(),kill=[];
   n.traverse(function(o){if(!o.isMesh||!o.userData.trim)return;var a=o.parent;while(a&&a.isMesh)a=a.parent;if(a!==n)return;m.multiplyMatrices(inv,o.matrixWorld);var q=o.geometry,I=q.index,A=q.attributes.position,c=o.material.color,cnt=I?I.count:A.count,flip=m.determinant()<0;
    for(var i=0;i<cnt;i+=3)(flip?[0,2,1]:[0,1,2]).forEach(function(j){v.fromBufferAttribute(A,I?I.getX(i+j):i+j).applyMatrix4(m);P.push(v.x,v.y,v.z);K.push(c.r,c.g,c.b)});kill.push(o)});
   kill.forEach(function(o){o.parent.remove(o)});if(!P.length)return null;var G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(P,3));G.setAttribute("color",new T.Float32BufferAttribute(K,3));G.computeVertexNormals();return G})}
 N.forEach(function(n,i){if(C[i]){var m=new T.Mesh(C[i],wlMat());m.userData.trim=1;n.add(m)}});return g}
/* under the ride-on detail of vlooks.js, which calls these */
var MW0wl=MWvl;MWvl=function(k,fold){return wlTrim(MW0wl(k,fold),k+(fold?"f":""))};
var TB0wl=TBvl;TBvl=function(k,hand,root){var a=hand.children.length,b=root.children.length,r=TB0wl(k,hand,root),g=r&&(hand.children.length>a?hand:root.children.length>b?root:null);if(g)wlTrim(g.children[g.children.length-1],k);return r};
var TR0wl=trimModel;trimModel=function(t,hand){TR0wl(t,hand);wlTrim(hand.children[hand.children.length-1],"w"+t.w+(t.k||t.n||"")+(t.c||"")+(t.rate>1.3?1:0))};

/* ---------- small shop furniture ---------- */
function wlProp(n,g){g.add(wlMesh("r"+n,function(){return wlGeo(propDetail(n))}));return g}
var WD0wl=wdModel;wdModel=function(){return wlProp("wardrobe",WD0wl())};
if(typeof rvlShelf==="function"){var RS0wl=rvlShelf,RT0wl=rvlTill,RU0wl=rvlTub;rvlShelf=function(){return wlProp("shelf",RS0wl())};rvlTill=function(){return wlProp("till",RT0wl())};rvlTub=function(){return wlProp("tub",RU0wl())}}

/* ---------- buildings and what's inside ---------- */
var BPwl=buildProp;buildProp=function(key,x,z,f,wc,rc){var b=BPwl.apply(this,arguments);if(b)b.rc=rc||PROP[key].rc;return b};
var RCwl=recolor;recolor=function(b,c){var r=RCwl(b,c);if(b.wlo)wlOut(b,false);return r};
/* the outside: trim, window frames, porch, roof gear; towers get their frame */
function wlOut(b,on){if(b.wlo){b.wlo.forEach(function(m){if(m.parent)m.parent.remove(m);m.geometry.dispose()});b.wlo=null}if(!on)return;
 var P=PROP[b.key];if(!P)return;var C={wall:b.wc,wallDark:psShade(b.wc,-.28),roof:b.rc,roofDark:psShade(b.rc,-.25)},Q={s:[],r:[],u:[]},f=b.f||1,k=P.base||b.key;b.wlo=[];
 shopOutside(P,b.key).forEach(function(r){Q[r[7]].push([r[0],r[1],r[2],C[r[3]]!=null?C[r[3]]:r[3],b.x+r[4]*f,r[5],b.z+r[6]*f])});
 if(b.tower&&k==="skyscraper")towerDetail(b.tw,b.td,b.nf-1).forEach(function(r){Q.r.push([r[0],r[1],r[2],r[3]==="wallDark"?C.wallDark:r[3],b.x+r[4]*f,r[5],b.z+r[6]*f])});
 [["s",b.S],["r",b.Ro],["u",b.U]].forEach(function(q){if(!Q[q[0]].length||!q[1])return;var m=new T.Mesh(wlGeo(Q[q[0]]),wlMat());q[1].add(m);b.wlo.push(m)})}
/* the inside: the same mesh with the plain furniture swapped for the full one. n0 = boxes in the mesh before the furniture */
function wlSwap(m,b,rows,n0,y0,key){if(!rows||!rows.length)return;var g=m.geometry,A=g.attributes,I=g.index.array,drop={},add=[],n=n0,f=b.f||1,cnt={};
 rows.forEach(function(r){if(r.fu)cnt[r.fu.id]=(cnt[r.fu.id]||0)+1});
 rows.forEach(function(r,i){if(typeof r[8]==="string")return;var me=n++,F=r.fu;if(F){if(cnt[F.id]!==F.n)return;drop[me]=1;if(cnt["d"+F.id])return;cnt["d"+F.id]=1;furnDetail(F.k,F.c,F.p).forEach(function(q){add.push(F.at(q))});return}
  if(key)shopInside(r,key,i).forEach(function(q){add.push(q)})});
 if(!add.length)return;var B=new Batch();add.forEach(function(q){B.add(q[2],q[3],q[4],q[5],b.x+q[0]*f,(q[6]||0)+q[3]/2+y0,b.z+q[1]*f)});
 var G=new T.BufferGeometry(),nv=A.position.count,X=[];["position","normal","color"].forEach(function(a){var o=A[a].array,s=B[a==="position"?"p":a==="normal"?"n":"c"],z=new Float32Array(o.length+s.length);z.set(o);z.set(s,o.length);G.setAttribute(a,new T.BufferAttribute(z,3))});
 for(var i=0;i<I.length;i++)if(!drop[Math.floor(i/36)])X.push(I[i]);for(i=0;i<B.i.length;i++)X.push(B.i[i]+nv);G.setIndex(X);m.wl0=g;m.geometry=G}
function wlIn(b,on){[b.S,b.U].forEach(function(m){if(m&&m.wl0){m.geometry.dispose();m.geometry=m.wl0;m.wl0=null}});b.wli=on;if(!on)return;var P=PROP[b.key];if(!P)return;
 wlSwap(b.S,b,P.bx,1,.2,P.base||b.key);if(b.U&&P.bx2&&P.bx2.length)wlSwap(b.U,b,P.bx2,b.U.geometry.index.count/36-P.bx2.length,2.85,"")}
var WLBT=0,BTwl=buildingsTick;buildingsTick=function(dt,fx,fz){BTwl(dt,fx,fz);WLBT-=dt;if(WLBT>0)return;WLBT=.06;var best=null,bd=1e9,wh=0,lo=wlLow()?.4:1;
 for(var i=0;i<BL.length;i++){var b=BL[i];if(!b||!b.S||!b.S.parent)continue;var d=Math.max(Math.abs(fx-b.x)-b.hw,Math.abs(fz-b.z)-b.hd),R1=(b.tower?170:58)*lo;
  if(b.wlo&&d>R1+22)wlOut(b,false);if(b.wli&&d>16)wlIn(b,false);
  if(!b.wli&&d<7&&d-60<bd){best=b;bd=d-60;wh=1}else if(!b.wlo&&d<R1&&d<bd){best=b;bd=d;wh=0}}
 if(best){if(wh)wlIn(best,true);else wlOut(best,true)}};
