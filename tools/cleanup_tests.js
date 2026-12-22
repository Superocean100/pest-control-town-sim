/* Delete what the automated tests made: qa_ accounts (and their cloud saves), "QA test" invite codes, and bug reports from qa_ accounts.
   node cleanup.js            normal cleanup after every test batch
   node cleanup.js --legacy   one-time: also the old z…/testuser_ test accounts and old test code labels   */
const fs=require('fs');const t=fs.readFileSync('/home/user/pest-control-town-sim/KEYS-PRIVATE.txt','utf8');const K=t.match(/Admin key \(opens the admin page\): (\S+)/)[1];
const M='https://pest-control-mp.pest-control-mp.workers.dev/api/admin/';const LEG=process.argv.includes('--legacy');const KEEP=new Set(['superocean100']);
const api=(p,b)=>fetch(M+p,{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Key':K},body:JSON.stringify(b||{})}).then(r=>r.json());
const testUser=u=>!KEEP.has(u)&&(/^qa_/.test(u)||(LEG&&/^(z[a-z]{1,6}[a-z0-9]{2,10}|z[a-z]{1,3}_[a-z0-9]+|testuser_\d+)$/.test(u)));
const testCode=c=>c.code!=='70455'&&c.code!=='89515'&&c.code!=='84491'&&(/^QA test/.test(c.label||'')||(LEG&&(/^(Tester |Test \(Claude\)|cancel me)/.test(c.label||'')||(c.label==='Owner'&&!c.usedBy))));
(async()=>{const j=await api('list');let u=0,c=0,r=0,s=0;
 for(const x of j.users)if(testUser(x.u)){const o=await api('user/del',{u:x.u});if(o.ok){u++;s+=o.saves||0}}
 for(const x of j.codes)if(testCode(x)){const o=await api('code/del',{code:x.code});if(o.ok)c++}
 let more=true;while(more){const k=await api('list');const rs=k.reports.filter(x=>testUser(x.u)||/^qa_/.test(x.u||''));more=false;for(const x of rs){await api('report/del',{id:x.id});r++;more=rs.length>=1&&r<2000}if(!rs.length)more=false}
 const a=await api('list');console.log(JSON.stringify({deleted:{accounts:u,cloudSaves:s,codes:c,reports:r},left:{accounts:a.users.map(x=>x.u),codes:a.codes.map(x=>x.code+' '+x.label+(x.revoked?' (cancelled)':x.usedBy?' (used by '+x.usedBy+')':' (unused)')),reports:a.reports.length}}))})();
