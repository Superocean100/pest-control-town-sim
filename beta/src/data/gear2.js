/* more work clothes, hand tools, rigs and truck upgrades.
   Clothing: pk pockets, hot hotbar slots, spd walking speed, sat extra customer happiness per job, light a light at night, look inspect distance,
   ut = faster work: a list of {p:"pest names", s:"services", f:"product types", m:.3}. Work clothes under a "look" still count. */
function W2(k,o){CLOTH[k]=o}
/* shirts */
W2("fieldsh",{s:"top",n:"Field shirt",e:"👔",pk:3,price:65,c:0x7a8a9a,lvl:5,d:"3 button pockets.",k:function(D){D.t(.2,.16,.03,0x6a7a8a,-.17,1.42,.21);D.t(.2,.16,.03,0x6a7a8a,.17,1.42,.21);D.t(.4,.07,.44,0x6a7a8a,0,1.64,0)}});
W2("rainj",{s:"top",n:"Rain jacket",e:"🧥",pk:4,price:110,c:0xe0b820,lvl:11,d:"4 pockets. Outdoor and lawn work 8% faster.",ut:[{s:"outdoor lawn",m:.08}],k:function(D){D.t(.56,.2,.24,0xc8a418,0,1.64,-.14);D.t(.04,.88,.02,0x555555,0,1.2,.21);D.t(.72,.05,.42,0xd8d8d8,0,1.05,0)}});
W2("cool",{s:"top",n:"Cooling vest",e:"🧊",pk:4,price:160,c:0x5ab0d8,lvl:15,spd:.06,d:"4 pockets. Walk 6% faster.",k:function(D){D.t(.74,.62,.44,0x4a9ac0,0,1.3,0);[-.2,0,.2].forEach(function(x){D.t(.12,.4,.03,0xd8f0fa,x,1.3,.225)})}});
W2("hivis2",{s:"top",n:"Hi-vis pro vest",e:"🦺",pk:6,price:210,c:0xff7a20,lvl:20,sat:3,d:"6 pockets. Customers like it: +3 satisfaction per job.",k:function(D){D.t(.74,.66,.44,0xff7a20,0,1.28,0);D.t(.75,.07,.45,0xe8f0a0,0,1.1,0);D.t(.75,.07,.45,0xe8f0a0,0,1.4,0);D.t(.07,.66,.45,0xe8f0a0,-.22,1.28,0);D.t(.07,.66,.45,0xe8f0a0,.22,1.28,0)}});
W2("wildj",{s:"top",n:"Bite-proof jacket",e:"🧥",pk:5,price:280,c:0x5a4030,lvl:28,d:"5 pockets. Wildlife and rodent jobs 20% faster.",ut:[{s:"wild rodent",m:.2}],k:function(D){D.t(.76,.9,.46,0x5a4030,0,1.2,0);D.t(.14,.5,.03,0x3a2a20,-.28,1.3,.23);D.t(.14,.5,.03,0x3a2a20,.28,1.3,.23);D.t(.04,.88,.03,0xc0c0c8,0,1.2,.23)}});
W2("workj",{s:"top",n:"Insulated work jacket",e:"🧥",pk:6,price:320,c:0x9a6a34,lvl:33,d:"6 pockets. Snow and ice work 20% faster.",ut:[{s:"snow",m:.2}],k:function(D){D.t(.8,.92,.5,0x9a6a34,0,1.2,0);D.t(.6,.12,.5,0x4a3420,0,1.66,0);D.t(.04,.88,.02,0xd8b060,0,1.2,.26);D.t(.22,.2,.03,0x86592a,-.2,1.0,.26);D.t(.22,.2,.03,0x86592a,.2,1.0,.26)}});
W2("tacv",{s:"top",n:"Tactical tool vest",e:"🦺",pk:8,price:420,c:0x3a4030,lvl:38,d:"8 pockets.",k:function(D){D.t(.76,.7,.46,0x3a4030,0,1.26,0);[-.2,0,.2].forEach(function(x){D.t(.15,.18,.08,0x4a5240,x,1.12,.25);D.t(.15,.12,.06,0x4a5240,x,1.42,.24)})}});
W2("survey",{s:"top",n:"Surveyor vest",e:"🦺",pk:10,price:620,c:0xd84a30,lvl:47,sat:3,d:"10 pockets. +3 satisfaction per job.",k:function(D){D.t(.77,.78,.47,0xd84a30,0,1.24,0);D.t(.78,.06,.48,0xf0f0a0,0,1.02,0);[-.21,.21].forEach(function(x){D.t(.2,.2,.07,0xb83a24,x,1.16,.25);D.t(.2,.14,.05,0xb83a24,x,1.44,.24);D.t(.05,.78,.48,0xf0f0a0,x*1.6,1.24,0)})}});
W2("master",{s:"top",n:"Master tech vest",e:"🎖️",pk:13,price:1400,c:0x1a1c24,lvl:58,sat:5,d:"13 pockets. +5 satisfaction per job, and all work 5% faster.",ut:[{m:.05}],k:function(D){D.t(.78,.8,.48,0x1a1c24,0,1.24,0);D.t(.79,.05,.49,0xd8b040,0,.92,0);D.t(.79,.05,.49,0xd8b040,0,1.5,0);[-.22,0,.22].forEach(function(x){D.t(.16,.18,.08,0x2a2e3a,x,1.1,.26)});D.t(.14,.14,.04,0xd8b040,.2,1.36,.25)}});
/* pants and suits */
W2("dknee",{s:"legs",n:"Double-knee pants",e:"👖",pk:6,price:130,c:0x7a5a34,lvl:11,d:"6 pockets.",k:function(D){D.l(.24,.28,.04,0x5e4426,0,.42,.15)}});
W2("bibs",{s:"legs",n:"Waterproof bibs",e:"👖",pk:7,price:190,c:0x2a5a4a,lvl:16,d:"7 pockets. Lawn and outdoor work 10% faster.",ut:[{s:"lawn outdoor rock",m:.1}],k:function(D){D.t(.72,.2,.42,0x2a5a4a,0,.86,0);D.t(.5,.4,.03,0x2a5a4a,0,1.14,.21);D.t(.08,.44,.03,0x1a3a30,-.2,1.44,.21);D.t(.08,.44,.03,0x1a3a30,.2,1.44,.21)}});
W2("tactp",{s:"legs",n:"Tactical pants",e:"👖",pk:8,price:240,c:0x4a4e40,lvl:21,d:"8 pockets.",k:function(D){D.l(.06,.22,.24,0x3a3e32,.16,.46,0);D.l(.22,.14,.03,0x3a3e32,0,.36,.155)}});
W2("suitw",{s:"legs",n:"White spray suit",e:"🥼",pk:9,price:280,c:0xf0f2f4,full:1,lvl:24,d:"9 pockets. Covers your shirt. Dusts, foggers and aerosols 15% faster.",ut:[{f:"dust fog aero",m:.15}],k:function(D){D.t(.03,1,.02,0x9aa4b0,0,1.15,.21);D.t(.56,.2,.26,0xe0e4e8,0,1.64,-.14);D.l(.32,.06,.32,0x9aa4b0,0,.08,0)}});
W2("beesuit",{s:"legs",n:"Bee suit",e:"🐝",pk:8,price:340,c:0xf4e8b0,full:1,lvl:30,d:"8 pockets. Covers your shirt. Stinging insects 40% faster.",ut:[{p:"wasp hornet yellowjacket carpbee",m:.4}],k:function(D){D.t(.74,.1,.44,0xe0d090,0,.78,0);D.t(.03,.9,.02,0x8a7a40,0,1.2,.21);D.t(.24,.18,.03,0xe8dca0,-.16,1.0,.21);D.t(.24,.18,.03,0xe8dca0,.16,1.0,.21);D.l(.33,.07,.33,0x8a7a40,0,.1,0)}});
W2("arbor",{s:"legs",n:"Arborist pants",e:"🌳",pk:7,price:360,c:0x2a2e28,lvl:34,d:"7 pockets. Tree, shrub and vegetation work 20% faster.",ut:[{s:"tree veg",m:.2}],k:function(D){D.l(.32,.5,.04,0xe0641e,0,.42,.15);D.l(.05,.7,.32,0xe0641e,.14,.4,0)}});
W2("snowbib",{s:"legs",n:"Snow bibs",e:"👖",pk:9,price:380,c:0x2a3a6a,lvl:36,d:"9 pockets. Snow and ice work 20% faster.",ut:[{s:"snow",m:.2}],k:function(D){D.t(.76,.24,.46,0x2a3a6a,0,.86,0);D.t(.56,.36,.04,0x2a3a6a,0,1.14,.21);D.l(.35,.76,.35,0x2a3a6a,0,.42,0);D.l(.36,.08,.36,0xe04a3a,0,.14,0)}});
W2("cover2",{s:"legs",n:"Elite coveralls",e:"🥼",pk:14,price:650,c:0x5a2a2a,full:1,lvl:42,d:"14 pockets. Covers your shirt.",k:function(D){D.t(.03,.9,.02,0xd8b060,0,1.2,.21);[-.18,.18].forEach(function(x){D.t(.22,.18,.04,0x4a2020,x,1.42,.21);D.t(.22,.2,.04,0x4a2020,x,.98,.21)});D.l(.06,.24,.26,0x4a2020,.16,.46,0)}});
W2("hazsuit",{s:"legs",n:"Hazard suit",e:"☢️",pk:15,price:1100,c:0xe8c020,full:1,lvl:50,d:"15 pockets. Covers your shirt. Bed bug, termite and fog jobs 25% faster.",ut:[{s:"bedbug termite",m:.25},{f:"fog",m:.25}],k:function(D){D.t(.76,.06,.46,0x222222,0,.8,0);D.t(.6,.22,.3,0xd0aa18,0,1.65,-.12);D.t(.05,.9,.03,0x222222,0,1.2,.21);D.t(.18,.18,.03,0x222222,.2,1.4,.21);D.l(.34,.1,.34,0x222222,0,.12,0)}});
W2("exo",{s:"legs",n:"Power-assist suit",e:"🦾",pk:19,price:3200,c:0x3a3e48,full:1,lvl:59,spd:.15,d:"19 pockets. Covers your shirt. Walk 15% faster, and all work 10% faster.",ut:[{m:.1}],k:function(D){D.l(.06,.76,.1,0xf0a020,.18,.42,0);D.l(.1,.1,.14,0xc8ccd4,.18,.42,0);D.t(.8,.1,.5,0xf0a020,0,.82,0);D.t(.08,.8,.1,0xf0a020,-.3,1.25,-.24);D.t(.08,.8,.1,0xf0a020,.3,1.25,-.24);D.t(.16,.16,.04,0x40e0ff,0,1.4,.21)}});
/* belts */
W2("leab",{s:"belt",n:"Leather pouch belt",e:"🪢",hot:1,pk:2,price:75,c:0x8a5a2a,lvl:4,d:"+1 hotbar slot, +2 pockets.",k:function(D){D.t(.16,.2,.1,0x70461e,.3,.78,.2)}});
W2("holst",{s:"belt",n:"Sprayer holster",e:"🔫",hot:2,pk:2,price:150,c:0x33373d,lvl:9,d:"+2 hotbar slots, +2 pockets.",k:function(D){D.t(.12,.32,.16,0x22262c,.41,.72,0);D.t(.08,.12,.08,0x2fa04a,.41,.92,.02)}});
W2("susp",{s:"belt",n:"Suspender rig",e:"🧰",hot:3,pk:3,price:260,c:0xb0761e,lvl:17,d:"+3 hotbar slots, +3 pockets.",k:function(D){D.t(.07,.82,.43,0x8a5a16,-.2,1.24,0);D.t(.07,.82,.43,0x8a5a16,.2,1.24,0);D.t(.2,.22,.12,0x9a661a,.3,.76,.2);D.t(.2,.22,.12,0x9a661a,-.3,.76,.2)}});
W2("climb",{s:"belt",n:"Climber's belt",e:"🧗",hot:3,pk:4,price:330,c:0xc0402a,lvl:26,d:"+3 hotbar slots, +4 pockets. Bird and tree work 10% faster.",ut:[{s:"bird tree",m:.1}],k:function(D){D.t(.05,.05,.5,0xc8ccd4,.4,.8,.02);D.t(.1,.18,.06,0xc8ccd4,-.36,.72,.2);D.l(.33,.06,.33,0xc0402a,0,.6,0)}});
W2("baitb",{s:"belt",n:"Bait tech belt",e:"🧰",hot:4,pk:4,price:440,c:0x2a5a6a,lvl:31,d:"+4 hotbar slots, +4 pockets. Baits, gels and traps 10% faster.",ut:[{f:"bait trap",m:.1}],k:function(D){[-.28,-.1,.1,.28].forEach(function(x){D.t(.13,.18,.1,0x1e4654,x,.77,.23)})}});
W2("quick",{s:"belt",n:"Quick-draw belt",e:"⚡",hot:4,pk:6,price:640,c:0x1e2228,lvl:45,d:"+4 hotbar slots, +6 pockets. All work 4% faster.",ut:[{m:.04}],k:function(D){D.t(.14,.34,.18,0x14171c,.42,.72,0);D.t(.14,.34,.18,0x14171c,-.42,.72,0);D.t(.76,.03,.46,0xf0a020,0,.84,0)}});
W2("champ",{s:"belt",n:"Champion rig belt",e:"🏆",hot:5,pk:8,price:1500,c:0x2a1a0a,lvl:55,d:"+5 hotbar slots, +8 pockets. All work 6% faster.",ut:[{m:.06}],k:function(D){D.t(.3,.22,.06,0xf2c230,0,.82,.22);D.t(.12,.1,.07,0xd0204a,0,.82,.23);D.t(.16,.22,.14,0x1e1208,.34,.76,.18);D.t(.16,.22,.14,0x1e1208,-.34,.76,.18)}});
/* backpacks */
W2("sling",{s:"back",n:"Sling bag",e:"👜",pk:2,price:50,c:0x6a7a5a,lvl:2,d:"+2 pockets.",k:function(D){D.t(.08,.9,.43,0x4a5a3a,.12,1.22,0)}});
W2("cour",{s:"back",n:"Courier pack",e:"🎒",pk:6,price:170,c:0xd06a2a,lvl:10,d:"+6 pockets.",k:function(D){D.t(.5,.26,.1,0xa85420,0,1.12,-.53);D.t(.46,.08,.06,0xf0f0a0,0,1.42,-.51)}});
W2("hydro",{s:"back",n:"Hydration pack",e:"💧",pk:6,price:230,c:0x2a8ac0,lvl:14,spd:.06,d:"+6 pockets. Walk 6% faster.",k:function(D){D.t(.1,.5,.06,0xbfe6fa,0,1.3,-.52);D.t(.04,.4,.04,0x1a5a80,.26,1.4,.22)}});
W2("toolp",{s:"back",n:"Tool backpack",e:"🎒",pk:10,price:380,c:0x2e2e33,lvl:25,d:"+10 pockets.",k:function(D){D.t(.44,.3,.12,0x44444c,0,1.08,-.54);D.t(.44,.2,.1,0x44444c,0,1.4,-.53);D.t(.06,.3,.06,0xf0a020,-.3,1.5,-.4);D.t(.06,.24,.06,0xc8ccd4,.3,1.5,-.4)}});
W2("frame",{s:"back",n:"Frame pack",e:"🎒",pk:13,price:560,c:0x5a6a3a,lvl:35,d:"+13 pockets.",k:function(D){D.t(.6,.95,.06,0x8a9098,0,1.3,-.22);D.t(.6,.2,.26,0x8a7a4a,0,1.72,-.4);D.t(.5,.22,.14,0x4a5a2e,0,1.06,-.55)}});
W2("exped",{s:"back",n:"Expedition pack",e:"🏔️",pk:17,price:950,c:0xa82a2a,lvl:46,d:"+17 pockets.",k:function(D){D.t(.6,.2,.4,0x2a4a8a,0,1.74,-.4);D.t(.16,.5,.2,0x801e1e,-.34,1.2,-.38);D.t(.16,.5,.2,0x801e1e,.34,1.2,-.38);D.t(.44,.3,.16,0x801e1e,0,1.08,-.56);D.t(.56,.12,.14,0xd8b040,0,.92,-.4)}});
W2("mastp",{s:"back",n:"Master tech pack",e:"🎖️",pk:22,price:2100,c:0x1a1c24,lvl:56,d:"+22 pockets. All work 5% faster.",ut:[{m:.05}],k:function(D){D.t(.64,.9,.4,0x1a1c24,0,1.3,-.42);D.t(.65,.05,.41,0xd8b040,0,1.5,-.42);D.t(.65,.05,.41,0xd8b040,0,1.06,-.42);D.t(.2,.2,.04,0x40e0ff,0,1.28,-.63);D.t(.05,.5,.05,0xc8ccd4,.28,1.9,-.4)}});
/* head */
W2("sunhat",{s:"head",n:"Wide sun hat",e:"👒",price:55,c:0xc8b888,lvl:6,d:"Lawn, mowing and outdoor work 8% faster.",ut:[{s:"lawn mow outdoor rock",m:.08}],k:function(D){D.t(.96,.05,.96,0xc8b888,0,2.08,0);D.t(.52,.2,.52,0xc8b888,0,2.2,0);D.t(.5,.36,.05,0xb8a878,0,1.88,-.32)}});
W2("bump",{s:"head",n:"Bump cap with light",e:"⛑️",price:120,c:0x2a6ab0,light:1,lvl:12,d:"Hands-free light at night. Termite work 10% faster.",ut:[{s:"termite",m:.1}],k:function(D){D.t(.56,.2,.56,0x2a6ab0,0,2.16,0);D.t(.42,.05,.26,0x1e5490,0,2.08,.36);D.t(.14,.1,.08,0xfff6b0,0,2.16,.31)}});
W2("loupe",{s:"head",n:"Inspector's loupe",e:"🧐",price:170,c:0x5a5a5a,look:6.5,lvl:18,d:"Inspect from twice as far away.",k:function(D){D.t(.44,.12,.44,0x5a3a22,0,2.13,-.03);D.t(.46,.24,.14,0x5a3a22,0,2.0,-.2);D.t(.56,.07,.56,0x3a3a40,0,2.05,0);D.t(.15,.15,.14,0x3a3a40,.12,1.96,.3);D.t(.1,.1,.03,0x8fe0ff,.12,1.96,.385)}});
W2("resp2",{s:"head",n:"Full-face respirator",e:"😷",price:260,c:0x3a4048,lvl:23,d:"Dusts, foggers, steam and aerosols 40% faster.",ut:[{f:"dust fog steam aero",m:.4}],k:function(D){D.t(.58,.6,.16,0x3a4048,0,1.92,.22);D.t(.42,.26,.04,0x9fe0f0,0,1.99,.3);D.t(.18,.16,.12,0x22262c,0,1.72,.32);[-1,1].forEach(function(s){D.t(.14,.14,.12,0xd04a7a,s*.24,1.74,.28)});D.t(.58,.05,.58,0x22262c,0,2.06,0);D.t(.44,.12,.44,0x5a3a22,0,2.13,-.05)}});
W2("lampc",{s:"head",n:"Lamp helmet",e:"⛑️",price:300,c:0xe04a2a,light:1,lvl:29,d:"Hands-free light at night. Tree, bird and wildlife work 12% faster.",ut:[{s:"tree bird wild",m:.12}],k:function(D){D.t(.6,.24,.6,0xe04a2a,0,2.18,0);D.t(.66,.05,.7,0xb83a20,0,2.07,.03);D.t(.16,.14,.1,0xfff6b0,0,2.2,.34);D.t(.1,.18,.16,0x222222,-.3,1.95,0);D.t(.1,.18,.16,0x222222,.3,1.95,0)}});
W2("furhat",{s:"head",n:"Trapper hat",e:"🧣",price:240,c:0x7a5a3a,lvl:37,d:"Snow and ice work 15% faster. Wildlife 10% faster.",ut:[{s:"snow",m:.15},{s:"wild",m:.1}],k:function(D){D.t(.58,.24,.58,0x6a3a2a,0,2.2,0);D.t(.62,.14,.62,0xc8a878,0,2.08,0);D.t(.12,.36,.34,0xc8a878,-.3,1.92,0);D.t(.12,.36,.34,0xc8a878,.3,1.92,0)}});
W2("veil2",{s:"head",n:"Pro bee helmet",e:"🐝",price:380,c:0xf0f0e0,lvl:41,d:"Stinging insects 60% faster.",ut:[{p:"wasp hornet yellowjacket carpbee",m:.6}],k:function(D){D.t(.9,.05,.9,0xf4f4f0,0,2.13,0);D.t(.58,.24,.58,0xf4f4f0,0,2.26,0);D.net(.74,.52,.74,0,1.86,0);D.t(.76,.08,.76,0xf2c230,0,1.6,0)}});
W2("nvg",{s:"head",n:"Night-vision goggles",e:"🕶️",price:850,c:0x2a3028,light:1,look:6.5,lvl:49,d:"Light at night, inspect from twice as far, and night pests 25% faster.",ut:[{night:1,m:.25}],k:function(D){D.t(.44,.12,.44,0x5a3a22,0,2.13,-.05);D.t(.58,.08,.58,0x2a3028,0,2.06,0);D.t(.14,.14,.22,0x2a3028,-.12,1.97,.33);D.t(.14,.14,.22,0x2a3028,.12,1.97,.33);D.t(.1,.1,.03,0x60ff70,-.12,1.97,.45);D.t(.1,.1,.03,0x60ff70,.12,1.97,.45)}});
W2("mhelm",{s:"head",n:"Master tech helmet",e:"🎖️",price:1900,c:0x1a1c24,light:1,look:8,lvl:57,d:"Light, long-range inspecting, and all work 8% faster.",ut:[{m:.08}],k:function(D){D.t(.62,.34,.62,0x1a1c24,0,2.16,0);D.t(.56,.18,.1,0x40e0ff,0,2.0,.3);D.t(.64,.05,.64,0xd8b040,0,2.1,0);D.t(.1,.08,.5,0xd8b040,0,2.35,0);D.t(.12,.1,.05,0xfff6b0,0,2.24,.32)}});
/* shoes */
W2("steel",{s:"feet",n:"Steel-toe boots",e:"🥾",price:160,spd:.18,lvl:5,d:"Walk 18% faster.",k:function(D){D.l(.34,.3,.42,0xb07a34,0,.16,.04);D.l(.35,.12,.14,0x9aa0a8,0,.08,.2);D.l(.36,.05,.46,0x2a2a2a,0,.025,.05)}});
W2("trail",{s:"feet",n:"Trail hikers",e:"🥾",price:220,spd:.3,lvl:13,d:"Walk 30% faster.",k:function(D){D.l(.34,.26,.42,0x4a5a4a,0,.15,.04);D.l(.36,.06,.48,0xe07a2a,0,.03,.05);D.l(.18,.05,.05,0xe07a2a,0,.2,.25)}});
W2("spikes",{s:"feet",n:"Turf spikes",e:"👟",price:260,spd:.2,lawn:.25,lvl:19,d:"Walk 20% faster. Lawn and rock bed spots 25% faster.",k:function(D){D.l(.33,.18,.44,0x2a8a4a,0,.13,.05);D.l(.05,.07,.05,0xc8ccd4,-.1,.0,.18);D.l(.05,.07,.05,0xc8ccd4,.1,.0,.18);D.l(.34,.05,.46,0xf0f0f0,0,.05,.05)}});
W2("wader",{s:"feet",n:"Hip waders",e:"👢",price:320,spd:.15,lvl:27,d:"Walk 15% faster. Mosquito and outdoor work 25% faster.",ut:[{s:"outdoor",m:.25}],k:function(D){D.l(.34,.62,.34,0x3a5a3a,0,.32,0);D.l(.34,.14,.44,0x2a4a2a,0,.07,.05);D.l(.35,.05,.35,0xd8c060,0,.62,0)}});
W2("icebt",{s:"feet",n:"Ice-grip boots",e:"🥾",price:360,spd:.28,lvl:32,d:"Walk 28% faster. Snow and ice work 15% faster.",ut:[{s:"snow",m:.15}],k:function(D){D.l(.36,.36,.42,0x2a3a5a,0,.19,.03);D.l(.38,.08,.44,0xf4f4f4,0,.38,.02);D.l(.38,.05,.5,0xc8ccd4,0,.02,.05)}});
W2("logger",{s:"feet",n:"Logger boots",e:"🥾",price:480,spd:.34,lvl:40,d:"Walk 34% faster. Tree and vegetation work 12% faster.",ut:[{s:"tree veg",m:.12}],k:function(D){D.l(.35,.44,.4,0x4a2a16,0,.23,.02);D.l(.36,.07,.48,0x1a1410,0,.03,.05);D.l(.16,.3,.03,0xd8b060,0,.26,.22)}});
W2("sprint",{s:"feet",n:"Pro runner boots",e:"👟",price:780,spd:.42,lvl:48,d:"Walk 42% faster.",k:function(D){D.l(.33,.22,.44,0x202228,0,.14,.05);D.l(.35,.07,.5,0x40e0ff,0,.03,.06);D.l(.34,.05,.24,0x40e0ff,0,.18,0)}});
W2("mboot",{s:"feet",n:"Master tech boots",e:"🎖️",price:1600,spd:.5,lawn:.2,lvl:60,d:"Walk 50% faster. Lawn and rock bed spots 20% faster.",k:function(D){D.l(.35,.42,.42,0x1a1c24,0,.22,.03);D.l(.36,.06,.48,0xd8b040,0,.03,.05);D.l(.36,.05,.43,0xd8b040,0,.42,.03);D.l(.06,.2,.04,0x40e0ff,.1,.24,.24)}});
/* shapes for the first work clothes and packs */
CLOTH.work.k=function(D){D.t(.17,.17,.03,0x5a6a3a,-.17,1.42,.21);D.t(.17,.17,.03,0x5a6a3a,.17,1.42,.21);D.t(.03,.8,.02,0x4a5a30,0,1.22,.205)};
CLOTH.vest.k=function(D){[-.2,.2].forEach(function(x){D.t(.2,.18,.06,0x74582e,x,1.14,.24);D.t(.2,.13,.05,0x74582e,x,1.44,.235)})};
CLOTH.hivis.sat=2;CLOTH.hivis.k=function(D){D.t(.75,.06,.45,0xf4f4f4,0,1.14,0);D.t(.75,.06,.45,0xf4f4f4,0,1.4,0);D.t(.04,.6,.45,0x9aa010,0,1.3,0)};
CLOTH.cargo.k=function(D){D.l(.06,.22,.22,0x56563a,.16,.44,0)};
CLOTH.jump.k=function(D){D.t(.03,.86,.02,0xf0f0f0,0,1.22,.21);D.t(.18,.15,.03,0x256428,-.18,1.42,.21);D.t(.5,.07,.43,0x256428,0,1.64,0)};
CLOTH.cover.k=function(D){D.t(.03,.86,.02,0xd8b060,0,1.22,.21);D.t(.2,.16,.04,0x203c64,-.18,1.42,.21);D.t(.2,.16,.04,0x203c64,.18,1.42,.21);D.l(.06,.22,.24,0x203c64,.16,.46,0)};
CLOTH.util.k=function(D){D.t(.18,.2,.1,0x644222,.28,.77,.2)};
CLOTH.tbelt.k=function(D){D.t(.18,.22,.12,0x56391f,.29,.76,.2);D.t(.18,.22,.12,0x56391f,-.29,.76,.2);D.t(.05,.24,.05,0xc8ccd4,-.4,.72,0)};
CLOTH.pbelt.k=function(D){[-.29,.29].forEach(function(x){D.t(.2,.24,.14,0x2a1c10,x,.75,.2)});D.t(.05,.28,.05,0xc8ccd4,-.42,.72,0);D.t(.07,.24,.07,0xf0a020,.42,.72,0)};
CLOTH.rig.k=function(D){[-.29,.29].forEach(function(x){D.t(.2,.24,.14,0x101010,x,.75,.2)});D.t(.14,.1,.05,0xd8b040,0,.82,.22);D.t(.07,.82,.43,0x1a1a1a,-.2,1.24,0);D.t(.07,.82,.43,0x1a1a1a,.2,1.24,0)};
CLOTH.pack.k=function(D){D.t(.42,.26,.1,0x2e4a72,0,1.1,-.53)};
CLOTH.ppack.k=function(D){D.t(.46,.3,.12,0x6e2020,0,1.08,-.54);D.t(.46,.16,.08,0x6e2020,0,1.42,-.52);D.t(.05,.4,.05,0xc8ccd4,.31,1.5,-.35)};

