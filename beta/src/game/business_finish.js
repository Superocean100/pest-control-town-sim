/* Finishing a stop, emergencies (split from business.js, loads after it) */
/* ---------- finishing a stop ---------- */
function applyZone(c,p,k){var d=CO.day,du=k&&PRs[k]&&PRs[k].dur;
 if(p==="lawnpre"){c.preL=d+(du||21);CO.stats.pre++}else if(p==="rockpre"){c.preR=d+(du||21);CO.stats.pre++}
 else if(p==="barrier")c.bar=d+10;else if(p==="rodstn")c.rst=d+(du||30);else if(p==="bareground"){c.preV=d+(du||60);CO.stats.pre++}else if(p==="trench")c.tr=d+(du||60);else if(p==="feed")c.health=Math.min(100,c.health+20);
 goalEv("zone");updateLawn(c.lot)}
/* days in a row this client's visit was missed (snow work has its own daily schedule) */
function lateDays(c){return !c||c.emg||season()===3?0:c.late||0}
function lateHit(n){return Math.min(25,10+5*n)}/* happiness lost: 15 the first missed day, then 20, then 25 */
function finishCust(c,tech){var late=lateDays(c);var mult=1,E=EVT[CO.evt];
 if(E.pay&&E.pay.indexOf(c.prop)>=0)mult*=1.25;if(E.paySvc&&c.svc.some(function(s){return E.paySvc.indexOf(s)>=0}))mult*=1.25;
 var night=!tech&&isNight();if(night)mult*=1.2;
 var rev=Math.round(jobBase(c)*mult*(tech?.8:1+(CO.rep-50)/200)),perfect=!tech&&c.wrong===0,tip=perfect&&!late&&c.sat>=60?Math.round(rev*.15):0;
 if(c.emg)rev=Math.round(rev*1.5);
 var weedy=c.job?c.job.list.filter(function(i){return PE[i.p].weed}).length:0,preOn=(c.svc.indexOf("lawn")>=0&&c.preL>=CO.day)||(c.svc.indexOf("rock")>=0&&c.preR>=CO.day);
 var gain=tech?(tech.skill-3)*3+2:(perfect?8:3)+(preOn&&weedy<=1?5:0)+wornSum("sat")+(CO.eq.tab?3:0);
 if(late&&gain>0)gain/=2;/* a late visit wins back only half */c.sat=Math.max(0,Math.min(100,c.sat+gain));
 if(late&&c.plan&&typeof cliHist==="function")cliHist(c,"⏰ Visited "+late+" day"+(late>1?"s":"")+" late");c.late=0;
 if(c.svc.indexOf("lawn")>=0)c.health=Math.min(100,c.health+6);
 logEv("job done "+c.name+" +$"+(rev+tip)+(tech?" (tech "+tech.name+")":"")+" wrong "+c.wrong);
 CO.money+=rev+tip;CO.stats.jobs++;CO.stats.earned+=rev+tip;CO.stats.earnDay+=rev+tip;goalEv("earn",null,rev+tip);
 if(!tech){CO.rep=Math.min(100,CO.rep+(perfect&&!late?3:1));addXP(perfect?30:20);goalEv("job");if(perfect){CO.stats.perfect++;goalEv("perfect")}if(night){CO.stats.night++;goalEv("night")}}
 if(tech)addXP(4);/* crews earn the company a little XP too */
 if(c.emg){CO.stats.emg++;addXP(40);goalEv("emg");CO.emg=null}
 c.done=true;c.job=null;if(c.plan)c.next=CO.day+c.plan;else CO.cust=CO.cust.filter(function(x){return x!==c});
 if(CO.wp===c.id)CO.wp=null;rmSpots(c.id);updateLawn(c.lot);return rev+tip}

/* ---------- emergencies pop up during the day ---------- */
function emgTick(dt){if(season()===3||CO.emg||CO.t>WORKEND-150||CO.t<OPEN||CO.tut>=0&&CO.tut<6)return;
 if(Math.random()>=1-Math.pow(1-.0007,dt*60))return;/* by game time, not by frame: the same odds at 30, 60 or 120 fps */
 var opts=EMG.filter(function(e){return CO.lic[e.svc]&&pestOpen(e.p)});if(!opts.length)return;var e=R(opts);
 var lots=[];LOTI.forEach(function(i){if(!LOTS[i]||CO.owned[i]||CO.cust.some(function(c){return c.lot===i&&due(c)&&!c.done}))return;if(lotSvc(LOTS[i]).indexOf(e.svc)>=0)lots.push(i)});if(!lots.length)return;
 var li=R(lots),c=mk(li,[e.svc]),L=LOTS[li];c.plan=0;c.next=CO.day;c.emg={until:CO.t+150,n:e.n};c.price=Math.round(lotPrice(L)*2.2/5)*5;
 var ex=CO.cust.find(function(x){return x.lot===li});if(ex){c.name=ex.name}
 var st=lotSites(L).filter(function(s){return !s[4]&&s[3].indexOf(e.p)>=0})[0],pt=PE[e.p].lawn?rectPt(L.lawn||{x:L.x,z:L.z,w:4,d:4}):PE[e.p].rock?rectPt(L.rocks[0]):st?[st[1],st[2]]:yardPt(L);
 c.job={day:CO.day,list:[{p:e.p,n:e.n,x:pt[0],z:pt[1],done:0,hp:2.5,lawn:!!PE[e.p].lawn}]};
 CO.cust=CO.cust.filter(function(x){return !(x.lot===li&&x.plan===0)});CO.cust.push(c);CO.emg=c.id;if(!CO.wp)CO.wp=c.id;
 logEv("emergency "+e.n);SFX.play("siren");haptic("warn");toast("🚨 EMERGENCY: "+e.n+" at "+c.name+"!<br>2½ hours · pays "+money(c.price*1.5));addSpots(c)}
function emgFail(){var c=custById(CO.emg);CO.emg=null;if(!c)return;CO.cust=CO.cust.filter(function(x){return x!==c});rmSpots(c.id);if(CO.wp===c.id)CO.wp=null;
 CO.rep=Math.max(0,CO.rep-3);toast("⌛ Too late for "+c.name+". Reputation −3");SFX.play("buzz");updateSigns()}

