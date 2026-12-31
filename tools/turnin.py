"""Five turned-in answers per lesson, weeks 1-32 (Bethany, Dec 25 2026). Run from the repo root. Safe to run again.
Puts the assets/js/oao-turnin.js line on every lesson, says so on the page, and names the standards bar CPALMS."""
import glob, re, sys
Q = ['q1', 'q2', 'q3']
ODD = {  # lessons whose five are not "three chapter questions + the day's Word Study + the writing box"
  '21-4': ['q4', 'q2', 'q3', 'morph', 'writing'], '22-2': ['q4', 'q2', 'q3', 'morph', 'writing'],
  '25-1': ['q1', 'q2', 'q4', 'morph', 'writing'], '25-2': ['q1', 'q3', 'q4', 'grammar', 'writing'],
  '24-3': Q + ['spelling', 'grammar'], '25-3': Q + ['spelling', 'grammar'],
  '5-3': Q + ['grammar', 'writing'],
  '32-3': ['spelling', 'intro'] + Q,
  '6-3': Q + ['writing'], '6-4': Q + ['writing'],  # week 6 has only four boxes until it is sparkled
}
LINK = '<link rel="stylesheet" href="assets/css/readable.css">'
OLD = 'Everything you typed is gathered below. Copy to paste into Canvas, or download as a PDF.'
NEW = 'The answers you turn in are gathered below. Copy them and paste them into Canvas. Your other boxes are practice, so they stay on this page. The download is yours to keep.'
def rd(f): return open(f, encoding='utf-8', newline='').read()
def wr(f, s): open(f, 'w', encoding='utf-8', newline='').write(s)
def pick(key, have):
    if key in ODD: return ODD[key]
    day = int(key.split('-')[1])
    order = [['morph', 'morphology', 'swyk'], ['grammar', 'morph'], ['spelling', 'morph', 'grammar'], ['vocab', 'vocabulary', 'swyk', 'morph']][day - 1]
    if int(key.split('-')[0]) in range(15, 24): order = ['morph']
    return Q + [next(x for x in order if x in have), next(x for x in ('writing', 'rwm-mimic', 'rwm') if x in have)]
n = 0
for w in range(1, 33):
    for d in range(1, 5):
        f, = glob.glob(f'lesson-{w}-{d}-*.html'); s = rd(f); key = f'{w}-{d}'
        if 'oao-turnin.js' in s: continue
        nl = '\r\n' if '\r\n' in s else '\n'
        body = re.sub(r'<script.*?</script>', '', s, flags=re.S)
        ids = re.findall(r'<textarea[^>]*\bid="([^"]+)"', body)
        five = ['journal-' + x for x in pick(key, {i[8:] for i in ids if i.startswith('journal-')})]
        assert all(ids.count(i) == 1 for i in five) and len(set(five)) == (4 if key in ('6-3', '6-4') else 5), (f, five)
        draft = next((i for i in ('my-story', 'journal-essay-draft') if i in ids), '')
        tag = f'<script src="assets/js/oao-turnin.js" data-boxes="{" ".join(five)}"' + (f' data-draft="{draft}"' if draft else '') + '></script>'
        assert s.count(LINK) == 1 and s.count(OLD) == 1, f
        s = s.replace(LINK, tag + nl + LINK).replace(OLD, NEW.replace(' The download is yours to keep.', '') if w == 32 else NEW)
        s = re.sub(r' (?:—|&mdash;) including your three RWM responses from the Reading tab', '', s)
        wr(f, s); n += 1
        print(key, ' '.join(x[8:] for x in five), '+ ' + draft if draft else '')
b = 0
for f in glob.glob('*.html') + ['tools/add_project_bars.py']:
    s = rd(f)
    if 'Florida B.E.S.T.' in s: wr(f, s.replace('Florida B.E.S.T.', 'CPALMS')); b += 1
for f, a, z in [('parent-guide-week-21.html', ' (4 on Day 4)', ''), ('parent-guide-week-22.html', ' (4 on Day 2)', ''), ('parent-guide-week-25.html', '3 or 4 source questions', '3 source questions')]:
    s = rd(f)
    if a in s: wr(f, s.replace(a, z))
def js(f, a, z):
    s = rd(f)
    if z in s: return
    assert s.count(a) == 1, (f, a, s.count(a)); wr(f, s.replace(a, z))
js('sparkle.js', "var added = Array.prototype.filter.call(", "var added = window.OAO_TURNIN ? [] : Array.prototype.filter.call(")
js('sparkle.js', "if (copia.length) {", "if (copia.length && !window.OAO_TURNIN) {")
js('sparkle.js', "if (out && typeof pick === 'number') out.value +=", "if (out && !window.OAO_TURNIN && typeof pick === 'number') out.value +=")
js('sparkle.js', "o = document.getElementById('gatheredOutput');\n    if (o) {".replace('\n', '\r\n' if '\r\n' in rd('sparkle.js') else '\n'), "o = document.getElementById('gatheredOutput');\n    if (o && !window.OAO_TURNIN) {".replace('\n', '\r\n' if '\r\n' in rd('sparkle.js') else '\n'))
js('onestep.js', "if (out && ta && ta.value.trim() && out.value", "if (out && ta && !window.OAO_TURNIN && ta.value.trim() && out.value")
js('assets/js/oao-video-questions.js', "else if (q.type === 'write' && s.text", "else if (q.type === 'write' && !window.OAO_TURNIN && s.text")
print('lessons', n, 'CPALMS files', b)
# 1.1: delirious is delirium + -ous, not de- + liri + -ous
f, = glob.glob('lesson-1-1-*.html'); s = rd(f)
if '>liri<' in s:
    s, a = re.subn(r'<span class="decode-part decode-part-affix">de-</span>\s*<span class="decode-part-plus">\+</span>\s*<span class="decode-part decode-part-root">liri</span>', '<span class="decode-part decode-part-root">delirium</span>', s)
    s, c = re.subn(r'<strong>De-</strong> can mean "away from\.".*?away from clear thinking\.', '<strong>Delirium</strong> is a mixed-up state of mind that can come with a high fever. The suffix <strong>-ous</strong> means "full of." We drop the <strong>-um</strong> and add <strong>-ous</strong>. So <em>delirious</em> = "full of delirium," or very mixed up.', s)
    assert (a, c) == (1, 1); wr(f, s)
