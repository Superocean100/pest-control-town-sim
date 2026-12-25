/* Player model (dressed by your outfit, holding your main-hand item), fleet meshes, walking + driving */
var pl=new T.Group(),legL,legR;sc.add(pl);
var PM={};
PM.torso=box(.7,.9,.4,0x3b6ea5,0,1.2,0,pl);legL=box(.3,.8,.3,0x2a3a5a,-.2,.4,0,pl);legR=box(.3,.8,.3,0x2a3a5a,.2,.4,0,pl);
var hd=new T.Mesh(new T.IcosahedronGeometry(.28,0),mat(0xe0b090));hd.position.set(0,1.9,0);pl.add(hd);
PM.hat=box(.6,.18,.6,0xffffff,0,2.15,0,pl);PM.bill=box(.4,.06,.3,0xffffff,0,2.1,.35,pl);
PM.pack=box(.55,.7,.3,0x3a5a8a,0,1.25,-.35,pl);PM.belt=box(.74,.12,.44,0x7a5230,0,.82,0,pl);PM.vest=box(.74,.6,.44,0x8a6a3a,0,1.3,0,pl);
PM.boots=[box(.34,.3,.42,0x5a3a1a,-.2,.15,.04,pl),box(.34,.3,.42,0x5a3a1a,.2,.15,.04,pl)];
PM.hand=new T.Group();PM.hand.position.set(.45,1.05,.3);pl.add(PM.hand);PM.off=new T.Group();PM.off.position.set(-.45,1.05,.3);pl.add(PM.off);
function setM(m,c){m.material=mat(c)}
function dress(){var w=CO.wear,top=CLOTH[w.top],lg=CLOTH[w.legs];setM(PM.torso,lg.full?lg.c:top.c);setM(legL,lg.c);setM(legR,lg.c);
 PM.vest.visible=!lg.full&&(w.top==="vest"||w.top==="hivis");if(PM.vest.visible)setM(PM.vest,top.c);
 PM.pack.visible=w.back!=="noback";if(PM.pack.visible)setM(PM.pack,CLOTH[w.back].c);
 PM.belt.visible=w.belt!=="nobelt";if(PM.belt.visible)setM(PM.belt,CLOTH[w.belt].c);
 setM(PM.hat,CLOTH[w.head].c);PM.bill.visible=w.head==="cap";setM(PM.bill,CLOTH[w.head].c);
 PM.boots.forEach(function(b){b.visible=w.feet!=="sneak";setM(b,w.feet==="rubber"?0x2a5a2a:0x5a3a1a)})}
/* the thing in your hand changes shape with what it is */
var _heldK=null,_offK=null;
function heldMesh(){var s=held(),k=s?(s.t?"t"+s.k:s.k):null,ok=offTool();
 if(k!==_heldK){_heldK=k;while(PM.hand.children.length)PM.hand.remove(PM.hand.children[0]);dress();
  var om=pl.getObjectByName("mowerM");if(om)pl.remove(om);
  if(s&&s.t){if(!toolMesh(s,PM.hand,pl))box(.15,.15,.45,0x333333,0,0,.15,PM.hand)}
  else if(s){var p=PRs[s.k],c=p.c,f=p.form;
   if(f==="gran"){box(.7,.35,.5,c,-.45,-.55,.7,PM.hand);box(.08,.7,.08,0x333333,-.45,-.2,.4,PM.hand);box(.9,.06,.06,0x333333,-.45,.15,.35,PM.hand)}
   else if(f==="fog"||f==="steam"){box(.2,.2,.7,0x555555,-.45,0,.35,PM.hand);PM.pack.visible=true;setM(PM.pack,f==="steam"?0xdddddd:0x2f7d32)}
   else if(f==="liquid"){box(.08,.08,.8,0x333333,0,0,.4,PM.hand);box(.3,.45,.3,c,.05,-.35,-.05,PM.hand)}
   else if(f==="aero"||f==="foam"){box(.18,.4,.18,c,0,0,.1,PM.hand)}
   else if(f==="dust"){box(.25,.25,.25,c,0,0,.15,PM.hand);box(.06,.06,.4,0x333333,0,0,.45,PM.hand)}
   else box(.35,.25,.3,c,0,0,.15,PM.hand)}}
 if(ok!==_offK){_offK=ok;while(PM.off.children.length)PM.off.remove(PM.off.children[0]);if(ok)box(.12,.12,.4,ok==="uv"?0x7a3ac0:0x333333,0,0,.15,PM.off)}}
