/* Winter (1.0): snow days, plowing (truck plows, snow blowers, shovels), brine booms on tank trucks,
   ice melt, the snowy look, and the winter-only gear. Also the new job pieces for rodents, aeration,
   overseeding and bare ground / vegetation programs. Loaded after landwork.js. */

/* ---------- weather ---------- */
/* each winter day: inches of new snow, an ice morning, and the low temperature (°F) */
function winterWx(){if(season()!==3){CO.snowIn=0;CO.ice=0;CO.temp=null;return}
 /* the forecast from yesterday (tomorrow.js) */if(CO.tmr&&CO.tmr.d===CO.day&&CO.tmr.w){CO.snowIn=CO.tmr.w[0];CO.ice=CO.tmr.w[1];CO.temp=CO.tmr.w[2];return}
 var r=Math.random();CO.snowIn=r<.7?R([1,2,3,4,4,5,6,6,8,10,12,14]):0;CO.ice=CO.snowIn===0&&r<.9?1:0;CO.temp=Math.round(-8+Math.random()*38)}
function wxText(){if(season()!==3)return "";return (CO.snowIn?"🌨️ "+CO.snowIn+"\" snow":CO.ice?"🧊 Icy morning":"☁️ No new snow")+" · 🌡️ "+CO.temp+"°F"}
/* the customers who have a snow contract (most homes, nearly every business) */
function snowCust(c){if(c.emg)return false;var L=LOTS[c.lot];if(!L)return false;var h=0,s=String(c.id);for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return (h%100)<(L.pave&&L.pave.w>6?92:75)}
function snowDue(c){return (CO.snowIn>0||CO.ice>0)&&snowCust(c)}
function snowPrice(c){var L=LOTS[c.lot],a=L&&L.pave?L.pave.w*L.pave.d:0;return Math.round((30+a*1.1*(.8+Math.min(CO.snowIn||0,14)/10)+(CO.ice?15:0))/5)*5}
function jobBase(c){return season()===3&&!c.emg?snowPrice(c):c.price+(c.job&&c.job.extra||0)}

/* ---------- where things go on a lot ---------- */
function walkPt(L){var P=PROP[L.prop],hd=P.fl[1]/2,hw=P.fl[0]/2;if(L.lawn&&!(L.pave&&L.pave.w>6))return[L.x+(Math.random()-.5)*.6,L.lawn.z+(Math.random()-.5)*L.lawn.d*.6];var sd=Math.random()<.5?-1:1;return lw(L,sd*(1.8+Math.random()*Math.max(.5,hw*.6)),hd+1)}
function stepsPt(L){var P=PROP[L.prop];return lw(L,(Math.random()-.5)*1.2,P.fl[1]/2+.7)}
function edgePt(L){var P=PROP[L.prop],hw=P.fl[0]/2,hd=P.fl[1]/2,sd=Math.random()<.5?-1:1;return lw(L,sd*(hw+2.4),(Math.random()-.5)*P.fl[1]*.9-hd*.2)}

