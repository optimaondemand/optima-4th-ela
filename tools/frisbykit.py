"""Shared builder for the Mrs. Frisby weeks (2-6). build_wkNN.py holds the words; this turns them into data/lesson-W-D.json.
Guide: June, a made-up farm kid (Bethany, Dec 26 2026; no characters from a book under copyright). Voice B4wUDSZmHFnxqY60nxXm, eleven_v4."""
import io, json, os
from frisby_plates import PLATES
hint = lambda h1, why: {"h1": h1, "why": why}
def dol(*a): return {"a": dict(zip(("raw", "fixed", "why"), a[:3])), "b": dict(zip(("raw", "fixed", "why"), a[3:]))}
fl = lambda q, n: {"quote": q, "count": n}
def catcher(title, intro, end, *f): return {"title": title, "intro": intro, "layout": "row", "fields": [{"label": l, "hint": h, "rows": 3} for l, h in f], "end": {"label": end, "hint": ""}}
def build(week, L, T, V, NOTES, WATCH, WS, WORD, READ, WRITE, daily=True, budget=950, lens=True, steps=None):      # steps: other What to do steps, by activity title (week 6 has no chapters)
    for d in L:
        X = L[d]; ws, lab = WS[d]; W1 = WATCH[d] if isinstance(WATCH, dict) else WATCH      # week 5 watches for two virtues
        X["notes"] = dict(X.get("notes", {}), vocab=V[d] if isinstance(V, dict) else V, **NOTES)
        if X.get("virtue"): X["virtue"].update(kicker="%s Watch · after you read" % W1, icon="🐭", name=W1.lower())
        m = {s: {"kind": "audio", "path": "guide/june/g4ela-%d-%d-%s" % (week, d, s), "label": "June’s welcome" if s == 'welcome' else "June · " + {"read": "before you read", "chapter": "before you write"}.get(s, lab)} for s in T[d]}
        for off in ("guide1", "guide2", "guide3", "rwm", "copia"): m[off] = {"kind": ""}
        t = [("What Good Readers", ["Read the tip and the lenses.", "Tap the lens you will use today.", "Keep it in mind as you read. You will use it at the end. Your note boxes are on the Reading tab."]),
             ("Daily Oral", ["Tap each yellow part of the first sentence to see why it is correct.", "Pick Sentence A or Sentence B.", "Type it the right way in the box, then tap Check My Work."])] + WORD[d]
        if READ.get(d): t.append((r"^\s*\S*\s*Read:", ["Read the Pause & Think questions first.", "Open your book and read %s." % READ[d], "Stop at each question and think of your answer.", "As you read, fill in the %s boxes." % X["wgrd"]["catcher"]["title"].rstrip('?'), "After you read, do the %s Watch at the end of this tab." % W1]))
        t += [("Chapter Thinking", ["Pick Explorer or Scholar.", "Answer all three questions in full sentences.", "Use a detail from the book in every answer. The hint under each question helps.", "Last, write one or two sentences about your reading lens."]),
              ("Word Study Connection", ["Nothing to do here. Your Word Study answer shows up in your work below."]),
              ("Writer.s Workshop", ["Listen to today’s goal.", "Play Sam’s demo and answer his question.", "Try the practice question.", WRITE[d], "Tap the three check lines."])]
        X["plate"] = PLATES['%d-%d' % (week, d)]
        X.update(media=m, transcripts=T[d], navFixes=True, lens=lens, todo=[{"find": f, "steps": (steps or {}).get(f, s)} for f, s in t])
        p = 'data/lesson-%d-%d.json' % (week, d)
        if os.path.exists(p):                      # keep the Writer's Workshop block that tools/ww_g4/ww.py added
            ww = json.load(io.open(p, encoding='utf-8')).get('ww')
            if ww: X['ww'] = ww
        io.open(p, 'w', encoding='utf-8').write(json.dumps(X, ensure_ascii=False, indent=1) + '\n')
        n = sum(map(len, T[d].values())); assert n <= budget * .95, (week, d, n); print('%d.%d' % (week, d), {k: len(x) for k, x in T[d].items()}, n, '/', budget)
