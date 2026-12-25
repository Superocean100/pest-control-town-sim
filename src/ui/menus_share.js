/* Lists, sharing and ending the day early (split from menus.js, loads after it) */
function treatsList(k){return Object.keys(PRs[k].ok).map(function(p){return PE[p].e}).join(" ")}
function copyText(t){function fb(){var ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast("📋 Copied")}catch(e){toast("Select the text and copy it")}ta.remove()}
 try{navigator.clipboard.writeText(t).then(function(){toast("📋 Copied")},fb)}catch(e){fb()}}
function shareText(t){try{navigator.share({title:"Pest Control save",text:t}).catch(function(){})}catch(e){copyText(t)}}
function doImport(){var t=document.getElementById("imp").value;if(importCode(t)){location.reload()}else toast("That code didn't work. It should start with PCS4: (or PCS3:)")}

/* ending the day early by mistake loses today's stops: ask once more if any are left */
var EDA=0;function endDayAsk(b){var left=CO.cust.filter(function(c){return due(c)&&!c.done}).length;
 if(!left||Date.now()-EDA<4000){EDA=0;endDay();return}EDA=Date.now();b.textContent="⚠️ "+left+" stop"+(left>1?"s":"")+" still due. Tap again to end the day";b.classList.add("warnb");
 setTimeout(function(){if(b.isConnected&&Date.now()-EDA>=3900){b.textContent="😴 End day now";b.classList.remove("warnb")}},4000)}
