# Week 3 (Ch. 13-18), June. Not page answers: 3.1 unlucky (a week 2 prefix), never which prefix means which; 3.2 her gate;
# 3.3 her own supper, kitten, muddy; 3.4 spongy.
from june_parts import *
V = {}
TRIO = lambda t: '<div class="huge trio">%s</div>' % t
V['g4ela-3-1-morphology'] = dict(title='Word Study', sub='Pieces that say no', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('They all say no')), ('our gate', '<div class="note">' + GATE(True).replace('width="280" height="136"', 'width="210" height="102"') + '<b>gate</b></div>'), ('our fence', TAG(FENCE, 'fence', '')), ('our dog', TAG('🐕', 'dog', ''))]),
 dict(at='This week’s prefixes', layout='cols', items=[(None, LAB('Two kinds of no')), ('tell you not', BIG('', ICON('🚫'), 'not', 'it isn’t so')), ('wrongly', BIG('', ICON('🙃'), 'wrongly', 'done the wrong way'))]),
 dict(at='Check the front', items=[(None, HUGE(G('un') + 'lucky')), ('see which kind', SAY('<b>Not</b> lucky, or <b>wrongly</b> lucky?')), ('kind of no', SAY('It’s <b>not</b> lucky. 🍀'))]),
])
S4 = lambda txt, mark, job: '<div class="four"><b>%s<em>%s</em></b><span>%s</span></div>' % (txt, mark, job)
V['g4ela-3-2-grammar'] = dict(title='Grammar', sub='Four kinds of sentences', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('Four ways to talk about a gate')), ('The gate’s open', S4('The gate’s open', '.', 'tells')), ('Is the gate open', S4('Is the gate open', '?', 'asks')),
   ('Shut the gate', S4('Shut the gate', '.', 'tells you to do it')), ('And when the goat', S4('The goat’s out', '!', 'shows a big feeling'))]),
 dict(at='Look at the mark', items=[(None, STEP(1, 'Look at the mark at the end')), (None, '<div class="huge">' + G('.') + ' ' + G('?') + ' ' + G('!') + '</div>'), ('Then ask what', STEP(2, 'What is the sentence trying to do?')), ('That’s your proof', SAY('🔎 That’s your proof.'))]),
])
V['g4ela-3-3-spelling'] = dict(title='Spelling', sub='One letter for each side', scenes=[
 dict(at=None, items=[(None, TRIO('su<span class="hw d">pp</span>er')), ('Kitten.', TRIO('ki<span class="hw d">tt</span>en')), ('Muddy.', TRIO('mu<span class="hw d">dd</span>y'))], hl=[('the same letter twice', '.d')]),
 dict(at='so give one to each side', items=[(None, LAB('One for each side')), (None, HUGE('mu' + G('d') + '·' + G('d') + 'y')), ('Now the first part', '<div>' + GATE(True) + '</div>'), ('the vowel stays short', SAY('Shut tight, so the <b>u</b> stays short.'))]),
 dict(at='Try saying muddy', layout='cols', items=[(None, LAB('🗣️ Say them both')), (None, BIG('two d’s', '', 'mud·dy', '✅ short u')), ('with only one d', BIG('one d', '', 'mu·dy', '🤔 not the same word'))]),
])
V['g4ela-3-4-vocabulary'] = dict(title='Vocabulary', sub='The one that needs work', scenes=[
 dict(at=None, items=[(None, LAB('How June picks')), ('I shut my eyes', STEP(1, 'Which word do I remember best?')), ('Then I pick a different one', STEP(2, 'Pick a different one')), ('the one that needs the work', SAY('That’s the one that needs the work. 💪'))]),
 dict(at='Explain yours', items=[(None, '<div class="bub5"><i>👦</i><span>What does <b>spongy</b> mean?</span></div>'), ('Use something he knows', Q('<b>Spongy</b> is soft with little holes, like a pancake.'))]),
])
