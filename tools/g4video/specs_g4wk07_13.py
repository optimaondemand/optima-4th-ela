# Weeks 7-13 (Anne): the 12 lessons that had Word Study audio but no film. 8.2, 8.3, 8.4 and 9.2 have no recorded Word Study clip (Bethany skipped those
# leftover clips Dec 29 2026), so they have no film. Not page answers: 7.2 snowman (not mouse, an answer on 7.4); 7.3 bush, cherry, barn; 7.4 cozy; 10.4 hens; 11.3 sing, jump;
# 12.2 swim, walk; 12.3 trace; 13.2 the cake; 13.3 quick, muddy; vocabulary films give no meanings of the week's words.
from guide_parts import *
V = {}
V['g4ela-7-2-grammar'] = dict(title='Grammar', sub='Words that change inside', scenes=[
 dict(at=None, items=[(None, SAY('One snowman, two snowmans?')), ('But no.', HUGE('<s style="color:#9C8DB8">snowmans</s>'))]),
 dict(at='They change on the inside', items=[(None, HUGE('snowm' + G('a') + 'n')), (None, HUGE('snowm' + G('e') + 'n')), (None, SAY('It changes on the inside. ⛄⛄'))]),
 dict(at='We had a bit of that', items=[(None, LAB('🏡 Green Gables')), ('Somebody arrived', SAY('Not what anybody planned for!'))]),
 dict(at='Look through the sentence', items=[(None, STEP(1, 'Look at every word')), ('won’t follow', STEP(2, 'Does it follow the ordinary rule?')), ('There’s more than one', SAY('👆 There’s more than one. Keep looking.'))]),
])
V['g4ela-7-3-spelling'] = dict(title='Spelling', sub='Look at the last letter', scenes=[
 dict(at=None, items=[(None, LAB('Look at the last letter first')), (None, TILES(['bu<u class="z">sh</u>', 'cherr<u class="z">y</u>', 'bar<u class="z">n</u>']))]),
 dict(at='If the word ends in a hissing', items=[(None, LAB('🐍 A hissing sound at the end?')), (None, HUGE('bush')), ('it needs a little extra', HUGE('bush' + G('es')))]),
 dict(at='If it ends in a y', items=[(None, LAB('A y, with a consonant in front?')), (None, HUGE('cher<u class="z">r</u>' + G('y'))), ('the y has to change', HUGE('cherr' + G('ies')))]),
 dict(at='Most words just take', items=[(None, HUGE('barn' + G('s'))), ('and behave themselves', SAY('Most words behave themselves.'))]),
])
V['g4ela-7-4-vocabulary'] = dict(title='Vocabulary', sub='Do you really own it?', scenes=[
 dict(at=None, items=[(None, LAB('You get to choose')), (None, MENU)]),
 dict(at='If a word still feels slippery', items=[(None, LAB('Explain it to someone younger')), ('try explaining it', BUB('👧', 'What does <b>cozy</b> mean?')), ('That’s the quickest way', Q('<b>Cozy</b> is warm and snug, like a cat in a blanket.'))]),
 dict(at='Placid is the hardest', items=[(None, HUGE('placid')), ('I don’t believe', SAY('“Me? Not for a single minute!”'))]),
])
V['g4ela-10-4-grammar'] = dict(title='Grammar', sub='Find the wrong ones', scenes=[
 dict(at=None, items=[(None, LAB('🪟 Some are right, and some aren’t')), ('Tap only the wrong ones', HUGE('👆 ❌')), ('Tap only the wrong ones', SAY('Tap only the wrong ones.'))]),
 dict(at='Find the person doing', items=[(None, Q('The <span class="hw a">hens</span> <span class="hw b">lays</span> brown eggs. 🥚')), (None, STEP(1, 'Who’s doing it?')), ('One, or more than one', SAY('<b>hens</b>: more than one 🐔🐔')), ('Then look at the end', STEP(2, 'Look at the end of the doing word'))],
   hl=[('Find the person doing', '.a'), ('Then look at the end', '.b')]),
 dict(at='Say it aloud', items=[(None, Q('The hens <span class="hl">lays</span> brown eggs. ❌')), ('Wrong ones jar', SAY('Hear it? That one is wrong.')), ('Leave the right ones', Q('The hens <span class="hl">lay</span> brown eggs. ✅'))]),
])
V['g4ela-11-3-grammar'] = dict(title='Grammar', sub='Move it in time', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('Which time is it?')), ('past or future', TAG('⏮️', 'past', 'it’s done')), ('or future', TAG('⏭️', 'future', 'not yet')), ('your job is to make', FULL('Make the doing word fit.'))]),
 dict(at='Be careful with the past', items=[(None, LAB('Careful with the past ones')), ('Not every doing word', HUGE('jump ➜ jump' + G('ed'))), ('A few change', HUGE('s' + G('i') + 'ng ➜ s' + G('a') + 'ng'))]),
 dict(at='Put yesterday in front', items=[(None, LAB('👂 Put yesterday in front and listen')), (None, Q('Yesterday I <s style="color:#B00020">singed</s>. ❌')), ('Then type', Q('Yesterday I <span class="hl">sang</span>. ✅'))]),
])
V['g4ela-11-4-vocabulary'] = dict(title='Vocabulary', sub='Pick one and finish it', scenes=[
 dict(at=None, items=[(None, LAB('Five ways. Pick one.')), (None, MENU)], hl=[('I’d pick the one', '.tch')]),
 dict(at='I learned more explaining', items=[(None, BUB('👧', 'What does that word mean?')), (None, SAY('You learn a lot by explaining.'))]),
 dict(at='Pick whichever one you can finish', items=[(None, LAB('Pick one you can finish')), (None, '<div class="pb"><u style="width:50%"></u></div>'), ('Then do it all the way', '<div class="pb"><u style="width:100%"></u></div>'), ('A thing half done', SAY('Half done, and you’ll think about it for days.'))]),
])
V['g4ela-12-2-grammar'] = dict(title='Grammar', sub='How did it change?', scenes=[
 dict(at=None, items=[(None, LAB('Past doing words')), ('Tap only the ones', ROW('walk<u>ed</u>', '✋ The usual ending. Leave it.', True)), ('that don’t take the usual', ROW('swam', '👆 No usual ending. Tap it.'))]),
 dict(at='There’s more than one', items=[(None, SAY('There’s more than one. Don’t stop at the first.'))]),
 dict(at='Read it slowly', items=[(None, LAB('Ask of each word')), ('did this already happen', STEP(1, 'Did this already happen?')), ('and how did it change', STEP(2, 'How did it change?')), ('and how did it change', HUGE('sw' + G('i') + 'm ➜ sw' + G('a') + 'm'))]),
 dict(at='Find all of them', items=[(None, HUGE('🔎')), (None, LAB('Find all of them.'))]),
])
V['g4ela-12-3-spelling'] = dict(title='Spelling', sub='Two rules at once', scenes=[
 dict(at=None, items=[(None, LAB('A word, and a piece to add')), (None, TILES(['trace', '+ able', '+ ing']))]),
 dict(at='First, does the word end', items=[(None, STEP(1, 'A soft sound before the quiet e?')), (None, HUGE('tra' + G('c') + 'e')), ('before its quiet e', SAY('Yes. The <b>c</b> says “sss.”'))]),
 dict(at='Then, what letter', items=[(None, STEP(2, 'What does the new piece begin with?')), (None, ROW('+ <u>a</u>ble', 'trac<b>e</b>able &nbsp;The e stays.')), ('Both answers decide', ROW('+ <u>i</u>ng', 'tracing &nbsp;The e goes.'))]),
 dict(at='Write each one out', items=[(None, SAY('✏️ Write the whole word. Then check.'))]),
])
V['g4ela-12-4-vocabulary'] = dict(title='Vocabulary', sub='Teach it to somebody small', scenes=[
 dict(at=None, items=[(None, LAB('You choose')), (None, MENU)], hl=[('or teach one', '.tch')]),
 dict(at='I like the teaching one', items=[(None, BUB('🧒', 'What does it mean?')), ('until you’ve had to explain', BUB('🧒', 'But <b>why</b>?'))]),
])
V['g4ela-13-2-grammar'] = dict(title='Grammar', sub='Could you watch it?', scenes=[
 dict(at=None, items=[(None, LAB('Joining verbs are hiding with the doing ones')), (None, Q('Ruby ate the cake. The cake tasted sweet. 🎂')), ('There’s more than one', SAY('On your page, there’s more than one.'))]),
 dict(at='Ask of each verb', items=[(None, ASK('Could I watch somebody do it?')), (None, ROW('ate', '👀 Yes. It’s a doing verb.', True)), ('If not', ROW('tasted', '🤔 The cake isn’t doing anything.'))]),
 dict(at='try putting was in its place', items=[(None, LAB('Try <b>was</b> in its place')), (None, Q('The cake <span class="hl">was</span> sweet.')), ('see if the sentence still holds', SAY('✅ It still holds. <b>Tasted</b> is joining here.'))]),
])
V['g4ela-13-3-spelling'] = dict(title='Spelling', sub='Beats first, then the y', scenes=[
 dict(at=None, items=[(None, LAB('Two decisions every time')), ('how many beats', STEP(1, 'How many beats?')), ('whether there’s a y', STEP(2, 'A y at the end?'))]),
 dict(at='Do them in that order', items=[(None, ROW('quick', '👏 One beat, no y ➜ quick<b>er</b>')), (None, ROW('mudd<u>y</u>', '👏👏 Two beats, a y ➜ mudd<b>ier</b>'))]),
 dict(at='Anne and I have spelled', items=[(None, LAB('🏆 A spelling match')), ('Whoever checks', SAY('Check the <b>second</b> thing, too.'))]),
])
V['g4ela-13-4-vocabulary'] = dict(title='Vocabulary', sub='Choosing is a skill', scenes=[
 dict(at=None, items=[(None, LAB('A little menu')), (None, MENU)]),
 dict(at='Pick the one you could do best', layout='cols', items=[(None, TAG('⭐', 'your best', 'pick it')), ('not the one that sounds', TAG('👑', 'grandest', 'not this time'))]),
 dict(at='Then use the words', items=[(None, SAY('Use the words as if they were your own.')), ('They are, now', HUGE('They are, now. 🌸'))]),
])
