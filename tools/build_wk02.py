#!/usr/bin/env python3
"""Writes data/lesson-2-1..4.json (week 2, Mrs. Frisby Ch. 7-12). Dec 26 2026. Every story fact was checked against the book."""
from collections import OrderedDict as O
from frisbykit import *
A = [["eavesdrop", "To secretly listen to a conversation you weren’t meant to hear."]]
B1 = A + [["enormous", "Extremely large; huge."], ["intimidated", "Feeling scared or nervous because someone or something seems powerful."], ["ancient", "Very, very old."]]
B2 = A + [["muscular", "Having strong, well-developed muscles."], ["recessed", "Set back into a wall or surface so it doesn’t stick out."], ["deserted", "Empty, with no people there."]]
V = {1: B1, 2: B2, 3: B2, 4: B2}
NOTES = dict(wordParts="A prefix goes at the front of a word and changes its meaning: re- means again, pre- means before, un- means not, and dis- means not or the opposite of.",
 grammar="An action verb tells what someone or something does. The predicate is everything the sentence says about its subject, and the action verb is the heart of it.",
 spelling="When two consonants sit between two vowels, split between the consonants: gar·den, win·ter. Never split two letters that make one sound, like the ch in teacher.")
WS = {1: ('morphology', 'look at the front'), 2: ('grammar', 'what they did'), 3: ('spelling', 'where to split a word'), 4: ('vocabulary', 'picking your word')}
READ = {1: "Chapters 7 and 8", 2: "Chapter 9", 3: "Chapters 10 and 11", 4: "Chapter 12"}
WRITE = {1: "Write where you were, when it was, and what started the trouble.", 2: "Write one or two sentences about the place.", 3: "Write three things that happened, in order.", 4: "Write how it ended and what you felt or learned."}
WAY = {"type": "way", "strand": "Morphology", "kicker": "The Way to the Rats", "voice": "Tap a prefix, then the word it finishes. Or drag the prefix onto the word. Say the whole word out loud to check it."}
MEAN = {"un": "not", "re": "again", "pre": "before", "dis": "opposite of"}
affix = {"un-": "Unfair means not fair. What does that prefix do to a word?", "pre-": "You preheat an oven first, and bake after that.", "re-": "To rebuild something is to build it one more time.", "dis-": "Dislike is what you feel when you don’t like something. It flips the word."}
L = {}
L[1] = {
 "connector": "I’ve been up in our hayloft, and my knees shook. That’s maybe twenty feet. In these chapters, Mrs. Frisby flies so high that the garden looks as small as a postage stamp. She’s scared the whole way. But she has five days left, and one question to ask.",
 "writingFocus": "Plan",
 "dol": dol("im hungry said martin racing toward the supper bowl", "<strong>“I’m hungry,”</strong> said <strong>Martin,</strong> racing toward the supper <strong>bowl.</strong>",
            "Quotation marks go around the words Martin says. I’m needs a capital I and an apostrophe, and a comma goes inside the last quotation mark. Martin needs a capital and a comma after his name. A period ends the sentence.",
            "ill stay up late said cynthia peeking out of the doorway", "<strong>“I’ll</strong> stay up <strong>late,”</strong> said <strong>Cynthia,</strong> peeking out of the <strong>doorway.</strong>",
            "Quotation marks go around the words Cynthia says. I’ll needs a capital I and an apostrophe, and a comma goes inside the last quotation mark. Cynthia needs a capital and a comma after her name. A period ends the sentence."),
 "scholar": {"journal-q1": "… and tell which one would scare you more.", "journal-q2": "… and tell what you think he knows about Jonathan.", "journal-q3": "… and write one question you would ask the owl."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 24},
 "hints": {"fill1": hint("You do this to a present to see what’s inside. Which prefix turns wrap around?", "un- turns the action around: un + wrap = take the wrapping off."), "fill2": hint("Your cup is empty, and you fill it one more time. Which prefix means again?", "re- means again: re + fill."),
           "fill3": hint("You give the money first, and get the thing later. Which prefix means before?", "pre- means before: pre + pay."), "fill4": hint("The dog hears “sit” and runs off. Which prefix means the opposite of?", "dis- means the opposite of: dis + obey.")},
 "miss": {"match": {"eavesdrop": "Eavesdrop is something you do with your ears, and nobody knows you’re doing it.", "enormous": "Enormous is about size. Look for the meaning about how big something is.", "intimidated": "Intimidated is a feeling. Look for the meaning about being nervous.", "ancient": "Ancient is about age. Look for the meaning about time."},
          "sort": {"tunneled": "Can you do it? You can tunnel through the dirt. It tells what somebody did.", "whispered": "Can you do it? You can whisper. It tells what somebody did.", "lifted": "Can you do it? You can lift a box. It tells what somebody did.",
                   "shadow": "You can see a shadow, but it doesn’t tell what somebody did. It names a thing.", "thorn": "You could touch a thorn. It names a thing.", "plow": "You could point to a plow. Here it names a thing.",
                   "gar·den": "Look between the vowels. There are two consonants, r and d, and the split goes between them.", "win·ter": "Look between the vowels. There are two consonants, n and t, and the split goes between them.", "sis·ter": "Look between the vowels. There are two consonants, s and t, and the split goes between them.",
                   "teach·er": "Look at the ch. Two letters, but only one sound. Did the split go between them?", "bath·tub": "Look at the th. Two letters, but only one sound. Did the split go between them?", "gopher": "Look at the ph. Two letters, but only one sound. You can’t split it."}},
 "copia": {"seed": "Mrs. Frisby <b data-verb>flew</b> over the forest.", "eg": ["Just before dark, Mrs. Frisby flew over the forest.", "Mrs. Frisby <i>soared</i> over the forest.", "Mrs. Frisby flew over the forest with her eyes shut tight."]},
 "wordgame": dict(WAY, h="Over the forest", meanings=MEAN, why={"icon": "🌲", "q": "Why the forest?", "t": "In Chapter 7, Mrs. Frisby travels a mile over the forest to ask for advice. A prefix is the first thing you meet in a word, and it can turn the whole word around. Each right word lights the next part of the way."}, winDay="The way to the old tree is lit. In Lesson 2.3, you’ll find the way into the rosebush."),
 "wgrd": {"catcher": catcher("What she wants, what’s in the way", "As you read, fill in both sides.", "The new thing she has to do is…", ("What she wants", "Say it in one sentence."), ("What’s in the way", "Who or what makes it hard?")), "useAt": ["journal-q1", "journal-q3"]},
 "notes": {"wgrd": "A story gets bigger when new trouble piles on top of old trouble. Ask what the character wants, and what is in the way."},
 "virtue": {"kind": "sort", "title": "Helping, or not this time?", "yes": "Helping", "no": "Not this time", "intro": "Service means helping someone else, especially when they can’t do it alone. Read each moment from Chapters 7 and 8.",
            "items": [{"t": "Jeremy flies Mrs. Frisby a mile over the forest to find the owl.", "ok": True, "why": "He said he would help her, and he does. She could never have found the tree."},
                      {"t": "The owl tells Mrs. Frisby to move Timothy and hope for warm weather. Then he says he has no more time.", "ok": False, "why": "He knows another way might work, but he hasn’t told her yet. That changes when he hears her name."},
                      {"t": "The owl tells Mrs. Frisby where to go and which two rats to ask for.", "ok": True, "why": "He can’t move the house himself, so he sends her to somebody who might."},
                      {"t": "Jeremy waits on the branch until Mrs. Frisby comes out, even though he isn’t supposed to be out so late.", "ok": True, "why": "She has no other way home, and he stays for her."}]}}
