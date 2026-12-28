#!/usr/bin/env python3
"""Writes data/lesson-4-1..4.json (week 4, Mrs. Frisby Ch. 19-24). Dec 26 2026. Every story fact was checked against the book."""
from collections import OrderedDict as O
from frisbykit import *
V = [["permanently", "In a way that lasts a long time or forever."], ["electrocuted", "Killed or badly hurt by an electric shock."], ["assorted", "Of many different kinds mixed together."], ["indignantly", "In an angry, offended way, because something seems unfair."]]
NOTES = dict(wordParts="A suffix goes at the end of a word. -ful means full of, -less means without, -ness means the state of being, and -ly means in this way: hopeful, hopeless, kindness, quietly.",
 grammar="A complete sentence has a subject (who or what) and a predicate (what they do), and it finishes its thought. A fragment is missing one of those, so it leaves you waiting: Running toward the rosebush.",
 spelling="The ending -ed has three sounds. After a t or a d, it adds a beat: plant·ed, need·ed. After other sounds, it sounds like t (walked) or d (moved) and adds no beat. The spelling is always -ed.")
WS = {1: ('morphology', 'the ending changes everything'), 2: ('grammar', 'what about the goat?'), 3: ('spelling', 'listen to the end'), 4: ('vocabulary', 'picking your word')}
READ = {1: "Chapters 19 and 20", 2: "Chapter 21", 3: "Chapters 22 and 23", 4: "Chapter 24"}
WRITE = {1: "Write one line of dialogue for your story.", 2: "Write a sentence that describes one thing with three details.", 3: "Write one sentence that starts with time words.", 4: "Type the line you changed or added."}
VAL = {"type": "valley", "strand": "Morphology", "voice": "Tap an ending, then the word it finishes. Or drag the ending onto the word. Say the whole word out loud to check it."}
MEAN = {"ful": "full of", "less": "without", "ness": "the state of being", "ly": "in this way"}
affix = {"-ful": "Your cup can be full to the top. Look for the meaning about being full.", "-less": "A cloudless sky doesn’t have any clouds. Look for the meaning about not having something.", "-ness": "Kind tells what somebody is like. Kindness is the name for it. Look for the meaning with darkness in it.", "-ly": "This ending tells how somebody does something. Look for the meaning with softly in it."}
COMP = "Ask who or what. Then ask what they did. This one tells you both."
L = {}
L[1] = {
 "connector": "My grandpa has a whole wall of books, and I’m the only one who climbs up to get them. So when the rats find a room with books all the way to the ceiling, I knew just how they felt. Nobody makes them read. They do it anyway, all winter long. Watch what comes out of all that reading.",
 "writingFocus": "Add Craft",
 "dol": dol("welcome to the main hall said justin", "<strong>“Welcome</strong> to the <strong>Main Hall,”</strong> said <strong>Justin.</strong>",
            "Quotation marks go around the words he says. Welcome needs a capital W. Main Hall is the name of a place, so it needs two capitals, and a comma goes inside the last quotation mark. Justin needs a capital, and a period ends the sentence.",
            "that is mr fitzgibbon said justin", "<strong>“That</strong> is <strong>Mr. Fitzgibbon,”</strong> said <strong>Justin.</strong>",
            "Quotation marks go around the words he says. That needs a capital T. Mr. Fitzgibbon needs two capitals and a period after Mr., and a comma goes inside the last quotation mark. Justin needs a capital, and a period ends the sentence."),
 "scholar": {"journal-q1": "… and tell which thing they find matters most, and why.", "journal-q2": "… and tell how they keep the caretaker from finding out.", "journal-q3": "… and tell what Justin says about ants and bees."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 1), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 24},
 "hints": {"fill1": hint("This person gives you a lot of help. Which ending means full of?", "-ful means full of: help + ful."), "fill2": hint("This person isn’t afraid of anything. Which ending means without?", "-less means without: fear + less."),
           "fill3": hint("It’s the name for being kind. Try each ending out loud with kind.", "-ness means the state of being: kind + ness."), "fill4": hint("It tells how you do something. Try each ending out loud with quiet.", "-ly means in this way: quiet + ly.")},
 "miss": {"match": {"permanently": "A permanent marker doesn’t wash off. Look for the meaning about lasting.", "electrocuted": "Look at the first part of the word: electr-. Which meaning has electricity in it?", "assorted": "A box of assorted crayons has lots of colors in it. Look for the meaning about different kinds.", "indignantly": "Think of Rosa and her drawing. How did she feel when she said it?"},
          "sort": {"Mrs. Frisby climbed onto Jeremy’s back": COMP, "The rats hauled the grain": COMP, "Jeremy flew to the owl’s tree": COMP,
                   "Running toward the rosebush": "Who is running? It doesn’t say.", "Under the farmer’s plow": "This tells where. Who is there, and what happened?", "After the owl finally spoke": "After he spoke, what happened? It stops before it tells you.",
                   "planted": "Clap it: plant·ed. How many beats do you hear?", "needed": "Clap it: need·ed. How many beats do you hear?", "waited": "Clap it: wait·ed. How many beats do you hear?",
                   "walked": "Clap it. It’s just one beat, and it ends with the sound of t.", "moved": "Clap it. It’s just one beat, and it ends with the sound of d.", "rushed": "Clap it. It’s just one beat, and it ends with the sound of t."}},
 "copia": {"seed": "The rats <b data-verb>read</b> books in the study.", "eg": ["All winter long, the rats read books in the study.", "The rats <i>gobbled up</i> books in the study.", "The rats read thick, dusty books in the study."]},
 "wordgame": dict(VAL, kicker="The Rats’ Workshop", h="Build the plow", meanings=MEAN, why={"icon": "🔧", "q": "Why a plow?", "t": "In Chapter 20, Justin shows Mrs. Frisby a plow that rats can pull. They built it one part at a time. You can build a word that way, too: start with a base word, and add an ending. Each right word adds one part to the plow."}, winDay="The plow is finished, and it’s just the right size for a team of rats. In Lesson 4.3, you’ll take it to Thorn Valley and plant a field."),
 "wgrd": {"catcher": catcher("What do they want?", "As you read, collect clues about what the rats want.", "What I think the rats want most, and why:", ("What they do", "What do they choose to spend their time on?"), ("What it costs them", "What do they give up, or work hard for?")), "useAt": ["journal-q2", "journal-q3"]},
 "notes": {"wgrd": "A motivation is what a character wants and the reason behind it. To find it, look at what they choose to do and what they give up for it."},
 "virtue": {"kind": "line", "title": "Nobody makes them", "intro": "Self-governance means choosing the harder right thing, even when nobody is making you do it. At the Boniface Estate, the rats have a warm house and enough food for a year. Nobody tells them what to do. They could sleep all winter. They stay up late reading and practicing their writing.",
            "line": "Write one sentence: Why do the rats work so hard when nobody makes them?", "placeholder": "The rats work hard because…"}}
