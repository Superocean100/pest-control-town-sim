/* Controllers, wheels and pedals (split from binds.js, loads after it) */
/* ---------- controllers, wheels and pedals ---------- */
/* a wheel that went through the guided setup (wheel.js) is read there; until then it is read here with sensible defaults */
/* PADST: what we know about each device. ok[i] = axis i has been near the middle, so it is a stick and not a pedal;
   off[i] = it stayed pinned, so never treat it as a stick; rest[i+sign] = the pedal has been seen let go; hat = the axis that is a D-pad */
var PADST={},PADI=null;
function padSt(p){var k=p.index+"|"+p.id;return PADST[k]||(PADST[k]={ok:[],off:[],pin:[],was:[],rest:{},on:{},hat:-1,ax0:p.axes[0]||0,wheel:isWheel(p),kind:isWheel(p)?"wheel":p.mapping==="standard"?"std":"gen"})}
function padNow(dt){var L=typeof padAllowed==="function"?padAllowed(pads()):pads();L.forEach(function(p){var S=padSt(p),used=false;
  p.buttons.forEach(function(b,i){var n=!!b&&(b.pressed||b.value>.5);if(n&&!S.was[i])used=true;S.was[i]=n});
  p.axes.forEach(function(v,i){if(Math.abs(v)<.5)S.ok[i]=true;if(v>.85&&v<=1.01)S.rest[i+"+"]=true;if(v<-.85)S.rest[i+"-"]=true;if(S.kind!=="std"&&Math.abs(v)>1.01){S.hat=i;S.off[i]=true}
   if(S.kind!=="std"&&i>1){S.pin[i]=Math.abs(v)>.9?(S.pin[i]||0)+(dt||0):0;if(S.pin[i]>3)S.off[i]=true}});
  if(S.wheel){if(Math.abs((p.axes[0]||0)-S.ax0)>.08){used=true;S.ax0=p.axes[0]||0}}
  else if([0,1,2].some(function(i){return S.ok[i]&&!S.off[i]&&Math.abs(p.axes[i]||0)>.5}))used=true;
  if(used&&PADI!==p.index){PADI=p.index;S.on={};PADP=p.buttons.map(function(){return false})}});
 var c=L.filter(function(p){return p.index===PADI})[0]||L.filter(function(p){return !padSt(p).wheel})[0]||L[0];if(c)PADKIND=padSt(c).kind;else if(whTakes())PADKIND="std";return c}
/* which way a one-axis D-pad points: 8 steps from -1 (up) round to 1, and more than 1 when let go */
function hatBtn(p,S,b){if(S.hat<0)return false;var v=p.axes[S.hat];if(!(v>=-1.01&&v<=1.01))return false;var d=Math.round((v+1)*3.5);return [d===7||d<=1,d>=3&&d<=5,d>=5&&d<=7,d>=1&&d<=3][b-112]}
/* how far a binding is pressed, 0 to 1 */
function padAmt(p,S,b){if(b===-1||b==null)return 0;
 if(typeof b==="number"){if(b>=112)return hatBtn(p,S,b)?1:0;var q=p.buttons[b];return q?Math.max(q.value||0,q.pressed?1:0):0}
 var i=+b.slice(1,-1),s=b.slice(-1)==="+"?1:-1,v=p.axes[i]||0;
 if(b[0]==="p"){if(!S.rest[b.slice(1)])return 0;v=(s-v)/(2*s);return v<.06?0:Math.min(1,(v-.06)/.88)}
 if(!S.ok[i]||S.off[i])return 0;v*=s;
 if(S.wheel&&i===0){v=(v-.01)*(OPT.whS||200)/100;return v<=0?0:Math.min(1,v)}
 var dz=OPT.padDz/100;return v<dz?0:Math.min(1,(v-dz)/(1-dz))}
