/* Company state + economy. No rendering code in here. */
var CO,sel="B",mode="menu",tab="Map",spots=[],drv=-1,cy=0,tt=0,tmr=0,dragT=0,treat=false,joy=null,keys={},near=null,lastW=0,FL=[],tv=0,frame=0;
var EVT=[{n:"Heat wave",t:"Ants and wasps are everywhere.",b:["ant","wasp"]},{n:"Rainy week",t:"Termites are swarming.",b:["termite"]},{n:"Cold snap",t:"Rodents are moving indoors.",b:["rodent"]},
{n:"Health inspections",t:"Restaurants, food courts and groceries pay 25% more.",pay:["restaurant","food","grocery"]},{n:"Quiet day",t:"Nothing special today."}];
function rand(){return Math.random()-.5}
function zero(){var o={};PK.forEach(function(k){o[k]=0});return o}
function lotKey(L){return L.u?L.u.n:L.prop}
function lotPrice(L){return L.u?L.u.price:PROP[L.prop].price}
function lotBuy(L){return L.u?L.u.buy:PROP[L.prop].buy}
function lotTitle(L){return L.u?L.u.t:PROP[L.prop].n}
function lotEmoji(L){return L.u?{food:"🍔",pet:"🐶",grocery:"🛒",clothing:"👕"}[L.u.n]:PROP[L.prop].e}
function lotDist(L){return DIST[(L.x>0?1:0)+(L.z>0?2:0)].n}
function em(c){return lotEmoji(LOTS[c.lot])}
function mk(lot){var L=LOTS[lot],k=lotKey(L),res=(k==="house"||k==="shack"||k==="mansion");
 return{id:"c"+(CO.nid++),lot:lot,prop:k,plan:R([3,5,7]),next:CO.day,done:false,wrong:0,name:R(NAMES[k])+(res?" "+PROP[k].n:""),price:lotPrice(L)}}
function fresh(){CO={v:2,day:1,t:480,money:600,rep:50,nid:1,unl:{B:1,T:1,P:1},pack:{B:100,T:100,P:100,A:0,D:0,R:0,X:0,F:0},leads:[],cust:[],staff:0,eq:{pow:0,tank:0},wp:null,pp:[-136,13],owned:{},debt:0,evt:4,stats:{jobs:0,earned:0},
 fleet:[{t:"pickup",paint:0,stock:{B:100,T:100,P:100,A:0,D:0,R:0,X:0,F:0},x:slot(0)[0],z:slot(0)[1],h:0}]};
 [0,1,3].forEach(function(l){CO.cust.push(mk(l))});genLeads()}
function genLeads(){var used={},fr=[];CO.cust.forEach(function(c){used[c.lot]=1});
 for(var i=0;i<LOTS.length;i++)if(!used[i]&&!CO.owned[i])fr.push(i);fr.sort(rand);CO.leads=[];
 for(var i=0;i<Math.min(fr.length,CO.rep>70?4:3);i++){var l=mk(fr[i]);l.plan=R([0,3,5,7]);l.price=Math.round(l.price*(l.plan?.9:1.1));CO.leads.push(l)}}
function save(){try{CO.pp=[pl.position.x,pl.position.z];localStorage.setItem("pcs5",JSON.stringify(CO))}catch(e){}}
function due(c){return c.next<=CO.day}
function plan(p){return p?"Every "+p+" days":"One-time"}
function fmt(t){t=Math.floor(t);var h=Math.floor(t/60),m=t%60;return (h>12?h-12:h)+":"+(m<10?"0":"")+m+(h>=12?"pm":"am")}
function tstock(i){var s=0,st=CO.fleet[i].stock;PK.forEach(function(k){s+=st[k]});return s}
function tcap(i){return TRUCKS[CO.fleet[i].t].cap}
function allTot(){var s=0;CO.fleet.forEach(function(f,i){s+=tstock(i)});return s}
function useUnits(n){CO.fleet.forEach(function(f){PK.forEach(function(k){if(n<=0)return;var t=Math.min(n,f.stock[k]);f.stock[k]-=t;n-=t})})}
function capP(){return 100+50*CO.eq.tank}
function toast(s){var e=document.getElementById("toast");e.textContent=s;e.style.display="block";tmr=2.4}
function rent(){var r=0;for(var i in CO.owned)r+=Math.round(lotBuy(LOTS[i])*.012);return r}
function finishCust(c,tech){var mult=1,e=EVT[CO.evt];if(e.pay&&e.pay.indexOf(c.prop)>=0)mult=1.25;
 var rev=Math.round(c.price*mult*(tech?.8:1+(CO.rep-50)/200)),tip=(!tech&&c.wrong===0)?Math.round(rev*.15):0;
 logEv("job done "+c.name+" +$"+(rev+tip)+(tech?" (tech)":"")+" wrong "+c.wrong);CO.money+=rev+tip;CO.stats.jobs++;CO.stats.earned+=rev+tip;if(!tech)CO.rep=Math.min(100,CO.rep+(c.wrong===0?4:2));
 c.done=true;if(c.plan)c.next=CO.day+c.plan;else CO.cust=CO.cust.filter(function(x){return x!==c});
 if(CO.wp===c.id)CO.wp=null;rmSpots(c.id);return rev+tip}