L[2] = {
 "connector": "Once we found a bike in our ditch, and my brother wanted to keep it. Dad made us knock on four doors until we found out whose it was. The rats find something today, too, but they can’t knock on any doors. The chapter starts out sad. Notice how careful the rats are, even with nobody around.",
 "writingFocus": "Add Craft",
 "dol": dol("the lift is faster than the stairs brutus explained", "<strong>“The</strong> lift is faster than the <strong>stairs,” Brutus</strong> <strong>explained.</strong>",
            "Quotation marks go around the words he says. The needs a capital T, and a comma goes inside the last quotation mark. Brutus needs a capital, and a period ends the sentence.",
            "the truck is stuck in the mud justin said", "<strong>“The</strong> truck is stuck in the <strong>mud,” Justin</strong> <strong>said.</strong>",
            "Quotation marks go around the words he says. The needs a capital T, and a comma goes inside the last quotation mark. Justin needs a capital, and a period ends the sentence."),
 "scholar": {"journal-q1": "… and tell which detail tells you the most about him.", "journal-q2": "… and tell what they could have done instead.", "journal-q3": "… and give one reason somebody might not agree with you."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 1), "journal-q3": fl(False, 1)}, "counters": {"journal-q1": 24, "journal-q2": 24, "journal-q3": 32},
 "miss": {"match": dict(affix, permanently="If you moved somewhere permanently, how long would you stay?", electrocuted="This is why you never touch a broken power line. Look for the meaning about a shock.", assorted="You sort socks to put the same kinds together. Assorted socks aren’t like that. Look for the meaning about mixing.", indignantly="Say “That’s not fair!” the way you’d really say it. That’s indignantly.")},
 "wgrd": {"catcher": catcher("Clue list", "Nicodemus works things out just by looking. You can do it, too.", "Why I think the rats bury the old man:", ("Clues about the old man", "His clothes, his truck, his campfire"), ("What each clue tells me", "What kind of person was he?")), "useAt": ["journal-q1", "journal-q2"]},
 "notes": {"wgrd": "The author won’t always tell you why a character does something. Think of two possible reasons, and keep the one with more clues."},
 "virtue": {"kind": "log", "title": "Self-governance log", "intro": "Nobody is watching the rats in the woods. Which moment from Chapter 21 shows best that they choose the right thing anyway? Tap one.",
            "options": [{"t": "They stop and bury the old man, even though they don’t know who he is."}, {"t": "They ask whose truck it is before they look inside."},
                        {"t": "They talk about whether his family could ever be found."}, {"t": "They wonder if there’s a better way to live than stealing."}],
            "line": "Finish the sentence: This shows self-governance because…", "placeholder": "This shows self-governance because…"}}
