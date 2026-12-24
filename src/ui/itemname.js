/* Inventory: an item that stays highlighted for 2 seconds (tapped, held, or under the mouse) shows its name right above it,
   so you don't have to scroll up to the info panel. */
var INM={el:null,k:"",t:0,held:null};
function inmTarget(){if(mode!=="menu")return null;if(INM.held&&ui.contains(INM.held))return INM.held;
 var h=null;try{h=matchMedia("(hover:hover)").matches?ui.querySelector(".mcs:hover"):null}catch(e){}return h||ui.querySelector(".mcs.pk")}
function inmText(b){var s=b.getAttribute("title")||"";return !s||/^empty/i.test(s)||!b.querySelector(".mi:not(.ghost),.lkp,img")?"":s}
function inmClear(){var o=ui.querySelectorAll(".mcnm");for(var i=0;i<o.length;i++)o[i].remove()}
function inmTick(){var b=inmTarget(),s=b?inmText(b):"",key=s?s+"|"+[].indexOf.call(ui.querySelectorAll(".mcs"),b):"";
 if(key!==INM.k){INM.k=key;INM.t=performance.now();inmClear();return}
 if(!key||performance.now()-INM.t<2000||b.querySelector(".mcnm"))return;inmClear();
 var n=document.createElement("span"),g=b.parentNode,y=0,e=b;n.className="mcnm";n.textContent=s;b.appendChild(n);
 while(e&&e!==ui){y+=e.offsetTop;e=e.offsetParent}if(y-ui.scrollTop<95||g.classList.contains("lkg"))n.classList.add("dn");
 /* keep it inside the panel */var x=b.offsetLeft-(g===b.offsetParent?0:g.offsetLeft),w=n.offsetWidth,l=(b.offsetWidth-w)/2;l=Math.max(-x,Math.min(l,g.offsetWidth-x-w));n.style.left=l+"px"}
ui.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest(".mcs");INM.held=b||null});
["pointerup","pointercancel","pointerleave"].forEach(function(k){ui.addEventListener(k,function(){INM.held=null})});
setInterval(function(){try{inmTick()}catch(e){}},200);
