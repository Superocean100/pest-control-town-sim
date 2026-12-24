# Changes in beta waiting for the live beta

Beta stays numbered **b-1.0**. Add these to the top of the 1.0 entry in news.js at the next live push.

- 💾 **Save loss fixed (important):** on the title screen, Settings → Controls → Edit layout → Done, then closing the app, could replace the saved company with a blank one. Nothing is saved now until a company is really loaded (`COLIVE` in `state.js`).
- ◀ Back works on the title screen's Single player, How to play, Settings and Saves pages.
- ✖ Close and the tabs stay at the top of the menu while you scroll, with a ◀ Back button beside Close whenever a page is open inside a tab.
- Tapping the tab you're in, Esc, or the controller's back button goes up one page. Lists come back where you left them.
- Exit is no longer offered in Settings on the title screen, where no game is running.
