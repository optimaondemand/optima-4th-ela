#!/usr/bin/env python3
"""Record the Grade 4 ELA clips in tools/audio_list.json with ElevenLabs. Run from the repo root.

  python tools/record_audio.py --dry-run                     clips, characters and credits left. No recording.
  python tools/record_audio.py --samples                     the shortest long-enough clip for each voice, so Bethany can listen
  python tools/record_audio.py --group words                 record one group: words, june, poems, ww or films
  python tools/record_audio.py --later                       the 44 leftover Anne clips Bethany skipped on Dec 29 2026. Only if she asks.
  python tools/record_audio.py --group ww --weeks 1-8        only these weeks of a group
  python tools/record_audio.py --file assets/audio/...mp3    record one clip

The key comes only from ELEVENLABS_API_KEY and is never printed. One API call per clip, never retried. A clip whose mp3
exists is skipped, so the same command can be run again after a stop. A line the same voice already said, word for word,
is copied. Every new clip is brought to the loudness of the clips we have (about -20 LUFS) and added to clip-log.json."""
import argparse, glob, hashlib, json, os, re, shutil, subprocess, sys, urllib.error, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cliplog
for _d in glob.glob(os.path.join(os.environ.get('LOCALAPPDATA', ''), 'Microsoft', 'WinGet', 'Packages', 'Gyan.FFmpeg*', 'ffmpeg-*', 'bin')):
    os.environ['PATH'] = _d + os.pathsep + os.environ.get('PATH', '')
MODEL, TARGET, CEIL = 'eleven_v4', -20.0, 10 ** (-2.0 / 20)
L = json.load(open('tools/audio_list.json', encoding='utf-8')); CLIPS = L['clips']
have = lambda f: os.path.exists(f) and os.path.getsize(f) > 2000
same = lambda c: (c['voice_id'], c['text'])

def credits():
    k = os.environ.get('ELEVENLABS_API_KEY')
    if not k: return None
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request('https://api.elevenlabs.io/v1/user/subscription', headers={'xi-api-key': k}), timeout=30))
        return r['character_limit'] - r['character_count']
    except Exception: return None

def todo(cs):
    """-> (clips to record, clips to copy)"""
    done = {same(c): c['file'] for c in CLIPS if have(c['file'])}; new, copy = [], []
    for c in cs:
        if have(c['file']): continue
        if same(c) in done: copy.append(c)
        else: new.append(c); done[same(c)] = c['file']
    return new, copy

def dry(cs):
    print('%-34s %7s %7s %7s %10s' % ('GROUP', 'ON DISK', 'COPY', 'RECORD', 'CHARACTERS')); T = [0, 0]
    for g, name in L['groups'].items():
        x = [c for c in cs if c['group'] == g]
        if not x: continue
        n, k = todo(x); ch = sum(len(c['text']) for c in n); T[0] += len(n); T[1] += ch
        print('%-34s %7d %7d %7d %10d' % (name, sum(have(c['file']) for c in x), len(k), len(n), ch))
    print('%-34s %7s %7s %7d %10d' % ('TOTAL', '', '', *T)); c = credits()
    print('Credits left on the account: %s' % ('unknown (no key, or the account could not be read)' if c is None else format(c, ',')))

