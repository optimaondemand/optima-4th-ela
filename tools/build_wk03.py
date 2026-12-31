#!/usr/bin/env python3
"""Writes data/lesson-3-1..4.json (week 3, Mrs. Frisby Ch. 13-18). Dec 26 2026. Every story fact was checked against the book."""
from collections import OrderedDict as O
from frisbykit import *
V = [["snared", "Caught in a trap, especially one made of rope or netting."], ["experimenting", "Trying out new ideas or methods to learn something."], ["recognition", "Knowing something because you have seen it before."], ["futile", "Useless; not able to do any good."]]
NOTES = dict(wordParts="Some prefixes say not or wrongly. mis- means wrongly, and non-, in- and im- all mean not: misread, nonfiction, incorrect, impossible.",
 grammar="A declarative sentence tells and ends with a period. An interrogative sentence asks and ends with a question mark. An imperative sentence gives an order. An exclamatory sentence shows strong feeling and ends with an exclamation point.",
 spelling="When a word has a double consonant in the middle, split between the two letters: rab·bit. The first syllable closes, so its vowel is short. With just one consonant, as in ti·ger, the vowel is long.")
WS = {1: ('morphology', 'pieces that say no'), 2: ('grammar', 'four kinds of sentences'), 3: ('spelling', 'one letter for each side'), 4: ('vocabulary', 'picking your word')}
READ = {1: "Chapters 13 and 14", 2: "Chapter 15", 3: "Chapters 16 and 17", 4: "Chapter 18"}
WRITE = {1: "Write two or three sentences that open your story.", 2: "Write two or three sentences that show who you are.", 3: "Write two or three sentences about when things got harder.", 4: "Write one sentence about the most important moment."}
PLAN = {"type": "plan", "strand": "Morphology", "voice": "Tap a prefix, then the word it finishes. Or drag the prefix onto the word. Say the whole word out loud to check it."}
MEAN = {"mis": "wrongly", "non": "not", "in": "not", "im": "not"}
affix = {"mis-": "Misspell means spell the wrong way. Look for the meaning about doing it wrong.", "non-": "Look at the words in the parentheses. Which ones start with non-?", "in-": "Look at the words in the parentheses. Which ones start with in-?", "im-": "Look at the words in the parentheses. Which ones start with im-?"}
L = {}
L[1] = {
 "connector": "I had to put the book down for a minute after Chapter 13. Mrs. Frisby offers to do something really dangerous. Then Nicodemus tells her something she never knew. I won’t say what it is. After that, he starts a long story about where the rats came from. Keep reading.",
 "writingFocus": "Draft Beginning",
 "dol": dol("put it near his dish said mrs frisby", "<strong>“Put</strong> it near his <strong>dish,”</strong> said <strong>Mrs. Frisby.</strong>",
            "Quotation marks go around the words she says. Put needs a capital P, and a comma goes inside the last quotation mark. Mrs. Frisby needs two capitals and a period after Mrs. A period ends the sentence.",
            "leave the powder on the table said mr ages", "<strong>“Leave</strong> the powder on the <strong>table,”</strong> said <strong>Mr. Ages.</strong>",
            "Quotation marks go around the words he says. Leave needs a capital L, and a comma goes inside the last quotation mark. Mr. Ages needs two capitals and a period after Mr. A period ends the sentence."),
 "scholar": {"journal-q1": "… and tell what she says when Justin says no.", "journal-q2": "… and tell what warning sign Nicodemus missed.", "journal-q3": "… and tell what you think he will explain next."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 32},
 "hints": {"fill1": hint("You read the sign, but you got it wrong. Which prefix means wrongly?", "mis- means wrongly: mis + read."), "fill2": hint("A true book about sharks is not a made-up story. Try each prefix out loud with fiction.", "non- means not: non + fiction."),
           "fill3": hint("The answer has a red X on it. Try each prefix out loud with correct.", "in- means not: in + correct."), "fill4": hint("It can’t be done. This prefix ends in m, and it goes in front of words that start with p.", "im- means not, and it goes in front of p, b and m: im + possible.")},
 "miss": {"match": {"snared": "Snared is what happens to an animal in a trap or a net.", "experimenting": "Scientists do this in a lab. Look for the meaning about trying things out.", "recognition": "It’s what happens when you see a face you know. Look for the meaning about knowing.", "futile": "If something is futile, you can try all day and it won’t work."},
          "sort": {"The rats lived beneath the rosebush.": "Does this one order somebody to do something? Or does it just tell you a fact?", "Where had Jonathan gone?": "Look at the end mark. This one is asking.", "Nicodemus explained the plan.": "Does this one order somebody to do something? Or does it just tell you what happened?",
                   "Move the block tonight.": "Somebody is being told what to do. That’s an order.", "Run, Mrs. Frisby!": "Look at the end mark. Would you say this one quietly?", "Never speak of it again.": "Somebody is being told what not to do. That’s an order, too.",
                   "rab·bit": "Look at the middle. There are two b’s, one on each side of the split.", "lit·ter": "Look at the middle. There are two t’s, one on each side of the split.", "sud·den": "Look at the middle. There are two d’s, one on each side of the split.",
                   "ti·ger": "Look at the middle. There’s just one g, and the i says its own name.", "pa·per": "Look at the middle. There’s just one p in the middle, and the a says its own name.", "ba·sic": "Look at the middle. There’s just one s, and the a says its own name."}},
 "copia": {"seed": "The rats <b data-verb>ran</b> toward the food.", "eg": ["One evening, the rats ran toward the food.", "The rats <i>raced</i> toward the food.", "The rats ran toward the food in the middle of the empty market."]},
 "wordgame": dict(PLAN, kicker="Nicodemus’s Map", h="Move the house", meanings=MEAN, why={"icon": "🗺️", "q": "Why a map?", "t": "In Chapter 13, Nicodemus draws a map of the garden. When a farmer plows, he goes around a big stone and leaves a safe spot behind it. Right now the house is in the wrong place. This week’s prefixes tell you that something is wrong or not so. Each right word moves the house closer to the safe spot."}, winDay="The house is behind the stone, right where the plow won’t reach it. In Lesson 3.3, you’ll find your way through a maze."),
 "wgrd": {"catcher": catcher("Wonder list", "Each time you think “wait, why?”, write it down. Don’t stop to answer it.", "One question the book answered today, and the answer:", ("About the plan", "The cat, the powder, the kitchen"), ("About the story Nicodemus tells", "The market, the truck, the men in white")), "useAt": ["journal-q1", "journal-q2"]},
 "notes": {"wgrd": "Good readers keep a list of questions as they read. Check off the ones the chapter answers, and save the rest."},
 "virtue": {"kind": "line", "title": "She keeps going", "intro": "Perseverance means not giving up, even when something is hard or takes a long time. Mrs. Frisby has walked across the farm, flown to the owl, and gone into the rosebush. In Chapter 13, the plan is about to fall apart, so she offers to go near Dragon’s bowl herself.",
            "line": "Write one sentence: What keeps Mrs. Frisby from giving up?", "placeholder": "Mrs. Frisby doesn’t give up because…"}}