L[2] = {
 "connector": "The owl told Mrs. Frisby to go to the rats. I looked up rats in my field notebook, and all I had was “Barn. Don’t like them.” That’s about what Mrs. Frisby knows, too. Today she goes into the rosebush, and she finds out there’s a lot more to it.",
 "writingFocus": "Plan",
 "dol": dol("weve been waiting for a long time said martin", "<strong>“We’ve</strong> been waiting for a long <strong>time,”</strong> said <strong>Martin.</strong>",
            "Quotation marks go around the words Martin says. We’ve needs a capital W and an apostrophe, and a comma goes inside the last quotation mark. Martin needs a capital, and a period ends the sentence.",
            "weve never been in the rosebush said teresa", "<strong>“We’ve</strong> never been in the <strong>rosebush,”</strong> said <strong>Teresa.</strong>",
            "Quotation marks go around the words Teresa says. We’ve needs a capital W and an apostrophe, and a comma goes inside the last quotation mark. Teresa needs a capital, and a period ends the sentence."),
 "scholar": {"journal-q1": "… and use one short quote from Chapter 9.", "journal-q2": "… and tell why they would keep it a secret.", "journal-q3": "… and tell how a rat would have described the same place."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 1), "journal-q3": fl(False, 1)}, "counters": {"journal-q1": 24, "journal-q2": 16, "journal-q3": 24},
 "miss": {"match": dict(affix, eavesdrop="Mrs. Frisby stops in the tunnel to listen to her children. Look for the meaning about listening.", muscular="Look for the word muscle inside muscular.", recessed="Think of a light that sits inside the wall, not on it.", deserted="If everybody has gone home, a place is deserted.")},
 "wgrd": {"catcher": catcher("Count the unknowns", "As you read, add to both lists.", "Did finding the rats solve her problem, or give her a bigger one?", ("What makes her job harder", "Add a line each time."), ("What she doesn’t understand yet", "Write your questions here, too.")), "useAt": ["journal-q1", "journal-q3"]},
 "notes": {"wgrd": "Authors build a new place one detail at a time. Ask who made each thing you see, and why."},
 "virtue": {"kind": "line", "title": "Help from a sickbed", "intro": "In Chapter 9, Timothy is still weak. He has figured out that Moving Day is close, and he knows he may not be able to go. He tells his mother he isn’t scared, so she shouldn’t worry.",
            "line": "Write one sentence: How is Timothy helping his mother?", "placeholder": "Timothy helps his mother by…"}}
