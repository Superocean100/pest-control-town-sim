/* Golf: play the 9 holes of any golf course (world version 13), alone or against friends.
   Walk onto a course and tap "⛳ Play 9 holes". Aim with ◀ ▶ (or A / D), tap Swing (or Space) to start the power
   meter and tap again to hit. The club is picked for the distance (tap Club to change it). Lowest total wins.
   Ball flights use Math.random for a little spread: that's gameplay, not world building. */
var GOLFG=null,GOLFM={},GBALL=null,GAIM=null;
var GCLUB=[{n:"Driver",m:220,arc:.16},{n:"Iron",m:150,arc:.2},{n:"Wedge",m:85,arc:.3},{n:"Putter",m:28,arc:0}];
var GLIEF={tee:1,fairway:1,green:1,rough:.8,sand:.55};
function golfMeshes(){if(GBALL)return;GBALL=new T.Mesh(new T.SphereGeometry(.22,10,8),new T.MeshLambertMaterial({color:0xffffff}));
 GAIM=new T.Group();var a=new T.Mesh(new T.BoxGeometry(.12,.04,3),new T.MeshBasicMaterial({color:0xffe14a}));a.position.z=-1.9;GAIM.add(a);
 var h=new T.Mesh(new T.ConeGeometry(.3,.7,4),new T.MeshBasicMaterial({color:0xffe14a}));h.rotation.x=-Math.PI/2;h.position.z=-3.6;GAIM.add(h)}
function gHole(){return GOLFG.G.holes[GOLFG.h]}
function gCup(){var H=gHole();return gW(GOLFG.G,H.cup[0],H.cup[1])}
function gDist(){var c=gCup();return Math.hypot(c[0]-GOLFG.bx,c[1]-GOLFG.bz)}
function gAutoClub(){var d=gDist(),L=GOLFG.lie;if(L==="green"||d<22)return 3;if(d>155&&(L==="tee"||L==="fairway"))return 0;if(d>90)return 1;return 2}
function gAimAtCup(){var c=gCup();GOLFG.aim=Math.atan2(c[0]-GOLFG.bx,c[1]-GOLFG.bz)}
function golfStart(){var G=golfAt(pl.position.x,pl.position.z,2);if(!G||drv>=0||GOLFG)return;golfMeshes();
 document.body.classList.add("golfing");GOLFG={G:G,h:0,sc:[],st:0,ph:"aim",pow:0,pd:1,t:0};golfTee();sc.add(GBALL);sc.add(GAIM);
 toast("⛳ "+G.name+": 9 holes, par "+G.holes.reduce(function(a,H){return a+H.par},0)+". Lowest score wins!");SFX.play("chime");
 if(MP.on)mpSend({t:"golf",ev:"start",c:G.id,nm:G.name});golfHud()}
function golfTee(){var H=gHole(),p=gW(GOLFG.G,H.tee[0],H.tee[1]);GOLFG.bx=p[0];GOLFG.bz=p[1];GOLFG.lie="tee";GOLFG.st=0;GOLFG.ph="aim";gAimAtCup();GOLFG.club=gAutoClub();golfPlace()}
function golfPlace(){var y=gH(GOLFG.bx,GOLFG.bz);GBALL.position.set(GOLFG.bx,y+.22,GOLFG.bz);GAIM.position.set(GOLFG.bx,y+.08,GOLFG.bz);GAIM.rotation.y=GOLFG.aim+Math.PI;GAIM.visible=GOLFG.ph!=="fly";
 /* the golfer stands beside the ball, facing the shot */
 pl.position.x=GOLFG.bx-Math.cos(GOLFG.aim)*1.1;pl.position.z=GOLFG.bz+Math.sin(GOLFG.aim)*1.1;pl.position.y=y;pl.rotation.y=GOLFG.aim-Math.PI/2}
