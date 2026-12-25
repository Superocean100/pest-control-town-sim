#!/usr/bin/env python3
"""Pack the game into a Cloudflare Worker (one file) so it can be served from Cloudflare.
  python3 tools/build_site.py live   -> site/live/   (from the repo root)
  python3 tools/build_site.py beta   -> site/beta/   (from beta/, locked with a passcode)
The small code files are joined into a few bundles on the way (--separate keeps them apart); site/<name>/www is what players get.
Deploy with:  cd site/<name> && npx wrangler deploy
The beta passcode is a Worker secret named PASS (set with: npx wrangler secret put PASS)."""
import base64, json, os, shutil, sys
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
import re
m = re.search(r"-pcts-(\d+)", open(os.path.join(src, "sw.js")).read()); BUILD = m.group(1) if m else ""
# every file in the offline list must really be on the site, or phones can't save the game for offline play
_l = re.findall(r'^\s*"([^"]+)"', re.search(r"const FILES = \[(.*?)\];", open(os.path.join(src, "sw.js")).read(), re.S).group(1), re.M)
_m = [x for x in _l if x != "./" and "/" + x not in files and x not in files]
if _m: sys.exit("offline list names files that aren't published: " + ", ".join(_m))
LOCK = ch == "beta"          # beta also needs the owner's passcode (Worker secret PASS)
NEEDCODE = ch == "live"      # live sign-ups need a 5-digit invite code
# Players get the many small code files joined into a few big ones (same code, same order), so phones make far fewer requests.
# src/world/fastcache.js keeps its name and ends its bundle: the land helper (src/world/landahead.js) loads every script up to it.
BUNDLE = 420000   # start a new bundle after about this many characters
def joined(page, a, b):
    return re.search(r'<script src="%s"></script>\s*<script src="%s"></script>' % (re.escape(a), re.escape(b)), page) is not None
def bundle():
    page = files["index.html"][1]; tags = re.findall(r'<script src="([^"]+)"></script>', page)
    code = [t for t in tags if t.startswith("src/")]
    if page.count('<script src="src/') != len(code): sys.exit("a code file's script tag has extra settings, so it can't be bundled")
    # files are only joined when their tags touch: a library or inline script in between keeps its place
    groups, cur, size, names, seen, last = [], [], 0, {}, set(), ""
    for t in code:
        if t in seen: sys.exit("listed twice in index.html: " + t)
        seen.add(t); c = files[t][1]; fn = set(re.findall(r"^function ([A-Za-z0-9_$]+)", c, re.M))
        # a function that is written twice must not share a bundle: the later one would win too early
        if cur and (size + len(c) > BUNDLE or fn & set(names) or not joined(page, last, t)): groups.append(cur); cur, size, names = [], 0, {}
        last = t; cur.append(t); size += len(c); names.update(dict.fromkeys(fn))
        if t.endswith("/fastcache.js"): groups.append(cur); cur, size, names = [], 0, {}
    if cur: groups.append(cur)
    made = {}
    for i, g in enumerate(groups):
        name = g[-1] if g[-1].endswith("/fastcache.js") else "src/game%d.js" % (i + 1)
        made[name] = (g, "".join("/*== %s ==*/\n%s\n;\n" % (t, files[t][1].rstrip("\n")) for t in g))
    first = {g[0]: n for n, (g, _) in made.items()}
    page = re.sub(r'<script src="(src/[^"]+)"></script>', lambda m: '<script src="%s"></script>' % first[m.group(1)] if m.group(1) in first else "", page)
    sw = files["sw.js"][1]
    for t in code: sw = sw.replace('  "%s",\n' % t, "").replace(',\n  "%s"\n];' % t, "\n];"); del files[t]
    sw = sw.replace('  "./",\n', '  "./",\n' + "".join('  "%s",\n' % n for n in made), 1)
    for n, (g, c) in made.items(): files[n] = [TYPES[".js"], c]
    files["index.html"][1], files["sw.js"][1] = page, sw
    left = re.findall(r'^\s*"([^"]+)"', re.search(r"const FILES = \[(.*?)\];", sw, re.S).group(1), re.M)
    miss = [x for x in left if x != "./" and x not in files]
    if miss or len(left) != len(set(left)): sys.exit("offline list doesn't match the bundles: " + ", ".join(miss))
    print(ch, len(code), "code files joined into", len(made))
if "--separate" not in sys.argv: bundle()
# exactly what players get, for testing (serve this folder) and for tools/where.py
www = os.path.join(out, "www"); shutil.rmtree(www, ignore_errors=True)
for rel, v in files.items():
    fp = os.path.join(www, rel); os.makedirs(os.path.dirname(fp), exist_ok=True)
    open(fp, "wb").write(base64.b64decode(v[1]) if len(v) > 2 else v[1].encode("utf-8"))
