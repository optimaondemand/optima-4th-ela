#!/usr/bin/env python3
"""Writes data/lesson-5-1..4.json (week 5, Mrs. Frisby Ch. 25-28 and the literary response). Dec 28 2026. Every story fact was checked against the book."""
from collections import OrderedDict as O
from frisbykit import *
V = [["vantage", "A place from which you can see well."], ["conference", "A meeting where people talk about an important topic."], ["thoughtfully", "In a careful, considerate way, thinking about others."], ["patchwork", "Something made of many small pieces put together."]]
NOTES = dict(wordParts="These endings change a word. -ed means it already happened, -ing means it’s happening now, -er means more, and -est means the most: jumped, running, taller, tallest.",
 grammar="A proper noun names one particular person, place or thing, and it always starts with a capital letter: Nicodemus, Thorn Valley. A common noun names any one of a kind: mouse, garden.",
 spelling="Double the last letter when the word is one syllable, ends in one vowel and one consonant, and the ending starts with a vowel: run, running; stop, stopped. Jump ends in two consonants, so it doesn’t double: jumping.")
WS = {1: ('morphology', 'fast, faster, fastest'), 2: ('grammar', 'names get capitals'), 3: ('spelling', 'plan it, then plant it'), 4: ('vocabulary', 'a word at your house')}
READ = {1: "Chapter 25", 2: "Chapter 26", 3: "Chapters 27 and 28"}
WRITE = {1: "Revise one sentence and type the new version.", 2: "Type a new version of your opening sentence.", 3: "Write a new last sentence for your story.", 4: "Type the sentence you fixed, and tell why."}
affix = {"-ed": "Think of yesterday. Which meaning is about something that already happened?", "-ing": "Think of right now. Which meaning is about something that’s still going on?", "-er": "Put two people side by side. Which meaning compares them?", "-est": "Only one person can win the race. Which meaning is about the winner?"}
vocab2 = dict(vantage="Think of Mia at the top of the slide. What could she do from up there?", conference="The teachers had one in the library. What were they doing together?", thoughtfully="Think of Omar and the cookie. How was he acting?", patchwork="Think of the quilt. What was it made of?")
L = {}
L[1] = {
 "connector": "Our goat got shut in the feed room once, and she cried until I came with a flashlight. I thought about that when I read this chapter. Mrs. Frisby is locked in, it’s dark, and she knows something the rats don’t. You don’t have to wait long. A lot happens in one night.",
 "writingFocus": "Revise",
 "dol": dol("hurry the others are waiting justin called running toward the garden", "<strong>“Hurry!</strong> <strong>The</strong> others are <strong>waiting,”</strong> <strong>Justin</strong> <strong>called,</strong> running toward the <strong>garden.</strong>",
            "Quotation marks go around the words he says. Hurry needs a capital H and an exclamation point. The starts a new sentence, so it needs a capital T. A comma goes inside the last quotation mark, and another one goes after called. Justin needs a capital, and a period ends the sentence.",
            "stop the rope is slipping brutus shouted pulling with all his strength", "<strong>“Stop!</strong> <strong>The</strong> rope is <strong>slipping,”</strong> <strong>Brutus</strong> <strong>shouted,</strong> pulling with all his <strong>strength.</strong>",
            "Quotation marks go around the words he says. Stop needs a capital S and an exclamation point. The starts a new sentence, so it needs a capital T. A comma goes inside the last quotation mark, and another one goes after shouted. Brutus needs a capital, and a period ends the sentence."),
 "scholar": {"journal-q1": "… and tell why Justin makes the door look like it fell open by itself.", "journal-q2": "… and tell how Mrs. Frisby feels about what he says.", "journal-q3": "… and copy a few of the author’s words that sound fast."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 1), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 32},
 "hints": {"fill1": hint("It already happened. Which ending do you hear at the end of walked?", "-ed means it already happened: call + ed."), "fill2": hint("It’s happening right now. Say, “Shh! I am read…”", "-ing means it’s happening now: read + ing."),
           "fill3": hint("You’re comparing two days. This one is more warm than that one.", "-er means more: warm + er."), "fill4": hint("No other day was this warm. Which ending means the most?", "-est means the most: warm + est.")},
 "miss": {"match": vocab2,
          "sort": {"Nicodemus": "Is this any rat, or one rat in particular? Look at the first letter.", "NIMH": "This is the name of one place. Look at how it’s written.", "Thorn Valley": "Is this any valley, or just one? Look at the capital letters.",
                   "mouse": "There are lots of these. Does it name just one?", "garden": "Any yard could have one. Does it name one in particular?", "farmer": "This could be anybody with a farm. Look at the first letter.",
                   "run → running": "Count the n’s in run. Now count them in running.", "stop → stopped": "Count the p’s in stop. Now count them in stopped.", "dig → digging": "Count the g’s in dig. Now count them in digging.",
                   "jump → jumping": "Look at the p. Is there one, or are there two?", "walk → walked": "Look at the k. Is there one, or are there two?", "help → helped": "Look at the p. Is there one, or are there two?"}},
 "copia": {"seed": "The rats <b data-verb>moved</b> the house.", "eg": ["In the moonlight, the rats moved the house.", "The rats <i>rolled</i> the house.", "The rats moved the house across the garden."]},
 "wordgame": dict(type="heave", strand="Morphology", kicker="One Night to Do It", h="Move the house", voice="Tap an ending, then the word it finishes. Or drag the ending onto the word. Say the whole word out loud to check it.", meanings={"ed": "already happened", "ing": "happening now", "er": "more", "est": "the most"},
                  why={"icon": "🏠", "q": "Why move a house?", "t": "In Chapter 25, the rats move Mrs. Frisby’s cement block to a safe spot behind the big stone. They do it one step at a time, and every step changes where the house is. An ending changes a word, too. Each right word is one more step."}, winDay="The house is in its new hole, and the plow can’t reach it. You can read these words by finding the base word and checking the ending."),
 "wgrd": {"catcher": catcher("What it all adds up to", "Jot down moments that stick with you. Then look for the big idea.", "This chapter is teaching me that…", ("A moment I noticed", "A choice, a risk, or something somebody said"), ("What it shows about people", "What do you learn from it?")), "useAt": ["journal-q2", "journal-q3"]},
 "notes": {"wgrd": "A theme is a big idea about people that a book teaches. To find it, collect small details and ask what they all have in common."},
 "virtue": {"kind": "line", "title": "Bad news, right away", "intro": "Honesty means telling the truth, even when it’s hard to say. Mrs. Frisby has terrible news. As soon as she’s out of the cage, she tries to tell Justin. He says to wait until they’re outside, and then she tells him everything.",
            "line": "Write one sentence: Why is it better for the rats to hear bad news right away?", "placeholder": "It’s better to hear it right away because…"}}
