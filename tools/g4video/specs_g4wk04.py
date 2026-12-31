# Week 4 (Ch. 19-24), June. Not page answers: 4.1 careful / careless (her words, no meanings given); 4.2 goat fragments;
# 4.3 painted, jumped, rained (her words); 4.4 rickety.
from june_parts import *
V = {}
V['g4ela-4-1-morphology'] = dict(title='Word Study', sub='The ending changes everything', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('The pasture gate')), ('careful', BIG('gate shut', GATE(True), 'care' + G('ful'), '')), ('careless', BIG('gate left open', GATE(False), 'care' + G('less'), ''))]),
 dict(at='Those words start out the same', items=[(None, '<div class="boxes"><div class="huge"><span class="hw s">care</span><span class="hw e">ful</span></div></div>'), (None, HUGE('<span class="hw s">care</span><span class="hw e">less</span>')), ('make them opposites', SAY('Same start. Opposite words.'))],
   hl=[('Those words start out', '.s'), ('the endings make', '.e')]),
 dict(at='So don’t stop reading', items=[(None, HUGE('care<span style="opacity:.3">…</span>')), ('The end can change', ASK('How does it end?'))]),
])
V['g4ela-4-2-grammar'] = dict(title='Grammar', sub='What about the goat?', scenes=[
 dict(at=None, items=[(None, '<div class="bub5"><i>👦</i><span>Because of the goat.</span></div>'), ('Under the porch', '<div class="bub5"><i>👦</i><span>Under the porch.</span></div>'), ('what about the goat', SAY('👧 <b>What about the goat?</b>'))]),
 dict(at='That’s how you catch', items=[(None, LAB('Catch a fragment')), (None, Q('Because of the goat.')), ('Read it out loud', SAY('🗣️ Read it out loud.')), ('If you want to ask', ASK('What about it?'))]),
 dict(at='then something is missing', items=[(None, Q('<span class="hl">We ran</span> because of the goat. ✅'))]),
])
B = lambda w, n, s: '<div class="gate"><small>%s</small><b>%s</b><span>%s</span></div>' % ('👏' * n, w, s)
V['g4ela-4-3-spelling'] = dict(title='Spelling', sub='Listen to the end', scenes=[
 dict(at=None, items=[(None, Q('We paint<span class="hw e">ed</span> the barn. 🎨')), ('The goat jumped', Q('The goat jump<span class="hw e">ed</span> the fence. 🐐')), ('It rained', Q('It rain<span class="hw e">ed</span> all week. 🌧️')), ('three different sounds', SAY('One ending. Three sounds.'))], hl=[('the same ending', '.e')]),
 dict(at='Paint already ends', items=[(None, HUGE('pain' + G('t'))), ('needs an extra beat', HUGE('paint·ed 👏👏'))]),
 dict(at='Say the word out loud', layout='cols', items=[(None, LAB('🗣️ Say it. Count the beats.')), (None, B('jumped', 1, 'one beat')), (None, B('painted', 2, 'two beats'))]),
])
V['g4ela-4-4-vocabulary'] = dict(title='Vocabulary', sub='Put it someplace you know', scenes=[
 dict(at=None, items=[(None, LAB('👆 Pick the hard one')), ('I tried one on my grandpa', '<div class="bub5"><i>👴</i><span>Use it in a sentence about the farm.</span></div>'), ('So I did', Q('Our old henhouse is <b>rickety</b>. 🐔')), ('I really knew it', SAY('Then I really knew it.'))]),
 dict(at='Put your word someplace', layout='cols', items=[(None, LAB('Someplace you know well')), (None, TAG('🏠', 'home', '')), (None, TAG('🛝', 'the park', '')), (None, TAG('🛒', 'the store', ''))]),
])
