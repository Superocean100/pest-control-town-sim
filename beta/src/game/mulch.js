/* "While you're here, could you freshen up the mulch?" Now and then a client with mulch beds asks for it when you stop by.
   - job.mq: 0/none = not asked yet, 1 = asked (the offer stays on the job sheet), 2 = yes, 3 = no thanks, 9 = didn't ask this time.
   - Yes adds one job per stretch of bed (it.mb = [x, z, width, depth]) and the price to job.extra (it.mp = its share).
   - CO.mul[lot] = beds with fresh mulch: [x, z, width, depth, product, day]. They look new, and get fewer weeds, for the product's "dur" days. */
var MULCH_ASK=.22,MULT=0,MULM={},MULC=null,MULSEEN={};
function mulBags(a){return a*10.76/24}
function mulFresh(lot){var a=CO.mul&&CO.mul[lot];return !!a&&a.some(function(b){return PRs[b[4]]&&CO.day-b[5]<PRs[b[4]].dur})}
/* the property's mulch beds in stretches of 4 m at most */
function mulBeds(L){var out=[];(L.rocks||[]).filter(function(r){return bedMulch(r)}).forEach(function(r){var lx=r.w>=r.d,l=lx?r.w:r.d,n=Math.max(1,Math.ceil(l/4));for(var i=0;i<n;i++){var o=(i+.5)/n*l-l/2;out.push([+(r.x+(lx?o:0)).toFixed(2),+(r.z+(lx?0:o)).toFixed(2),+(lx?l/n:r.w).toFixed(2),+(lx?r.d:l/n).toFixed(2)])}});return out.slice(0,8)}
function mulArea(b){return b.reduce(function(a,q){return a+q[2]*q[3]},0)}
function mulPrice(L){var a=mulArea(mulBeds(L));return Math.max(35,Math.round((mulBags(a)*12+a*10.76*.6)/5)*5)}
function mulHave(){var n=0;PK.forEach(function(k){if(PRs[k].mulch)n+=stockAll(k)+carried(k)});return n/100}
function mulNeed(c){var b=c.job&&c.job.list.filter(function(i){return i.p==="mulch"&&!i.done}).map(function(i){return i.mb});return Math.ceil(mulBags(mulArea(b&&b.length?b:mulBeds(LOTS[c.lot])))*10)/10}
function mulCan(c){return !!(c&&c.job&&c.job.day===CO.day&&!c.done&&!c.emg&&due(c)&&season()!==3&&CO.lic.mow&&pestOpen("mulch")&&LOTS[c.lot]&&!mulFresh(c.lot)&&mulBeds(LOTS[c.lot]).length&&!(CO.tut>=0&&CO.tut<99))}
/* host side: does this client ask? once per visit */
function mulRoll(id){var c=custById(id);if(!mulCan(c)||c.job.mq)return;c.job.mq=Math.random()<MULCH_ASK?1:9;if(c.job.mq===1){logEv("mulch asked "+c.name);save()}}
function mulAns(id,yes){var c=custById(id);if(!c||!c.job||c.job.mq!==1)return;if(!yes){c.job.mq=3;save();if(mode==="menu")menu(tab);return}
 var L=LOTS[c.lot],B=mulBeds(L),pr=mulPrice(L),A=mulArea(B),left=pr;c.job.mq=2;B.forEach(function(b,i){var m=i===B.length-1?left:Math.round(pr*b[2]*b[3]/A);left-=m;c.job.list.push({p:"mulch",n:"Mulch the bed",x:b[0],z:b[1],done:0,hp:1,lawn:false,fl:0,mb:b,mp:m})});
 c.job.extra=(c.job.extra||0)+pr;if(typeof cliHist==="function")cliHist(c,"🟤 Asked for fresh mulch (+"+money(pr)+")");rmSpots(c.id);addSpots(c);save();if(mode==="menu")menu(tab)}
/* not today after all: take the unfinished beds off the visit */
function mulDrop(id){var c=custById(id);if(!c||!c.job||c.done)return;var L=c.job.list,U=L.filter(function(i){return i.p==="mulch"&&!i.done});if(!U.length)return;U.forEach(function(i){c.job.extra=Math.max(0,(c.job.extra||0)-(i.mp||0))});
 c.job.list=L.filter(function(i){return U.indexOf(i)<0});c.job.mq=3;c.sat=Math.max(0,c.sat-5);if(typeof cliHist==="function")cliHist(c,"🟤 The mulch wasn't finished");rmSpots(c.id);
 if(c.job.list.length&&c.job.list.every(function(i){return i.done})){var rv=finishCust(c,false);toast("🎉 "+c.name+" complete! +"+money(rv)+"<br>They're a little let down about the mulch.")}else addSpots(c);updateSigns();save();if(mode==="menu")menu(tab)}