L[2] = {
 "connector": "We keep our rabbits in a hutch, and I never thought much about what it’s like in there. In this chapter, Nicodemus is in a cage so small that he can only go three hops and three hops back. He doesn’t know why he’s there. After I read it, I went out and sat by the hutch for a while.",
 "writingFocus": "Draft Beginning",
 "dol": dol("we will start with the tags said dr schultz", "<strong>“We</strong> will start with the <strong>tags,”</strong> said <strong>Dr. Schultz.</strong>",
            "Quotation marks go around the words he says. We needs a capital W, and a comma goes inside the last quotation mark. Dr. Schultz needs two capitals and a period after Dr. A period ends the sentence.",
            "the truck is here said dr schultz", "<strong>“The</strong> truck is <strong>here,”</strong> said <strong>Dr. Schultz.</strong>",
            "Quotation marks go around the words he says. The needs a capital T, and a comma goes inside the last quotation mark. Dr. Schultz needs two capitals and a period after Dr. A period ends the sentence."),
 "scholar": {"journal-q1": "… and use the exact words of his hint.", "journal-q2": "… and tell which part would be hardest for you.", "journal-q3": "… and tell about a time when not knowing was hard for you."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 1)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 24},
 "miss": {"match": dict(affix, snared="Nicodemus was snared in a net. What happened to him?", experimenting="Look for the meaning about trying new things to learn something.", recognition="Look for the smaller word inside: recognize. You recognize somebody you’ve seen before.", futile="The rats try to bite through thick gloves. It does no good. Which meaning fits?")},
 "wgrd": {"catcher": catcher("What they know, what they don’t", "As you read, fill in both sides.", "I think the shots will… because…", ("What the rats know", "What can they see, hear and feel?"), ("What the rats don’t know", "What is nobody telling them?")), "useAt": ["journal-q2", "journal-q3"]},
 "notes": {"wgrd": "Make a prediction you can check, and give your reason. When the story surprises you, say what you used to think and what you think now."},
 "virtue": {"kind": "log", "title": "Perseverance log", "intro": "Which moment from Chapter 15 shows best that somebody isn’t giving up? Tap one.",
            "options": [{"t": "Nicodemus tries to gnaw his way out of the net, even though the strands are as hard as wire."}, {"t": "In the dark truck, Jenner calls out his friend’s name until he finds him."},
                        {"t": "Nicodemus tugs, twists and shakes to get the collar off."}, {"t": "Nicodemus is scared, but he watches everything the scientists do and remembers it."}],
            "line": "Finish the sentence: This shows perseverance because…", "placeholder": "This shows perseverance because…"}}
