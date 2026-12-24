/* Extra finds: on a property you sometimes spot something that isn't on the order: a lawn disease, bugs in the turf, or a pest on one of the
   trees or bushes. If you (or the tech) have a product for it, treat it for extra pay. Saying no costs nothing.
   - job.xq: 0/none = not looked yet, 1 = spotted (xf = {it, pay}), 2 = treating it, 3 = left it, 9 = nothing there.
   - Yes adds the item to the job (it.xt = 1, it.mp = its pay). Not finished by the end of the day = it just comes off, no harm done. */
var FIND_P=.38,FNDC=null,FNDSEEN={};
function fndMake(c){var L=LOTS[c.lot];if(!L||season()===3)return null;var sv=lotSvc(L).filter(function(s){return (s==="lawn"&&L.lawn||s==="tree")&&CO.lic[s]});if(!sv.length)return null;
 var have={};((c.job&&c.job.list)||[]).forEach(function(i){have[i.p]=1});var best=[];
 for(var t=0;t<5&&!best.length;t++){var s=R(sv),j=genJob(Object.assign({},c,{svc:[s],emg:0,job:null}));best=j.list.filter(function(i){var P=PE[i.p];return P.svc===s&&!P.task&&!P.zone&&i.p!=="thin"&&!have[i.p]&&!P.weed&&Object.keys(P.ok||{}).some(canBuyP)})}
 if(!best.length)return null;var it=R(best);it.xt=1;it.done=0;return{it:it,pay:Math.max(25,Math.round((priceFor(L,[PE[it.p].svc])*.4+8)/5)*5)}}
function fndHave(p){return Object.keys(PE[p].ok).filter(function(k){return carried(k)+stockAll(k)>=10||HOSE&&hoseTank()&&hoseTank().k===k}).sort(function(a,b){return PE[p].ok[a]-PE[p].ok[b]})}
function fndCan(c){return !!(c&&c.job&&c.job.day===CO.day&&!c.done&&!c.emg&&due(c)&&!(CO.tut>=0&&CO.tut<99)&&c.job.mq!==1&&c.job.mq!==2)}
function fndRoll(id){var c=custById(id);if(!fndCan(c)||c.job.xq)return;var f=Math.random()<FIND_P?fndMake(c):null;c.job.xq=f?1:9;if(f){c.job.xf=f;logEv("spotted "+f.it.p+" "+c.name)}save()}
function fndAns(id,yes){var c=custById(id);if(!c||!c.job||c.job.xq!==1||!c.job.xf)return;var f=c.job.xf;delete c.job.xf;if(!yes){c.job.xq=3;save();if(mode==="menu")menu(tab);return}
 c.job.xq=2;f.it.mp=f.pay;c.job.list.push(f.it);c.job.extra=(c.job.extra||0)+f.pay;if(typeof cliHist==="function")cliHist(c,"👀 Spotted "+PE[f.it.p].n.toLowerCase()+" and treated it (+"+money(f.pay)+")");rmSpots(c.id);addSpots(c);save();if(mode==="menu")menu(tab)}
function fndDrop(id){var c=custById(id);if(!c||!c.job||c.done)return;var U=c.job.list.filter(function(i){return i.xt&&!i.done});if(!U.length)return;U.forEach(function(i){c.job.extra=Math.max(0,(c.job.extra||0)-(i.mp||0))});c.job.list=c.job.list.filter(function(i){return U.indexOf(i)<0});c.job.xq=3;rmSpots(c.id);
 if(c.job.list.length&&c.job.list.every(function(i){return i.done})){var rv=finishCust(c,false);toast("🎉 "+c.name+" complete! +"+money(rv))}else addSpots(c);updateSigns();save();if(mode==="menu")menu(tab)}
