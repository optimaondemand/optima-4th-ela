#!/usr/bin/env python3
"""Refreshed Writer's Workshop for G4 ELA, the same daily routine as 3rd grade's approved weeks 18-32
(optima-3rd-ela/tools/g3sparkle/ww_q3.py). Words live in tools/ww_g4/spec<NN>.py; the builders are the
"WRITER'S WORKSHOP ROUTINE" part of sparkle.js and run only when a lesson's DATA has a "ww" block.

Changes ONLY the Writer's Workshop body and these DATA keys: ww, and the Workshop row of todo.
Kept word for word: the task prompt, any card a spec names in `keep`, its graded box, the sentence frames and the whole essay-draft panel.

    python3 tools/ww_g4/ww.py 18            check, then write the four lessons and their data files
    python3 tools/ww_g4/ww.py 18 --clips    print the unrecorded lines and the character count
Run from the repo root on lessons that do not have the routine yet (git checkout them first to rebuild)."""
import glob, html, importlib, json, re, sys
sys.path.insert(0, 'tools/ww_g4')

def read(p):
    raw = open(p, encoding='utf-8', newline='').read()
    return raw.replace('\r\n', '\n'), '\r\n' if '\r\n' in raw else '\n'
def write(p, s, nl): open(p, 'w', encoding='utf-8', newline='').write(s.replace('\n', nl))

def end_of(s, i):
    depth = 0
    for m in re.finditer(r'<div\b|</div>', s[i:]):
        depth += 1 if m.group(0) == '<div' else -1
        if depth == 0: return i + m.end()
    sys.exit('unbalanced')

def H(title, say): return '      <h3 class="chapter-section-title g4w-h">%s</h3>\n      <p class="g4w-ww-say">%s</p>\n' % (title, say)

def body(S, d, X, prompt, box, frames, panel, keep, story=''):
    at = getattr(S, 'DAY_STEP', {}).get(d, d - 1)   # weeks where a day has no workshop
    lis = ''.join('<li%s>%s</li>' % (' class="now"' if i == at else ' class="done"' if i < at else '', n) for i, n in enumerate(S.PATH))
    b = ('      <div class="g4w-goal">\n        <p class="g4w-ww-today">Today: <strong>%s</strong></p>\n'
         '        <div class="g4w-eg"><button type="button" class="g4w-hear-eg" aria-label="Hear the example">🔊</button><p class="g4w-eg-t">%s</p></div>\n'
         '        <p class="g4w-arc-k">%s</p><ol class="g4w-arc">%s</ol>\n      </div>\n') % (X['today'], X['example'], S.PATH_LABEL, lis)
    b += H(X['demo']['title'], 'Tap <b>Play</b>. Then answer Sam’s question.') + '      <div class="g4w-demo-host"></div>\n'
    b += H(X['guessH'], X['guessSay']) + '      <div class="g4w-guess-host" data-guess="ww"></div>\n'
    tale = H(X['storyH'], X['storySay']) + '      ' + story + '\n' if X.get('storyH') else ''   # weeks 7-14: the My Story box is its own step on writing days
    if keep: b += H(X.get('keepH', 'Think first'), X.get('keepSay', 'Read this and think about it. You don’t write yet.')) + '      ' + keep + '\n'
    if not X.get('storyAfter'): b += tale
    b += H(X['turnH'], X['turnSay'])
    b += '      <div class="g4w-box">\n      <div class="g4w-carry-host"></div>\n'
    if X.get('tips'): b += '      <ul class="g4w-moves">%s</ul>\n' % ''.join('<li>%s</li>' % m for m in X['tips'])
    b += '      ' + prompt + '\n      ' + box + '\n'
    if frames: b += '      <details class="g4w-frames"><summary>👆 Sentence frames you can borrow</summary>\n        ' + frames + '\n      </details>\n'
    if story and not tale: b += '      ' + story + '\n'   # planning days: onestep.js keeps the My Story box hidden, saved text is safe
    b += '      </div>\n'
    if X.get('storyAfter'): b += tale
    b += H('Check your work', 'Tap each line that is true. Three taps save this page to your notebook.') + '      <div class="g4w-wwcheck-host"></div>\n'
    return b + ('      ' + panel + '\n    ' if panel else '    ')

