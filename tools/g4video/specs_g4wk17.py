# Week 17 (Ch. 5-8), Grete. Not page answers: extension; Lucas waves / we skip; thankfully, neighborly; the four words shown with no meanings.
from guide_parts import *
V = {}
SMALL = lambda t: '<div class="huge trio">%s</div>' % t
V['g4ela-17-1-morphology'] = dict(title='Word Study', sub='Light across the water', scenes=[
 dict(at=None, items=[(None, LAB('From the city to the sea')), (None, SEA(0, 0))]),
 dict(at='One means to believe', layout='cols', items=[(None, BIG('', ICON('🤝'), G('cred'), 'to believe')), ('The other means to stretch', BIG('', ICON('🙆'), G('tend'), 'to stretch'))]),
 dict(at='Each stretching word', items=[(None, SEA(1, 0)), (None, SAY('A stretching word sends out the beam.'))]),
 dict(at='each believing word', items=[(None, SEA(1, 3)), (None, SAY('A believing word lights a window.'))]),
 dict(at='Read the meaning', items=[(None, STEP(1, 'Read the meaning')), ('then pick the root', STEP(2, 'Pick the root'))]),
])
V['g4ela-17-2-grammar'] = dict(title='Grammar', sub='Pronoun or name?', scenes=[
 dict(at=None, items=[(None, LAB('Who’s doing the action?')), (None, Q('<b>Lucas</b> waves from the dock.')), ('some have a pronoun', Q('<b>We</b> skip stones.'))]),
 dict(at='Only the pronouns', items=[(None, Q('<span class="hl">We skip</span> stones. 👆')), (None, SAY('A pronoun and its verb. Tap both.'))]),
 dict(at='Before you tap', items=[(None, ASK('Stand-in word, or a name?')), ('is this a little stand-in', ROW('We', '✅ A stand-in word. It counts.')), ('or is it a person’s name', ROW('Lucas', '✋ A name. Leave it alone.', True))]),
])
V['g4ela-17-3-spelling'] = dict(title='Spelling', sub='Hook up the train', scenes=[
 dict(at=None, items=[(None, LAB('Adding parts is like hooking up a train')), (None, CARS(['thank'])), ('Each new car', CARS(['thank', 'ful', 'ly']))]),
 dict(at='Sometimes a letter doubles', items=[(None, STEP('✌️', 'A letter doubles')), (None, SMALL('thankfu' + G('ll') + 'y')), ('sometimes a tricky spelling', STEP('✋', 'The middle stays the same')), ('sometimes a tricky spelling', SMALL('n' + G('eigh') + 'borly'))]),
 dict(at='Join each word', items=[(None, LAB('Join each word carefully')), ('then fix the line', SAY('🛤️ Then fix the line that went off the tracks.'))]),
])
V['g4ela-17-4-vocabulary'] = dict(title='Vocabulary', sub='Two words together', scenes=[
 dict(at=None, items=[(None, LAB('Last match of the week')), ('no misses at all', HUGE('0 misses')), ('no misses at all', SAY('Can you do it?'))]),
 dict(at='Then try something harder', items=[(None, LAB('Now use two together')), (None, TILES(['intend', 'credible', '<span class="hw p">discreet</span>', '<span class="hw p">tense</span>'])), ('in one sentence about', SAY('One sentence about Annemarie at the house by the sea'))], hl=[('Discreet and tense', '.p')]),
])
