/* The inventory panel (split from stores.js, loads after it) */
/* ---------- 🎒 Inventory: a block-game style panel ----------
   Top: clothing slots, your character, belt/back/off hand, and an info panel.
   Then your pockets grid, then your hotbar row. Below: the truck you're next to and the storage room, like opening a chest.
   Tap an item to pick it up, then tap where it should go (swap or stack). */
var CLSEL=null;
function mcIcon(sl){if(!sl)return "";var c=slotCount(sl),bar="";
 if(!sl.t){var p=PRs[sl.k],f=Math.max(0,Math.min(1,(sl.u-(c-1)*p.size)/p.size));bar=`<i class="mb"><b style="width:${Math.round(f*100)}%;background:${f>.5?"#5ce65c":f>.2?"#e6d65c":"#e65c5c"}"></b></i>`}
 return `<span class="mi">${slotEmoji(sl)}</span>${c>1?`<span class="mc">${c}</span>`:""}${bar}`}
function mcSlot(a,i,extra){var sl=invArr(a)[i],pk=BP&&BP.a===a&&BP.i===i,main=a==="hot"&&i===CO.hand,off=a==="hot"&&i===offSlot();
 return `<button class="mcs${pk?" pk":""}${main?" main":""}${off?" offh":""}${extra||""}" onclick="bagTap('${a}',${i})" title="${slotName(sl).replace(/"/g,"")}">${mcIcon(sl)}</button>`}
function mcLocked(why){return `<button class="mcs lock" onclick="toast('${why}')"><span class="mi">🔒</span></button>`}
function mcGrid(a,cols,min,why){var n=invCap(a),h=`<div class="mcg" style="grid-template-columns:repeat(${cols},1fr)">`;for(var i=0;i<n;i++)h+=mcSlot(a,i);
 for(var j=n;j<min;j++)h+=why?mcLocked(why):`<span></span>`;return h+`</div>`}
function clSlot(s){var k=CO.wear[s],c=CLOTH[k],none=/^no/.test(k);
 return `<button class="mcs cl${CLSEL===s?" pk":""}" onclick="clTap('${s}')" title="${c.n}">${none?`<span class="mi ghost">${{belt:"🪢",back:"🎒"}[s]||"➖"}</span>`:`${lookImg(CO.wear[s])}`}${c.pk?`<span class="mc">+${c.pk}</span>`:""}</button>`}
function clTap(s){SFX.play("click");BP=null;CLSEL=CLSEL===s?null:s;menu("Inventory")}
/* your character, drawn with the game's own 3D model */
var PREN=null,PSC,PCAM;
function charShot(){try{if(!PREN){PREN=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});PREN.setPixelRatio(2);/* resizing makes the graphics chip finish all waiting work: skip it when the size is the same */var ss=PREN.setSize.bind(PREN),sw=0,sh=0;PREN.setSize=function(w,h){if(w!==sw||h!==sh){sw=w;sh=h;ss(w,h)}};PSC=new T.Scene();
  PSC.add(new T.HemisphereLight(0xffffff,0x555555,1.1));var d=new T.DirectionalLight(0xffffff,.7);d.position.set(3,5,6);PSC.add(d);PCAM=new T.PerspectiveCamera(28,150/220,.1,50);PCAM.position.set(0,1.25,6.4);PCAM.lookAt(0,1.12,0)}
 heldMesh();var par=pl.parent,pos=pl.position.clone(),ry=pl.rotation.y,vis=pl.visible;PSC.add(pl);pl.position.set(0,0,0);pl.rotation.y=-.45;pl.visible=true;
 PREN.setSize(150,220);PREN.render(PSC,PCAM);var u=PREN.domElement.toDataURL();par.add(pl);pl.position.copy(pos);pl.rotation.y=ry;pl.visible=vis;return u}catch(e){logEv("charShot "+e.message);return ""}}
