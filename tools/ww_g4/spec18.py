"""Week 18, opinion essay: Stretch -> Zoom -> Knot -> Combine. Sam's book details are the ones already on these pages
(Ch. 1, the soldier); none are new. Practice examples use the three pigs and the tortoise, never the novel."""
def M(who, act, say, find=None, text=None):
    d = dict(who=who, act=act, say=say)
    if find is not None: d['find'] = find
    if text is not None: d['text'] = text
    return d
def ASK(q, *o): return dict(who='writer', q=q, opts=[dict(t=t, reply=r) for t, r in o])
def G(q, *o): return dict(q=q, opts=[dict(t=t, ok=ok, why=w) for t, ok, w in o])

WHO = dict(guide=dict(name='Grete'), writer=dict(name='Sam'))
PATH = ['Stretch', 'Zoom', 'Knot', 'Combine']
PATH_LABEL = 'This week: make your body paragraphs stronger'
GLASSES = ['capital', 'endmark', 'i', 'andthen']   # not 'repeat': a knot repeats the claim's key word on purpose
KNOT = ' And that is exactly why Annemarie’s actions in Ch. 1 show real courage, not just luck.'
B1, B2 = ('17.3', 'Body paragraph 1'), ('17.4', 'Body paragraph 2')

DAYS = {
 1: dict(title='My stretched SO-WHAT', today='stretch one SO-WHAT into 2 or 3 sentences',
  example='Your SO-WHAT tells why your evidence matters. For example: The third pig thinks ahead. Now stretch it: Most builders would grab the easy straw. He hauled bricks all day. No wolf could blow that house down.',
  demo=dict(title='Sam stretches his SO-WHAT', doc='That kind of calm under fear takes real courage.', moves=[
    M('writer', 'none', 'This is the so-what from my essay. It’s about Annemarie and the soldier in Chapter 1. It’s only one sentence.'),
    M('guide', 'highlight', 'You say it takes real courage. Why should I believe you? Tell me what most children would do.', 'takes real courage'),
    M('writer', 'type', 'Okay. A scared kid usually freezes or shouts.', 'real courage.', ' A scared kid usually freezes or shouts.'),
    M('writer', 'type', 'Now I’ll tell what Annemarie did instead. She answered the soldier’s question carefully.', 'freezes or shouts.', ' Annemarie did neither. She answered the soldier’s question carefully, knowing her sister’s safety might depend on every word.'),
    M('writer', 'type', 'And I want to end with a picture. That is courage on a knife’s edge.', 'every word.', ' That is courage on a knife’s edge.'),
    M('guide', 'highlight', 'A knife’s edge is thin, and one slip hurts. So I can see how careful she had to be. That’s a strong ending.', 'on a knife’s edge')],
   end='Now it’s your turn. Pick one so-what and stretch it.',
   ask=ASK('What will you add first?',
     ('What most people would do', 'That’s where I started too. Try: Most people would.'),
     ('An example from the book', 'Good. Tell exactly what your character did in that moment.'),
     ('A picture to end with', 'Fun! Think of something you can see or touch that fits your idea.'),
     ('I’m not sure yet', 'Read your so-what out loud. Then ask: why should anyone believe me?'))),
  guessH='Try it together: find the contrast', guessSay='A contrast tells what other people would do. Tap the sentence that has one.',
  guess=G('SO-WHAT: The tortoise never gives up. Which sentence adds a contrast?',
    ('Most racers would quit once the hare was out of sight.', True, 'Yes! It tells what most racers would do, so the tortoise stands out.'),
    ('The tortoise has a hard green shell.', False, 'That tells how he looks. It doesn’t tell what other racers would do.'),
    ('The tortoise never, ever gives up.', False, 'That says the same thing again. A contrast tells what others would do.')),
  turnH='Your turn: stretch your SO-WHAT', turnSay='Find one SO-WHAT in your body paragraphs. Then write.',
  carry=[B1, B2], carryTitle='Your body paragraphs',
  items=['I told what most people would do.', 'I gave an example of what my character did.', 'I ended with a picture the reader can see.'],
  next='Next time, you’ll zoom in on one word from a quote.', todo='Stretch one SO-WHAT in the box.'),
 2: dict(title='My zoom-in', today='explain why one word in your quote matters',
  example='A zoom-in explains one word. For example, say my sentence is: The pig hauled the bricks. I zoom in on hauled. Not carried, not tossed. Hauled tells you the work was heavy.',
  demo=dict(title='Sam zooms in on one word', doc='The narrator says “she answered politely.” That shows courage.', moves=[
    M('writer', 'none', 'This is my quote from Chapter 1, and what I wrote after it.'),
    M('guide', 'highlight', 'This tells me what you think. But it doesn’t tell me how the quote proves it.', 'That shows courage.'),
    M('writer', 'strike', 'You’re right. I’ll take that out and look at the quote again.', ' That shows courage.'),
    M('guide', 'highlight', 'Pick one word. What about this one? How else could she have answered him?', 'politely'),
    M('writer', 'type', 'Politely. Not loudly, not in a whisper, not running for her mother.', 'politely.”', ' Politely. Not loudly, not in a whisper, not running for her mother.'),
    M('writer', 'type', 'So that one word tells you Annemarie chose how to act. That’s courage.', 'for her mother.', ' That single word tells you Annemarie chose how to act. She wasn’t reacting; she was deciding. That’s courage.'),
    M('guide', 'highlight', 'Now I see it. You told me what the word isn’t. Then you told me what it shows.', 'chose how to act')],
   end='Now it’s your turn. Pick one word from your quote and tell why it matters.',
   ask=ASK('How will you choose your word?',
     ('Find a word that tells how someone acts', 'That’s what I did. Politely tells how she answered.'),
     ('Find the strongest verb', 'Good idea. Ask why the author didn’t use a plainer one.'),
     ('Cover each word and see which one I miss', 'I like that. If the sentence falls flat without it, that’s your word.'),
     ('I don’t have a quote yet', 'Go back to your chapter. Copy one short line exactly, with quotation marks.'))),
  guessH='Try it together: explain the word', guessSay='Read the sentence. Then tap the answer that explains the word.',
  guess=G('The tortoise plodded past the sleeping hare. Why does the word plodded matter?',
    ('Not ran, not raced. Plodded tells you he was slow, but he kept going.', True, 'Yes! It says what the word isn’t. Then it tells what the word shows.'),
    ('Plodded is a verb, and it tells about the past.', False, 'That’s true, but it doesn’t tell what the word shows about the tortoise.'),
    ('The tortoise went by the hare.', False, 'That tells what happened again. It never explains the word plodded.')),
  turnH='Your turn: zoom in on one word', turnSay='Find a quote in your body paragraphs. Pick one word. Then write.',
  carry=[B1, B2, ('18.1', 'My stretched SO-WHAT')], carryTitle='Your essay so far',
  items=['I picked one word from my quote.', 'I told what that word shows.', 'I wrote 3 sentences about it.'],
  next='Next time, you’ll tie each body paragraph back to your claim.', todo='Zoom in on one word in the box.'),
 3: dict(title='My knot sentences', today='tie each body paragraph back to your claim',
  example='A knot is a last sentence that uses a key word from your claim. For example, my claim is: The third pig is wise. My knot is: Choosing bricks is what a wise pig would do. The word wise ties it back.',
  demo=dict(title='Sam ties his knots', doc='My claim: Annemarie shows real courage in Ch. 1.\nBody 1 ends: That is courage on a knife’s edge.', moves=[
    M('writer', 'none', 'Here’s my claim, made short. And here’s how my first body paragraph ends.'),
    M('guide', 'highlight', 'I like this ending. But a reader could forget what you’re trying to prove.', 'That is courage on a knife’s edge.'),
    M('writer', 'highlight', 'The key word in my claim is courage. I’ll use it in one more sentence.', 'real courage'),
    M('writer', 'type', 'And that is exactly why Annemarie’s actions in Chapter 1 show real courage, not just luck.', 'knife’s edge.', KNOT),
    M('guide', 'highlight', 'There’s your knot. The word courage is back, so I remember your claim.', 'not just luck'),
    M('writer', 'type', 'My second paragraph needs its own knot. Annemarie’s instinct to protect Kirsti is courage of the most everyday kind.', 'not just luck.', '\nBody 2 ends: Annemarie’s instinct to protect Kirsti is courage of the most everyday kind.')],
   end='Now it’s your turn. Write one knot for each body paragraph.',
   ask=ASK('What’s the key word in your claim?',
     ('Courage', 'Same as mine! Make sure your knot tells about your own paragraph.'),
     ('Loyalty', 'Good one. Use the word loyalty, or loyal, in each knot.'),
     ('A different word', 'Check your claim. Is that the word you’re trying to prove?'),
     ('I’m not sure yet', 'Read your claim again. Look for the word that names what your character shows.'))),
  guessH='Try it together: find the knot', guessSay='Read the claim. Then tap the last sentence that ties back to it.',
  guess=G('Claim: The tortoise is determined. Which last sentence is a knot?',
    ('Every slow step shows how determined the tortoise is.', True, 'Yes! It uses determined, the key word from the claim.'),
    ('The race was over before lunch.', False, 'That tells when the race ended. The key word, determined, isn’t there.'),
    ('The hare was a very fast runner.', False, 'That’s about the hare. The claim is about the tortoise.')),
  turnH='Your turn: tie your knots', turnSay='Find the key word in your claim. Then write.',
  carry=[('16.2', 'My claim'), B1, B2, ('18.1', 'My stretched SO-WHAT'), ('18.2', 'My zoom-in')], carryTitle='Your essay so far',
  items=['I found the key word in my claim.', 'I wrote one knot for each body paragraph.', 'Each knot uses my key word.'],
  next='Next time, you’ll put all five moves into one paragraph.', todo='Write a knot sentence for each body paragraph in the box.'),
 4: dict(title='My full body paragraph', today='put all 5 moves into one body paragraph',
  example='The 5 moves are reason, quote, zoom, stretch and knot. For example, I touch each sentence in my paragraph and name its move. If I never say zoom, I know what’s missing.',
  demo=dict(title='Sam rebuilds his paragraph', doc='Annemarie kept her voice steady. The book says she did. That was brave.', moves=[
    M('writer', 'none', 'This is my rough paragraph. It’s three short sentences. I’m going to rebuild it.'),
    M('writer', 'replace', 'First, the reason. I’ll say what it proves.', 'Annemarie kept her voice steady.', 'One reason Annemarie shows courage is that she kept her voice steady when the soldier questioned her.'),
    M('writer', 'replace', 'Next, the quote. I’ll use the narrator’s exact words.', 'The book says she did.', 'In Ch. 1, the narrator tells us “she answered politely.”'),
    M('guide', 'highlight', 'This part only names your idea. You have stronger moves now.', 'That was brave.'),
    M('writer', 'strike', 'Out it goes.', ' That was brave.'),
    M('writer', 'type', 'Now my zoom. Politely. The word politely tells you she chose how to act.', 'politely.”', ' Politely. Not loudly, not in a whisper. The word politely tells you she chose how to act.'),
    M('writer', 'type', 'Then my stretch. She was deciding, not reacting. That is courage on a knife’s edge.', 'chose how to act.', ' She was deciding, not reacting. That is courage on a knife’s edge.'),
    M('writer', 'type', 'And last, my knot, with the word courage.', 'knife’s edge.', KNOT),
    M('guide', 'highlight', 'Reason, quote, zoom, stretch, knot. All five are here, and each one helps the next.', 'One reason')],
   end='Now it’s your turn. Choose one body paragraph and rebuild it.',
   ask=ASK('Which move will be hardest for you?',
     ('The quote', 'Copy it exactly, word for word. Then check it against your book.'),
     ('The zoom', 'Look at the zoom-in you wrote before. You may be able to use it.'),
     ('The stretch or the knot', 'Start with what you wrote this week. Then change it to fit this paragraph.'),
     ('I’m not sure yet', 'Write the reason first. Then add one move at a time, in order.'))),
  guessH='Try it together: what’s missing?', guessSay='Read the paragraph. Name each move. Then tap the one that’s missing.',
  guess=G('One reason the tortoise is determined is that he never stopped. The story says he “plodded on.” The word plodded tells you he was slow but steady. That is why I call him determined. Which move is missing?',
    ('The stretch', True, 'Yes! Nothing tells what most racers would do, and there’s no picture at the end.'),
    ('The quote', False, 'Look for the quotation marks around “plodded on.” That’s the quote.'),
    ('The knot', False, 'The last sentence uses determined, the key word from the claim. That’s the knot.')),
  turnH='Your turn: write the whole paragraph', turnSay='Choose one body paragraph. Use what you wrote this week.',
  carry=[B1, B2, ('18.1', 'My stretched SO-WHAT'), ('18.2', 'My zoom-in'), ('18.3', 'My knot sentences')], carryTitle='Your essay so far', min=120,
  items=['My paragraph has all 5 moves.', 'My moves are in order: reason, quote, zoom, stretch, knot.', 'I checked my quote against the book.'],
  next='Next week, you’ll write your conclusion and publish your essay.', todo='Write one full body paragraph in the box.'),
}
