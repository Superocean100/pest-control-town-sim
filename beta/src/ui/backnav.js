/* Going back, the same way everywhere:
   - a "Back" button stays next to Close while a page inside a tab is open (truck, tech, client, label, product, logo)
   - tapping the tab you are in, Esc, or the controller's back button also goes up one page
   - every page opens at its top, and the list you came from comes back where you left it
   COLIVE (state.js) is true once a company is really loaded. Until then nothing may be saved, or the
   blank placeholder company behind the title screen would replace the player's real one. */
function navSub(){
 if(JSH&&JSH.tab===tab)return function(){JSH=null};
 if(tab==="Clients"&&CSELC)return function(){CSELC=null};
 if(tab==="Crew"&&TPF)return function(){TPF=null};
 if(tab==="Fleet"&&GTI>=0)return function(){GTI=-1};
 if(tab==="Labels"&&LBSEL)return function(){LBSEL=null};
 if(tab==="Shop"&&SD)return function(){SD=null};
 if(tab==="Company"&&LOGOED)return function(){logoClose(false)};
 return null}
function navUp(){var f=navSub();if(!f)return false;SFX.play("click");f();menu(tab);return true}
function uiBack(){
 if(!COLIVE||mode==="title"){var b=[].slice.call(ui.querySelectorAll("button")).filter(function(x){return x.offsetParent&&/^(◀|✖) (Back|Cancel)|^Back$|^Cancel$/.test(x.innerText.trim())})[0];if(b)b.click();return}
 if(!navUp())resume()}
/* tapping a tab: leaves any page open inside it */
function tabGo(t){if(tab===t&&navUp())return;JSH=null;CSELC=null;TPF=null;GTI=-1;LBSEL=null;SD=null;if(LOGOED)logoClose(false);menu(t)}

var NAVK="",NAVS={};
function navKey(){return [tab,JSH&&JSH.tab===tab&&JSH.id,tab==="Clients"&&CSELC,tab==="Crew"&&TPF,tab==="Fleet"&&GTI,tab==="Labels"&&LBSEL&&LBSEL.t+LBSEL.k,tab==="Shop"&&SD,tab==="Company"&&LOGOED].join("|")}
(function(){var M0=menu;menu=function(t){
  if(!COLIVE){if(t==="Settings"){var y0=ui.scrollTop;ttlPage("set");ui.scrollTop=y0}else window.title();return}
  var open=mode==="menu"&&ui.style.display==="block",was=NAVK,y=ui.scrollTop;M0.apply(this,arguments);if(mode!=="menu")return;
  NAVK=navKey();if(!open){NAVS={};return}if(NAVK===was)return;NAVS[was]=y;
  ui.scrollTop=!navSub()&&was.split("|")[0]===tab?NAVS[NAVK]||0:0};
 var R0=resume;resume=function(){if(!COLIVE){window.title();return}return R0.apply(this,arguments)};
 var L0=layEdit;layEdit=function(){if(!COLIVE){toast("Open a company first: the controls only show while you play");return}return L0.apply(this,arguments)};
 var P0=photoMode;photoMode=function(){if(!COLIVE){toast("Open a company first, then use photo mode");return}return P0.apply(this,arguments)}})();
