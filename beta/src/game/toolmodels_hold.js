/* Tools in your hands (split from toolmodels.js, loads after it) */
var TMGL={};
var TMCOL={trim1:0xc0392b,trim2:0xe07b1a,edge1:0xe07b1a,blow1:0xc0392b,blow2:0xe07b1a,hedge0:0x2f9a4a,hedge1:0xe0a020,hedge2:0xe0a020,prun3:0xe07b1a,prun4:0xe07b1a,sb1:0xc0392b,sb2:0xc0392b,sb3:0xc0392b,sb4:0x2f6ac0,sb5:0xe07b1a,sb6:0xf2b705,sb7:0x2f7d32,aer1:0x2f7d32,aer2:0xc0392b,aer3:0xe07b1a,aer4:0x2f7d32,seed1:0x2f7d32,seed2:0xc0392b,seed3:0xe07b1a};
function toolBase(k){var t=TOOLS[k]||{};return t.base||(TMK[k]||/^(mow|trim|edge)\d+$/.test(k)?k:k.split("_")[0])}
/* build a tool: hand tools go into hand, machines and backpacks into root */
function toolBuild(k,hand,root){var t=TOOLS[k],q=TMK[toolBase(k)];if(!t||!q)return false;var g=new T.Group();q[1](TMK._mk(g),t.c||TMCOL[toolBase(k)]||0xc0392b,t);if(q[0]==="r"){g.name="mowerM";root.add(g)}else hand.add(g);return true}
var TMtm=toolMesh;toolMesh=function(s,hand,root){if(s&&s.t&&TMK[toolBase(s.k)]){TRMH=TRML=null;return toolBuild(s.k,hand,root)}return TMtm.apply(this,arguments)};
/* the tool in your other hand is the real thing too (small tools only: machines and backpacks stay put) */
var HMtm=heldMesh;heldMesh=function(){var o0=_offK,r=HMtm.apply(this,arguments);if(_offK!==o0&&_offK){var q=TMK[toolBase(_offK)];if(q&&q[0]==="h"){while(PM.off.children.length)PM.off.remove(PM.off.children[0]);toolBuild(_offK,PM.off,PM.off)}}return r};

