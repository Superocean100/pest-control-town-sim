/* The other players in the world (split from mp.js, loads after it) */
/* ---------- other players in the world ---------- */
function nameTag(s,c){var cv=document.createElement("canvas");cv.width=256;cv.height=64;var g=cv.getContext("2d");g.fillStyle="rgba(0,0,0,.55)";g.fillRect(0,8,256,48);g.fillStyle=hex(c);g.fillRect(0,8,12,48);
 g.font="bold 34px sans-serif";g.fillStyle="#fff";g.textAlign="center";g.fillText(s,134,44);var sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),depthTest:false}));sp.scale.set(2.6,.65,1);sp.renderOrder=5;return sp}
function addPeer(p){if(MP.peers[p.id])rmPeer(p.id);var c=PCOL[p.slot||0],g=new T.Group();box(.7,.9,.4,c,0,1.2,0,g);box(.3,.8,.3,0x2a3a5a,-.2,.4,0,g);box(.3,.8,.3,0x2a3a5a,.2,.4,0,g);box(.5,.5,.5,0xe0b090,0,1.85,0,g);box(.6,.18,.6,c,0,2.15,0,g);
 var tag=nameTag(p.name+(p.host?" ★":""),c);tag.position.y=2.9;g.add(tag);g.visible=false;sc.add(g);MP.peers[p.id]={id:p.id,name:p.name,slot:p.slot,host:p.host,g:g,tx:0,tz:0,r:0,d:-1,t:null,seen:0}}
function mpGone(id){var p=MP.peers[id];if(p){MP.lost=MP.lost||{};MP.lost[id]={name:p.name,t:Date.now()};toast("👋 "+p.name+" left");rmPeer(id)}if(id===mpHostId()){MP.hostOn=false;if(coopGuest())toast("The host left. Their phone runs the company, so wait for them to come back.")}}
function rmPeer(id){var p=MP.peers[id];if(!p)return;sc.remove(p.g);if(p.t)sc.remove(p.t);delete MP.peers[id];delete MP.claims[id]}
function peerDriving(i){for(var k in MP.peers)if(MP.peers[k].d===i)return true;return false}
function peerPos(q,m){q.tx=m.x;q.tz=m.z;q.r=m.r;q.d=m.d;q.rd=m.rd;q.seen=performance.now();if(!q.g.visible){q.g.position.set(m.x,0,m.z);q.g.visible=true}
 if(MP.mode==="coop"){if(m.d>=0&&FL[m.d]&&m.d!==drv){var f=CO.fleet[m.d];if(f){f.x=m.x;f.z=m.z;f.h=m.h}FL[m.d].position.set(m.x,0,m.z);FL[m.d].rotation.y=m.h}}
 else{if(m.d>=0){if(!q.t||q.tt!==m.tt+m.pc+(m.sk||"")){if(q.t)sc.remove(q.t);q.t=truckModel(TRUCKS[m.tt]?m.tt:(TRUCK_OLD[m.tt]||"rancher"),PAINT[m.pc]||0xffffff,m.sk?m.sk:undefined);sc.add(q.t);q.t.add(nameTag(q.name,PCOL[q.slot||0]));q.t.children[q.t.children.length-1].position.y=4.4;q.tt=m.tt+m.pc+(m.sk||"")}
  q.t.visible=true;q.t.position.set(m.x,0,m.z);q.t.rotation.y=m.h}else if(q.t)q.t.visible=false}}
function peersTick(dt){for(var k in MP.peers){var q=MP.peers[k],g=q.g;if(performance.now()-q.seen>8000){g.visible=false;if(q.t)q.t.visible=false;continue}
 g.visible=q.d<0&&!q.rd;if(q.d>=0||q.rd)continue;var dx=q.tx-g.position.x,dz=q.tz-g.position.z,dd=Math.hypot(dx,dz);if(dd>20){g.position.set(q.tx,0,q.tz)}else{g.position.x+=dx*Math.min(1,dt*8);g.position.z+=dz*Math.min(1,dt*8)}
 g.rotation.y=q.r;var w=Math.min(1,dd*2);g.children[1].rotation.x=Math.sin(performance.now()/90)*.7*w;g.children[2].rotation.x=-Math.sin(performance.now()/90)*.7*w}}

/* ---------- connection light: you first, then each friend ----------
   green = fine, yellow = quiet for a while, red = reconnecting or gone. Everyone sends at least one message every 2 seconds or so. */
function mpLights(){var now=Date.now(),o=[],open=MP.ws&&MP.ws.readyState===1,quiet=MP.lastMsg?now-MP.lastMsg:0;
 o.push({me:1,name:"You",s:!open?2:quiet>14000?1:0,w:!open?"reconnecting":quiet>14000?"weak signal":""});
 if(open)for(var id in MP.peers){var p=MP.peers[id],q=now-(p.heard||(p.heard=now));o.push({name:p.name,s:p.gone||q>12000?2:q>6000?1:0,w:p.gone||q>12000?"reconnecting":q>6000?"weak signal":""})}
 for(var k in MP.lost||{}){if(MP.peers[k]||now-MP.lost[k].t>30000){delete MP.lost[k];continue}if(open)o.push({name:MP.lost[k].name,s:2,w:"left or lost connection"})}return o}
function mpLightHtml(){if(!MP.on)return "";return "<br><small class='mpl'>"+mpLights().map(function(l){return ["🟢","🟡","🔴"][l.s]+" "+esc(l.name)+(l.w?" ("+l.w+")":"")}).join(" · ")+"</small>"}

/* ---------- every frame ---------- */
function mpTick(dt){if(!MP.on)return;peersTick(dt);if(!MP.ready||!CO)return;
 MP.posT-=dt;if(MP.posT<=0){var f=drv>=0?CO.fleet[drv]:null,m={t:"p",x:+pl.position.x.toFixed(2),z:+pl.position.z.toFixed(2),r:+pl.rotation.y.toFixed(2),d:drv,rd:RIDE>=0?1:0,h:f?+f.h.toFixed(2):0,lk:lookStr(),tt:f?f.t:"",pc:f?f.paint:0,sk:f&&isCar(f.t)?carLook(f):f&&skidOK(f.t)?(skidOf(f)||"none"):""},s=JSON.stringify(m);
  if(s!==MP.lastPos||MP.posT<-2){mpSend(m);MP.lastPos=s;MP.posT=.16}else MP.posT=Math.max(MP.posT,-2.1)}
 if(coopHost()){MP.snapT-=dt;if((MP.dirty&&MP.snapT<3)||MP.snapT<=0){MP.dirty=false;MP.snapT=4;if(Object.keys(MP.peers).length)mpSend({t:"snap",co:shared(CO)})}}
 if(coopGuest()){MP.snapT-=dt;if(MP.snapT<=0){MP.snapT=8;mpSend({t:"pers",to:mpHostId(),pers:persOf(CO)})}if(CO.t>WORKEND)CO.t=WORKEND}
 MP.bkT=(MP.bkT==null?20:MP.bkT)-dt;if(MP.bkT<=0||MP.bkDay!==CO.day){MP.bkT=60;MP.bkDay=CO.day;mpBackup()}
 if(MP.mode==="versus"){MP.claimT=(MP.claimT||0)-dt;if(MP.claimT<=0){MP.claimT=5;mpClaimSend()}}}
/* big moments the host shares with everyone in co-op */
function mpNews(s,sfx){if(coopHost()&&!MP.exec)mpSend({t:"news",s:s,sfx:sfx})}

