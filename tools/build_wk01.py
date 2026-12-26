#!/usr/bin/env python3
"""Writes data/lesson-1-1..4.json (week 1, Mrs. Frisby and the Rats of NIMH, Ch. 1-6). Dec 26 2026.
Every story fact was checked against the book. The guide is June, a made-up twelve-year-old farm kid (Bethany, Dec 26: no characters from a book under copyright).
Her facts: vegetable farm, field notebook, grandpa who fixes the tractor, dad, brother who is five, barn cat, goat. Her voice is B4wUDSZmHFnxqY60nxXm on eleven_v4 (Clara's voice in G3; Bethany, Dec 26): the scripts are in transcripts and the slots stay hidden until the clips exist."""
import io, json, os
from collections import OrderedDict as O
from frisby_plates import PLATES
V = [["delirious", "Confused and unable to think clearly, usually from a very high fever."], ["pneumonia", "A serious sickness in the lungs that makes breathing hard."],
     ["abandoned", "Left behind and not used anymore."], ["warily", "In a careful way, watching out for danger."]]
WP = "Long words are made of parts. A prefix goes at the front, a base word carries the main meaning, and a suffix goes at the end: un- + help + -ful = unhelpful."
GR = "A noun names a person, a place or a thing: mouse, garden, medicine. The subject is the who or what a sentence is about, and it isn’t always the first word."
SP = "A closed syllable ends in a consonant, so its vowel is short: rab·bit. An open syllable ends in its vowel, so the vowel is long and says its own name: ti·ger."
WHO = {d: ('june', 'June') for d in (1, 2, 3, 4)}
WS = {1: ('morphology', 'taking it apart'), 2: ('grammar', 'what a noun does'), 3: ('spelling', 'checking the gate'), 4: ('vocabulary', 'picking your word')}
B = lambda s: "<strong>" + s + "</strong>"
hint = lambda h1, why: {"h1": h1, "why": why}
def dol(*a): return {"a": dict(zip(("raw", "fixed", "why"), a[:3])), "b": dict(zip(("raw", "fixed", "why"), a[3:]))}
fl = lambda q, n: {"quote": q, "count": n}
def fields(*f): return [{"label": l, "hint": h, "rows": 3} for l, h in f]
PANTRY = {"type": "pantry", "strand": "Morphology", "kicker": "Stock the Pantry",
 "voice": "Tap a word part, then the word it finishes. Or drag the part onto the word. Say the whole word out loud to check it.",
 "why": {"icon": "🌽", "q": "Why corn?", "t": "In Chapter 1, Mrs. Frisby finds a hollow stump packed with food for the winter. She carries it home a little at a time. Long words work the same way: you handle one piece at a time. Each right word puts one ear of corn on her pantry shelf."},
 "win": "Both shelves are full. That’s eight ears of corn, and eight long words you can take apart."}
