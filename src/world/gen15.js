/* World version 15: all four truck brands turn up evenly.
   Before this, roadside stops and hamlets could only get the main or Tokara dealer. Now, wherever a dealer is placed,
   its brand is picked evenly from the four, from the seed and the chunk's position, so it's the same in any order.
   All four dealers are the same size, so nothing else about the spot changes. */
var G15ON=false,GA15=g9Apply;g9Apply=function(g){GA15(g);G15ON=g>=15};
var DLR15=["dealer","dealer2","dealer3","dealer4"];
var CSH15=chunkShop;chunkShop=function(cx,cz){var r=CSH15(cx,cz);return G15ON&&DLR15.indexOf(r)>=0?DLR15[Math.floor(h2(cx,cz,wsd()+1499)*4)]:r};
