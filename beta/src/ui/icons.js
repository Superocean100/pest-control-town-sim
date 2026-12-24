/* Product pictures: a small low-poly drawing of each product's container (jug, bag, aerosol can, gel syringe,
   bait station, trap...) in the product's own label colour. Drawn once on a canvas and kept. */
var PICS={};
function pcol(c,f){var r=c>>16&255,g=c>>8&255,b=c&255;if(f>=0){r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f}else{r*=1+f;g*=1+f;b*=1+f}return "rgb("+(r|0)+","+(g|0)+","+(b|0)+")"}
function picKind(P){var n=P.n,f=P.form;
 if(f==="liquid"){if(/WDG|DF\b|wettable|powder/i.test(n))return "tub";if(/brine|chloride 3|acetate|Calcium chloride 32|Magnesium chloride 30|Beet-juice/i.test(n))return "bigjug";if(/soap|Botanical|repellent|vinegar|Insecticidal|Pantry pest spray|Chigger/i.test(n))return "trigger";return "jug"}
 if(f==="gran")return /salt|ice melt|Rock|flakes|Calcium chloride pellets/i.test(n)?"saltbag":"bag";
 if(f==="bait"){if(/gel/i.test(n))return "syringe";if(/station|tube/i.test(n))return "station";if(/probe|worms/i.test(n))return "box";return "tub"}
 if(f==="dust")return /earth|Sulfur/i.test(n)?"bag":"duster";
 if(f==="aero")return /jet|foam/i.test(n)?"jetcan":"can";if(f==="foam")return "foamcan";
 if(f==="trap"){if(/snap|rat/i.test(n))return "snap";if(/glue|monitor|pantry/i.test(n))return "glue";if(/mole|harpoon|scissor|gopher/i.test(n))return "scissor";if(/cage|live/i.test(n))return "cage";return "mbox"}
 if(f==="device"){if(/spike/i.test(n))return /tree/i.test(n)?"stakes":"spikes";if(/net/i.test(n))return "roll";if(/cartridge|CO₂/i.test(n))return "canister";if(/cloth|exclusion|door/i.test(n))return "roll";if(/light/i.test(n))return "light";if(/encase/i.test(n))return "pack";if(/termite/i.test(n))return "tube";return "box"}
 if(f==="mulch")return "bag";if(f==="fog")return "backpack";if(f==="steam")return "steamer";return "box"}