L = {}
L[1] = {
 "connector": "Hi, I’m June. I’m twelve, and I live on a vegetable farm. I keep a field notebook and write down whatever I see out there. This book is about a mouse who lives in a farmer’s garden. I’ve walked past a hundred mouse holes and never once wondered who was home. Let’s find out.",
 "writingFocus": "Seed Ideas",
 "dol": dol("mother said martin hes hot and wont sit still", "<strong>“Mother,”</strong> said <strong>Martin,</strong> <strong>“he’s</strong> hot and <strong>won’t</strong> sit <strong>still.”</strong>",
            "Quotation marks go around the words Martin says. His name needs a capital M, the contractions he’s and won’t need apostrophes, and the period goes inside the last quotation mark.",
            "timothy said cynthia youre warm and you cant stand up", "<strong>“Timothy,”</strong> said <strong>Cynthia,</strong> <strong>“you’re</strong> warm and you <strong>can’t</strong> stand <strong>up.”</strong>",
            "Quotation marks go around the words Cynthia says. Both names need capitals, the contractions you’re and can’t need apostrophes, and the period goes inside the last quotation mark."),
 "scholar": {"journal-q1": "… and tell which detail makes her home feel safe.", "journal-q2": "… and explain why she can’t wait until the next day.", "journal-q3": "… and explain which warning will be harder to follow, and why."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 24},
 "hints": {"fill1": hint("You do this to a present before you give it. The un- turns it around.", "wrap is the base word: un + wrap = to take the cover off."),
           "fill2": hint("Which ending turns a job into the person who does it, like teach and teacher?", "-er means one who does: help + er = someone who helps."),
           "fill3": hint("Which ending says it is going on right now, like jump and jumping?", "-ing means it is happening now: rest + ing."),
           "fill4": hint("Which ending tells how something is done, like slow and slowly?", "-ly means in this way: kind + ly = in a kind way.")},
 "miss": {"match": {"delirious": "Delirious is about a mind that is mixed up, not about breathing.", "pneumonia": "Pneumonia is a sickness. Look for the meaning about lungs.",
                    "abandoned": "Think of the block nobody wanted. Look for the meaning about leaving.", "warily": "She popped up whiskers first and looked around. Look for the meaning about danger."},
          "sort": {"Mrs. Frisby": "Mrs. Frisby is somebody. Does that name a person, or an action?", "garden": "You can stand in a garden. It names a place.", "cinder block": "You could touch a cinder block. It names a thing.",
                   "scurried": "Scurried is something you do. It doesn’t name a person, place or thing.", "quickly": "Quickly tells how. It doesn’t name anything.", "trembled": "Trembled is something you do. It doesn’t name a person, place or thing.",
                   "rab·bit": "Listen to rab. The b shuts the door, so the a is short.", "nap·kin": "Listen to nap. The p shuts the door, so the a is short.", "bas·ket": "Listen to bas. The s shuts the door, so the a is short.",
                   "ti·ger": "Listen to ti. Nothing comes after the i, so it says its own name.", "ro·bot": "Listen to ro. Nothing comes after the o, so it says its own name.", "pi·lot": "Listen to pi. Nothing comes after the i, so it says its own name."}},
 "copia": {"seed": "Mrs. Frisby <b data-verb>looked</b> for food in the garden.",
           "eg": ["One cold morning, Mrs. Frisby looked for food in the garden.", "Mrs. Frisby <i>hunted</i> for food in the garden.", "Mrs. Frisby looked for food in the frozen garden, close to the fence."]},
 "wordgame": dict(PANTRY, h="The first shelf", meanings={"wrap": "base word", "er": "one who does", "ing": "right now", "ly": "in this way"}, winDay="The first shelf is full. You’ll fill the second one in Lesson 1.3."),
 "wgrd": {"catcher": {"title": "Place, people, trouble", "intro": "As you read, write down a few words for each one.", "layout": "row",
                      "fields": fields(("The place", "Where does she live? What is it like?"), ("The people", "Who lives there?"), ("The trouble", "What goes wrong?")),
                      "end": {"label": "Why does the time of year make the trouble worse?", "hint": ""}}, "useAt": ["journal-q1", "journal-q2"]},
 "notes": {"wgrd": "The first pages of a book give you the place, the people and the trouble. Most later problems grow out of that first one."},
 "virtue": {"kind": "line", "title": "The brave thing", "intro": "In Chapter 2, Mrs. Frisby sets out late in the day. It’s a long way, and she has only been there once before. She has to stay clear of the cat. She goes anyway, because Timothy can’t wait.",
            "line": "Write one sentence: What makes this brave, and not just a long walk?", "placeholder": "It is brave because…"}}
