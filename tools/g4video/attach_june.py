#!/usr/bin/env python3
"""Point June's Word Study slot at her film (weeks 1-6). Run from the repo root: python tools/g4video/attach_june.py
Changes only "kind": "audio" to "video" in data/lesson-W-D.json and the page's own copy, and only when the film exists. Safe to run again."""
import glob, os, re
n = 0
for w in range(1, 7):
    for d, k in enumerate(('morphology', 'grammar', 'spelling', 'vocabulary'), 1):
        p = 'guide/june/g4ela-%d-%d-%s' % (w, d, k)
        if not os.path.exists('assets/video/' + p + '.mp4'): print('no film', p); continue
        for f in ['data/lesson-%d-%d.json' % (w, d)] + glob.glob('lesson-%d-%d-*.html' % (w, d)):
            s = open(f, encoding='utf-8', newline='').read()
            t, c = re.subn(r'("kind": )"audio"(,\s*"path": "%s")' % p, r'\1"video"\2', s)
            if c: open(f, 'w', encoding='utf-8', newline='').write(t); n += 1
print(n, 'files changed')
