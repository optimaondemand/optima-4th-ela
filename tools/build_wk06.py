#!/usr/bin/env python3
"""Writes data/lesson-6-1..4.json (week 6: revise, edit, type, share). Dec 28 2026. No new chapters, so there are no reading lenses, no copia and no after-reading Watch."""
from collections import OrderedDict as O
from frisbykit import *
V = [["courage", "Choosing to act even when you are afraid."], ["perseverance", "Not giving up, even when something is hard or takes a long time."], ["honesty", "Telling the truth, even when it is hard to say."], ["courtesy", "Treating others with kindness and respect."]]
NOTES = dict(wordParts="A long word can have three parts. The base in the middle carries the meaning. The prefix changes the meaning, and the suffix decides what kind of word it is: un + help + ful.",
 grammar="Most plurals just add -s: gardens, plans. Add -es after x, and change y to i before -es: boxes, stories. A few change completely: mouse, mice.",
 spelling="Drop the silent e before an ending that starts with a vowel: hope, hoping. Keep it before an ending that starts with a consonant: hope, hopeful.")
WS = {1: ('morphology', 'look in the middle'), 2: ('grammar', 'one mouse, two mice'), 3: ('spelling', 'when the e goes away'), 4: ('vocabulary', 'a word for somebody you know')}
READ = {}
WRITE = {1: "Copy your strongest sentence, and tell why you picked it.", 2: "Type one sentence before and after you fixed it.", 3: "Tell one thing you’re most proud of.", 4: "Record your story in Canvas, and write a short note about how it went."}
vocab1 = dict(courage="Mrs. Frisby was scared of the owl, and she went in anyway. Look for the meaning about being afraid.", perseverance="It took the rats a long time to get out of NIMH. Look for the meaning about not quitting.", honesty="Look at the first part of the word: honest. What does an honest person tell you?", courtesy="Justin bowed when he met Mrs. Frisby. Look for the meaning about being kind and polite.")
vocab2 = dict(courage="Think of a kid jumping off the high dive with her knees shaking.", perseverance="Think of somebody trying to ride a bike and falling off nine times.", honesty="Think of somebody saying, “I broke the lamp.”", courtesy="Think of somebody holding the door for you.")
L = {}
L[1] = {
 "connector": "No new chapters this week! It’s all about your story. I’ve been working on mine in my field notebook, up in the hayloft, where nobody can read over my shoulder. Today I’m not checking my spelling yet. I’m asking a bigger question: What part of this story needs me the most?",
 "writingFocus": "Publish",
 "dol": dol("a brave writer reads her words out loud", "<strong>A</strong> brave writer reads her words out <strong>loud.</strong>", "A starts the sentence, so it needs a capital. A period ends the sentence.",
            "my best sentence is the shortest one", "<strong>My</strong> best sentence is the shortest <strong>one.</strong>", "My starts the sentence, so it needs a capital. A period ends the sentence."),
 "flags": {}, "scholar": {"journal-q1": "… and tell what made the first one weak.", "journal-q2": "… and tell which of your five senses you used.", "journal-q3": "… and tell what a reader might wonder at that spot."},
 "counters": {"journal-q1": 24, "journal-q2": 24},
 "hints": {"fill1": hint("When you do somebody a favor, what do you give them?", "Help is the base: un + help + ful."), "fill2": hint("What do you do with blocks?", "Build is the base: re + build + ing."),
           "fill3": hint("You and your friend both want pizza. You two…", "Agree is the base: dis + agree + ment."), "fill4": hint("What happens to a glass when you drop it?", "Break is the base: un + break + able.")},
 "miss": {"match": vocab1,
          "sort": {"mouse → mice": "Did it just add an s, or did more change?", "box → boxes": "Count the letters that were added. Is it just an s?", "story → stories": "Look at the y. What happened to it?",
                   "garden → gardens": "Cover the last letter. Is the first word still there?", "plan → plans": "Cover the last letter. Is the first word still there?", "rope → ropes": "Cover the last letter. Is the first word still there?",
                   "hope → hoping": "Look for the e from hope. Is it still there?", "write → writing": "Look for the e from write. Is it still there?", "make → making": "Look for the e from make. Is it still there?",
                   "hope → hopeful": "Look for the e from hope. Is it still there?", "care → careful": "Look for the e from care. Is it still there?", "use → useful": "Look for the e from use. Is it still there?"}},
 "wordgame": dict(type="bindery", strand="Morphology", kicker="The Book Bench", h="Put the book together", voice="Tap a word, then the place where it’s hiding. Or drag it there. Say the whole long word out loud to check it.", meanings={"help": "do a favor", "build": "put together", "agree": "think the same", "break": "smash"},
                  why={"icon": "📖", "q": "Why a book?", "t": "This week, your story gets a title and a cover. A book is made of parts: the pages in the middle, and a cover on each side. These words are made that way, too. Each right word adds one part to the book."}, winDay="The book is finished! All it needs now is a story. You know somebody who’s writing one."),
 "wgrd": {"catcher": catcher("Borrow a move", "Reread a short part of Mrs. Frisby that made you feel something.", "Where I can try this in my own story:", ("A strong word or detail", "Copy just that word or phrase"), ("What it does", "How did it make you feel?")), "useAt": ["journal-q1", "journal-q2"]},
 "notes": {"wgrd": "The first time you read, you find out what happens. The second time, you can see how the writer did it. Then you can try the same move in your own story."}}
