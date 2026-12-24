/* Accessibility and safety: text size, colour-blind colours, reduce motion, Spanish menus,
   and asking the phone to keep save data. Settings > Accessibility. */

/* ask the browser to keep this game's storage even when the phone is low on space */
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(function(p){if(!p)navigator.storage.persist().then(function(ok){if(typeof logEv==="function")logEv("persistent storage "+(ok?"granted":"not granted"))})})}catch(e){}

/* text size: scales every font size in the stylesheet */
var ACCF=null;
function accText(){var k=(OPT.txtS||100)/100;if(!ACCF){ACCF=[];try{for(var i=0;i<document.styleSheets.length;i++){var R=document.styleSheets[i].cssRules||[];for(var j=0;j<R.length;j++){var r=R[j];if(r.style&&r.style.fontSize){var m=/^([\d.]+)(px|rem|em)$/.exec(r.style.fontSize);if(m)ACCF.push([r,+m[1],m[2]])}}}}catch(e){}}
 ACCF.forEach(function(a){a[0].style.fontSize=(a[1]*k).toFixed(2)+a[2]});document.documentElement.style.setProperty("--txt",k)}

/* colour-blind friendly colours (Okabe-Ito palette: tells apart for red-green and blue-yellow colour blindness) */
var ACCP={owned:["#2f9d4a","#f0e442"],due:["#e0533d","#e69f00"],emg:["#ff2020","#cc79a7"],cust:["#3b82d9","#0072b2"],job:[0xffe14d,0xf0e442],jobE:[0xff4040,0xcc79a7]};
function accCol(k){var p=ACCP[k];return p?p[OPT.cb?1:0]:"#fff"}

/* reduce motion: no shake, no sliding or flashing animations */
function accMotion(){document.body.classList.toggle("rm",!!OPT.rm)}