L[3] = {
 "connector": "At our house, you can tell who planted the garden by who’s too tired to talk at supper. The rats have food, lights and running water, and they didn’t have to work for much of it. So why would they leave? Nicodemus explains it. After that, find a quiet place to read Chapter 23. It’s time for Mrs. Frisby to do her job.",
 "writingFocus": "Add Craft",
 "dol": dol("im scared she whispered softly", "<strong>“I’m</strong> <strong>scared,”</strong> she whispered <strong>softly.</strong>",
            "Quotation marks go around the words she says. I’m needs a capital I and an apostrophe. A comma goes inside the last quotation mark, and a period ends the sentence.",
            "its dark he said quietly", "<strong>“It’s</strong> <strong>dark,”</strong> he said <strong>quietly.</strong>",
            "Quotation marks go around the words he says. It’s needs a capital I and an apostrophe, because it’s short for it is. A comma goes inside the last quotation mark, and a period ends the sentence."),
 "scholar": {"journal-q1": "… and tell what Jenner thinks about it.", "journal-q2": "… and tell what she does right.", "journal-q3": "… and tell when you figured out what happened."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 32, "journal-q2": 24, "journal-q3": 24},
 "hints": {"fill1": hint("Somebody gave you a present. You are full of thanks.", "-ful means full of: thank + ful."), "fill2": hint("A pen with no ink isn’t any use. Which ending means without?", "-less means without: use + less."),
           "fill3": hint("It’s what you have when the lights go out. Try each ending out loud with dark.", "-ness means the state of being: dark + ness."), "fill4": hint("It tells how somebody talks to a baby. Try each ending out loud with soft.", "-ly means in this way: soft + ly."),
           "vfill1": hint("They want to stay there for good. Which word is about lasting?", "Permanently means in a way that lasts a long time or forever."), "vfill2": hint("Why would a fence have a warning sign? What’s running through it?", "Electrocuted means badly hurt or killed by an electric shock."), "vfill3": hint("Somebody ate it, and it wasn’t fair. How did he say it?", "Indignantly means in an angry way, because something seems unfair."),
           "g4w4fillf1": hint("Who has a job to do in the Fitzgibbons’ kitchen?", "It’s Mrs. Frisby. Now the sentence has a subject."), "g4w4fillf2": hint("Whose Plan is it?", "It’s the rats. Now the sentence has a subject."), "g4w4fillf3": hint("Think back to Chapter 3. Who did Mrs. Frisby help?", "It’s Jeremy, the crow. Now the sentence has a subject."), "g4w4fillf4": hint("Who lives inside a tree?", "It’s the owl. Now the sentence has a subject."),
           "s4w4ff1": hint("Write lift, then add the ending.", "Lift ends in t, so -ed adds a beat: lift·ed."), "s4w4ff2": hint("It sounds like it ends in t. How do we spell that ending?", "You hear t, but you write -ed."), "s4w4ff3": hint("Write need, then add the ending.", "Need ends in d, so -ed adds a beat: need·ed."), "s4w4ff4": hint("Drop the e at the end of move before you add the ending.", "You hear d, but you write -ed.")},
 "wordgame": dict(VAL, kicker="Thorn Valley", h="Plant the field", meanings=MEAN, why={"icon": "🌱", "q": "Why a field?", "t": "In Chapter 22, the rats are getting ready to plant their first crop in Thorn Valley. They want to eat food that they grew. An ending makes a word grow, too. Each right word plants one row."}, win="All four rows are up! You can read eight long words by finding the base word and checking the ending."),
 "wgrd": {"catcher": catcher("Two sides", "As you read Chapter 22, keep track of both sides of the argument.", "What makes Mrs. Frisby keep going in Chapter 23:", ("Why Nicodemus wants to go", "What bothers him about the way they live?"), ("Why Jenner wants to stay", "What does he like about it?")), "useAt": ["journal-q1", "journal-q2"]},
 "notes": {"wgrd": "Say what a character chose and what they didn’t choose. Then name the reason: fear, love, duty, pride or hope."},
 "virtue": {"kind": "sort", "title": "The harder right thing?", "yes": "Harder right thing", "no": "Easier way", "intro": "Read each moment from Chapters 22 and 23.",
            "items": [{"t": "Nicodemus wants the rats to grow their own food, even though they already have plenty.", "ok": True, "why": "Planting is a lot more work than taking. He doesn’t want to live on what other people grew."},
                      {"t": "Jenner says people are like the rats’ cows, so it’s fine to take their food.", "ok": False, "why": "Nicodemus points out that farmers feed their cows and take care of them. The rats don’t do anything for what they take."},
                      {"t": "The rats decide to destroy their own machines before they go.", "ok": True, "why": "They know they’d be tempted to give up and come back. So they make sure they can’t."},
                      {"t": "The bowl is farther away than Mr. Ages said. Mrs. Frisby goes to it anyway.", "ok": True, "why": "She could have turned back. Her family needs the house moved, and the rats need the cat asleep."}]}}
