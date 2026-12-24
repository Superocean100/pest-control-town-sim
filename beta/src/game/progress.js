/* XP & levels, achievements, daily goals and the tutorial. */
/* levels 1 to 60 (what opens when: src/data/levels.js). After 60, each full bar pays a mastery bonus instead. */
function addXP(n){if(CO.eq.train)n=Math.round(n*1.1);CO.xp+=n;while(CO.xp>=lvlNeed(CO.lvl)){CO.xp-=lvlNeed(CO.lvl);
 if(CO.lvl>=MAXLVL){CO.money+=10000;ledAdd("Level rewards",10000);toast("🎖️ Mastery bonus! +"+money(10000));SFX.play("level");continue}
 CO.lvl++;var rw=100*CO.lvl;CO.money+=rw;ledAdd("Level rewards",rw);var U=lvlNews(CO.lvl),m=U.filter(function(u){return !u.x});
 toast("⬆️ Level "+CO.lvl+"! +"+money(rw)+(m.length?"<br>🔓 "+m.slice(0,4).map(function(u){return u.e+" "+u.n}).join(", ")+(U.length>4?" and "+(U.length-4)+" more":""):""));
 logEv("level "+CO.lvl);SFX.play("level");haptic("success")}}
function lvlNews(l){return UNLK[l]||[]}
/* Goals page: what the next levels open */
function lvlHtml(){var h="",top=CO.lvl>=MAXLVL;for(var l=CO.lvl+1;l<=Math.min(MAXLVL,CO.lvl+5);l++){var U=lvlNews(l),m=U.filter(function(u){return !u.x}),x=U.length-m.length;
  h+=`<div class="row" style="display:block"><b>🔒 Level ${l}</b> <span class="m">· ${lvlNeed(l-1).toLocaleString()} XP</span><div class="chips">${m.map(function(u){return `<i>${u.e} ${u.n} <span class="m">${u.t}</span></i>`}).join("")}${x?`<i>+ ${x} more brand${x>1?"s":""} and look${x>1?"s":""}</i>`:""}</div></div>`}
 return `<div class="box"><h3>🔓 ${top?"Everything is unlocked":"Coming up"}</h3>${top?`<div class="m">You're at the top level. Every full XP bar now pays a ${money(10000)} mastery bonus.</div>`:h}</div>`}
var _achT=0;
function achTick(dt){_achT-=dt;if(_achT>0)return;_achT=2;
 ACH.forEach(function(a){if(!CO.ach[a.id]&&a.f()){CO.ach[a.id]=CO.day;CO.money+=a.rw;toast("🏆 "+a.e+" "+a.n+"!"+(a.rw?" +"+money(a.rw):""));SFX.play("level");haptic("success");logEv("achievement "+a.id)}})}
/* Daily goals: 3 random goals each morning, matched to what you can do */
function genGoals(){var lic=LK.filter(function(k){return CO.lic[k]}),pool=GOALT.filter(function(g){return g.k!=="emg"||CO.day>1}),used={};CO.goals=[];
 for(var i=0;i<3&&pool.length;i++){var g=pool.splice(Math.floor(Math.random()*pool.length),1)[0],n=R(g.n),sv=g.k==="spotsvc"?R(lic):null,
  t=g.t.replace("{n}",n).replace("{svc}",sv?SVC[sv].n.toLowerCase():"");
  CO.goals.push({k:g.k,svc:sv,n:n,p:0,t:t,rw:Math.round((g.k==="earn"?n*.25:60+n*20)*g.rw*(1+CO.lvl*.05)),done:0})}}
function goalEv(k,svc,amt){(CO.goals||[]).forEach(function(g){if(g.done)return;var hit=g.k===k||(g.k==="spotsvc"&&k==="spot"&&svc===g.svc);if(!hit)return;
 g.p+=amt||1;if(g.p>=g.n){g.p=g.n;g.done=1;CO.money+=g.rw;addXP(25);toast("🎯 Goal done: "+g.t+" +"+money(g.rw));SFX.play("cash")}})}
/* Tutorial banner */
function tutTick(dt){var b=document.getElementById("tut");if(CO.tut<0||CO.tut>=TUT.length||mode!=="play"){b.style.display="none";return}
 if(CO.tut===TUT.length-1)CO._tutT=(CO._tutT||0)+dt;
 if(TUT[CO.tut].d()){CO.tut++;SFX.play("chime");if(CO.tut>=TUT.length){CO.tut=-1;b.style.display="none";save();return}}
 b.style.display="block";var h="<span>"+(CO.tut+1)+"/"+TUT.length+" · "+TUT[CO.tut].t+"</span><button onpointerdown=\"event.stopPropagation();skipTut()\" onclick=\"skipTut()\">Skip</button>";
 /* only redraw when the step changes: redrawing every frame swapped the button out from under your finger, so Skip never registered on phones */
 if(b._h!==h){b._h=h;b.innerHTML=h}}
function skipTut(){if(CO.tut<0)return;CO.tut=-1;toast("Tutorial skipped.");document.getElementById("tut").style.display="none";save()}
