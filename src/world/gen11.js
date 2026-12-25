/* b-1.0, world version 11 (new worlds only; versions 1-10 are untouched).
   Roads built like real ones, in three levels: curved 4-lane highways linking neighbouring towns, winding
   country roads between them, and town streets with traffic lights and one-way pairs downtown.
   Highways have bridges with guardrails over water, streetlights near towns, green exit signs, and rest
   areas and weigh stations you can service. Everything comes from the seed and position only.
   Traffic (for every endless world, since traffic isn't land): cars appear on the roads near you, out at
   the edge of your view distance, and disappear once they're out of sight. */
var G11ON=false,HWC={},HWSEG={};
var GA11=g9Apply;g9Apply=function(g){GA11(g);G11ON=g>=11};
var BT11=buildTown;buildTown=function(seed,opt){HWC={};HWSEG={};SIGL=[];return BT11(seed,opt)};

