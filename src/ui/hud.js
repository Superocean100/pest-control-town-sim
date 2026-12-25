/* The HUD: money, clock, hotbar, map and messages on top of the game. */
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
  for(var i=0;i<hotSize();i++){var e=document.getElementById("hs"+i);if(!e)continue;var sl=CO.inv.hot[i],ok=sl&&!sl.t&&near&&near.i&&OPT.hints&&pestKnown(near.p)&&PE[near.p].ok[sl.k];
   e.className="hs"+(i===CO.hand?" on":"")+(i===os?" off":"")+(ok?" ok":"");e.innerHTML=mcIcon(sl)+(ok?"<em>✓</em>":"")}
  var o=document.getElementById("hoff");if(o){var oh=os>=0?CO.inv.hot[os]:null;o.className="hs offs"+(tw?" busy":"");o.innerHTML=oh?mcIcon(oh):`<span class="mi ghost">${tw?"🙌":"🤚"}</span>`}
  var hs=held(),hk=hs?(hs.t?"t"+hs.k:hs.k):"";if(hk!==_hnK){_hnK=hk;_hnT=hs?2.5:0;var n=document.getElementById("hname");if(n)n.innerHTML=hs?slotName(hs)+(hs.t?"":"<small> · "+PRs[hs.k].d+"</small>")+(tw?" 🙌":""):""}}
 var n2=document.getElementById("hname");if(n2){_hnT-=.07;n2.style.opacity=_hnT>0?Math.min(1,_hnT):0}}
var _wi=0;/* techs with no working truck */
function hudTick(){var w=CO.wp&&custById(CO.wp),wt="";bea.visible=!!w;
 if(w){var p=lotDoor(LOTS[w.lot]);bea.position.set(p[0],40,p[1]);bea.material.color.setHex(accCol(w.emg?"jobE":"job"));wt="<br>📍 "+w.name+" "+Math.round(Math.hypot(p[0]-pl.position.x,p[1]-pl.position.z))+"m";gpsArrow(p[0],p[1],w.emg?0xff4040:0xffe14d)}else if(CO.wpP)gpsArrow(CO.wpP[0],CO.wpP[1],0x6fd0ff);else gpsArrow(null)
 var h=document.getElementById("hint");
 if(near){var P=PE[near.p],works=near.i?CO.inv.hot.filter(function(x){return x&&!x.t&&P.ok[x.k]}):[],tip="";
  if(near.i&&OPT.hints&&pestKnown(near.p)&&!works.length){var any=Object.keys(P.ok).sort(function(a,b){return P.ok[a]-P.ok[b]}),own=any.filter(function(k){return carried(k)>0||stockAll(k)>0});
   tip="<div class='m' style='color:#ffd27a'>Nothing on your hotbar works. "+(own.length?(carried(own[0])>0?PRs[own[0]].n+" is in your pockets (🎒 Inventory).":"You have "+PRs[own[0]].n+" in a truck or storage (🎒 Inventory)."):"Buy "+PRs[any[0]].n+" at the Supply Store.")+"</div>"}
  h.style.display="block";h.innerHTML="<b>"+(near.i?P.e+" ":"❓ ")+near.n+"</b>"+(near.hp>1?" 🚨":"")+"<br>"+(near.i?P.t:"Unknown activity. Tap INSPECT.")+tip+"<div class='g'><i style='width:"+Math.round(near.prog*100)+"%;background:#6fcf74'></i></div>"}
 else h.style.display="none";
 var c=actCtx(),ab=document.getElementById("act");ab.style.display=c?"flex":"none";ab.textContent=c?(c.l||c).toUpperCase():"";
 document.getElementById("tr").style.display=drv>=0||jobsClosed()?"none":"flex";var eb=document.getElementById("endb");if(eb){var sh=(afterHours()||prepHour())&&!coopGuest();eb.style.display=sh?"block":"none";var lb=afterHours()?"🌙 Wrap up day":"☀️ Open for business";if(eb.textContent!==lb){eb.textContent=lb;eb.onclick=afterHours()?wrapUp:openNow}}document.getElementById("thl").style.display=drv>=0&&OPT.thrLever?"block":"none";if(typeof hbBtn==="function"){hbBtn(drv>=0);if(drv<0&&TB)physDrop()}if(typeof raceHud==="function")raceHud();document.body.classList.toggle("steerw",drv>=0&&!!OPT.thrLever);document.getElementById("bar").style.display=drv>=0?"none":"flex";
 hudSlots();if(frame%60===0||_wn==null){_wn=warnings().length;_wi=techsIdle().length}var wn=_wn;document.getElementById("mb").innerHTML="📱 Menu"+(wn?` <span class="badge">${wn}</span>`:"");
 var e=CO.emg&&custById(CO.emg),et="";if(e){var left=Math.max(0,e.emg.until-CO.t);et="<br><span style='color:#ff8080'>🚨 "+e.emg.n+" · "+Math.floor(left/60)+":"+String(Math.floor(left%60)).padStart(2,"0")+" left</span>"}
 var s=SEAS[season()];
 document.getElementById("hud").innerHTML="Day "+CO.day+" · "+fmt(CO.t)+(isNight()?" 🌙":"")+"<br>💵 "+money(CO.money)+" · ⭐ "+CO.rep+"<br><small>"+s.e+" "+s.n+(season()===3?" · "+wxText():" · "+EVT[CO.evt].n)+(typeof rainText==="function"&&rainText()?" · "+rainText():"")+"</small>"
  +"<div class='xp'><i style='width:"+Math.round(CO.xp/lvlNeed(CO.lvl)*100)+"%'></i><span>Lv "+CO.lvl+"</span></div>"+mpLightHtml()+et+(_wi&&!afterHours()?"<br><span style='color:#ffb27a'>👷 "+_wi+" tech"+(_wi>1?"s":"")+" can't work: no working truck</span>":"")+wt+(function(){var up=spots.filter(function(s){return !s.done&&(s.it.fl||0)!==PFL&&Math.hypot(s.x-pl.position.x,s.z-pl.position.z)<22}).length;return up?"<br><span style='color:#ffe08a'>"+(PFL?"⬇️ "+up+" spot"+(up>1?"s":"")+" downstairs":"⬆️ "+up+" spot"+(up>1?"s":"")+" upstairs: find the stairs")+"</span>":""})()+(afterHours()?"<br><span style='color:#9fc4ff'>🌙 Closed for the day: jobs are done until tomorrow. Stores are still open, take your time.</span>":prepHour()?"<br><span style='color:#ffe08a'>☀️ Prep hour: stock up and get ready. Jobs open at 8 AM.</span>":"")+(drv>=0?"<br>🚗 "+Math.round(Math.abs(tv)*2.237*(carOn()?carSpec(carOn()).q:1))+" mph"+(tv<-.3?" (reverse)":"")+" <span class='thrb'><i style='width:"+Math.round(Math.max(0,THR)*100)+"%'></i></span>":"")}
