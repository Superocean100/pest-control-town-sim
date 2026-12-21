/* Hotspots (infestations), inspecting and treating */
var mkg=new T.CylinderGeometry(.7,.7,2.4,10,1,true),pg=new T.IcosahedronGeometry(.13,0),parts=[],spg=new T.Group();sc.add(spg);
for(var i=0;i<30;i++){var m=new T.Mesh(pg,new T.MeshBasicMaterial({color:0xffffff}));m.visible=false;sc.add(m);parts.push({m:m,l:0,v:new T.Vector3()})}
var bea=new T.Mesh(new T.CylinderGeometry(1,1,80,8,1,true),new T.MeshBasicMaterial({color:0xffe14d,transparent:true,opacity:.35,side:T.DoubleSide}));bea.visible=false;sc.add(bea);
function usable(p){var ok=PE[p].ok;for(var k in ok)if(CO.unl[k])return true;return false}
function pestFor(list){var u=list.filter(usable);if(u.length)list=u;var b=EVT[CO.evt].b;if(b){var m=list.filter(function(p){return b.indexOf(p)>=0});if(m.length&&Math.random()<.6)return R(m)}return R(list)}
function rmSpots(id){spots=spots.filter(function(s){if(s.c===id){spg.remove(s.m);s.pe.forEach(function(q){spg.remove(q.m)});return false}return true})}
function spawn(){spots.forEach(function(s){spg.remove(s.m);s.pe.forEach(function(q){spg.remove(q.m)})});spots=[];
 CO.cust.forEach(function(c){if(!due(c)||c.done)return;var L=LOTS[c.lot],S=L.u?L.u.sites:PROP[L.prop].sites;
  S.slice().sort(rand).slice(0,Math.min(S.length,3+Math.floor(Math.random()*3))).forEach(function(d){
   var pest=pestFor(d[3].split(" ")),s={c:c.id,n:d[0],x:L.x+d[1],z:L.z+d[2],pest:pest,i:false,prog:0,done:false,pe:[]};
   s.m=new T.Mesh(mkg,new T.MeshBasicMaterial({color:0xff9a2e,transparent:true,opacity:.35,side:T.DoubleSide}));s.m.position.set(s.x,1.3,s.z);spg.add(s.m);
   for(var i=0;i<6;i++){var q={a:Math.random()*6.28,r:.3+Math.random()*.8,s:.6+Math.random()};q.m=box(.22,.12,.34,PE[pest].c,s.x,.25,s.z,spg);s.pe.push(q)}spots.push(s)})});
 updateSigns()}
function updateSigns(){SIGNS.forEach(function(S,i){var c=CO.cust.find(function(x){return x.lot===i});S.b.material.color.setHex(CO.owned[i]?0x2f9d4a:!c?0x9a9a9a:(due(c)&&!c.done)?0xd9534f:0x3b82d9)})}
function emit(){var p=parts.find(function(q){return q.l<=0});if(!p)return;var f=new T.Vector3(Math.sin(pl.rotation.y),0,Math.cos(pl.rotation.y));
 p.m.material.color.setHex(PRs[sel].c);p.m.position.set(pl.position.x+f.x*1.2+Math.cos(pl.rotation.y)*.35,1.3,pl.position.z+f.z*1.2-Math.sin(pl.rotation.y)*.35);
 p.v.set(f.x*5+(Math.random()-.5),(Math.random()-.3)*1.5,f.z*5+(Math.random()-.5));p.l=.45;p.m.visible=true}
function jobTick(dt){
 var ti=drv<0?nearestTruck(5.5):-1;
 if(ti>=0){var f=CO.fleet[ti],got=false;PK.forEach(function(k){if(!CO.unl[k])return;var tk=Math.min(capP()-CO.pack[k],f.stock[k]);if(tk>.5){CO.pack[k]+=tk;f.stock[k]-=tk;got=true}});if(got)toast("🚚 Sprayer reloaded from truck")}
 near=null;var mn=3.4;if(drv<0)spots.forEach(function(s){if(s.done)return;var d=Math.hypot(pl.position.x-s.x,pl.position.z-s.z);if(d<mn){mn=d;near=s}});
 var did=false;
 if(near&&near.i&&(treat||keys[" "])){var p=PRs[sel],ok=PE[near.pest].ok[sel];
  if(CO.pack[sel]>0){CO.pack[sel]=Math.max(0,CO.pack[sel]-p.r*dt);did=true;pl.rotation.y=Math.atan2(near.x-pl.position.x,near.z-pl.position.z);
   if(ok){near.prog+=dt/ok*(1+.4*CO.eq.pow);if(near.prog>=1)clearSpot(near)}
   else{lastW-=dt;if(lastW<=0){logEv("WRONG product "+sel+" on "+near.pest);toast("✋ Wrong product for this pest. Check the label.");lastW=1.6;var cu=CO.cust.find(function(x){return x.id===near.c});if(cu)cu.wrong++}}}
  else toast("Out of "+p.n+". Reload at the truck")}
 else if(near&&!near.i&&(treat||keys[" "])){lastW-=dt;if(lastW<=0){toast("Inspect first (ACT)");lastW=1.6}}
 if(did)emit();
 parts.forEach(function(p){if(p.l>0){p.l-=dt;p.m.position.addScaledVector(p.v,dt);p.v.y-=3*dt;if(p.l<=0)p.m.visible=false}});
 spots.forEach(function(s,i){if(s.done)return;s.m.material.opacity=.25+.15*Math.sin(tt*.6+i);var f=Math.max(.15,1-s.prog*.85);
  s.pe.forEach(function(q){q.a+=q.s*dt*(1-s.prog*.6);var r=q.r+.2*Math.sin(q.a*3);q.m.position.set(s.x+Math.cos(q.a)*r,.22,s.z+Math.sin(q.a)*r);q.m.rotation.y=-q.a;q.m.scale.set(.22*f,.12*f,.34*f)})})}
function clearSpot(s){logEv("spot cleared "+s.n+" ("+s.pest+") with "+sel);s.done=true;s.m.visible=false;s.pe.forEach(function(q){q.m.visible=false});toast("✅ "+s.n+" cleared");
 var cu=CO.cust.find(function(x){return x.id===s.c});if(cu&&spots.filter(function(z){return z.c===s.c&&!z.done}).length===0){var rv=finishCust(cu,false);toast("🎉 "+cu.name+" complete! +$"+rv+(cu.wrong===0?" (tip included)":""));updateSigns();save()}}
