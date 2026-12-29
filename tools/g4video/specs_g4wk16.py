# Week 16 (Number the Stars Ch. 1-4), Grete. Not page answers: rupture, viaduct; your / you're; composition; the four words shown with no meanings.
from guide_parts import *
V = {}
V['g4ela-16-1-morphology'] = dict(title='Word Study', sub='One star at a time', scenes=[
 dict(at=None, items=[(None, LAB('A night sky, one star at a time')), (None, STARS(1))]),
 dict(at='Two old roots do the work', layout='cols', items=[(None, LAB('Two old roots')), ('One means to break', BIG('to break', ICON('💥'), G('rupt') + 'ure', 'a break in a pipe')), ('The other means to lead', BIG('to lead', ICON('🌉'), 'via' + G('duct'), 'leads a road across'))]),
 dict(at='Read each meaning', items=[(None, STEP(1, 'Read the meaning')), ('then choose the root', STEP(2, 'Choose the root'))]),
 dict(at='By the end of the week', items=[(None, STARS(7)), (None, LAB('The whole sky will shine'))]),
])
V['g4ela-16-2-grammar'] = dict(title='Grammar', sub='Who owns it?', scenes=[
 dict(at=None, items=[(None, LAB('Owner-words and look-alikes')), (None, Q('<span class="hw o">Your</span> boots are wet.')), ('look-alikes with apostrophes', Q('<span class="hw l">You’re</span> cold.'))]),
 dict(at='Tap only the words', items=[(None, Q('<span class="hl">Your</span> boots are wet. 🥾')), (None, SAY('It shows who owns the boots. 👆 Tap it.'))]),
 dict(at='If a word can be read', items=[(None, Q('You’re cold. = <b>You are</b> cold.')), ('leave it alone', SAY('Two words in one. ✋ Leave it alone.'))]),
])
V['g4ela-16-3-spelling'] = dict(title='Spelling', sub='The quiet letter', scenes=[
 dict(at=None, items=[(None, LAB('A quiet letter is missing')), (None, HUGE('comp' + BLANK + 'sition')), ('Don’t guess by sound', SAY('🔇 The sound won’t tell you.'))]),
 dict(at='Say the related word', items=[(None, LAB('🔊 Say the related word')), (None, HUGE('comp' + G('o') + 'se'))]),
 dict(at='Then type the letter', items=[(None, HUGE('comp' + G('o') + 'se')), (None, HUGE('comp' + G('o') + 'sition ✅'))]),
])
V['g4ela-16-4-vocabulary'] = dict(title='Vocabulary', sub='All four in one sentence', scenes=[
 dict(at=None, items=[(None, LAB('Last match of the week')), ('no misses at all', HUGE('0 misses')), ('no misses at all', SAY('Can you do it?'))]),
 dict(at='Then try one more thing', items=[(None, LAB('One more thing')), (None, TILES(['interrupt', 'conduct', 'relocate', 'suspicion'])), ('say all four words', SAY('🗣️ Say all four in <b>one</b> sentence.')), ('It’s harder', SAY('It’s harder than it sounds!'))]),
])
