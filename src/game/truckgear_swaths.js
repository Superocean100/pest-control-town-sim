/* Lawn passes (split from truckgear.js, loads after it) */
/* ---------- lawn swaths ---------- */
/* a lawn-wide job (pre-emergent, fertilizer) is done when you've covered most of the lawn in passes */
var SWATH={};var SWC=.5,SWNEED=.85;
function lawnRect(s){var c=custById(s.c),L=c&&LOTS[c.lot];if(L&&PE[s.p].pave)return L.pave||null;return L&&L.lawn?L.lawn:null}
function isSwath(s){return !!(s&&s.zone&&(PE[s.p].svc==="lawn"||PE[s.p].swath)&&lawnRect(s))}
function swathOf(s){var key=s.c+"/"+s.p;if(SWATH[key]&&SWATH[key].s===s)return SWATH[key];if(SWATH[key])sc.remove(SWATH[key].m);var R0=lawnRect(s),nx=Math.max(2,Math.round(R0.w/SWC)),nz=Math.max(2,Math.round(R0.d/SWC)),
  cv=document.createElement("canvas");cv.width=nx;cv.height=nz;var cx=cv.getContext("2d"),grid=new Uint8Array(nx*nz),tot=0;
 /* cells under buildings don't count */
 for(var zi=0;zi<nz;zi++)for(var xi=0;xi<nx;xi++){var x=R0.x-R0.w/2+(xi+.5)*SWC,z=R0.z-R0.d/2+(zi+.5)*SWC;if(CL.some(function(q){return Math.abs(x-q[0])<q[2]&&Math.abs(z-q[1])<q[3]}))grid[zi*nx+xi]=2;else tot++}
 var tx=new T.CanvasTexture(cv);tx.magFilter=T.NearestFilter;tx.minFilter=T.LinearFilter;
 var m=new T.Mesh(new T.PlaneGeometry(R0.w,R0.d),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(R0.x,.15,R0.z);sc.add(m);
 if(PE[s.p].snow==="cover"){cx.fillStyle="#f4f7fa";cx.fillRect(0,0,nx,nz);tx.needsUpdate=true}
 var o={s:s,R:R0,nx:nx,nz:nz,grid:grid,tot:Math.max(1,tot),done:0,cx:cx,tx:tx,m:m,dirty:0};SWATH[key]=o;return o}
function swathWidth(k){if(TOOLS[k])return TOOLS[k].deck||2.4;if(HOSE)return 1.83*nozW();var f=PRs[k].form;return f==="gran"?2.44:f==="fog"?1.5:f==="liquid"?1.22*Math.max(.5,nozW()):1.22}
var SWADD=0;function swathPaint(s,k,dt){var o=swathOf(s),w=swathWidth(k),ry=pl.rotation.y,fx=Math.sin(ry),fz=Math.cos(ry),px=pl.position.x,pz=pl.position.z,gr=!!(PRs[k]&&PRs[k].form==="gran"),added=0,mw=TOOLS[k]&&TOOLS[k].w==="mow";
 var col=PE[s.p].snow?"rgba(70,110,170,.35)":mw?(Math.abs(fz)>=Math.abs(fx)?(fz>0?"rgba(170,230,140,.55)":"rgba(40,110,40,.5)"):(fx>0?"rgba(170,230,140,.55)":"rgba(40,110,40,.5)")):TOOLS[k]?"rgba(120,170,80,.45)":gr?"rgba(235,235,215,.55)":"rgba(20,80,30,.42)";o.cx.fillStyle=col;
 for(var a=.3;a<=1.5;a+=.3)for(var b=-w/2;b<=w/2+1e-6;b+=SWC*.8){var x=px+fx*a+fz*b,z=pz+fz*a-fx*b,xi=Math.floor((x-(o.R.x-o.R.w/2))/SWC),zi=Math.floor((z-(o.R.z-o.R.d/2))/SWC);
  if(xi<0||zi<0||xi>=o.nx||zi>=o.nz)continue;var id=zi*o.nx+xi;if(o.grid[id])continue;o.grid[id]=1;o.done++;added++;SWADD++;if(PE[s.p].snow==="cover")o.cx.clearRect(xi,zi,1,1);else o.cx.fillRect(xi,zi,1,1)}
 if(added){o.tx.needsUpdate=true}return o.done/o.tot}
function swathClear(s){var key=s.c+"/"+s.p,o=SWATH[key];if(!o)return;delete SWATH[key];var m=o.m;setTimeout(function(){sc.remove(m)},60000)}
function swathReset(){for(var k in SWATH){sc.remove(SWATH[k].m)}SWATH={}}

/* the hose chip above the hotbar: which tank, what's in it, how much is left */
var HHT=0;function hoseHud(dt){var el=document.getElementById("hoseb");if(!HOSE||mode!=="play"){if(el)el.style.display="none";return}
 if(!el){el=document.createElement("div");el.id="hoseb";document.getElementById("game").appendChild(el)}HHT-=dt;if(HHT>0&&el.style.display==="flex")return;HHT=.25;
 var f=CO.fleet[HOSE.ti],t=f.tanks[HOSE.j],cap=tankCaps(f)[HOSE.j],a=hoseReelPt(),d=a?Math.hypot(pl.position.x-a.x,pl.position.z-a.z):0;
 el.style.display="flex";var hs=el.querySelector("span");if(!hs){el.innerHTML=`<span></span><button onclick="reelIn()">Reel in</button>`;hs=el.querySelector("span")}var ht=`🚿 <b>Tank ${HOSE.j+1}</b> · ${t.k&&t.g>0?PRs[t.k].n:"empty"} · ${Math.round(t.g)}/${cap} gal · 🧵 ${Math.round(d)}/${TRUCKS[f.t].hose} m`;if(hs._t!==ht){hs._t=ht;hs.innerHTML=ht}}
