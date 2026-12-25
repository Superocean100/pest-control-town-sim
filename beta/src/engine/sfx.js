/* Sound effects (synthesised with Web Audio, no files to download) and vibration.
   OPT holds player settings and survives starting a new company. */
var OPT={snd:1,vib:1,hints:1,
 /* sound levels 0-100 */vM:80,vS:100,vSp:100,vE:100,vU:100,
 /* camera + controls */sens:100,inv:0,camD:100,fixStk:0,thrLever:1,lefty:0,hudA:100,uiS:100,lay:{},
 /* display */gq:"auto",draw:100,fps:0,calm:0,save30:0,clock24:0,mmFollow:1,mmSpan:160,
 /* driving feel */drive:"real",fp:0,fcap:0,lean:1,sway:1,hills:1,slosh:1,assist:"auto",engS:"gears",shake:1,parkSolid:1,
 /* accessibility */txtS:100,cb:0,rm:0,lang:"en",cfm:5000,
 /* controller + keyboard */ctl:"auto",padDz:18,whS:200,padMap:null,padMapG:null,padMapW:null,setup:"",setups:null,keyMap:null,keyMap2:null,rotDir:0,inCam:1,trf:2,autoGear:1};
try{var _o=JSON.parse(localStorage.getItem("pcs-opt"));if(_o)for(var _k in _o)OPT[_k]=_o[_k]}catch(e){}
function saveOpt(){try{localStorage.setItem("pcs-opt",JSON.stringify(OPT))}catch(e){}}

