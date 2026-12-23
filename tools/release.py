#!/usr/bin/env python3
"""Live / beta releases for Pest Control Town Sim.

The site root is the LIVE game (what testers use). The beta/ folder is the BETA game: all new work goes there first.
  python3 tools/release.py beta-reset   copy the live game into beta/ (start beta over from live)
  python3 tools/release.py promote      copy beta/ over the live game ("push to live")
  python3 tools/release.py stamp        refresh both offline file lists after editing
Beta keeps its own Home Screen name and icon (beta/manifest.webmanifest, beta/icons/), which are never copied.
"""
import os, re, shutil, sys, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BETA = os.path.join(ROOT, "beta")
GAME = ["index.html", "sw.js", "css", "src", "lib"]   # files shared by both copies
EXT = (".js", ".css", ".html", ".png", ".webmanifest")

def copy(src, dst):
    for g in GAME:
        s, d = os.path.join(src, g), os.path.join(dst, g)
        if os.path.isdir(d): shutil.rmtree(d)
        elif os.path.exists(d): os.remove(d)
        (shutil.copytree if os.path.isdir(s) else shutil.copy2)(s, d)

def stamp(base):
    files = []
    for dp, dn, fn in os.walk(base):
        rel = os.path.relpath(dp, base)
        # only what build_site.py publishes: one extra file here (404 on the site) stops offline play from installing
        if rel == ".": dn[:] = [d for d in dn if d in ("css", "src", "lib", "icons")]
        for f in fn:
            if f.endswith(EXT) and (rel != "." or f in ("index.html", "manifest.webmanifest")):
                files.append(os.path.normpath(os.path.join(rel, f)).replace(os.sep, "/"))
    files.sort()
    p = os.path.join(base, "sw.js"); s = open(p).read()
    s = re.sub(r'const FILES = \[.*?\];', 'const FILES = [\n  "./",\n' + ",\n".join('  "%s"' % f for f in files) + "\n];", s, flags=re.S)
    s = re.sub(r'const VERSION = CH \+ "-pcts-[^"]*";', 'const VERSION = CH + "-pcts-%s";' % time.strftime("%Y%m%d%H%M%S"), s)
    open(p, "w").write(s)

cmd = sys.argv[1] if len(sys.argv) > 1 else ""
if cmd == "beta-reset": copy(ROOT, BETA)
elif cmd == "promote": copy(BETA, ROOT)
elif cmd != "stamp": sys.exit(__doc__)
stamp(ROOT); stamp(BETA) if os.path.isdir(BETA) else None
print("done:", cmd)
