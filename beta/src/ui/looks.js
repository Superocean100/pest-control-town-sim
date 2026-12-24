/* Dressing a character: yours, the preview in the store, and other players in multiplayer.
   Look slots (CO.van) win over work clothes (CO.wear); belts and backpacks always come from the work clothes. */
var VSLOTS=["head","top","legs","feet"];
var NETM=null,LGM=null,LGMs="";
function lookOf(o){var w=o.wear,v=o.van||{},r={belt:w.belt,back:w.back,tv:v.top?1:0};VSLOTS.forEach(function(s){r[s]=v[s]&&CLOTH[v[s]]?v[s]:w[s]});return r}
function lookLogo(){var s=CO&&CO.logo||"";if(!LGM||LGMs!==s){LGMs=s;LGM=new T.MeshBasicMaterial({map:new T.CanvasTexture(logoCanvas(96)),transparent:true})}return LGM}
function lookD(M){var P=M.deco,LL=M.legL,LR=M.legR;function leg(L,m,w,h,d,x,y,z){m.scale.set(w/.3,h/.8,d/.3);m.position.set(x/.3,(y-.4)/.8,z/.3);m.lk=1;L.add(m)}
 return {t:function(w,h,d,c,x,y,z){box(w,h,d,c,x,y,z,P)},
  l:function(w,h,d,c,x,y,z){leg(LL,new T.Mesh(BG,mat(c)),w,h,d,-x,y,z);leg(LR,new T.Mesh(BG,mat(c)),w,h,d,x,y,z)},
  logo:function(w,h,x,y,z,ry){if(typeof logoCanvas!=="function")return;var m=new T.Mesh(LOOKPG,lookLogo());m.scale.set(w,h,1);m.position.set(x,y,z);m.rotation.y=ry;P.add(m)},
  net:function(w,h,d,x,y,z){NETM=NETM||new T.MeshLambertMaterial({color:0x222222,transparent:true,opacity:.35,depthWrite:false});var m=new T.Mesh(BG,NETM);m.scale.set(w,h,d);m.position.set(x,y,z);P.add(m)}}}
var LOOKPG=new T.PlaneGeometry(1,1);
function lookClear(M){while(M.deco.children.length)M.deco.remove(M.deco.children[0]);[M.legL,M.legR].forEach(function(L){L.children.filter(function(c){return c.lk}).forEach(function(c){L.remove(c)})})}
function dressBody(M,L){lookClear(M);var top=CLOTH[L.top]||CLOTH.tee,lg=CLOTH[L.legs]||CLOTH.jeans,hd2=CLOTH[L.head]||CLOTH.cap,ft=CLOTH[L.feet]||CLOTH.sneak,full=lg.full&&!L.tv,D=lookD(M);
 setM(M.torso,full?lg.c:top.c);setM(M.legL,lg.c);setM(M.legR,lg.c);
 M.vest.visible=!full&&(L.top==="vest"||L.top==="hivis");if(M.vest.visible)setM(M.vest,top.c);
 M.pack.visible=!!L.back&&L.back!=="noback";if(M.pack.visible)setM(M.pack,CLOTH[L.back].c);
 M.belt.visible=!!L.belt&&L.belt!=="nobelt";if(M.belt.visible)setM(M.belt,CLOTH[L.belt].c);
 M.hat.visible=M.bill.visible=!hd2.k;setM(M.hat,hd2.c);setM(M.bill,hd2.c);M.boots.forEach(function(b){b.visible=false});
 if(!full&&top.k)top.k(D);if(lg.k){if(lg.full&&L.tv)D.t=function(){};lg.k(D);D=lookD(M)}/* a look shirt covers the top of a jumpsuit */if(hd2.k)hd2.k(D);if(ft.k)ft.k(D)}
