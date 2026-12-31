"""Week 4, personal narrative: ADD CRAFT. Sam's upgrades are the ones that were already on these pages ("BINGO! NO!", three feet from the
curb, sprinted, wet socks slapping, heart punched my ribs). June's own moment is still the goat in the kitchen."""
from h import *
from h import _g
WHO = _g('June', pitch=1.15); PATH = ['Talking', 'Describing', 'Time words', 'One last touch']; PATH_LABEL = 'This week: make your story come alive'
LAST = 'Your writing from last week'
DAYS = {
 1: D('Somebody talks', 'add one line of talking to your story, word for word', 'I write down the exact words. For example, I don’t say “My brother was mad.” I say, “‘That’s MY toast!’ my brother yelled.” Now you can hear him.',
  'Sam lets you hear it', 'The bike was coming. I yelled at Bingo to stop.', [
   W('none', 'This is the scariest part of my story.'), T('highlight', 'What did you yell? Give me the exact words.', 'I yelled at Bingo to stop.'), W('replace', 'I yelled his name, and then I yelled no.', 'I yelled at Bingo to stop.', '“BINGO! NO!” I yelled.'),
   T('highlight', 'I heard that! Which words get the quotation marks?', '“BINGO! NO!”'), W('none', 'Just the words that came out of my mouth.'), W('type', 'And this part is true, too.', 'I yelled.', ' It was the loudest I’ve ever been.')],
  'Now it’s your turn. Let us hear somebody.',
  ASK('Who talks in your story?', ('I do', 'What did you say? Write it just the way you said it.'), ('Somebody else', 'Did they whisper it or yell it? Tell us that, too.'), ('Nobody talks', 'What did you say afterward, when you told somebody about it?'), ('I’m not sure yet', 'Shut your eyes and go back there. What do you hear?')),
  'Try it together: hear the words', 'One of these lets you hear a real person. Tap it.',
  G('Which sentence lets you hear somebody talk?', ('“Is it supposed to smoke like that?” Dad asked.', True, 'Yes! I can hear him, and now I’m worried.'), ('Dad asked about the smoke.', False, 'That tells me he talked, but I can’t hear his words.'), ('There was a lot of smoke.', False, 'Nobody is talking yet. What did somebody say about it?')),
  'Your turn: write what somebody said', 'Get as close to the real words as you can.', [('3.3', 'When it got harder'), ('3.4', 'My most important moment')], LAST,
  ['I wrote the words somebody really said.', 'I put quotation marks around those words.', 'I told who said it.'], 'Next time, you’ll describe one thing so well that your reader can see it.', 'Write one line of dialogue for your story.'),
 2: D('Let us see it', 'pick one thing in your story and describe it with three details', 'I pick one thing and look at it closely. For example, “The toast was black on one edge, shiny with butter, and missing a bite.” That’s three details in one sentence.',
  'Sam shows you Bingo', 'I saw Bingo. He was near the road.', [
   W('none', 'I’m going to describe Bingo. He’s a dog, not a thing, but he’s the one you need to see.'), T('highlight', 'What did he look like right that second?', 'I saw Bingo.'), W('replace', 'His ears were flopping, and his tongue was out.', 'I saw Bingo.', 'There was Bingo, with his ears flopping and his tongue out.'),
   T('highlight', 'That’s two details, and he looks so happy. How near is near?', 'He was near the road.'), W('replace', 'Really near. That’s my third detail.', 'He was near the road.', 'He was three feet from the curb.'),
   T('highlight', 'He’s having fun, and he’s in danger. Now I’m scared, too.', 'three feet from the curb')],
  'Now it’s your turn. Pick one thing, and look at it closely.',
  ASK('What will you describe?', ('Something I held', 'How heavy was it? How did it feel in your hands?'), ('Something I saw', 'What color was it? What was odd about it?'), ('Something that broke', 'What did the pieces look like?'), ('I’m not sure yet', 'Pick the thing your story couldn’t happen without.')),
  'Try it together: see the tent', 'All three of these are about the same tent. Tap the one you can really see.',
  G('Which sentence gives three details?', ('The tent was orange, patched with tape, and sagging in the middle.', True, 'Yes! Color, tape, and the sag. I can see all three.'), ('The tent was nice.', False, 'Nice could be any tent. What did this one look like?'), ('We had an orange tent.', False, 'Orange is one detail. What else would I see?')),
  'Your turn: describe one thing', 'Pick one object. Give it three details.', [('3.1', 'My opening'), ('4.1', 'Somebody talks')], 'Your writing so far',
  ['I picked one thing.', 'I gave three details about it.', 'My reader could draw it.'], 'Next time, you’ll use time words, so your reader never gets lost.', 'Write a sentence that describes one thing with three details.'),
 3: D('Tell us when', 'use time words to move your story along', 'Time words tell your reader when. For example, “Ten seconds later, the goat came back for the butter.” You know how long it was, and you know what’s next.',
  'Sam adds time words', 'I caught Bingo. I carried him home.', [
   W('none', 'This is near the end. It goes by kind of fast.'), T('highlight', 'Did you catch him right away?', 'I caught Bingo.'), W('replace', 'No! I had to chase him all the way to the playground.', 'I caught Bingo.', 'At last, I caught Bingo by the playground fence.'),
   T('highlight', 'At last. So I know it took a while. What about the walk back?', 'I carried him home.'), W('replace', 'I cried the whole time.', 'I carried him home.', 'All the way home, I carried him and cried.'),
   T('highlight', 'Now I know when each thing happened.', 'All the way home')],
  'Now it’s your turn. Tell your reader when.',
  ASK('Where does your story jump ahead?', ('Right after the trouble starts', 'How long was it? A second? An hour?'), ('Close to the end', 'Did it take a long time? Use words that show it.'), ('It all happens fast', 'Then say so. How fast was it?'), ('I’m not sure yet', 'Read it out loud. Listen for the places where you say, and then.')),
  'Try it together: find the time words', 'One of these tells you when. Tap it.',
  G('Which sentence has time words in it?', ('By the time we got there, the gate was locked.', True, 'Yes! I know when it happened, and I know they were too late.'), ('The gate was locked.', False, 'Locked when? Before you came, or after?'), ('It was a tall metal gate.', False, 'That describes the gate. When did something happen?')),
  'Your turn: write a time sentence', 'Pick one of the time phrases, and use it where your story jumps ahead.', [('3.3', 'When it got harder'), ('4.2', 'Let us see it')], 'Your writing so far',
  ['My sentence starts with time words.', 'It tells what happened next.', 'It fits in my story.'], 'Next time, you’ll find your sleepiest line and wake it up.', 'Write one sentence that starts with time words.'),
 4: D('Wake up a sleepy line', 'read your draft out loud and make one part better', 'I look for the sleepiest line and fix it. For example, “I was embarrassed” turned into “My ears got hot.” You can tell how I felt, and I never used the word.',
  'Sam wakes up two lines', 'I ran fast. I was scared.', [
   W('none', 'I read my draft out loud. These two lines sound tired.'), T('highlight', 'You were in wet socks, right? Let me hear them.', 'I ran fast.'), W('replace', 'They made a slapping noise. And I wasn’t just running.', 'I ran fast.', 'I sprinted, my wet socks slapping the sidewalk.'),
   T('highlight', 'How could you tell you were scared? What did your body do?', 'I was scared.'), W('replace', 'My heart was pounding so hard it hurt.', 'I was scared.', 'My heart punched my ribs.'),
   T('highlight', 'You never said scared, and I felt it anyway.', 'My heart punched my ribs.')],
  'Now it’s your turn. Find one sleepy line.',
  ASK('Which line in your draft sounds the sleepiest?', ('One with a tired verb', 'Look for went, got or was. What really happened?'), ('One that names a feeling', 'What did your hands do? What about your stomach?'), ('One that’s hard to picture', 'Pick one thing in it, and tell what it looked like.'), ('I’m not sure yet', 'Read it to somebody. Which line makes them look away?')),
  'Try it together: show the feeling', 'All three are about the same person. Tap the one that shows how they felt.',
  G('Which sentence shows a feeling without naming it?', ('My hands shook so hard that I dropped the key.', True, 'Yes! Nobody had to tell me that person was nervous.'), ('I was nervous.', False, 'That names the feeling. What would I see if I were there?'), ('I had a key.', False, 'I don’t know how you felt yet. What were your hands doing?')),
  'Your turn: make one part better', 'Read your draft out loud first. Then fix one line, or add one.', [('4.1', 'Somebody talks'), ('4.2', 'Let us see it'), ('4.3', 'Tell us when')], 'Your writing so far',
  ['I read my draft out loud.', 'I changed or added one line.', 'My story is better because of it.'], 'Next week, you’ll check that your story makes sense and fix the mistakes.', 'Type the line you changed or added.'),
}