def connection(old, box):
    """Weeks 26-32: the task is a "Writing Connection". Every piece of it stays word for word: the opening thought becomes
    its own step, the sentence frame folds under the box, and the rest sits right above the box."""
    kids, i = [], old.index('>') + 1; stop = old.index(box)
    while True:
        m = re.compile(r'<(div|p)\b').search(old, i, stop)
        if not m: break
        j = end_of(old, m.start()) if m.group(1) == 'div' else old.index('</p>', i) + 4
        assert not old[i:m.start()].strip(), old[i:m.start()]
        kids.append(old[m.start():j]); i = j
    keep = [k for k in kids if 'callout-think' in k[:40]]
    fr = [k for k in kids if 'Sentence Frame' in k or 'Sentence frame' in k]
    return keep, '\n      '.join(k for k in kids if k not in keep + fr), '\n'.join(fr)

def check(S):
    for d, X in S.DAYS.items():
        doc = X['demo']['doc']
        for i, mv in enumerate(X['demo']['moves']):
            f = mv.get('find')
            if f and f not in doc: sys.exit('day %d move %d: %r is not on Sam’s page' % (d, i, f))
            j = doc.find(f) if f else -1
            if mv['act'] == 'type': doc = doc[:j + len(f)] + mv['text'] + doc[j + len(f):] if j >= 0 else doc + mv['text']
            elif mv['act'] == 'replace': doc = doc[:j] + mv['text'] + doc[j + len(f):]
            elif mv['act'] == 'strike': doc = doc[:j] + doc[j + len(f):]
        assert len(X['demo']['ask']['opts']) == 4 and all(o['reply'] for o in X['demo']['ask']['opts'])
        assert sum(o['ok'] for o in X['guess']['opts']) == 1 and all(o['why'] for o in X['guess']['opts'])
        assert len(X['items']) == 3 and X['next']

