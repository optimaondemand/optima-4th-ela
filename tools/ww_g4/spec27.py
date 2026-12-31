"""Week 27, Prince Caspian Ch. 4-6. Sam's comparison of Matthew and Marilla starts on day 1 and grows into a whole paragraph on day 4."""
from h import *
WHO = NELL; PATH = ['Compare two adults', 'Write urgent news', 'Move between events', 'Comparison paragraph']; DAY_STEP = {1: 0, 4: 3}; PATH_LABEL = 'This week: compare characters'
DAYS = {
 1: D('Two adults compared', 'tell one way two people are alike and one way they’re different',
  'Use both for alike, and but for different. For example: The wolf and the fox both want supper, but the wolf uses his breath, and the fox uses a trick.',
  'Sam compares two adults', 'Matthew and Marilla are nice to Anne.', [
   W('none', 'I’m comparing the two people who take care of Anne in Anne of Green Gables.'),
   T('highlight', 'One word for two people? Tell me something they both do.', 'are nice to Anne'),
   W('replace', 'They both give Anne a home.', 'are nice to Anne', 'both give Anne a home'),
   W('type', 'Now how they’re different. Marilla makes her plain dresses. Matthew gets her one with puffed sleeves.', 'a home.', ' But Marilla makes her plain dresses, and Matthew gets her one with puffed sleeves.'),
   T('highlight', 'Two dresses, and I can already tell these two people apart.', 'plain dresses')],
  'Now it’s your turn. Start with how they’re alike.',
  ASK('Which part is easier for you?', ('How they’re alike', 'Good. Write that first. Use the word both.'), ('How they’re different', 'Then start there. You can move your sentences later.'),
   ('Finding a detail', 'Nice. Pick something each one says or does.'), ('I’m not sure yet', 'Ask what each one wants for Caspian. Write down two answers.')),
  'Try it together: find what’s alike', 'Read about the two characters. Then tap how they’re alike.',
  G('The tortoise walks slowly. The hare runs fast. How are they alike?', ('Both of them want to win the race.', True, 'Yes! It’s true about both of them.'),
   ('The hare is faster.', False, 'That’s how they’re different.'), ('The tortoise has a shell.', False, 'That’s only about the tortoise. What’s true about both?')),
  'Your turn: compare Miraz and Doctor Cornelius', 'Open your book to Chapter 4. Then write.', [], '',
  ['I told one way they’re alike.', 'I told one way they’re different.', 'I used something from Chapter 4.'], 'In Lesson 27.4, you’ll write a whole comparison paragraph.', 'Write your comparison in the box.'),
 4: D('My comparison paragraph', 'write a whole paragraph that compares 2 characters',
  'Say what each one does, and why. For example: The first pig is in a hurry, so he uses straw. The third pig is careful, so he uses bricks. The word so gives the reason.',
  'Sam grows his comparison', 'Matthew and Marilla both give Anne a home. But Marilla makes her plain dresses, and Matthew gets her one with puffed sleeves.', [
   W('none', 'This is my comparison from Lesson 27.1. Today I need a whole paragraph.'),
   T('highlight', 'Why plain ones? What does Marilla care about?', 'Marilla makes her plain dresses'),
   W('replace', 'She wants Anne to be sensible, so she makes plain dresses. I’ll give her a sentence of her own.', 'But Marilla makes her plain dresses, and Matthew gets her one with puffed sleeves.', 'Marilla wants Anne to be sensible, so she makes her plain dresses.'),
   W('type', 'Then Matthew. He notices what Anne wishes for, so he gets her a dress with puffed sleeves.', 'plain dresses.', ' Matthew notices what Anne wishes for, so he gets her a dress with puffed sleeves.'),
   W('type', 'Now I’ll put them side by side. Marilla thinks about who Anne will be, but Matthew enjoys who she is now. Anne needs both of them.', 'puffed sleeves.', ' Marilla thinks about who Anne will be, but Matthew enjoys who she is now. Anne needs both of them.'),
   T('highlight', 'So gives me the reason, and but shows me the turn. Those little words hold your paragraph together.', 'so he gets her a dress')],
  'Now it’s your turn. Pick two characters from this week.',
  ASK('How will you pick your two characters?', ('Two who are on the same side', 'Good. Ask why each one is there. The reasons may be different.'), ('Two who disagree', 'Nice. Find one thing they still have in common.'),
   ('Two I like', 'Fun! Find one thing each of them does.'), ('I’m not sure yet', 'Look at your list of characters. Pick two you can remember a scene for.')),
  'Try it together: pick the joining word', 'But shows a difference. So shows a result. Tap the best word.',
  G('The hare was sure he would win, ___ he took a nap. Which word fits?', ('so', True, 'Yes! The nap happened because he was sure. So shows a result.'),
   ('but', False, 'But shows a turn. Being sure is the reason he napped.'), ('or', False, 'Or gives a choice. There’s no choice in this sentence.')),
  'Your turn: write your comparison paragraph', 'Use the list to check that you have all five parts.', [('27.1', 'Two adults compared')], 'Your writing from this week',
  ['I told how they’re alike and how they’re different.', 'I used but and so.', 'I used a detail from Chapters 4 to 6.'], 'Next week, you’ll write about leaders.', 'Write your comparison paragraph in the box.', min=150),
}
