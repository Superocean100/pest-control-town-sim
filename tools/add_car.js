/* node tools/add_car.js <car.json> [--write]
   Checks a custom car (stock and with every body kit) against the format, stat and car hauler rules, by rolling it up the
   ramp step by step. With --write it saves beta/src/data/<id>.js and adds it to beta/index.html. */
const fs=require('fs'),path=require('path');const [,,file,wr]=process.argv;const c=JSON.parse(fs.readFileSync(file,'utf8')),bad=[],note=[];
const need=(ok,m)=>{if(!ok)bad.push(m)};
/* points of a part in car space */
function pts(p){const o=[];if(p.s==='box')for(const a of[-1,1])for(const b of[-1,1])for(const d of[-1,1])o.push([a*p.w/2,b*p.h/2,d*p.d/2]);
 else for(let i=0;i<24;i++)for(const e of[-1,1]){const u=Math.cos(i*Math.PI/12)*p.r,v=Math.sin(i*Math.PI/12)*p.r,l=e*p.len/2;o.push(p.axis==='x'?[l,u,v]:p.axis==='y'?[u,l,v]:[u,v,l])}
 const [X,Y,Z]=[p.rx||0,p.ry||0,p.rz||0],r=([x,y,z])=>{let t;/* three.js XYZ = Rx*Ry*Rz */t=x*Math.cos(Z)-y*Math.sin(Z);y=x*Math.sin(Z)+y*Math.cos(Z);x=t;t=x*Math.cos(Y)+z*Math.sin(Y);z=-x*Math.sin(Y)+z*Math.cos(Y);x=t;t=y*Math.cos(X)-z*Math.sin(X);z=y*Math.sin(X)+z*Math.cos(X);y=t;return[x+p.x,y+p.y,z+p.z]};
 return o.map(r)}
/* extra points along the bottom so a long flat part can't hide a hit between its corners */
function dense(p){const q=pts(p);if(p.s!=='box')return q;const o=q.slice();for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(const t of[.25,.5,.75])o.push(q[i].map((v,k)=>v+(q[j][k]-v)*t));return o}
const RS=.42,RL=1.7,RZ=RL*Math.cos(RS),RY=RL*Math.sin(RS);const surf=z=>z<0?0:z<RZ?z*Math.tan(RS):RY;
/* wheels.camber: parts are stored upright; the game tilts each wheel in at the top by this much */
const rideY=w=>w.camber?w.r*Math.cos(w.camber)+w.width/2*Math.sin(w.camber):w.r;
function lean(v,p,W){if(!W.camber||!/^wheel_/.test(p.tag))return v;const q=Math.sign(p.x)*W.camber,c=Math.cos(q),s=Math.sin(q);return v.map(a=>{const x=a[0]-p.x,y=a[1]-p.y;return[x*c-y*s+p.x,x*s+y*c+p.y,a[2]]})}
function variant(name,parts,K,wt){const W=K.wheels,S=K.size,tag=x=>/^wheel_/.test(x.tag),lp=p=>lean(pts(p),p,W),all=parts.flatMap(lp),mx=k=>Math.max(...all.map(p=>p[k])),mn=k=>Math.min(...all.map(p=>p[k]));const n=m=>name+': '+m;
 const L=mx(2)-mn(2),w=mx(0)-mn(0),H=mx(1);const lim=name==='stock'?250:350,ry=rideY(W);need(parts.length<=lim,n(parts.length+' parts, '+lim+' allowed'));need(!W.camber||W.camber>0&&W.camber<=.12,n('camber '+W.camber));need(L<=5.2,n('length '+L.toFixed(2)));need(w>=1.7&&w<=2.15,n('width '+w.toFixed(2)));need(H<=1.9,n('height '+H.toFixed(2)));need(mn(1)>-.011,n('something is under the ground '+mn(1).toFixed(3)));
 need(Math.abs(L-S.L)<.08&&Math.abs(w-S.W)<.08&&Math.abs(H-S.H)<.08,n(`size says ${S.L}x${S.W}x${S.H}, parts give ${L.toFixed(2)}x${w.toFixed(2)}x${H.toFixed(2)}`));
 for(const t of['wheel_fl','wheel_fr','wheel_rl','wheel_rr']){const q=parts.filter(p=>p.tag===t);need(q.length,n('no '+t));const x=q.flatMap(lp).map(p=>Math.abs(p[0]));need(Math.min(...x)>=.559&&Math.max(...x)<=1.161,n(t+' off the hauler track: '+Math.min(...x).toFixed(3)+' to '+Math.max(...x).toFixed(3)))}
 need(W.r>=.3&&W.r<=.42&&W.width<=.3&&W.x>=.74&&W.x<=.98,n('wheel size or place'));need(wt>=1800&&wt<=6500,n('weight '+wt));
 /* up the ramp: the front and rear tires follow the surface, everything else must clear it */
 const wb=W.frontZ-W.rearZ,body=parts.filter(p=>!tag(p)).flatMap(p=>dense(p).map(q=>[q,p.tag])).filter(q=>Math.abs(q[0][0])>.5&&Math.abs(q[0][0])<1.23||Math.abs(q[0][0])<=.5&&q[0][1]<.5);
 const axle=z=>{let y=-9;for(let a=-1.2;a<=1.2;a+=.05){y=Math.max(y,surf(z+W.r*Math.sin(a))+W.r*Math.cos(a))}return y};let worst=[9,''];
 for(let zf=-1;zf<RZ+7;zf+=.05){let zr=zf-wb,yf=axle(zf),yr=axle(zr);for(let k=0;k<3;k++){const pt=Math.atan2(yf-yr,wb);zr=zf-wb*Math.cos(pt);yr=axle(zr)}const pt=Math.atan2(yf-yr,Math.sqrt(Math.max(.01,wb*wb-(yf-yr)**2)));
  for(const [p,t] of body){const dz=p[2]-W.rearZ,dy=p[1]-ry,z=zr+dz*Math.cos(pt)-dy*Math.sin(pt),y=yr+dz*Math.sin(pt)+dy*Math.cos(pt),gap=y-surf(z);if(gap<worst[0])worst=[gap,t]}}
 need(worst[0]>0,n('hits the ramp ('+worst[1]+' by '+(-worst[0]).toFixed(3)+' m)'));note.push(n(`${parts.length} parts, ${L.toFixed(2)} x ${w.toFixed(2)} x ${H.toFixed(2)} m, ramp clearance ${(worst[0]*100).toFixed(1)} cm (${worst[1]})`))}
