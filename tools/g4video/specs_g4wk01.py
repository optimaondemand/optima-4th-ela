# Week 1 G4 ELA Word Study films (Mrs. Frisby Ch. 1-6), June. Made from her recorded clips, no new credits.
# Never a page answer: 1.1 replanted (not unwrap, helper, resting, kindly, unhelpful); 1.2 June's own labels, then
# bucket / climbed (not in the tap sentence); 1.3 kitten, pony (not robot, rabbit or pilot from the 1.1-1.3 pages, tiger, basket, bacon, napkin); 1.4 soggy (not a week 1 word).
from june_parts import *
V = {}
V['g4ela-1-1-morphology'] = dict(title='Word Study', sub='Take it apart', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('🚜 When the old tractor quits')),
   ('takes it apart', '<div class="bits"><span>⚙️</span><span>🔩</span><span>🔧</span><span>⛓️</span></div>'), ('see what each one does', '<div class="say">Now you can see what each piece does.</div>')]),
 dict(at='Try that with a long word', layout='pz', items=[(None, LAB('🧩 Try it with a long word')), (None, '<div class="huge pzw"><span class="p1">re</span><span class="p2">plant</span><span class="p3">ed</span></div>'),
   ('Find the piece on the front', '<div class="keys"><span class="k1">front</span></div>'), ('Find the piece on the end', '<div class="keys"><span class="k3">end</span></div>'),
   ('left in the middle', '<div class="keys"><span class="k2">middle</span></div>'), ('a word you know', '<div class="say pzs">You know this one: <b>plant</b> 🌱</div>')],
   hl=[('Find the piece on the front', '.p1'), ('Find the piece on the end', '.p3'), ('left in the middle', '.p2')]),
])
V['g4ela-1-2-grammar'] = dict(title='Grammar', sub='What a noun does', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('📓 June’s notebook')), ('Fence', TAG(FENCE, 'fence', 'a thing')), ('Crow', TAG('🐦‍⬛', 'crow', 'a thing')), ('My brother', TAG('👦', 'brother', 'a person'))]),
 dict(at='Every label is a noun', layout='cols', items=[(None, '<div class="lab">Every label is a <b>noun</b></div>'),
   ('a person', TAG('🧑‍🌾', 'person', 'like farmer')), ('a place', TAG('🏡', 'place', 'like farm')), ('or a thing', TAG('🚜', 'thing', 'like tractor'))]),
 dict(at='So when you look at a word', items=[(None, '<div class="ask">🤔 Does it name something?</div>'),
   ('ask if it names something', '<div class="row2"><span class="tile">bucket</span><span class="say">✅ It names a thing. It’s a noun.</span></div>'),
   ('If it only tells', '<div class="row2"><span class="tile m">climbed</span><span class="say">✋ It tells what somebody did. Leave it alone.</span></div>')]),
])
V['g4ela-1-3-spelling'] = dict(title='Spelling', sub='Check the gate', scenes=[
 dict(at=None, items=[(None, LAB('The gate at the end of the lane')), (None, '<div>' + GATE(True).replace('width="280" height="136"', 'width="520" height="252"') + '</div>'), ('I think about that with syllables', '<div class="say">Syllables have gates too.</div>')]),
 dict(at='If a consonant shuts the end', layout='cols', items=[(None, LAB('Look at the end of the first syllable')),
   (None, CARD('shut', 'ki<u>t</u>·ten', 'short vowel', True)), ('If the end is open', CARD('open', 'p<u>o</u>·ny', 'the vowel says its name', False))]),
 dict(at='Say each word and check the gate', items=[(None, '<div class="ask">🤔 Is the gate shut or open?</div>'),
   (None, '<div class="boxes"><div class="gate"><small>shut</small>' + GATE(True) + '</div><div class="gate"><small>open</small>' + GATE(False) + '</div></div>')]),
])
V['g4ela-1-4-vocabulary'] = dict(title='Vocabulary', sub='Pick your word', scenes=[
 dict(at=None, items=[(None, LAB('👆 You get to pick')), ('Choose the word you could explain', '<div class="say">Which word could you explain to a <b>little kid</b>?</div>'),
   ('My brother’s five', '<div class="bub5"><i>👦</i><span>What does <b>soggy</b> mean?</span></div>')]),
 dict(at='Say what the word means', items=[(None, '<div class="step1"><i>1</i>Say what it means</div>'), (None, '<div class="quote q3"><b>Soggy</b> means wet all the way through.</div>'),
   ('Then tell about a time', '<div class="step1"><i>2</i>Tell about a time you saw it</div>'), ('a time you saw it happen', '<div class="quote q3">My boots were soggy after the rain. 🥾🌧️</div>')]),
])