L[4] = {
 "connector": "A swallow got stuck in our barn once. It wouldn’t eat a thing until we got the big doors open. Mrs. Frisby doesn’t feel like eating, either. She’s stuck in a kitchen full of people, and they don’t know that she understands every word. Listen when she listens.",
 "writingFocus": "Add Craft",
 "dol": dol("its martin can you hear me", "<strong>“It’s</strong> <strong>Martin.</strong> <strong>Can</strong> you hear <strong>me?”</strong>",
            "Quotation marks go around everything he says. It’s needs a capital I and an apostrophe. Martin needs a capital, and a period ends the first sentence. Can starts a new sentence, so it needs a capital C. The question mark goes inside the last quotation mark.",
            "its justin are you ready", "<strong>“It’s</strong> <strong>Justin.</strong> <strong>Are</strong> you <strong>ready?”</strong>",
            "Quotation marks go around everything he says. It’s needs a capital I and an apostrophe. Justin needs a capital, and a period ends the first sentence. Are starts a new sentence, so it needs a capital A. The question mark goes inside the last quotation mark."),
 "scholar": {"journal-q1": "… and tell what the family thinks the men are looking for.", "journal-q2": "… and use one thing she did in Chapter 1 or 2.", "journal-q3": "… and tell what changed her the most."},
 "flags": {"journal-q1": fl(False, 2), "journal-q2": fl(False, 2), "journal-q3": fl(False, 2)}, "counters": {"journal-q1": 24, "journal-q2": 32, "journal-q3": 32},
 "miss": {"match": affix},
 "wgrd": {"catcher": catcher("What she hears", "As you read, write down each piece of news.", "What Mrs. Frisby wants most right now:", ("The news", "What does Mr. Fitzgibbon tell his family?"), ("What it means for the rats", "Why is it dangerous for them?")), "useAt": ["journal-q1", "journal-q2"]},
 "notes": {"wgrd": "To find out what a character cares about most, find the choice that cost them the most. Then say what made it worth it."},
 "virtue": {"kind": "meter", "title": "In the birdcage", "intro": "Think about the end of Chapter 24.", "moment": "Mrs. Frisby is locked in a cage. Her foot hurts, and her children are home alone. Then she hears that men are coming to the rosebush with poison gas. She knows she has to warn Nicodemus.",
            "ask": "How much self-governance does it take to think about the rats right now? Slide to show.", "line": "Tell why in one sentence.", "placeholder": "I think it takes this much because…",
            "take": "One way to see it: Mrs. Frisby has plenty of troubles of her own. But the rats said yes when she needed them, and now they need her."}}