L[2] = {
 "connector": "June here. Mrs. Frisby has the medicine, and now she has to get home. It’s late. One way is long and dark. The other way goes right past the cat. We have a barn cat, and I love her, but I wouldn’t want to be small around her. Read on, and see what stops Mrs. Frisby.",
 "writingFocus": "Seed Ideas",
 "dol": dol("you helped me too said the crow i know the cat would catch me", "<strong>“You</strong> helped me <strong>too,”</strong> said the <strong>crow.</strong> <strong>“I</strong> know the cat would catch <strong>me.”</strong>",
            "Quotation marks go around both parts of what the crow says. A comma goes before the first closing mark, the word I is always a capital, and the period goes inside the last quotation mark.",
            "hold still said mrs frisby i can cut the string", "<strong>“Hold still,”</strong> said <strong>Mrs. Frisby.</strong> <strong>“I</strong> can cut the <strong>string.”</strong>",
            "Quotation marks go around both parts of what she says. Mrs. Frisby needs capitals and a period after Mrs., the word I is always a capital, and the last period goes inside the quotation mark."),
 "scholar": {"journal-q1": "… and tell what Mrs. Frisby thinks of him.", "journal-q2": "… and tell what she could have done instead.", "journal-q3": "… and predict one way she might use that favor."},
 "flags": {"journal-q1": fl(True, 2), "journal-q2": fl(False, 1), "journal-q3": fl(False, 1)}, "counters": {"journal-q1": 24, "journal-q2": 16, "journal-q3": 16},
 "miss": {"match": {"un-": "Unhappy means not happy. What does un- do to a word?", "-ful": "A hopeful person has a lot of hope. What does -ful mean?", "re-": "To retell a story is to tell it one more time.", "-er": "A helper is a person. Look for the meaning about someone.",
                    "delirious": "Delirious is about a mind that is mixed up from a fever.", "pneumonia": "Pneumonia is a sickness. Look for the meaning about breathing.", "abandoned": "If nobody comes back for it, it is abandoned.", "warily": "Think how a mouse walks when a cat is close by."}},
 "wgrd": {"catcher": {"title": "What kind of bird is he?", "intro": "As you read, collect clues about the crow.", "layout": "row",
                      "fields": fields(("Something he says", "Copy a few of his words."), ("Something he does", "What gets him into trouble? What does he do at the end?")),
                      "end": {"label": "So I think he is…", "hint": ""}}, "useAt": ["journal-q1"]},
 "notes": {"wgrd": "Authors don’t always tell you what a new character is like. Watch what he says and what he does, and decide for yourself."},
 "virtue": {"kind": "sort", "title": "Brave, or not this time?", "yes": "Brave", "no": "Not this time", "intro": "Read each moment from Chapter 3. Tap Brave or Not this time.",
            "items": [{"t": "Mrs. Frisby wants to get home, but she stops to help a crow she has never met.", "ok": True, "why": "She knows the cat could be near, and she stays."},
                      {"t": "The crow picks up a piece of string because it is shiny.", "ok": False, "why": "That is how he gets into trouble. He had even been told not to."},
                      {"t": "The crow sees the cat, and Mrs. Frisby starts on the last strand of string.", "ok": True, "why": "She is afraid for good reason, and she finishes the job."},
                      {"t": "The crow tells Mrs. Frisby to climb on his back before he flies away.", "ok": True, "why": "The cat is coming fast. He waits for her when he could have left."}]}}
