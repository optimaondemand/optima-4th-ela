# Week 18 (Ch. 9-12), Grete. Not page answers: no root words shown; didn't / the baker's bread; puddle; the four words shown with no meanings.
from guide_parts import *
V = {}
V['g4ela-18-1-morphology'] = dict(title='Word Study', sub='The path in the dark', scenes=[
 dict(at=None, items=[(None, LAB('No lights at the farm')), (None, PATH(0)), ('So the path to the sea', SAY('Find the path to the sea.'))]),
 dict(at='This week’s three roots', items=[(None, LAB('Three spellings, one meaning: <b>to go</b>')), (None, TILES([G('ceed'), G('cede'), G('cess')])), ('shows you the next stretch', PATH(4))]),
 dict(at='The hard part is the spelling', items=[(None, TILES(['-ceed', '-cede', '-cess'])), ('Listen carefully', ASK('Which ending do you hear?'))]),
])
V['g4ela-18-2-grammar'] = dict(title='Grammar', sub='What’s that mark doing?', scenes=[
 dict(at=None, items=[(None, LAB('📖 Read the whole paragraph first')), ('Every little raised mark', HUGE(G('’'))), ('not every one is doing', SAY('Every one has a job. Not always the same job.'))]),
 dict(at='Some stand in for missing', items=[(None, ROW('didn’t', 'did n<b>o</b>t ➜ it stands in for a letter')), ('and some don’t', ROW('baker’s', 'the baker’s bread ➜ no missing letters', True))]),
 dict(at='Slow down', items=[(None, HUGE(G('’'))), (None, ASK('What is it doing there?'))]),
])
V['g4ela-18-3-spelling'] = dict(title='Spelling', sub='Clap and check', scenes=[
 dict(at=None, items=[(None, LAB('Clap it before you type')), (None, HUGE('puddle')), ('count the claps', HUGE('👏 👏')), ('count the claps', SAY('Two claps'))]),
 dict(at='Then check your split', items=[(None, HUGE('pud·dle')), (None, SAY('Two parts, two claps ✅')), ('If your split makes', HUGE('<span style="color:#9C8DB8">pud·dl·e</span>')), ('something’s wrong', SAY('Three parts? You only clapped two. ❌'))]),
 dict(at='Your ears are', items=[(None, HUGE('👂')), (None, SAY('Your ears are the best spelling check you have.'))]),
])
V['g4ela-18-4-vocabulary'] = dict(title='Vocabulary', sub='More than itself', scenes=[
 dict(at=None, items=[(None, LAB('Last match of the week')), ('no misses at all', HUGE('0 misses')), ('no misses at all', SAY('Can you do it?'))]),
 dict(at='Then try something harder', items=[(None, TILES(['proceed', 'concede', 'access', '<span class="hw p">symbol</span>'])), ('stands for more than itself', Q('A dove 🕊️ can stand for peace.')), ('stands for more than itself', ASK('What stands for more in Chapters 9 to 12?'))], hl=[('use symbol', '.p')]),
])
