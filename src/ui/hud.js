var _wn=null;
/* HUD, product belt bar, minimap. Updated every few frames, not every frame. */
/* Hotbar, block-game style: the other-hand slot on the left, your hotbar slots, then 🎒 to open the inventory.
   Tap a slot to hold it in your main hand. The item's name pops up above the bar. */
var _hnK=null,_hnT=0;
function rebar(){var bar=document.getElementById("bar");if(!CO)return;resizeInv();
 var h=`<div class="hs offs" id="hoff"></div><div class="hrow">`;for(var i=0;i<hotSize();i++)h+=`<button class="hs" id="hs${i}"></button>`;
 h+=`</div><button class="hs bag" id="hbag"><span class="mi">🎒</span></button><div id="hname"></div>`;bar.innerHTML=h;
 bar.querySelectorAll("button.hs").forEach(function(b){b.addEventListener("pointerdown",function(e){e.stopPropagation();e.preventDefault();
  if(b.id==="hbag"){SFX.play("click");menu("Inventory");return}selSlot(+b.id.slice(2))})});
 _hudK=null;heldMesh();hudSlots()}
var _hudK=null;
function hudSlots(){if(!CO)return;var tw=twoHanded(),os=offSlot(),k=CO.hand+"|"+os+"|"+tw+"|"+(near&&near.i?near.p:"")+"|"+JSON.stringify(CO.inv.hot);
 if(k!==_hudK){_hudK=k;
  for(var i=0;i<hotSize();i++){var e=document.getElementById("hs"+i);if(!e)continue;var sl=CO.inv.hot[i],ok=sl&&!sl.t&&near&&near.i&&OPT.hints&&PE[near.p].ok[sl.k];
   e.className="hs"+(i===CO.hand?" on":"")+(i===os?" off":"")+(ok?" ok":"");e.innerHTML=mcIcon(sl)+(ok?"<em>✓</em>":"")}
  var o=document.getElementById("hoff");if(o){var oh=os>=0?CO.inv.hot[os]:null;o.className="hs offs"+(tw?" busy":"");o.innerHTML=oh?mcIcon(oh):`<span class="mi ghost">${tw?"🙌":"🤚"}</span>`}
  var hs=held(),hk=hs?(hs.t?"t"+hs.k:hs.k):"";if(hk!==_hnK){_hnK=hk;_hnT=hs?2.5:0;var n=document.getElementById("hname");if(n)n.innerHTML=hs?slotName(hs)+(tw?" 🙌":""):""}}
 var n2=document.getElementById("hname");if(n2){_hnT-=.07;n2.style.opacity=_hnT>0?Math.min(1,_hnT):0}}
function hudTick(){var w=CO.wp&&custById(CO.wp),wt="";bea.visible=!!w;
 if(w){var p=lotDoor(LOTS[w.lot]);bea.position.set(p[0],40,p[1]);bea.material.color.setHex(w.emg?0xff4040:0xffe14d);wt="<br>📍 "+w.name+" "+Math.round(Math.hypot(p[0]-pl.position.x,p[1]-pl.position.z))+"m"}
 var h=document.getElementById("hint");
 if(near){var P=PE[near.p],works=near.i?CO.inv.hot.filter(function(x){return x&&!x.t&&P.ok[x.k]}):[],tip="";
  if(near.i&&OPT.hints&&!works.length){var any=Object.keys(P.ok).sort(function(a,b){return P.ok[a]-P.ok[b]}),own=any.filter(function(k){return carried(k)>0||stockAll(k)>0});
   tip="<div class='m' style='color:#ffd27a'>Nothing on your hotbar works. "+(own.length?(carried(own[0])>0?PRs[own[0]].n+" is in your pockets (🎒 Inventory).":"You have "+PRs[own[0]].n+" in a truck or storage (🎒 Inventory)."):"Buy "+PRs[any[0]].n+" at the Supply Store.")+"</div>"}
  h.style.display="block";h.innerHTML="<b>"+(near.i?P.e+" ":"❓ ")+near.n+"</b>"+(near.hp>1?" 🚨":"")+"<br>"+(near.i?P.t:"Unknown activity. Tap INSPECT.")+tip+"<div class='g'><i style='width:"+Math.round(near.prog*100)+"%;background:#6fcf74'></i></div>"}
 else h.style.display="none";
 var c=actCtx(),ab=document.getElementById("act");ab.style.display=c?"flex":"none";ab.textContent=c?(c.l||c).toUpperCase():"";
 document.getElementById("tr").style.display=drv>=0?"none":"flex";document.getElementById("bar").style.display=drv>=0?"none":"flex";
 hudSlots();if(frame%60===0||_wn==null)_wn=warnings().length;var wn=_wn;document.getElementById("mb").innerHTML="📱 Menu"+(wn?` <span class="badge">${wn}</span>`:"");
 var e=CO.emg&&custById(CO.emg),et="";if(e){var left=Math.max(0,e.emg.until-CO.t);et="<br><span style='color:#ff8080'>🚨 "+e.emg.n+" · "+Math.floor(left/60)+":"+String(Math.floor(left%60)).padStart(2,"0")+" left</span>"}
 var s=SEAS[season()];
 document.getElementById("hud").innerHTML="Day "+CO.day+" · "+fmt(CO.t)+(isNight()?" 🌙":"")+"<br>💵 "+money(CO.money)+" · ⭐ "+CO.rep+"<br><small>"+s.e+" "+s.n+" · "+EVT[CO.evt].n+"</small>"
  +"<div class='xp'><i style='width:"+Math.round(CO.xp/lvlNeed(CO.lvl)*100)+"%'></i><span>Lv "+CO.lvl+"</span></div>"+et+wt}