/* view = {cx, cz, z}: centre of the view in the world and zoom (1 = whole town) */
function drawMap(c,S,big,view){if(!c)return;var v=view||{cx:0,cz:0,z:1},g=c.getContext("2d"),W=c.width,H=c.height;S=H;var k=H/(400*MS+(GEN>=3?70:0))*v.z,X=function(x){return (x-v.cx)*k+W/2},Z=function(z){return (z-v.cz)*k+H/2};
 g.fillStyle=season()===3?"#dfe6ec":"#2c4f24";g.fillRect(0,0,W,H);if(GEN>=4){g.fillStyle=season()===3?"#dfe6ec":"#4f8a3e";g.fillRect(X(-TH),Z(-TH),2*TH*k,2*TH*k);drawCountry(g,X,Z,k,W,H,v)}g.fillStyle=season()===3?"#dfe6ec":"#4f8a3e";g.fillRect(X(-200*MS),Z(-200*MS),400*MS*k,400*MS*k);
 BLOCKS.forEach(function(b){g.fillStyle=season()===3?"#e8edf2":hex(BCOL[b.t]);g.fillRect(X(b.x0),Z(b.z0),(b.x1-b.x0)*k,(b.z1-b.z0)*k)});
 g.fillStyle="#555";var re=186*MS;ROADX.forEach(function(v){g.fillRect(X(v)-5*k,Z(-re),10*k,2*re*k)});ROADZ.forEach(function(v){g.fillRect(X(-re),Z(v)-5*k,2*re*k,10*k)});if(GEN>=4&&typeof MIDX!=="undefined"){/* the middle streets carry on out of town as highways */g.fillRect(X(MIDX)-5*k,Z(-TH),10*k,2*TH*k);g.fillRect(X(-TH),Z(MIDZ)-5*k,2*TH*k,10*k)}
 var cm={};CO.cust.forEach(function(c){cm[c.lot]=c});var vx=W/2/k+30,vz=H/2/k+30;
 LOTI.forEach(function(i){var L=LOTS[i];if(!L||Math.abs(L.x-v.cx)>vx||Math.abs(L.z-v.cz)>vz)return;var c2=cm[i];var cbk=CO.owned[i]?"owned":!c2?null:c2.emg?"emg":(due(c2)&&!c2.done)?"due":"cust";g.fillStyle=cbk?accCol(cbk):"#cfc7ad";var cbm=OPT.cb&&(cbk==="emg"||cbk==="due");
  var P=PROP[L.prop],w=L.u?11.5:P.fl[0],cx=L.x+(L.u?L.u.dx*L.f:0);g.fillRect(X(cx-w/2),Z(L.z-P.fl[1]/2),Math.max(2,w*k),Math.max(2,P.fl[1]*k));if(cbm){var fs=g.fillStyle,fn=g.font;g.fillStyle="#111";g.font="bold 10px sans-serif";g.textAlign="center";g.fillText("!",X(cx),Z(L.z)+4);g.fillStyle=fs;g.font=fn}});
 CO.calls.forEach(function(l){var L=LOTS[l.lot];if(!L)return;var q=Math.max(5,S/70);g.strokeStyle="#ffcc00";g.lineWidth=Math.max(2,S/200);g.strokeRect(X(L.x)-q,Z(L.z)-q,2*q,2*q)});
 var ic=[[HQ,"#3b6ea5","🏢"]];SUPLS.forEach(function(L){ic.push([L,"#8a5cc0","🧪"])});STORES.forEach(function(s2){ic.push([s2.L,"#c07a30",s2.e])});BASEL.forEach(function(L,i){ic.push([L,CO.bases[i]?"#2f9d4a":"#777",BASES[L.i].e])});DUMPS.forEach(function(d){ic.push([{x:d.m[0],z:d.m[1]},"#6a5a3a","🗑️"])});ic.forEach(function(q){var L=q[0];if(!L)return;g.fillStyle=q[1];g.fillRect(X(L.x)-11*k,Z(L.z)-7*k,22*k,14*k);if(big){g.font=Math.round(S/22)+"px sans-serif";g.fillText(q[2],X(L.x)-S/44,Z(L.z)+S/66)}});
 if(big){g.font="bold "+Math.round(S/42)+"px sans-serif";g.fillStyle="rgba(255,255,255,.9)";BLOCKS.forEach(function(b){if((b.x1-b.x0)*k<S/9)return;g.fillText(b.name,X(b.x0)+4,Z(b.z0)+S/36)})}
 var u=Math.max(3,S/110);g.fillStyle="#fff";CO.fleet.forEach(function(f){g.fillRect(X(f.x)-u,Z(f.z)-u,2*u,2*u)});
 mapArrow(g,X(pl.position.x),Z(pl.position.z),drv>=0&&CO.fleet[drv]?CO.fleet[drv].h:pl.rotation.y,Math.max(9,S/(big?40:16)));
 var w=CO.wp&&custById(CO.wp);if(w){var L2=LOTS[w.lot],sx=X(L2.x),sz=Z(L2.z),fs=Math.max(18,S/14),m=fs*.6;g.fillStyle=(OPT.cb?(w.emg?"#cc79a7":"#f0e442"):(w.emg?"#ff4040":"#ffe14d"));
  if(sx<m||sx>W-m||sz<m||sz>H-m){/* GPS target is off the map view: show an edge marker pointing at it */var a=Math.atan2(sz-H/2,sx-W/2),c2=Math.cos(a),s2=Math.sin(a),t=Math.min(Math.abs((W/2-m)/(c2||1e-6)),Math.abs((H/2-m)/(s2||1e-6)));sx=W/2+c2*t;sz=H/2+s2*t;fs*=.8}
  g.font="bold "+fs+"px sans-serif";g.fillText("★",sx-fs/3,sz+fs/3)}}
