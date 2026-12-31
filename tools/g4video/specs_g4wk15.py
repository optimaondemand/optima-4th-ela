# Week 15 (bridge week), Grete. Not page answers: transmit, proceed; "me"; captain; no vocabulary answer.
from guide_parts import *
V = {}
V['g4ela-15-1-morphology'] = dict(title='Word Study', sub='Building a bridge', scenes=[
 dict(at=None, items=[(None, LAB('One word at a time')), (None, BRIDGE(0))]),
 dict(at='One means across', layout='cols', items=[(None, BIG('', ICON('↔️'), G('trans') + '-', 'across')), ('and one means forward', BIG('', ICON('➡️'), G('pro') + '-', 'forward'))]),
 dict(at='Read each meaning first', items=[(None, STEP(1, 'Read the meaning: <span style="font-weight:500">&nbsp;to send across</span>')), ('then choose the part', STEP(2, 'Choose the part')), ('then choose the part', HUGE(G('trans') + 'mit'))]),
 dict(at='Every right choice', items=[(None, BRIDGE(1)), ('By the end of the week', LAB('Four days, four spans'))]),
])
V['g4ela-15-2-grammar'] = dict(title='Grammar', sub='The he or him test', scenes=[
 dict(at=None, items=[(None, LAB('Find the ones receiving the action')), ('Your job is to find', Q('Mama called <span class="hl">me</span>.')), ('the ones the action happens', SAY('Who got called? <b>me</b>'))]),
 dict(at='A quick test helps', items=[(None, LAB('A quick test: try he, or him')), (None, Q('Mama called ' + '<s style="color:#B00020">he</s>. ❌')), ('If him sounds right', Q('Mama called <span class="hl">him</span>. ✅')), ('you’ve found one', SAY('<b>Him</b> sounds right, so <b>me</b> is one.'))]),
])
V['g4ela-15-3-spelling'] = dict(title='Spelling', sub='Two decisions', scenes=[
 dict(at=None, items=[(None, HUGE('capt' + BLANK + 'n')), ('There are two decisions', LAB('Two decisions')), ('which pair belongs', STEP(1, 'Which pair belongs?')), ('and how it sounds', STEP(2, 'How does it sound there?'))]),
 dict(at='If you’re stuck', items=[(None, LAB('🗣️ Say it slowly. Stretch out the middle.')), (None, HUGE('cap · t<span class="gold">ai</span>n')), ('The sound usually points', SAY('Here the pair is quick and soft: “cap-tin.” ⚓'))]),
])
V['g4ela-15-4-vocabulary'] = dict(title='Vocabulary', sub='Picture the moment', scenes=[
 dict(at=None, items=[(None, LAB('Words from the story of the rescue'))  , ('Each one names a part', SAY('Each one names a part of what happened.')), ('a warning', '<div class="trio3"><span>⚠️ a warning</span></div>'), ('a plan', '<div class="trio3"><span>📋 a plan</span></div>'), ('a secret journey', '<div class="trio3"><span>🚤 a secret journey</span></div>')]),
 dict(at='Read the sentence above', items=[(None, STEP(1, 'Read the sentence')), ('and picture the moment', STEP(2, 'Picture the moment')), ('Then guess', STEP(3, 'Guess')), ('and flip to check', STEP(4, 'Flip to check'))]),
])