/* hand tools: keep one on your hotbar and your other hand uses it */
function T2(k,o){TOOLS[k]=o}
T2("lantern",{n:"Bright work lantern",e:"🏮",d:"A light at night. Night pests 10% faster.",price:60,lvl:3,light:1,ut:[{night:1,m:.1}]});
T2("bulbd",{n:"Bulb duster tip",e:"💨",d:"Dusts 30% faster.",price:75,lvl:7,ut:[{f:"dust",m:.3}]});
T2("crack",{n:"Crack & crevice injector",e:"💉",d:"Roaches, ants, silverfish and pantry pests 30% faster.",price:95,lvl:9,ut:[{p:"roach amroach ant silverfish pantry earwig",m:.3}]});
T2("baitg",{n:"Bait gun",e:"🔫",d:"Baits and gels 35% faster.",price:110,lvl:10,ut:[{f:"bait",m:.35}]});
T2("probe",{n:"Soil probe",e:"🧪",d:"Lawn care 25% faster.",price:120,lvl:13,ut:[{s:"lawn",m:.25}]});
T2("trapt",{n:"Trap setting tool",e:"🪤",d:"Traps 40% faster.",price:130,lvl:15,ut:[{f:"trap",m:.4}]});
T2("borescope",{n:"Borescope camera",e:"📷",d:"See inside walls: inspect from twice as far, and wood pests 20% faster.",price:190,lvl:16,look:6.5,ut:[{s:"termite",m:.2},{p:"carpant",m:.2}]});
T2("vac",{n:"HEPA bug vacuum",e:"🌪️",d:"Spiders, flies, stink bugs, boxelder bugs and crickets 35% faster.",price:220,lvl:18,ut:[{p:"spider fly fruitfly drainfly stinkbug boxelder cricket centipede millipede",m:.35}]});
T2("laser",{n:"Bird laser",e:"🔴",d:"Bird jobs 35% faster.",price:240,lvl:20,ut:[{s:"bird",m:.35}]});
T2("smoker",{n:"Bee smoker",e:"🐝",d:"Stinging insects 45% faster.",price:210,lvl:22,ut:[{p:"wasp hornet yellowjacket carpbee",m:.45}]});
T2("dipper",{n:"Mosquito dipper",e:"🥄",d:"Mosquito and outdoor jobs 35% faster.",price:180,lvl:24,ut:[{s:"outdoor",m:.35}]});
T2("flags",{n:"Marking flag kit",e:"🚩",d:"Rock bed and vegetation work 35% faster.",price:200,lvl:26,ut:[{s:"rock veg",m:.35}]});
T2("hloupe",{n:"Plant doctor's lens",e:"🔎",d:"Tree and shrub pests and diseases 35% faster.",price:230,lvl:28,ut:[{s:"tree",m:.35}]});
T2("pole2",{n:"Carbon extension pole",e:"🪝",d:"Wasp, hornet and bird jobs 55% faster.",price:360,lvl:31,ut:[{p:"wasp hornet carpbee",m:.55},{s:"bird",m:.55}]});
T2("drill",{n:"Termite drill kit",e:"🛠️",d:"Termite jobs 50% faster.",price:420,lvl:34,ut:[{s:"termite",m:.5}]});
T2("thermal",{n:"Thermal camera",e:"🌡️",d:"Finds warm bodies: rodents, wildlife and bed bugs 45% faster. Inspect from farther away.",price:680,lvl:38,look:7.5,ut:[{s:"rodent wild bedbug",m:.45}]});
T2("uv2",{n:"Pro UV lantern",e:"🟣",d:"Scorpions, spiders, crickets and bed bugs 50% faster. Works as a light at night.",price:520,lvl:42,light:1,ut:[{p:"scorpion spider cricket bed",m:.5}]});
T2("snare2",{n:"Pro catch pole",e:"➰",d:"Wildlife jobs 60% faster.",price:560,lvl:44,ut:[{s:"wild",m:.6}]});
T2("meter2",{n:"Radar moisture scanner",e:"📡",d:"Termites and all wood pests 65% faster. Inspect from farther away.",price:980,lvl:51,look:7.5,ut:[{s:"termite",m:.65},{p:"carpant carpbee",m:.65}]});
T2("multi",{n:"Master multi-tool",e:"🎖️",d:"A light, long-range inspecting, and all work 25% faster.",price:2400,lvl:58,light:1,look:8,ut:[{m:.25}]});
["flash","uv"].forEach(function(k){TOOLS[k].light=1});TOOLS.lens.look=6.5;
TK=Object.keys(TOOLS);