L[3] = {
 "connector": "My brother is learning to read. First he sounded out the cereal box. Then he sounded out a stop sign, and now he can’t turn it off. In these chapters, the rats learn to read, and the scientists don’t know how well it’s going. I thought about my brother the whole time.",
 "writingFocus": "Draft Beginning",
 "dol": dol("how did the rats learn to read mrs frisby wondered", "<strong>“How</strong> did the rats learn to <strong>read?” Mrs. Frisby</strong> <strong>wondered.</strong>",
            "Quotation marks go around her question, and How needs a capital H. The question mark goes inside the last quotation mark. Mrs. Frisby needs two capitals and a period after Mrs. A period ends the sentence.",
            "what does that sign say justin asked", "<strong>“What</strong> does that sign <strong>say?” Justin</strong> <strong>asked.</strong>",
            "Quotation marks go around his question, and What needs a capital W. The question mark goes inside the last quotation mark. Justin needs a capital, and a period ends the sentence."),
 "scholar": {"journal-q1": "… and tell how the control group did.", "journal-q2": "… and tell what the sign on the wall said.", "journal-q3": "… and tell why he doesn’t let Nicodemus come along yet."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 24},
 "hints": {"fill1": hint("You wrote the word, but one letter is off. Which prefix means wrongly?", "mis- means wrongly: mis + spell."), "fill2": hint("The bus goes all the way without a break. Try each prefix out loud with stop.", "non- means not: non + stop."),
           "fill3": hint("You can’t see it. Try each prefix out loud with visible.", "in- means not: in + visible."), "fill4": hint("Somebody forgot to say please. This prefix goes in front of words that start with p.", "im- means not, and it goes in front of p, b and m: im + polite."),
           "g4w3ff1": hint("Does this sentence tell, ask, or shout?", "It tells you something, so it ends with a period."), "g4w3ff2": hint("Look at the first word. What kind of sentence starts with How?", "It asks, so it ends with a question mark."), "g4w3ff3": hint("There’s a cat coming. Would you say this quietly?", "It’s a warning with strong feeling, so it ends with an exclamation point."), "g4w3ff4": hint("Does this sentence tell, ask, or shout?", "It tells you something, so it ends with a period.")},
 "wordgame": dict(PLAN, kicker="Through the Maze", h="Four gates", meanings=MEAN, why={"icon": "🚪", "q": "Why a maze?", "t": "In Chapter 16, the rats run through a maze. Some of the hallways are wrong turns, and they learn which ones. This week’s prefixes work like a sign at a wrong turn. They tell you not, or wrongly. Each right word opens one gate."}, win="All four gates are open, and there’s the grass. You can read eight long words by checking the front for a no."),
 "wgrd": {"catcher": catcher("Facts and guesses", "As you read, put each thing on the side where it belongs.", "One guess I had to change, and why:", ("What the story has told me", "What do I know for sure?"), ("What I’m still guessing", "What do I think will happen?")), "useAt": ["journal-q1", "journal-q3"]},
 "notes": {"wgrd": "Keep facts on one side and guesses on the other. When the story answers a guess, move it over."},
 "virtue": {"kind": "sort", "title": "Did they keep going?", "yes": "Kept going", "no": "Stopped", "intro": "Read each moment from Chapters 16 and 17.",
            "items": [{"t": "Every hallway in the maze ends in a shock or a trap, and Nicodemus keeps looking for the way out.", "ok": True, "why": "He says that when you’ve lived in a cage, you can’t bear not to run."},
                      {"t": "Justin gets caught after his first try. But he has studied the windows and the air ducts.", "ok": True, "why": "He didn’t get away, but he learned something he can use later."},
                      {"t": "Dr. Schultz thinks Justin has learned that he can’t get out, so he doesn’t worry about him.", "ok": False, "why": "He quit thinking about it too soon. Justin had learned no such thing."},
                      {"t": "The lessons don’t make sense at first. Months later, Nicodemus can read the whole sign on the wall.", "ok": True, "why": "It took months of lessons, and he was proud of it."}]}}