L[2] = {
 "connector": "My grandpa checks the fence every spring. He walks the whole thing, one post at a time, because he says you never see the broken one from the porch. That’s how I check my writing. One sentence at a time, slowly. Today, walk your fence.",
 "writingFocus": "Publish",
 "dol": dol("shes ready said her mom", "<strong>“She’s</strong> <strong>ready,”</strong> said her <strong>mom.</strong>", "Quotation marks go around the words she says. She’s needs a capital S and an apostrophe, because it’s short for she is. A comma goes inside the last quotation mark, and a period ends the sentence.",
            "hes late said his brother", "<strong>“He’s</strong> <strong>late,”</strong> said his <strong>brother.</strong>", "Quotation marks go around the words he says. He’s needs a capital H and an apostrophe, because it’s short for he is. A comma goes inside the last quotation mark, and a period ends the sentence."),
 "flags": {}, "scholar": {"journal-q1": "… and tell the rule for that capital.", "journal-q2": "… and tell who said it and how.", "journal-q3": "… and tell why each end mark fits."},
 "counters": {"journal-q1": 16, "journal-q2": 8, "journal-q3": 16},
 "miss": {"match": dict(vocab2, unhelpful="Cover the front and the back. What’s in the middle? Look for help.", rebuilding="Cover the front and the back. What’s in the middle? Look for build.", disagreement="Cover the front and the back. What’s in the middle? Look for agree.", unbreakable="Cover the front and the back. What’s in the middle? Look for break.")},
 "wgrd": {"catcher": catcher("Look at how people talk", "Find a page of Mrs. Frisby where two characters are talking.", "One line in my story that I need to check:", ("Where the comma goes", "Look right before the last quotation mark"), ("Where the capital goes", "Look at the first word somebody says")), "useAt": ["journal-q2"]},
 "notes": {"wgrd": "When you reread, you can look at the punctuation instead of the story. See how the writer marks the places where people talk. Then check your own."}}
L[3] = {
 "connector": "This is the day I like best. I get a clean piece of paper, and I copy the whole thing over, nice and neat. You get to type yours. Then you give it a title and tell who wrote it. That’s you! Real books have that part, and now yours will, too.",
 "writingFocus": "Publish",
 "dol": dol("nicodemus and brutus joined the colony in thorn valley", "<strong>Nicodemus</strong> and <strong>Brutus</strong> joined the colony in <strong>Thorn Valley.</strong>", "Nicodemus and Brutus are names, so they need capitals. Thorn Valley is the name of a place, so it needs two capitals. Colony is a common noun, so it stays lowercase. A period ends the sentence.",
            "teresa and martin lived near the fitzgibbon barn", "<strong>Teresa</strong> and <strong>Martin</strong> lived near the <strong>Fitzgibbon</strong> <strong>barn.</strong>", "Teresa and Martin are names, so they need capitals. Fitzgibbon is a family’s name, so it needs one, too. Barn is a common noun, so it stays lowercase. A period ends the sentence."),
 "flags": {}, "scholar": {"journal-q1": "… and add one title you decided not to use.", "journal-q2": "… and read it out loud once before you go on.", "journal-q3": "… and tell what you want to write about next."},
 "counters": {"journal-q3": 8, "journal-spelling": 16}}
L[4] = {
 "connector": "I read my goat story to my family at the supper table. My brother laughed so hard that he fell off his chair. My voice shook at the start, and then I forgot to be nervous. It’s your turn today. Somebody out there wants to hear what happened to you.",
 "writingFocus": "Publish",
 "dol": dol("mrs frisby and her children walked to the brook", "<strong>Mrs. Frisby</strong> and her children walked to the <strong>brook.</strong>", "Mrs. Frisby needs two capitals and a period after Mrs. Brook is a common noun, so it stays lowercase. A period ends the sentence.",
            "timothy ran ahead with cynthia", "<strong>Timothy</strong> ran ahead with <strong>Cynthia.</strong>", "Timothy and Cynthia are names, so they need capitals. A period ends the sentence."),
 "flags": {}, "scholar": {"journal-q1": "… and tell how you picked it.", "journal-q2": "… and name somebody in Mrs. Frisby who shows the same virtue.", "journal-q3": "… and give one sentence from your story that shows it."},
 "counters": {"journal-q2": 24, "journal-q3": 16, "journal-vocab": 12}}
