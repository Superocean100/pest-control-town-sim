/* b-1.0: company profile and a pixel-art logo editor.
   The logo is a 32×32 picture saved in the save file (one character per pixel), shown on the Company page
   and on the doors of every truck you own. */
var LOGOW=32,LOGOP=["#000000","#ffffff","#7a7a7a","#c8c8c8","#d62828","#f77f00","#fcbf49","#ffe66d","#2a9d8f","#3fa34d","#90d26d","#1d3557","#457b9d","#7ec8e3","#6a4c93","#c77dff",
 "#ff70a6","#8b5a2b","#d4a373","#3a2a1a","#264d26","#b5179e","#00b4d8","#e9c46a"],LOGOED=false,LOGOBUF=null,LOGOUNDO=[],LOGOC=1,LOGOTOOL="pen",LOGOMIR=false,LOGOTEX=null,LOGOURL="";
var SEANM=["🌷 Spring","☀️ Summer","🍂 Fall","❄️ Winter"];
function coName(){return CO&&CO.cname?CO.cname:(CO?CO.town:"")+" Pest Co."}
function gameDate(d){var y=Math.floor((d-1)/100)+1,o=(d-1)%100,s=o<30?0:o<60?1:o<90?2:3,sd=o-[0,30,60,90][s]+1;return SEANM[s]+" "+sd+", Year "+y}
function logoArr(s){var a=[];for(var i=0;i<LOGOW*LOGOW;i++)a.push(s?parseInt(s[i]||"0",36)||0:0);return a}
function logoStr(a){return a.map(function(v){return v.toString(36)}).join("")}
/* draw the logo into a canvas of any size; empty logo = a default bug badge */
function logoCanvas(sz,arr){var c=document.createElement("canvas");c.width=c.height=sz;var x=c.getContext("2d"),a=arr||(CO&&CO.logo?logoArr(CO.logo):null),k=sz/LOGOW;
 if(!a){x.fillStyle="#2f6a3a";x.beginPath();x.arc(sz/2,sz/2,sz*.46,0,6.283);x.fill();x.font="bold "+Math.round(sz*.5)+"px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("🐜",sz/2,sz*.54);return c}
 a.forEach(function(v,i){if(!v)return;x.fillStyle=LOGOP[v-1];x.fillRect((i%LOGOW)*k,Math.floor(i/LOGOW)*k,Math.ceil(k),Math.ceil(k))});return c}
function logoURL(){if(!LOGOURL)LOGOURL=logoCanvas(96).toDataURL();return LOGOURL}

/* ---------- the Company page ---------- */
var TABCO8=TABS.Company;
TABS.Company=function(){if(LOGOED)return logoEditorHtml();var st=CO.stats||{},yrs=Math.floor((CO.day-1)/100),dys=(CO.day-1)%100,own=Object.keys(CO.owned||{}).length,
  skids=(CO.skids||[]).length+CO.fleet.filter(function(f){return f.skid}).length,ach=CO.ach?Object.keys(CO.ach).length:0,cl=CO.cust.filter(function(c){return c.plan}).length;
 var h=`<div class="box coprof"><div class="coHead"><img class="coLogo" src="${logoURL()}" alt="logo"><div><h3 style="margin:0">${esc(coName())}</h3><div class="m">🏠 Home town: <b>${esc(CO.town)}</b><br>📅 Est. ${gameDate(CO.founded||1)}</div></div></div>
  <div class="row2">${btn("🎨 "+(CO.logo?"Edit logo":"Draw a logo"),true,"logoOpen()",1)}${btn("✏️ Rename",true,"coRename()",1)}</div>`
  +row("In business",(yrs?yrs+" year"+(yrs>1?"s":"")+", ":"")+dys+" day"+(dys===1?"":"s"))+row("Today",gameDate(CO.day))
  +row("Money in the bank",money(CO.money))+row("Total money made",money(st.earned||0))+row("Best day",money(Math.max(st.best||0,st.earnDay||0)))
  +row("Clients on contract",cl)+row("Jobs done",(st.jobs||0)+" ("+(st.perfect||0)+" perfect)")+row("Technicians",CO.staff.length)+row("Trucks",CO.fleet.length)+row("Spray skids & rigs",skids)
  +row("Properties owned",own)+row("Reputation","⭐ "+CO.rep)+row("Level",CO.lvl)+(typeof ACH!=="undefined"?row("Achievements",ach+" / "+ACH.length):"")
  +row("World","🌱 seed "+esc(String(CO.seedName||CO.seed))+" · "+(CO.ms||1)+"× towns")+`</div>`;
 return h+TABCO8()};
function coRename(){var n=prompt("Company name",coName());if(n==null)return;n=n.replace(/\s+/g," ").trim().slice(0,32);if(!n)return;CO.cname=n;save();toast("🏢 Now trading as "+n);menu("Company")}

/* ---------- the logo editor ---------- */
function logoOpen(){LOGOED=true;LOGOBUF=logoArr(CO.logo);LOGOUNDO=[];menu("Company")}
function logoClose(keep){if(keep){CO.logo=LOGOBUF.some(function(v){return v})?logoStr(LOGOBUF):null;LOGOURL="";LOGOTEX=null;save();logoTrucks();toast("🎨 Logo saved. It's on your truck doors too.")}LOGOED=false;menu("Company")}
function logoEditorHtml(){var pal=LOGOP.map(function(c,i){return `<button class="lgsw${LOGOC===i+1&&LOGOTOOL!=="erase"?" on":""}" style="background:${c}" onclick="LOGOC=${i+1};if(LOGOTOOL==='erase')LOGOTOOL='pen';menu('Company')"></button>`}).join("");
 var tl=[["pen","✏️ Pen"],["fill","🪣 Fill"],["erase","🧽 Eraser"]].map(function(t){return `<button class="b${LOGOTOOL===t[0]?"":" g"}" onclick="LOGOTOOL='${t[0]}';menu('Company')">${t[1]}</button>`}).join("");
 setTimeout(logoBind,0);
 return `<div class="box"><h3>🎨 Logo editor</h3><div class="m">Tap or drag on the grid to draw. Your logo goes on the Company page and on your truck doors.</div>
  <div class="lgwrap"><canvas id="lgc" width="320" height="320"></canvas><div class="lgside"><img src="${logoCanvas(64,LOGOBUF).toDataURL()}" class="lgprev" id="lgprev"><div class="m">Preview</div></div></div>
  <div class="lgpal">${pal}</div><div class="row2">${tl}<button class="b${LOGOMIR?"":" g"}" onclick="LOGOMIR=!LOGOMIR;menu('Company')">🪞 Mirror ${LOGOMIR?"on":"off"}</button></div>
  <div class="row2"><button class="b g" onclick="logoUndo()">↩️ Undo</button><button class="b g" onclick="logoPush();LOGOBUF=logoArr(null);menu('Company')">🗑️ Clear</button><button class="b g" onclick="logoInitials()">🔤 Start from initials</button></div>
  <div class="row2"><button class="b" onclick="logoClose(true)">💾 Save logo</button><button class="b g" onclick="logoClose(false)">✖ Cancel</button></div></div>`}
function logoPush(){LOGOUNDO.push(LOGOBUF.slice());if(LOGOUNDO.length>40)LOGOUNDO.shift()}
function logoUndo(){if(LOGOUNDO.length)LOGOBUF=LOGOUNDO.pop();menu("Company")}
function logoDraw(){var c=document.getElementById("lgc");if(!c)return;var x=c.getContext("2d"),k=c.width/LOGOW;x.clearRect(0,0,c.width,c.height);
 for(var i=0;i<LOGOW;i++)for(var j=0;j<LOGOW;j++){x.fillStyle=(i+j)%2?"#e8e8e8":"#f6f6f6";x.fillRect(i*k,j*k,k,k)}
 LOGOBUF.forEach(function(v,i){if(!v)return;x.fillStyle=LOGOP[v-1];x.fillRect((i%LOGOW)*k,Math.floor(i/LOGOW)*k,k,k)});
 if(LOGOMIR){x.strokeStyle="rgba(255,0,0,.35)";x.beginPath();x.moveTo(c.width/2,0);x.lineTo(c.width/2,c.height);x.stroke()}
 var pv=document.getElementById("lgprev");if(pv)pv.src=logoCanvas(64,LOGOBUF).toDataURL()}
function logoSet(px,py,v){if(px<0||py<0||px>=LOGOW||py>=LOGOW)return;LOGOBUF[py*LOGOW+px]=v;if(LOGOMIR)LOGOBUF[py*LOGOW+(LOGOW-1-px)]=v}
function logoFill(px,py,v){var t=LOGOBUF[py*LOGOW+px];if(t===v)return;var st=[[px,py]];while(st.length){var p=st.pop(),i=p[1]*LOGOW+p[0];if(p[0]<0||p[1]<0||p[0]>=LOGOW||p[1]>=LOGOW||LOGOBUF[i]!==t)continue;LOGOBUF[i]=v;st.push([p[0]+1,p[1]],[p[0]-1,p[1]],[p[0],p[1]+1],[p[0],p[1]-1])}}
function logoBind(){var c=document.getElementById("lgc");if(!c||c._b)return;c._b=1;logoDraw();var down=false;
 function at(e){var r=c.getBoundingClientRect();return [Math.floor((e.clientX-r.left)/r.width*LOGOW),Math.floor((e.clientY-r.top)/r.height*LOGOW)]}
 function paint(e){var p=at(e),v=LOGOTOOL==="erase"?0:LOGOC;if(LOGOTOOL==="fill"){logoFill(p[0],p[1],v);if(LOGOMIR)logoFill(LOGOW-1-p[0],p[1],v)}else logoSet(p[0],p[1],v);logoDraw()}
 c.addEventListener("pointerdown",function(e){e.preventDefault();down=true;logoPush();c.setPointerCapture&&c.setPointerCapture(e.pointerId);paint(e)});
 c.addEventListener("pointermove",function(e){if(down&&LOGOTOOL!=="fill"){e.preventDefault();paint(e)}});
 ["pointerup","pointercancel","pointerleave"].forEach(function(n){c.addEventListener(n,function(){down=false})})}
/* quick start: the company's initials in the chosen colour on a round badge */
function logoInitials(){logoPush();var w=coName().split(/\s+/).filter(function(s){return /[A-Za-z0-9]/.test(s)}).slice(0,2).map(function(s){return s[0].toUpperCase()}).join("")||"PC";
 var c=document.createElement("canvas");c.width=c.height=LOGOW;var x=c.getContext("2d");x.fillStyle="#000";x.beginPath();x.arc(16,16,15,0,6.283);x.fill();x.globalCompositeOperation="destination-out";
 x.font="bold "+(w.length>1?15:20)+"px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(w,16,17);var d=x.getImageData(0,0,LOGOW,LOGOW).data,bg=LOGOC,fg=LOGOC===2?1:2;
 for(var i=0;i<LOGOW*LOGOW;i++){var a=d[i*4+3];LOGOBUF[i]=a>110?bg:(Math.hypot(i%LOGOW-15.5,Math.floor(i/LOGOW)-15.5)<15?fg:0)}menu("Company")}

/* ---------- the logo on your truck doors ---------- */
function logoTexture(){if(!CO||!CO.logo)return null;if(!LOGOTEX){LOGOTEX=new T.CanvasTexture(logoCanvas(64));LOGOTEX.magFilter=T.NearestFilter}return LOGOTEX}
function logoDecal(g,k){var tx=logoTexture();if(!tx||!g||!TRUCKS[k])return;var M=TRUCKS[k].m,W=M.W,L=M.L,r=M.dual?.46:.42,y,z;
 if(M.b==="cabover"){y=r+.9;z=L/2-.85}else{y=r+.68;z=L/2-M.hood-M.cab/2+(M.crew?M.cab*.24:0)}
 var mt=new T.MeshLambertMaterial({map:tx,transparent:true,alphaTest:.3});[-1,1].forEach(function(s){var m=new T.Mesh(new T.PlaneGeometry(.56,.56),mt);m.position.set(s*(W/2+.03),y,z);m.rotation.y=s*Math.PI/2;m.name="logo";g.add(m)})}
var MKF8=mkFleet;mkFleet=function(i){MKF8(i);if(typeof FL!=="undefined"&&FL[i]&&CO&&CO.fleet[i])logoDecal(FL[i],CO.fleet[i].t)};
function logoTrucks(){if(typeof FL==="undefined")return;CO.fleet.forEach(function(f,i){var g=FL[i];if(!g)return;g.children.filter(function(m){return m.name==="logo"}).forEach(function(m){g.remove(m)});logoDecal(g,f.t)})}
/* the best day so far, kept at the end of each day */
var ENDD8=endDay;endDay=function(){if(CO&&CO.stats)CO.stats.best=Math.max(CO.stats.best||0,CO.stats.earnDay||0);return ENDD8.apply(this,arguments)};