L[4] = {
 "connector": "I’ve been inside the fan room at the feed mill. You can’t hear yourself talk in there. Remember that when you read this chapter. The rats have found a way out, and it goes through dark pipes full of moving air. They’ll have to go together, and some of them are very small.",
 "writingFocus": "Draft Beginning",
 "dol": dol("can the rats really move the cinder block teresa asked", "<strong>“Can</strong> the rats really move the cinder <strong>block?” Teresa</strong> <strong>asked.</strong>",
            "Quotation marks go around her question, and Can needs a capital C. The question mark goes inside the last quotation mark. Teresa needs a capital, and a period ends the sentence.",
            "where does the air come from jenner asked", "<strong>“Where</strong> does the air come <strong>from?” Jenner</strong> <strong>asked.</strong>",
            "Quotation marks go around his question, and Where needs a capital W. The question mark goes inside the last quotation mark. Jenner needs a capital, and a period ends the sentence."),
 "scholar": {"journal-q1": "… and find a third way.", "journal-q2": "… and tell who took the biggest risk.", "journal-q3": "… and tell what she knows now about Jonathan."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 32},
 "miss": {"match": affix},
 "wgrd": {"catcher": catcher("Getting out", "As you read, fill in both sides.", "My biggest question right now is…", ("How reading helps them", "What signs or labels do they read?"), ("What goes wrong", "What could stop them? What does?")), "useAt": ["journal-q1", "journal-q2"]},
 "notes": {"wgrd": "At the end of the week, go back to your old questions. Some are answered, some have changed, and some are still open."},
 "virtue": {"kind": "meter", "title": "Shaft after shaft", "intro": "Think about the end of Chapter 18.", "moment": "Six mice are blown away in the dark pipes. Justin takes the thread and goes back to look for them. He checks one pipe after another until the thread runs out. He can’t find them.",
            "ask": "How much does Justin persevere? Slide to show.", "line": "Tell why in one sentence.", "placeholder": "I think it is this much because…",
            "take": "One way to see it: Justin didn’t find them, but he didn’t quit early, either. The rats even left the hole in the screen open, in case the mice found their own way out."}}
