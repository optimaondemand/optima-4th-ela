"""Week 5, personal narrative: REVISE AND EDIT. Sam's changes come from the "after" version that was already on these pages
(darted into the road, a bike just missed him, cutting "the end was when"). His ending goes back to the door he left open in week 2."""
from h import *
from h import _g
WHO = _g('June', pitch=1.15); PATH = ['One sentence', 'The opening', 'The ending', 'Fix mistakes']; PATH_LABEL = 'This week: make it better, then fix it'
LAST = 'Your writing from last week'
DAYS = {
 1: D('One clear sentence', 'read one sentence out loud and make it clearer or stronger', 'I read it like I’ve never seen it before. For example, I changed “She messed everything up” to “She knocked the jam off the table, and it rolled under the stove.” Now you know who did what.',
  'Sam fixes a mix-up', 'He ran over there. It almost hit him.', [
   W('none', 'I read this part out loud, and it sounded wrong.'), T('highlight', 'I’m mixed up. Who is he? And where is over there?', 'He ran over there.'), W('replace', 'Oh! I mean Bingo. And he ran right into the road.', 'He ran over there.', 'Bingo darted into the road.'),
   T('highlight', 'What almost hit him?', 'It almost hit him.'), W('replace', 'The bike! I knew that, but I never said it.', 'It almost hit him.', 'A bike just missed him.'),
   T('highlight', 'There. Now I can see the whole thing.', 'A bike just missed him.')],
  'Now it’s your turn. Pick one sentence, and read it out loud.',
  ASK('What happens when you read your sentence out loud?', ('I trip over it', 'It may be too long. Try making it two sentences.'), ('It sounds boring', 'Find the verb. Can you think of a stronger one?'), ('Somebody might get mixed up', 'Look for he, it or there. Tell us who, what or where.'), ('It sounds fine', 'Good! Pick another one, and listen again.')),
  'Try it together: which one is clear?', 'All three tell about the same thing. Tap the one that’s easiest to understand.',
  G('Which sentence is the clearest?', ('Grandpa dropped the cake in the driveway.', True, 'Yes! I know who, I know what, and I know where.'), ('He dropped it.', False, 'Who dropped what? I can’t tell.'), ('The cake got dropped out there by him.', False, 'I had to read that one twice. Who dropped it?')),
  'Your turn: fix one sentence', 'Read it out loud, change it, and read it again.', [('3.4', 'My most important moment'), ('4.4', 'Wake up a sleepy line')], LAST,
  ['I read my sentence out loud.', 'I made it clearer or stronger.', 'I read the new one out loud, too.'], 'Next time, you’ll work on the very first thing your reader sees.', 'Revise one sentence and type the new version.'),
 2: D('A better opening', 'read your opening like a stranger, and make it better', 'I ask what I can cut. For example, my first try began, “I’m going to tell you about my goat.” I cut that. Now the story begins with a CRUNCH, and you have to find out why.',
  'Sam cuts a sentence', 'This is a story about my dog. “BINGO!” I shouted at the empty street.', [
   W('none', 'I added a sentence at the top, so everybody would know what it’s about.'), T('highlight', 'I’d find that out by myself. Do you need it?', 'This is a story about my dog.'), W('strike', 'I guess not. It starts better without it.', 'This is a story about my dog. '),
   T('highlight', 'Now I hear you yelling right away. Did he come back?', '“BINGO!”'), W('type', 'No. It was so quiet.', 'the empty street.', ' Nobody barked back.'),
   T('highlight', 'Oh, no. Now I have to keep reading.', 'Nobody barked back.')],
  'Now it’s your turn. Read your opening like you’ve never seen it before.',
  ASK('How does your story start right now?', ('It tells what it’s about', 'Cover that sentence with your hand. Does the next one make a better start?'), ('It starts with the day or the weather', 'What’s the first thing that went wrong? Try starting there.'), ('It starts in the middle of the action', 'Great! Is there one word you could make stronger?'), ('I’m not sure', 'Read it to somebody, and then stop. Do they ask what happens next?')),
  'Try it together: keep me reading', 'One of these makes you want to know more. Tap it.',
  G('Which opening makes you want to keep reading?', ('Something was moving inside my backpack.', True, 'Yes! What is it? I need to know.'), ('This story is about my backpack.', False, 'That tells me the topic. What happened to your backpack?'), ('I have a blue backpack.', False, 'Lots of people do. What’s different about this one?')),
  'Your turn: write a new opening', 'Try it two ways if you want. Keep the one you like best.', [('3.1', 'My opening'), ('5.1', 'One clear sentence')], 'Your writing so far',
  ['I read my opening like a stranger.', 'My first sentence makes the reader wonder.', 'I like this one better than my old one.'], 'Next time, you’ll work on your ending.', 'Type a new version of your opening sentence.'),
 3: D('An ending that sticks', 'write a last sentence that leaves your reader with a feeling', 'I look back at how the story started. For example, mine starts with somebody eating toast. So I end it with, “Now my brother eats his toast standing up, with one eye on the door.”',
  'Sam goes back to the door', 'I carried Bingo home. The end was when I went home.', [
   W('none', 'Here’s how my story ends.'), T('highlight', 'You already told me you went home. Do you need this?', 'The end was when I went home.'), W('strike', 'No. It says the same thing again.', ' The end was when I went home.'),
   T('highlight', 'Think back. What did you do at the very beginning?', 'I carried Bingo home.'), W('type', 'I opened the door. That’s how he got out!', 'I carried Bingo home.', ' This time, I closed the door behind us.'),
   T('highlight', 'It goes right back to where it started. I love that.', 'This time, I closed the door behind us.')],
  'Now it’s your turn. What do you want your reader to feel at the end?',
  ASK('How do you want your reader to feel?', ('Glad that it’s over', 'What could they see that shows everything is okay?'), ('Like you learned something', 'Tell what you do now that you didn’t do before.'), ('Like laughing', 'Save the funniest part for the very last line.'), ('I’m not sure', 'Look at your opening. Can you bring something back from it?')),
  'Try it together: go back to the start', 'This story starts with a lost library book. Tap the ending that goes back to that.',
  G('Which ending goes back to the beginning?', ('Now I keep my library book on my pillow, where I can’t miss it.', True, 'Yes! The book is back, and I can tell that something changed.'), ('That was my day.', False, 'It stops, but it doesn’t leave me with a feeling.'), ('Then we had spaghetti.', False, 'What happened to the book? I was worried about it!')),
  'Your turn: write a new last sentence', 'Look at your opening first. Then write your last line.', [('2.4', 'My ending'), ('5.2', 'A better opening')], 'Your writing so far',
  ['My last sentence leaves a feeling.', 'It goes back to the beginning, or it leaves my reader thinking.', 'It isn’t just “the end.”'], 'Next time, you’ll hunt for small mistakes.', 'Write a new last sentence for your story.'),
 4: D('Fix the small mistakes', 'find and fix one sentence with a mistake', 'I look for one kind of mistake at a time. For example, the first time through, I only check for capitals. The second time, I check for periods. I catch a lot more that way.',
  'Sam checks his sentences', 'bingo was three feet from the curb i yelled his name.', [
   W('none', 'I’m not changing the story now. I’m only looking for mistakes.'), T('highlight', 'Look at the very first letter.', 'bingo'), W('replace', 'It’s his name, and it’s the first word. It needs a capital.', 'bingo', 'Bingo'),
   T('highlight', 'Read this part out loud. Where does your voice stop?', 'curb i yelled'), W('replace', 'After curb. It’s two sentences! And the word I needs a capital, too.', 'curb i yelled', 'curb. I yelled'),
   T('highlight', 'Now I know right where to stop.', 'curb.')],
  'Now it’s your turn. Check one sentence at a time.',
  ASK('Which mistake do you make the most?', ('I forget capitals', 'Check the first word, every name, and the word I.'), ('I forget periods', 'Read it out loud. When your voice stops, see if you need a period.'), ('I misspell words', 'Circle any word that looks odd. Then look it up.'), ('I’m not sure', 'Start with your last sentence and go backward. Mistakes are easier to see.')),
  'Try it together: find the clean one', 'Two of these have a mistake. Tap the one that doesn’t.',
  G('Which one has no mistakes?', ('We went to Lake Erie. The water was freezing!', True, 'Yes! Every capital and every end mark is there.'), ('we went to Lake Erie. The water was freezing!', False, 'Look at the very first word.'), ('We went to Lake Erie the water was freezing!', False, 'Where does the first sentence stop? It needs a period and a capital.')),
  'Your turn: fix one sentence', 'Find a sentence with a mistake. Fix it, and tell why.', [('5.1', 'One clear sentence'), ('5.2', 'A better opening'), ('5.3', 'An ending that sticks')], 'Your writing this week',
  ['I checked for capitals and periods.', 'I fixed one sentence.', 'I told why I changed it.'], 'Next week, you’ll publish your story.', 'Type the sentence you fixed, and tell why.'),
}
