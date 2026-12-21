#!/usr/bin/env python3
"""Pack the game into a Cloudflare Worker (one file) so it can be served from Cloudflare.
  python3 tools/build_site.py live   -> site/live/   (from the repo root)
  python3 tools/build_site.py beta   -> site/beta/   (from beta/, locked with a passcode)
Deploy with:  cd site/<name> && npx wrangler deploy
The beta passcode is a Worker secret named PASS (set with: npx wrangler secret put PASS)."""
import base64, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ch = sys.argv[1] if len(sys.argv) > 1 else "live"
src = ROOT if ch == "live" else os.path.join(ROOT, "beta")
out = os.path.join(ROOT, "site", ch); os.makedirs(out, exist_ok=True)
TYPES = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
         ".png": "image/png", ".webmanifest": "application/manifest+json"}
files = {}
for top in ["index.html", "sw.js", "manifest.webmanifest", "css", "src", "lib", "icons"]:
    p = os.path.join(src, top)
    walk = [(os.path.dirname(p), [], [top])] if os.path.isfile(p) else os.walk(p)
    for dp, _, fn in walk:
        for f in fn:
            fp = os.path.join(dp, f); ext = os.path.splitext(f)[1]
            if ext not in TYPES: continue
            rel = os.path.relpath(fp, src).replace(os.sep, "/")
            b = open(fp, "rb").read()
            files[rel] = [TYPES[ext], base64.b64encode(b).decode(), 1] if ext == ".png" else [TYPES[ext], b.decode("utf-8")]
LOCK = ch == "beta"
js = "const F=" + json.dumps(files, ensure_ascii=False) + ";\nconst LOCK=" + ("true" if LOCK else "false") + ";\n" + r'''
const bin = {};
function body(f, k) { if (!f[2]) return f[1]; if (!bin[k]) { const s = atob(f[1]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); bin[k] = u; } return bin[k]; }
async function sha(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join(""); }
const loginPage = bad => new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pest Control BETA</title>
<style>body{font:17px system-ui;background:#1f3d22;color:#fff;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0}form{background:#2f7d32;padding:24px;border-radius:16px;width:min(90vw,340px)}
input,button{width:100%;box-sizing:border-box;font:inherit;padding:12px;border-radius:10px;border:0;margin-top:10px}button{background:#f2a900;font-weight:800}</style></head>
<body><form method="post" action="/login"><h2>🪲 Pest Control BETA</h2><p>This test version is private. Enter the beta passcode.</p>${bad ? "<p><b>That passcode didn't work.</b></p>" : ""}
<input name="code" type="password" autocomplete="current-password" placeholder="Passcode" autofocus><button>Open beta</button></form></body></html>`, { status: 401, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (LOCK) {
      if (!env.PASS) return new Response("Beta is locked: no passcode set yet.", { status: 503 });
      const want = await sha("pcs-beta:" + env.PASS), ck = (req.headers.get("Cookie") || "").match(/pcsbeta=([0-9a-f]+)/);
      if (u.pathname === "/login" && req.method === "POST") {
        const fd = await req.formData().catch(() => null), code = fd && String(fd.get("code") || "").trim();
        if (code && await sha("pcs-beta:" + code) === want) return new Response(null, { status: 303, headers: { Location: "/", "Set-Cookie": `pcsbeta=${want}; Max-Age=31536000; Path=/; Secure; HttpOnly; SameSite=Lax` } });
        return loginPage(true);
      }
      if (!ck || ck[1] !== want) return loginPage(false);
    }
    let k = decodeURIComponent(u.pathname.slice(1)); if (k === "" || k.endsWith("/")) k += "index.html";
    const f = F[k]; if (!f) return new Response("Not found", { status: 404 });
    return new Response(body(f, k), { headers: { "Content-Type": f[0], "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff" } });
  }
};
'''
open(os.path.join(out, "worker.js"), "w").write(js)
name = "pest-control-sim" + ("-beta" if ch == "beta" else "")
open(os.path.join(out, "wrangler.toml"), "w").write(f'name = "{name}"\nmain = "worker.js"\ncompatibility_date = "2025-06-01"\nworkers_dev = true\n')
print(ch, len(files), "files,", round(len(js) / 1024), "KB ->", out)