function golfQuit(){if(!GOLFG)return;document.body.classList.remove("golfing");sc.remove(GBALL);sc.remove(GAIM);if(MP.on&&GOLFG.ph!=="done")mpSend({t:"golf",ev:"quit"});GOLFG=null;golfHud();toast("⛳ You left the course.")}
function golfAim(d){if(GOLFG&&GOLFG.ph==="aim"){GOLFG.aim+=d;golfPlace()}}
function golfClub(){if(!GOLFG||GOLFG.ph!=="aim")return;GOLFG.club=(GOLFG.club+1)%4;SFX.play("click");golfHud()}
/* how far a full-power hit goes. The putter's meter fits the putt you're facing, so short putts aren't a split-second tap */
function gReach(){var g=GOLFG,m=GCLUB[g.club].m;return g.club===3?Math.min(m,Math.max(2.5,gDist()/(GLIEF[g.lie]||.8)*1.6)):m}
function golfSwing(){if(!GOLFG)return;if(GOLFG.ph==="aim"){GOLFG.ph="power";GOLFG.rm=gReach();GOLFG.pow=0;GOLFG.pd=1;SFX.play("click")}else if(GOLFG.ph==="power")golfHit()}
function golfHit(){var g=GOLFG,C=GCLUB[g.club],f=GLIEF[g.lie]||.8,p=g.pow;if(g.lie==="sand"&&g.club===0)f*=.6;
 var spread=(Math.random()-.5)*(.05+(p>.95?.12:0)+(g.lie==="rough"?.04:0)+(g.lie==="sand"?.07:0))*(g.club===3?.3:1);
 var carry=(g.rm||C.m)*p*f*(.96+Math.random()*.08),a=g.aim+spread,roll=g.club===3?0:carry*(g.club===2?.04:.1);
 g.fly={x0:g.bx,z0:g.bz,a:a,c:carry,r:roll,t:0,T:g.club===3?.6+carry/18:1+carry/110,arc:C.arc*carry,putt:g.club===3};g.px=g.bx;g.pz=g.bz;g.st++;g.ph="fly";SFX.play("whoosh");golfHud()}
function golfTick(dt){var g=GOLFG;if(!g)return;
 if(g.ph==="power"){g.pow+=g.pd*dt*(g.club===3?1:1.4);if(g.pow>=1){g.pow=1;g.pd=-1}if(g.pow<=0&&g.pd<0){g.pow=0;g.pd=1}golfHud();return}
 if(g.ph==="next"){g.t-=dt;if(g.t<=0){if(g.h<8){g.h++;golfTee();golfHud()}else golfEnd()}return}
 if(g.ph!=="fly")return;var F=g.fly;F.t+=dt;var k=Math.min(1,F.t/F.T),tot=F.c+F.r,d,y;
 if(F.putt){d=tot*(1-Math.pow(1-k,2));y=0}else{var kc=Math.min(1,F.t/(F.T*.85));d=F.c*kc+(F.t>F.T*.85?F.r*Math.min(1,(F.t-F.T*.85)/(F.T*.15)):0);y=Math.sin(Math.PI*kc)*F.arc}
 var x=F.x0+Math.sin(F.a)*d,z=F.z0+Math.cos(F.a)*d;GBALL.position.set(x,gH(x,z)+.22+y,z);
 /* into the cup: rolling close and slow enough, or a lucky one landing right on it */
 var c=gCup(),cd=Math.hypot(c[0]-x,c[1]-z),slow=F.putt?(1-k)*tot/F.T*2:(F.t>F.T*.85?1:99);
 if(cd<.55&&slow<6&&(F.putt||y<.6)){g.bx=c[0];g.bz=c[1];golfHoled();return}
 if(k<1)return;g.bx=x;g.bz=z;var L=golfLie(g.G,x,z);
 if(L==="water"||L==="out"){g.st++;toast(L==="water"?"💦 In the water: 1 stroke penalty":"🚫 Out of bounds: 1 stroke penalty");g.bx=g.px;g.bz=g.pz;L=golfLie(g.G,g.bx,g.bz)}
 g.lie=L;if(g.st>=8){toast("⛳ 8 strokes: picked up");golfHoled(true);return}
 g.ph="aim";gAimAtCup();g.club=gAutoClub();golfPlace();golfHud()}
function golfWord(s,p){var d=s-p;return s===1?"HOLE IN ONE! 🎉":d<=-3?"Albatross! 🦅":d===-2?"Eagle! 🦅":d===-1?"Birdie! 🐦":d===0?"Par":d===1?"Bogey":d===2?"Double bogey":"+"+d}
function golfHoled(pick){var g=GOLFG,H=gHole();g.sc[g.h]=g.st;g.ph="next";g.t=2.2;golfPlace();GBALL.position.y-=.3;
 toast("⛳ Hole "+H.n+" (par "+H.par+"): "+g.st+" · "+golfWord(g.st,H.par));SFX.play(g.st<H.par?"level":"chime");
 if(MP.on)mpSend({t:"golf",ev:"hole",c:g.G.id,h:H.n,s:g.st,tot:golfTot(),vp:golfVP()});golfHud()}
