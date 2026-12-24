#!/usr/bin/env python3
"""Buttons are written as onclick="name()". Inside that text, a few words mean the button's own property and not
the game's function: onclick="title()" crashes silently (it is the tooltip text), window.title() works.
Stops publishing if the game defines a function with such a name and a button calls it without "window."."""
import os, re, sys
PROPS = "title name type value form id dir lang hidden style slot part role align text html open close write clear remove click focus blur closest matches animate append before after replace select checked disabled width height children scroll contains normalize prefix images links scripts forms body head cookie domain location all plugins evaluate".split()
root = sys.argv[1]; bad = []; src = {}
for dp, _, fs in os.walk(os.path.join(root, "src")):
    for f in fs:
        if f.endswith(".js"): src[os.path.join(dp, f)] = open(os.path.join(dp, f)).read()
src[os.path.join(root, "index.html")] = open(os.path.join(root, "index.html")).read()
allsrc = "\n".join(src.values())
names = [n for n in PROPS if re.search(r"(?m)^\s*(function %s\(|var %s\b)" % (n, n), allsrc)]
for p, s in src.items():
    for m in re.finditer(r'\bon[a-z]+=\\?(["\'])(.*?)\\?\1[ >]', s):
        for n in names:
            if re.search(r"(?<![.\w$'\"/-])%s\s*(\(|\)|,|;|$)" % n, m.group(2)): bad.append("%s: %s" % (os.path.relpath(p, root), m.group(0)[:90]))
if bad: sys.exit("buttons that would crash (write window.name instead):\n  " + "\n  ".join(bad))
print("button check ok (%s)" % ", ".join(names))