/* waiting for a press: any button, D-pad direction, stick or pedal that moves from where it was */
function padCapture(p,S){var C=CAPT,woke=S.kind==="std"||p.axes.filter(function(v){return v!==0}).length>1;/* a wheel reports all zeros until it wakes up, then its pedals jump to where they rest */
 if(!C.base||C.pad!==p.index||woke&&!C.woke){C.base=p.axes.slice();C.b0=p.buttons.map(function(b){return b.pressed||b.value>.5});C.pad=p.index;C.woke=woke;return}
 for(var i=0;i<p.buttons.length;i++){var n=p.buttons[i].pressed||p.buttons[i].value>.5;if(n&&!C.b0[i]){bindPad(C.id,i);return}C.b0[i]=n}
 for(var h=112;h<116;h++)if(hatBtn(p,S,h)){if(C.hat){bindPad(C.id,h);return}}
 C.hat=S.hat>=0&&!(Math.abs(p.axes[S.hat])<=1.01)||C.hat;
 for(var a=0;a<p.axes.length;a++){if(a===S.hat)continue;var v=p.axes[a],o=C.base[a];
  if(Math.abs(o)>.8){if(Math.abs(v-o)>.7){S.rest[a+(o>0?"+":"-")]=true;bindPad(C.id,"p"+a+(o>0?"+":"-"));return}}
  else if(Math.abs(v-o)>(S.wheel&&a===0?.15:.6)){bindPad(C.id,"h"+a+(v>o?"+":"-"));return}}}
function padTick(dt){var p=padNow(dt),gas=KH.gas||0,brk=KH.brake||0,nos=KH.nos||0,mx=0,my=0;PADV=null;PADT=false;PADHV=0;
 if(typeof testOn==="function"&&testOn()){testTick(p,dt);return}
 if(p&&OPT.ctl!=="touch"){var S=padSt(p),amt=function(id){return padAmt(p,S,padOf(id))};
  if(CAPT&&CAPT.kind==="pad"){padSeen();padCapture(p,S);if(!CAPT){/* the button just picked is still down: it must be let go before it does anything */S.on={};ACTS.forEach(function(a){var b=padOf(a.id);if(b!==-1&&padAmt(p,S,b)>.5)S.on[b]=1});for(var q=0;q<116;q++)if(padAmt(p,S,q)>.5)S.on["f"+q]=1}return}
  var was=S.on,on=S.on={},hit=[];
  ACTS.forEach(function(a){var b=padOf(a.id);if(b!==-1&&padAmt(p,S,b)>.5){on[b]=1;if(!was[b])hit.push(a.id)}});
  var fix=function(i){var n=padAmt(p,S,i)>.5,k="f"+i;if(n)on[k]=1;return n&&!was[k]},free=function(i){return !ACTS.some(function(a){return padOf(a.id)===i})};
  var hat=S.kind==="std"?12:112,dU=fix(hat),dD=fix(hat+1),dL=fix(hat+2),dR=fix(hat+3),ok=fix(0);
  var F=drv<0,L=amt("left"),R=amt("right");if(S.wheel&&F){if(String(padOf("left")).slice(0,2)==="h0")L=0;if(String(padOf("right")).slice(0,2)==="h0")R=0}
  mx=R-L;my=amt("down")-amt("up");if(!F){gas=Math.max(gas,amt("gas"));brk=Math.max(brk,amt("brake"));nos=Math.max(nos,amt("nos"))}
  if(hit.length||ok||dU||dD||Math.abs(mx)>.4||Math.abs(my)>.4||gas>.4||brk>.4)padSeen();
  if(mode==="play"){var c=amt("camR")-amt("camL");if(c)camTurn(c*2.6*dt);PADT=F&&amt("treat")>.5;PADHV=amt("drift");
   if(dL&&free(hat+2))hit.push("prev");if(dR&&free(hat+3))hit.push("next")}
  else if(mode==="menu"){if(dU||dD)menuFocus(dD?1:-1);
   if(!S.wheel){var st=function(i){return padAmt(p,S,"h"+i+"+")-padAmt(p,S,"h"+i+"-")},y=st(1)+(S.kind==="std"?st(3):0);if(Math.abs(y)>.2)ui.scrollTop+=y*700*dt}
   if(ok&&document.activeElement&&ui.contains(document.activeElement)){document.activeElement.click();return}}
  hit.forEach(function(id){if(golfOn()&&mode==="play"){if(!HOLD[id]||id==="treat")bindDown(id);return}if(!HOLD[id]&&!BDRV[id]&&id!=="drift"&&!(BFOOT[id]&&!F))doAct(id)})}
 if(mode!=="play")return;if(drv>=0){my+=brk-gas;NOSP=nos>.5?1:0}
 if(golfOn()){var g=mx+(GKEY.l||GKEY.r?0:(keys.d?1:0)-(keys.a?1:0));if(g)golfAim(-g*1.4*dt);return}
 if(mx||my)PADV={x:Math.max(-1,Math.min(1,mx)),y:Math.max(-1,Math.min(1,my))}}
