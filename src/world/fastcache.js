/* Speed only, no change to what any world version generates: a numeric front cache for the town lookup.
   twCell is asked up to 100 million times while a world is built; its own cache builds a "x,z" text key each time.
   This keeps the finished answer per cell in a Map keyed by number, cleared whenever the world's own cache is reset.
   A cell that is still being worked out (asked again from inside its own calculation) is passed straight through. */
var FTW=new Map(),FTWref=null,FTWin=new Set(),FTWf=twCell;
twCell=function(gx,gz){if(TWC!==FTWref){FTWref=TWC;FTW.clear();FTWin.clear()}
 var k=gx*2097152+gz;var v=FTW.get(k);if(v!==undefined)return v;
 if(FTWin.has(k))return FTWf(gx,gz);
 FTWin.add(k);try{v=FTWf(gx,gz)}finally{FTWin.delete(k)}
 if(TWC===FTWref)FTW.set(k,v);return v};
/* the same for the highway between two neighbouring settlements */
var FHW=new Map(),FHWref=null,FHWin=new Set(),FHWf=hwEdge;
hwEdge=function(gx,gz,dir){if(HWC!==FHWref){FHWref=HWC;FHW.clear();FHWin.clear()}
 var k=(gx*2097152+gz)*2+(dir?1:0);var v=FHW.get(k);if(v!==undefined)return v;
 if(FHWin.has(k))return FHWf(gx,gz,dir);
 FHWin.add(k);try{v=FHWf(gx,gz,dir)}finally{FHWin.delete(k)}
 if(HWC===FHWref)FHW.set(k,v);return v};