/* rigs & upgrades */
EQUIP.ice={n:"Heated spray lines",e:"♨️",d:"De-icing 30% faster.",c:700,max:1,lvl:12,ut:[{s:"snow",m:.3}]};
EQUIP.bait={n:"Bait station key ring",e:"🔑",d:"Rodent work 25% faster.",c:650,max:1,lvl:17,ut:[{s:"rodent",m:.25}]};
EQUIP.pow2={n:"Twin-pump rig",e:"⚡",d:"Another 20% faster with every product.",c:1800,max:1,lvl:24,ut:[{m:.2}]};
EQUIP.tab={n:"Customer tablet",e:"💬",d:"Show customers what you did: +3 satisfaction per job.",c:1500,max:1,lvl:29,sat:3};
EQUIP.tree={n:"High-reach tree wand",e:"🌲",d:"Tree, shrub and vegetation work 30% faster.",c:2400,max:1,lvl:35,ut:[{s:"tree veg",m:.3}]};
EQUIP.disp={n:"Dispatch software",e:"🖥️",d:"Your techs each handle 1 more stop per day.",c:6000,max:1,lvl:39};
EQUIP.heat={n:"Whole-room heater",e:"🔥",d:"Bed bug and termite work 35% faster.",c:5200,max:1,lvl:46,ut:[{s:"bedbug termite",m:.35}]};
EQUIP.train={n:"Training library",e:"📚",d:"Earn 10% more XP.",c:9000,max:1,lvl:50};
EQUIP.pow3={n:"Commercial pump station",e:"🏭",d:"Another 25% faster with every product.",c:14000,max:1,lvl:55,ut:[{m:.25}]};
TUPG.shelf.lvl=3;TUPG.steps=[TUPG.shelf,{n:"Drawer system",e:"🗃️",c:900,lvl:19,d:"+8 more storage slots."},{n:"Roof rack & crate",e:"📦",c:2200,lvl:41,d:"+8 more storage slots."}];

