#!/usr/bin/env node
/* Checks the game's code files before publishing, and writes the file guide.
     node tools/check_files.js beta            check beta/ (use . for the live copy)
     node tools/check_files.js beta --guide    also rewrite FILES.md
   Every file shares one set of names, so two files that both say "var X=..." quietly overwrite each other's data. */
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.dirname(__dirname), base = path.join(ROOT, process.argv[2] || "beta");
let A; const T = path.join(ROOT, "site", ".tools");
try { A = require(path.join(T, "node_modules", "acorn")); } catch (e) {
  fs.mkdirSync(T, { recursive: true }); cp.execSync("npm i --silent --no-save --prefix . acorn@8", { cwd: T, stdio: "ignore" }); A = require(path.join(T, "node_modules", "acorn")); }
/* fine as they are: the sound files add to one shared table, and sky.js repeats country.js's sstep word for word */
const SHARED = { CSND: 1, sstep: 1 };
const page = fs.readFileSync(path.join(base, "index.html"), "utf8"), list = [...page.matchAll(/<script src="(src\/[^"]+)"/g)].map(m => m[1]);
const at = {}, bad = [], text = {};
const add = (n, f, k) => { (at[n] = at[n] || []).push({ f, k }); };
for (const f of list) {
  let body; try { text[f] = fs.readFileSync(path.join(base, f), "utf8"); body = A.parse(text[f], { ecmaVersion: 2022 }).body; } catch (e) { bad.push(f + ": " + e.message); continue; }
  for (const b of body) {
    if (b.type === "FunctionDeclaration") add(b.id.name, f, "function");
    if (b.type === "VariableDeclaration") for (const d of b.declarations) if (d.id.name && d.init) add(d.id.name, f, "var");
  }
}
for (const n in at) { if (SHARED[n]) continue; const fs2 = [...new Set(at[n].map(x => x.f))]; if (fs2.length > 1) bad.push("the name " + n + " is used by " + fs2.join(" and ")); }
const onDisk = []; (function walk(d) { for (const e of fs.readdirSync(path.join(base, d), { withFileTypes: true })) e.isDirectory() ? walk(d + "/" + e.name) : /\.js$/.test(e.name) && onDisk.push(d + "/" + e.name); })("src");
const extra = onDisk.filter(f => !list.includes(f)), OK = /carsnd_|landworker\.js/;
extra.filter(f => !OK.test(f)).forEach(f => bad.push(f + " isn't in index.html"));
if (bad.length) { console.error("code file check FAILED\n  " + bad.join("\n  ")); process.exit(1); }
if (process.argv.includes("--guide")) {
  const say = f => { if (/rivalshop/.test(f)) return "See the note in CLAUDE.md"; const s = text[f] || fs.readFileSync(path.join(base, f), "utf8"), m = s.match(/^\s*\/\*+([\s\S]*?)\*\//); let t = m ? m[1].replace(/\s+/g, " ").replace(/^[\s-]+|[\s-]+$/g, "") : ""; t = t.replace(/ \(split from .*$/, ""); const e = t.search(/[.!?]( |$)/); if (e > 20) t = t.slice(0, e); return t.length > 150 ? t.slice(0, 147).replace(/ \S*$/, "") + "…" : t; };
  const dirs = { engine: "Engine: drawing, sound, saving, physics", data: "Data: lists of things in the game", world: "World: land, towns, buildings", game: "Game: jobs, techs, trucks, tools", ui: "Screens and controls", net: "Multiplayer, accounts and cloud saves", "": "Start" };
  let o = "# File guide\n\nWritten by `node tools/check_files.js beta --guide`. One job per file; the order within each part is the order they load.\nPlayers get these joined into a few big files (`tools/build_site.py`). To find a line from an error report: `python3 tools/where.py beta game3.js:812`.\n";
  for (const d in dirs) { const L = list.concat(extra).filter(f => (f.split("/").length > 2 ? f.split("/")[1] : "") === d); if (!L.length) continue; o += "\n## " + dirs[d] + "\n\n| File | What it does |\n|---|---|\n" + L.map(f => "| `" + f + "` | " + say(f).replace(/\|/g, "/") + " |").join("\n") + "\n"; }
  fs.writeFileSync(path.join(ROOT, "FILES.md"), o);
}
console.log("code files ok:", list.length, "files,", Object.keys(at).length, "names");
