# Pieces shared by June’s films (weeks 1-6). Each returns the HTML of one thing on screen.
def GATE(shut):
    arm = 'M60 34H214M60 66H214M60 98H214M60 34L214 98' if shut else 'M60 34L104 14M60 66L104 46M60 98L104 78'
    return ('<svg width="280" height="136" viewBox="0 0 280 136"><rect y="122" width="280" height="10" rx="5" fill="#8FB573"/>'
            '<path d="%s" stroke="#A8743C" stroke-width="11" stroke-linecap="round" fill="none"/>'
            '<rect x="46" y="12" width="16" height="114" rx="5" fill="#7A4E24"/><rect x="214" y="12" width="16" height="114" rx="5" fill="#7A4E24"/></svg>' % arm)
def CARD(top, word, note, shut): return ('<div class="gate"><small>%s</small>%s<b>%s</b><span>%s</span></div>' % (top, GATE(shut), word, note))
LAB = lambda t: '<div class="lab">%s</div>' % t
TAG = lambda icon, w, kind: '<div class="note"><i>%s</i><b>%s</b><span>%s</span></div>' % (icon, w, kind)
FENCE = ('<svg width="130" height="100" viewBox="0 0 130 100" style="vertical-align:middle"><g fill="#B98046"><rect x="2" y="34" width="126" height="11" rx="4"/><rect x="2" y="64" width="126" height="11" rx="4"/></g>'
         '<g fill="#8A5A2B"><path d="M10 98V20l9-12 9 12v78zM42 98V20l9-12 9 12v78zM74 98V20l9-12 9 12v78zM106 98V20l9-12 9 12v78z"/></g></svg>')
try:
    import trim; [trim.EXTRA.setdefault(*x) for x in (('couldn', 'K UH D AH N'), ('choptank', 'CH AA P T AE NG K'), ('autofocus', 'AO T OW F OW K AH S'), ('prefixes', 'P R IY F IH K S IH Z'), ('annemarie', 'AE N AH M ER IY'), ('didn', 'D IH D AH N'), ('wasn', 'W AH Z AH N'), ('isn', 'IH Z AH N'))]   # a word the aligner lacks
except Exception: pass
ASK = lambda t: '<div class="ask">🤔 %s</div>' % t
SAY = lambda t: '<div class="say">%s</div>' % t
Q = lambda t: '<div class="quote q3">%s</div>' % t
STEP = lambda n, t: '<div class="step1"><i>%s</i>%s</div>' % (n, t)
HUGE = lambda t: '<div class="huge">%s</div>' % t
G = lambda t: '<span class="gold">%s</span>' % t
ROW = lambda w, t, no=False: '<div class="row2"><span class="tile%s">%s</span><span class="say">%s</span></div>' % (' m' if no else '', w, t)
def BIG(top, art, word, note): return '<div class="gate"><small>%s</small>%s<b>%s</b><span>%s</span></div>' % (top, art, word, note)
ICON = lambda e: '<i class="ico">%s</i>' % e