/* Spanish: menus, buttons and settings (product and place names stay as they are) */
var ES={"Map":"Mapa","Jobs":"Trabajos","Inventory":"Inventario","Fleet":"Flota","Crew":"Equipo","Company":"Empresa","Goals":"Metas","Guide":"Guía","Labels":"Etiquetas","Settings":"Ajustes",
"What's new":"Novedades","Close":"Cerrar","Menu":"Menú","RACE":"CARRERA","EXIT":"SALIR","THROTTLE":"ACELERADOR","HANDBRAKE":"FRENO DE MANO","Wrap up day":"Terminar el día",
"Sound":"Sonido","Controls":"Controles","Controller":"Mando","Keyboard":"Teclado","Display":"Pantalla","Driving":"Conducción","Accessibility":"Accesibilidad","Exit":"Salir",
"Account, saves & bugs":"Cuenta, partidas y errores","On":"Sí","Off":"No","Buy":"Comprar","Sell":"Vender","Back":"Atrás","Cancel":"Cancelar","OK":"Aceptar","Save":"Guardar",
"Save and exit":"Guardar y salir","Exit world":"Salir del mundo","Exit game":"Salir del juego","New game":"Nueva partida","Continue":"Continuar","Multiplayer":"Multijugador",
"Sign in":"Iniciar sesión","Sign out":"Cerrar sesión","Create account":"Crear cuenta","Username":"Usuario","Password":"Contraseña","Invite code":"Código de invitación",
"Graphics quality":"Calidad gráfica","Frame rate":"Fotogramas por segundo","View distance":"Distancia de visión","Battery saver":"Ahorro de batería","First-person view":"Vista en primera persona",
"Minimap follows me":"El minimapa me sigue","Minimap zoom":"Zoom del minimapa","Show frame rate":"Mostrar FPS","24-hour clock":"Reloj de 24 horas","Master volume":"Volumen general",
"Low":"Baja","Medium":"Media","High":"Alta","Auto":"Auto","Near":"Cerca","Normal":"Normal","Far":"Lejos","Close up":"De cerca","Match screen":"Igual que la pantalla",
"Semi-realistic":"Semirrealista","Easy grip":"Agarre fácil","Truck lean":"Inclinación del camión","Trailer sway":"Balanceo del remolque","Hills affect speed":"Las cuestas afectan la velocidad",
"Tank slosh":"Oleaje del tanque","Driving assists":"Asistencias de conducción","Engine sound":"Sonido del motor","Gears":"Con marchas","Smooth":"Suave","Camera shake":"Vibración de cámara",
"Solid parked trucks":"Camiones aparcados sólidos","Text size":"Tamaño del texto","Colour-blind mode":"Modo daltónico","Reduce motion":"Reducir movimiento","Language":"Idioma",
"Ask before big purchases":"Confirmar compras grandes","Reset all settings":"Restablecer todos los ajustes","Put every setting back to default":"Volver a los ajustes de fábrica",
"Control type":"Tipo de control","Touch screen":"Pantalla táctil","Throttle lever while driving":"Palanca de acelerador al conducir","Left-handed layout":"Diseño para zurdos",
"Vibration":"Vibración","Hints":"Consejos","Music":"Música","Effects":"Efectos","Engine":"Motor","Interface":"Interfaz","Spray":"Pulverizador","Always":"Siempre","Never":"Nunca",
"Customers":"Clientes","Customer":"Cliente","Today":"Hoy","Tomorrow":"Mañana","Day":"Día","Money":"Dinero","Level":"Nivel","Truck":"Camión","Trucks":"Camiones","Store":"Tienda",
"Supply Store":"Tienda de suministros","Truck dealer":"Concesionario","Real estate":"Inmobiliaria","Equipment":"Equipo","Clothing":"Ropa","Products":"Productos","Price":"Precio",
"Accept":"Aceptar","Decline":"Rechazar","Start day":"Empezar el día","Next day":"Día siguiente","Income":"Ingresos","Expenses":"Gastos","Profit":"Beneficio","Loss":"Pérdida",
"Repair":"Reparar","Tune-up":"Puesta a punto","Fuel":"Combustible","Condition":"Estado","Hire":"Contratar","Fire":"Despedir","Techs":"Técnicos","Achievements":"Logros",
"Spring":"Primavera","Summer":"Verano","Fall":"Otoño","Winter":"Invierno","Quiet day":"Día tranquilo","Drift lost":"Derrape perdido","Handbrake released":"Freno de mano quitado"};
var ESR=null;
function accTr(t){var m=/^([^A-Za-z]*)(.*?)([\s.:!]*)$/.exec(t);if(!m)return null;var core=m[2];if(ES[core])return m[1]+ES[core]+m[3];
 /* "Day 3 · 8:06am" and "🌷 Spring · Quiet day": translate each part between dots */
 if(core.indexOf(" · ")>0){var parts=core.split(" · "),ch=false;parts=parts.map(function(p){var q=p.replace(/^Day (\d+)/,function(_,n){ch=true;return "Día "+n});var mm=/^([^A-Za-z]*)(.*)$/.exec(q);if(mm&&ES[mm[2]]){ch=true;return mm[1]+ES[mm[2]]}return q});if(ch)return m[1]+parts.join(" · ")+m[3]}
 return null}
function accWalk(root){if(OPT.lang!=="es"||!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];while((n=w.nextNode()))L.push(n);
 L.forEach(function(n){var t=n.nodeValue;if(!t||t.length>80||!/[A-Za-z]/.test(t))return;var r=accTr(t.trim());if(r){var lead=t.match(/^\s*/)[0],tail=t.match(/\s*$/)[0];n.nodeValue=lead+r+tail}})}
var ACCO=null,ACCQ=false;
function accLang(){document.documentElement.lang=OPT.lang==="es"?"es":"en";if(OPT.lang==="es"){if(!ACCO){var Q=[];ACCO=new MutationObserver(function(ms){ms.forEach(function(m){Q.push(m.type==="characterData"?m.target.parentNode:m.target)});if(ACCQ)return;ACCQ=true;requestAnimationFrame(function(){ACCQ=false;var q=Q;Q=[];var seen=new Set();q.forEach(function(el){if(el&&!seen.has(el)){seen.add(el);accWalk(el)}})})});ACCO.observe(document.body,{childList:true,subtree:true,characterData:true})}accWalk(document.body)}
 else if(ACCO){ACCO.disconnect();ACCO=null}}
function accApply(){try{accText();accMotion();accLang()}catch(e){if(typeof logEv==="function")logEv("access "+e.message)}}
(function(){var A0=typeof applyAll==="function"?applyAll:null;if(!A0)return;applyAll=function(){A0();accApply()}})();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",accApply);else setTimeout(accApply,0);
