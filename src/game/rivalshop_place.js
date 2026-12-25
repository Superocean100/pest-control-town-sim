/* Laying it out (split from rivalshop.js, loads after it) */
/* ---------- laying the shop out ---------- */
function rvlHit(x,z,r){for(var i=0;i<CL.length;i++){var c=CL[i];if(c[2]<40&&c[3]<40&&Math.abs(x-c[0])<c[2]+r&&Math.abs(z-c[1])<c[3]+r)return true}return false}
/* floor you can really walk to from the front door (0.5 m squares, in the building's own directions) */
function rvlReach(L,W,D){var o={},Q=[[0,D+1]],near=CL.filter(function(c){return c[2]<40&&c[3]<40&&Math.abs(c[0]-L.x)<W+c[2]+3&&Math.abs(c[1]-L.z)<D+c[3]+3}),n=0;function k(a,b){return a.toFixed(1)+","+b.toFixed(1)}
 function free(a,b){var p=lw(L,a,b);return !near.some(function(c){return Math.abs(p[0]-c[0])<c[2]+.5&&Math.abs(p[1]-c[1])<c[3]+.5})}
 o[k(0,D+1)]=1;while(Q.length){var q=Q.pop();if(q[1]<D-.4)n++;[[.5,0],[-.5,0],[0,.5],[0,-.5]].forEach(function(d){var a=q[0]+d[0],b=q[1]+d[1],s=k(a,b);if(o[s]||Math.abs(a)>W||b<-D||b>D+1||b>D-.4&&Math.abs(a)>1.5||!free(a,b))return;o[s]=1;Q.push([a,b])})}
 return{o:o,n:n,cells:function(){return Object.keys(o).map(function(s){return s.split(",").map(Number)}).filter(function(c){return c[1]<D-.4})}}}
/* put something against a back wall or corner where it blocks nothing and you can still stand next to it */
function rvlPut(S,g,hw,hd,own){var L=S.L,W=S.W,D=S.D,A=rvlReach(L,W,D),C=A.cells().map(function(c){var e=Math.min(W-Math.abs(c[0]),c[1]+D);return[c[0],c[1],e*1.4+c[1]*.12-Math.min(6,S.at.reduce(function(m,q){return Math.min(m,Math.hypot(q[0]-c[0],q[1]-c[1]))},6))*.8]}).sort(function(a,b){return a[2]-b[2]}),i,p,c;
 for(i=0;i<C.length&&i<60;i++){if(Math.abs(C[i][0])<1.4&&C[i][1]>D-3)continue;p=lw(L,C[i][0],C[i][1]);if(CL.some(function(q){return q[2]<40&&q[3]<40&&Math.abs(p[0]-q[0])<q[2]+hw-.05&&Math.abs(p[1]-q[1])<q[3]+hd-.05}))continue;c=[p[0],p[1],hw,hd];CL.push(c);var B=rvlReach(L,W,D),near=B.cells().some(function(q){return Math.hypot(q[0]-C[i][0],q[1]-C[i][1])<hw+1.2});
  if(near&&B.n>=A.n-14-Math.round(8*hw)){S.c.push(c);S.at.push([C[i][0],C[i][1]]);rvlAdd(S,g,p,L.f>0?0:Math.PI,1);return p}CL.splice(CL.indexOf(c),1)}
 /* a tight room: stand it somewhere reachable without blocking the way */
 if(!C.length)return null;c=C[Math.min(C.length-1,3)];p=lw(L,c[0],c[1]);S.at.push([c[0],c[1]]);rvlAdd(S,g,p,L.f>0?0:Math.PI,1);return p}
function rvlAdd(S,g,p,h,inn){g.position.set(p[0],gYat(p[0],p[1])+(inn?.2:0),p[1]);g.rotation.y=h;ROOT.add(g);S.g.push(g)}
function rvlSign(n){var w=n.toUpperCase().split(" ");return w.length>1?w.slice(0,Math.ceil(w.length/2)).join(" ")+"\n"+w.slice(Math.ceil(w.length/2)).join(" "):w[0]}
function rvlBuild(id,r){var L=LOTS[r.i],P=PROP[L.prop],W=P.fl[0]/2,D=P.fl[1]/2,S={id:id,r:r,L:L,W:W,D:D,g:[],c:[],at:[],sp:{}},p,i,j;
 /* sign over the door */
 var sw=Math.min(9,Math.max(5,W*1.3)),G=new T.Group();board(G,rvlSign(CO.rival.n),"#a01e1e","#ffffff",sw,sw/3.2,0,.2,0,0);[-sw/2+.3,sw/2-.3].forEach(function(x){box(.12,1.2,.12,0x4a4a4a,x,-.7,-.1,G)});p=lw(L,0,D+.75);rvlAdd(S,G,p,L.f>0?0:Math.PI);G.position.y+=3.6;S.sign=G;
 /* inside */
 if(p=rvlPut(S,rvlShelf(),.85,.3))S.sp.s=p;if(p=rvlPut(S,rvlTill(),.8,.35))S.sp.c=p;if(p=rvlPut(S,rvlTub(),.58,.38))S.sp.b=p;
 /* the van, out front and clear of the door */
 var best=null;for(j=D+3.2;j<=D+Math.max(3.4,P.yd-1.6);j+=.6)for(i=3.2;i<=W+4;i+=.8)[i,-i].forEach(function(x){if(best)return;var q=lw(L,x,j);if(!CL.some(function(c){return c[2]<40&&c[3]<40&&Math.abs(q[0]-c[0])<c[2]+2.7&&Math.abs(q[1]-c[1])<c[3]+1.4}))best=q});
 if(best){var v=rvlVan();rvlAdd(S,v,best,Math.PI/2);var vc=[best[0],best[1],2.35,1.05];CL.push(vc);S.c.push(vc);S.sp.v=best;S.van=v}
 /* guard's beat: along the front, then a look inside */
 function run(d){var x=0;for(;Math.abs(x)<W+3;x+=.4*d){var q=lw(L,x+.4*d,D+1.5);if(rvlHit(q[0],q[1],.42))break}return x}
 var a=run(-1),b=run(1);S.w=[[a,D+1.5,1.6],[0,D+1.5,0],[0,D-1.4,3.4],[0,D+1.5,0],[b,D+1.5,1.6],[0,D+1.5,0]];if(rvlHit.apply(null,lw(L,0,D-1.4).concat(.35)))S.w[2]=[0,D+.6,3.4];
 var gd=rvlGuard();S.g.push(gd);S.gd=gd;S.k=0;S.px=a;S.pz=D+1.5;S.wait=1;S.face=L.f>0?0:Math.PI;S.see=0;return S}
function rvlDrop(){if(!RIVS)return;var S=RIVS;RIVS=null;RIVACT=null;rvlBar();S.g.forEach(function(g){if(g.parent)g.parent.remove(g);g.traverse(function(o){if(o.geometry&&o.geometry!==BG)o.geometry.dispose()})});S.c.forEach(function(c){var i=CL.indexOf(c);if(i>=0)CL.splice(i,1)})}

