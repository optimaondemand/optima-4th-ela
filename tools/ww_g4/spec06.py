"""Week 6, personal narrative: PUBLISH. The title, the "true story by" line and the dedication are the ones that were already on 6.3;
the sentence Sam fixes is the one that was already on 6.2."""
from h import *
from h import _g
WHO = _g('June', pitch=1.15); PATH = ['Strongest line', 'Clean copy', 'Title page', 'Share it']; PATH_LABEL = 'This week: publish your true story'
LAST = 'Your writing from last week'
DAYS = {
 1: D('My strongest sentence', 'find your strongest sentence, and tell why it works', 'I look for the one I can feel. For example, I’d pick “The goat looked right at me, and then she ate the grocery list.” I was there, and it still makes me laugh.',
  'Sam picks his best one', 'A bike roared around the corner.\nI picked it because it’s good.', [
   W('none', 'This is my strongest sentence. My stomach drops when I read it.'), T('highlight', 'It’s good, but why? Which word does the work?', 'because it’s good'), W('replace', 'Roared. It’s a loud word.', 'because it’s good.', 'because “roared” lets you hear how fast the bike was.'),
   T('highlight', 'Now that’s a reason. What does it feel like to read it?', 'A bike roared around the corner.'), W('type', 'I still get scared, and I know how it ends!', 'how fast the bike was.', ' It still scares me a little.'),
   T('highlight', 'That’s how you know it’s working.', 'It still scares me a little.')],
  'Now it’s your turn. Find the sentence you can feel.',
  ASK('Which sentence in your story do you like best?', ('One near the beginning', 'What does it make your reader wonder?'), ('One in the middle', 'Which word in it does the most work?'), ('The last one', 'How does it leave your reader feeling?'), ('I’m not sure yet', 'Read your story out loud. Where does your voice change?')),
  'Try it together: a real reason', 'Somebody picked a favorite sentence. Tap the best reason.',
  G('Which one tells why the sentence works?', ('The word slammed lets you hear the door.', True, 'Yes! It points to one word and tells what it does.'), ('It’s my favorite.', False, 'I believe you. What makes it your favorite?'), ('It has ten words in it.', False, 'It can be long or short. What does it make the reader feel?')),
  'Your turn: pick your strongest sentence', 'Copy it just the way it is. Then tell why you picked it.', [('5.1', 'One clear sentence'), ('5.2', 'A better opening'), ('5.3', 'An ending that sticks')], LAST,
  ['I read my whole story out loud.', 'I copied my strongest sentence.', 'I told why it works.'], 'Next time, you’ll fix the last small mistakes.', 'Copy your strongest sentence, and tell why you picked it.'),
 2: D('Before and after', 'fix one sentence all the way, and show what you changed', 'I show both, so you can see what I did. For example, before: “the goat ate dads hat.” After: “The goat ate Dad’s hat.” I fixed three things in five words.',
  'Sam fixes a messy one', 'mom said be careful but i didnt listen.', [
   W('none', 'This one’s a mess. Watch me fix it.'), T('highlight', 'Which words need capitals?', 'mom'), W('replace', 'Mom, because it’s the first word and I’m using it as her name.', 'mom said', 'Mom said'),
   W('replace', 'And the word I. It’s always a capital.', 'but i', 'but I'), T('highlight', 'What did she say to you?', 'be careful'), W('replace', 'Be careful. So I need a comma and quotation marks.', 'said be careful but', 'said, “Be careful,” but'),
   W('replace', 'Didn’t is short for did not. It needs an apostrophe.', 'didnt', 'didn’t')],
  'Now it’s your turn. Pick a sentence, and fix every part of it.',
  ASK('Where will you look for mistakes first?', ('The start of each sentence', 'Every first word needs a capital. Check the end marks while you’re there.'), ('The parts where people talk', 'Put quotation marks around the words they said, and nothing else.'), ('My longest sentences', 'Read them out loud. Is one of them really two sentences?'), ('I’m not sure yet', 'Start with the last sentence and go backward. Mistakes are easier to see.')),
  'Try it together: all fixed?', 'Two of these still have a mistake. Tap the one that’s finished.',
  G('Which one is all fixed?', ('“Wait for me!” Leo yelled.', True, 'Yes! The quotation marks hug his words, and his name has a capital.'), ('“Wait for me! Leo yelled.', False, 'Where does Leo stop talking? Something is missing there.'), ('“Wait for me!” leo yelled.', False, 'Leo is a name. What does it need?')),
  'Your turn: show before and after', 'Type the old sentence first. Then type the new one.', [('5.4', 'Fix the small mistakes'), ('6.1', 'My strongest sentence')], 'Your writing so far',
  ['I typed the sentence the old way.', 'I typed it again with every mistake fixed.', 'I checked the capitals, the punctuation and the spelling.'], 'Next time, you’ll type your final draft and give it a title.', 'Type one sentence before and after you fixed it.'),
 3: D('My title page', 'finish your story, and say what you’re most proud of', 'I name one thing, and I tell why. For example, “I’m proud of my ending, because it goes back to the toast.” That’s better than “I’m proud of all of it.”',
  'Sam makes his title page', 'Bingo Story\nby Sam', [
   W('none', 'Here’s my title page so far.'), T('highlight', 'I know it’s about Bingo. What happened to him?', 'Bingo Story'), W('replace', 'He got lost! That’s what the whole story is about.', 'Bingo Story', 'The Day Bingo Got Lost'),
   T('highlight', 'Now I want to open it. Did this really happen?', 'by Sam'), W('replace', 'Yes, and I want people to know that.', 'by Sam', 'A true story by Sam'),
   W('type', 'This part is called a dedication. It tells who I wrote it for.', 'A true story by Sam', '\nFor Bingo, who came home.'), T('highlight', 'I’m not crying. It’s just dusty in here.', 'who came home')],
  'Now it’s your turn. What are you the most proud of?',
  ASK('What part of your story makes you proud?', ('One sentence I wrote', 'Tell which one it is, and what you like about it.'), ('Something I fixed', 'Tell what it was like before you fixed it.'), ('I finished the whole thing', 'That’s a big deal! What was the hardest part to get through?'), ('I’m not sure yet', 'Read your title and your last line. Which one makes you smile?')),
  'Try it together: pick a title', 'All three are titles for the same story. Tap the one that makes you want to open the book.',
  G('Which title makes you want to read the story?', ('The Night the Lights Went Out', True, 'Yes! Something happened, and I want to find out what.'), ('My Story', False, 'Anybody’s story could be called that. What’s yours about?'), ('A Thing That Happened on Saturday', False, 'What thing? Put that in the title.')),
  'Your turn: tell what you’re proud of', 'Name one thing, and tell why.', [('5.3', 'An ending that sticks'), ('6.1', 'My strongest sentence')], 'Your writing so far',
  ['My story has a title.', 'I named one thing I’m proud of.', 'I told why.'], 'Next time, you’ll read your story out loud.', 'Tell one thing you’re most proud of.'),
 4: D('Share it', 'record your story, and write a note about how it went', 'I practice once before I record. For example, I whisper the quiet parts, and I save my big voice for “CRUNCH!” Then I write down one thing that went well.',
  'Sam writes his note', 'I read my story. It was good.', [
   W('none', 'I recorded my story in Canvas. Here’s my note.'), T('highlight', 'What was good about it? Tell me one thing.', 'It was good.'), W('replace', 'I slowed way down when the bike came.', 'It was good.', 'I slowed down at the part with the bike.'),
   T('highlight', 'I’ll bet that was scary to hear. Was anything hard?', 'I read my story.'), W('type', 'I read the beginning too fast.', 'the part with the bike.', ' Next time, I won’t rush the beginning.'),
   T('highlight', 'Now you know what to work on.', 'I won’t rush the beginning')],
  'Now it’s your turn. Practice once, and then record it.',
  ASK('What do you want to get better at in your next story?', ('Stronger words', 'When you hear a good verb, write it down and save it.'), ('Putting things in order', 'Try planning it out loud first. Tell it to somebody.'), ('Capitals and periods', 'Save a few minutes at the end, just to check.'), ('I’m not sure yet', 'What did you have to fix the most this time?')),
  'Try it together: a helpful note', 'Three people wrote a note about their recording. Tap the one that tells you the most.',
  G('Which note tells how it went?', ('I used a quiet voice when my sister was hiding.', True, 'Yes! I know what they did, and I know where they did it.'), ('It went okay.', False, 'What part went okay? Tell one thing.'), ('I read it on my tablet.', False, 'That tells what they used. How did the reading go?')),
  'Your turn: record it, then write your note', 'Read your title, your name and your story in Canvas. Then come back and write your note.', [('6.1', 'My strongest sentence'), ('6.3', 'My title page')], 'Your writing this week',
  ['I recorded my story in Canvas.', 'I told one thing that went well.', 'I told one thing I’ll try next time.'], 'You wrote a whole true story. Next week, you’ll start a new book.', 'Record your story in Canvas, and write a short note about how it went.'),
}
