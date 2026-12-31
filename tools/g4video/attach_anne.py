#!/usr/bin/env python3
"""Point one Word Study slot at its film in 12 Anne lessons, weeks 7-13. Run from the repo root: python tools/g4video/attach_anne.py
Changes only "kind": "audio" to "video" in data/lesson-W-D.json and the page's own copy, and only when the film exists. Safe to run again.
8.2, 8.3, 8.4 and 9.2 have no recorded Word Study clip, so they have no film."""
import glob, os, re
n = 0
for p in ['guide/matthew/g4ela-7-2-grammar',
          'guide/marilla/g4ela-7-3-spelling',
          'guide/anne/g4ela-7-4-vocabulary',
          'guide/marilla/g4ela-10-4-grammar',
          'guide/stacy/g4ela-11-3-grammar',
          'guide/matthew/g4ela-11-4-vocabulary',
          'guide/marilla/g4ela-12-2-grammar',
          'guide/josephine/g4ela-12-3-spelling',
          'guide/stacy/g4ela-12-4-vocabulary',
          'guide/diana/g4ela-13-2-grammar',
          'guide/gilbert/g4ela-13-3-spelling',
          'guide/anne/g4ela-13-4-vocabulary']:
    w, d = re.search(r'g4ela-(\d+)-(\d)', p).groups()
    if not os.path.exists('assets/video/' + p + '.mp4'): print('no film', p); continue
    for f in ['data/lesson-%s-%s.json' % (w, d)] + glob.glob('lesson-%s-%s-*.html' % (w, d)):
        s = open(f, encoding='utf-8', newline='').read()
        t, c = re.subn(r'("kind":\s*)"audio"(,\s*"path":\s*"%s")' % p, r'\1"video"\2', s)
        if c: open(f, 'w', encoding='utf-8', newline='').write(t); n += 1
        elif not re.search(r'"kind":\s*"video",\s*"path":\s*"%s"' % p, s): print('slot not found in', f)
print(n, 'files changed')
