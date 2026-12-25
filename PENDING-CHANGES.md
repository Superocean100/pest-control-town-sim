# Changes in beta waiting for the live beta

- ⚡ New land is worked out ahead of you on a second processor core, so there are far fewer freezes when you reach a new area. The land itself is exactly the same.
- 🚚 Parked trucks are drawn as one piece instead of 30 to 60. They look the same.
- 13 new sports cars (8 Courgettes, 5 Rattlers), each with 3 body kits: buy them at the racetrack tuning shops. $4.6M to $15M, levels 49, 50 and 60.
- Engine sounds for them, loaded the first time one is driven. The five Rattlers share a stand-in recording (no free V10 clip was found), and the three oldest Courgettes (Classic, Splitback, Sharknose) rev with the Fjord Mustard's V8 clip.
- Pop-up headlights on the Wedge, Winker, Splitback and Sharknose (`beta/src/game/carpop.js`).
- First person: a truck or car whose model is rebuilt while you drive (co-op update, repaint) no longer blocks the view.
- 🚀 Quicker start: the code is now in many small files with one job each (`FILES.md`), joined into 12 when published.
- Fixed: the frame rate counter showed nothing, the hint while trimming a bush from the wrong side never appeared, and the pickup table shared a name with the driving code.
