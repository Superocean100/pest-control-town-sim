/* Mulch: bags you spread by hand on mulch beds when a client asks for it (src/game/mulch.js). dur = days it keeps looking fresh and holds weeds
   back. One 2 cubic foot bag tops up about 24 square feet, an inch deep. */
FORMS.mulch={n:"2 cu ft bag",size:100,r:20,fx:"gran",hands:2,stack:4,e:"🟤",how:"Spread by hand (2 hands)"};FORMKG.mulch=16;
AISLES.mulch="Mulch";
P("MUH","Forest Floor hardwood mulch","Shredded hardwood bark","mulch","mow",1,6,"mulch",{mulch:3},{c:0x4a2c18,mulch:1,dur:45});
P("MUS","Longneedle pine straw","Longleaf pine needles","mulch","mow",1,7,"mulch",{mulch:2.6},{c:0xa8683a,mulch:1,dur:30});
P("MUK","Midnight black mulch","Black-dyed wood chips","mulch","mow",1,8,"mulch",{mulch:3},{c:0x221d1a,mulch:1,dur:60});
P("MUR","Barnwood red mulch","Red-dyed wood chips","mulch","mow",2,8,"mulch",{mulch:3},{c:0x8a2e1e,mulch:1,dur:60});
P("MUC","Cedar shreds","Western red cedar","mulch","mow",2,10,"mulch",{mulch:3},{c:0x9a5a34,mulch:1,dur:50});
P("MUN","Pine bark nuggets","Pine bark","mulch","mow",3,11,"mulch",{mulch:2.8},{c:0x6a3c22,mulch:1,dur:75});
P("MUB","Forever rubber mulch","Recycled rubber","mulch","mow",4,24,"mulch",{mulch:3.2},{c:0x3a2f2c,mulch:1,dur:150});
PE.mulch={n:"Spread fresh mulch",e:"🟤",c:0x8a5a34,k:"task",svc:"mow",task:"mulch",ok:{},t:"Hold a bag of mulch, walk along the bed and spread it until the whole bed is covered."};PEK.push("mulch");
TASKW.mulch="bag of mulch";PK=Object.keys(PRs);PK.forEach(function(k){if(PRs[k].mulch)PE.mulch.ok[k]=PRs[k].ok.mulch});
