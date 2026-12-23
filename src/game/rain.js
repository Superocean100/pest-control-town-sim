/* Rain: some days have showers (more in spring and fall, most in a "Rainy week"). You see streaks,
   the sky goes grey, you hear soft rain, and wet roads are slippery for a while after. */
function rainRoll(){CO.rainW=null;if(season()===3)return;var ev=EVT[CO.evt]&&EVT[CO.evt].n==="Rainy week",ch=ev?.85:[.35,.2,.3][season()]||.25;
 if(Math.random()<ch){var a=OPEN+rint(-30,420),len=rint(60,ev?420:240);CO.rainW=[a,Math.min(WORKEND+60,a+len),ev?1:.5+Math.random()*.5]}}
function raining(){var w=CO&&CO.rainW;return !!(w&&CO.t>=w[0]&&CO.t<w[1])}
function rainAmt(){if(!raining())return 0;var w=CO.rainW,e=Math.min(1,(CO.t-w[0])/20,(w[1]-CO.t)/20);return w[2]*e}
function wetness(){var w=CO&&CO.rainW;if(!w||CO.t<w[0])return 0;if(CO.t<w[1])return Math.min(1,(CO.t-w[0])/15);return Math.max(0,1-(CO.t-w[1])/90)}
/* how well tyres grip right now: 1 dry, wet roads, packed snow, ice */
function gripNow(){var g=1;if(typeof season==="function"&&season()===3){if(CO.ice)g=.3;else if((CO.snowIn||0)>0)g=.45;else g=.7}var w=wetness();if(w>0)g=Math.min(g,1-.4*w);return g}
var RAINP=null,RAINS=0;
function rainFx(dt){if(CO&&CO.rainW===undefined&&mode!=="title")rainRoll();var a=CO&&mode!=="title"?rainAmt():0;
 if(a>0&&!RAINP&&OPT.fx!==0){var n=900,g=new T.BufferGeometry(),p=new Float32Array(n*6);for(var i=0;i<n;i++){var x=(Math.random()-.5)*50,y=Math.random()*22,z=(Math.random()-.5)*50;p.set([x,y,z,x+.05,y-.7,z],i*6)}
  g.setAttribute("position",new T.BufferAttribute(p,3));RAINP=new T.LineSegments(g,new T.LineBasicMaterial({color:0xaec6d8,transparent:true,opacity:.55,depthWrite:false}));sc.add(RAINP)}
 if(RAINP){RAINP.visible=a>0;if(a>0){var me=npcMe();RAINP.position.set(me.x,0,me.z);var q=RAINP.geometry.attributes.position.array,sp=22*dt;for(var i=0;i<q.length;i+=6){q[i+1]-=sp;q[i+4]-=sp;if(q[i+4]<0){var y=20+Math.random()*2;q[i+1]=y;q[i+4]=y-.7}}RAINP.geometry.attributes.position.needsUpdate=true;RAINP.material.opacity=.25+.4*a}}
 if(a>0){var gr=new T.Color(0x7d8790);sc.background.lerp(gr,.65*a);sc.fog.color.lerp(gr,.65*a);sc.fog.far=Math.max(80,sc.fog.far*(1-.35*a));hemi.intensity*=1-.3*a;dl.intensity*=1-.5*a}
 if(Math.abs(a-RAINS)>.01||a===0&&RAINS){RAINS=a;SFX.rain&&SFX.rain(a)}}
function rainText(){if(!CO||season()===3)return "";if(raining())return "🌧️ Raining";var w=CO.rainW;if(w&&CO.t<w[0])return "🌦️ Rain at "+fmt(w[0]);if(wetness()>0)return "💧 Wet roads";return ""}
(function(){var st=skyTick;skyTick=function(t){st(t);if(RAINF==null||!raining())RAINF=sc.fog.far;else sc.fog.far=RAINF;try{rainFx(1/60)}catch(e){}};
 var ed=endDay;endDay=function(){var r=ed.apply(this,arguments);try{rainRoll()}catch(e){}return r}})();
var RAINF;
