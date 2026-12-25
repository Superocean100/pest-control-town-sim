/* Landscaping work (1.0): mowing, trimming, edging, blowing, hedges and tree pruning, yard-waste piles,
   trailers, the four dumps at the edge of town, fuel and blades. */

/* ---------- job generation ---------- */
function lawnEdgePt(L,side){var r=L.lawn;if(!r)return yardPt(L);var t=Math.random()-.5;
 /* side: "front" = the edge nearest the street, else a random side or back edge */
 var fz=L.f>0?1:-1;if(side==="front")return[r.x+t*r.w*.8,r.z+fz*(r.d/2-.3)];
 var e=Math.floor(Math.random()*3);if(e===0)return[r.x-r.w/2+.3,r.z+t*r.d*.8];if(e===1)return[r.x+r.w/2-.3,r.z+t*r.d*.8];return[r.x+t*r.w*.8,r.z-fz*(r.d/2-.3)]}
function landJob(c,L,sv,add,s){
 if(sv==="mow"){if(!L.lawn)return;/* a mowing visit always has mowing to do; somebody calling once has usually let it go */c.gh=Math.max(3.2,c.gh||(c.plan?3.6:3.6+Math.random()*3));
  {var tall=c.gh>5;add("mow",[L.lawn.x,L.lawn.z],tall?"Mow the lawn (tall grass)":null,{lawn:1,hp:tall?1.5:1});
   add("trim",lawnEdgePt(L,"front"),null,{bd:1});add("blow",lawnEdgePt(L,"front"))}
  if(s===2&&Math.random()<.75)add("leaves",[L.lawn.x+.5,L.lawn.z+.5],null,{lawn:1})}
 if(sv==="tree"){var hasBed=L.rocks&&L.rocks.length;
  if(hasBed||Math.random()<.6)shrubPts(L,rint(1,3)).forEach(function(t){add("hedge",[t.x,t.z],"Shape the "+spName(t.k).toLowerCase(),{sp:t.k})});
  var w={cclean:3,craise:2.5,cthin:2,creduce:1},tot=0,k;for(k in w)tot+=w[k];
  for(var j=0,m=rint(1,2);j<m;j++){var r=Math.random()*tot,p="cclean";for(k in w){r-=w[k];if(r<=0){p=k;break}}var tt=lotTrees(L).filter(function(t){return !spShrub(t.k)&&t.k!=="palm"&&t.k!=="cypress"}),tq=tt.length?tt[(j+Math.floor(Math.random()*tt.length))%tt.length]:null;if(tq)add(p,[tq.x,tq.z],null,{sp:tq.k});else add(p,yardPt(L))}}}
function grassGrow(c){if(c.pile>0){c.sat=Math.max(0,c.sat-8);var fee=Math.round(c.pile/100*DUMPFEE*2*100)/100;CO.money-=fee;ledAdd("Dump fees & mulch",-fee);CO.pileMsg=(CO.pileMsg||0)+1;c.pile=0;pileMesh(c)}
 if(c.svc.indexOf("mow")<0)return;c.gh=Math.min(8,(c.gh||3)+(SEAS[season()].grow||.4)*(.8+Math.random()*.6)*7/Math.max(3,c.plan||7))}

