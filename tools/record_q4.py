#!/usr/bin/env python3
"""Batch-record G4 ELA Q4 (weeks 25-32) guide clips with ElevenLabs (audio slots AND Word Study video slots).

  python tools/record_q4.py --dry-run [--week 25]          every clip, chars, reuse/new, weekly totals (no network, no key)
  python tools/record_q4.py --clip g4ela-26-1-welcome      record ONE clip
  python tools/record_q4.py --all                          record everything not yet on disk (week by week, credits per week)

Source of truth: data/lesson-W-D.json  media.<slot>.path + transcripts.<slot>
(cross-checked against Planning docs/g4-record-q4.md; any difference is reported and stops a real run).

Rules: key only from ELEVENLABS_API_KEY (never printed); one API call per clip, never retried
(first API error stops the run); a clip whose mp3 is already on disk is skipped; a script the
same voice already recorded word-for-word (tools/cliplog.py, EXACT match only) is copied, not re-recorded.
"""
import os, re, sys, json, shutil, argparse, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
sys.path.insert(0, HERE)
import cliplog

MODEL = 'eleven_v4'
VOICES = {'marcus': 'FsK9b8Cv2pGkFUtfpOyM', 'nell': 'VNHNa6nN6yJdVF3YRyuF', 'opti': 'LRkukhGJZOFsyrZCwQaZ'}
WEEK_VOICE = {25: 'marcus', 26: 'nell', 27: 'nell', 28: 'nell', 29: 'nell', 30: 'nell', 31: 'opti', 32: 'opti'}
WEEKS = range(25, 33)
MD = os.path.join(ROOT, 'Planning docs', 'g4-record-q4.md')

def md_scripts():
    out = {}
    for line in open(MD, encoding='utf8'):
        m = re.match(r'\|\s*`([^`]+)`\s*\|\s*(\w+)\s*\|\s*(.*?)\s*\|\s*$', line)
        if m: out[m.group(1)] = m.group(3)
    return out

def plan(weeks):
    md = md_scripts(); log = cliplog.load(); rows = []; problems = []
    for w in weeks:
        for d in (1, 2, 3, 4):
            f = os.path.join(ROOT, 'data', 'lesson-%d-%d.json' % (w, d))
            if not os.path.exists(f): problems.append('missing ' + f); continue
            j = json.load(open(f, encoding='utf8'))
            for slot, m in (j.get('media') or {}).items():
                if not m.get('kind') or not m.get('path'): continue
                text = (j.get('transcripts') or {}).get(slot, '')
                path = m['path']
                voice = path.split('/')[1] if path.startswith('guide/') else '?'
                if voice != WEEK_VOICE[w]: problems.append('%s: voice folder %s, expected %s' % (path, voice, WEEK_VOICE[w]))
                if not text: problems.append('%s: no transcript in DATA' % path)
                if path not in md: problems.append('%s: not in md' % path)
                elif cliplog.norm(md[path]) != cliplog.norm(text): problems.append('%s: md and DATA scripts differ' % path)
                out = os.path.join(ROOT, 'assets', 'audio', path + '.mp3')
                same, _ = cliplog.lookup(log, text, voice)
                reuse = None
                for r in same:
                    p = os.path.join(ROOT, r['file'])
                    if r['repo'] == os.path.basename(ROOT) and os.path.exists(p) and os.path.abspath(p) != os.path.abspath(out):
                        reuse = p; break
                rows.append(dict(week=w, lesson='%d-%d' % (w, d), slot=slot, kind=m['kind'], path=path, voice=voice, text=text,
                                 chars=len(text), out=out, exists=os.path.exists(out), reuse=reuse))
    for p in set(md) - {r['path'] for r in rows}:
        if any(p.startswith('guide/%s/g4ela-%d-' % (WEEK_VOICE[w], w)) for w in weeks): problems.append('%s: in md but not in DATA' % p)
    return rows, problems

def status(r):
    return 'ON DISK-skip' if r['exists'] else ('REUSE ' + os.path.relpath(r['reuse'], ROOT) if r['reuse'] else 'NEW')

def dry_run(rows, problems):
    grand = 0
    for w in sorted({r['week'] for r in rows}):
        wr = [r for r in rows if r['week'] == w]
        for r in wr: print('%-36s %-5s %4d  %s' % (r['path'].split('/')[-1], r['kind'], r['chars'], status(r)))
        new = [r for r in wr if not r['exists'] and not r['reuse']]
        t = sum(r['chars'] for r in new); grand += t
        print('--- week %d (%s): %d clips, %d chars to record (%d reused, %d on disk)\n' % (
            w, WEEK_VOICE[w], len(new), t, sum(1 for r in wr if r['reuse'] and not r['exists']), sum(1 for r in wr if r['exists'])))
    print('GRAND TOTAL: %d chars across %d clips' % (grand, sum(1 for r in rows if not r['exists'] and not r['reuse'])))
    print('PROBLEMS: %s' % ('none' if not problems else ''))
    for p in problems: print('  ' + p)

def record(r):
    """-> credits used (chars). One call, no retry."""
    if r['exists']: print('skip (on disk):', r['path']); return 0
    os.makedirs(os.path.dirname(r['out']), exist_ok=True)
    if r['reuse']:
        shutil.copyfile(r['reuse'], r['out']); print('reused %s <- %s' % (r['path'], os.path.relpath(r['reuse'], ROOT))); return 0
    key = os.environ.get('ELEVENLABS_API_KEY')
    if not key: sys.exit('ELEVENLABS_API_KEY is not set')
    req = urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/%s?output_format=mp3_44100_128' % VOICES[r['voice']],
        data=json.dumps({'text': r['text'], 'model_id': MODEL}).encode('utf8'),
        headers={'xi-api-key': key, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    try:
        audio = urllib.request.urlopen(req, timeout=180).read()   # ONE call, no retry
    except urllib.error.HTTPError as e:
        sys.exit('API error %s for %s (not retried): %s' % (e.code, r['path'], e.read()[:200]))
    open(r['out'], 'wb').write(audio)
    print('recorded %s (%d chars)' % (r['path'], r['chars']))
    return r['chars']

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--dry-run', action='store_true'); ap.add_argument('--week', type=int)
    ap.add_argument('--clip'); ap.add_argument('--all', action='store_true')
    a = ap.parse_args()
    rows, problems = plan([a.week] if a.week else WEEKS)
    if a.dry_run: dry_run(rows, problems); sys.exit()
    if problems: sys.exit('PROBLEMS, not recording:\n  ' + '\n  '.join(problems))
    if a.clip:
        rows = [r for r in rows if r['path'].split('/')[-1] == a.clip]
        if len(rows) != 1: sys.exit('clip not found: %s' % a.clip)
        print('credits (chars) used:', record(rows[0]))
    elif a.all:
        total = 0
        for w in sorted({r['week'] for r in rows}):
            wc = sum(record(r) for r in rows if r['week'] == w); total += wc
            print('=== week %d credits (chars): %d' % (w, wc))
        print('TOTAL credits (chars):', total)
    else: sys.exit('give --clip NAME, --all, or --dry-run')
