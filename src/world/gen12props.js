/* World version 12: more businesses, public buildings and farms, with real business rooms and furniture.
   Every one of these (and the older businesses) gets a fresh layout per lot: its size, room order and furniture are rolled
   from the chunk's seeded random numbers, so no two are quite alike but each rebuilds the same way every time.
   Versions 1-11 never pick these properties and keep their old room names. */

/* ---------- furniture pieces for businesses ---------- */
(function(){var F=FURN,SS=0xc8ccd0,DK=0x3a3a40;
 F.booth=function(c){return{w:1.8,d:1.6,p:[[0,-.55,1.8,.45,.5,c.f,0],[0,-.75,1.8,.6,.12,c.f,.45],[0,.55,1.8,.45,.5,c.f,0],[0,.75,1.8,.6,.12,c.f,.45],[0,0,1.5,.05,.6,0xd8d4c8,.72],[0,0,.15,.72,.15,0x555555,0]]}};
 F.cafe=function(c){return{w:1.5,d:.8,p:[[0,0,.7,.05,.7,c.w,.72],[0,0,.1,.72,.1,0x444444,0],[-.58,0,.38,.45,.38,c.f,0],[.58,0,.38,.45,.38,c.f,0]]}};
 F.register=function(c){return{w:1.6,d:.7,p:[[0,0,1.6,.95,.7,c.w,0],[0,0,1.64,.05,.74,0xd8d4c8,.95],[.35,0,.45,.3,.4,0x333333,1],[.35,-.1,.4,.25,.05,0x40e0d0,1.3]]}};
 F.display=function(c){return{w:1.6,d:.7,p:[[0,0,1.6,.85,.7,c.w,0],[0,0,1.58,.45,.68,0xbfe6f0,.85],[-.4,0,.3,.12,.3,0xe0b070,.9],[.3,0,.3,.12,.3,0xd06a8a,.9]]}};
 F.rack=function(c){var p=[[0,0,1.8,1.7,.55,c.m,0]];[.2,.75,1.3].forEach(function(y,i){p.push([0,.02,1.7,.3,.45,[0xd05050,0x4a8ad0,0xe0b030,0x50a050][(i+c.w)%4],y])});return{w:1.8,d:.6,p:p}};
 F.cooler=function(){return{w:1.4,d:.75,p:[[0,0,1.4,2,.75,0xd8dcdf,0],[0,.37,1.3,1.6,.02,0xa8d8f0,.25]]}};
 F.espresso=function(c){return{w:1.6,d:.65,p:[[0,0,1.6,.9,.65,c.w,0],[0,0,1.64,.05,.69,0x2a2a2a,.9],[-.35,0,.55,.45,.45,SS,.95],[.4,0,.3,.35,.3,0x6a4a2a,.95]]}};
 F.oven=function(){return{w:1.4,d:1,p:[[0,0,1.4,1.5,1,SS,0],[0,.5,1.2,.4,.02,0x222222,.5],[0,.5,1.2,.4,.02,0x222222,1]]}};
 F.styling=function(c){return{w:.9,d:.9,p:[[0,0,.3,.45,.3,0x333333,0],[0,0,.7,.15,.6,c.f,.45],[0,-.3,.7,.6,.12,c.f,.55],[0,-.42,.8,1,.04,0xcfe6ef,.9]]}};
 F.exam=function(){return{w:1,d:2,p:[[0,0,.8,.7,1.9,0xd8d8d8,0],[0,0,.75,.1,1.85,0x5a8ac8,.7],[0,-.8,.75,.3,.3,0x5a8ac8,.8]]}};
 F.kennel=function(){return{w:1.6,d:.8,p:[[0,0,1.6,.8,.8,0x9aa0a8,0],[0,0,1.6,.8,.8,0x9aa0a8,.85],[-.4,.38,.6,.6,.02,0x333333,.1],[.4,.38,.6,.6,.02,0x333333,.95]]}};
 F.teller=function(c){return{w:2.2,d:.7,p:[[0,0,2.2,1.05,.7,c.w,0],[0,.3,2.2,.8,.04,0xcfe6ef,1.05],[0,0,2.24,.05,.74,0xd8d4c8,1.05]]}};
 F.safe=function(){return{w:.9,d:.9,p:[[0,0,.9,1.3,.9,0x4a4f58,0],[.2,.46,.15,.15,.02,0xd0c080,.65]]}};
 F.lane=function(){return{w:0,d:0,flat:1,p:[[0,0,1.6,.03,6,0xd8b070,0]]}};
 F.seats=function(){var p=[];for(var i=-1;i<=1;i++){p.push([i*.7,0,.6,.45,.6,0x8a1a2a,0]);p.push([i*.7,-.28,.6,.5,.1,0x8a1a2a,.45])}return{w:2.2,d:.7,p:p}};
 F.screen=function(){return{w:2.4,d:.25,p:[[0,0,2.4,.1,.2,DK,0],[0,0,2.4,1.5,.08,0xf4f4f4,.6]]}};
 F.pew=function(c){return{w:2,d:.6,p:[[0,.05,2,.45,.45,c.w,0],[0,-.22,2,.55,.1,c.w,.45]]}};
 F.tank=function(){return{w:1,d:1,p:[[0,0,.9,1.9,.9,SS,.3],[0,0,.3,.3,.3,0x777777,0],[0,0,.5,.15,.5,0xb0b4b8,2.2]]}};
 F.workbench=function(c){return{w:1.8,d:.7,p:[[0,0,1.8,.9,.7,c.w,0],[-.6,0,.25,.2,.2,0x555555,.9],[.3,-.25,1,.6,.05,0x8a8f99,.95]]}};
 F.pallet=function(){return{w:2,d:1,p:[[-.95,0,.1,2.4,1,0xe07020,0],[.95,0,.1,2.4,1,0xe07020,0],[0,0,1.9,.08,1,0x2a5aa0,.8],[0,0,1.9,.08,1,0x2a5aa0,1.6],[0,0,1.6,.6,.8,0xc8a870,.9],[0,0,1.6,.6,.8,0xc8a870,.1]]}};
 F.bin=function(){return{w:1,d:.8,p:[[0,0,1,.9,.8,0x2a6aa0,0],[0,0,1.02,.06,.82,0x1a4a7a,.9]]}};
 F.lockers=function(){return{w:1.4,d:.45,p:[[0,0,1.4,1.85,.45,0x6a7a8a,0],[-.35,.23,.02,1.7,.02,0x333333,.05],[.35,.23,.02,1.7,.02,0x333333,.05]]}};
 F.sink=function(){return{w:.8,d:.6,p:[[0,0,.8,.85,.6,SS,0],[0,-.25,.1,.3,.1,0x999999,.85]]}};
 F.stall=function(c){return{w:2,d:1.4,p:[[-.98,0,.08,1.3,1.4,c.w,0],[.98,0,.08,1.3,1.4,c.w,0],[0,-.66,2,1.3,.08,c.w,0],[0,-.45,.8,.3,.35,0x8a6a3a,0],[0,.1,1.6,.05,1,0xd8c070,0]]}};
 F.hay=function(){return{w:1.4,d:.9,p:[[0,0,1.2,.45,.6,0xd8c070,0],[0,0,1.2,.45,.6,0xd0b860,.45]]}};
 F.cage=function(){return{w:2,d:.9,p:[[0,0,2,.9,.9,0x9aa0a8,.1],[0,0,2,.9,.9,0x9aa0a8,1.05],[0,.46,1.9,.05,.05,0xe0c060,.15]]}};
 F.casket=function(){return{w:2,d:.8,p:[[0,0,.6,.7,.6,0x555555,0],[0,0,2,.5,.7,0x6a3a2a,.7]]}};
 F.hoist=function(){return{w:2.2,d:1.2,p:[[-1,0,.2,2.2,.2,0xc03030,0],[1,0,.2,2.2,.2,0xc03030,0],[0,0,2,.15,.6,0x555555,1.2]]}};
 F.bookcase=function(c){var p=[[0,0,1.6,2,.4,c.w,0]];[.35,.85,1.35].forEach(function(y,i){p.push([0,.02,1.5,.35,.3,[0x7a3a3a,0x2a4a6a,0x4a6a3a][i],y])});return{w:1.6,d:.45,p:p}};
 F.crate=function(){return{w:1.6,d:.9,p:[[-.4,0,.75,.6,.8,0xa88050,0],[.4,0,.75,.6,.8,0xb89060,0],[0,0,.75,.6,.8,0xa88050,.6]]}};
 F.vend=function(){return{w:.9,d:.8,p:[[0,0,.9,1.8,.8,0xc03030,0],[0,.4,.6,1,.02,0xcfe6ef,.6]]}};
})();