var SFX=(function(){
 var AC=null,mg,spG,spF,engO,engG,ok=false;
 function unlock(){
  if(ok){resume();return}
  try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();
   mg=AC.createGain();mg.gain.value=.7*OPT.vM/100;mg.connect(AC.destination);
   var buf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),d=buf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   var noise=AC.createBufferSource();noise.buffer=buf;noise.loop=true;
   spF=AC.createBiquadFilter();spF.type="bandpass";spF.frequency.value=3200;spF.Q.value=.7;
   spG=AC.createGain();spG.gain.value=0;noise.connect(spF);spF.connect(spG);spG.connect(mg);noise.start();
   engO=AC.createOscillator();engO.type="sawtooth";engO.frequency.value=45;
   var lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=380;
   engG=AC.createGain();engG.gain.value=0;engO.connect(lp);lp.connect(engG);engG.connect(mg);engO.start();
   ok=true;resume()}catch(e){logEv("audio fail "+e.message)}}
 function resume(){try{if(AC&&AC.state!=="running")AC.resume()}catch(e){}}
 var TV=1;
 function tone(f,dur,type,vol,when,slide){
  if(!ok||!OPT.snd||TV<=0)return;vol=(vol||.2)*TV;var t=AC.currentTime+(when||0),o=AC.createOscillator(),g=AC.createGain();
  o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.2,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g);g.connect(mg);o.start(t);o.stop(t+dur+.05)}
 var S={
  click:function(){tone(900,.05,"square",.04)},
  pour:function(){tone(240,.14,"triangle",.1);tone(190,.18,"triangle",.1,.1);tone(160,.24,"triangle",.08,.22)},
  latch:function(){tone(950,.03,"square",.07);tone(520,.06,"square",.05,.035)},
  thunk:function(){tone(140,.1,"square",.09);tone(90,.12,"sine",.1,.04)},
  inspect:function(){tone(600,.08,"sine",.12);tone(820,.12,"sine",.12,.08)},
  chime:function(){tone(880,.15,"sine",.2);tone(1320,.28,"sine",.16,.08)},
  cash:function(){[523,659,784,1047].forEach(function(f,i){tone(f,.2,"triangle",.17,i*.07)})},
  buzz:function(){tone(140,.25,"square",.1)},
  bump:function(){tone(150,.12,"triangle",.16,0,70);tone(90,.16,"sine",.14,.02,45)},
  thud:function(){tone(110,.14,"sine",.2,0,48);tone(70,.1,"square",.04)},
  whoosh:function(){tone(260,.2,"sine",.06,0,900);tone(180,.24,"triangle",.04,.02,600)},
  step:function(){tone(120,.05,"triangle",.06,0,80)},
  drop:function(){tone(300,.07,"triangle",.1,0,140);tone(120,.08,"sine",.1,.05,70)},
  level:function(){[392,523,659,784,1047].forEach(function(f,i){tone(f,.24,"triangle",.18,i*.09)})},
  siren:function(){for(var i=0;i<3;i++){tone(700,.3,"sawtooth",.07,i*.6,1100);tone(1100,.3,"sawtooth",.07,i*.6+.3,700)}},
  pop:function(){tone(320,.14,"sine",.15,0,110)},
  door:function(){tone(220,.08,"triangle",.08);tone(180,.1,"triangle",.08,.06)}};
 return{
  unlock:unlock,resume:resume,
  play:function(n){if(typeof MP!=="undefined"&&MP.exec){if(n!=="click")MP.sfx=n;return}if(S[n]){TV=(n==="click"?OPT.vU:OPT.vS)/100;S[n]();TV=1}},
  /* for sounds made from recorded clips (carsound.js) */
  ctx:function(){return ok&&AC?{ac:AC,out:mg}:null},
  vol:function(){if(ok)mg.gain.setTargetAtTime(.7*OPT.vM/100,AC.currentTime,.03)},
  test:function(n){var o=OPT.snd;OPT.snd=1;this.play(n);OPT.snd=o},
  rain:function(v){if(!ok)return;try{if(!this._rg){var n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
    var s=AC.createBufferSource();s.buffer=b;s.loop=true;var lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=900;var g=AC.createGain();g.gain.value=0;s.connect(lp);lp.connect(g);g.connect(mg);s.start();
    var s2=AC.createBufferSource(),b2=AC.createBuffer(1,n,AC.sampleRate),d2=b2.getChannelData(0);for(var j=0;j<n;j++)d2[j]=(Math.random()*2-1)*(Math.random()<.004?1:.08);s2.buffer=b2;s2.loop=true;var hp=AC.createBiquadFilter();hp.type="bandpass";hp.frequency.value=2600;hp.Q.value=.5;var g2=AC.createGain();g2.gain.value=0;s2.connect(hp);hp.connect(g2);g2.connect(mg);s2.start();this._rg=[g,g2]}
    var tv=OPT.snd?v*OPT.vE/100:0,t=AC.currentTime;this._rg[0].gain.setTargetAtTime(tv*.22,t,.8);this._rg[1].gain.setTargetAtTime(tv*.12,t,.8)}catch(e){}},
  spray:function(on,fx){if(!ok)return;var v=on&&OPT.snd?(fx==="gran"||fx==="bait"||fx==="trap"?.035:fx==="fog"?.16:.11)*OPT.vSp/100:0;
   spF.frequency.setTargetAtTime(fx==="fog"||fx==="steam"?1400:3200,AC.currentTime,.05);spG.gain.setTargetAtTime(v,AC.currentTime,.05)},
  /* small engines: a buzzy motor at f Hz (0 = off), v = how hard it's working */
  tool:function(f,v){if(!ok||!f&&!this._tg)return;try{if(!this._tg){var o=AC.createOscillator(),o2=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain();o.type="sawtooth";o2.type="square";lp.type="lowpass";lp.frequency.value=620;g.gain.value=0;o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(mg);o.start();o2.start();this._tg=[g,o,o2,AC]}
    if(this._tg[3]!==AC){this._tg=null;return}var t=AC.currentTime;this._tg[0].gain.setTargetAtTime(f&&OPT.snd?.055*v*OPT.vE/100:0,t,.08);if(f){this._tg[1].frequency.setTargetAtTime(f*(.8+.2*v),t,.1);this._tg[2].frequency.setTargetAtTime(f*.503*(.8+.2*v),t,.1)}}catch(e){}},
  engine:function(sp,on){if(!ok)return;var v=on&&OPT.snd?(.05+Math.min(.06,Math.abs(sp)*.004))*OPT.vE/100:0;
   var e=typeof engRpm==="function"?engRpm(sp):{f:38+Math.abs(sp)*4.5,sh:0};if(e.sh&&on){engG.gain.setTargetAtTime(v*.35,AC.currentTime,.02);engG.gain.setTargetAtTime(v,AC.currentTime+.12,.08)}else engG.gain.setTargetAtTime(v,AC.currentTime,.12);engO.frequency.setTargetAtTime(e.f,AC.currentTime,e.sh?.03:.12)},
  /* turbo: a rush of air when you lift off, and a quiet whistle while it's making boost */
  blow:function(v){if(!ok||!OPT.snd)return;try{var t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();if(!this._bb||this._ba!==AC){var n=AC.sampleRate*.6|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;this._bb=b;this._ba=AC}
    s.buffer=this._bb;f.type="bandpass";f.Q.value=1.1;f.frequency.setValueAtTime(5200,t);f.frequency.exponentialRampToValueAtTime(1300,t+.42);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.26*Math.min(1,v||1)*OPT.vE/100,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.5);s.connect(f);f.connect(g);g.connect(mg);s.start(t);s.stop(t+.55)}catch(e){}},
  whine:function(v){if(!ok||!v&&!this._wg)return;try{if(!this._wg||this._wg[2]!==AC){if(!v)return;var o=AC.createOscillator(),g=AC.createGain();o.type="sine";g.gain.value=0;o.connect(g);g.connect(mg);o.start();this._wg=[g,o,AC]}var t=AC.currentTime;this._wg[0].gain.setTargetAtTime(OPT.snd?.016*v*OPT.vE/100:0,t,.1);this._wg[1].frequency.setTargetAtTime(2400+4200*v,t,.12)}catch(e){}},
  suspend:function(){SFX._hid=Date.now();try{if(AC)AC.suspend()}catch(e){}},
  wake:function(){var away=SFX._hid?Date.now()-SFX._hid:0;SFX._hid=0;resume();setTimeout(function(){if(ok&&AC&&(AC.state!=="running"||away>20000)){try{AC.close()}catch(e){}AC=null;ok=false;logEv("audio rebuilt after "+Math.round(away/1000)+"s away")}},700)}}})();

/* Vibration: Android supports navigator.vibrate. iPhone Safari doesn't, but iOS 18+ gives a light
   haptic tick when a switch control is toggled, so we toggle a hidden one. Best effort. */
var haptic=(function(){var lb=null;
 function mk(){if(lb)return;var l=document.createElement("label"),i=document.createElement("input");i.type="checkbox";i.setAttribute("switch","");
  l.appendChild(i);l.style.cssText="position:fixed;left:-200px;top:0;opacity:0;pointer-events:none";document.body.appendChild(l);lb=l}
 return function(kind){if(!OPT.vib||typeof MP!=="undefined"&&MP.exec)return;var pat={light:12,success:[20,50,30],warn:[70],heavy:45}[kind]||12;
  if(typeof padRumble==="function")padRumble(kind==="heavy"||kind==="warn"?220:90,kind==="light"?.25:.6);
  try{if(navigator.vibrate&&navigator.vibrate(pat))return}catch(e){}
  try{mk();lb.click();if(kind==="success"||kind==="warn")setTimeout(function(){lb.click()},110)}catch(e){}}})();
