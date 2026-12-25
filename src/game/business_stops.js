/* What's wrong at a stop today (split from business.js, loads after it) */
/* ---------- what's wrong at a stop today (procedural every visit) ---------- */
function genJob(c){var L=LOTS[c.lot],list=[],s=season(),E=EVT[CO.evt],day=CO.day;
 function wt(p){var w=SEAS[s].w[p];w=w==null?1:w;if(!pestOpen(p))return 0;/* only what you can treat at your level */if(PE[p].task)return w;if(E.b&&E.b.indexOf(p)>=0)w*=3;if(isNight()&&PE[p].night)w*=2;return w}
 function pickW(arr,mod){var t=0,ws=arr.map(function(p){var w=wt(p)*(mod?mod(p):1);t+=w;return w});if(t<=0)return null;var r=Math.random()*t;for(var i=0;i<arr.length;i++){r-=ws[i];if(r<=0)return arr[i]}return arr[arr.length-1]}
 function add(p,pt,name,o){if(!pestOpen(p))return;pt=[pt[0],pt[1]];for(var t=0;t<6;t++){var cl=list.some(function(q){return Math.hypot(q.x-pt[0],q.z-pt[1])<(PE[p].zone||PE[q.p].zone?1.2:2.6)});if(!cl)break;var an=Math.random()*6.283;pt[0]+=Math.cos(an)*1.6;pt[1]+=Math.sin(an)*1.6}list.push({p:p,n:name||PE[p].n,x:pt[0],z:pt[1],done:0,hp:(o&&o.hp)||1,lawn:!!(o&&o.lawn),fl:(o&&o.fl)||0});if(o&&o.bd)list[list.length-1].bd=1;if(o&&o.sp)list[list.length-1].sp=o.sp}
 function jit(st,a){return[st[1]+(Math.random()-.5)*a,st[2]+(Math.random()-.5)*a]}
 var sites=lotSites(L);
 function fromSites(svc,n,mod){var ss=sites.filter(function(st){return sitePests(st[3]).some(function(p){return PE[p].svc===svc})}).sort(rand);
  for(var i=0;i<Math.min(n,ss.length);i++){var cand=sitePests(ss[i][3]).filter(function(p){return PE[p].svc===svc&&!PE[p].at}),p=pickW(cand,mod);if(p)add(p,jit(ss[i],1.2),ss[i][0],{fl:ss[i][4]||0})}}
 /* outside pests: lawn, yard or under the eaves */
 function atPt(at){if(at==="lawn")return L.lawn?rectPt(L.lawn,.7):yardPt(L);if(at==="eave"){var ev=sites.filter(function(st){return /wasp/.test(st[3])});if(ev.length)return jit(R(ev),1.4)}return yardPt(L)}
 function outside(svc,n){var pool=PEK.filter(function(p){return PE[p].svc===svc&&PE[p].at&&!(PE[p].at==="lawn"&&!L.lawn&&PE[p].k==="mound")});
  for(var i=0;i<n;i++){var p=pickW(pool);if(p)add(p,atPt(PE[p].at),null,{lawn:PE[p].at==="lawn"&&!!L.lawn})}}
 function pool(f){return PEK.filter(function(p){return f(PE[p])})}
 if(s===3&&!c.emg)snowJob(c,L,add);else c.svc.forEach(function(sv){extraJob(c,L,sv,add,s,day);
  if(sv==="pest"){var bar=c.bar>=day;fromSites("pest",rint(2,4)-(bar?1:0),function(p){return bar&&/wasp|spider|scorpion|ant/.test(p)?.35:1});if(Math.random()<.2*wt("yellowjacket"))outside("pest",1);if(!bar)add("barrier",zonePos(L,"barrier"))}
  if(sv==="termite"){var tr=c.tr>=day;if(!tr||Math.random()<.35)fromSites("termite",tr?1:rint(1,2));if(!tr)add("trench",zonePos(L,"trench"))}
  if(sv==="rodent")fromSites("rodent",rint(1,3));
  if(sv==="bedbug")fromSites("bedbug",rint(2,3));
  if(sv==="wild")outside("wild",rint(1,2));
  if(sv==="bird")outside("bird",rint(1,2));
  if(sv==="mow"||sv==="tree")landJob(c,L,sv,add,s);
  /* what's eating or infecting the trees and shrubs today */
  if(sv==="tree"){var tp=pool(function(P){return P.svc==="tree"&&P.k==="tree"}),had={},on={};for(var i=0,n=rint(1,3);i<n;i++){var p=pickW(tp,function(q){return had[q]?0:hostWt(L,q)});if(p){var ht=hostPick(L,p,on);had[p]=1;on[ht.k]=1;add(p,[ht.x,ht.z],PE[p].n+" on the "+spName(ht.k).toLowerCase(),{sp:ht.k})}}}
  if(sv==="outdoor"){for(var i=0,n=rint(1,3);i<n;i++){var p=pickW(["mosquito","tick","fireant","flea","chigger","noseeum","harvestant"]);if(p)add(p,yardPt(L),null,{lawn:!!L.lawn&&p!=="mosquito"})}}
  if(sv==="lawn"&&L.lawn){var pre=c.preL>=day,n=WEEDS[s];if(pre)n=Math.round(n*.25);else if(E.weeds)n*=E.weeds;
   var wp=pool(function(P){return P.lawn&&P.weed});for(var i=0;i<n;i++){var p=pickW(wp);if(p)add(p,rectPt(L.lawn),null,{lawn:1})}
   /* a longer list of diseases doesn't mean a sicker lawn: about one patch a visit, whatever is going round */
   var pp=pool(function(P){return P.lawn&&P.k==="patch"}).filter(function(p){return p!=="thin"}),pw=0;pp.forEach(function(p){pw+=wt(p)});var ps=Math.min(1,12/Math.max(1,pw));
   pp.forEach(function(p){var ch=Math.min(.45,.1*ps*wt(p))*(p==="moss"&&c.health<50?2:1);if(Math.random()<ch)add(p,rectPt(L.lawn,.6),null,{lawn:1})});
   if(c.health<55)add("thin",rectPt(L.lawn,.6),null,{lawn:1});
   if(!pre)add("lawnpre",zonePos(L,"lawnpre"));if(c.health<85)add("feed",zonePos(L,"feed"))}
  if(sv==="rock"&&L.rocks.length){var pre=c.preR>=day,n=rint(2,4)+(s===0?1:0)-(s===3?2:0);if(pre)n=Math.round(n*.25);else if(E.weeds)n*=E.weeds;if(mulFresh(c.lot))n=Math.round(n*.6);/* fresh mulch smothers weeds */
   for(var i=0;i<n;i++){var p=pickW(["bedweed","bedweed","bedgrass","ivy","bermuda","thistle","vines","bindweed","horsetail","kudzu"],function(p){return p==="ivy"||p==="horsetail"||p==="kudzu"?.4:p==="bedweed"?1:.6});if(p){var bd=R(L.rocks);add(p==="bedweed"&&bedMulch(bd)?"mulchweed":p,rectPt(bd,.85))}}
   if(!pre)add("rockpre",zonePos(L,"rockpre"))}});
 if(!list.length){var any=sites.filter(function(st){return st[3]}).sort(rand)[0];if(any){var cand=sitePests(any[3]).filter(function(p){return CO.lic[PE[p].svc]&&pestOpen(p)});add(cand.length?R(cand):"spider",jit(any,1),any[0],{fl:any[4]||0})}else add("spider",zonePos(L,"barrier"))}
 return{day:day,list:list}}

