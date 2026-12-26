"""Week 2, personal narrative: PLAN. Beginning, place, middle, end. Sam's plan matches the map that was already on these pages
(mail, Bingo darts out, socks, squirrel, bike, playground fence). June's own moment is still the goat in the kitchen."""
from h import *
from h import _g
WHO = _g('June', pitch=1.15); PATH = ['Beginning', 'The place', 'Middle', 'End']; PATH_LABEL = 'This week: plan your true story'
LAST = 'Your writing from last time'
DAYS = {
 1: D('My beginning', 'plan how your story starts', 'I tell where I was, when it was, and what started it. For example: “I was in the kitchen on a Saturday. My brother had left the back door open.” That’s how the goat got in.',
  'Sam plans his beginning', 'I was at home. It was a day. My dog got out.', [
   W('none', 'This is how my story starts. I think it needs more.'), T('highlight', 'Where were you standing? I can’t see it yet.', 'I was at home'), W('replace', 'Right at the front door.', 'I was at home', 'I was at the front door'),
   T('highlight', 'Which day? What was it like out?', 'It was a day'), W('replace', 'It was Saturday, and it was sunny out.', 'It was a day', 'It was a sunny Saturday'),
   T('highlight', 'How did he get out? Something had to start it.', 'My dog got out'), W('replace', 'I opened the door to get the mail. That’s what started it.', 'My dog got out', 'I opened the door to get the mail, and Bingo darted out')],
  'Now it’s your turn. Where, when, and what started it.',
  ASK('When did your story start?', ('Before school', 'Those are rushed. What were you doing right before the trouble?'), ('While I was playing', 'What were you playing? Put that in.'), ('On a trip', 'Where were you going? Name the place.'), ('I’m not sure yet', 'Think about the weather, or what you were wearing. That can bring it back.')),
  'Try it together: find what started it', 'Every story has something that starts the trouble. Tap one.',
  G('Which sentence tells what started the trouble?', ('I set my lunch on the bench and walked away.', True, 'Yes! You just know something is going to happen to that lunch.'), ('It was sunny at the park.', False, 'That tells where and when. Nothing has gone wrong yet.'), ('I was really upset.', False, 'That tells how it felt. What happened to make you upset?')),
  'Your turn: plan your beginning', 'Use the moment you starred. Tell what really happened.', [('1.4', 'Why my moment matters')], LAST,
  ['I told where I was.', 'I told when it was.', 'I told what started the trouble.'], 'Next time, you’ll describe the place.', 'Write where you were, when it was, and what started the trouble.'),
 2: D('The place in my story', 'describe the place, so your reader can stand there too', 'I use something I could smell, hear or touch. For example: “The kitchen smelled like burnt toast. The floor was cold on my feet.” You don’t need a lot. One good detail will do it.',
  'Sam describes his street', 'My street was nice. It was sunny.', [
   W('none', 'This is where it happened. I ran all the way down my street.'), T('highlight', 'Nice how? I’ve never been there.', 'nice'), W('replace', 'It’s long, and every house has a mailbox out front.', 'My street was nice', 'My street is long, with a mailbox by every driveway'),
   T('highlight', 'That’s how it looked. What could you hear? What could you feel?', 'It was sunny'), W('replace', 'Somebody’s sprinkler was on. And I was running through wet grass.', 'It was sunny', 'A sprinkler hissed, and the wet grass was cold under my feet'),
   T('highlight', 'Now my feet are cold, too. That’s how I know it’s working.', 'the wet grass was cold under my feet')],
  'Now it’s your turn. Give us one thing to smell, hear or touch.',
  ASK('What do you remember best about your place?', ('A sound', 'Good. What made the sound?'), ('A smell', 'Smells stick with you. What did it smell like?'), ('How something felt', 'Was it hot, cold, bumpy, wet? Pick the best word.'), ('I’m not sure yet', 'Shut your eyes and go back there. What do you hear first?')),
  'Try it together: find the sound', 'A good detail uses one of your senses. Tap one.',
  G('Which one could you hear?', ('The screen door squeaked every time it opened.', True, 'Yes! I can hear that door.'), ('The house was blue.', False, 'You can see that, but you can’t hear it.'), ('It was a good place.', False, 'There’s nothing to hear, see or touch in that one. What made it good?')),
  'Your turn: describe your place', 'Write about the place where your true story happened.', [('2.1', 'My beginning')], LAST,
  ['I described one place.', 'I used something you can smell, hear or touch.', 'It’s a place from my true story.'], 'Next time, you’ll plan the middle.', 'Write one or two sentences about the place.'),
 3: D('My middle', 'plan three things that happened, in order', 'I use first, then and finally. For example: “First, the goat took the toast. Then she ran under the table. Finally, my brother chased her out with a broom.” That way nobody gets lost.',
  'Sam plans his middle', 'He ran. I went after him. I saw him.', [
   W('none', 'Here’s my middle. It’s kind of short.'), T('highlight', 'Slow down. What did you do first?', 'He ran.'), W('replace', 'I yelled his name, but he kept going.', 'He ran.', 'First, I called him, but he didn’t come.'),
   W('replace', 'Then I chased him. I didn’t even have shoes on.', 'I went after him.', 'Then I ran down the street in my socks.'), T('highlight', 'Where was he? Was he okay?', 'I saw him.'),
   W('replace', 'That was the scary part. There was a bike.', 'I saw him.', 'Finally, I saw him chasing a squirrel, and a bike almost hit him.')],
  'Now it’s your turn. First, then, finally.',
  ASK('What happened right after your trouble started?', ('I tried to fix it', 'What did you try? Did it work?'), ('I asked for help', 'Who did you ask? What did that person do?'), ('It got worse', 'Good for a story! How did it get worse?'), ('I’m not sure yet', 'Tell it out loud to somebody. Write down the three biggest parts.')),
  'Try it together: put it in order', 'These three things happened at a pool. Tap one.',
  G('Which one happened first?', ('I climbed up to the diving board.', True, 'Yes! You have to climb up before you can jump.'), ('I hit the water with a splash.', False, 'That’s in the middle. What did you have to do before the splash?'), ('I swam to the side, and my dad cheered.', False, 'That comes at the end, after the jump.')),
  'Your turn: plan your middle', 'Write one sentence for each part.', [('2.2', 'The place in my story')], LAST,
  ['I wrote three things that happened.', 'They’re in the right order.', 'I used first, then and finally.'], 'Next time, you’ll plan the end.', 'Write three things that happened, in order.'),
 4: D('My ending', 'plan how your story ends', 'I tell how it ended, and how I felt. For example: “The goat went back to the barn. My brother and I laughed until our stomachs hurt. I still check that door every time.”',
  'Sam plans his ending', 'I found him. The end.', [
   W('none', 'I got him back. That’s my ending.'), T('highlight', 'Where was he? How did you get him?', 'I found him'), W('replace', 'He got stuck by the playground.', 'I found him', 'I caught him by the playground fence'),
   T('highlight', 'You can’t stop there. How did you feel?', 'The end.'), W('replace', 'I cried a little. Okay, a lot.', 'The end.', 'I cried while I carried him home.'),
   T('highlight', 'I would have, too. Do you do anything different now?', 'carried him home'), W('type', 'Yes. I check the door.', 'I cried while I carried him home.', ' I learned to always close the door.')],
  'Now it’s your turn. Tell how it ended and what you felt or learned.',
  ASK('How did you feel when it was over?', ('Happy', 'What made you happy? Was somebody with you?'), ('Relieved', 'That’s when you can finally breathe. What was the first thing you did?'), ('Sad', 'It’s okay to write a sad ending. What do you wish had happened?'), ('I’m not sure yet', 'Think about what your face looked like. That can tell you.')),
  'Try it together: find what the writer learned', 'Some endings tell what the writer learned. Tap one.',
  G('Which ending tells what the writer learned?', ('Now I tie my shoes twice before every race.', True, 'Yes! I can guess what happened in that race.'), ('Then we drove home.', False, 'That’s what happened next. What did the writer learn?'), ('That’s the end of my story.', False, 'That says it’s over. It doesn’t tell what the writer learned.')),
  'Your turn: plan your ending', 'Tell how it ended. Then tell what you felt or learned.', [('2.3', 'My middle')], LAST,
  ['I told how it ended.', 'I told what I felt or learned.', 'My ending is true.'], 'Next week, you’ll start writing your story.', 'Write how it ended and what you felt or learned.'),
}
