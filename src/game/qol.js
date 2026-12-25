/* Quality of life:
   1. Undo for 10 seconds after firing a tech or selling a spray skid.
   2. 🧭 Plan route: orders today's stops into the shortest drive and moves the GPS along it.
   3. Morning stock check: warns when a client due today has a pest you have no product for.
   4. Compass on the minimap and the name of the street you're on.
   5. 💾 flash when the game saves.
   6. 📸 Photo mode: hide the HUD and save a picture. */

/* ---------- 1. undo ---------- */
var UNDO=null;
function undoOffer(txt,fn){UNDO={fn:fn,until:Date.now()+10000};var u=document.getElementById("undo");u.innerHTML=txt+' <button onclick="undoDo()">↩️ Undo</button>';u.style.display="block";clearTimeout(undoOffer.t);undoOffer.t=setTimeout(function(){UNDO=null;u.style.display="none"},10000)}
function undoDo(){var u=document.getElementById("undo");u.style.display="none";if(!UNDO||Date.now()>UNDO.until)return;var f=UNDO.fn;UNDO=null;f();SFX.play("pop");save();if(mode==="menu")menu(tab)}
var FIRE0=fire;fire=function(id){var i=CO.staff.findIndex(function(s){return s.id===id}),s=CO.staff[i];if(!s)return FIRE0(id);var copy=JSON.parse(JSON.stringify(s));FIRE0(id);
 undoOffer("👋 "+copy.name+" was let go.",function(){if(CO.staff.some(function(x){return x.id===copy.id}))return;CO.staff.splice(Math.min(i,CO.staff.length),0,copy);toast("↩️ "+copy.name+" is back on the crew")})};
var SSK0=sellSkid;sellSkid=function(si){var o=CO.skids[si];if(!o)return SSK0(si);var copy=JSON.parse(JSON.stringify(o)),m0=CO.money,n0=CO.skids.length;SSK0(si);if(CO.skids.length===n0)return;var got=CO.money-m0,nm=SKIDS[copy.k]?SKIDS[copy.k].n:"skid";
 undoOffer("💰 Sold the "+nm+" for "+money(got)+".",function(){if(CO.money<got){toast("Not enough money to buy it back");return}CO.money-=got;ledBack("Skid sales",got);CO.skids.splice(Math.min(si,CO.skids.length),0,copy);toast("↩️ The "+nm+" is back")})};

/* ---------- 2. route ---------- */
function stopXZ(c){var L=LOTS[c.lot];return L?[L.x,L.z]:null}
function planRoute(){var me=drv>=0&&FL[drv]?FL[drv].position:pl.position,x=me.x,z=me.z,left=CO.cust.filter(function(c){return due(c)&&!c.done&&stopXZ(c)}),R=[],km=0;
 if(!left.length){toast("Nothing due today to route");return}
 var em=left.filter(function(c){return c.emg});if(em.length){R.push(em[0]);left=left.filter(function(c){return c!==em[0]});var p=stopXZ(em[0]);km+=Math.hypot(p[0]-x,p[1]-z);x=p[0];z=p[1]}
 while(left.length){var bi=0,bd=1e18;left.forEach(function(c,i){var p=stopXZ(c),d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;bi=i}});var c=left.splice(bi,1)[0],p=stopXZ(c);km+=Math.sqrt(bd);x=p[0];z=p[1];R.push(c)}
 /* tidy the order: swap pairs of legs while it makes the drive shorter (2-opt, a few passes) */
 var P=R.map(stopXZ),s0=[me.x,me.z],fixed=em.length?1:0,D=function(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])};
 for(var pass=0;pass<4;pass++){var better=false;for(var i=fixed;i<P.length-1;i++)for(var j=i+1;j<P.length;j++){var a=i===0?s0:P[i-1],b=P[i],c2=P[j],d=j+1<P.length?P[j+1]:null;
   var old=D(a,b)+(d?D(c2,d):0),nw=D(a,c2)+(d?D(b,d):0);if(nw<old-1){P=P.slice(0,i).concat(P.slice(i,j+1).reverse(),P.slice(j+1));R=R.slice(0,i).concat(R.slice(i,j+1).reverse(),R.slice(j+1));better=true}}if(!better)break}
 km=0;var q=s0;P.forEach(function(p){km+=D(q,p);q=p});
 CO.route=R.map(function(c){return c.id});CO.routeDay=CO.day;CO.wp=CO.route[0];save();resume();
 toast("🧭 Route planned: "+R.length+" stop"+(R.length>1?"s":"")+", about "+(km/1000).toFixed(1)+" km.<br>GPS set to "+R[0].name+".");SFX.play("chime")}
