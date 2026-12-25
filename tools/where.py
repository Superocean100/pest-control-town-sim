#!/usr/bin/env python3
"""Which file a line of a published bundle came from, for reading error reports.
  python3 tools/where.py beta game3.js:812      (build first: python3 tools/build_site.py beta)"""
import os, re, sys
if len(sys.argv) != 3 or ":" not in sys.argv[2]: sys.exit(__doc__)
name, line = sys.argv[2].split(":")[:2]; line = int(line)
www = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site", sys.argv[1], "www", "src")
p = next((os.path.join(d, name) for d, _, f in os.walk(www) if name in f), None)
if not p: sys.exit("no such file in the built site: " + name)
at = None
for i, l in enumerate(open(p, encoding="utf-8"), 1):
    m = re.match(r"/\*== (.+) ==\*/$", l)
    if m: at = (m.group(1), i)
    if i == line: print("%s:%d" % (at[0], i - at[1]) if at else p + ":" + str(i)); print(l.rstrip()[:300]); break