L[2] = {
 "connector": "When something big happens on our farm, Dad calls everybody to the kitchen table, even my brother. He tells us what’s going on, and he doesn’t pretend it’s fine if it isn’t. Nicodemus calls a meeting like that. Everybody comes, even the babies. Listen to what they have to decide.",
 "writingFocus": "Revise",
 "dol": dol("brutus called down to mrs frisby", "<strong>Brutus</strong> called down to <strong>Mrs. Frisby.</strong>", "Brutus is a name, so it needs a capital. Mrs. Frisby needs two capitals and a period after Mrs. A period ends the sentence.",
            "isabella looked up at mr ages", "<strong>Isabella</strong> looked up at <strong>Mr. Ages.</strong>", "Isabella is a name, so it needs a capital. Mr. Ages needs two capitals and a period after Mr. A period ends the sentence."),
 "scholar": {"journal-q1": "… and tell how long she thinks they can use the house.", "journal-q2": "… and tell one thing they have to leave undone.", "journal-q3": "… and tell what Nicodemus thanks her for."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 1)}, "counters": {"journal-q1": 24, "journal-q2": 32, "journal-q3": 24},
 "miss": {"match": dict(affix, **vocab2)},
 "wgrd": {"catcher": catcher("Test your big idea", "Start with a guess. See if this chapter fits it.", "My big idea, fixed so it covers both:", ("A moment that fits my idea", "Which part proves it?"), ("A moment that doesn’t quite fit", "What makes it different?")), "useAt": ["journal-q2", "journal-q3"]},
 "notes": {"wgrd": "Make a guess about the theme, and test it as you read. If a moment doesn’t fit, fix your sentence so it works for the whole book."},
 "virtue": {"kind": "log", "title": "Honesty log", "intro": "Which moment from Chapter 26 shows honesty the best? Tap one.",
            "options": [{"t": "Mrs. Frisby repeats what Mr. Fitzgibbon said, word for word."}, {"t": "When she doesn’t know something for certain, she says, “I’m not sure.”"},
                        {"t": "Nicodemus admits that they’re just guessing about who the men are."}, {"t": "Nicodemus tells the rats that some of them have to stay behind."}],
            "line": "Finish the sentence: This shows honesty because…", "placeholder": "This shows honesty because…"}}
