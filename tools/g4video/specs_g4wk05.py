# Week 5 (Ch. 25-28, Epilogue), June. Not page answers: 5.1 fast (her words); 5.2 Clementine; 5.3 plan / plant (her words); 5.4 her own table.
from june_parts import *
V = {}
P = lambda e, w, h, n: '<div class="pod"><i>%s</i><b>%s</b><u style="height:%dpx">%s</u></div>' % (e, w, h, n)
V['g4ela-5-1-morphology'] = dict(title='Word Study', sub='Fast, faster, fastest', scenes=[
 dict(at=None, items=[(None, LAB('Who’s the fastest on the farm?')), (None, '<div class="bub5"><i>👦</i><span>Me!</span></div>')]),
 dict(at='He’s fast.', layout='pods', items=[(None, P('👦', 'fast', 60, '3')), ('The goat is faster', P('🐐', 'fast' + G('er'), 120, '2')), ('settle for third', P('🐕', 'fast' + G('est'), 180, '1'))]),
 dict(at='One ending compares two', layout='cols', items=[(None, LAB('Two endings, two jobs')), (None, BIG('compares two', ICON('🐐👦'), 'fast' + G('er'), '')), ('another one picks', BIG('picks the winner', ICON('🏆'), 'fast' + G('est'), ''))]),
])
V['g4ela-5-2-grammar'] = dict(title='Grammar', sub='Names get capitals', scenes=[
 dict(at=None, items=[(None, ICON('🐐')), ('Clementine', HUGE(G('C') + 'lementine'))]),
 dict(at='If I write goat', layout='cols', items=[(None, BIG('any goat', ICON('🐐🐐🐐'), 'goat', '')), ('If I write Clementine', BIG('only one', ICON('🐐🍞'), G('C') + 'lementine', ''))]),
 dict(at='Look for the names', items=[(None, ASK('Does it point to only one?')), ('only one', ROW('Clementine', 'Only one. It gets a capital.')), ('only one', ROW('goat', 'Could be any goat. No capital.', True))]),
])
V['g4ela-5-3-spelling'] = dict(title='Spelling', sub='Plan it, then plant it', scenes=[
 dict(at=None, items=[(None, LAB('📋 The bean field')), (None, HUGE('planning')), ('That word comes from plan', SAY('It comes from <b>plan</b>.')), ('it doubles', HUGE('pla' + G('nn') + 'ing'))]),
 dict(at='Next month', items=[(None, LAB('🌱 Next month')), (None, HUGE('planting')), ('That one comes from plant', SAY('It comes from <b>plant</b>.')), ('it doesn’t double', HUGE('plan' + G('t') + 'ing'))]),
 dict(at='Look at the end of the short word', items=[(None, LAB('Look at the end of the short word')), (None, ROW('pl<u>an</u>', '1 vowel, 1 consonant. Double it.')), (None, ROW('pl<u>ant</u>', '2 consonants at the end. Leave it.'))]),
])
V['g4ela-5-4-vocabulary'] = dict(title='Vocabulary', sub='A word at your house', scenes=[
 dict(at=None, items=[(None, LAB('Try a word on something near you')), ('I said our kitchen table', Q('Our kitchen table is a <b>patchwork</b> of scratches.')), ('my dad laughed', '<div class="bub5"><i>👨</i><span>I know who made most of them!</span></div>')]),
 dict(at='If you can use a word', layout='cols', items=[(None, LAB('What’s near you?')), (None, TAG('🛏️', 'your room', '')), (None, TAG('🍽️', 'kitchen', '')), (None, TAG('🚪', 'porch', ''))]),
])
