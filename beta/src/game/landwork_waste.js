/* Yard-waste piles (split from landwork.js, loads after it) */
/* ---------- yard-waste piles ---------- */
var PILEM={};
function pileMesh(cu){var g=PILEM[cu.id];if(!cu.pile||cu.pile<1){if(g){sc.remove(g);delete PILEM[cu.id]}cu.pile=0;return}
 if(!g){g=new T.Group();PILEM[cu.id]=g;sc.add(g)}while(g.children.length)g.remove(g.children[0]);var n=Math.min(6,1+Math.floor(cu.pile/60));
 for(var i=0;i<n;i++)box(.9+Math.random()*.4,.35+Math.random()*.25,.8,i%2?0x6a8a3a:0x7a6a3a,(Math.random()-.5)*1.4,.2+i*.05,(Math.random()-.5)*1.1,g);
 g.position.set(cu.ppx,0,cu.ppz)}
function buildPiles(){for(var k in PILEM)sc.remove(PILEM[k]);PILEM={};CO.cust.forEach(function(c){if(c.pile>0&&c.ppx!=null)pileMesh(c)})}
function pileNear(){var best=null,bd=3.2;CO.cust.forEach(function(c){if(!(c.pile>0)||c.ppx==null)return;var d=Math.hypot(pl.position.x-c.ppx,pl.position.z-c.ppz);if(d<bd){bd=d;best=c}});return best}

