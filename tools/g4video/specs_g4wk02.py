# Week 2 (Ch. 7-12), June. Not page answers: 2.1 untie (her own words); 2.2 goat sentence; 2.3 picnic, pencil; 2.4 wobbly.
from june_parts import *
V = {}
V['g4ela-2-1-morphology'] = dict(title='Word Study', sub='Look at the front', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('Almost the same word')), (None, BIG('', ICON('🥾'), 'tie', 'make a knot')), ('untie', BIG('', ICON('🧶'), G('un') + 'tie', 'take the knot out'))]),
 dict(at='A couple of letters', items=[(None, LAB('A couple of letters did that')), (None, HUGE(G('un') + 'tie'))]),
 dict(at='Cover the prefix', items=[(None, LAB('👍 Cover the front')), (None, HUGE('<span style="opacity:.18">un</span>tie')), ('see if you know', SAY('Do you know what’s left?'))]),
 dict(at='Then put it back', items=[(None, LAB('Now put it back')), (None, HUGE(G('un') + 'tie'))]),
])
V['g4ela-2-2-grammar'] = dict(title='Grammar', sub='What they did', scenes=[
 dict(at=None, items=[(None, LAB('📓 June’s notebook')), ('who it was', STEP(1, 'Who was it?')), ('what they did', STEP(2, 'What did they do?'))]),
 dict(at='What they did is the action verb', layout='cols', items=[(None, LAB('Action verbs')), ('Ran.', TAG('🏃', 'ran', 'an action')), ('Jumped.', TAG('🤸', 'jumped', 'an action')), ('Yelled.', TAG('📣', 'yelled', 'an action'))]),
 dict(at='One sentence can have more than one', items=[(None, Q('The goat <span class="hw v1">kicked</span> the bucket and <span class="hw v2">chased</span> my brother. 🐐')), ('keep going', SAY('👆 Keep going. Check every word.'))],
   hl=[('So tap one', '.v1'), ('keep going', '.v2')]),
])
V['g4ela-2-3-spelling'] = dict(title='Spelling', sub='Where to split a word', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('Look for the crack first')), (None, '<div class="bits"><span>🪓</span><span>🪵</span></div>'), ('Long words have a place', SAY('Long words have a place to split, too.'))]),
 dict(at='Find two vowels', items=[(None, HUGE('p<span class="hw a">i</span><span class="hw b">c</span><span class="hw b">n</span><span class="hw a">i</span>c')), (None, STEP(1, 'Find two vowels')), ('If two consonants', STEP(2, 'Two consonants in between? Split them.'))],
   hl=[('Find two vowels', '.a'), ('If two consonants', '.b')]),
 dict(at='split in the middle', items=[(None, HUGE('pic' + G('·') + 'nic')), ('one on each side', SAY('One on each side 🧺'))]),
 dict(at='Say both halves', items=[(None, LAB('🗣️ Say both halves')), (None, HUGE('pen' + G('·') + 'cil')), ('see if they sound right', SAY('Does it sound right? ✏️'))]),
])
V['g4ela-2-4-vocabulary'] = dict(title='Vocabulary', sub='Point at it', scenes=[
 dict(at=None, items=[(None, LAB('👆 Pick any word')), ('I look around', SAY('Look for something real that fits it.')), ('If I can point', Q('That stool is <b>wobbly</b>. 👉 🪑'))]),
 dict(at='Try the room', layout='cols', items=[(None, LAB('Where can you find yours?')), (None, TAG('🛋️', 'inside', 'your room')), ('Try outside', TAG('🪟', 'outside', 'your window')), ('Then tell me', '<div class="say" style="flex-basis:100%">Then write what you found. ✏️</div>')]),
])
