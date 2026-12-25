"""Week 32, year-end portfolio. Opti is the page's guide. Sam's comparison is Mrs. Frisby (Ch. 3, the string) and Harriet Tubman's trips."""
from h import *
WHO = OPTI; PATH = ['Title', 'My growth as a reader', 'Portfolio', 'My last line']; DAY_STEP = {1: 0, 4: 3}; PATH_LABEL = 'This week: finish the year'
DAYS = {
 1: D('My title', 'write a title that makes a reader curious',
  'Hint at your theme, but don’t tell everything. For example, “A Story About a Tortoise” tells the topic. “One More Slow Step” makes me want to know who’s stepping.',
  'Sam tries out titles', 'Title 1: Two Books About Helping', [
   W('none', 'My paragraph compares Mrs. Frisby and Harriet Tubman. This is my first title.'),
   T('highlight', 'I know the topic now. But what did they do that would make me look twice?', 'Two Books'),
   W('type', 'Mrs. Frisby freed Jeremy from the string, strand by strand. That could be a title.', 'About Helping', '\nTitle 2: Strand by Strand'),
   W('type', 'And Harriet went back for people, trip after trip. I can use both.', 'Strand by Strand', '\nTitle 3: Strand by Strand, Trip by Trip'),
   W('type', 'I’ll add a little more, so readers know it’s about helping.', 'Trip by Trip', ': How Helping Adds Up'),
   T('highlight', 'Now both of them are in the title, and so is your theme. I’d open that one!', 'Strand by Strand, Trip by Trip')],
  'Now it’s your turn. Try two or three titles.',
  ASK('How will you find your title?', ('Use words from my paragraph', 'Good. Look for your best three or four words.'), ('Ask a question', 'Fun! Make sure your paragraph answers it.'),
   ('Use my theme word', 'Nice. Add something that only fits your two books.'), ('I’m not sure yet', 'Write three fast ones. Don’t judge them yet. Then pick.')),
  'Try it together: pick the title', 'A good title hints at the theme. Tap one.',
  G('A paragraph tells how two characters tell the truth when it’s hard. Which title fits best?', ('The Hardest Word to Say', True, 'Yes! It hints at telling the truth, and I want to know what the word is.'),
   ('My Paragraph', False, 'That could be anybody’s paragraph. What’s yours about?'), ('Two Characters Tell the Truth in Two Books', False, 'That tells everything. There’s nothing left to wonder about.')),
  'Your turn: write your title', 'Try 2 or 3 titles. Then choose your best one.', [('31.1', 'My theme in real life'), ('31.4', 'My final sentence')], 'What you wrote about your theme',
  ['I tried at least 2 titles.', 'My best title hints at my theme.', 'It would make a reader curious.'], 'In Lesson 32.4, you’ll write the last line of your year.', 'Write your titles in the box and choose one.', min=15),
 4: D('My last line', 'write one true sentence to end your year',
  'Pick something small and true. For example, “I read a lot this year” could be anybody. “I stayed up late to see if the crow got away” could only be me.',
  'Sam writes his last line', 'This year in ELA, I learned a lot.', [
   W('none', 'This is my last sentence of the whole year.'),
   T('highlight', 'Everybody learned a lot. What’s something only you would say?', 'a lot'),
   W('replace', 'I learned to read the last page twice.', 'a lot.', 'to read the last page twice.'),
   T('highlight', 'Ooh, why twice?', 'twice'),
   W('replace', 'Once to see how it ends, and once to say goodbye.', 'twice.', 'twice: once to see how it ends, and once to say goodbye.'),
   T('highlight', 'That sounds just like you, Sam. Say it slowly when you get there.', 'once to say goodbye')],
  'Now it’s your turn. Make it true.',
  ASK('What will your last line be about?', ('Something I learned', 'Good. Pick the thing you’ll still do next year.'), ('A book I loved', 'Nice. Tell what it did to you.'),
   ('How I changed', 'I like that. What would you tell yourself on the first day?'), ('I’m not sure yet', 'Finish this out loud: I never used to, but now I. Then write it down.')),
  'Try it together: find the true one', 'Tap the line that could only come from one person.',
  G('Which last line tells you the most about the writer?', ('I learned that I cry at happy endings, and I don’t mind anymore.', True, 'Yes! That’s one real person talking.'),
   ('Reading is fun and important.', False, 'Lots of people could say that. What’s true about this reader?'), ('Thank you for listening.', False, 'That’s polite, but it doesn’t tell about the year.')),
  'Your turn: write your last line', 'Say it out loud first. Then write one sentence.', [('31.4', 'My final sentence'), ('32.1', 'My title')], 'Your writing from the last two weeks',
  ['It’s one sentence.', 'It’s true about me.', 'I said it out loud, and it sounds like me.'], 'Now practice your whole talk. You made it to the end of 4th grade ELA!', 'Write your last line in the box.', min=15),
}