PM.legL=legL;PM.legR=legR;PM.deco=new T.Group();pl.add(PM.deco);
dress=function(){if(CO&&CO.wear)dressBody(PM,lookOf(CO))};
/* another character with the same parts (other players) */
function makeBody(g){var M={};M.torso=box(.7,.9,.4,0x3b6ea5,0,1.2,0,g);M.legL=box(.3,.8,.3,0x2a3a5a,-.2,.4,0,g);M.legR=box(.3,.8,.3,0x2a3a5a,.2,.4,0,g);
 var h=new T.Mesh(hd.geometry,mat(0xe0b090));h.position.set(0,1.9,0);g.add(h);M.hat=box(.6,.18,.6,0xffffff,0,2.15,0,g);M.bill=box(.4,.06,.3,0xffffff,0,2.1,.35,g);
 M.pack=box(.55,.7,.3,0x3a5a8a,0,1.25,-.35,g);M.belt=box(.74,.12,.44,0x7a5230,0,.82,0,g);M.vest=box(.74,.6,.44,0x8a6a3a,0,1.3,0,g);M.boots=[];M.deco=new T.Group();g.add(M.deco);return M}

/* the look slots: put a look on, or take it off so the work clothes show. Any clothes you own can be used as a look. */
function wearLook(k,s){CO.van=CO.van||{};if(k){var c=CLOTH[k];if(!c||!CO.closet[k])return;CO.van[c.s]=k}else delete CO.van[s];dress();SFX.play("click");save();menu(tab)}
var WEAR0=wear;wear=function(k){if(CLOTH[k]&&CLOTH[k].v)return wearLook(k);return WEAR0(k)};
var ENS0=ensure;ensure=function(s){var r=ENS0.apply(this,arguments);if(s&&!s.van)s.van={};if(s&&s.closet)s.closet.bare=1;return r};
if(typeof PERS!=="undefined"&&PERS.indexOf("van")<0){PERS.push("van");var ENP0=ensurePers;ensurePers=function(o){ENP0(o);o.van=o.van||{};o.closet.bare=1}}

/* small pictures of each item on a character, made once and kept */
var LKPIC={},LKQ=[],LKB=null,LKBUSY=false;
function lookPic(k){if(LKPIC[k]&&!(k==="ctee"||k==="polo"||k==="trucker"))return LKPIC[k];
 try{if(!PREN)charShot();if(!LKB){var g=new T.Group();LKB=makeBody(g);LKB.g=g}var c=CLOTH[k],L={top:"tee",legs:"jeans",head:"bare",feet:"sneak",belt:"nobelt",back:"noback"};L[c.s]=k;dressBody(LKB,L);
  PSC.add(LKB.g);LKB.g.rotation.y=c.s==="back"?Math.PI-.5:-.45;var y={head:2.12,top:1.25,legs:.55,feet:.25,belt:.9,back:1.25}[c.s],z={head:2.6,top:3.3,legs:3.1,feet:1.9,belt:2.6,back:3.3}[c.s];
  PREN.setSize(90,90);PCAM.aspect=1;PCAM.updateProjectionMatrix();PCAM.position.set(0,y+.15,z);PCAM.lookAt(0,y,0);PREN.render(PSC,PCAM);LKPIC[k]=PREN.domElement.toDataURL()}
 catch(e){LKPIC[k]="";logEv("lookPic "+k+" "+e.message)}
 if(LKB)PSC.remove(LKB.g);PREN.setSize(150,220);PCAM.aspect=150/220;PCAM.updateProjectionMatrix();PCAM.position.set(0,1.25,6.4);PCAM.lookAt(0,1.12,0);return LKPIC[k]}
/* fill the pictures in a few at a time so the store opens at once */
function lookImg(k){return `<img class="lkp" data-lk="${k}" alt="" ${LKPIC[k]?`src="${LKPIC[k]}"`:""}>`}
function lookFill(){if(LKBUSY)return;LKBUSY=true;(function step(){var L=[].slice.call(document.querySelectorAll("img.lkp:not([src])")).slice(0,4);if(!L.length){LKBUSY=false;return}L.forEach(function(i){i.src=lookPic(i.dataset.lk)||"data:,"});setTimeout(step,16)})()}