def apply(week):
    S = importlib.import_module('spec%02d' % week); check(S)
    for d, X in S.DAYS.items():
        f, = glob.glob('lesson-%d-%d-*.html' % (week, d)); s, nl = read(f)
        if 'g4w-goal' in s: sys.exit(f + ' already has the routine; git checkout it first')
        boxes = re.findall(r'<textarea[^>]*\bid="([^"]+)"', s)
        t = s.rindex('activity-title"', 0, s.index('id="journal-writing"')); name = html.unescape(re.match(r'[^>]*>([^<]*)', s[t:]).group(1))
        b = s.index('<div class="activity-body">', t); e = end_of(s, b); old = s[b:e]
        box = re.search(r'<textarea class="journal-box" id="journal-writing".*?</textarea>', old, re.S).group(0)
        if 'Workshop' in name:
            prompt = re.search(r'<div class="textbox-prompt">.*?</div>', old, re.S).group(0)
            def card(label):   # a whole colored card, found by its label
                i = old.rindex('<div class="key-concept"', 0, old.index(label)); return old[i:end_of(old, i)]
            frames = re.search(r'Sentence Frames You Can Borrow.*?(<ul.*?</ul>)', old, re.S)
            frames = frames.group(1) if frames else ''
            if X.get('framesCard'): frames = re.search(r'</div>\s*(<p.*</p>)', card(X['framesCard']), re.S).group(1)
            keep = X.get('keep') or []; keep = [card(k).replace('<table', '<div style="overflow-x:auto"><table').replace('</table>', '</table></div>') for k in ([keep] if isinstance(keep, str) else keep)]   # wide charts scroll on a phone
        else: keep, prompt, frames = connection(old, box)
        story = ''
        if 'id="my-story"' in old:
            i = old.rindex('<div class="key-concept"', 0, old.index('id="my-story"')); story = old[i:end_of(old, i)]
            if X.get('storyOff'): story = story.replace('class="key-concept"', 'class="key-concept os-story-off"', 1)
        parts = keep + [prompt, box, frames, story]; keep = '\n      '.join(keep)
        p = old.find('<!-- ESSAY SO FAR PANEL -->'); panel = old[p:end_of(old, old.index('<div', p))] if p >= 0 else ''
        s = s[:b] + '<div class="activity-body">\n' + body(S, d, X, prompt, box, frames, panel, keep, story) + '</div>' + s[e:]
        now = re.findall(r'<textarea[^>]*\bid="([^"]+)"', s); assert boxes == now or 'my-story' in now and sorted(boxes) == sorted(now), 'answer boxes changed'
        assert all(x in s for x in parts + [panel])
        assert s.count('<div') == s.count('</div>'), (f, s.count('<div') - s.count('</div>'))
        jf = 'data/lesson-%d-%d.json' % (week, d); js, jnl = read(jf); D = json.loads(js)
        D['ww'] = dict(who=X.get('who', S.WHO), demo=X['demo'], guess=[dict(id='ww', **X['guess'])],
                       studio=dict(boxes=['journal-writing'], label=X['title'], glasses=S.GLASSES, stronger=False, mic=False),
                       check=dict(box='journal-writing', title=X['title'], items=X['items'], next=X['next'], min=X.get('min', 40)),
                       carry=[dict(lid=l, title=n) for l, n in X['carry']], carryTitle=X['carryTitle'])
        if week > 25: D['ww']['carryNone'] = 'Your earlier writing isn’t saved on this computer. You can open it in Canvas.'
        row, = [r for r in D.get('todo', []) if re.search(r['find'], name) or r['find'] == 'Writer.s Workshop'] or [dict(steps=[])]; copies = any('Copy today' in x for x in row['steps'])
        row['steps'] = ['Listen to today’s goal.', 'Play Sam’s demo and answer his question.', 'Try the practice question.', X['todo'], 'Tap the three check lines.', 'Add the new part to your essay draft.' if panel else 'Tap Copy today’s writing and paste it into your own document.'][:6 if panel or copies else 5]
        text = json.dumps(D, ensure_ascii=False, indent=1) + '\n'
        s, n = re.subn(r'(<script type="application/json" id="oao-data">\n).*?(</script>)', lambda m: m.group(1) + text + m.group(2), s, count=1, flags=re.S); assert n == 1
        write(f, s, nl); write(jf, text, jnl); print('wrote', f, len(s.encode()), 'bytes')

def clips(week):
    S = importlib.import_module('spec%02d' % week); tot = {}
    for d, X in S.DAYS.items():
        rows = [('goal-example', 'guide', X['example'])]
        rows += [('demo-%d' % (i + 1), m['who'], m['say']) for i, m in enumerate(X['demo']['moves'])]
        rows += [('demo-end', 'guide', X['demo']['end']), ('ask', 'writer', X['demo']['ask']['q'])]
        rows += [('ask-reply-%d' % (i + 1), 'writer', o['reply']) for i, o in enumerate(X['demo']['ask']['opts'])]
        for name, who, say in rows:
            tot.setdefault((d, who), [0, 0]); tot[(d, who)][0] += 1; tot[(d, who)][1] += len(say)
            print('| g4ela-%d-%d-ww-%s.mp3 | %s | %s | %d |' % (week, d, name, X.get('who', S.WHO)[who]['name'], say, len(say)))
    print('\nTOTALS'); [print(week, d, S.DAYS[d].get('who', S.WHO)[w]['name'], *v) for (d, w), v in tot.items()]
    print('all', sum(v[0] for v in tot.values()), 'clips', sum(v[1] for v in tot.values()), 'characters')

if __name__ == '__main__':
    w = int(sys.argv[1]); clips(w) if '--clips' in sys.argv else apply(w)