L[3] = {
 "connector": "I know this part. When the ground thaws, the plow comes out. On our farm, everybody’s happy about it. I wrote “first warm day” in my notebook and drew a sun. Then I read these two chapters. A warm day isn’t good news for everybody.",
 "writingFocus": "Seed Ideas",
 "dol": dol("two weeks said mrs frisby where shall i go", "<strong>“Two weeks?”</strong> said <strong>Mrs. Frisby.</strong> <strong>“Where</strong> shall <strong>I go?”</strong>",
            "Quotation marks go around both questions, and each question mark goes inside them. Mrs. Frisby needs capitals and a period after Mrs., and the word I is always a capital.",
            "so soon said mrs frisby what can i do", "<strong>“So soon?”</strong> said <strong>Mrs. Frisby.</strong> <strong>“What</strong> can <strong>I do?”</strong>",
            "Quotation marks go around both questions, and each question mark goes inside them. Mrs. Frisby needs capitals and a period after Mrs., and the word I is always a capital."),
 "scholar": {"journal-q1": "… and tell why Moving Day is usually a happy time.", "journal-q2": "… and tell which side of the problem worries you more.", "journal-q3": "… and write one question you want the book to answer."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 24},
 "hints": {"fill1": hint("Take off un- and -ly. What word means out of danger?", "safe is the base word: un + safe + ly = in a way that is not safe."),
           "fill2": hint("Take off re- and -ing. What do you do with a story when you say it out loud?", "tell is the base word: re + tell + ing = saying again."),
           "fill3": hint("Take off -ful and -ly. What do you give someone who can’t lift a box?", "help is the base word: help + ful + ly = in a helpful way."),
           "fill4": hint("Take off un-. What word tells about a cup in pieces on the floor?", "broken is the base word: un + broken = not broken.")},
 "wordgame": dict(PANTRY, h="The second shelf", voice="Tap a base word, then the word it finishes. Or drag the base word onto the word. Say the whole word out loud to check it.", meanings={"safe": "out of danger", "tell": "say", "help": "make easier", "broken": "in pieces"}),
 "wgrd": {"catcher": {"title": "Stack the problems", "intro": "As you read, put each problem on the stack.", "layout": "row",
                      "fields": fields(("The first problem", "What was already wrong?"), ("The new problem", "What does she find out in these chapters?")),
                      "end": {"label": "Together they are worse because…", "hint": ""}}, "useAt": ["journal-q2"]},
 "notes": {"wgrd": "A story’s problems stack up. When a new one appears, ask how it makes the first one harder."},
 "virtue": {"kind": "log", "title": "Courage log", "intro": "Which moment from Chapters 4 and 5 takes the most courage? Tap one.",
            "options": [{"t": "Mrs. Frisby hides in a fence post near the farmhouse to find out about the plow."}, {"t": "She looks up and finds Dragon staring at her, and she runs across the open garden."},
                        {"t": "She is still puzzled and scared, but she climbs a tall plant to see what the cat is doing."}, {"t": "She faces the thought of Moving Day and stops pushing it away."}],
            "line": "Finish the sentence: This takes courage because…", "placeholder": "This takes courage because…"}}
L[4] = {
 "connector": "Mrs. Frisby is running out of days, and she doesn’t have an answer. When I’m stuck, I go and ask somebody. That’s harder than it sounds. In this chapter, she asks a crow she helped once. See what he tells her, and what it would take to do it.",
 "writingFocus": "Seed Ideas",
 "dol": dol("jeremy the grateful crow offered mrs frisby a favor for saving his life", "<strong>Jeremy,</strong> the grateful <strong>crow,</strong> offered <strong>Mrs. Frisby</strong> a favor for saving his <strong>life.</strong>",
            "Names need capitals, and Mrs. needs a period. Commas go around the grateful crow because those words tell more about Jeremy. A period ends the sentence.",
            "dragon the farmers cat slept in the yard all afternoon", "<strong>Dragon,</strong> the <strong>farmer’s cat,</strong> slept in the yard all <strong>afternoon.</strong>",
            "Dragon is a name, so it needs a capital. Commas go around the farmer’s cat because those words tell more about Dragon. The apostrophe in farmer’s shows who owns the cat. A period ends the sentence."),
 "scholar": {"journal-q1": "… and use one short quote from Chapter 3.", "journal-q2": "… and tell why Jeremy can’t just ask the owl for her.", "journal-q3": "… and name one thing about her that hasn’t changed."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 32},
 "miss": {"match": {"un-": "Unsafe means not safe. What does un- do to a word?", "-ing": "She is resting. When is that happening?", "re-": "To retell a story is to tell it one more time.", "-ly": "Quietly tells how somebody does something."}},
 "wgrd": {"catcher": {"title": "What she’s afraid of, and why she goes", "intro": "As you read, fill in both sides.", "layout": "row",
                      "fields": fields(("What makes her afraid", "Look for the places she hesitates."), ("What makes her say yes", "Who is she thinking about?")),
                      "end": {"label": "Her plan for tonight is…", "hint": ""}}, "useAt": ["journal-q2"]},
 "notes": {"wgrd": "Authors build a scary scene before anything scary happens. Watch for the small details that make a character stop and think."},
 "virtue": {"kind": "meter", "title": "The courage meter", "intro": "Think about the end of Chapter 6.",
            "moment": "Jeremy offers to fly Mrs. Frisby to the owl. She thinks about the dark forest, and she is afraid. Then she thinks about Timothy and the plow. She says yes.",
            "ask": "How much courage does it take to say yes? Slide to show.", "line": "Tell why in one sentence.", "placeholder": "It takes this much courage because…",
            "take": "One way to see it: she rode on Jeremy’s back once before, but then the cat was coming and she had no time to think. This time she has all afternoon to change her mind."}}