/* ---------- Workwear store: work clothes and looks ---------- */
var WTAB="work";
wearHtml=function(mine){var pg=mine?"Wardrobe":"Workwear",lk=WTAB==="look",h=`<div class="box store"><h3>${mine?"🚪 Wardrobe":"👕 Workwear"}</h3><div class="tabs sub">${btn("🧰 Work clothes",1,"WTAB='work';menu('${pg}')",!lk)}${btn("✨ Looks",1,"WTAB='look';menu('${pg}')",lk)}</div><div class="m">${mine?"Everything you own. Buy more at the Workwear store. ":""}${lk?"Just for looks: no pockets or bonuses. A look covers your work clothes, and you keep their pockets and bonuses.":"More pockets = more products on you. Pants and jumpsuits hold the most; a belt adds hotbar slots."}</div></div>`;
 (lk?["head","top","legs","feet"]:Object.keys(CSLOT)).forEach(function(slt){var on0=lk?(CO.van||{})[slt]:CO.wear[slt];
  h+=`<div class="aisle"><div class="asign">${lk&&slt==="head"?"Hats & faces":CSLOT[slt]}</div>${lk&&on0?" "+btn("Show work clothes",1,`wearLook(null,'${slt}')`):""}<div class="rack">`;
  Object.keys(CLOTH).filter(function(k){return CLOTH[k].s===slt&&!!CLOTH[k].v===lk&&(!mine||CO.closet[k])}).forEach(function(k){var c=CLOTH[k],own=CO.closet[k],on=on0===k,lck=lkd(c);
   h+=`<div class="cloth${on?" on":""}">${/^no/.test(k)?`<span class="ce">${c.e}</span>`:lookImg(k)}<b>${c.n}</b><span class="m">${c.pk?c.pk+" pockets · ":""}${c.hot?"+"+c.hot+" hotbar · ":""}${c.d||""}</span>`
   +(on?`<span class="m">Wearing ✅</span>`:own?btn("Wear",1,`wear('${k}')`,1):lck?`<span class="m">🔒 Level ${c.lvl}</span>`:btn(c.price?money(c.price):"Free",CO.money>=c.price,`buyCloth('${k}')`,1))+`</div>`});h+=(mine&&lk&&!Object.keys(CLOTH).some(function(k){return CLOTH[k].s===slt&&CLOTH[k].v&&CO.closet[k]})?`<span class="m">You don't own any of these yet.</span>`:"")+`</div></div>`});setTimeout(lookFill,30);return h};

/* ---------- Bag: look slots on the left, work clothes in their own column ---------- */
function vnSlot(s){var k=(CO.van||{})[s],c=k&&CLOTH[k],id="v:"+s;return `<button class="mcs cl${CLSEL===id?" pk":""}" onclick="clTap('${id}')" title="${c?c.n:"Look: "+CSLOT[s]}">${c?`${lookImg(k)}`:`<span class="mi ghost">${{head:"🧢",top:"👕",legs:"👖",feet:"👟"}[s]}</span>`}</button>`}
var IP0=infoPanel;infoPanel=function(){if(!CLSEL)return IP0();var van=CLSEL.slice(0,2)==="v:",s=van?CLSEL.slice(2):CLSEL;
 var own=Object.keys(CLOTH).filter(function(k){var c=CLOTH[k];return c.s===s&&CO.closet[k]&&(van||!c.v)});if(van)own.sort(function(a,b){return (CLOTH[b].v||0)-(CLOTH[a].v||0)});
 var k0=van?(CO.van||{})[s]:CO.wear[s],cur=k0&&CLOTH[k0];setTimeout(lookFill,30);
 return `<div class="mct">${van?"✨ Look":"🧰 Work"}: ${CSLOT[s]}</div><div class="mcd">${cur?"<b>"+cur.n+"</b>"+(cur.d?" · "+cur.d:""):"Empty: your work clothes show"}</div><div class="mcg lkg" style="grid-template-columns:repeat(5,1fr)">`
  +(van?`<button class="mcs${!k0?" main":""}" onclick="wearLook(null,'${s}')" title="Show work clothes"><span class="mi">🚫</span></button>`:"")
  +own.map(function(k){var c=CLOTH[k];return `<button class="mcs${k0===k?" main":""}" onclick="${van?`wearLook('${k}')`:`wear('${k}')`}" title="${c.n}">${/^no/.test(k)?`<span class="mi">${c.e}</span>`:lookImg(k)}${!van&&c.pk?`<span class="mc">+${c.pk}</span>`:""}</button>`}).join("")
  +`</div><div class="mcd">${van?"Looks only. 🚫 shows your work clothes.":"These give pockets and bonuses, even when a look covers them."} Buy more at 👕 Workwear.</div>`};
