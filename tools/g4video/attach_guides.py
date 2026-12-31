#!/usr/bin/env python3
"""Point one Word Study slot a lesson at its film, weeks 14-19. Run from the repo root: python tools/g4video/attach_guides.py
Changes only "kind": "audio" to "video" in data/lesson-W-D.json and the page's own copy, and only when the film exists. Safe to run again.
14.3 is left out on purpose (Matthew's death; Marilla hosts it quietly, with no Word Study clips)."""
import glob, os, re
n = 0
for w in range(14, 20):
    for d, k in enumerate(('morphology', 'grammar', 'spelling', 'vocabulary'), 1):
        if (w, d) == (14, 3): continue
        who = {1: 'gilbert', 2: 'matthew', 4: 'anne'}[d] if w == 14 else 'narrator'
        p = 'guide/%s/g4ela-%d-%d-%s' % (who, w, d, k)
        if not os.path.exists('assets/video/' + p + '.mp4'): print('no film', p); continue
        for f in ['data/lesson-%d-%d.json' % (w, d)] + glob.glob('lesson-%d-%d-*.html' % (w, d)):
            s = open(f, encoding='utf-8', newline='').read()
            t, c = re.subn(r'("kind": )"audio"(,\s*"path": "%s")' % p, r'\1"video"\2', s)
            if c: open(f, 'w', encoding='utf-8', newline='').write(t); n += 1
            elif not re.search(r'"kind": "video",\s*"path": "%s"' % p, s): print('slot not found in', f)
print(n, 'files changed')