if(typeof MP_FNS!=="undefined")MP_FNS.push("mulRoll","mulAns","mulDrop");
(function(){var E0=endDay;endDay=function(){if(!coopGuest()&&CO)CO.cust.slice().forEach(function(c){try{if(c.job&&!c.done&&c.job.list.some(function(i){return i.p==="mulch"&&!i.done}))mulDrop(c.id)}catch(e){logEv("mulch "+e.message)}});
 for(var k in CO.mul||{}){CO.mul[k]=CO.mul[k].filter(function(b){return PRs[b[4]]&&CO.day-b[5]<PRs[b[4]].dur});if(!CO.mul[k].length)delete CO.mul[k]}return E0.apply(this,arguments)}})();

/* ---------- the question ---------- */
function mulCard(c){var e=document.getElementById("mulask");if(!c){if(e)e.style.display="none";MULC=null;return}if(!e){e=document.createElement("div");e.id="mulask";e.className="askc";document.body.appendChild(e)}
 var L=LOTS[c.lot],nd=mulNeed(c),hv=mulHave();e.innerHTML='<b>🟤 '+esc(c.name)+'</b><div>"While you\'re here, could you freshen up the mulch in the beds?"</div><div class="m">Pays +'+money(mulPrice(L))+' · about '+nd+' bags · '+(hv>=nd?"✅ you have "+(Math.floor(hv*10)/10):"⚠️ you have "+(Math.floor(hv*10)/10)+", the Supply Store sells it")+'</div><div class="btnrow"><button class="b g" onclick="mulTap(1)">✅ Sure</button><button class="b" onclick="mulTap(0)">Not today</button></div>';
 e.style.display="block";MULC={id:c.id,t:25}}
function mulTap(y){var q=MULC;mulCard(null);if(!q)return;SFX.play("click");haptic("light");mulAns(q.id,!!y);if(y)toast("🟤 Mulch added to this visit. Hold a bag and spread it on the glowing beds.")}
setInterval(function(){if(!CO||typeof pl==="undefined")return;if(mode!=="play"){if(MULC)document.getElementById("mulask").style.display="none";return}
 if(MULC){var e=document.getElementById("mulask"),q=custById(MULC.id);e.style.display="block";MULC.t-=.5;if(MULC.t<=0||!q||!q.job||q.job.mq!==1||q.done)mulCard(null)}
 mulShow();if(drv>=0||PFL!==0)return;for(var i=0;i<CO.cust.length;i++){var c=CO.cust[i];if(c.done||!c.job||!due(c)||c.job.mq>1)continue;var L=LOTS[c.lot];if(!L||Math.hypot(pl.position.x-L.x,pl.position.z-L.z)>13)continue;
  if(!c.job.mq){if(mulCan(c))mulRoll(c.id)}if(c.job.mq===1&&!MULC&&!FNDC){var k=c.id+"/"+CO.day;if(!MULSEEN[k]&&mulCan(c)){MULSEEN[k]=1;SFX.play("chime");mulCard(c)}}return}},500);

/* ---------- spreading it ---------- */
function mulMesh(b,k,age){var B=new Batch(),r=mulberry(Math.floor(h2(Math.round(b[0]*8),Math.round(b[1]*8),5)*4294967296)),lx=b[2]>=b[3],l=lx?b[2]:b[3],w=lx?b[3]:b[2],n=16,c=mixC(PRs[k].c,0x7a6a58,Math.min(.55,(age||0)*.6)),st=k==="MUS";
 for(var i=0;i<n;i++){var o=(i+.5)/n*l-l/2;function put(a,h,q,cc,u,y,v){lx?B.add(a,h,q,cc,b[0]+u,y,b[1]+v):B.add(q,h,a,cc,b[0]+v,y,b[1]+u)}put(l/n+.01,.05,w*.97,c,o,.165+.012*(i%3),0);
  for(var j=0;j<Math.ceil(w*l/n*22);j++){var cc=mixC(c,r()<.5?0xffffff:0x000000,r()*.22);put(st?.3*r()+.08:.05+r()*.1,.03,st?.02:.03+r()*.05,cc,o+(r()-.5)*l/n,.2+r()*.03,(r()-.5)*w*.94)}}
 var m=B.mesh(ROOT);m.userData.n=B.i.length;return m}