/* ---------- how the gear adds up ---------- */
function wornKeys(){var w=CO.wear,full=CLOTH[w.legs].full;return ["head","top","legs","belt","back","feet"].filter(function(s){return !(s==="top"&&full)}).map(function(s){return CLOTH[w[s]]}).filter(Boolean)}
function wornSum(f){return wornKeys().reduce(function(n,c){return n+(c[f]||0)},0)}
function utHit(u,k,sp){var p=PRs[k],P=PE[sp.p]||{};function has(l,v){return (" "+l+" ").indexOf(" "+v+" ")>=0}
 if(u.p&&!has(u.p,sp.p))return false;if(u.s&&!has(u.s,P.svc))return false;if(u.f&&!has(u.f,p?p.form:""))return false;if(u.night&&!P.night)return false;return true}
function utBest(o,k,sp){var b=0;(o&&o.ut||[]).forEach(function(u){if(u.m>b&&utHit(u,k,sp))b=u.m});return b}
/* all gear bonuses for this spot, added together */
function gearMul(k,sp){var m=0;wornKeys().forEach(function(c){m+=utBest(c,k,sp)});for(var q in EQUIP)if(CO.eq[q]&&EQUIP[q].ut)m+=utBest(EQUIP[q],k,sp);var o=offTool();if(o)m+=utBest(TOOLS[o],k,sp);return 1+m}
