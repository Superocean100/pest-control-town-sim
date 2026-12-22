/* Debug log: errors, frame-rate and key events. Open the Debug tab in the phone menu to copy/share it. Loads first so it catches boot errors. */
var LOG=[],FPS={n:0,t:0,min:999,spikes:0,avg:0},VER="0.05",BUILD=(typeof CHANNEL!=="undefined"&&CHANNEL==="beta"?"b-":"LB-")+VER/* version: beta shows b-, the live beta shows LB- */;
function logEv(m){LOG.push((((typeof performance!=="undefined"?performance.now():0)/1000)|0)+"s "+m);if(LOG.length>600)LOG.shift()}
try{addEventListener("error",function(e){logEv("ERROR "+e.message+" @"+String(e.filename||"").split("/").pop()+":"+e.lineno)});
 addEventListener("unhandledrejection",function(e){logEv("PROMISE "+(e.reason&&e.reason.message||e.reason))})}catch(x){}
function fpsTick(dt){if(dt<=0)return;var f=1/dt;FPS.n++;FPS.t+=dt;FPS.avg+=f;if(f<FPS.min)FPS.min=f;if(dt>.045)FPS.spikes++;
 if(FPS.t>=10){logEv("fps avg "+(FPS.avg/FPS.n).toFixed(0)+" min "+FPS.min.toFixed(0)+" slow-frames "+FPS.spikes+"/"+FPS.n);FPS={n:0,t:0,min:999,spikes:0,avg:0}}}
function logReport(){var o=[],ua=(typeof navigator!=="undefined"&&navigator.userAgent)||"n/a";
 o.push("BUILD "+BUILD);o.push("DEVICE "+ua);o.push("SCREEN "+innerWidth+"x"+innerHeight+" @"+(typeof devicePixelRatio!=="undefined"?devicePixelRatio:"?")+"x");
 try{var C=CO;o.push("STATE day "+C.day+" money "+Math.round(C.money)+" rep "+C.rep+" trucks "+C.fleet.length+" staff "+C.staff.length+" lvl "+C.lvl+" owned "+Object.keys(C.owned).length+" customers "+C.cust.length+" mode "+mode+" driving "+drv)}catch(e){o.push("STATE n/a")}
 try{var m=0;(function c(x){if(x.isMesh)m++;x.children.forEach(c)})(sc);o.push("SCENE meshes "+m)}catch(e){}
 return o.join("\n")+"\n--- last events ---\n"+LOG.slice(-150).join("\n")}
function copyLog(){var t=logReport(),ta=document.getElementById("logta");
 function fb(){try{ta.select();document.execCommand("copy");toast("📋 Log copied")}catch(e){toast("Select the text and copy it")}}
 try{navigator.clipboard.writeText(t).then(function(){toast("📋 Log copied")},fb)}catch(e){fb()}}
function shareLog(){var t=logReport();try{navigator.share({title:"Pest Sim log",text:t}).catch(function(){})}catch(e){copyLog()}}
logEv("boot "+BUILD);