T = {
 1: O(welcome="Hi, I’m June. I’m twelve, and I live on a vegetable farm. I’m going to read this book along with you. It starts on a cold morning in a farmer’s garden, with a mouse and her four kids. Everything’s fine. Then it isn’t. Watch for the spot where it changes.",
      morphology="When our old tractor quits, my grandpa takes it apart and lays the pieces in a row. Then he can see what each one does. Try that with a long word. Find the piece on the front. Find the piece on the end. What’s left in the middle is usually a word you know.",
      read="Here’s what I did when I read this. I made two lists in my notebook. One was things Mrs. Frisby can fix. The other was things she can’t. When Mr. Ages tells her how to take care of Timothy, slow down. She has to remember every word, so I tried to, too."),
 2: O(welcome="It’s June. Today Mrs. Frisby meets somebody new, and he’s in big trouble. We have crows on our farm. They’re loud, and they’re nosy. See if this one is anything like ours. Then see what you think of him by the end of the chapter.",
      grammar="I label everything I draw in my notebook. Fence. Crow. My brother. Every label is a noun, because it names a person, a place or a thing. So when you look at a word, ask if it names something. If it only tells what somebody did, leave it alone.",
      read="When I can’t figure somebody out, I stop guessing and just watch. Do that with this bird. Look at what he says. Then look at what he does. Keep one eye out for the cat, too. And think about this. Would you have stopped to help?"),
 3: O(welcome="It’s June. Let me tell you about plowing. We do it every spring, as soon as the ground is dry enough. Dad’s in a good mood, and I’m covered in mud. I never thought about who lives in that dirt. After these two chapters, I look at our field differently.",
      spelling="There’s a gate at the end of our lane. Shut it, and nothing gets out. I think about that with syllables. If a consonant shuts the end, the vowel stays short. If the end is open, the vowel runs right out and says its own name. Say each word and check the gate.",
      read="Get ready to count. How many days until the plow comes? How long until Timothy is strong again? Put those two numbers side by side. Then pay attention at the end. Two strange things happen out in the yard. I had to read that part twice."),
 4: O(welcome="It’s June. Mrs. Frisby needs help, and the only one around is a young crow looking at a piece of foil. I wouldn’t have thought to ask him. Today’s question is where you find the courage to keep going. I’m still working on my answer. Bring yours.",
      vocabulary="You get to pick today. Choose the word you could explain to a little kid. My brother’s five, so I try words out on him. If he gets it, I know I’ve got it. Say what the word means. Then tell about a time you saw it happen.",
      read="Jeremy makes his plan sound easy. He’s a crow, so of course he does. Find the spot where Mrs. Frisby almost says no. Then find what changes her mind. I put a star next to that line in my notebook. See if you’d pick the same one."),
}
READ = {1: "Chapters 1 and 2", 2: "Chapter 3", 3: "Chapters 4 and 5", 4: "Chapter 6"}
WORD = {
 1: [("Morphology", ["Read the four words. Guess how many pieces each one has.", "Tap See if you cracked it.", "Play the game: tap a word part, then the word it finishes.", "In Show What You Know, take the word unhelpful apart."]),
     ("Vocabulary", ["Read how we figured out delirious.", "Read each sentence, guess what the word means, then tap the card to check.", "Play Quick Match: tap a word, then tap its meaning."]),
     ("Grammar", ["Read the six words from the chapters.", "Tap a word, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, name both groups."]),
     ("Spelling", ["Say each word out loud and listen to its first vowel.", "Tap a word, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, name both groups."])],
 2: [("Morphology", ["Read how each word breaks into parts.", "Tap a word part, then tap its meaning."]), ("Vocabulary", ["Tap a word, then tap its meaning."]),
     ("Grammar", ["Read the sentence.", "Tap every noun.", "In the box, tell about one noun you tapped."]), ("Spelling", ["Read the sentence out loud.", "Tap every word that starts with an open syllable.", "In the box, split one word you tapped."])],
 3: [("Morphology", ["Read how each long word breaks into parts.", "Play the game: tap a base word, then the word it finishes."]), ("Vocabulary", ["Read the word bank.", "Type the missing word in each sentence. Then tap Check My Work."]),
     ("Grammar", ["Read the names in the word bank.", "Type who each sentence is about. Then tap Check My Work.", "In the box, write your own sentence and underline its subject."]),
     ("Spelling", ["Say each word out loud.", "Type its first syllable. Then tap Check My Work.", "In the box, split a long word from Chapter 5."])],
 4: [("Morphology", ["Read how each long word breaks into parts.", "Tap a word part, then tap its meaning."]), ("Vocabulary", ["Read the five choices.", "Pick one.", "Write your answer in the box."]),
     ("Grammar", ["Read the sentences.", "Tap the ones where the subject is not the first word.", "In the box, name the real subject in one of them."]), ("Spelling", ["Say each word out loud.", "Tap the words that are split in the wrong place.", "In the box, fix one and tell why."])],
}
WRITE = {1: "List your four moments and star one.", 2: "Write where you were, who was there, and what went wrong.", 3: "Write one sentence about the part you remember best.", 4: "Finish the two sentences in the box."}
def todo(d):
    t = [("What Good Readers", ["Read the tip and the lenses.", "Tap the lens you will use today.", "Keep it in mind as you read. You will use it at the end. Your note boxes are on the Reading tab."]),
         ("Daily Oral", ["Tap each yellow part of the first sentence to see why it is correct.", "Pick Sentence A or Sentence B.", "Type it the right way in the box, then tap Check My Work."])] + WORD[d] + [
         (r"^\s*\S*\s*Read:", ["Read the Pause & Think questions first.", "Open your book and read %s." % READ[d], "Stop at each question and think of your answer.", "As you read, fill in the %s boxes." % L[d]["wgrd"]["catcher"]["title"].rstrip('?'), "After you read, do the Courage Watch at the end of this tab."]),
         ("Chapter Thinking", ["Pick Explorer or Scholar.", "Answer all three questions in full sentences.", "Use a detail from the book in every answer. The hint under each question helps.", "Last, write one or two sentences about your reading lens."]),
         ("Word Study Connection", ["Nothing to do here. Your Word Study answer shows up in your work below."]),
         ("Writer.s Workshop", ["Listen to today’s goal.", "Play Sam’s demo and answer his question.", "Try the practice question.", WRITE[d], "Tap the three check lines."])]
    return [{"find": f, "steps": s} for f, s in t]
