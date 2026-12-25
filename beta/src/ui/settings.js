/* Settings: sound levels, movable on-screen controls, game controller (Xbox etc.) and keyboard
   remapping, camera and display options. Everything lives in OPT (src/engine/sfx.js), which is
   saved on this phone and kept when a new company is started. */

/* ---------- actions that can be remapped ---------- */
var ACTS=[
 {id:"up",n:"Walk / drive forward",k:"w"},{id:"down",n:"Walk / drive back",k:"s"},
 {id:"left",n:"Left",k:"a"},{id:"right",n:"Right",k:"d"},
 {id:"camL",n:"Turn camera left",k:"q",b:-1},{id:"camR",n:"Turn camera right",k:"r",b:-1},
 {id:"treat",n:"TREAT (hold)",k:" ",b:7},{id:"act",n:"ACT (talk, inspect, enter)",k:"f",b:0},
 {id:"menu",n:"Open menu",k:"m",b:9},{id:"inv",n:"Inventory",k:"e",b:3},
 {id:"map",n:"Map",k:"tab",b:8},{id:"back",n:"Back / close menu",k:"escape",b:1},
 {id:"prev",n:"Hotbar: previous slot",k:"z",b:4},{id:"next",n:"Hotbar: next slot",k:"c",b:5},{id:"drift",n:"Handbrake / drift (hold, driving)",k:"shift",b:6},{id:"pump",n:"De-icer pump (hauler → rig)",k:"t"}];
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
var ACT=ACTS.reduce(function(o,a){o[a.id]=a;return o},{});
var PADN=["A","B","X","Y","LB","RB","LT","RT","View","Menu","Left stick press","Right stick press","D-pad up","D-pad down","D-pad left","D-pad right","Xbox button"];
var SETPG="Sound",CAPT=null;/* CAPT = {kind:"key"|"pad", id} while waiting for a key/button */