function drawMap(c,S,big){if(!c)return;var g=c.getContext("2d"),k=S/(400*MS),X=function(x){return (x+200*MS)*k},Z=function(z){return (z+200*MS)*k};
 g.fillStyle="#4f8a3e";g.fillRect(0,0,S,S);
 BLOCKS.forEach(function(b){g.fillStyle=hex(BCOL[b.t]);g.fillRect(X(b.x0),Z(b.z0),(b.x1-b.x0)*k,(b.z1-b.z0)*k)});
 g.fillStyle="#555";ROADX.forEach(function(v){g.fillRect(X(v)-5*k,Z(-186*MS),10*k,372*MS*k)});ROADZ.forEach(function(v){g.fillRect(X(-186*MS),Z(v)-5*k,372*MS*k,10*k)});
 LOTS.forEach(function(L,i){var c2=CO.cust.find(function(x){return x.lot===i});g.fillStyle=CO.owned[i]?"#2f9d4a":!c2?"#cfc7ad":c2.emg?"#ff2020":(due(c2)&&!c2.done)?"#e0533d":"#3b82d9";
  var P=PROP[L.prop],w=L.u?11.5:P.fl[0],cx=L.x+(L.u?L.u.dx*L.f:0);g.fillRect(X(cx-w/2),Z(L.z-P.fl[1]/2),Math.max(2,w*k),Math.max(2,P.fl[1]*k))});
 CO.calls.forEach(function(l){var L=LOTS[l.lot];var q=Math.max(5,S/70);g.strokeStyle="#ffcc00";g.lineWidth=Math.max(2,S/200);g.strokeRect(X(L.x)-q,Z(L.z)-q,2*q,2*q)});
 var ic=[[HQ,"#3b6ea5","🏢"]];SUPLS.forEach(function(L){ic.push([L,"#8a5cc0","🧪"])});STORES.forEach(function(s2){ic.push([s2.L,"#c07a30",s2.e])});BASEL.forEach(function(L,i){ic.push([L,CO.bases[i]?"#2f9d4a":"#777",BASES[L.i].e])});ic.forEach(function(q){var L=q[0];g.fillStyle=q[1];g.fillRect(X(L.x)-11*k,Z(L.z)-7*k,22*k,14*k);if(big){g.font=Math.round(S/22)+"px sans-serif";g.fillText(q[2],X(L.x)-S/44,Z(L.z)+S/66)}});
 if(big){g.font="bold "+Math.round(S/42)+"px sans-serif";g.fillStyle="rgba(255,255,255,.9)";BLOCKS.forEach(function(b){g.fillText(b.name,X(b.x0)+4,Z(b.z0)+S/36)})}
 var u=Math.max(3,S/110);g.fillStyle="#fff";CO.fleet.forEach(function(f){g.fillRect(X(f.x)-u,Z(f.z)-u,2*u,2*u)});
 g.fillStyle="#ffcc00";g.beginPath();g.arc(X(pl.position.x),Z(pl.position.z),Math.max(4,S/60),0,6.3);g.fill();
 var w=CO.wp&&custById(CO.wp);if(w){var L2=LOTS[w.lot];g.fillStyle=w.emg?"#ff4040":"#ffe14d";var fs=Math.max(18,S/14);g.font="bold "+fs+"px sans-serif";g.fillText("★",X(L2.x)-fs/3,Z(L2.z)+fs/3)}}