need(/^car_[a-z0-9_]+$/.test(c.id),'id');need(c.price>=3e6&&c.price<=15e6,'price '+c.price);need(c.level>=45&&c.level<=60,'level '+c.level);need(c.topSpeed>=16&&c.topSpeed<=26,'top speed');
for(const k of['grip','accel','brake','drift'])need(c.handling[k]>=.7&&c.handling[k]<=1.4,'handling '+k);const E=c.engine,tq=r=>{const T=E.torqueCurve;for(let i=1;i<T.length;i++)if(r<=T[i][0])return T[i-1][1]+(T[i][1]-T[i-1][1])*(r-T[i-1][0])/(T[i][0]-T[i-1][0]);return T[T.length-1][1]};
need(Math.abs(tq(E.hpRpm)*E.hpRpm/5252-E.hp)<=3,`hp says ${E.hp}, torque curve gives ${(tq(E.hpRpm)*E.hpRpm/5252).toFixed(0)}`);need(c.gearbox.gears.length>=3,'gears');
variant('stock',c.parts,c,c.weightLb);
for(const k of c.kits||[]){const keep=c.parts.filter(p=>!k.removes.includes(p.tag)).concat(k.parts);variant(k.id,keep,k,c.weightLb+(k.weightAdd||0));for(const q in k.handling)need(k.handling[q]>=.95&&k.handling[q]<=1.08,k.id+' handling '+q);need(k.price>=c.price*.049&&k.price<=c.price*.201,k.id+' price')}
console.log(c.name+' v'+c.version+'\n  '+note.join('\n  '));console.log(bad.length?'FAIL\n  '+bad.join('\n  '):'PASS: every rule, stock and '+(c.kits||[]).length+' kits');
if(bad.length)process.exit(1);
if(wr==='--write'){const B=path.join(__dirname,'..','beta');const row=p=>[p.tag,p.c,p.s==='cyl'?['cyl',p.r,p.len,p.axis]:[p.w,p.h,p.d],p.x,p.y,p.z,p.rx||0,p.ry||0,p.rz||0].flat();const pack=o=>JSON.stringify(o).replace(/"([a-zA-Z_]\w*)":/g,'$1:');
 const o=JSON.parse(JSON.stringify(c));delete o.notes;o.parts=c.parts.map(row);(o.kits||[]).forEach((k,i)=>k.parts=c.kits[i].parts.map(row));
 fs.writeFileSync(path.join(B,'src/data',c.id+'.js'),`/* ${c.name} v${c.version}. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. */\naddCar(${pack(o)});\n`);
 const h=path.join(B,'index.html');let s=fs.readFileSync(h,'utf8'),t=`<script src="src/data/${c.id}.js"></script>`;if(!s.includes(t)){const a='<script src="src/data/carbase.js"></script>';if(!s.includes(a)){console.log('index.html has no carbase.js line');process.exit(1)}const i=Math.max(s.lastIndexOf('<script src="src/data/car_'),-1);if(i<0)s=s.replace(a,a+t);else{const e=s.indexOf('</script>',i)+9;s=s.slice(0,e)+t+s.slice(e)}fs.writeFileSync(h,s)}
 console.log('written to beta/src/data/'+c.id+'.js')}