L[3] = {
 "connector": "I had a hard time with this one. Part of it is scary, and part of it is sad. Then the plow comes through the garden, and you find out if the owl was right. I read the last page out loud to my brother. He asked me a question I couldn’t answer. See if you end up with the same one.",
 "writingFocus": "Revise",
 "dol": dol("jeremy flew over the fence by mr fitzgibbons garden", "<strong>Jeremy</strong> flew over the fence by <strong>Mr. Fitzgibbon’s</strong> <strong>garden.</strong>", "Jeremy is a name, so it needs a capital. Mr. Fitzgibbon’s needs two capitals, a period after Mr., and an apostrophe because the garden belongs to him. A period ends the sentence.",
            "the tractor rolled past mrs fitzgibbons porch", "<strong>The</strong> tractor rolled past <strong>Mrs. Fitzgibbon’s</strong> <strong>porch.</strong>", "The starts the sentence, so it needs a capital. Mrs. Fitzgibbon’s needs two capitals, a period after Mrs., and an apostrophe because the porch belongs to her. A period ends the sentence."),
 "scholar": {"journal-q1": "… and tell what somebody did for Brutus.", "journal-q2": "… and tell one problem that isn’t solved for certain.", "journal-q3": "… and name the moment when you think she changed the most."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 32, "journal-q2": 32, "journal-q3": 32},
 "hints": {"g4w5ff1": hint("Where are the rats going to live? It’s a place, not a person.", "Thorn Valley names one place, so both words get capitals."), "g4w5ff2": hint("Who is the leader of the rats?", "Nicodemus names one rat, so it gets a capital."), "g4w5ff3": hint("Who climbed up the curtain?", "Justin names one rat, so it gets a capital."), "g4w5ff4": hint("Who was her husband?", "Jonathan names one mouse, so it gets a capital."),
           "s4w5ff1": hint("Run ends in one vowel and one consonant. Do you double the n?", "Run has one vowel and one consonant at the end, so the n doubles."), "s4w5ff2": hint("Jump ends in two consonants, m and p. Do you double the p?", "Jump ends in two consonants, so nothing doubles."), "s4w5ff3": hint("Stop ends in one vowel and one consonant. Do you double the p?", "Stop has one vowel and one consonant at the end, so the p doubles."), "s4w5ff4": hint("Help ends in two consonants, l and p. Do you double the p?", "Help ends in two consonants, so nothing doubles.")},
 "miss": {"match": dict(affix, **vocab2)},
 "wgrd": {"catcher": catcher("Does the ending prove it?", "Say your big idea first. Then read the ending slowly.", "The one detail I would point to first:", ("What the ending shows us", "What do you see and hear on the last page?"), ("What it doesn’t tell us", "What are you still wondering?")), "useAt": ["journal-q2", "journal-q3"]},
 "notes": {"wgrd": "Authors choose the last page on purpose. Say your theme out loud, and ask if the ending proves it."},
 "virtue": {"kind": "sort", "title": "Hope, or worry?", "yes": "Gives me hope", "no": "Makes me worry", "intro": "Read each moment from Chapters 27 and 28.",
            "items": [{"t": "The plow misses the Frisbys’ house by more than two feet.", "ok": True, "why": "The owl and the rats got it right, so the house is safe this year and next year, too."},
                      {"t": "One rat helps Brutus out and then goes back into the tunnel.", "ok": False, "why": "He was brave, but he went back into the gas. Mrs. Frisby never saw him come out."},
                      {"t": "The rats have seeds, and they have a valley to plant them in.", "ok": True, "why": "Now they can try to live on food they grow. That’s what they’ve wanted all along."},
                      {"t": "Timothy runs ahead with the other children.", "ok": True, "why": "At the start of the book, he couldn’t get out of bed."}]}}