var BH0=bagHtml;bagHtml=function(){setTimeout(lookFill,30);var h=BH0(),old=["head","top","legs","feet"].map(clSlot).join(""),a=`<div class="mccol">${old}</div>`;if(h.indexOf(a)<0)return h;
 h=h.replace(a,function(){return `<div class="mccol"><i class="mch">LOOK</i>${VSLOTS.map(vnSlot).join("")}</div>`});
 return h.replace('</div>\n  <div class="mccol">'+clSlot("belt"),function(){return `</div>\n  <div class="mccol"><i class="mch">WORK</i>${old}</div>\n  <div class="mccol"><i class="mch">GEAR</i>`+clSlot("belt")})};

/* ---------- multiplayer: friends see your look ---------- */
function lookStr(){var L=lookOf(CO);return [L.top,L.legs,L.head,L.feet,L.belt,L.back,L.tv].join(",")}
var AP0=addPeer;addPeer=function(p){AP0(p);var q=MP.peers[p.id];if(!q)return;var tg=q.g.children.filter(function(c){return c.isSprite})[0];while(q.g.children.length)q.g.remove(q.g.children[0]);q.b=makeBody(q.g);if(tg)q.g.add(tg);q.lk="";dressBody(q.b,{top:"tee",legs:"jeans",head:"cap",feet:"sneak",belt:"nobelt",back:"noback"});setM(q.b.torso,PCOL[p.slot||0]);setM(q.b.hat,PCOL[p.slot||0]);setM(q.b.bill,PCOL[p.slot||0])};
var PPS0=peerPos;peerPos=function(q,m){if(m.lk&&q.b&&m.lk!==q.lk){q.lk=m.lk;var a=String(m.lk).split(",").map(function(k){return CLOTH.hasOwnProperty(k)?k:""});dressBody(q.b,{top:a[0]||"tee",legs:a[1]||"jeans",head:a[2]||"cap",feet:a[3]||"sneak",belt:a[4]||"nobelt",back:a[5]||"noback",tv:/,1$/.test(m.lk)?1:0})}return PPS0(q,m)};

/* ---------- companies from before the 60 levels: the same total XP on the new 60-level scale. They keep their licenses, and the
   products and pests of their old level (CO.l0). ---------- */
function toL60(s){if(s.l60)return;s.l60=1;if((s.lvl||1)<=1&&(s.day||1)<=1)return;s.l0=s.lvl||1;var x=s.xp||0;for(var i=1;i<s.l0;i++)x+=Math.round(120*Math.pow(i,1.45));
 s.lvl=1;while(s.lvl<MAXLVL&&x>=lvlNeed(s.lvl)){x-=lvlNeed(s.lvl);s.lvl++}s.xp=Math.min(x,lvlNeed(s.lvl)-1);s._lnew=1}
var ENS1=ensure;ensure=function(s){if(s)toL60(s);return ENS1.apply(this,arguments)};
var FRL=fresh;fresh=function(){var r=FRL.apply(this,arguments);delete CO.l0;delete CO._lnew;CO.l60=1;return r};
document.addEventListener("DOMContentLoaded",function(){var BGl=begin;begin=function(){var r=BGl.apply(this,arguments);if(CO._lnew){delete CO._lnew;toast("⭐ Levels now go from 1 to 60. Your company is level "+CO.lvl+" and keeps its licenses and products.")}return r}});
