/* The snowy look (split from snow.js, loads after it) */
/* ---------- the snowy look ---------- */
var SNOWP=null,SNOWG=null,WLOOK=null;
function snowFx(dt){var w=season()===3;if(w!==WLOOK){WLOOK=w;winterLook(w)}
 var fall=w&&(CO.snowIn>0)&&OPT.fx!==0;if(!SNOWP&&fall){var n=700,g=new T.BufferGeometry(),a=new Float32Array(n*3);for(var i=0;i<n*3;i+=3){a[i]=(Math.random()-.5)*60;a[i+1]=Math.random()*24;a[i+2]=(Math.random()-.5)*60}
  g.setAttribute("position",new T.BufferAttribute(a,3));SNOWP=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:.85,depthWrite:false}));sc.add(SNOWP)}
 if(!SNOWP)return;SNOWP.visible=fall;if(!fall)return;var me=npcMe(),p=SNOWP.geometry.attributes.position,a2=p.array,sp=1.4+Math.min(CO.snowIn,12)*.12;SNOWP.position.set(me.x,0,me.z);
 for(var i=0;i<a2.length;i+=3){a2[i+1]-=sp*dt;a2[i]+=Math.sin(a2[i+1]+i)*.3*dt;if(a2[i+1]<0){a2[i+1]=24;a2[i]=(Math.random()-.5)*60;a2[i+2]=(Math.random()-.5)*60}}p.needsUpdate=true}
function winterLook(on){if(MC[0x5f9e4a])MC[0x5f9e4a].color.setHex(on?0xe6ecf0:0x5f9e4a);
 if(SNOWG){ROOT.remove(SNOWG);SNOWG=null}
 if(on&&typeof BLOCKS!=="undefined"){SNOWG=new T.Group();var m=new T.MeshLambertMaterial({color:0xeef2f5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});BLOCKS.forEach(function(b){var q=new T.Mesh(BG,m);q.scale.set(b.x1-b.x0+3,.02,b.z1-b.z0+3);q.position.set((b.x0+b.x1)/2,.05,(b.z0+b.z1)/2);SNOWG.add(q)});ROOT.add(SNOWG)}
 updateLawns();for(var k in CHK){if(CHK[k].g)chunkDrop(CHK[k])}}
function updateSnowLawn(m){if(season()===3)m.material.color.setHex(0xf2f5f8)}

