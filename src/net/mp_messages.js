/* Messages between phones (split from mp.js, loads after it) */
/* ---------- messages ---------- */
function mpMsg(m){
 if(m.t==="info"){MP.info=m.info;MP.me=m.you;MP.peers={};m.players.forEach(function(p){if(p.id!==MP.me.id)addPeer(p)});MP.hostOn=MP.me.host||!!MP.peers[mpHostId()];
  if(coopGuest()){if(MP.hostOn)mpSend({t:"hello",to:mpHostId(),old:oldPid()});else if(!MP.ready)mpWait()}
  if(MP.ready&&MP.mode==="versus")mpClaimSend();if(MP.needLoad){MP.needLoad=false;mpSend({t:"load"});MP.loadT=setTimeout(function(){mpLoaded(null)},8000)}return}
 if(m.t==="join"){addPeer(m.p);toast("👋 "+m.p.name+" joined");if(m.p.id===mpHostId()){MP.hostOn=true;if(coopGuest())mpSend({t:"hello",to:mpHostId(),old:oldPid()})}
  if(coopHost())MP.dirty=true;if(MP.mode==="versus")mpClaimSend();MP.posT=0;return}
 /* a player who reconnects gets a "join" for the new connection, and the server's "leave" for the old one can arrive after it:
    only let someone go if nothing more comes from them for a few seconds */
 if(m.t==="leave"){var p=MP.peers[m.id];if(p){p.gone=Date.now();setTimeout(function(){var q=MP.peers[m.id];if(q&&q.gone&&Date.now()-q.gone>=3500)mpGone(m.id)},3600)}else if(m.id===mpHostId())mpGone(m.id);return}
 if(m.from&&MP.peers[m.from]){MP.peers[m.from].gone=0;MP.peers[m.from].heard=Date.now()}
 if(m.t==="p"){var q=MP.peers[m.from];if(q)peerPos(q,m);return}
 if(m.t==="claim"){MP.claims[m.from]=m.lots||[];MP.score[m.from]=m.s;if(typeof mpSettle==="function")mpSettle(m.from,m);return}
 if(m.t==="saved"){clearTimeout(MP.loadT);mpLoaded(m.data);return}
 if(m.t==="stored"){MP.bkOK=Date.now();return}
 if(m.t==="chat"){var q2=MP.peers[m.from];toast("💬 <b>"+(q2?q2.name:"?")+":</b> "+String(m.s).replace(/</g,"&lt;"));return}
 /* co-op, host side */
 if(coopHost()){
  if(m.t==="hello"){CO.party=CO.party||{};if(!CO.party[m.from]&&m.old&&CO.party[m.old]){CO.party[m.from]=CO.party[m.old];delete CO.party[m.old]}var pr=CO.party[m.from];if(!pr){pr=starterPers();CO.party[m.from]=pr}pr.name=(MP.peers[m.from]||{}).name;
   mpSend({t:"snap",to:m.from,full:1,co:shared(CO),pers:persOf(pr)});return}
  if(m.t==="call"){mpExec(m);return}
  if(m.t==="pers"){CO.party=CO.party||{};var pp=CO.party[m.from]||{};PERS.forEach(function(k){if(k in m.pers)pp[k]=m.pers[k]});pp.name=(MP.peers[m.from]||{}).name;CO.party[m.from]=pp;return}}
 /* co-op, guest side */
 if(coopGuest()){
  if(m.t==="snap"){mpApply(m);return}
  if(m.t==="ret"){var w=MP.waiting[m.rid];delete MP.waiting[m.rid];if(m.pers)PERS.forEach(function(k){if(k in m.pers&&k!=="pp"&&k!=="tut"&&k!=="_tutT")CO[k]=m.pers[k]});
   (m.toasts||[]).forEach(function(s){if(s.indexOf("✅")!==0)toast(s)});if(m.sfx)SFX.play(m.sfx);resizeInv();rebar();if(mode==="menu"&&!MG&&w)menu(tab);return}
  if(m.t==="news"){toast(m.s);if(m.sfx)SFX.play(m.sfx);return}}}