L[3] = {
 "connector": "Mrs. Frisby found the door. There’s just one problem. The rat standing next to it is huge, and he isn’t moving. She’s come a long way, and she has nobody else to ask. Read on, and see what gets her past him.",
 "writingFocus": "Plan",
 "dol": dol("he walked into the library and then gasped at the shelves", "<strong>He</strong> walked into the library and then gasped at the <strong>shelves.</strong>",
            "The sentence starts with a capital H and ends with a period. One person does both actions, walked and gasped, so there’s no comma before “and then.”",
            "she pushed the branch aside and then walked into the dark", "<strong>She</strong> pushed the branch aside and then walked into the <strong>dark.</strong>",
            "The sentence starts with a capital S and ends with a period. One person does both actions, pushed and walked, so there’s no comma before “and then.”"),
 "scholar": {"journal-q1": "… and tell what Brutus is supposed to be doing.", "journal-q2": "… and tell what else in the colony surprised you.", "journal-q3": "… and tell which question matters most right now."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 24},
 "hints": {"fill1": hint("Which prefix means not?", "un- means not: un + safe."), "fill2": hint("You tell the story one more time. Which prefix means again?", "re- means again: re + tell."),
           "fill3": hint("You look at the movie before everyone else does. Which prefix means before?", "pre- means before: pre + view."), "fill4": hint("It means not, but it isn’t un-. Say each prefix with honest and listen.", "dis- means not or the opposite of: dis + honest.")},
 "wordgame": dict(WAY, h="Into the rosebush", meanings=MEAN, why={"icon": "🌹", "q": "Why a rosebush?", "t": "In Chapter 9, the way in is hidden behind a branch. Push it aside, and you can see where the path goes. A prefix works like that. Look past it, and you’ll find a word you know. Each right word moves one branch out of the way."}, win="The path is clear, all the way to the stone doorway. You can read eight long words by looking at the front first."),
 "wgrd": {"catcher": catcher("Who’s in charge?", "As you read, write down who decides what happens next.", "Is she safer now than she was outside? Why?", ("At the entrance", "Who says no? Who changes that?"), ("Inside the colony", "Who leads the way? Who is the leader?")), "useAt": ["journal-q1"]},
 "notes": {"wgrd": "Notice who has the power in each scene. When that changes, the danger changes, too."},
 "virtue": {"kind": "log", "title": "Service log", "intro": "Which moment from Chapters 10 and 11 helps Mrs. Frisby the most? Tap one.",
            "options": [{"t": "Mr. Ages has a broken leg, but he walks back to the entrance with her to talk to Brutus."}, {"t": "Justin tells her what to expect in the dark tunnel, so she isn’t so afraid."},
                        {"t": "Justin reaches out a hand to steady her when the elevator starts to drop."}, {"t": "Nicodemus says the rats will help her if they can, before he knows what her problem is."}],
            "line": "Finish the sentence: This helps her most because…", "placeholder": "This helps her most because…"}}
