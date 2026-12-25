/* Fuel, blades and owning tools (split from landwork.js, loads after it) */
/* ---------- fuel and blades ---------- */
var FUELT=0;
function landTick(dt){FUELT-=dt;if(FUELT>0||!CO)return;FUELT=1;
 if(drv<0&&truckFor(7)>=0){var cost=0;["hot","pk"].forEach(function(a){invArr(a).forEach(function(s){var t=toolOf(s);if(t&&t.gas&&s.f!=null&&s.f<99){cost+=(100-s.f)*.04;s.f=100}})});
  if(cost>.5){cost=Math.round(cost*100)/100;CO.money-=cost;ledAdd("Fuel & blades",-cost);toast("⛽ Refueled your equipment: −"+money(cost))}}
 if(atStorage()){var n=0;["hot","pk","st"].forEach(function(a){invArr(a).forEach(function(s){var t=toolOf(s);if(t&&s.b!=null&&s.b<60){s.b=100;n++}})});if(n){CO.money-=10*n;ledAdd("Fuel & blades",-10*n);toast("🔪 Sharpened "+n+" blade"+(n>1?"s":"")+": −"+money(10*n))}}}

/* ---------- mower you're holding: speed and look ---------- */
function toolSpeed(){var t=toolOf(held());return t&&t.spd?t.spd:1}
function toolMesh(s,hand,root){var t=toolOf(s);if(!t||!t.w)return false;
 if(t.w==="mow"){var g=new T.Group();g.name="mowerM";if(t.ride){box(1.3,.35,1.5,t.c||0xd84a2a,0,.45,.3,g);box(.6,.5,.6,0x222222,0,.75,-.1,g);box(1.5,.15,.9,0x333333,0,.25,1.1,g);
   [[-.6,-.4],[.6,-.4]].forEach(function(w){cyl(.3,.2,0x222222,w[0],.3,w[1],g,"x")})}else{box(.6,.3,.7,t.c||(t.k==="mow1"?0x4a7a3a:0xd84a2a),0,.25,1,g);box(.05,.8,.05,0x333333,-.25,.6,.5,g);box(.05,.8,.05,0x333333,.25,.6,.5,g);box(.6,.05,.05,0x333333,0,1,.35,g);if(t.bag)box(.5,.4,.4,0x2a4a2a,0,.4,.45,g)}
  root.add(g);return true}
 var c=t.c||(t.w==="blow"?0xd84a2a:t.w==="hedge"?0xe0a020:t.w==="prune"?0x8a6a3a:0xd84a2a);
 if(t.w==="bpk"){box(.45,.6,.3,c,0,.2,-.35,hand);box(.04,.04,.9,0x333333,0,-.1,.4,hand);return true}
 if(t.w==="trim"||t.w==="edge"||t.k==="prun3"){box(.06,.06,1.6,0x444444,0,-.2,.7,hand);box(.25,.2,.3,c,0,0,-.1,hand)}
 else if(t.w==="blow"){box(.3,.3,.4,c,0,0,0,hand);box(.12,.12,.9,0x333333,0,-.2,.5,hand)}
 else if(t.w==="hedge"){box(.2,.2,.4,c,0,0,0,hand);box(.08,.02,1,0xcccccc,0,0,.6,hand)}
 else box(.2,.15,.6,c,0,0,.25,hand);return true}

/* ---------- owning tools (for techs and the store) ---------- */
function allToolSpots(){var a=[];["hot","pk","st"].forEach(function(p){invArr(p).forEach(function(s){if(s&&s.t)a.push(s.k)})});
 CO.fleet.forEach(function(f){(f.inv||[]).forEach(function(s){if(s&&s.t)a.push(s.k)});if(f.trl)(f.trl.mow||[]).forEach(function(k){a.push(k)})});return a}
function ownTool(k){return allToolSpots().indexOf(k)>=0}
function ownKind(w,tier){var best=null;allToolSpots().forEach(function(k){var t=TOOLS[k];if(t&&t.w===w&&(t.tier||9)>=tier&&(!best||t.rate>TOOLS[best].rate))best=k});return best}
/* a tech does the yard work: grass is cut, the yard waste gets hauled (dump fee) */
function techLand(c,it,k){var P=PE[it.p],t=TOOLS[k];it.done=1;if(it.p==="mow"){c.gh=2.6;c.health=Math.min(100,c.health+2)}
 if(P.debris&&(it.p!=="mow"||t.bag)){var fee=Math.round(P.debris/100*DUMPFEE*100)/100;CO.money-=fee;ledAdd("Dump fees & mulch",-fee)}}