function golfTot(){return GOLFG.sc.reduce(function(a,b){return a+(b||0)},0)}
function golfVP(){var v=0;GOLFG.sc.forEach(function(s,i){if(s)v+=s-GOLFG.G.holes[i].par});return v}
function vpTxt(v){return v===0?"E":v>0?"+"+v:""+v}
function golfEnd(){var g=GOLFG,tot=golfTot(),par=g.G.holes.reduce(function(a,H){return a+H.par},0),vp=tot-par;g.ph="done";
 CO.golf=CO.golf||{rounds:0,best:null};CO.golf.rounds++;var best=CO.golf.best==null||tot<CO.golf.best;if(best)CO.golf.best=tot;
 /* the club pays a prize for your first round of the day, more for a better score */
 var pay=0;if(CO.golf.day!==CO.day){CO.golf.day=CO.day;pay=Math.max(25,150-vp*15);CO.money+=pay;ledAdd("Golf prizes",pay);addXP(15+Math.max(0,-vp)*5)}
 if(MP.on)mpSend({t:"golf",ev:"end",c:g.G.id,tot:tot,vp:vp});GOLFM._me={tot:tot,vp:vp,done:1};
 sc.remove(GBALL);sc.remove(GAIM);var G=g.G;GOLFG=null;document.body.classList.remove("golfing");golfHud();SFX.play("cash");
 var rows=G.holes.map(function(H,i){var s=g.sc[i];return "<tr><td>"+H.n+"</td><td>"+H.par+"</td><td><b>"+s+"</b></td><td>"+golfWord(s,H.par).replace(/ 🎉| 🦅| 🐦/g,"")+"</td></tr>"}).join("");
 show(`<div class="box"><h3>⛳ ${G.name}</h3><table class="gsc"><tr><th>Hole</th><th>Par</th><th>Score</th><th></th></tr>${rows}<tr><td><b>Total</b></td><td>${par}</td><td><b>${tot}</b></td><td><b>${vpTxt(vp)}</b></td></tr></table>
 ${best?"<p>🏅 New personal best!</p>":"<p>Your best: "+CO.golf.best+"</p>"}${pay?"<p>💵 Club prize: "+money(pay)+"</p>":"<p class='sm'>The club pays a prize for your first round each day.</p>"}
 <div id="gfw">${golfWinTxt()}</div><button class="b w" onclick="resume()">Done</button></div>`)}
/* friends' scores: who is playing and who wins once everybody has finished */
function golfWinTxt(){var fr=Object.keys(GOLFM).filter(function(k){return k!=="_me"}).map(function(k){return GOLFM[k]});if(!fr.length)return "";
 var me=GOLFM._me,all=fr.concat(me?[{name:"You",tot:me.tot,vp:me.vp,done:me.done}]:[]),wait=all.filter(function(r){return !r.done});
 var list=all.map(function(r){return r.name+": "+(r.done?r.tot+" ("+vpTxt(r.vp||0)+")":"playing, hole "+(r.h||1))}).join(" · ");
 if(wait.length)return "<p>👥 "+list+"</p>";var b=all.slice().sort(function(a,c){return a.tot-c.tot});return "<p>👥 "+list+"</p><p><b>🏆 "+(b[1]&&b[1].tot===b[0].tot?"It's a tie!":b[0].name+" "+(b[0].name==="You"?"win!":"wins!"))+"</b></p>"}
var MPM13=mpMsg;mpMsg=function(m){if(m&&m.t==="golf"){var p=MP.peers[m.from],nm=p?p.name:"Friend";
  if(m.ev==="start"){GOLFM[m.from]={name:nm,h:1,tot:0,vp:0,done:0};toast("⛳ "+nm+" teed off at "+m.nm)}
  else if(m.ev==="hole"){var r=GOLFM[m.from]||(GOLFM[m.from]={name:nm});r.h=m.h+1;r.tot=m.tot;r.vp=m.vp}
  else if(m.ev==="end"){var r2=GOLFM[m.from]||(GOLFM[m.from]={name:nm});r2.tot=m.tot;r2.vp=m.vp;r2.done=1;toast("⛳ "+nm+" finished: "+m.tot+" ("+vpTxt(m.vp)+")")}
  else if(m.ev==="quit")delete GOLFM[m.from];
  var w=document.getElementById("gfw");if(w)w.innerHTML=golfWinTxt();golfHud();return}
 return MPM13(m)};
