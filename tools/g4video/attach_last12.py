#!/usr/bin/env python3
"""Point one Word Study slot at its film in the last 12 lessons (8.2, 8.3, 8.4, 9.2, weeks 20-21). Run from the repo root: python tools/g4video/attach_last12.py
Changes only "kind": "audio" to "video" in data/lesson-W-D.json and the page's own copy, and only when the film exists. Safe to run again."""
import glob, os, re
n = 0
P = ['guide/marilla/g4ela-8-2-grammar', 'guide/rachel/g4ela-8-3-spelling', 'guide/matthew/g4ela-8-4-vocabulary', 'guide/diana/g4ela-9-2-grammar']
P += ['guide/marcus/g4ela-%d-%d-%s' % (w, d, k) for w in (20, 21) for d, k in enumerate(('morphology', 'grammar', 'spelling', 'vocabulary'), 1)]
for p in P:
    w, d = re.search(r'g4ela-(\d+)-(\d)', p).groups()
    if not os.path.exists('assets/video/' + p + '.mp4'): print('no film', p); continue
    for f in ['data/lesson-%s-%s.json' % (w, d)] + glob.glob('lesson-%s-%s-*.html' % (w, d)):
        s = open(f, encoding='utf-8', newline='').read()
        t, c = re.subn(r'("kind":\s*)"audio"(,\s*"path":\s*"%s")' % p, r'\1"video"\2', s)
        if c: open(f, 'w', encoding='utf-8', newline='').write(t); n += 1
        elif not re.search(r'"kind":\s*"video",\s*"path":\s*"%s"' % p, s): print('slot not found in', f)
print(n, 'files changed')