function routeNext(){if(!CO.route||CO.routeDay!==CO.day)return;if(CO.wp&&custById(CO.wp)&&!custById(CO.wp).done)return;
 for(var i=0;i<CO.route.length;i++){var c=custById(CO.route[i]);if(c&&due(c)&&!c.done){CO.wp=c.id;toast("🧭 Next stop: "+c.name+" ("+(i+1)+" of "+CO.route.length+")");return}}
 CO.route=null;toast("🧭 Route done: every stop is finished")}
var FC0=finishCust;finishCust=function(c,tech){var r=FC0.apply(this,arguments);try{if(!tech||CO.wp===null)routeNext()}catch(e){}return r};
var TJ0=TABS.Jobs;TABS.Jobs=function(){var h=TJ0.apply(this,arguments),n=CO.cust.filter(function(c){return due(c)&&!c.done}).length;
 if(n>1){var pos=CO.route&&CO.routeDay===CO.day?CO.route:null;h=h.replace(/(<h3>Due today \(\d+\)<\/h3>)/,'$1<div class="btnrow">'+btn("🧭 Plan route ("+n+" stops)",1,"planRoute()",1)+'</div>'+(pos?'<div class="m">Route order: '+pos.map(function(id,i){var c=custById(id);return c?(i+1)+". "+(c.done?"<s>"+c.name+"</s>":c.name):""}).filter(Boolean).join(" · ")+'</div>':''))}
 return h};

/* ---------- 3. morning stock check ---------- */
function ownedProds(){var s={};function add(a){(a||[]).forEach(function(x){if(x&&!x.t&&x.u>0)s[x.k]=1})}add(CO.store);add(CO.inv&&CO.inv.hot);add(CO.inv&&CO.inv.pk);(CO.fleet||[]).forEach(function(t){add(t.inv);(t.tanks||[]).forEach(function(q){if(q&&q.k&&q.g>0)s[q.k]=1})});return s}
function stockCheck(){if(!CO||!CO.cust)return;var own=ownedProds(),miss={};
 CO.cust.forEach(function(c){if(!due(c)||c.done)return;var ps=(c.job&&c.job.list?c.job.list.map(function(e){return e.p}):[]).concat(c.pests||[]);
  ps.forEach(function(p){var P=PE[p];if(!P||!P.ok||P.task)return;/* tool jobs need gear, not product */var ok=Object.keys(P.ok).some(function(k){return own[k]});if(!ok){miss[P.n]=miss[P.n]||[];if(miss[P.n].length<2)miss[P.n].push(c.name)}})});
 var k=Object.keys(miss);if(!k.length)return;CO.stockWarn=k.slice(0,6).map(function(n){return n+" ("+miss[n].join(", ")+")"});
 toast("⚠️ Low stock: no product on hand for "+k.slice(0,3).join(", ")+(k.length>3?" and "+(k.length-3)+" more":"")+".<br>Check the Jobs tab, then visit the supply store.");if(typeof haptic==="function")haptic("warn")}