function golfHud(){var b=document.getElementById("gfb"),h=document.getElementById("gfh"),c=document.getElementById("gfc");if(!b)return;
 b.style.display=!GOLFG&&drv<0&&mode==="play"&&golfAt(pl.position.x,pl.position.z,2)?"block":"none";
 if(!GOLFG){h.style.display="none";c.style.display="none";return}h.style.display="block";c.style.display="flex";var g=GOLFG,H=gHole();
 var fr=Object.keys(GOLFM).filter(function(k){return k!=="_me"}).map(function(k){var r=GOLFM[k];return r.name+" "+(r.done?r.tot:vpTxt(r.vp||0))}).join(" · ");
 h.innerHTML="⛳ Hole "+H.n+"/9 · Par "+H.par+" · <b>"+Math.round(gDist())+" m</b> · Stroke "+(g.st+1)+" · "+GCLUB[g.club].n+" · "+(g.lie==="tee"?"Tee":g.lie.charAt(0).toUpperCase()+g.lie.slice(1))+" · <b>"+vpTxt(golfVP())+"</b>"+(fr?"<br><span class='sm'>👥 "+fr+"</span>":"")+
  (g.ph==="power"?"<div class='gpw'><i style='width:"+Math.round(g.pow*100)+"%'></i><u style='left:"+Math.min(100,Math.round(gDist()/((g.rm||GCLUB[g.club].m)*(GLIEF[g.lie]||.8))*100))+"%'></u></div>":"");
 document.getElementById("gfsw").textContent=g.ph==="power"?"Hit!":"Swing";document.getElementById("gfcl").textContent=GCLUB[g.club].n}
/* the course's buttons */
(function(){var d=document.createElement("div");d.innerHTML='<button id="gfb" onclick="golfStart()">⛳ Play 9 holes</button><div id="gfh"></div><div id="gfc"><button data-a="-1">◀</button><button data-a="1">▶</button><button id="gfcl" onclick="golfClub()">Club</button><button id="gfsw" onclick="golfSwing()">Swing</button><button onclick="golfQuit()">✖</button></div>';
 while(d.firstChild)(document.getElementById("root")||document.body).appendChild(d.firstChild);
 /* hold ◀ ▶ to turn */
 document.querySelectorAll("#gfc [data-a]").forEach(function(e){var t=null,a=+e.dataset.a;function go(ev){ev.preventDefault();golfAim(-a*.02);t=setInterval(function(){golfAim(-a*.025)},40)}function st(){clearInterval(t)}
  e.addEventListener("pointerdown",go);e.addEventListener("pointerup",st);e.addEventListener("pointerleave",st);e.addEventListener("pointercancel",st)})})();
var GKEY={};addEventListener("keydown",function(e){if(!GOLFG)return;var k=e.key.toLowerCase();
 if(k===" "||k==="enter"){if(!e.repeat)golfSwing()}else if(k==="a"||k==="arrowleft")GKEY.l=1;else if(k==="d"||k==="arrowright")GKEY.r=1;else if(k==="c")golfClub();else if(k==="escape")golfQuit();else return;
 e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener("keyup",function(e){var k=e.key.toLowerCase();if(k==="a"||k==="arrowleft")GKEY.l=0;if(k==="d"||k==="arrowright")GKEY.r=0},true);
/* while golfing you don't walk: the camera stands behind the ball looking down the shot */
var MT13g=moveTick;moveTick=function(dt){if(GOLFG){if(GKEY.l)golfAim(1.4*dt);if(GKEY.r)golfAim(-1.4*dt);golfTick(dt);return}var r=MT13g(dt);if(frame%10===0)golfHud();return r};
var CU13g=camUpd;camUpd=function(){if(!GOLFG)return CU13g();var g=GOLFG,b=GBALL.position,a=g.ph==="fly"?g.fly.a:g.aim,sa=Math.sin(a),ca=Math.cos(a),far=g.club===3&&g.ph!=="fly"?5:9;
 cam.position.set(b.x-sa*far,b.y+(g.club===3?2.2:4),b.z-ca*far);cam.lookAt(b.x+sa*10,b.y,b.z+ca*10)};