function infoPanel(){var tw=twoHanded(),hs=held();
 if(CLSEL){var own=Object.keys(CLOTH).filter(function(k){return CLOTH[k].s===CLSEL&&CO.closet[k]}),cur=CLOTH[CO.wear[CLSEL]];
  return `<div class="mct">${CSLOT[CLSEL]}: ${cur.e} ${cur.n}</div><div class="mcd">${cur.d||""}</div><div class="mcg" style="grid-template-columns:repeat(5,1fr)">`+own.map(function(k){var c=CLOTH[k];
   return `<button class="mcs${CO.wear[CLSEL]===k?" main":""}" onclick="wear('${k}');menu('Inventory')" title="${c.n}"><span class="mi">${c.e}</span>${c.pk?`<span class="mc">+${c.pk}</span>`:""}</button>`}).join("")+`</div><div class="mcd">Tap to wear. Buy more at 👕 Workwear.</div>`}
 if(BP){var sl=invArr(BP.a)[BP.i];if(sl){var p=sl.t?null:PRs[sl.k];
  return `<div class="mct">${slotEmoji(sl)} ${slotName(sl)}</div><div class="mcd">${sl.t?TOOLS[sl.k].d:Math.round(sl.u)+" units"+(slotCount(sl)>1?" in "+slotCount(sl)+" containers":"")+(p.hands>1?" · 🙌 needs both hands":"")+"<br><b>Active ingredient:</b> "+p.d}</div>${sl.t?"":`<div class="btnrow">${btn("📄 Label",1,`lbOpen('p','${sl.k}')`)}</div>`}
  <div class="mcd"><b>Tap another slot to move it.</b></div><div class="btnrow">${BP.a==="hot"?btn("✋ Hold",1,`CO.hand=${BP.i};BP=null;rebar();menu('Inventory')`,1):""}${btn("🗑️",1,`bagThrow()`)}${btn("Cancel",1,"BP=null;menu('Inventory')")}</div>`}BP=null}
 return `<div class="mct">✋ Main hand</div><div class="mcd">${hs?slotEmoji(hs)+" "+slotName(hs)+(hs&&!hs.t&&PRs[hs.k].hands>1?" 🙌":""):"Empty: tap a hotbar slot"}</div>
 <div class="mct">🤚 Other hand</div><div class="mcd">${tw?"Busy: your main item needs both hands":offTool()?toolPic(offTool())+" "+TOOLS[offTool()].n:"Empty. A tool on your hotbar goes here."}</div>
 <div class="mcd">Tap an item, then tap where it goes. Tap a clothing slot to change clothes.</div>`}
function bagTruck(){var ti=drv>=0?drv:nearestTruck(8);return ti}
function bagHtml(){resizeInv();var ti=bagTruck(),stg=atStorage(),os=offSlot(),oh=os>=0?CO.inv.hot[os]:null,pic=charShot();
 var h=`<div class="mcp"><div class="mctop">
  <div class="mccol">${["head","top","legs","feet"].map(clSlot).join("")}</div>
  <div class="mcch">${pic?`<img src="${pic}" alt="">`:""}</div>
  <div class="mccol">${clSlot("belt")}${clSlot("back")}<span></span><div class="mcs offs${twoHanded()?" busy":""}" title="Other hand">${oh?mcIcon(oh):`<span class="mi ghost">${twoHanded()?"🙌":"🤚"}</span>`}</div></div>
  <div class="mcinfo">${infoPanel()}</div></div>
  <div class="mcl">Pockets (${pocketSize()})</div>${mcGrid("pk",10,Math.max(10,Math.ceil(pocketSize()/10)*10),"Wear clothes with more pockets. Buy them at Workwear.")}
  <div class="mcl">Hotbar (${hotSize()})</div>${mcGrid("hot",10,7,"Wear a belt for more hotbar slots. Buy one at Workwear.")}</div>`;
 if(ti>=0||stg)h+=`<div class="btnrow">${btn("⟳ Top up hotbar"+(stg?" from storage":" from truck"),1,"topUp()",1)}</div>`;
 if(ti>=0)h+=truckPanel(ti);
 else h+=`<div class="box"><div class="m">🚚 Stand next to one of your trucks to open it.</div></div>`;
 if(stg)h+=`<div class="mcp"><div class="mcl">🏬 Storage room (${storeSlots()} slots). Your techs load up from here.</div>${mcGrid("st",10,0)}</div>`;
 else h+=`<div class="box"><div class="m">🏬 Your storage room is at the 🏢 Office${CO.bases.some(function(b){return b})?" and your company properties":""}.</div></div>`;
 return h}