js = "const F=" + json.dumps(files, ensure_ascii=False) + ";\nconst LOCK=" + ("true" if LOCK else "false") + ",NEEDCODE=" + ("true" if NEEDCODE else "false") + ",CH=" + json.dumps(ch) + ",BUILD=" + json.dumps(BUILD) + ";\n" + r"""
const bin = {}, enc = new TextEncoder();
function body(f, k) { if (!f[2]) return f[1]; if (!bin[k]) { const s = atob(f[1]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); bin[k] = u; } return bin[k]; }
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
async function sha(s) { return hex(await crypto.subtle.digest("SHA-256", enc.encode(s))); }
async function hmac(key, s) { const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]); return hex(await crypto.subtle.sign("HMAC", k, enc.encode(s))); }
async function readToken(secret, t) { if (!secret || !t || t.indexOf(".") < 0) return null; const [p, s] = t.split("."); if (await hmac(secret, p) !== s) return null;
  try { const o = JSON.parse(atob(p.replace(/-/g, "+").replace(/_/g, "/"))); return o.exp > Date.now() ? o : null; } catch (e) { return null; } }
const cookie = (req, n) => { const m = (req.headers.get("Cookie") || "").match(new RegExp("(?:^|; )" + n + "=([^;]+)")); return m ? m[1] : ""; };
const page = (h, st) => new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Pest Control${CH === "beta" ? " BETA" : ""}</title>
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="${CH === "beta" ? "PC Beta" : "Pest Control"}"><link rel="apple-touch-icon" href="icons/icon-180.png"><link rel="manifest" href="manifest.webmanifest">
<style>body{font:17px system-ui;background:#1f3d22;color:#fff;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0}.f{background:#2f7d32;padding:22px;border-radius:16px;width:min(92vw,380px)}
input,button{width:100%;box-sizing:border-box;font:inherit;padding:12px;border-radius:10px;border:0;margin-top:8px}button{background:#f2a900;font-weight:800;color:#1f1f1f}.t{display:flex;gap:6px}.t button{background:#ffffff33;color:#fff}.t button.on{background:#fff;color:#1f3d22}
.e{background:#7a1f1f;padding:8px 10px;border-radius:8px;margin-top:8px;display:none}.m{font-size:13px;opacity:.85}h2{margin:0 0 6px}${CH === "beta" ? ".f{border:3px solid #e0533d}" : ""}</style></head><body>${h}</body></html>`, { status: st || 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
const passPage = bad => page(`<form class="f" method="post" action="/login"><h2>🪲 Pest Control BETA</h2><p>This test version is private. Enter the beta passcode.</p>${bad ? "<p><b>That passcode didn't work.</b></p>" : ""}
<input name="code" type="password" autocomplete="current-password" placeholder="Passcode" autofocus><button>Open beta</button></form>`, 401);
const authPage = () => page(`<div class="f"><h2>🪲 Pest Control Town Sim${CH === "beta" ? " BETA" : ""}</h2><div class="t"><button id="ti" class="on" onclick="tab(0)">Sign in</button><button id="tu" onclick="tab(1)">Create account</button></div>
<div id="note" class="m" style="margin-top:8px"></div>
<input id="u" placeholder="Username" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="16" autocomplete="username">
<input id="p" type="password" placeholder="Password" autocomplete="current-password" maxlength="64">
<div id="su" style="display:none"><input id="p2" type="password" placeholder="Password again" autocomplete="new-password" maxlength="64">${NEEDCODE ? `<input id="c" placeholder="5-digit invite code" inputmode="numeric" maxlength="5">` : ""}</div>
<div id="e" class="e"></div><button id="go" onclick="go()">Sign in</button>
<p class="m">Your account keeps your multiplayer stuff and your ☁️ cloud save, so you can play on any phone.${NEEDCODE ? " New accounts need an invite code from the game's owner." : ""} Forgot your password? Ask the game's owner to reset it.</p></div>
<script>var M=0,off=/off=1/.test(location.search);function $(i){return document.getElementById(i)}
function tab(n){M=n;$("ti").className=n?"":"on";$("tu").className=n?"on":"";$("su").style.display=n?"block":"none";$("go").textContent=n?"Create account":"Sign in";$("p").autocomplete=n?"new-password":"current-password";$("e").style.display="none"}
if(off){$("e").textContent="This account was turned off by the game's owner.";$("e").style.display="block"}
$("note").textContent=M?"":"Sign in to play.";
function err(t){$("e").textContent=t;$("e").style.display="block";$("go").disabled=false}
function go(){var u=$("u").value.trim(),p=$("p").value,b={u:u,pw:p};
 if(!/^[A-Za-z0-9_]{3,16}$/.test(u))return err("Usernames are 3 to 16 letters, numbers or _");if(p.length<6)return err("Passwords need at least 6 characters");
 if(M){if(p!==$("p2").value)return err("The two passwords don't match");${NEEDCODE ? `var c=$("c").value.trim();if(!/^[0-9]{5}$/.test(c))return err("Enter your 5-digit invite code");b.code=c;` : ""}}
 $("go").disabled=true;fetch("/auth/"+(M?"signup":"login"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||"Something went wrong");location.replace("/"+location.search.replace(/[?&]off=1/,"")+location.hash)})}).catch(function(e){err(e.message==="Failed to fetch"?"Can't connect. Check your internet.":e.message)})}
document.addEventListener("keydown",function(e){if(e.key==="Enter")go()});</script>`, 401);
const authCookie = t => `pcsauth=${t}; Max-Age=31536000; Path=/; Secure; SameSite=Lax`;
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (LOCK) {
      if (!env.PASS) return new Response("Beta is locked: no passcode set yet.", { status: 503 });
      const want = await sha("pcs-beta:" + env.PASS), ck = cookie(req, "pcsbeta");
      if (u.pathname === "/login" && req.method === "POST") {
        const fd = await req.formData().catch(() => null), code = fd && String(fd.get("code") || "").trim();
        if (code && await sha("pcs-beta:" + code) === want) return new Response(null, { status: 303, headers: { Location: "/", "Set-Cookie": `pcsbeta=${want}; Max-Age=31536000; Path=/; Secure; HttpOnly; SameSite=Lax` } });
        return passPage(true);
      }
      if (ck !== want) return passPage(false);
    }
    /* accounts: the sign-in page, and the calls it makes (passed on to the game server) */
    if (u.pathname === "/auth/logout") return new Response(null, { status: 303, headers: { Location: "/", "Set-Cookie": "pcsauth=; Max-Age=0; Path=/; Secure; SameSite=Lax" } });
    if ((u.pathname === "/auth/login" || u.pathname === "/auth/signup") && req.method === "POST") {
      const b = await req.json().catch(() => null); if (!b) return Response.json({ error: "bad request" }, { status: 400 });
      const sign = u.pathname === "/auth/signup", payload = { u: b.u, pw: b.pw };
      if (sign) { payload.ch = CH; payload.needCode = NEEDCODE; payload.code = b.code; }
      const r = await env.MP.fetch(new Request("https://mp/api/auth/" + (sign ? "signup" : "login"), { method: "POST", headers: { "Content-Type": "application/json", "X-Internal": env.AUTH_SECRET }, body: JSON.stringify(payload) }));
      const j = await r.json().catch(() => ({ error: "server error" }));
      if (!r.ok) return Response.json({ error: j.error || "server error" }, { status: r.status });
      return Response.json({ ok: true, u: j.n }, { headers: { "Set-Cookie": authCookie(j.token) } });
    }
    /* everything else needs a signed-in account */
    const k0 = decodeURIComponent(u.pathname.slice(1)), isPage = k0 === "" || k0 === "index.html";
    const t = await readToken(env.AUTH_SECRET, cookie(req, "pcsauth"));
    const pub = k0 === "manifest.webmanifest" || k0.startsWith("icons/");
    if (!t && !pub) return isPage ? authPage() : new Response("Please sign in", { status: 401 });
    if (t && isPage) {
      const r = await env.MP.fetch(new Request("https://mp/api/auth/check", { method: "POST", headers: { "Content-Type": "application/json", "X-Internal": env.AUTH_SECRET }, body: JSON.stringify({ u: t.u }) }));
      if (r.status === 403) return new Response(null, { status: 303, headers: { Location: "/?off=1", "Set-Cookie": "pcsauth=; Max-Age=0; Path=/; Secure; SameSite=Lax" } });
    }
    /* multiplayer, cloud save and bug reports reach the game server through the game's own address */
    if (k0.startsWith("api/")) {
      const h = new Headers(req.headers); h.delete("X-Internal"); h.delete("Cookie");
      return env.MP.fetch(new Request("https://mp" + u.pathname + u.search, { method: req.method, headers: h, body: req.method === "GET" || req.method === "HEAD" ? undefined : req.body }));
    }
    let k = k0; if (k === "" || k.endsWith("/")) k += "index.html";
    const f = F[k]; if (!f) return new Response("Not found", { status: 404 });
    return new Response(body(f, k), { headers: { "Content-Type": f[0], "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff", "X-Build": BUILD } });
  }
};
"""
open(os.path.join(out, "worker.js"), "w").write(js)
name = "pest-control-sim" + ("-beta" if ch == "beta" else "")
open(os.path.join(out, "wrangler.toml"), "w").write(f'name = "{name}"\nmain = "worker.js"\ncompatibility_date = "2025-06-01"\nworkers_dev = true\n\n# the game server (accounts, cloud saves, multiplayer)\n[[services]]\nbinding = "MP"\nservice = "pest-control-mp"\n')
print(ch, len(files), "files,", round(len(js) / 1024), "KB ->", out)