function endDay(){logEv("end day "+CO.day+" money "+Math.round(CO.money));var tr=0,ms=0,work=Math.min(CO.staff,CO.fleet.length),sl=work*2;
 CO.cust.slice().forEach(function(c){if(!due(c)||c.done)return;
  if(sl>0&&allTot()>=40){sl--;useUnits(40);tr+=finishCust(c,true)}else{ms++;CO.rep=Math.max(0,CO.rep-5);c.next=CO.day+1;rmSpots(c.id)}});
 var w=60*CO.staff,rn=rent(),pay=Math.min(CO.debt||0,60);CO.debt=(CO.debt||0)-pay;CO.money+=rn-w-pay;CO.day++;CO.t=480;CO.evt=Math.floor(Math.random()*EVT.length);
 CO.cust.forEach(function(c){c.done=false;c.wrong=0});genLeads();spawn();save();mode="menu";
 show(`<div class="box"><h2>Day ${CO.day-1} complete</h2><p>Tech revenue: $${tr}<br>Wages: −$${w}<br>Rent income: +$${rn}${pay?"<br>Loan payment: −$"+pay:""}${ms?"<br>Missed visits: "+ms+" (reputation dropped)":""}</p>
 <p><b>Day ${CO.day}: ${EVT[CO.evt].n}</b><br><span class="m">${EVT[CO.evt].t}</span></p><p>Wallet: <b>$${Math.round(CO.money)}</b></p><button class="b p w" onclick="resume()">Start day</button></div>`)}
function acc(i){var l=CO.leads.splice(i,1)[0];l.next=CO.day+1;CO.cust.push(l);spawn();save();menu("Office")}
function buyProd(k,ti){var f=CO.fleet[ti];if(CO.money<PRs[k].jug||tstock(ti)+100>tcap(ti))return;CO.money-=PRs[k].jug;f.stock[k]+=100;save();menu("Shop")}
function autoStock(ti){var f=CO.fleet[ti];if(!f||Math.hypot(f.x-SUPM[0],f.z-SUPM[1])>26)return;var ks=PK.filter(function(k){return CO.unl[k]}),again=true,guard=0;
 while(again&&guard++<80){again=false;ks.slice().sort(function(a,b){return f.stock[a]-f.stock[b]}).forEach(function(k){
  if(CO.money-PRs[k].jug>=150&&tstock(ti)+100<=tcap(ti)&&f.stock[k]<300){CO.money-=PRs[k].jug;f.stock[k]+=100;again=true}})}
 save();menu("Shop")}
function unlProd(k){if(CO.money<PRs[k].unl)return;CO.money-=PRs[k].unl;CO.unl[k]=1;rebar();save();menu("Shop")}
function hire(){if(CO.money<250||CO.staff>=6)return;logEv("hire tech");CO.money-=250;CO.staff++;save();menu("Office")}
function buyTruck(k){var t=TRUCKS[k];if(CO.money<t.price||CO.fleet.length>=8)return;logEv("buy truck "+k);CO.money-=t.price;var s=slot(CO.fleet.length);
 CO.fleet.push({t:k,paint:0,stock:zero(),x:s[0],z:s[1],h:0});mkFleet(CO.fleet.length-1);save();menu("Office")}
function paintTruck(i,p){if(CO.money<150)return;CO.money-=150;CO.fleet[i].paint=p;applyPaint(i);save();menu("Fleet")}
function equip(k){var c=k==="pow"?350:250;if(CO.money<c||(k==="pow"&&CO.eq.pow>=1)||(k==="tank"&&CO.eq.tank>=2))return;CO.money-=c;CO.eq[k]++;save();menu("Shop")}
function buyLot(i){var L=LOTS[i],p=lotBuy(L);if(CO.money<p||CO.owned[i])return;logEv("buy property "+lotTitle(L)+" "+lotDist(L));CO.money-=p;CO.owned[i]={c:null};
 CO.cust.filter(function(c){return c.lot===i}).forEach(function(c){rmSpots(c.id)});CO.cust=CO.cust.filter(function(c){return c.lot!==i});
 CO.leads=CO.leads.filter(function(c){return c.lot!==i});CO.rep=Math.min(100,CO.rep+2);spawn();save();menu("Office")}
function paintLot(i,ci){if(CO.money<100||!CO.owned[i])return;CO.money-=100;CO.owned[i].c=CLRS[ci];recolor(BL[LOTS[i].bi],CLRS[ci]);save();menu("Co.")}
function loan(){if((CO.debt||0)>0||CO.money>=300)return;CO.money+=500;CO.debt=550;save();menu("Office")}
function gps(id){CO.wp=id;resume();toast("GPS set. Follow the yellow beacon")}
