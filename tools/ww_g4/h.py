"""Shared helpers for the ww specs."""
def M(who, act, say, find=None, text=None):
    d = dict(who=who, act=act, say=say)
    if find is not None: d['find'] = find
    if text is not None: d['text'] = text
    return d
def W(act, say, find=None, text=None): return M('writer', act, say, find, text)
def T(act, say, find=None, text=None): return M('guide', act, say, find, text)
def ASK(q, *o): return dict(who='writer', q=q, opts=[dict(t=t, reply=r) for t, r in o])
def G(q, *o): return dict(q=q, opts=[dict(t=t, ok=ok, why=w) for t, ok, w in o])
def D(title, today, example, demoH, doc, moves, end, ask, guessH, guessSay, guess, turnH, turnSay, carry, carryTitle, items, next, todo, **kw):
    return dict(title=title, today=today, example=example, demo=dict(title=demoH, doc=doc, moves=moves, end=end, ask=ask), guessH=guessH, guessSay=guessSay,
                guess=guess, turnH=turnH, turnSay=turnSay, carry=carry, carryTitle=carryTitle, items=items, next=next, todo=todo, **kw)
GRETE = dict(guide=dict(name='Grete'), writer=dict(name='Sam'))
MARCUS = dict(guide=dict(name='Marcus', male=True, pitch=0.85), writer=dict(name='Sam'))
def _g(name, **k): return dict(guide=dict(name=name, **k), writer=dict(name='Sam'))
RACHEL = _g('Mrs. Lynde'); MARILLA = _g('Marilla', pitch=0.9); ANNE = _g('Anne', pitch=1.15); DIANA = _g('Diana', pitch=1.1); JOSEPHINE = _g('Miss Barry', pitch=0.85)
MATTHEW = _g('Matthew', male=True, pitch=0.8); GILBERT = _g('Gilbert', male=True, pitch=1.05); STACY = _g('Miss Stacy')
NELL = dict(guide=dict(name='Nell'), writer=dict(name='Sam'))
OPTI = dict(guide=dict(name='Opti', male=True, pitch=1.05), writer=dict(name='Sam'))
GLASSES = ['capital', 'endmark', 'i', 'andthen']
