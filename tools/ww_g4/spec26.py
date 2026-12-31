"""Week 26, Prince Caspian Ch. 1-3. The page's task is the Writing Connection on days 1 and 4; days 2 and 3 are the Mimic on the Reading tab.
Weeks 26-30: Sam writes about Anne of Green Gables (or his own life), so nothing he writes answers the page."""
from h import *
WHO = NELL; PATH = ['Compare places', 'One small sound', 'Describe a character', 'Explain Lewis’s craft']; DAY_STEP = {1: 0, 4: 3}; PATH_LABEL = 'This week: how a writer builds a world'
DAYS = {
 1: D('Two places compared', 'compare two places with one detail from each',
  'Give one detail from each place. For example: The woodcutter’s cottage is made of plain logs, but the witch’s house is made of gingerbread. The word but shows the reader the difference.',
  'Sam compares two places', 'Anne’s room and the Avenue are different.', [
   W('none', 'I’m comparing two places from Anne of Green Gables. This is my first try.'),
   T('highlight', 'Different how? Take me into her room first. What would I see?', 'are different'),
   W('replace', 'I’d see bare white walls. So I’ll write that.', 'Anne’s room and the Avenue are different.', 'On her first night, Anne’s room has bare white walls'),
   W('type', 'Then the Avenue. The apple blossoms cover the road like a roof.', 'bare white walls', ', but the Avenue has apple blossoms that cover the road like a roof.'),
   W('type', 'Last, I’ll tell how each one feels. The room feels cold, and the Avenue feels like magic.', 'like a roof.', ' The room feels cold, and the Avenue feels like magic.'),
   T('highlight', 'One detail from each place, and now I can stand in both of them.', 'bare white walls')],
  'Now it’s your turn. Pick one detail from each place.',
  ASK('How will you find your details?', ('Look for things I can see', 'Good. Colors and shapes are easy to picture.'), ('Look for sounds', 'I like that. A quiet place and a loud place feel very different.'),
   ('Look for how it feels', 'Nice. Then find the words that made you feel that way.'), ('I’m not sure yet', 'Open to the first page of Chapter 1. Write down one thing you can see.')),
  'Try it together: find the comparison', 'A comparison tells about both places. Tap one.',
  G('The three pigs built houses. Which sentence compares two of them?', ('The straw house shakes in the wind, but the brick house stands still.', True, 'Yes! It gives a detail about each house, and but shows the difference.'),
   ('The straw house shakes in the wind.', False, 'That’s a good detail. But it only tells about one house.'), ('Both houses are houses.', False, 'That’s true, but there’s no detail. What does each one look like?')),
  'Your turn: compare the two places', 'Open your book to Chapter 1. Then write.', [], '',
  ['I wrote about both places.', 'I used a detail from each one.', 'I told how they’re different.'], 'In Lesson 26.4, you’ll explain one thing Lewis does well.', 'Write your comparison in the box.'),
 4: D('What Lewis does well', 'name one thing the writer does well, and prove it',
  'Name it, then show it. For example: The person who told “The Three Little Pigs” uses repeating words well. The wolf says he’ll huff and puff at every house, so you know what’s coming, and you want to join in.',
  'Sam explains what a writer does well', 'L. M. Montgomery is good at describing places.', [
   W('none', 'Mine is about the writer of Anne of Green Gables.'),
   T('highlight', 'Good at it how? I mend books all day, and I look at one page at a time. Pick one thing she does.', 'good at describing places'),
   W('replace', 'One thing she does well is use color.', 'L. M. Montgomery is good at describing places.', 'One thing L. M. Montgomery does well is use color.'),
   W('type', 'Here’s my example. In Chapter 2, she says the air under the apple trees is a purple twilight.', 'use color.', ' In Chapter 2, she says the air under the apple trees is “a purple twilight.”'),
   T('highlight', 'And what did that do for you when you read it?', '“a purple twilight.”'),
   W('type', 'I could see what time of day it was, and I wanted to ride through it, too.', 'purple twilight.”', ' She never says it’s getting late. The color shows me, and it makes me want to ride through it, too.'),
   T('highlight', 'Now I know what she does, where she does it and what it does to you.', 'The color shows me')],
  'Now it’s your turn. Choose one thing Lewis does well.',
  ASK('What did you notice Lewis doing?', ('He describes places', 'Pick one place. Find the words that let you see it.'), ('He uses sounds and smells', 'Good. Find one you could almost hear.'),
   ('He makes me wonder', 'Nice. Find a clue he gave you before he told you the answer.'), ('I’m not sure yet', 'Think of the part you remember best. Go back and see how he wrote it.')),
  'Try it together: find the proof', 'Read the claim. Then tap the sentence that proves it.',
  G('Claim: The writer uses sounds well. Which sentence proves it?', ('The gate creaks and the dry leaves crunch, so I can hear someone coming.', True, 'Yes! It gives the sounds and tells what they do for the reader.'),
   ('The writer is really good at sounds.', False, 'That’s the claim again. Which sounds?'), ('The story takes place in the fall.', False, 'That tells when. It isn’t a sound.')),
  'Your turn: explain what Lewis does well', 'Choose one thing. Find one example from Chapters 1 to 3. Then write.', [('26.1', 'Two places compared')], 'Your writing from this week',
  ['I named one thing Lewis does well.', 'I gave an example from this week’s chapters.', 'I told what it helped me see or feel.'], 'Next week, you’ll compare characters.', 'Write your reflection in the box.', min=80),
}