if __name__ == '__main__':
    for d in L:
        X = L[d]; slug, name = WHO[d]; ws, lab = WS[d]
        X["notes"] = dict(X["notes"], vocab=V, wordParts=WP, grammar=GR, spelling=SP)
        X["virtue"].update(kicker="Courage Watch · after you read", icon="🐭", name="courage")
        m = {s: {"kind": "audio", "path": "guide/%s/g4ela-1-%d-%s" % (slug, d, s), "label": "%s %s" % (name + ("’s welcome" if s == 'welcome' else " ·"), "" if s == 'welcome' else {"read": "before you read"}.get(s, lab))} for s in T[d]}
        for s in m: m[s]["label"] = m[s]["label"].strip()
        for off in ("guide1", "guide2", "guide3", "rwm", "copia"): m[off] = {"kind": ""}
        X["plate"] = PLATES['1-%d' % d]
        X.update(media=m, transcripts=T[d], navFixes=True, lens=True, todo=todo(d))
        p = 'data/lesson-1-%d.json' % d
        if os.path.exists(p):                      # keep the Writer's Workshop block that tools/ww_g4/ww.py added
            ww = json.load(io.open(p, encoding='utf-8')).get('ww')
            if ww: X['ww'] = ww
        io.open('data/lesson-1-%d.json' % d, 'w', encoding='utf-8').write(json.dumps(X, ensure_ascii=False, indent=1) + '\n')
        print('1.%d' % d, name, {k: len(t) for k, t in T[d].items()}, sum(map(len, T[d].values())), '/ 950')