T = {
 1: O(welcome="It’s June. We’re done with the book, and now it’s all about you. This week you’ll finish your true story, give it a title and read it out loud. Today is for big changes. Don’t worry about commas yet. Just make it better.",
      morphology="Some words are like a sandwich. There’s something on the front, something on the back, and the good part in the middle. Cover both ends with your fingers and see what’s left. When a long word scares you, start in the middle.",
      chapter="Read your whole story before you answer these. I read mine to the barn cat, because she never interrupts. If I trip on a sentence, that’s the one I fix. Find the spot where you trip, and start there."),
 2: O(welcome="It’s June. The last lesson was for big changes, and this one is for small ones. You’re hunting for mistakes. I always find more than I think I will, and it doesn’t bother me. Every one I catch is one my reader won’t trip over.",
      grammar="We’ve got one goat, and if we had two, they’d be goats. That’s easy. But one calf and two calves? One goose and two geese? Some words just won’t follow the rule. You have to know them. See which ones fool you today.",
      chapter="Check for one thing at a time. First, go through and look only at capitals. Then go back and look at the places where people talk. After that, check the ends of your sentences. It feels slower, but you’ll catch a lot more."),
 3: O(welcome="It’s June. Today you type the real one. Go slowly, and don’t change the story now. You’ve already done the hard part. When it’s all there, you’ll give it a title and add a line about the author. That’s you, by the way.",
      spelling="When I write raking, there’s no e in it. Rake has one, and it goes away when the ending starts with a vowel. It always looks wrong to me for a second, and then I remember. Go hunting in your own story for a word like that.",
      chapter="Try three titles before you pick one. My first one was Goat Story. My brother said that sounded boring, and he was right. Now it’s called Toast. Say each title out loud, and keep the one that would make you open the book."),
 4: O(welcome="It’s June. This is the last day of our unit, and you’re the author now. You’re going to read your story out loud and record it. If your voice shakes a little, that’s okay. Mine did. Keep going, and you’ll forget all about it.",
      vocabulary="I thought of perseverance right away. My dad once spent four days fixing one gate. He’d get it hung, and it would sag, and he’d start over. It works now. Think about the people you know. Which one of these words belongs to one of them?",
      read="Practice before you record. Read it once with just your eyes, and once with your real voice. Slow down for the best part. I always want to rush it, because I know what’s coming. Your reader doesn’t, so give them time."),
}
WORD = {
 1: [("Morphology", ["Read the four words. Cover the front and the back of each one.", "Tap See if you were right.", "Play the game: tap a word, then the place where it’s hiding.", "In Show What You Know, build a word with all three parts."]),
     ("Vocabulary", ["Read how we figured out honesty.", "Read each sentence, guess what the word means, then tap the card to check.", "Play Quick Match: tap a word, then tap its meaning."]),
     ("Grammar", ["Look at how each word changed.", "Tap a pair, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, name the two groups."]),
     ("Spelling", ["Look for the silent e in each pair.", "Tap a pair, then tap Group A or Group B to sort it.", "Tap Now check your thinking.", "In the box, tell the rule."]),
     ("FARM", ["Open your Week 5 draft and read it out loud.", "Do one letter at a time: F, A, R, M.", "Make each change in your own document."])],
 2: [("Morphology", ["Read the four words.", "Tap a word, then tap its three parts."]), ("Vocabulary", ["Tap a word, then tap its meaning."]),
     ("Grammar", ["Read the sentence out loud.", "Tap every plural that is made the wrong way.", "In the box, fix one and name the rule."]), ("Spelling", ["Read the sentence out loud.", "Tap every word that dropped its silent e.", "In the box, tell about one word you tapped."]),
     ("MICE", ["Open the draft you revised.", "Do one letter at a time: M, I, C, E.", "Fix each mistake in your own document."])],
 3: [("Four Virtues", ["Read each word, and say what you think it means.", "Tap the card to check."]), ("Spelling", ["Read the rule.", "Look through your final draft for a word that ends in -ing or -ed.", "In the box, write its base word and tell what happened to the e."]),
     ("Type Your Final Draft", ["Open the draft you edited.", "Read the title tests, and think of three titles.", "Then go to the Assignment tab and type it all."])],
 4: [("Four Virtues", ["Read each word, and say what you think it means.", "Tap the card to check."]), ("Vocabulary: Use", ["Pick one virtue word.", "Think of somebody you know who shows it.", "In the box, tell what that person did."]),
     ("Read Your Story", ["Read your story once with your eyes.", "Read it once out loud.", "Then record it in Canvas."])],
}
STEPS = {"What Good Readers": ["Read the tip.", "Pick a page of your book to read again.", "Fill in the note boxes."],
         "Chapter Thinking": ["Get out your own story.", "Pick Explorer or Scholar.", "Answer all three questions. Every answer comes from your story."]}
if __name__ == '__main__': build(6, L, T, V, NOTES, "", WS, WORD, READ, WRITE, lens=False, steps=STEPS)
