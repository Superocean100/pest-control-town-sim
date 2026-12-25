/* Trees through the seasons (split from trees.js, loads after it) */
/* ---------- plants are kept as a list per area, in their own mesh, so they can change with the season where you stand ---------- */
var LST17=[],TW17=null,TWM17=[],SN17=-1,SQ17=[];
function grow17(o){if(!CHBLD&&TTREES)o.ti=o[0]==="t"?TTREES.length:-1;LST17.push(o)}
function plants17(L,parent){var B=new Batch(),sn=sn17(),M=[];L.forEach(function(o){if(o[0]==="t"){var r=rnd17(o[2],o[4]);r();r();r();drawTree(B,o[1],o[2],o[3],o[4],o[5],r,sn)}else if(o[0]==="b"){var q=rnd17(o[2],o[3]);q();q();drawBush(B,o[1],o[2],o[3],q,sn)}else floor17(o[1],o[2],B);
  if(B.p.length>5e5){M.push(B.mesh(parent));B=new Batch()}});if(B.p.length)M.push(B.mesh(parent));return M}
function wipe17(M){(M||[]).forEach(function(m){if(m.parent)m.parent.remove(m);m.geometry.dispose()})}
/* the starting town, once every building stands (L = the held-back trees from treefix.js) */
function town17(L){TW17=LST17.filter(function(o){return !(o.ti>=0&&L[o.ti]&&(L[o.ti][5].junk||inBuilding(o[2],o[4],treeRoom(o[2],o[4])*o[5])))});LST17=[];TWM17=plants17(TW17,ROOT);SN17=sn17()}
/* a new season: repaint the town and every loaded area, one at a time */
setInterval(function(){if(!CO||typeof ROOT==="undefined")return;var s=sn17();if(s!==SN17){SN17=s;SQ17=[];if(TW17)SQ17.push(null);for(var k in CHK)if(CHK[k].g&&CHK[k].t17)SQ17.push(CHK[k])}
 if(!SQ17.length)return;var C=SQ17.shift();if(!C){wipe17(TWM17);TWM17=plants17(TW17,ROOT)}else if(C.g&&C.t17){wipe17(C.tm);C.tm=plants17(C.t17,C.g)}},120);

