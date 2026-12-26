"""Public domain art for the Mrs. Frisby weeks (Bethany, Dec 26 2026: use public domain art, no custom chapter pictures).
One work per lesson, from Wikimedia Commons; sources are in assets/plates/frisby-CREDITS.md. The builders add these to DATA.plate.
    python3 tools/frisby_plates.py 1 2      puts the pictures into finished weeks in place"""
import glob, io, json, re, sys
_ = {
 "1-1": ("Hoarfrost", "Camille Pissarro", "1873", "A man with a bundle of sticks walks past plowed fields covered in white frost."),
 "1-2": ("The Magpie", "Claude Monet", "1868–1869", "A black-and-white magpie sits on a wooden gate in a snowy yard. A magpie is a cousin of the crow."),
 "1-3": ("Plowing in the Nivernais", "Rosa Bonheur", "1849", "Teams of strong oxen pull plows through a field, turning over the brown soil."),
 "1-4": ("Wheatfield with Crows", "Vincent van Gogh", "1890", "Black crows fly over a bright yellow wheat field under a dark blue sky."),
 "2-1": ("Owl on a Bare Tree", "Caspar David Friedrich", "about 1834", "An owl sits on a bare, twisted tree against a cloudy evening sky."),
 "2-2": ("Rosebushes under the Trees", "Gustav Klimt", "about 1905", "Tall rosebushes covered in blossoms grow under a thick, leafy tree."),
 "2-3": ("Project for the Grande Galerie of the Louvre (detail)", "Hubert Robert", "1796", "A long hall with a curved ceiling. Light pours in through windows in the roof."),
 "2-4": ("The Bookworm", "Carl Spitzweg", "about 1850", "An old man stands on a tall library ladder, reading, with books in both hands and under his arm."),
 "3-1": ("A Market by Candlelight", "Petrus van Schendel", "19th century", "People shop at a market stall at night. A single bright lamp lights their faces."),
 "3-2": ("Louis Pasteur", "Albert Edelfelt", "1885", "A scientist in a laboratory holds up a glass jar and studies it closely."),
 "3-3": ("The Reading Lesson", "Jonathan Pratt", "19th century", "An older girl helps a small child read a book by a big stone fireplace."),
 "3-4": ("The Gust of Wind", "Jean-Baptiste-Camille Corot", "19th century", "A strong wind bends the trees over as people walk along a path."),
 "4-1": ("Wivenhoe Park, Essex", "John Constable", "1816", "A big country house stands behind trees, across a wide lawn and a lake."),
 "4-2": ("Traveling Tinkers", "William Shayer", "19th century", "Travelers rest with their horses and donkey beside a country road."),
 "4-3": ("Valley of the Yosemite", "Albert Bierstadt", "1864", "Golden light fills a quiet valley with high cliffs and a still river."),
 "4-4": ("The Goldfinch", "Carel Fabritius", "1654", "A small bird sits on its perch, held there by a thin chain."),
 "5-1": ("Starry Night", "Jean-François Millet", "about 1850–1865", "A dark country road under a sky full of stars."),
 "5-2": ("Stump Speaking", "George Caleb Bingham", "1853–1854", "A crowd gathers outdoors to listen to a man speak."),
 "5-3": ("The Brook in the Woods", "Worthington Whittredge", "about 1885–1886", "A quiet brook runs through a forest, with sunlight on the grass."),
 "5-4": ("The New Novel", "Winslow Homer", "1877", "A girl lies on her side in the grass, lost in a book."),
 "6-1": ("A Lady Writing", "Johannes Vermeer", "about 1665", "A woman at a desk looks up from the letter she is writing."),
 "6-2": ("Schoolgirl Doing Homework", "Albert Anker", "1879", "A girl with a braid writes carefully on a slate in her lap."),
 "6-3": ("Piles of French Novels", "Vincent van Gogh", "1887", "Stacks of yellow books cover a table."),
 "6-4": ("Grandfather Telling a Story", "Albert Anker", "1884", "Children sit close around their grandfather while he tells them a story."),
}
PLATES = {k: {"src": "plates/frisby-%s.jpg" % k, "alt": a, "credit": "%s, %s, %s. Public domain, via Wikimedia Commons." % (t, w, d)} for k, (t, w, d, a) in _.items()}
if __name__ == '__main__':
    for w in sys.argv[1:]:
        for d in '1234':
            P = PLATES[w + '-' + d]; jf = 'data/lesson-%s-%s.json' % (w, d); f, = glob.glob('lesson-%s-%s-*.html' % (w, d))
            D = json.load(io.open(jf, encoding='utf-8')); D['plate'] = P; t = json.dumps(D, ensure_ascii=False, indent=1) + '\n'
            io.open(jf, 'w', encoding='utf-8').write(t); s = io.open(f, encoding='utf-8', newline='').read()
            s, n = re.subn(r'(<script type="application/json" id="oao-data">\n).*?(</script>)', lambda m: m[1] + t + m[2], s, count=1, flags=re.S); assert n == 1
            io.open(f, 'w', encoding='utf-8', newline='').write(s); print(f, P['credit'])
