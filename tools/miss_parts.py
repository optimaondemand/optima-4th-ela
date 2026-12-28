#!/usr/bin/env python3
"""Reasons for wrong taps in the word-part games of weeks 7-14, days 2 and 4, plus three spelling words in 7.1 (Dec 26 2026).
Adds only the keys that are missing, in data/lesson-W-D.json and in the page's own copy of it. Safe to run twice."""
import glob, io, json, re
N = {
 '7': {"conversation": "You have a conversation when you talk with somebody. Look for the meaning about talking.", "combine": "You combine flour and eggs to make batter. Look for the meaning about mixing.", "companion": "A companion is a person. Look for the meaning that starts with “someone.”", "connect": "You connect two train cars, and they’re still two train cars. Look for the meaning about joining."},
 '8': {"sub-": "Think of a submarine. Where does it travel?", "inter-": "When you interrupt, you cut in between somebody’s words. Look for the meaning with interrupt and international.", "-rupt": "When a volcano erupts, it breaks open. Look for the meaning about breaking.", "-merge": "When a whale submerges, it goes down into the water. Look for the meaning about dipping."},
 '9': {"over-": "When you oversleep, you sleep too much. Look for the meaning with oversleep in it.", "sub-": "This one is close to under-, so check the words in the parentheses. Which ones start with sub-?", "under-": "This one is close to sub-, so check the words in the parentheses. Which ones start with under-?", "-ground": "It’s what you stand on. Look for the meaning about the earth."},
 '10': {"il-": "All four of these mean not. Check the words in the parentheses. Which ones start with il-?", "ir-": "All four of these mean not. Check the words in the parentheses. Which ones start with ir-?", "im-": "All four of these mean not. Check the words in the parentheses. Which ones start with im-?", "in-": "All four of these mean not. Check the words in the parentheses. Which ones start with in-?"},
 '11': {"anti-": "Antifreeze works against freezing. Look for the meaning about being against something.", "de-": "This one goes at the front of a word. When a plane descends, which way is it going?", "-part": "When a train departs, it goes away from the station. Look for the meaning about leaving.", "-scend": "You can ascend a hill, or descend it. Look for the meaning about climbing."},
 '12': {"port": "A portable radio is one you can carry. Look for the meaning about carrying.", "tract": "A tractor pulls a plow. Look for the meaning about pulling.", "trans-": "A transatlantic ship goes from one side of the ocean to the other. Look for the meaning about going across.", "dis-": "When you’re distracted, your attention goes off in different directions. Look for the meaning about being apart."},
 '13': {"spect": "A spectator watches the game. Look for the meaning about looking.", "struct": "A construction crew puts up a house. Look for the meaning about building.", "in-": "When you inspect a box, you look inside it. Look for the meaning about into.", "de-": "When something is destroyed, it comes down. Look for the meaning about down or away."},
 '14': {"script / scribe": "A scribe was a person who copied books by hand. Look for the meaning about writing.", "ject": "When a printer ejects the paper, it tosses it out. Look for the meaning about throwing.", "pro-": "When you make progress, you move ahead. Look for the meaning about going forward.", "re-": "When you return a book, you take it back. Look for the meaning about back."}}
S = {"box → boxes": "Try saying “boxs.” The x makes you need the extra -es.", "story → stories": "Look at the y at the end of story. It changed to an i, and then -es was added.", "brush → brushes": "Try saying “brushs.” The sh makes you need the extra -es."}
D = lambda d: json.dumps(d, ensure_ascii=False, indent=1)
for w in N:
    for d in (('1',) if w == '7' else ()) + ('2', '4'):
        k = '%s-%s' % (w, d); p = 'data/lesson-%s.json' % k; pg = glob.glob('lesson-%s-*.html' % k)[0]
        raw = io.open(p, encoding='utf-8', newline='').read(); X = json.loads(raw); old = D(X)
        grp, new = ('sort', S) if d == '1' else ('match', N[w])
        t = X.setdefault('miss', {}).setdefault(grp, {})
        for a, b in new.items(): t.setdefault(a, b)
        s = io.open(pg, encoding='utf-8', newline='').read(); nl = '\r\n' if '\r\n' in s else '\n'; s = s.replace('\r\n', '\n')
        if D(X) == old: print(k, 'nothing to add'); continue
        assert s.count(old) == 1, k
        io.open(pg, 'w', encoding='utf-8', newline='').write(s.replace(old, D(X)).replace('\n', nl))
        nd = '\r\n' if '\r\n' in raw else '\n'; assert raw.replace('\r\n', '\n').strip() == old, k
        io.open(p, 'w', encoding='utf-8', newline='').write((D(X) + '\n').replace('\n', nd)); print(k, 'ok')