L[4] = {
 "connector": "Mrs. Frisby is all by herself in a room full of books, underground, in a home built by rats. I’d be looking at everything. There’s writing on the board, and she can’t make sense of it. Then the door opens, and somebody even younger than me walks in.",
 "writingFocus": "Plan",
 "dol": dol("we have schools too she added happily", "<strong>“We</strong> have schools <strong>too,”</strong> she added <strong>happily.</strong>",
            "Quotation marks go around the words she says. We needs a capital W, and a comma goes inside the last quotation mark. She stays lowercase because the sentence is still going. A period ends the sentence.",
            "we have a library too she said proudly", "<strong>“We</strong> have a library <strong>too,”</strong> she said <strong>proudly.</strong>",
            "Quotation marks go around the words she says. We needs a capital W, and a comma goes inside the last quotation mark. She stays lowercase because the sentence is still going. A period ends the sentence."),
 "scholar": {"journal-q1": "… and use one short quote from Chapter 12.", "journal-q2": "… and tell which one surprised you most.", "journal-q3": "… and tell what she still doesn’t know about them."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 32},
 "miss": {"match": affix},
 "wgrd": {"catcher": catcher("Line up the week", "Think back over Chapters 7 to 12, and add what happens today.", "I think the next thing that has to happen is…", ("Her troubles, in order", "Start with the flight to the owl."), ("The hardest one right now", "Which one is still waiting for her?")), "useAt": ["journal-q3"]},
 "notes": {"wgrd": "At the end of a week of reading, line up the troubles in order. Ask which one is hardest to fix, and where the story is heading."},
 "virtue": {"kind": "meter", "title": "How much did it help?", "intro": "Think about Chapter 12.", "moment": "Isabella finds a stranger in the library and thinks she might be a spy. After a minute, she sits down and talks to her. Mrs. Frisby learns a lot from her.",
            "ask": "How much does a friendly talk help Mrs. Frisby? Slide to show.", "line": "Tell why in one sentence.", "placeholder": "It helped this much because…",
            "take": "One way to see it: Isabella can’t save Timothy. But she makes a strange place feel less strange, and Mrs. Frisby still has to ask these rats for help."}}
