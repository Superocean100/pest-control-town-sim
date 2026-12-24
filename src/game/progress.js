/* XP & levels, achievements, daily goals and the tutorial. */
function lvlNeed(l){return Math.round(120*Math.pow(l,1.45))}
function addXP(n){CO.xp+=n;while(CO.xp>=lvlNeed(CO.lvl)){CO.xp-=lvlNeed(CO.lvl);CO.lvl++;var rw=100*CO.lvl;CO.money+=rw;
 var un=LK.filter(function(k){return LIC[k].lvl===CO.lvl}).map(function(k){return LIC[k].n}),np=PK.filter(function(k){return PRs[k].lvl===CO.lvl&&CO.lic[PRs[k].lic]}).length;
 toast("⬆️ Level "+CO.lvl+"! +"+money(rw)+(un.length?"<br>License available: "+un.join(", "):"")+(np?"<br>"+np+" new products in the shop":""));
 logEv("level "+CO.lvl);SFX.play("level");haptic("success")}}
var _achT=0;
function achTick(dt){_achT-=dt;if(_achT>0)return;_achT=2;
 ACH.forEach(function(a){if(!CO.ach[a.id]&&a.f()){CO.ach[a.id]=CO.day;CO.money+=a.rw;toast("🏆 "+a.e+" "+a.n+"! +"+money(a.rw));SFX.play("level");haptic("success");logEv("achievement "+a.id)}})}
/* Daily goals: 3 random goals each morning, matched to what you can do */
function genGoals(){var lic=LK.filter(function(k){return CO.lic[k]}),pool=GOALT.filter(function(g){return g.k!=="emg"||CO.day>1}),used={};CO.goals=[];
 for(var i=0;i<3&&pool.length;i++){var g=pool.splice(Math.floor(Math.random()*pool.length),1)[0],n=R(g.n),sv=g.k==="spotsvc"?R(lic):null,
  t=g.t.replace("{n}",n).replace("{svc}",sv?SVC[sv].n.toLowerCase():"");
  CO.goals.push({k:g.k,svc:sv,n:n,p:0,t:t,rw:Math.round((g.k==="earn"?n*.25:60+n*20)*g.rw*(1+CO.lvl*.15)),done:0})}}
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