T = {
 1: O(welcome="It’s June. Somebody has to get close to that cat, and you’ll find out who offers. Then Nicodemus starts his story, and it goes back a few years. So we’re in two times at once. Keep track of what you’re wondering as you go.",
      morphology="Some prefixes all mean about the same thing. It’s like our gate, our fence and our dog. They all say no, just in different ways. This week’s prefixes tell you not, or they tell you wrongly. Check the front of the word, and see which kind of no you’ve got.",
      read="I kept a wonder list for this one. Every time I thought, wait, why, I wrote it down and kept going. Some of my questions got answered, and some didn’t. When the white truck shows up, slow down. Nicodemus sees something on it that he can’t use yet."),
 2: O(welcome="It’s June. This chapter is a hard one. The rats are scared, and nobody explains anything to them. Something is about to change, though, and Nicodemus gives you hints. Make a guess about what it is. Write it down, so you can check it later.",
      grammar="My dad can talk about a gate four ways. The gate’s open. Is the gate open? Shut the gate. And when the goat’s already out, it’s a lot louder. Look at the mark at the end. Then ask what the sentence is trying to do. That’s your proof.",
      read="Look for what the rats know and what they don’t. I made two lists, and the second one filled up fast. Then read the last line of the chapter twice. It tells you something big is coming, but it won’t say what. I turned the page right away."),
 3: O(welcome="It’s June. The rats are getting smarter, and it doesn’t happen all at once. Watch each step. First they remember something. Then they figure something out. By the end, one of them does a thing I didn’t see coming. See if you do.",
      spelling="Supper. Kitten. Muddy. Each one has the same letter twice in the middle, so give one to each side. Now the first part is shut tight, and the vowel stays short. Try saying muddy with only one d. It turns into a different word, doesn’t it?",
      read="When you get to the part with the pictures and the sounds, say the sounds out loud. I did, and I figured it out before the rats did. Then think about Dr. Schultz. He watches them every single day. What does he still not know about them?"),
 4: O(welcome="It’s June. This is the chapter where they try to get out. It takes them about a week, and a big spool of thread. Today’s question is how reading changed things for the rats. I had one answer when I started. By the end, I had four.",
      vocabulary="Here’s how I pick a word. I shut my eyes and see which one I remember best. Then I pick a different one, because that’s the one that needs the work. Explain yours like you’re talking to my brother. Use something he knows about, like mud or pancakes.",
      read="There’s a sad part near the end. I’m telling you now so it doesn’t sneak up on you. Watch who goes back to help. And when a small voice speaks up from the cabinet, listen to the name. You’ve heard it before. What do you know about him now?"),
}
WORD = {
 1: [("Morphology", ["Read the four words. Look at the chunk at the front of each one.", "Tap See if you cracked it.", "Play the game: tap a prefix, then the word it finishes.", "In Show What You Know, tell about one prefix."]),
     ("Vocabulary", ["Read how we figured out snared.", "Read each sentence, guess what the word means, then tap the card to check.", "Play Quick Match: tap a word, then tap its meaning."]),
     ("Grammar", ["Read the six sentences.", "Tap a sentence, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, name the four kinds of sentences."]),
     ("Spelling", ["Look at the middle of each word.", "Tap a word, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, tell the rule for double letters."])],
 2: [("Morphology", ["Read what each prefix means.", "Tap a prefix, then tap its meaning. The words in the parentheses help."]), ("Vocabulary", ["Tap a word, then tap its meaning."]),
     ("Grammar", ["Read the six sentences.", "Tap every question and every command.", "In the box, tell how you know."]), ("Spelling", ["Read the sentence out loud.", "Tap every word with a double letter to split between.", "In the box, split one word you tapped."])],
 3: [("Morphology", ["Read what each prefix means.", "Play the game: tap a prefix, then the word it finishes."]), ("Vocabulary", ["Read the word bank.", "Type the missing word in each sentence. Then tap Check My Work.", "Roll the dice and explain the word you get."]),
     ("Grammar", ["Read each sentence and hear how it sounds.", "Type the mark that goes at the end. Then tap Check My Work.", "In the box, write one idea two ways."]),
     ("Spelling", ["Say each word out loud.", "Type its first syllable. Then tap Check My Work.", "In the box, split a word from Chapter 17."])],
 4: [("Morphology", ["Read what each prefix means.", "Tap a prefix, then tap its meaning. The words in the parentheses help."]), ("Vocabulary", ["Read the five choices.", "Pick one.", "Write your answer in the box."]),
     ("Grammar", ["Read the sentences.", "Tap the ones that end with the wrong mark.", "In the box, fix one and name its kind."]), ("Spelling", ["Look at where each word is split.", "Tap the words that are split in the wrong place.", "In the box, fix one and tell why."])],
}
if __name__ == '__main__': build(3, L, T, V, NOTES, "Perseverance", WS, WORD, READ, WRITE)