var ML0=morningLoad;morningLoad=function(){var r=ML0.apply(this,arguments);setTimeout(stockCheck,2500);return r};
var TJ1=TABS.Jobs;TABS.Jobs=function(){var h=TJ1.apply(this,arguments);if(CO.stockWarn&&CO.stockWarn.length){var own=ownedProds();
  h=h.replace('<div class="box"><h3>Due today','<div class="box warn"><h3>⚠️ Missing products</h3><div class="m">No product on hand for: '+CO.stockWarn.join(" · ")+'. The Labels tab shows what treats each pest.</div></div><div class="box"><h3>Due today')}return h};

/* ---------- 4. compass and street names ---------- */
var STN=["Oak","Maple","Pine","Cedar","Elm","Main","Church","Mill","Park","Lake","Hill","River","Spring","Walnut","Cherry","Willow","Ash","Birch","Chestnut","Sycamore","Hickory","Magnolia","Poplar","Laurel","Dogwood","Juniper","Aspen","Holly","Sunset","Ridge","Valley","Meadow","Forest","Prairie","Orchard","Garden","Market","Union","Liberty","Franklin","Lincoln","Washington","Jefferson","Madison","Jackson","Adams","Grant","Bridge","Depot","School","Center","Highland","Brook","Fox","Quail","Cardinal","Bluebird","Railroad","Commerce","College"];
function stName(k,ns,town){var i=Math.abs(Math.floor(h2(Math.round(k*2)+(ns?0:977),town?town.gx*13+town.gz:0,wsd()+7001)*STN.length));return STN[i%STN.length]+" "+(ns?(Math.round(k*2)%2?"Ave":"St"):(Math.round(k*2)%2?"Dr":"Rd"))}
function whereAmI(){var me=drv>=0&&FL[drv]?FL[drv].position:pl.position,x=me.x,z=me.z,best=null,bd=9;
 if(typeof hwDist==="function"&&typeof G11ON!=="undefined"&&G11ON&&hwDist(x,z)<9)return "🛣️ Highway";
 if(Math.abs(x)<TH&&Math.abs(z)<TH&&ROADX.length){ROADX.forEach(function(r,i){var d=Math.abs(x-r);if(d<bd){bd=d;best=stName(i+.01,true,null)}});ROADZ.forEach(function(r,i){var d=Math.abs(z-r);if(d<bd){bd=d;best=stName(i+.01,false,null)}});return best?best+" · "+TOWN_NAME:TOWN_NAME}
 if(typeof countryOn!=="function"||!countryOn())return "";var tw=typeof townAt==="function"?townAt(x,z):null,inT=tw&&typeof TWd!=="undefined"&&TWd<=1.05,nm=tw?tw.name:"";
 kNear(x).forEach(function(k){if(!xLineOn(k,z))return;var d=Math.abs(x-roadXk(k,z));if(d<bd){bd=d;best=inT?stName(k,true,tw):"County Rd "+(Math.abs(Math.round(k*2))*2+1)}});
 kNear(z).forEach(function(k){if(!zLineOn(k,x))return;var d=Math.abs(z-roadZk(k,x));if(d<bd){bd=d;best=inT?stName(k,false,tw):"County Rd "+(Math.abs(Math.round(k*2))*2+2)}});
 if(!nm&&typeof nearTown==="function"){var n=nearTown(x,z);if(n&&n.d<n.t.R+900)nm="near "+n.t.name}
 return best?best+(nm?" · "+nm:""):nm}