T = {
 1: O(welcome="It’s June. The rats are out, and now they need a place to live. They find a big empty house, and they stay all winter. Then Justin shows Mrs. Frisby a room I’d love to see. Listen to how the rats talk. It tells you who they are.",
      morphology="Dad says to be careful with the pasture gate. My brother is careless with it. Those words start out the same, and the endings make them opposites. So don’t stop reading in the middle of a word. The end can change the whole thing.",
      read="Keep asking what these rats want. They’ve got food, and they’ve got a warm house. So why are they up half the night with books? When you see what they’re building, ask it again. The last thing Justin says in Chapter 20 helped me the most."),
 2: O(welcome="It’s June. Today the rats find something that will change their lives, and it isn’t theirs. Nobody’s watching. So what do they do first? I read that part twice. See if you agree with how they decide.",
      grammar="My brother talks in pieces. Because of the goat. Under the porch. I have to say, what about the goat? That’s how you catch a fragment. Read it out loud. If you want to ask, what about it, then something is missing.",
      read="Nicodemus never talked to the old man, but he figures out a lot just by looking around. The truck tells him some of it. So does the campfire. Make your own list of clues. Then think about what the rats do for him, and why they’d bother."),
 3: O(welcome="It’s June. There are two big things today. First, Nicodemus tells the whole Plan, and one of his friends thinks it’s silly. Then it’s time for Mrs. Frisby to go into the kitchen. My stomach was in a knot the whole chapter.",
      spelling="We painted the barn. The goat jumped the fence. It rained all week. Those words have the same ending, and it makes three different sounds. Paint already ends in a t, so it needs an extra beat. Say the word out loud, and count the beats before you write it.",
      read="When Nicodemus and Jenner argue, listen to both of them. Who would you follow? Then slow way down for Chapter 23. The bowl isn’t where it’s supposed to be, and Mrs. Frisby has to decide what to do about it. I stopped breathing for a page."),
 4: O(welcome="It’s June. Mrs. Frisby is stuck, and her kids are waiting for her at home. But the family is eating dinner, and people say a lot at dinner. After you read, you’ll think back to the start of the book. Is she still the same mouse?",
      vocabulary="Pick the word you’d have the most trouble explaining. I tried one on my grandpa, and he told me to use it in a sentence about the farm. So I did, and then I really knew it. Put your word someplace you know well.",
      read="You and Mrs. Frisby get the news at the same time. After each new thing Mr. Fitzgibbon says, stop and ask what it means for the rats. She knows something that he doesn’t. And keep an eye on the cat. What’s he doing at the end of the chapter?"),
}
WORD = {
 1: [("Morphology", ["Read the four words. Look at the chunk at the end of each one.", "Tap See what was hiding.", "Play the game: tap an ending, then the word it finishes.", "In Show What You Know, tell about one suffix."]),
     ("Vocabulary", ["Read how we figured out indignantly.", "Read each sentence, guess what the word means, then tap the card to check.", "Play Quick Match: tap a word, then tap its meaning."]),
     ("Grammar", ["Read the six lines out loud.", "Tap a line, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, name the two groups."]),
     ("Spelling", ["Say each word out loud and count the beats.", "Tap a word, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, tell about the three sounds."])],
 2: [("Morphology", ["Read what each suffix means.", "Tap a suffix, then tap its meaning. The words in the parentheses help."]), ("Vocabulary", ["Tap a word, then tap its meaning."]),
     ("Grammar", ["Read each line out loud.", "Tap every fragment.", "In the box, tell what one fragment is missing."]), ("Spelling", ["Read the sentence out loud.", "Tap every -ed word that adds a beat.", "In the box, tell about one word you tapped."])],
 3: [("Morphology", ["Read what each suffix means.", "Play the game: tap an ending, then the word it finishes."]), ("Vocabulary", ["Read the word bank.", "Type the missing word in each sentence. Then tap Check My Work.", "Roll the dice and explain the word you get."]),
     ("Grammar", ["Read the word bank.", "Type who or what each sentence is about. Then tap Check My Work.", "In the box, write a sentence, and then turn it into a fragment."]),
     ("Spelling", ["Read each sentence out loud.", "Type the word with its -ed ending. Then tap Check My Work.", "In the box, write your own sentence with an -ed word."])],
 4: [("Morphology", ["Read what each suffix means.", "Tap a suffix, then tap its meaning. The words in the parentheses help."]), ("Vocabulary", ["Read the five choices.", "Pick one.", "Write your answer in the box."]),
     ("Grammar", ["Read each line out loud.", "Tap the lines that are not complete sentences.", "In the box, fix one and tell how you knew."]), ("Spelling", ["Read the six words.", "Tap the ones that are spelled wrong.", "In the box, fix one and tell why."])],
}
if __name__ == '__main__': build(4, L, T, V, NOTES, "Self-Governance", WS, WORD, READ, WRITE)