function mulKill(m){if(!m)return;if(m.parent)m.parent.remove(m);m.geometry.dispose()}
function mulTreat(s,cu,dt){var h=held(),k=h&&!h.t?h.k:null;if(!k||!PRs[k].mulch){if(lastW<=0){toast(mulHave()>0?"🟤 Pick a bag of mulch on your hotbar":"🟤 You need mulch: the Supply Store has a Mulch aisle");SFX.play("buzz");lastW=2}return}
 var b=s.it.mb||[s.x,s.z,2,1],nu=mulBags(b[2]*b[3])*100,v=dt*26*speedMul(k,s),L=lastW;v=Math.min(v,h.u,(1-s.prog)*nu);h.u-=v;s.prog+=v/nu+1e-6;s.idle=0;s.mk=k;
 if(!s.mm||s.mmk!==k){mulKill(s.mm);s.mm=mulMesh(b,k,0);s.mmk=k}s.mm.geometry.setDrawRange(0,Math.floor(s.mm.userData.n/6*Math.min(1,s.prog))*6);
 pl.rotation.y=Math.atan2(s.x-pl.position.x,s.z-pl.position.z);emit(PRs[k],s,dt);SFX.spray(true,"gran");if(h.u<=.01){CO.inv.hot[CO.hand]=null;toast("🫙 That bag is empty");rebar()}
 if(s.prog>=.999){s.prog=1;clearSpot(s,k)}}
var LTmu=landTreat;landTreat=function(near,cu,dt){return PE[near.p].task==="mulch"?mulTreat(near,cu,dt):LTmu.apply(this,arguments)};
var LDmu=landDone;landDone=function(cu,s,k){if(s.p!=="mulch")return LDmu.apply(this,arguments);var b=s.it.mb;mulKill(s.mm);s.mm=null;if(b&&PRs[k]){CO.mul=CO.mul||{};var a=CO.mul[cu.lot]=(CO.mul[cu.lot]||[]).filter(function(q){return q[0]!==b[0]||q[1]!==b[1]});a.push([b[0],b[1],b[2],b[3],k,CO.day])}
 if(cu.job&&!cu.job.list.some(function(i){return i.p==="mulch"&&!i.done})){cu.sat=Math.min(100,cu.sat+4);if(typeof cliHist==="function")cliHist(cu,"🟤 Fresh mulch spread")}mulShow()};
/* beds with fresh mulch, near you only; the color fades as it ages */
function mulShow(){var want={};for(var l in CO.mul||{}){var L=LOTS[l];if(!L||Math.hypot(L.x-pl.position.x,L.z-pl.position.z)>220)continue;CO.mul[l].forEach(function(b){if(PRs[b[4]])want[b.join("/")]=b})}
 for(var k in MULM)if(!want[k]||MULM[k].parent!==ROOT||MULM[k].userData.d!==CO.day){mulKill(MULM[k]);delete MULM[k]}
 for(k in want)if(!MULM[k]){var b=want[k];(MULM[k]=mulMesh(b,b[4],Math.max(0,CO.day-b[5])/PRs[b[4]].dur)).userData.d=CO.day}
 spots.forEach(function(s){if(s.p==="mulch"&&s.mm&&s.done){mulKill(s.mm);s.mm=null}})}
var RSmu=rmSpots;rmSpots=function(id){spots.forEach(function(s){if(s.c===id&&s.mm){mulKill(s.mm);s.mm=null}});return RSmu.apply(this,arguments)};
var SPmu=spawn;spawn=function(){spots.forEach(function(s){if(s.mm)mulKill(s.mm)});return SPmu.apply(this,arguments)};
/* on the job sheet: the open question, or a way out of it */
(function(){var J=jsJob;jsJob=function(c){var h=J.apply(this,arguments);if(!custById(c.id)||!c.job||c.done)return h;var b="";
 if(c.job.mq===1&&mulCan(c))b='<h4>They asked</h4><div class="row jsd"><b>🟤 Freshen up the mulch?</b><div class="m">Pays +'+money(mulPrice(LOTS[c.lot]))+" · about "+mulNeed(c)+" bags · you have "+Math.floor(mulHave()*10)/10+'</div></div><div class="btnrow">'+btn("✅ Sure",1,"mulAns('"+c.id+"',true)",1)+btn("Not today",1,"mulAns('"+c.id+"',false)")+"</div>";
 else if(c.job.list.some(function(i){return i.p==="mulch"&&!i.done}))b='<div class="m">🟤 Mulch still to spread: about '+mulNeed(c)+" bags. You have "+Math.floor(mulHave()*10)/10+'.</div><div class="btnrow">'+btn("Skip the mulch",1,"mulDrop('"+c.id+"')")+"</div>";
 h=h.replace(/⚠️ You need a bag of mulch/g,(mulHave()>0?"✅ You have mulch":"⚠️ Buy: mulch at the Supply Store"));if(!b)return h;var i=h.lastIndexOf("</div>");return h.slice(0,i)+b+h.slice(i)}})();