if(typeof MP_FNS!=="undefined")MP_FNS.push("fndRoll","fndAns","fndDrop");
(function(){var E0=endDay;endDay=function(){if(!coopGuest()&&CO)CO.cust.slice().forEach(function(c){try{if(c.job&&!c.done&&c.job.list.some(function(i){return i.xt&&!i.done}))fndDrop(c.id)}catch(e){logEv("finds "+e.message)}});return E0.apply(this,arguments)};
 /* techs look around too: with the right product on hand they treat it and the client pays for it */
 var D0=techDo;techDo=function(tech,c){var r=D0.apply(this,arguments);try{if(r&&r.ok&&!(c.job&&c.job.xq)&&season()!==3&&Math.random()<FIND_P){var f=fndMake(c),b=null,bt=99,k;if(f){var ok=PE[f.it.p].ok;for(k in ok)if(PRs[k]&&stockAll(k)>=20&&ok[k]<bt){bt=ok[k];b=k}
   if(b){useStock(b,20);var pay=Math.round(f.pay*.8);CO.money+=pay;ledAdd("Extra treatments",pay);r.rev=(r.rev||0)+pay;r.xt=1;cliHist(c,"👀 "+tech.name+" spotted "+PE[f.it.p].n.toLowerCase()+" and treated it (+"+money(pay)+")")}
   else cliHist(c,"👀 "+tech.name+" spotted "+PE[f.it.p].n.toLowerCase()+" but had nothing for it")}}}catch(e){logEv("tech finds "+e.message)}return r};
 var J=jsJob;jsJob=function(c){var h=J.apply(this,arguments);if(!custById(c.id)||!c.job||c.done)return h;var b="",f=c.job.xf;
  if(c.job.xq===1&&f&&fndCan(c))b='<h4>You spotted</h4><div class="row jsd"><b>👀 '+PE[f.it.p].e+" "+esc(f.it.n)+'</b><div class="m">Not on the order. Treating it pays +'+money(f.pay)+"<br>"+fndLine(f.it.p)+'</div></div><div class="btnrow">'+btn("✅ Treat it",1,"fndAns('"+c.id+"',true)",1)+btn("Leave it",1,"fndAns('"+c.id+"',false)")+"</div>";
  else if(c.job.list.some(function(i){return i.xt&&!i.done}))b='<div class="btnrow">'+btn("Leave the extra treatment",1,"fndDrop('"+c.id+"')")+"</div>";if(!b)return h;var i=h.lastIndexOf("</div>");return h.slice(0,i)+b+h.slice(i)}})();
function fndLine(p){var a=fndHave(p);if(a.length)return "✅ You have "+PRs[a[0]].n;var k=Object.keys(PE[p].ok).filter(canBuyP).sort(function(x,y){return PE[p].ok[x]-PE[p].ok[y]});return "⚠️ You'd need "+(k.length?k.slice(0,2).map(function(x){return PRs[x].n}).join(" or "):"a product you can't buy yet")}
function fndCard(c){var e=document.getElementById("fndask");if(!c){if(e)e.style.display="none";FNDC=null;return}if(!e){e=document.createElement("div");e.id="fndask";e.className="askc";document.body.appendChild(e)}var f=c.job.xf;
 e.innerHTML='<b>👀 '+PE[f.it.p].e+" "+esc(f.it.n)+'</b><div>'+esc(PE[f.it.p].t||"")+'</div><div class="m">Not on the order · treating it pays +'+money(f.pay)+" · "+fndLine(f.it.p)+'</div><div class="btnrow"><button class="b g" onclick="fndTap(1)">✅ Treat it</button><button class="b" onclick="fndTap(0)">Leave it</button></div>';e.style.display="block";FNDC={id:c.id,t:25}}
function fndTap(y){var q=FNDC;fndCard(null);if(!q)return;SFX.play("click");haptic("light");fndAns(q.id,!!y);if(y)toast("👀 Added to this visit.")}
setInterval(function(){if(!CO||typeof pl==="undefined")return;if(mode!=="play"){if(FNDC)document.getElementById("fndask").style.display="none";return}
 if(FNDC){var q=custById(FNDC.id);document.getElementById("fndask").style.display="block";FNDC.t-=.5;if(FNDC.t<=0||!q||!q.job||q.job.xq!==1||q.done)fndCard(null);return}
 if(drv>=0||PFL!==0||MULC)return;for(var i=0;i<CO.cust.length;i++){var c=CO.cust[i];if(!c.job||c.done||c.job.xq>1||!c.job.mq&&mulCan(c)||!fndCan(c))continue;var L=LOTS[c.lot];if(!L||Math.hypot(pl.position.x-L.x,pl.position.z-L.z)>13)continue;
  if(!c.job.xq){if(c.job.list.some(function(i){return i.done}))fndRoll(c.id);return}/* you notice it once you've started working */
  var k=c.id+"/"+CO.day;if(c.job.xq===1&&c.job.xf&&!FNDSEEN[k]){FNDSEEN[k]=1;SFX.play("chime");fndCard(c)}return}},500);