def ff(*a): return subprocess.run(['ffmpeg', '-nostats', '-hide_banner', *a], capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
def level(p):
    if not shutil.which('ffmpeg'): return False
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', ff('-i', p, '-af', 'ebur128', '-f', 'null', '-')); g = TARGET - float(m[-1]) if m and float(m[-1]) > -60 else None
    if g is None:      # under 0.4 seconds: too short to measure that way, so use the peak
        k = re.findall(r'max_volume: (-?[\d.]+) dB', ff('-i', p, '-af', 'volumedetect', '-f', 'null', '-'))
        if not k: return False
        g = -5 - float(k[-1])
    if abs(g) < 0.3: return True
    t = p + '.lvl.mp3'; ff('-y', '-i', p, '-af', 'volume=%.2fdB,alimiter=limit=%.4f:level=disabled' % (g, CEIL), '-ar', '44100', '-b:a', '128k', t)
    if not have(t):
        if os.path.exists(t): os.remove(t)
        return False
    os.replace(t, p); return True

def log(cs):
    f = 'clip-log.json'; rows = {r['file']: r for r in json.load(open(f, encoding='utf-8'))}
    for c in cs:
        b = open(c['file'], 'rb').read(); m = re.match(r'assets/audio/guide/(\w+)/', c['file'])
        v = m.group(1) if m and m.group(1) != 'ww' else c['voice'].lower()
        rows[c['file']] = dict(repo='optima-4th-ela', grade='4', subject='ela', voice=v, file=c['file'], text=c['text'], key=cliplog.norm(c['text']), chars=len(c['text']),
                               kind='speech', script_source='tools/audio_list.json', bytes=len(b), md5=hashlib.md5(b).hexdigest())
    t = f + '.tmp'; json.dump([rows[k] for k in sorted(rows)], open(t, 'w', encoding='utf-8'), ensure_ascii=False, indent=0); os.replace(t, f)

def run(cs):
    key = os.environ.get('ELEVENLABS_API_KEY')
    if not key: sys.exit('ELEVENLABS_API_KEY is not set')
    new, _ = todo(cs); used, failed, made, quiet = 0, [], [], []
    try:
        for i, c in enumerate(new, 1):
            q = urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/%s?output_format=mp3_44100_128' % c['voice_id'],
                                       data=json.dumps({'text': c['text'], 'model_id': MODEL}).encode('utf-8'), headers={'xi-api-key': key, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
            try:
                b = urllib.request.urlopen(q, timeout=180).read()      # one call, never retried
                if len(b) < 2000: raise RuntimeError('only %d bytes came back' % len(b))
            except urllib.error.HTTPError as e:
                msg = e.read()[:200].decode('utf-8', 'replace'); failed.append(c['file']); print('FAILED %s: %s %s' % (c['file'], e.code, msg))
                if e.code in (401, 402, 403) or 'quota' in msg: print('Stopping: the account refused the request.'); break
                continue
            except Exception as e: failed.append(c['file']); print('FAILED %s: %s' % (c['file'], e)); continue
            os.makedirs(os.path.dirname(c['file']), exist_ok=True); t = c['file'] + '.part'; open(t, 'wb').write(b); os.replace(t, c['file'])
            used += len(c['text']); made.append(c)
            if not level(c['file']): quiet.append(c['file'])
            print('%d/%d %s (%s, %d)' % (i, len(new), c['file'], c['voice'], len(c['text'])), flush=True)
            if len(made) % 25 == 0: log(made[-25:])
        for c in todo(cs)[1]:
            src = [x['file'] for x in CLIPS if same(x) == same(c) and have(x['file'])][0]
            os.makedirs(os.path.dirname(c['file']), exist_ok=True); shutil.copyfile(src, c['file']); made.append(c); print('copied', c['file'])
    finally:
        if made: log(made)
    print('\nCharacters used: %d. New clips: %d. Failed: %d. Not leveled: %d.' % (used, len(made), len(failed), len(quiet)))
    for f in failed: print('  FAILED', f)
    for f in quiet: print('  not leveled', f)

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--dry-run', action='store_true'); ap.add_argument('--samples', action='store_true')
    ap.add_argument('--group', choices=list(L['groups'])); ap.add_argument('--weeks'); ap.add_argument('--later', action='store_true'); ap.add_argument('--file'); a = ap.parse_args(); cs = CLIPS
    if a.later: cs = L['later']; CLIPS.extend(cs); L['groups'] = {'anne': 'Leftover Anne clips, weeks 7-12'}
    if a.group: cs = [c for c in cs if c['group'] == a.group]
    if a.weeks:
        lo, hi = (a.weeks.split('-') * 2)[:2]; cs = [c for c in cs if re.match(r'\d+\.', c['where']) and int(lo) <= int(c['where'].split('.')[0]) <= int(hi)]
    if a.file: cs = [c for c in CLIPS if c['file'] == a.file.replace('\\', '/')] or sys.exit('not on the list: ' + a.file)
    if a.samples:
        by = {}
        for c in CLIPS:
            n = len(c['text']); v = c['voice']
            if (c['group'] == 'words' if v == 'Opti' and v not in by else n >= 90) and (v not in by or n < len(by[v]['text'])) : by[v] = c
        cs = list(by.values())
    if a.dry_run: dry(cs)
    elif not (a.group or a.file or a.samples or a.later): sys.exit('say --group, --file, --samples or --dry-run')
    else: run(cs)