var DM0=drawMini;drawMini=function(){DM0.apply(this,arguments);var c=document.getElementById("mm");if(c){var g=c.getContext("2d"),W=c.width;g.save();g.fillStyle="rgba(0,0,0,.55)";g.beginPath();g.arc(W/2,15,12,0,7);g.fill();g.fillStyle="#ff5a4a";g.beginPath();g.moveTo(W/2,2);g.lineTo(W/2-5,10);g.lineTo(W/2+5,10);g.fill();g.fillStyle="#fff";g.font="900 13px system-ui";g.textAlign="center";g.textBaseline="middle";g.fillText("N",W/2,17);g.restore()}
 if(frame%15===0){var s=document.getElementById("stn"),t=OPT.streets===false?"":whereAmI();if(s){s.textContent=t;s.style.display=t&&mode==="play"?"block":"none";if(t&&c){var r=LR(c);s.style.top=(r.top+r.height+4)+"px";s.style.right=Math.max(4,VW()-r.left-r.width)+"px";s.style.left="auto";if(r.left<VW()/2){s.style.left=r.left+"px";s.style.right="auto";s.style.textAlign="left"}
  /* small phones: no room under the map, so it goes beside it (and stays there until the map or screen changes) */
  var k=VW()+"x"+VH()+":"+Math.round(r.left)+","+Math.round(r.top);if(stnBy!==k&&stnHit(s))stnBy=k;if(stnBy===k){s.style.top=r.top+"px";if(r.left<VW()/2)s.style.left=(r.left+r.width+4)+"px";else s.style.right=(VW()-r.left+4)+"px"}}}}};
var stnBy="";
function stnHit(s){var a=LR(s);return["act","jmp","spr","pump","noz","tr"].some(function(i){var e=document.getElementById(i);if(!e||!e.offsetWidth)return false;var b=LR(e);return a.left<b.left+b.width-1&&a.left+a.width>b.left+1&&a.top<b.top+b.height-1&&a.top+a.height>b.top+1})}

/* ---------- 5. save flash ---------- */
var SV0=save,SVT=0;save=function(){var r=SV0.apply(this,arguments);if(CO&&mode!=="title"&&Date.now()-SVT>8000){SVT=Date.now();var f=document.getElementById("svf");if(f){f.classList.remove("on");void f.offsetWidth;f.classList.add("on")}}return r};

/* ---------- 6. photo mode ---------- */
function photoMode(){resume();document.body.classList.add("photo");var p=document.getElementById("pho");p.style.display="flex";toast("📸 Photo mode: drag to look around, then tap 📸 to save a picture")}
function photoOff(){document.body.classList.remove("photo");document.getElementById("pho").style.display="none"}
function photoSnap(){ren.render(sc,cam);var u=ren.domElement.toDataURL("image/png"),a=document.createElement("a");a.href=u;a.download="pest-control-"+Date.now()+".png";
 /* iPhone web apps can't download files: show the picture so it can be long-pressed and saved to Photos */
 if(/iPhone|iPad/.test(navigator.userAgent)){var o=document.getElementById("phv");o.innerHTML='<img src="'+u+'"><div>Press and hold the picture, then tap <b>Save to Photos</b>.</div><button onclick="this.parentNode.style.display=\'none\'">Done</button>';o.style.display="flex"}else{document.body.appendChild(a);a.click();a.remove();toast("📸 Picture saved")}SFX.play("click")}
var QTS0=TABS.Settings;TABS.Settings=function(){var h=QTS0.apply(this,arguments);return '<div class="box"><div class="btnrow">'+btn("📸 Photo mode",1,"photoMode()",1)+btn(OPT.streets===false?"🏷️ Street names: off":"🏷️ Street names: on",1,"OPT.streets=OPT.streets===false;saveOpt();menu('Settings')")+'</div></div>'+h};
addEventListener("keydown",function(e){var tg=e.target&&e.target.tagName;if(tg==="INPUT"||tg==="TEXTAREA"||mode!=="play"||GOLFG)return;var k=e.key.toLowerCase();if(k==="p"&&e.shiftKey){document.body.classList.contains("photo")?photoOff():photoMode()}});

(function(){var d=document.createElement("div");d.innerHTML='<div id="undo"></div><div id="stn"></div><div id="svf">💾</div><div id="pho"><button onclick="photoSnap()">📸</button><button onclick="photoOff()">✖</button></div><div id="phv"></div>';while(d.firstChild)(document.getElementById("root")||document.body).appendChild(d.firstChild)})();