/* the player: an arrow pointing the way you face (or the way your truck points) */
function mapArrow(g,x,y,h,r){var dx=Math.sin(h),dy=Math.cos(h),px=-dy,py=dx;g.beginPath();g.moveTo(x+dx*r,y+dy*r);g.lineTo(x-dx*r*.6+px*r*.65,y-dy*r*.6+py*r*.65);g.lineTo(x-dx*r*.25,y-dy*r*.25);g.lineTo(x-dx*r*.6-px*r*.65,y-dy*r*.6-py*r*.65);g.closePath();
 g.fillStyle="#ffcc00";g.fill();g.lineWidth=Math.max(1.5,r/5);g.strokeStyle="#000";g.stroke()}
/* minimap: follows you (default) or shows the whole town */
function drawMini(){var c=document.getElementById("mm");if(!c||!CO)return;drawMap(c,220,false,OPT.mmFollow?{cx:pl.position.x,cz:pl.position.z,z:Math.max(1,400*MS/OPT.mmSpan)}:null)}
/* big map in the menu: zoom with +/−, pinch or mouse wheel, drag to move around */
var MAPV={cx:0,cz:0,z:1};
function mapClamp(){var h=200*MS;if(GEN>=4){h=Math.max(h,TH+60);if(typeof endlessOn==="function"&&endlessOn()){var e=Math.max(Math.abs(pl.position.x),Math.abs(pl.position.z));LOTI.forEach(function(i){var L=LOTS[i];if(L)e=Math.max(e,Math.abs(L.x),Math.abs(L.z))});h=Math.max(h,e+200)}else if(typeof RING!=="undefined")h=Math.max(h,RING)}MAPV.z=Math.max(1,Math.min(10,MAPV.z));var lz=Math.max(0,h-h/MAPV.z),lx=Math.max(0,h-2*h/MAPV.z);if(GEN>=4){lx=lz=h}MAPV.cx=Math.max(-lx,Math.min(lx,MAPV.cx));MAPV.cz=Math.max(-lz,Math.min(lz,MAPV.cz))}
function drawBig(){mapClamp();var cv=document.getElementById("fm");if(cv&&cv.parentNode){var w=Math.max(300,Math.min(ui.clientWidth-40,(ui.clientHeight-120)*2));/* never wider than the menu column (620px on computers): the shape is kept whatever the width ends up as, also after resizing the window */cv.style.width=w+"px";cv.style.maxWidth="100%";cv.style.height="auto";cv.style.aspectRatio="2/1"}drawMap(document.getElementById("fm"),0,true,MAPV);var z=document.getElementById("mapz");if(z)z.textContent=Math.round(MAPV.z*10)/10+"×"}
function mapZoom(f){MAPV.z*=f;drawBig()}
function mapMe(){MAPV.cx=pl.position.x;MAPV.cz=pl.position.z;if(MAPV.z<3)MAPV.z=3;drawBig()}
function mapAll(){MAPV={cx:0,cz:0,z:1};drawBig()}
function mapHook(){var c=document.getElementById("fm");if(!c||c._hk)return;c._hk=1;var P={},d0=0;
 c.addEventListener("pointerdown",function(e){e.preventDefault();c.setPointerCapture(e.pointerId);P[e.pointerId]=LP(e);var k=Object.keys(P);if(k.length===2){var a=P[k[0]],b=P[k[1]];d0=Math.hypot(a.x-b.x,a.y-b.y)}});
 c.addEventListener("pointermove",function(e){if(!P[e.pointerId])return;var q=LP(e),k=Object.keys(P);
  if(k.length===1){var rc=c.getBoundingClientRect(),w=ROT?rc.width:rc.height,u=400*MS/MAPV.z/w;MAPV.cx-=(q.x-P[e.pointerId].x)*u;MAPV.cz-=(q.y-P[e.pointerId].y)*u;P[e.pointerId]=q;drawBig()}
  else if(k.length===2){P[e.pointerId]=q;var a=P[k[0]],b=P[k[1]],d=Math.hypot(a.x-b.x,a.y-b.y);if(d0>0){MAPV.z*=d/d0;d0=d;drawBig()}}});
 function up(e){delete P[e.pointerId];d0=0}c.addEventListener("pointerup",up);c.addEventListener("pointercancel",up);
 c.addEventListener("wheel",function(e){e.preventDefault();mapZoom(e.deltaY<0?1.15:1/1.15)},{passive:false})}
