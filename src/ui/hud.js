/* HUD, product belt bar, minimap. Updated every few frames, not every frame. */
function rebar(){var bar=document.getElementById("bar");bar.innerHTML="";var ks=CO.belt;if(ks.indexOf(sel)<0)sel=ks[0]||null;
 ks.forEach(function(k,i){var p=PRs[k],b=document.createElement("button");b.className="pb";b.id="pb"+k;
  b.innerHTML="<b>"+(i+1)+". "+p.n+"</b><small>"+p.m+"</small><div class='g'><i id='gi"+k+"' style='background:"+hex(p.c)+"'></i></div><em>✓</em>";
  b.addEventListener("pointerdown",function(e){e.stopPropagation();sel=k;SFX.play("click")});bar.appendChild(b)});
 if(!ks.length)bar.innerHTML="<div class='pb' style='flex:1'>No products loaded. Walk to your truck → Menu → Gear</div>"}
function hudTick(){var w=CO.wp&&custById(CO.wp),wt="";bea.visible=!!w;
 if(w){var p=lotDoor(LOTS[w.lot]);bea.position.set(p[0],40,p[1]);bea.material.color.setHex(w.emg?0xff4040:0xffe14d);wt="<br>📍 "+w.name+" "+Math.round(Math.hypot(p[0]-pl.position.x,p[1]-pl.position.z))+"m"}
 var h=document.getElementById("hint");
 if(near){var P=PE[near.p],works=near.i?CO.belt.filter(function(k){return P.ok[k]}):[],tip="";
  if(near.i&&OPT.hints&&!works.length){var any=Object.keys(P.ok).sort(function(a,b){return P.ok[a]-P.ok[b]}),own=any.filter(function(k){return stockAll(k)>0});
   tip="<div class='m' style='color:#ffd27a'>None of your loaded products work. "+(own.length?"You have "+PRs[own[0]].n+" in a truck (Menu → Gear).":"Buy "+PRs[any[0]].n+" at the Supply Store.")+"</div>"}
  h.style.display="block";h.innerHTML="<b>"+(near.i?P.e+" ":"❓ ")+near.n+"</b>"+(near.hp>1?" 🚨":"")+"<br>"+(near.i?P.t:"Unknown activity. Tap INSPECT.")+tip+"<div class='g'><i style='width:"+Math.round(near.prog*100)+"%;background:#6fcf74'></i></div>"}
 else h.style.display="none";
 var c=actCtx(),ab=document.getElementById("act");ab.style.display=c?"flex":"none";ab.textContent=c?(c.l||c).toUpperCase():"";
 document.getElementById("tr").style.display=drv>=0?"none":"flex";document.getElementById("bar").style.display=drv>=0?"none":"flex";
 CO.belt.forEach(function(k){var g=document.getElementById("gi"+k);if(!g)return;g.style.width=Math.min(100,(CO.pack[k]||0)/capP()*100)+"%";
  var ok=near&&near.i&&OPT.hints&&PE[near.p].ok[k];document.getElementById("pb"+k).className="pb"+(k===sel?" on":"")+(ok?" ok":"")+((CO.pack[k]||0)<=0?" empty":"")});
 var e=CO.emg&&custById(CO.emg),et="";if(e){var left=Math.max(0,e.emg.until-CO.t);et="<br><span style='color:#ff8080'>🚨 "+e.emg.n+" · "+Math.floor(left/60)+":"+String(Math.floor(left%60)).padStart(2,"0")+" left</span>"}
 var s=SEAS[season()];
 document.getElementById("hud").innerHTML="Day "+CO.day+" · "+fmt(CO.t)+(isNight()?" 🌙":"")+"<br>💵 "+money(CO.money)+" · ⭐ "+CO.rep+"<br><small>"+s.e+" "+s.n+" · "+EVT[CO.evt].n+"</small>"
  +"<div class='xp'><i style='width:"+Math.round(CO.xp/lvlNeed(CO.lvl)*100)+"%'></i><span>Lv "+CO.lvl+"</span></div>"+et+wt}
function drawMap(c,S,big){if(!c)return;var g=c.getContext("2d"),k=S/400,X=function(x){return (x+200)*k},Z=function(z){return (z+200)*k};
 g.fillStyle="#4f8a3e";g.fillRect(0,0,S,S);
 BLOCKS.forEach(function(b){g.fillStyle=hex(BCOL[b.t]);g.fillRect(X(b.x0),Z(b.z0),(b.x1-b.x0)*k,(b.z1-b.z0)*k)});
 g.fillStyle="#555";ROADX.forEach(function(v){g.fillRect(X(v)-5*k,Z(-186),10*k,372*k)});ROADZ.forEach(function(v){g.fillRect(X(-186),Z(v)-5*k,372*k,10*k)});
 LOTS.forEach(function(L,i){var c2=CO.cust.find(function(x){return x.lot===i});g.fillStyle=CO.owned[i]?"#2f9d4a":!c2?"#cfc7ad":c2.emg?"#ff2020":(due(c2)&&!c2.done)?"#e0533d":"#3b82d9";
  var P=PROP[L.prop],w=L.u?11.5:P.fl[0],cx=L.x+(L.u?L.u.dx*L.f:0);g.fillRect(X(cx-w/2),Z(L.z-P.fl[1]/2),Math.max(2,w*k),Math.max(2,P.fl[1]*k))});
 CO.calls.forEach(function(l){var L=LOTS[l.lot];var q=Math.max(5,S/70);g.strokeStyle="#ffcc00";g.lineWidth=Math.max(2,S/200);g.strokeRect(X(L.x)-q,Z(L.z)-q,2*q,2*q)});
 [[HQ,"#3b6ea5","🏢"],[SUP,"#8a5cc0","🧪"]].forEach(function(q){var L=q[0];g.fillStyle=q[1];g.fillRect(X(L.x)-11*k,Z(L.z)-7*k,22*k,14*k);if(big){g.font=Math.round(S/22)+"px sans-serif";g.fillText(q[2],X(L.x)-S/44,Z(L.z)+S/66)}});
 if(big){g.font="bold "+Math.round(S/42)+"px sans-serif";g.fillStyle="rgba(255,255,255,.9)";BLOCKS.forEach(function(b){g.fillText(b.name,X(b.x0)+4,Z(b.z0)+S/36)})}
 var u=Math.max(3,S/110);g.fillStyle="#fff";CO.fleet.forEach(function(f){g.fillRect(X(f.x)-u,Z(f.z)-u,2*u,2*u)});
 g.fillStyle="#ffcc00";g.beginPath();g.arc(X(pl.position.x),Z(pl.position.z),Math.max(4,S/60),0,6.3);g.fill();
 var w=CO.wp&&custById(CO.wp);if(w){var L2=LOTS[w.lot];g.fillStyle=w.emg?"#ff4040":"#ffe14d";var fs=Math.max(18,S/14);g.font="bold "+fs+"px sans-serif";g.fillText("★",X(L2.x)-fs/3,Z(L2.z)+fs/3)}}
