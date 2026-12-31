"""Week 31, year-end comparison. Opti is the page's guide. Sam's theme is helping, which is not on the page's list of six."""
from h import *
WHO = OPTI; PATH = ['Theme in real life', 'Two characters', 'Comparison paragraph', 'Final sentence']; DAY_STEP = {1: 0, 4: 3}; PATH_LABEL = 'This week: compare your books'
DAYS = {
 1: D('My theme in real life', 'tell what your theme means in your own life',
  'Use something that could really happen. For example, my theme is patience. In a story, it’s a tortoise who keeps walking. In real life, it’s waiting your turn when you really want to go first.',
  'Sam takes his theme home', 'Helping is important.', [
   W('none', 'My theme this week is helping. This is what I have so far.'),
   T('highlight', 'Hoo, that’s short! What does it look like at your house?', 'important'),
   W('replace', 'To me, helping means doing something before anyone asks.', 'Helping is important.', 'To me, helping means doing something before anyone asks.'),
   W('type', 'I have an example. When my grandpa hurt his knee, I carried in his groceries.', 'before anyone asks.', ' When my grandpa hurt his knee, I carried in his groceries.'),
   W('type', 'And why it matters. Some people have a hard time asking for help.', 'his groceries.', ' It matters because some people have a hard time asking for help.'),
   T('highlight', 'I can see you with those grocery bags. That’s real life!', 'I carried in his groceries')],
  'Now it’s your turn. Think about your own life.',
  ASK('Where do you see your theme?', ('At home', 'Good. Who does it? Tell one thing they did.'), ('With my friends', 'Nice. Tell about one day it happened.'),
   ('In me', 'That’s brave. Tell about a time you did it, or wish you had.'), ('I’m not sure yet', 'Say your theme out loud. Who’s the first person you think of?')),
  'Try it together: find real life', 'Tap the sentence that takes the theme out of the story.',
  G('Theme: sharing. Which sentence is about real life?', ('Sharing means giving my brother the bigger half.', True, 'Yes! That could happen at anybody’s table.'),
   ('Sharing is a theme in a lot of books.', False, 'That’s still about books. Where do you see it?'), ('Sharing is good.', False, 'I agree, but what does it look like?')),
  'Your turn: write about your theme', 'Use the theme you chose today. Then write 2 or 3 sentences.', [('29.4', 'My theme paragraph'), ('30.4', 'My final response')], 'Themes you already wrote about',
  ['I named my theme.', 'I gave an example from real life.', 'I told why it matters to me.'], 'In Lesson 31.4, you’ll put your theme into one strong sentence.', 'Write what your theme means to you in the box.'),
 4: D('My final sentence', 'say what your theme means in one strong sentence',
  'Tell what it means, not just that it’s good. For example: “Patience is nice” is too plain. Try this: Patience shows that slow work can win, and that’s true in real life because gardens don’t grow in a day.',
  'Sam writes one big sentence', 'Across all five books I read this year, the theme of helping is good.', [
   W('none', 'I need one sentence for the whole year. No pressure!'),
   T('highlight', 'Good is a sleepy word. What do your books show about helping?', 'is good'),
   W('replace', 'They show that one small act can change somebody’s whole life.', 'is good.', 'shows that one small act can change somebody’s whole life.'),
   T('highlight', 'Hoo! Now bring it home. Is that true outside of books?', 'one small act'),
   W('replace', 'It is, because people remember who helped them.', 'whole life.', 'whole life, and this is true in real life because people remember who helped them.'),
   T('highlight', 'Your theme, what it means and why it’s true, all in one sentence.', 'people remember who helped them')],
  'Now it’s your turn. Name your theme first.',
  ASK('Which part do you need to work on?', ('What my theme means', 'Cover up your books. What did they teach you?'), ('Real life', 'Look at what you wrote in Lesson 31.1. You already have an example.'),
   ('Making it one sentence', 'Write two sentences first. Then join them with and.'), ('I’m not sure yet', 'Start with: Across all five books I read this year.')),
  'Try it together: find the strong sentence', 'A strong sentence tells what the theme means. Tap one.',
  G('Which sentence says the most?', ('Honesty shows that one hard truth can save you from ten more lies.', True, 'Yes! It tells what honesty does.'),
   ('Honesty is an important theme.', False, 'It names the theme, but what does it mean?'), ('Books teach us lessons about honesty.', False, 'Which lessons? This one doesn’t say.')),
  'Your turn: write your final sentence', 'Use the theme you traced all week. Then write one sentence.', [('31.1', 'My theme in real life')], 'Your writing from this week',
  ['I named my theme.', 'I told what it means across my books.', 'I told why it’s true in real life.'], 'Next week, you’ll polish your work and share it.', 'Write your one sentence in the box.'),
}
