# Pieces for the films in weeks 14-19 (Gilbert, Matthew, Anne, Grete), on top of June's.
from june_parts import *
def SVG(w, h, body, scale=1): return '<svg width="%d" height="%d" viewBox="0 0 %d %d" style="border-radius:16px">%s</svg>' % (w * scale, h * scale, w, h, body)
WRAP = lambda x: '<div>%s</div>' % x
BUB = lambda e, t: '<div class="bub5"><i>%s</i><span>%s</span></div>' % (e, t)
ART = lambda x, top, word, note='': '<div class="gate"><small>%s</small>%s<b>%s</b><span>%s</span></div>' % (top, x, word, note)
TILES = lambda ws: '<div class="wrap4">%s</div>' % ''.join('<span class="tile">%s</span>' % w for w in ws)
BLANK = '<i class="bl"></i>'
FULL = lambda t: '<div class="say" style="flex-basis:100%%">%s</div>' % t
def BRIDGE(done, scale=1):
    """a wooden bridge in 4 spans; the first `done` are built, a lamp at the end of each"""
    b = '<rect width="640" height="230" fill="#DCEBFA"/><rect y="170" width="640" height="60" fill="#7FA9CF"/><path d="M0 120h70v110H0zM570 120h70v110h-70z" fill="#8FB573"/>'
    for i in range(4):
        x = 70 + i * 125
        if i < done:
            b += ''.join('<rect x="%d" y="112" width="27" height="13" rx="2" fill="#B98046" stroke="#7A4E24" stroke-width="2"/>' % (x + 1 + j * 31) for j in range(4))
            b += '<rect x="%d" y="125" width="9" height="75" fill="#7A4E24"/><rect x="%d" y="72" width="5" height="40" fill="#4A3520"/><circle cx="%d" cy="66" r="22" fill="#F6C453" opacity=".35"/><circle cx="%d" cy="66" r="10" fill="#F6C453"/>' % (x + 113, x + 116, x + 118, x + 118)
        else: b += '<rect x="%d" y="112" width="121" height="13" rx="3" fill="none" stroke="#7A4E24" stroke-width="2" stroke-dasharray="7 6"/>' % (x + 1)
    return WRAP(SVG(640, 230, b, scale))
DIP = [(420, 60), (545, 78), (530, 165), (410, 150), (310, 118), (225, 108), (130, 150)]
def STARS(lit, scale=1):
    b = '<rect width="640" height="230" fill="#142250"/>' + ''.join('<circle cx="%d" cy="%d" r="1.8" fill="#8FA3D9"/>' % ((i * 97) % 640, (i * 61) % 230) for i in range(40))
    order = [0, 1, 2, 3, 0] if lit >= 4 else []
    if order: b += '<polyline points="%s" fill="none" stroke="#6C82C4" stroke-width="3"/>' % ' '.join('%d,%d' % DIP[i] for i in order)
    if lit > 4: b += '<polyline points="%s" fill="none" stroke="#6C82C4" stroke-width="3"/>' % ' '.join('%d,%d' % p for p in DIP[3:lit])
    for i, (x, y) in enumerate(DIP):
        b += ('<circle cx="%d" cy="%d" r="19" fill="#FFE08A" opacity=".3"/><circle cx="%d" cy="%d" r="9" fill="#FFE9A8"/>' % (x, y, x, y)) if i < lit else '<circle cx="%d" cy="%d" r="6" fill="none" stroke="#8FA3D9" stroke-width="2"/>' % (x, y)
    return WRAP(SVG(640, 230, b, scale))
def SEA(beam, win):
    b = '<rect width="640" height="230" fill="#1B2B5E"/><rect y="150" width="640" height="80" fill="#24477F"/><path d="M430 150q100-55 210-40v40z" fill="#2F3F39"/>'
    if beam: b += '<path d="M66 62L470 96v46z" fill="#FFE08A" opacity=".45"/>'
    b += '<path d="M40 150l10-80h26l10 80z" fill="#F4EEE0"/><rect x="46" y="50" width="34" height="22" rx="4" fill="#C7452C"/><circle cx="63" cy="61" r="8" fill="#FFE9A8"/>'
    for i in range(3):
        x = 480 + i * 50; b += '<path d="M%d 150v-26l18-15 18 15v26z" fill="#6B4630"/><rect x="%d" y="126" width="14" height="13" fill="%s"/>' % (x, x + 11, '#FFD35C' if i < win else '#2A1E18')
    return WRAP(SVG(640, 230, b))
def PATH(n):
    b = '<rect width="640" height="230" fill="#101B3D"/><path d="M0 150q160-30 320 0t320-10v90H0z" fill="#1C3327"/><path d="M470 128q90-18 170-6v26q-90 6-170-4z" fill="#2B4C86"/>'
    P = [(60, 205), (150, 188), (240, 178), (330, 166), (415, 152), (485, 140)]
    return WRAP(SVG(640, 230, b + ''.join('<ellipse cx="%d" cy="%d" rx="%d" ry="9" fill="%s"/>' % (x, y, 34 - i * 3, '#F6D98A' if i < n else '#29473A') for i, (x, y) in enumerate(P))))
def WINDOWS(lit):
    b = '<rect width="640" height="230" fill="#1A2550"/>'
    for i in range(5):
        x = 18 + i * 124; on = i < lit
        b += '<path d="M%d 230V70l54-42 54 42v160z" fill="%s"/><rect x="%d" y="96" width="52" height="72" rx="4" fill="%s" stroke="#EADFC8" stroke-width="5"/>' % (x, ['#A2543C', '#C08A3E', '#5E7F8C', '#8C5A6B', '#7A8C4E'][i], x + 28, '#FFD98A' if on else '#20284A')
        if on: b += '<rect x="%d" y="138" width="8" height="26" fill="#FFF8E6"/><path d="M%d 116c7 10 7 16 0 21c-7-5-7-11 0-21z" fill="#F08A24"/>' % (x + 50, x + 54)
    return WRAP(SVG(640, 230, b))
CARS = lambda ws: '<div class="cars"><i>🚂</i>%s</div>' % ''.join('<b>%s</b>' % w for w in ws)
MENU = '<div class="menu"><span>✍️ Write two sentences</span><span>📖 Find a word</span><span>🔤 Use the word parts</span><span class="hw tch">💬 Teach it</span><span>📝 Use two at once</span></div>'