L[4] = {
 "connector": "I finished this book a week ago, and I’m still thinking about it. My grandpa read it, too. He says it’s about hard work. I say it’s about helping somebody even when you’re scared. We talked about it all through supper. Today you get to say what you think it’s about, and prove it.",
 "writingFocus": "Edit",
 "dol": dol("nicodemus led the rats to thorn valley", "<strong>Nicodemus</strong> led the rats to <strong>Thorn Valley.</strong>", "Nicodemus is a name, so it needs a capital. Thorn Valley is the name of a place, so it needs two capitals. A period ends the sentence.",
            "mrs frisby told her children about nimh", "<strong>Mrs. Frisby</strong> told her children about <strong>NIMH.</strong>", "Mrs. Frisby needs two capitals and a period after Mrs. The name NIMH is all capitals, because each letter stands for a word. A period ends the sentence."),
 "scholar": {"journal-q1": "… and tell how the ending of the book proves your theme.", "journal-q2": "… and name the chapter where the change starts.", "journal-q3": "… and tell what the book would lose without it."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 1)}, "counters": {"journal-q1": 48, "journal-q2": 32, "journal-q3": 32},
 "miss": {"match": affix},
 "wgrd": {"catcher": catcher("Plan your response", "Fill this in before you write. It will make question 1 much easier.", "How both moments prove my theme:", ("My theme, in one sentence", "A big idea about people, not just one word"), ("Two moments that prove it", "Tell what happens, and write the chapter numbers")), "useAt": ["journal-q1"]},
 "notes": {"wgrd": "To write about a theme, say the idea in a full sentence. Then give two moments that prove it, and explain how each one does."},
 "virtue": {"kind": "meter", "title": "“We can’t be sure”", "intro": "Think back to the very end of the book.", "moment": "Teresa thinks the rat who went back was Justin. She’s crying. Mrs. Frisby could say, “No, Justin is fine.” Instead she says that it may have been Justin, and they can’t be sure.",
            "ask": "How hard is it to be honest right then? Slide to show.", "line": "Tell why in one sentence.", "placeholder": "I think it’s this hard because…",
            "take": "One way to see it: Mrs. Frisby wants her children to feel better. But she doesn’t know the answer, and she trusts them with the truth."}}