function prodPic(k){if(PICS[k])return PICS[k];var P=PRs[k];if(!P)return "";var cv=document.createElement("canvas");cv.width=cv.height=96;var g=cv.getContext("2d");g.scale(1.5,1.5);
 var C=P.c||0x888888,L=pcol(C,.25),M=pcol(C,0),D=pcol(C,-.35),W="#f4f4f0",Wd="#c9c9c2",K="#2a2a2e";
 function poly(col,pts){g.fillStyle=col;g.beginPath();g.moveTo(pts[0],pts[1]);for(var i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fill()}
 function rect(col,x,y,w,h){g.fillStyle=col;g.fillRect(x,y,w,h)}
 /* a box seen from slightly to the right: front face, side face, top face */
 function box3(x,y,w,h,d,cf,cs,ct){poly(cf,[x,y,x+w,y,x+w,y+h,x,y+h]);poly(cs,[x+w,y,x+w+d,y-d*.6,x+w+d,y+h-d*.6,x+w,y+h]);poly(ct,[x,y,x+d,y-d*.6,x+w+d,y-d*.6,x+w,y])}
 function label(x,y,w,h){rect(W,x,y,w,h);rect(M,x+2,y+h*.35,w-4,h*.3)}
 switch(picKind(P)){
  case "jug":poly(Wd,[14,22,40,22,46,28,46,58,14,58]);poly(W,[14,22,34,22,34,58,14,58]);poly("#e8e8e2",[34,22,40,22,46,28,46,58,34,58]);
   poly(Wd,[30,14,44,14,46,28,40,28,38,20,32,20]);rect(M,17,14,9,8);rect(D,24,14,2,8);label(16,32,26,18);break;
  case "bigjug":box3(12,18,30,40,8,W,Wd,"#fff");rect(M,22,10,8,8);rect(D,28,10,2,8);label(14,30,26,18);poly(Wd,[30,18,40,13,44,15,34,20]);break;
  case "trigger":poly(W,[22,24,36,24,38,58,20,58]);poly(Wd,[32,24,36,24,38,58,32,58]);rect(M,24,14,10,10);poly(D,[34,14,46,16,46,20,34,20]);poly(M,[30,24,26,32,28,33,33,24]);label(21,34,16,16);break;
  case "tub":box3(12,26,32,30,8,M,D,L);rect(W,14,34,28,12);rect(D,18,38,20,4);poly(pcol(C,.5),[10,26,44,26,52,21,18,21]);break;
  case "bag":poly(M,[12,16,44,16,48,58,8,58]);poly(D,[36,16,44,16,48,58,38,58]);poly(L,[12,16,44,16,42,22,14,22]);rect(W,14,30,24,14);rect(D,17,35,18,4);for(var i=0;i<4;i++)rect(L,14+i*8,10,5,6);break;
  case "saltbag":poly("#e9eef4",[10,14,46,14,50,58,6,58]);poly("#c6d0dc",[38,14,46,14,50,58,40,58]);rect(M,12,28,28,14);g.fillStyle="#fff";g.font="900 12px system-ui";g.fillText("❄",20,40);break;
  case "syringe":poly(Wd,[8,46,40,14,46,20,14,52]);poly(W,[8,46,40,14,42,16,10,48]);poly(M,[14,40,34,20,40,26,20,46]);poly(K,[40,14,48,6,50,8,46,20]);poly(D,[4,50,10,44,14,52,8,56]);break;
  case "station":box3(8,30,36,20,10,M,D,L);rect(D,14,40,8,6);rect(D,30,40,8,6);rect(K,22,26,8,3);break;
  case "box":box3(10,24,32,28,10,M,D,L);rect(W,13,30,22,14);rect(D,16,35,16,4);break;
  case "duster":poly(D,[16,30,40,30,42,56,14,56]);poly(M,[16,30,32,30,32,56,14,56]);rect(W,18,38,14,10);poly(K,[24,30,32,30,30,14,26,14]);poly(K,[28,14,44,6,45,8,30,17]);break;
  case "can":rect(M,18,18,10,40);rect(D,28,18,10,40);rect(L,18,18,4,40);rect(W,18,30,20,14);rect(D,21,35,14,4);poly("#d0d0d0",[18,18,38,18,36,13,20,13]);rect(K,24,8,8,6);poly(P.n==="Rasp Freeze"?"#e83a2a":K,[32,9,42,8,42,11,32,12]);break;
  case "jetcan":rect(M,18,18,10,40);rect(D,28,18,10,40);rect(L,18,18,4,40);rect(W,18,30,20,14);rect(D,21,35,14,4);poly("#d0d0d0",[18,18,38,18,36,13,20,13]);rect(K,24,8,8,6);poly(K,[32,9,52,4,52,7,32,12]);break;
  case "foamcan":rect(M,18,18,10,40);rect(D,28,18,10,40);rect(W,18,30,20,14);poly("#d0d0d0",[18,18,38,18,36,13,20,13]);rect(K,24,8,8,6);poly("#fff",[30,10,52,6,52,8,30,12]);g.fillStyle="#fff";g.beginPath();g.arc(52,7,3,0,7);g.fill();break;
  case "snap":poly("#c79b5c",[4,40,48,40,56,32,12,32]);poly("#9a7440",[4,40,48,40,48,46,4,46]);poly("#7a5a30",[48,40,56,32,56,38,48,46]);poly("#b8b8b8",[14,34,42,34,40,37,16,37]);poly("#888",[20,26,24,26,26,36,22,36]);rect(M,34,34,6,3);break;
  case "glue":poly(M,[6,44,30,24,54,44,30,56]);poly(D,[30,24,54,44,30,56]);poly("#f3e7a0",[12,44,30,30,30,52]);break;
  case "scissor":poly("#7c7c80",[10,54,30,18,34,20,16,56]);poly("#5c5c60",[46,54,26,18,22,20,40,56]);rect(M,20,30,16,6);rect(K,26,10,4,10);break;
  case "cage":poly("#9aa0a8",[6,50,40,50,52,40,18,40]);for(var j=0;j<6;j++){rect("#8a9098",8+j*6,26,2,24);rect("#6a7078",20+j*6,18,2,22)}rect("#8a9098",6,26,36,2);poly("#6a7078",[6,26,18,18,54,18,42,26]);rect(M,42,28,8,10);break;
  case "mbox":box3(8,30,36,18,10,"#b8bcc2","#8a8e96","#d6dade");rect(K,14,38,6,6);rect(M,24,36,14,4);break;
  case "spikes":rect(D,6,44,44,6);for(var s=0;s<7;s++)poly("#c8ccd2",[8+s*6,44,11+s*6,22,14+s*6,44]);break;
  case "stakes":for(var s2=0;s2<3;s2++)poly(s2===1?M:D,[12+s2*13,16,22+s2*13,16,17+s2*13,56]);break;
  case "roll":rect(M,12,20,30,30);rect(D,34,20,8,30);g.fillStyle=D;g.beginPath();g.ellipse(12,35,6,15,0,0,7);g.fill();g.fillStyle=L;g.beginPath();g.ellipse(12,35,3,8,0,0,7);g.fill();g.strokeStyle="#0004";for(var q=0;q<5;q++){g.beginPath();g.moveTo(16+q*5,20);g.lineTo(16+q*5,50);g.stroke()}break;
  case "canister":rect(M,20,14,8,42);rect(D,28,14,8,42);rect(L,20,14,3,42);rect(W,20,28,16,12);rect(K,24,8,8,6);break;
  case "light":box3(8,22,36,22,8,"#3a3a40","#2a2a30","#4a4a52");rect("#9be8ff",12,28,28,4);rect("#d8f8ff",12,34,28,3);rect(M,10,46,32,6);break;
  case "pack":box3(8,28,36,24,6,W,Wd,"#fff");rect(M,12,32,28,8);rect(D,12,42,20,3);break;
  case "tube":rect(M,20,16,8,40);rect(D,28,16,8,40);poly(L,[20,16,36,16,34,11,22,11]);rect(K,18,26,20,3);rect(K,18,44,20,3);break;
  case "backpack":rect(D,14,14,30,40);rect(M,14,14,20,40);poly(L,[14,14,44,14,40,8,18,8]);rect(K,24,4,8,4);poly(K,[42,30,54,44,52,46,40,34]);rect(W,17,26,14,12);break;
  case "steamer":box3(8,26,34,26,8,"#e4e4e8","#b8b8c0","#fff");rect(M,12,32,26,8);g.strokeStyle=K;g.lineWidth=3;g.beginPath();g.moveTo(42,30);g.quadraticCurveTo(56,20,48,10);g.stroke();g.fillStyle="#fff8";g.beginPath();g.arc(46,8,4,0,7);g.arc(52,5,3,0,7);g.fill();break;
  default:box3(10,24,32,28,10,M,D,L)}
 return PICS[k]=cv.toDataURL()}
function picHtml(k,cls){var u=prodPic(k);return u?'<img class="'+(cls||"pic")+'" src="'+u+'" alt="">':""}
/* products show their picture; tools keep their emoji */
slotEmoji=function(s){return !s?"":s.t?TOOLS[s.k].e:picHtml(s.k)};
