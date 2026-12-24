/* invariants checked inside the page: money/rep not NaN, stock not negative, no duplicate ids */
module.exports=function(){const bad=[];if(typeof CO==='undefined'||!CO||mode==='title')return bad;
 const num=(v,n)=>{if(typeof v!=='number'||!isFinite(v))bad.push(n+'='+v)};num(CO.money,'money');num(CO.rep,'rep');num(CO.day,'day');num(CO.t,'t');num(CO.xp,'xp');
 const walk=(o,path,d)=>{if(d>6||!o||typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='number'&&(isNaN(v)||!isFinite(v)))bad.push(path+'.'+k+'=NaN');else if(k==='u'&&typeof v==='number'&&v<0)bad.push(path+'.u<0 '+v);else if(typeof v==='object')walk(v,path+'.'+k,d+1)}};
 walk(CO.inv,'inv',0);walk(CO.fleet,'fleet',0);walk(CO.staff,'staff',0);walk(CO.stats,'stats',0);walk(CO.cust,'cust',0);
 const ids={};(CO.cust||[]).forEach(c=>{if(c.id!=null){if(ids[c.id])bad.push('dup cust '+c.id);ids[c.id]=1}});
 const sid={};(CO.staff||[]).forEach(s=>{if(s.id!=null){if(sid[s.id])bad.push('dup staff '+s.id);sid[s.id]=1}});
 const nl={};(CO.cust||[]).forEach(c=>{const k=c.lot+'|'+c.name+'|'+(c.unit||'');if(nl[k])bad.push('dup cust lot '+k);nl[k]=1});
 if(typeof pl!=='undefined'&&pl&&pl.position&&(isNaN(pl.position.x)||isNaN(pl.position.z)))bad.push('player pos NaN');
 return bad}
