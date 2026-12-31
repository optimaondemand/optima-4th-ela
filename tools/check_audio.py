#!/usr/bin/env python3
"""Is every Grade 4 ELA clip recorded? Run from the repo root.

  python tools/check_audio.py             what is still missing, by group (exit code 1 if anything is)
  python tools/check_audio.py --list      every clip still missing, with its file name
  python tools/check_audio.py --attached  also check that the Writer's Workshop clips are connected to the pages

tools/audio_list.json is the list to record: file, voice, voice_id and text for each clip (built Dec 29 2026 by opening
every page in a browser and noting each sound it asked for). This script does not trust that list. It reads the lesson
pages and data files again and also reports any sound a page needs that is not on the list."""
import glob, html, importlib, json, os, re, sys
sys.path.insert(0, 'tools/ww_g4')
A, V = 'assets/audio/', 'assets/video/'
LIST = json.load(open('tools/audio_list.json', encoding='utf-8'))
clips, skip = LIST['clips'], {s['file'] for s in LIST['skip'] + LIST['later']}   # later: Bethany skipped the 48 leftover Anne clips, Dec 29 2026
listed = {c['file'] for c in clips}
problems = []

def ok(p): return os.path.exists(p) and os.path.getsize(p) > 2000
def film(p): return ok(p.replace(A, V, 1)[:-4] + '.mp4')
def slug(w): return re.sub(r'^-+|-+$', '', re.sub(r'[^a-z0-9]+', '-', w.strip().lower()))
def plain(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()

def page_words(h):
    """the same words buildWordSay() in sparkle.js puts a speaker on"""
    out = set(); t = [m for m in re.finditer(r'class="activity-title"[^>]*>(.*?)</div>', h, re.S)]
    for i, m in enumerate(t):
        if not re.match(r'[^A-Za-z]*(Vocabulary|The Four Virtues)', plain(m.group(1))): continue
        a = h[m.end():t[i + 1].start() if i + 1 < len(t) else len(h)]
        out |= {plain(x) for x in re.findall(r'class="fc-word"[^>]*>(.*?)</div>', a, re.S)}
        out |= {plain(x) for x in re.findall(r'class="match-item is-word[^"]*"[^>]*>(.*?)</div>', a, re.S)}
        for x in re.findall(r'class="key-concept-label"[^>]*>(.*?)</div>', a, re.S):
            k = re.search(r'try it together:\s*[“"]([A-Za-z-]+)[”"]|Three-Step Decode:\s*([A-Za-z-]+)', plain(x))
            if k: out.add(k.group(1) or k.group(2))
        for x in re.finditer(r'<strong>([A-Za-z-]+)</strong>(?=(.{0,160}))', a, re.S):
            if re.match(r'\s*(\([^)]*\)\s*)?[—–]\s', html.unescape(re.sub(r'<[^>]+>', '', x.group(2)))): out.add(x.group(1))
        for x in re.findall(r'<div class="flip-card".*?Tap to flip', a, re.S):
            if 'fc-word' not in x:
                k = re.search(r'font-weight:700;">\s*([A-Za-z-]+)\s*</div>', x)
                if k: out.add(k.group(1))
    return {slug(w) for w in out if w and not re.match(r'^-|.*-$', w)}

# 1. the list
miss = {}
for c in clips:
    if not ok(c['file']): miss.setdefault(c['group'], []).append(c)
    elif c['group'] != 'words':
        sec, want = os.path.getsize(c['file']) / 16000.0, len(c['text']) / 15.0     # 128 kbps mp3, about 15 characters a second
        if sec < want * 0.45 or sec > want * 3 + 3: problems.append('odd length (%.0f s, expected about %.0f s): %s' % (sec, want, c['file']))
print('%-34s %6s %8s %8s' % ('GROUP', 'CLIPS', 'RECORDED', 'MISSING'))
for g, name in LIST['groups'].items():
    n = [c for c in clips if c['group'] == g]
    print('%-34s %6d %8d %8d' % (name, len(n), len(n) - len(miss.get(g, [])), len(miss.get(g, []))))

# 2. the pages themselves
seen = set()
for f in sorted(glob.glob('lesson-*-*-*.html')):
    h = open(f, encoding='utf-8').read(); m = re.match(r'lesson-(\d+)-(\d)-', f)
    if not m: continue
    for w in page_words(h):
        p = A + 'words/g4ela-word-%s.mp3' % w; seen.add(p)
        if not ok(p) and p not in listed: problems.append('word on %s is not on the list: %s' % (f, w))
    m2 = re.search(r'<script type="application/json" id="oao-data">(.*?)</script>', h, re.S)
    if not m2: problems.append('no data block: ' + f); continue
    D = json.loads(m2.group(1))
    for slot, x in (D.get('media') or {}).items():
        if x.get('kind') not in ('audio', 'video') or not x.get('path'): continue
        p = A + x['path'] + '.mp3'
        if ok(p) or film(p) or p in skip: continue
        if p not in listed: problems.append('%s on %s is not on the list: %s' % (slot, f, p))
        elif [c for c in clips if c['file'] == p][0]['text'] != (D.get('transcripts') or {}).get(slot): problems.append('words on the page and the list differ: ' + p)
    if '--attached' in sys.argv and D.get('ww'):
        d = D['ww']['demo']; a = d['ask']; want = [(len(d['moves']), d.get('clips')), (1, [d.get('endClip')]), (1, [a.get('clip')]), (len(a['opts']), a.get('clips'))]
        for n, got in want:
            if not got or len(got) != n or not all(got): problems.append('Writer’s Workshop clips not connected: ' + f); break
            for g in got:
                if not ok(g): problems.append('%s points to a missing file: %s' % (f, g))
for w in range(1, 33):
    S = importlib.import_module('spec%02d' % w)
    for d, X in S.DAYS.items():
        r = {'goal-example': X['example'], 'demo-end': X['demo']['end'], 'ask': X['demo']['ask']['q']}
        r.update({'demo-%d' % (i + 1): x['say'] for i, x in enumerate(X['demo']['moves'])})
        r.update({'ask-reply-%d' % (i + 1): o['reply'] for i, o in enumerate(X['demo']['ask']['opts'])})
        for k, say in r.items():
            p = A + 'guide/ww/g4ela-%d-%d-ww-%s.mp3' % (w, d, k); c = [c for c in clips if c['file'] == p]
            if not c: problems.append('Writer’s Workshop line is not on the list: ' + p)
            elif c[0]['text'] != say: problems.append('Writer’s Workshop words and the list differ: ' + p)

if '--list' in sys.argv:
    for g in miss: print(); [print('  ', c['file'], '|', c['voice'], '|', c['text'][:70]) for c in miss[g]]
print('\nVocabulary words with a speaker button: %d. Recorded: %d.' % (len(seen), sum(ok(p) for p in seen)))
print('Problems: %s' % (len(problems) or 'none')); [print('  ', p) for p in problems]
n = sum(map(len, miss.values())); print('\n%s' % ('ALL RECORDED' if not n and not problems else '%d clips still to record, %d problems' % (n, len(problems))))
sys.exit(1 if n or problems else 0)