function isShared(a){return a==="st"||a.slice(0,2)==="tr"}
/* move one slot onto another (swap or stack). da=null throws it away. Shared containers go through the co-op host. */
function invMove(sa,si,da,di){var src=invArr(sa),it=src[si];if(!it)return;if(da==null){src[si]=null;return}var arr=invArr(da),sl=arr[di];
 if(sl&&!sl.t&&!it.t&&sl.k===it.k){var room=slotMax(sl)-sl.u,mv=Math.min(room,it.u);sl.u+=mv;it.u-=mv;if(it.u<=.5)src[si]=null}else{arr[di]=it;src[si]=sl||null}}
function bagThrow(){var sl=BP&&invArr(BP.a)[BP.i];if(!sl||!confirm("Throw away "+slotName(sl)+"?"))return;var a=BP.a,i=BP.i;BP=null;
 if(coopGuest()&&isShared(a))invMove(a,i,null,0);else invArr(a)[i]=null;rebar();save();menu("Inventory")}
function bagTap(a,i){var arr=invArr(a),sl=arr[i];SFX.play("click");CLSEL=null;
 if(!BP){if(sl)BP={a:a,i:i};else if(a==="hot"){CO.hand=i;rebar()}menu("Inventory");return}
 if(BP.a===a&&BP.i===i){if(a==="hot"){CO.hand=i;rebar()}BP=null;menu("Inventory");return}
 if(!invArr(BP.a)[BP.i]){BP=null;menu("Inventory");return}
 {var mi=invArr(BP.a)[BP.i],di=invArr(a)[i];if(!canPut(a,mi)||(di&&!canPut(BP.a,di))){var tt=TOOLS[(canPut(a,mi)?di:mi).k]||{};toast(tt.big?"🚜 "+tt.n+" is too big for that. Keep it in your hands, the storage room or a trailer.":"🎒 "+tt.n+" won't fit in your pockets.");SFX.play("buzz");BP=null;menu("Inventory");return}}
 if(!kgOK(BP.a,BP.i,a,i)){toast("🏋️ Too heavy: that truck is at its load limit ("+TRUCKS[CO.fleet[+(a.slice(0,2)==="tr"?a:BP.a).slice(2)].t].kg+" kg)");SFX.play("buzz");BP=null;menu("Inventory");return}
 if(coopGuest()&&(isShared(a)||isShared(BP.a)))invMove(BP.a,BP.i,a,i);else mvLocal(BP.a,BP.i,a,i);
 BP=null;rebar();save();if(a.slice(0,2)==="tr"||BP===null)CO.fleet.forEach(function(f,k){bedLoad(k)});menu("Inventory")}
/* moving into a truck: does the weight still fit? (swaps count both ways) */
function kgOK(sa,si,da,di){var it=invArr(sa)[si],sl=invArr(da)[di];if(sa===da)return true;
 function chk(a,inKg,outKg){if(a.slice(0,2)!=="tr")return true;return inKg-outKg<=truckRoomKg(+a.slice(2))+1e-6}
 var same=sl&&!sl.t&&!it.t&&sl.k===it.k,mv=same?Math.min(slotMax(sl)-sl.u,it.u)*unitKg(it.k):slotKg(it),back=same?0:slotKg(sl);
 return chk(da,mv,back)&&chk(sa,back,mv)}
function mvLocal(sa,si,da,di){var src=invArr(sa),it=src[si],arr=invArr(da),sl=arr[di];
 if(sl&&!sl.t&&!it.t&&sl.k===it.k){var room=slotMax(sl)-sl.u,mv=Math.min(room,it.u);sl.u+=mv;it.u-=mv;if(it.u<=.5)src[si]=null}else{arr[di]=it;src[si]=sl||null}}
function topUp(){var from=[];if(atStorage())from.push("st");var ti=bagTruck();if(ti>=0)from.push("tr"+ti);var got=0;
 CO.inv.hot.forEach(function(sl){if(!sl||sl.t)return;var room=slotMax(sl)-sl.u;if(room<1)return;var avail=0;from.forEach(function(a){avail+=countIn(a,sl.k)});var mv=Math.min(room,avail);if(mv>0){useFrom(from,sl.k,mv);sl.u+=mv;got+=mv}});
 toast(got?"⟳ Hotbar topped up":"Nothing to top up with here");SFX.play(got?"pop":"buzz");rebar();save();menu("Inventory")}

