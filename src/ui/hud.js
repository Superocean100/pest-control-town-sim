/* HUD, product bar, minimap. Updated every few frames, not every frame. */
function rebar(){var bar=document.getElementById("bar");bar.innerHTML="";var ks=PK.filter(function(k){return CO.unl[k]});if(ks.indexOf(sel)<0)sel=ks[0];
 ks.forEach(function(k,i){var p=PRs[k],b=document.createElement("button");b.className="pb";b.id="pb"+k;
  b.innerHTML="<b>"+(i+1)+". "+p.n+"</b><small>"+p.m+"</small><div class='g'><i id='gi"+k+"' style='background:#"+p.c.toString(16).padStart(6,"0")+"'></i></div>";
  b.addEventListener("pointerdown",function(e){e.stopPropagation();sel=k});bar.appendChild(b)})}
function hudTick(){var w=CO.wp&&CO.cust.find(function(x){return x.id===CO.wp}),wt="";bea.visible=!!w;
 if(w){var L=LOTS[w.lot],dz=L.z+PROP[L.prop==="mall"?"mall":L.prop].fl[1]/2+3;bea.position.set(L.x,40,dz);wt="<br>📍 "+w.name+" "+Math.round(Math.hypot(L.x-pl.position.x,dz-pl.position.z))+"m"}
 var h=document.getElementById("hint");
 if(near){h.style.display="block";h.innerHTML="<b>"+near.n+"</b><br>"+(near.i?PE[near.pest].t:"Unknown activity. Tap ACT to inspect.")+"<div class='g'><i style='width:"+Math.round(near.prog*100)+"%;background:#6fcf74'></i></div>"}else h.style.display="none";
 var c=actCtx(),ab=document.getElementById("act");ab.style.display=c?"flex":"none";ab.textContent=c?(c.l||c):"";
 document.getElementById("tr").style.display=drv>=0?"none":"flex";document.getElementById("bar").style.display=drv>=0?"none":"flex";
 PK.forEach(function(k){var g=document.getElementById("gi"+k);if(!g)return;g.style.width=(CO.pack[k]/capP()*100)+"%";document.getElementById("pb"+k).className="pb"+(k===sel?" on":"")});
 document.getElementById("hud").innerHTML="Day "+CO.day+" · "+fmt(CO.t)+"<br>💵 $"+Math.round(CO.money)+" · ⭐ "+CO.rep+"<br><small>"+EVT[CO.evt].n+"</small>"+wt}
function drawMap(c,S){if(!c)return;var g=c.getContext("2d"),k=S/400,X=function(x){return (x+200)*k},Z=function(z){return (z+200)*k};
 g.fillStyle="#7fb069";g.fillRect(0,0,S,S);DIST.forEach(function(d){g.fillStyle=d.c;g.globalAlpha=.55;g.fillRect(X(d.p[0]-45),Z(d.p[1]-45),90*k,90*k)});g.globalAlpha=1;
 g.fillStyle="#555";[-100,0,100].forEach(function(v){g.fillRect(X(v)-5*k,0,10*k,S);g.fillRect(0,Z(v)-5*k,S,10*k)});
 LOTS.forEach(function(L,i){var c2=CO.cust.find(function(x){return x.lot===i});g.fillStyle=CO.owned[i]?"#2f9d4a":!c2?"#cfc7ad":(due(c2)&&!c2.done)?"#e0533d":"#3b82d9";
  var P=PROP[L.prop],w=L.u?11.5:P.fl[0],cx=L.x+(L.u?L.u.dx:0);g.fillRect(X(cx-w/2),Z(L.z-P.fl[1]/2),Math.max(2,w*k),Math.max(2,P.fl[1]*k))});
 g.fillStyle="#3b6ea5";g.fillRect(X(HQP[0])-8*k,Z(HQP[1])-6*k,16*k,12*k);g.fillStyle="#8a5cc0";g.fillRect(X(SUPP[0])-8*k,Z(SUPP[1])-6*k,16*k,12*k);
 g.fillStyle="#fff";CO.fleet.forEach(function(f){g.fillRect(X(f.x)-3,Z(f.z)-3,6,6)});
 g.fillStyle="#ffcc00";g.beginPath();g.arc(X(pl.position.x),Z(pl.position.z),S>200?6:4,0,6.3);g.fill();
 var w=CO.wp&&CO.cust.find(function(x){return x.id===CO.wp});if(w){var L2=LOTS[w.lot];g.fillStyle="#ffe14d";g.font="bold "+(S>200?26:18)+"px sans-serif";g.fillText("★",X(L2.x)-8,Z(L2.z)+6)}}
