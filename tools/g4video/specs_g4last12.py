# The last 12 (Dec 30 2026): 8.2, 8.3, 8.4, 9.2 (Anne) and Marcus's weeks 20-21. Not page answers: 8.2 buggy, barns; 8.3 kitten; 8.4 grumpy; 9.2 teacup, surprise;
# 20.1 exhale; 20.2 wide river; 20.3 Choptank; 20.4 fiasco; 21.1 telephoto, autofocus; 21.2 taller, tallest; 21.3 invasion, erosion; 21.4 archive.
from guide_parts import *
V = {}
V['g4ela-8-2-grammar'] = dict(title='Grammar', sub='Find the owners', scenes=[
 dict(at=None, items=[(None, LAB('👆 One word at a time')), (None, Q('Matthew<span class="hw a">’s</span> buggy went past the barn<span class="hw a">s</span>.')), ('ask whether something belongs', ASK('Does something belong to it?'))], hl=[('Every word ending in s', '.a')]),
 dict(at='Here’s a test I trust', items=[(None, LAB('Turn it round with “of”')), ('The buggy of Matthew', HUGE('Matthew' + G('’s') + ' buggy')), ('The buggy of Matthew', SAY('➜ the buggy <b>of</b> Matthew'))]),
 dict(at='If that works', items=[(None, ROW('Matthew’s', '✅ It works. You’ve found an owner. Tap it.')), ('If it only means', ROW('barns', '✋ More than one barn. Leave it alone.', True))]),
])
V['g4ela-8-3-spelling'] = dict(title='Spelling', sub='More than one, or an owner?', scenes=[
 dict(at=None, items=[(None, LAB('🧩 A real puzzle')), ('Some gaps want more', ROW('kittens', '🐱🐱 more than one')), ('some want an owner', ROW('kitten’s', '🐱🎀 an owner'))]),
 dict(at='Here’s how to tell', items=[(None, LAB('Read past the gap to the next word')), (None, Q('The ' + BLANK + ' <span class="hw a">tail</span> was fluffy.')), ('Could that next thing', ASK('Could the tail belong to it?'))], hl=[('to the next word', '.a')]),
 dict(at='Then you want an owner', items=[(None, Q('The <span class="hl">kitten’s</span> tail was fluffy. ✅')), ('If not, you just want', Q('Two <span class="hl">kittens</span> slept. ✅'))]),
 dict(at='People scatter', items=[(None, HUGE('’ ’ ’ ’ ’')), (None, SAY('Don’t scatter them about like pepper!'))]),
])
V['g4ela-8-4-vocabulary'] = dict(title='Vocabulary', sub='Explain it to a little one', scenes=[
 dict(at=None, items=[(None, LAB('Can’t decide which to pick?')), (None, MENU)], hl=[('I’d try explaining', '.tch')]),
 dict(at='Picture a little one', items=[(None, BUB('🧒', 'What does <b>grumpy</b> mean?')), ('Say it out loud first', STEP(1, 'Say it out loud, in plain words')), ('before you write', STEP(2, 'Then write it'))]),
 dict(at='If you can make', items=[(None, Q('<b>Grumpy</b> is how you feel when you wake up too early.')), ('you understand it yourself', SAY('They understand it? Then you do, too.'))]),
 dict(at='Whatever you choose', items=[(None, LAB('Use the word in a sentence')), ('about a real feeling', HUGE('💛')), ('about a real feeling', SAY('Write about a real feeling.'))]),
])
V['g4ela-9-2-grammar'] = dict(title='Grammar', sub='Could you carry it?', scenes=[
 dict(at=None, items=[(None, HUGE('👆 👆')), ('there’s more than one', SAY('There’s more than one. Tap them all.'))]),
 dict(at='Here’s my test', items=[(None, HUGE('📦')), ('could I put it in a box', ASK('Could I put it in a box and carry it?')), ('over to Green Gables', SAY('📦 ➜ 🏡 Green Gables'))]),
 dict(at='If I could, leave it', items=[(None, ROW('teacup', '📦 Yes, I could. Leave it alone.', True)), ('If I couldn’t', ROW('surprise', '💭 No. It’s a feeling. Tap it.'))]),
 dict(at='Be careful', items=[(None, Q('The <span class="hw a">teacup</span> was a <span class="hw b">surprise</span> for Mother.')), ('Things you could carry', SAY('They sit side by side.')), ('Read to the very last', SAY('Read to the very last word.'))], hl=[('Things you could carry', '.a'), ('the ones you can’t', '.b')]),
])
V['g4ela-20-1-morphology'] = dict(title='Word Study', sub='Which way does it go?', scenes=[
 dict(at=None, items=[(None, HUGE('🪧')), (None, SAY('The front of a word is like a trail sign.')), ('It tells you which way', SAY('It tells you which way to go.'))]),
 dict(at='One of today’s front parts', layout='cols', items=[(None, LAB('Two front parts today')), ('means out', TAG('🚪➡️', 'out', 'one means this')), ('one means after', TAG('⏭️', 'after', 'one means this'))]),
 dict(at='For example', items=[(None, HUGE(G('ex') + 'hale')), ('you breathe out', SAY('🌬️ to breathe <b>out</b>'))]),
 dict(at='Read the meaning first', items=[(None, STEP(1, 'Read the meaning')), ('Then choose', STEP(2, 'Choose the part'))]),
])
V['g4ela-20-2-grammar'] = dict(title='Grammar', sub='Find the pair', scenes=[
 dict(at=None, items=[(None, Q('Look at the river.')), ('look at the wide river', Q('Look at the <span class="hl">wide</span> river.'))]),
 dict(at='Wide describes the river', items=[(None, HUGE('<span class="hw a">wide</span> <span class="hw b">river</span>')), ('I’d tap them both', SAY('👆 Tap them both.'))], hl=[('Wide describes', '.a'), ('the river, so', '.b')]),
 dict(at='Do the same thing here', items=[(None, LAB('Do the same thing')), ('Find a describing word', STEP(1, 'Find a describing word')), ('ask what it’s describing', STEP(2, 'Ask what it’s describing')), ('That’s your pair', SAY('That’s your pair. 👆👆'))]),
])
V['g4ela-20-3-spelling'] = dict(title='Spelling', sub='One piece at a time', scenes=[
 dict(at=None, items=[(None, LAB('🏞️ A river near me')), ('saying Choptank', HUGE('Choptank'))]),
 dict(at='So I tell them', items=[(None, LAB('Take it in pieces')), ('Chop, tank', HUGE('Chop ' + G('·') + ' tank'))]),
 dict(at='It has two vowel sounds', items=[(None, HUGE('Ch' + G('o') + 'p · t' + G('a') + 'nk')), ('so it has two parts', SAY('2 vowel sounds = 2 parts'))]),
 dict(at='Long names work', items=[(None, LAB('Long names work the same way')), ('Find the vowels', STEP(1, 'Find the vowels')), ('split the name', STEP(2, 'Split between them')), ('and say one piece', STEP(3, 'Say one piece at a time'))]),
])
V['g4ela-20-4-vocabulary'] = dict(title='Vocabulary', sub='Guess first', scenes=[
 dict(at=None, items=[(None, Q('My first tour was a <span class="hl">fiasco</span>, because it <span class="hw a">rained</span> and I <span class="hw b">forgot my notes</span>.')), ('because it rained', SAY('🌧️ 📝❌'))], hl=[('it rained', '.a'), ('I forgot my notes', '.b')]),
 dict(at='You can guess what', items=[(None, HUGE('fiasco')), ('because the rest', SAY('🌧️ It rained. 📝 No notes.')), ('gives you clues', ASK('So what could it mean?'))]),
 dict(at='Do that with these words', items=[(None, LAB('Now you')), ('Make your guess', STEP(1, 'Make your guess')), ('then tap the card', STEP(2, 'Tap the card'))]),
])
V['g4ela-21-1-morphology'] = dict(title='Word Study', sub='Far, or self?', scenes=[
 dict(at=None, layout='cols', items=[(None, LAB('Two front parts this week')), ('means far', TAG('🔭', 'far', 'one means this')), ('one means self', TAG('🙋', 'self', 'one means this'))]),
 dict(at='For example', items=[(None, LAB('📷 My camera')), ('telephoto lens', HUGE(G('tele') + 'photo')), ('so I can take pictures', SAY('takes pictures from <b>far</b> away'))]),
 dict(at='It has autofocus', items=[(None, LAB('📷 My camera')), (None, HUGE(G('auto') + 'focus')), ('so it focuses by itself', SAY('focuses by <b>itself</b>'))]),
 dict(at='Read the meaning and ask', items=[(None, STEP(1, 'Read the meaning')), ('is it about far', ASK('About far, or about self?')), ('Then choose', STEP(2, 'Choose'))]),
])
def KIDS(hs, gold=()):
    b = ''
    for i, h in enumerate(hs):
        x = 60 + i * 95; c = '#C7922C' if i in gold else '#8C7BB5'
        b += '<circle cx="%d" cy="%d" r="19" fill="%s"/><path d="M%d 200v-%d q20-22 40 0v%dz" fill="%s"/>' % (x, 200 - h - 34, c, x - 20, h, h, c)
    n = 60 + (len(hs) - 1) * 95 + 60
    return WRAP(SVG(n, 206, b + '<rect y="200" width="%d" height="6" fill="#8FB573"/>' % n))
