/* Live or beta? The same game files run in both. The beta copy lives in the /beta/ folder of the site.
   Beta keeps its own saves (every stored key gets a "beta:" prefix), its own Home Screen name, and shows a BETA tag. */
var CHANNEL=/\/beta\//.test(location.pathname)||/-beta\./.test(location.hostname)?"beta":"live";
/* where the game lives now (Cloudflare). The old GitHub link offers to move your save here. */
var HOME_URL={live:"https://pest-control-sim.pest-control-mp.workers.dev/",beta:"https://pest-control-sim-beta.pest-control-mp.workers.dev/"};
if(CHANNEL==="beta")(function(){var S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem,k=S.key,P="beta:";
 S.getItem=function(x){return g.call(this,P+x)};S.setItem=function(x,v){return s.call(this,P+x,v)};S.removeItem=function(x){return r.call(this,P+x)};
 S.key=function(i){var x=k.call(this,i);return x&&x.indexOf(P)===0?x.slice(P.length):""};
 document.title="Pest Control BETA";var m=document.querySelector('meta[name="apple-mobile-web-app-title"]');if(m)m.setAttribute("content","PC Beta");
 addEventListener("DOMContentLoaded",function(){var d=document.createElement("div");d.textContent="BETA";d.id="betatag";
  d.style.cssText="position:fixed;left:50%;top:calc(var(--st,0px) + 2px);transform:translateX(-50%);z-index:99;background:#e0533d;color:#fff;font:800 11px system-ui;padding:2px 8px;border-radius:8px;pointer-events:none;letter-spacing:1px";(document.getElementById("root")||document.body).appendChild(d)})})();
