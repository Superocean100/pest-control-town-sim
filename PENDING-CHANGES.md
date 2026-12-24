# Changes in beta waiting for the live beta

Beta stays numbered **b-1.0**. Add these to the top of the 1.0 entry in news.js at the next live push.

- ☁️ **Save and exit** now syncs your company with your cloud save by itself. If the cloud holds a different save (another company, one that's further ahead, or one changed from another phone), it shows both and asks which one to keep.
- The automatic backup while you play follows the same rule, so it can't replace a different or further-ahead cloud save (`src/net/cloudsync.js`).
- 🔄 If a game file is missing for a moment right after an update, the page reloads itself instead of breaking.
