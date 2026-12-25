/* Winter jobs (split from snow.js, loads after it) */
/* ---------- the winter job: plow, de-ice, walks, steps ---------- */
function snowJob(c,L,add){
 if(L.pave&&CO.snowIn>=1){var big=L.pave.w>6;add("plow",[L.pave.x,L.pave.z],big?"Plow the lot":"Plow the driveway",{hp:CO.snowIn>=8?1.4:1})}
 if(L.pave)add("deice",[L.pave.x+.6,L.pave.z+.6],big?"De-ice the lot":"De-ice the driveway");
 if(CO.snowIn>=1)for(var i=0,n=L.pave&&L.pave.w>6?2:1;i<n;i++)add("walk",walkPt(L));
 add("steps",stepsPt(L))}

/* ---------- extra job pieces for the other seasons ---------- */
function extraJob(c,L,sv,add,s,day){
 if(sv==="rodent"){if(!(c.rst>=day))add("rodstn",zonePos(L,"rodstn"));
  if(Math.random()<.35)add("ratburrow",yardPt(L));
  if(L.lawn&&Math.random()<.5){var p=R(["mole","mole","vole","gopher"]);add(p,rectPt(L.lawn,.7),null,{lawn:1})}}
 if(sv==="lawn"&&L.lawn&&(s===0||s===2)&&!(c.aer>=day-20)&&Math.random()<.35&&pestOpen("aerate")){add("aerate",[L.lawn.x-.4,L.lawn.z-.4],null,{lawn:1});add("overseed",[L.lawn.x+.4,L.lawn.z+.4],null,{lawn:1});c.job0x=(c.job0x||0)+Math.round(L.lawn.w*L.lawn.d*.35/5)*5+40}
 if(sv==="veg"){var pre=c.preV>=day,n=rint(3,6);if(pre)n=Math.max(0,Math.round(n*.25+Math.random()*.6));
  if(!pre)add("bareground",zonePos(L,"bareground"));
  for(var i=0;i<n;i++){var r=Math.random();if(r<.4)add("fenceweed",edgePt(L));else if(r<.75||!L.pave)add("gravelweed",edgePt(L));else add("crackweed",rectPt(L.pave,.9))}}}
/* which of a lot's beds are mulch (fixed by position, so everyone sees the same) */
function bedMulch(r){var h=Math.floor(Math.abs(r.x*7.31+r.z*3.17))%10;return h<4}

