# Week 6 (writing week), June. Not page answers: 6.1 unpacking; 6.2 goat, calf, goose (her words); 6.3 rake (her word); 6.4 her dad.
from june_parts import *
V = {}
V['g4ela-6-1-morphology'] = dict(title='Word Study', sub='Look in the middle', scenes=[
 dict(at=None, layout='stack', items=[(None, LAB('🥪 A word can be a sandwich')), ('something on the front', '<div class="bread">front</div>'), ('something on the back', '<div class="bread" style="order:3">back</div>'), ('the good part', '<div class="fill">the good part</div>')]),
 dict(at='Cover both ends', items=[(None, LAB('Cover both ends')), (None, HUGE('<span style="opacity:.18">un</span>' + G('pack') + '<span style="opacity:.18">ing</span>')), ('see what’s left', SAY('You know this one: <b>pack</b> 🎒'))]),
 dict(at='When a long word', items=[(None, HUGE('un·' + G('pack') + '·ing')), ('start in the middle', SAY('Start in the middle.'))]),
])
E2 = lambda a, b, e: '<div class="row2 mid"><span class="tile">%s</span><span class="say">➜</span><span class="tile key">%s</span><span class="ico">%s</span></div>' % (a, b, e)
V['g4ela-6-2-grammar'] = dict(title='Grammar', sub='One goose, two geese', scenes=[
 dict(at=None, items=[(None, LAB('Easy ones just add s')), (None, E2('goat', 'goat<u>s</u>', '🐐🐐'))]),
 dict(at='But one calf', items=[(None, LAB('Some change')), (None, E2('calf', 'cal<u>ves</u>', '🐄🐄')), ('One goose', E2('goose', 'g<u>ee</u>se', '🪿🪿'))]),
 dict(at='Some words just won’t', items=[(None, SAY('Some words won’t follow the rule.')), ('You have to know them', ASK('Does this one follow the rule?'))]),
])
V['g4ela-6-3-spelling'] = dict(title='Spelling', sub='When the e goes away', scenes=[
 dict(at=None, items=[(None, LAB('🍂 In the yard')), (None, HUGE('raking')), ('Rake has one', HUGE('rak' + G('e')))]),
 dict(at='it goes away', items=[(None, HUGE('rak<s style="color:#B9A9D6">e</s> + ' + G('i') + 'ng')), ('starts with a vowel', SAY('The ending starts with a vowel.')), ('It always looks wrong', HUGE('raking ✅'))]),
 dict(at='Go hunting', items=[(None, LAB('🔎 Go hunting in your own story')), (None, ASK('Is there a word that lost its e?'))]),
])
V['g4ela-6-4-vocabulary'] = dict(title='Vocabulary', sub='A word for somebody you know', scenes=[
 dict(at=None, items=[(None, HUGE('<span style="font-size:78px">perseverance</span>')), ('My dad once', SAY('👨 Four days. One gate.'))]),
 dict(at='He’d get it hung', layout='cols', items=[(None, BIG('hang it', GATE(True), '', '')), ('it would sag', BIG('it sags', GATE(True).replace('<svg ', '<svg style="transform:rotate(7deg)" '), '', '')), ('he’d start over', SAY('🔁 Start over.')), ('It works now', SAY('✅ It works now.'))]),
 dict(at='Think about the people', layout='cols', items=[(None, LAB('Think about the people you know')), (None, TAG('👵', 'family', '')), (None, TAG('🧑‍🤝‍🧑', 'a friend', '')), (None, TAG('🧑‍🚒', 'a helper', '')), ('Which one of these words', '<div class="ask" style="margin-top:6px">🤔 Which word fits one of them?</div>')]),
])
