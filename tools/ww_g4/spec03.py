"""Week 3, personal narrative: DRAFT THE BEGINNING. Sam's opening is the one that was already on these pages ("BINGO!" I shouted at the
empty street). June's own moment is still the goat in the kitchen."""
from h import *
from h import _g
WHO = _g('June', pitch=1.15); PATH = ['Opening', 'Who I am', 'What happened', 'Big moment']; PATH_LABEL = 'This week: write your beginning'
LAST = 'Your writing from last time'
DAYS = {
 1: D('My opening', 'write an opening that makes your reader want more', 'I start right in the middle of it. For example: “CRUNCH! Something was eating my brother’s breakfast, and it wasn’t my brother.” Now you have to know what it was.',
  'Sam writes his opening', 'It was a sunny Saturday. I was inside.', [
   W('none', 'This is my first try. It’s true, but it’s kind of sleepy.'), T('highlight', 'Skip the weather. What did you yell when he got out?', 'It was a sunny Saturday.'), W('replace', 'I yelled his name, really loud.', 'It was a sunny Saturday.', '“BINGO!” I shouted at the empty street.'),
   T('highlight', 'Whoa. Now I’m listening. Were you still inside?', 'I was inside.'), W('replace', 'No, I was out in the grass, and I had no shoes on.', 'I was inside.', 'My socks were already wet from the dewy grass.'),
   W('type', 'And this is the part I felt bad about.', 'dewy grass.', ' I had only opened the door for one second.')],
  'Now it’s your turn. Start right where it gets good.',
  ASK('How will you start your story?', ('With somebody talking', 'What did they say? Write the exact words.'), ('With a sound', 'Good. Spell it the way it sounds, and make it loud.'), ('With a question', 'Ask one your reader will want to answer.'), ('I’m not sure yet', 'Look at your plan. Start with the moment the trouble started.')),
  'Try it together: find the hook', 'A good opening makes you want to read the next line. Tap one.',
  G('Which opening makes you want to keep reading?', ('“Don’t look down,” my sister whispered.', True, 'Yes! Where are they? What’s down there? I have to find out.'), ('This is a story about a ladder.', False, 'That tells me the topic, but nothing is happening yet.'), ('It was a nice day.', False, 'Nice days don’t make me wonder. What went wrong?')),
  'Your turn: write your opening', 'Pick one way to start. The sentence frames can help.', [('2.1', 'My beginning')], LAST,
  ['I started where something is happening.', 'My opening makes the reader wonder.', 'It really happened.'], 'Next time, you’ll show the reader who you are.', 'Write two or three sentences that open your story.'),
 2: D('Who I am in my story', 'show who you are, what you wanted, and what worried you', 'I tell what I wanted and what I was worried about. For example: “I’m the one who feeds the goat, so everybody looked at me. I wanted her out of the kitchen. I was worried Dad would walk in.”',
  'Sam shows who he is', 'I like dogs. I wanted Bingo back.', [
   W('none', 'This part is about me.'), T('highlight', 'Lots of people like dogs. What’s different about you?', 'I like dogs.'), W('replace', 'I asked Mom for a dog about a hundred times.', 'I like dogs.', 'I’m the kid who begged Mom for a dog for a whole year.'),
   T('highlight', 'Back from where? What were you trying to do right then?', 'I wanted Bingo back.'), W('replace', 'I had to catch him before he got to the busy road.', 'I wanted Bingo back.', 'I wanted to catch Bingo before he reached the busy road.'),
   W('type', 'We’d only had him for two months. That’s what worried me.', 'the busy road.', ' I was afraid he didn’t know the way home yet.')],
  'Now it’s your turn. Tell what you wanted and what worried you.',
  ASK('What did you want most in your story?', ('To win something', 'What would it mean if you won? What if you lost?'), ('To fix something', 'What was broken? Were you the one who broke it?'), ('To get somewhere', 'Where? What was in your way?'), ('I’m not sure yet', 'Think about the scariest second. What were you hoping for?')),
  'Try it together: find the want', 'A reader cares more when they know what you want. Tap one.',
  G('Which sentence tells what the writer wanted?', ('I wanted to win just one race before summer ended.', True, 'Yes! Now I’m hoping you win one, too.'), ('I have brown hair.', False, 'That tells how you look. What did you want?'), ('The track was wet.', False, 'That tells about the place. What did the writer want?')),
  'Your turn: show who you are', 'You’re the main character. Let us meet you.', [('3.1', 'My opening')], LAST,
  ['I told something about me.', 'I told one thing I wanted.', 'I told one thing I was worried about.'], 'Next time, you’ll write about when things got harder.', 'Write two or three sentences that show who you are.'),
 3: D('When it got harder', 'show what you did when things got harder', 'I pick one strong action verb. For example, don’t say “The goat went under the table.” Say “The goat dove under the table and knocked over two chairs.” You can hear it, right?',
  'Sam picks stronger verbs', 'Bingo went down the street. I went after him.', [
   W('none', 'Here’s where it got bad.'), T('highlight', 'Went could be slow. How did he go?', 'went down the street'), W('replace', 'Fast! He darted around the corner.', 'went down the street', 'darted around the corner'),
   T('highlight', 'And you? You weren’t just walking, were you?', 'I went after him.'), W('replace', 'No way. I tore after him, and I was yelling.', 'I went after him.', 'I tore after him, yelling his name.'),
   T('highlight', 'Those two verbs did all the work.', 'tore after him')],
  'Now it’s your turn. Use at least one strong action verb.',
  ASK('What did you do when it got harder?', ('I moved fast', 'Did you race, scramble or leap? Pick the one that fits.'), ('I froze', 'That counts. What did your hands and feet do?'), ('I called for help', 'Did you yell, or was it more like a whisper?'), ('I’m not sure yet', 'Act it out. Then write down the thing your body did.')),
  'Try it together: find the strong verb', 'A strong verb lets you see it happen. Tap one.',
  G('Which sentence has the strongest verb?', ('I scrambled up the muddy hill.', True, 'Yes! I can see your hands and knees in the mud.'), ('I went up the hill.', False, 'Went doesn’t show how. Did you walk, climb or run?'), ('I was on the hill.', False, 'Was doesn’t show any action. What did you do there?')),
  'Your turn: write the next part', 'Keep going from where you stopped. Look at your plan if you need it.', [('2.3', 'My middle'), ('3.2', 'Who I am in my story')], 'Your writing so far',
  ['I told what I did when things got harder.', 'I used at least one strong action verb.', 'This part comes next in my story.'], 'Next time, you’ll find your most important moment.', 'Write two or three sentences about when things got harder.'),
 4: D('My most important moment', 'find the one moment that surprises your reader most', 'I look for the second when everything stops. For example: “The goat looked right at me, and then she ate the grocery list.” It’s only one sentence, but it’s the one everybody remembers.',
  'Sam finds his big moment', 'The important part was the bike.', [
   W('none', 'I read my story out loud. This is the biggest part, I think.'), T('highlight', 'What about the bike? What did it do?', 'was the bike'), W('replace', 'It came around the corner really fast.', 'The important part was the bike.', 'A bike roared around the corner.'),
   T('highlight', 'Wait. Where was Bingo?', 'around the corner.'), W('replace', 'He was right in front of it.', 'around the corner.', 'around the corner, and Bingo was standing right in its way.'),
   T('highlight', 'I stopped breathing for a second. That’s the one.', 'right in its way')],
  'Now it’s your turn. Read your story out loud, and find that second.',
  ASK('How will you know which moment is biggest?', ('My heart beat faster', 'Good clue. What was happening right then?'), ('Everybody got quiet', 'What made them quiet? Write that.'), ('It surprised me', 'If it surprised you, it’ll surprise your reader.'), ('I’m not sure yet', 'Read it to somebody. Watch where they look up.')),
  'Try it together: find the big moment', 'All three of these happened in one story. Tap the biggest moment.',
  G('Which one is the most important moment?', ('The branch cracked, and I was still on it.', True, 'Yes! I can’t stop reading there.'), ('I put on my shoes.', False, 'That probably came first, but it isn’t the big part.'), ('We had sandwiches after.', False, 'That’s a nice ending, but what happened before the sandwiches?')),
  'Your turn: write your big moment', 'Read your draft out loud first. Then write one sentence.', [('3.1', 'My opening'), ('3.3', 'When it got harder')], 'Your writing so far',
  ['I read my draft out loud.', 'I picked one moment.', 'My sentence shows what happened.'], 'Next week, you’ll add details that make your story come alive.', 'Write one sentence about the most important moment.', min=20),
}