V['g4ela-21-2-grammar'] = dict(title='Grammar', sub='Two, or a whole group?', scenes=[
 dict(at=None, items=[(None, Q('My brother is <span class="hl">taller</span> than I am.')), (None, KIDS([120, 90], (0,))), ('That compares two', SAY('He’s taller. That compares <b>2 people</b>.'))]),
 dict(at='He’s also the tallest', items=[(None, Q('He’s <span class="hw a">the</span> <span class="hl">tallest</span> in our family.')), (None, KIDS([90, 104, 128, 76, 98], (2,))), ('that compares everybody', SAY('That compares <b>everybody</b>.'))]),
 dict(at='So when you find', items=[(None, LAB('Found a comparing word?')), ('count', HUGE('Count.')), ('Is it two', SAY('👥 Two? &nbsp; 👨‍👩‍👧‍👦 A whole group?'))]),
 dict(at='Watch for a small', items=[(None, LAB('A small helper word in front')), (None, HUGE(G('the') + ' tallest'))]),
])
V['g4ela-21-3-spelling'] = dict(title='Spelling', sub='Words that change the same way', scenes=[
 dict(at=None, items=[(None, SAY('🌊 The river wears away its banks.')), ('That’s called erosion', HUGE('erosion'))]),
 dict(at='I know how to spell it', items=[(None, LAB('I know this one')), ('Invade, invasion', HUGE('inva' + G('de') + ' ➜ inva' + G('sion')))]),
 dict(at='Erode, erosion', items=[(None, HUGE('inva' + G('de') + ' ➜ inva' + G('sion'))), (None, HUGE('ero' + G('de') + ' ➜ ero' + G('sion'))), ('They change the same way', SAY('They change the same way.'))]),
 dict(at='If a word stumps you', items=[(None, LAB('🤔 Stumped?')), ('think of one like it', SAY('Think of a word like it that you already know.'))]),
])
V['g4ela-21-4-vocabulary'] = dict(title='Vocabulary', sub='Say it your own way', scenes=[
 dict(at=None, items=[(None, LAB('📓 I write new words my own way')), ('an archive is a place', HUGE('archive')), ('an archive is a place', SAY('a place that keeps old papers 🗃️'))]),
 dict(at='In my notebook', items=[(None, LAB('📓 In my notebook')), (None, HUGE('archive')), ('a town’s attic', Q('a town’s attic')), ('Now I remember it', SAY('Now I remember it.'))]),
 dict(at='After you tap', items=[(None, STEP(1, 'Tap the card')), ('say what the word means', STEP(2, 'Say it in your own words'))]),
])