T = {
 1: O(welcome="It’s June. This week, Mrs. Frisby has to fly a mile over the forest to talk to an owl. Owls eat mice. I’d have a lot of questions. Watch how her trouble grows today. Just when you think she’s fixed one thing, here comes another.",
      morphology="Think about tie and untie. It’s almost the same word, but they do opposite jobs. A couple of letters at the front did that. So check the front of a word first. Cover the prefix with your thumb and see if you know what’s left. Then put it back.",
      read="I drew a line down the middle of my notebook page. On one side I wrote what Mrs. Frisby wants. On the other side I wrote what’s in her way. Listen closely to the owl. He changes his mind about something, and it happens fast. Find the exact spot."),
 2: O(welcome="It’s June. We have wild roses along our back fence, so I know about thorns. Nobody goes in there. Today Mrs. Frisby does. Look closely at each thing she sees. Somebody made this place, and you can tell a lot about them from what they made.",
      grammar="When I write in my notebook, I put down who it was and what they did. What they did is the action verb. Ran. Jumped. Yelled. One sentence can have more than one. So tap one, and then keep going until you’ve checked every word.",
      read="Keep a list of questions today. I had nine by the end. What does Mrs. Frisby still not understand? Notice anything that’s been cut, or cleaned, or lined up. That doesn’t happen by itself. And be ready for the last line. She isn’t alone in there."),
 3: O(welcome="It’s June. Has anybody ever told you that you couldn’t come in, when you really needed to? That’s where Mrs. Frisby is today. See who helps her. Then count how many things surprise you once she’s inside. I lost count.",
      spelling="When my grandpa splits firewood, he looks for the crack first. Long words have a place to split, too. Find two vowels. If two consonants sit between them, split in the middle, one on each side. Say both halves out loud and see if they sound right.",
      read="Somebody different is in charge every few pages. First it’s the rat at the door. Then it isn’t. Write down who gets to decide. And think about Mrs. Frisby’s husband. Watch what happens when these rats hear his name. What didn’t he tell her?"),
 4: O(welcome="It’s June. This chapter is quieter. Mrs. Frisby is waiting in the library, and a young rat walks in and starts talking. My brother’s like that. You can learn a lot from somebody who tells you everything. See what you find out.",
      vocabulary="Pick any word you want. Here’s what I do. I look around for something real that fits it. If I can point at it and use the word, then the word is mine. Try the room you’re in. Try outside your window. Then tell me what you found.",
      read="Isabella is a kid, so some of what she says won’t make sense yet. That’s okay. Write down the parts that surprise you. Then think back to the rosebush. What did Mrs. Frisby think about rats before she went in? What does she think now?"),
}
WORD = {
 1: [("Morphology", ["Read the four words. Guess what they have in common.", "Tap See if you cracked it.", "Play the game: tap a prefix, then the word it finishes.", "In Show What You Know, tell about one prefix."]),
     ("Vocabulary", ["Read how we figured out eavesdrop.", "Read each sentence, guess what the word means, then tap the card to check.", "Play Quick Match: tap a word, then tap its meaning."]),
     ("Grammar", ["Read the six words.", "Tap a word, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, name both groups."]),
     ("Spelling", ["Look at the letters in the middle of each word.", "Tap a word, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, tell the rule and what stops you."])],
 2: [("Morphology", ["Read what each prefix means.", "Tap a prefix, then tap its meaning."]), ("Vocabulary", ["Tap a word, then tap its meaning."]),
     ("Grammar", ["Read the sentence.", "Tap every action verb.", "In the box, write one whole predicate."]), ("Spelling", ["Read the sentence out loud.", "Tap every word with two consonants to split between.", "In the box, split one word you tapped."])],
 3: [("Morphology", ["Read what each prefix means.", "Play the game: tap a prefix, then the word it finishes."]), ("Vocabulary", ["Read the word bank.", "Type the missing word in each sentence. Then tap Check My Work."]),
     ("Grammar", ["Read the verbs in the word bank.", "Type the action in each sentence. Then tap Check My Work.", "In the box, write your own sentence with a strong verb."]),
     ("Spelling", ["Say each word out loud.", "Type its first syllable. Then tap Check My Work.", "In the box, split a word from Chapter 11."])],
 4: [("Morphology", ["Read what each prefix means.", "Tap a prefix, then tap its meaning."]), ("Vocabulary", ["Read the five choices.", "Pick one.", "Write your answer in the box."]),
     ("Grammar", ["Read the sentences.", "Tap the ones that don’t tell you anything.", "In the box, rewrite one with a real action verb."]), ("Spelling", ["Look at where each word is split.", "Tap the words that are split in the wrong place.", "In the box, fix one and tell why."])],
}
if __name__ == '__main__': build(2, L, T, V, NOTES, "Service", WS, WORD, READ, WRITE)
