# Week 19 (Ch. 13-17), Grete. Not page answers: platform, flexed; night / knight; pear; the four words shown with no meanings.
from guide_parts import *
V = {}
ROWT = lambda t: '<div class="trio3"><span>%s</span></div>' % t
V['g4ela-19-1-morphology'] = dict(title='Word Study', sub='Candles in the windows', scenes=[
 dict(at=None, items=[(None, LAB('A whole street, one candle at a time')), (None, WINDOWS(2))]),
 dict(at='This week’s three roots', layout='cols', items=[(None, BIG('shape', ICON('🔷'), 'plat' + G('form'), 'a flat shape to stand on')), ('about bending', BIG('bend', ICON('💪'), G('flex') + 'ed', 'bent your arm'))]),
 dict(at='every right word lights', items=[(None, WINDOWS(4))]),
 dict(at='Some words take the shape root', items=[(None, TILES([G('form'), G('flect'), G('flex')])), ('Before you choose', ASK('What is the word doing?')), ('think about what', SAY('Shaping, or bending?'))]),
])
V['g4ela-19-2-grammar'] = dict(title='Grammar', sub='The wrong twin', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('Sound-alike twins')), (None, BIG('', ICON('🌙'), 'night', '')), (None, BIG('', ICON('🛡️'), 'knight', ''))]),
 dict(at='Tap only the wrong ones', items=[(None, Q('The stars came out that <span class="hl">knight</span>. 👆')), ('Read each one', ASK('What does it have to mean here?'))]),
 dict(at='A place?', items=[(None, ROWT('📍 a place?')), ('Belonging?', ROWT('🎒 belonging?')), ('A number', ROWT('🔢 a number?')), ('or very', ROWT('❗ very?'))]),
 dict(at='The meaning decides', items=[(None, Q('The stars came out that <span class="hl">night</span>. ✅')), ('not the sound', SAY('The meaning decides, not the sound.'))]),
])
V['g4ela-19-3-spelling'] = dict(title='Spelling', sub='Meaning first', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('They all sound the same')), ('each one sounds just like', TAG('👟👟', 'pair', '')), ('each one sounds just like', TAG('🍐', 'pear', '')), ('two others', TAG('🔪', 'pare', 'to peel'))]),
 dict(at='So say the meaning', items=[(None, LAB('Say the meaning first')), ('belonging,', TILES(['belonging', 'a place', 'they are', 'toward', 'very', 'a number']))]),
 dict(at='Then pick the spelling', items=[(None, STEP(1, 'Meaning: <span style="font-weight:500">&nbsp;a fruit</span>')), (None, STEP(2, 'Spelling: <span style="font-weight:500">&nbsp;I ate a ' + '<b class="gold" style="font-size:1em">pear</b>. 🍐</span>'))]),
])
V['g4ela-19-4-vocabulary'] = dict(title='Vocabulary', sub='One last sentence', scenes=[
 dict(at=None, items=[(None, LAB('One last match')), (None, TILES(['conform', 'reflect', '<span class="hw p">compare</span>', '<span class="hw p">conclude</span>'])), ('Then use two', SAY('Then use two of them together.'))], hl=[('Try compare', '.p')]),
 dict(at='put the novel beside', layout='cols', items=[(None, BIG('', ICON('📖'), 'the novel', '')), ('the real history', BIG('', ICON('🏛️'), 'real history', '')), ('say what you decide', FULL('Say what you decide.'))]),
 dict(at='Your sentence can be about', items=[(None, LAB('Who will it be about?')), ('about Annemarie', SAY('⭐ Annemarie')), ('about the real Danes', SAY('🇩🇰 the real Danes')), ('or about both', SAY('or both'))]),
])