T = {
 1: O(welcome="It’s June. Mrs. Frisby is locked in a cage, and she’s the only one who knows what’s coming. I stayed up way past my bedtime for this chapter. Her kids are waiting, and so are the rats. See how much gets done in one night.",
      morphology="My brother thinks he’s the fastest one on the farm. He’s fast. The goat is faster. He’ll have to settle for third. One ending compares two things, and another one picks the winner. Watch for both of them today.",
      read="This chapter moves quickly, so I read it twice. The first time, I just wanted to know if she got out. The second time, I watched how the rats work together. When they start moving the house, stop and picture every step."),
 2: O(welcome="It’s June. You’d think everybody could rest now, but they can’t. The rats have one day to get ready, and they need Mrs. Frisby to tell them everything she heard. Notice how careful she is with her words.",
      grammar="Our goat is named Clementine. If I write goat, I could mean any goat in the county. If I write Clementine, with a capital, you know just which one ate the toast. Look for the names that point to only one.",
      read="Nicodemus asks a lot of questions today. The rats are making a big plan from Mrs. Frisby’s answers, so every one of them matters. Near the end, he has to tell them something hard. I wouldn’t want that job."),
 3: O(welcome="It’s June, and this is the end of the book. I’ll warn you, Chapter 27 is a tough one. I had to put it down and go see the goat for a minute. Then I came back for the last part, and I’m glad I did. Take your time.",
      spelling="Dad is planning the bean field. That word comes from plan, and it doubles its last letter. Next month he’ll be planting it. That one comes from plant, and it doesn’t double. Look at the end of the short word first. It tells you what to do.",
      read="You’ll be up in a tree with Mrs. Frisby, so you only know what she can see. Keep count of the rats. Then slow down for the last chapter. It’s quiet after all that noise. Notice what the author leaves for you to wonder about."),
 4: O(welcome="It’s June. The book’s over, and I miss it already. Today you get to say what it was really about. There isn’t just one right answer. My grandpa and I picked different ones. Go with the idea you can prove.",
      vocabulary="Try one of these words on something near you. I said our kitchen table is a patchwork of scratches, and my dad laughed. He knows who made most of them. If you can use a word about your own house, you’ve got it.",
      chapter="Flip back through your book before you write. Stop at the pages you remember best, and ask yourself why. I’ll bet two or three of them are about the same big idea. Write down the chapter numbers, so you can find them again."),
}
WORD = {
 1: [("Morphology", ["Read the four words. Look at the chunk at the end of each one.", "Tap See what was hiding.", "Play the game: tap an ending, then the word it finishes.", "In Show What You Know, tell about one suffix."]),
     ("Vocabulary", ["Read how we figured out conference.", "Read each sentence, guess what the word means, then tap the card to check.", "Play Quick Match: tap a word, then tap its meaning."]),
     ("Grammar", ["Read the six nouns.", "Tap a noun, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, name the two groups."]),
     ("Spelling", ["Look at the last letter of each short word. What happened to it?", "Tap a word, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, tell the doubling rule."])],
 2: [("Morphology", ["Read what each suffix means.", "Tap a suffix, then tap its meaning. The words in the parentheses help."]), ("Vocabulary", ["Tap a word, then tap its meaning."]),
     ("Grammar", ["Read the sentence out loud.", "Tap every proper noun.", "In the box, tell about one of them."]), ("Spelling", ["Read the sentence out loud.", "Tap every word that doubled its last letter.", "In the box, tell about one word you tapped."])],
 3: [("Morphology", ["Read what each suffix means.", "Tap a suffix, then tap its meaning. The words in the parentheses help."]), ("Vocabulary", ["Tap a word, then tap its meaning."]),
     ("Grammar", ["Read the word bank.", "Type the missing name in each sentence. Then tap Check My Work.", "In the box, write a sentence with both kinds of nouns."]),
     ("Spelling", ["Look at the end of the short word. Decide if you should double.", "Type the whole new word. Then tap Check My Work.", "In the box, build one more word."])],
 4: [("Morphology", ["Read what each suffix means.", "Tap a suffix, then tap its meaning. The words in the parentheses help."]), ("Vocabulary", ["Read the five choices.", "Pick one.", "Write your answer in the box."]),
     ("Grammar", ["Read each sentence.", "Tap the ones that are missing a capital letter.", "In the box, fix one and tell why."]), ("Spelling", ["Read the six words.", "Tap the ones that are spelled wrong.", "In the box, fix one and tell why."]),
     ("Literary Response", ["There is no new chapter today. Get out your book.", "Pick one theme you want to write about.", "Find two moments that prove it. Fill in the Plan your response boxes.", "Then do the Honesty Watch at the end of this tab."])],
}
if __name__ == '__main__': build(5, L, T, V, NOTES, {1: "Honesty", 2: "Honesty", 3: "Hope", 4: "Honesty"}, WS, WORD, READ, WRITE)
