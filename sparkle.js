/* ══════════════════════════════════════════════════════════════
   OAO SPARKLE — Phase 1, demo build (inlined)
   Everything below lifts out verbatim into
   assets/oao-sparkle.js when the shared-script architecture (§1)
   goes in. Nothing above this block was modified except the
   <script type="application/json" id="oao-lesson"> declaration.
   ══════════════════════════════════════════════════════════════ */
(function () {
"use strict";

/* ── §1 storage layer ──────────────────────────────────────── */
var Sparkle = {
  get: function (k, dflt) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : (dflt === undefined ? null : dflt); }
    catch (e) { return dflt === undefined ? null : dflt; }
  },
  set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
window.Sparkle = Sparkle;

var REDUCED = false;
try { REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

/* ── §1 lesson declaration ─────────────────────────────────── */
var LESSON = { grade: 4, subject: 'ela', book: 'anne', week: 7, day: 1 };
try {
  var decl = document.getElementById('oao-lesson');
  if (decl) LESSON = JSON.parse(decl.textContent);
} catch (e) {}
var LID = LESSON.week + '.' + LESSON.day;

/* ── §1.2 course map ───────────────────────────────────────── */
var COURSE = [
  { id:'frisby',  title:'Mrs. Frisby and the Rats of NIMH', weeks:[1,5],   place:'the Fitzgibbon farm' },
  { id:'writing', title:"Writer's Workshop",                weeks:[6,6],   place:null, kind:'workshop' },
  { id:'anne',    title:'Anne of Green Gables',             weeks:[7,14],  place:'Prince Edward Island' },
  { id:'bridge',  title:'Bridge to Number the Stars',       weeks:[15,15], place:'Denmark, 1943', kind:'bridge' },
  { id:'nts',     title:'Number the Stars',                 weeks:[16,19], place:'Copenhagen' },
  { id:'ft',      title:'Freedom Train',                    weeks:[20,25], place:'Maryland to Canada' },
  { id:'pc',      title:'Prince Caspian',                   weeks:[26,30], place:'Narnia' },
  { id:'synth',   title:'Synthesis',                        weeks:[31,32], place:null, kind:'synthesis' }
];
/* The shelf holds the five novels only. The student's own writing is
   not a book on the shelf — it lives on the map, at Writer's Workshop
   and again at Journey's End. */
var SHELF = [
  { id:'frisby', short:'Mrs. Frisby' },
  { id:'anne',   short:'Anne of Green Gables', gold:true },
  { id:'nts',    short:'Number the Stars' },
  { id:'ft',     short:'Freedom Train' },
  { id:'pc',     short:'Prince Caspian' }
];

/* ══════════════════════════════════════════════════════════════
   ART — the ONLY place image files are named.
   Drop Bethany's files in and every use of them updates at once.
   Anything left as '' falls back to the drawn version, so the
   lesson is never broken by a missing or slow image.
   `base` is prepended to any path that isn't already absolute.
   ══════════════════════════════════════════════════════════════ */
var ART = {
  /* ── PRODUCTION ─────────────────────────────────────────────
     When the assets are pushed to the repo, delete the embedded
     data URIs below and use these instead:

       base: 'https://optimaondemand.github.io/optima-4th-ela/assets/',
       covers: { frisby:'covers/frisby.jpg', anne:'covers/anne.jpg',
                 nts:'covers/nts.jpg', ft:'covers/ft.jpg',
                 pc:'covers/pc.jpg', mywriting:'covers/mywriting.svg' },
       companions: { optima:'companions/owl.png' }

     The demo embeds them so the file works by double-click with
     no server and no deploy.
     ──────────────────────────────────────────────────────────── */
  /* Every image is a PATH, never an embedded data: URI.

     This is deliberate and it is about the child's connection, not
     tidiness. Baked into the page, this art is ~2 MB that cannot be
     cached between lessons, so a student re-downloads the identical
     map and ornaments on all 129 of them — roughly 250 MB over a year.
     Referenced, the browser fetches each file once in week 7 and every
     later lesson is instant.

     The cost of the choice: a lesson only works served from the repo
     or Pages, not opened as a loose file off a desktop. That is the
     accepted trade. Do not inline something to make one file portable. */
  base: 'assets/',

  /* §2.2 the year map. Bethany's painted board — the spaces are part
     of the picture, so their coordinates were measured off the file
     (BOARD_SPACES below) and the progress layer is drawn on top. */
  board: { src: 'maps/year-board.jpg' },

  covers: {
    frisby:    'covers/frisby.jpg',
    anne:      'covers/anne.jpg',
    nts:       'covers/nts.jpg',
    ft:        'covers/ft.jpg',
    pc:        'covers/pc.jpg',
    mywriting: 'covers/mywriting.svg'
  },

  /* per-world art. `terrain` paints that stretch of the map and is
     feathered into its neighbours so the map stays one picture;
     `landmark` is the object that stands beside the road. Either
     can be left '' and the drawn version is used instead. */
  worlds: {
    frisby:  { terrain:'', landmark:'' },
    writing: { terrain:'', landmark:'' },
    anne:    { terrain:'', landmark:'' },
    bridge:  { terrain:'', landmark:'' },
    nts:     { terrain:'', landmark:'' },
    ft:      { terrain:'', landmark:'' },
    pc:      { terrain:'', landmark:'' },
    synth:   { terrain:'', landmark:'' }
  },

  /* The chapter illustration — one per lesson, printed under the quote
     the way a chapter heading sits on the page of a good children's
     book. No caption: the chapter quote above it is the only words.

     Not listed here, because it is not one file: the path is built
     from the lesson's own book and chapters by plateSrc() below. */
  plate: { src: '' },

  /* Two sizes of one mark. `scholar` is the full wreathed seal for the
     published page; `mark` is the wax disc alone, because at 46px on
     the year map the laurel closes into a smudge and the disc inside
     it is all that survives. */
  seals: {
    scholar: 'seals/scholar.png',
    mark:    'seals/scholar-mark.png'
  },

  /* Writer's Workshop headpieces, one per genre arc. */
  banners: {
    narrative:'banners/narrative.png', fiction: 'banners/fiction.png',
    opinion:  'banners/opinion.png',   research:'banners/research.png',
    analysis: 'banners/analysis.png',  yearend: 'banners/yearend.png'
  },

  /* pen-and-ink spot ornaments. Used sparingly and always decoratively —
     none of them carries meaning, so all are aria-hidden / CSS-only.
     The set is closed; eight is enough that the rotation does not show. */
  ornaments: {
    divider: 'ornaments/divider.png',
    corner:  'ornaments/corner.png',
    quill:   'ornaments/quill.png',
    blossom: 'ornaments/blossom.png',
    books:   'ornaments/books.png',
    letter:  'ornaments/letter.png',
    sprig:   'ornaments/sprig.png',
    divider2:'ornaments/divider-books.png'
  },

  companions: { optima: 'companions/owl.png' }
};

/* The chapter plate's filename, built from the lesson declaration:
     book 'anne' + chapters 'Ch. 3 & 4'  ->  plates/anne-ch3-4.png
     book 'anne' + chapters 'Ch. 1'      ->  plates/anne-ch1.png
   .png always. If the file is not there the plate simply does not
   render, and it appears the moment the file lands — no rebuild. */
function plateSrc() {
  if (ART.plate && ART.plate.src) return artURL(ART.plate.src);   /* override */
  /* a lesson with no chapter numbers (the bridge week) names its own
     picture in DATA.plate = { src, alt, credit } — a historical photo
     rather than a painted plate, so it carries its own credit line */
  if (DATA.plate && DATA.plate.src) return artURL(DATA.plate.src);
  var nums = String(LESSON.chapters || '').match(/\d+/g);
  if (!nums || !nums.length || !LESSON.book) return '';
  return artURL('plates/' + LESSON.book + '-ch' + nums.join('-') + '.png');
}
window.OAO_ART = ART;   /* exposed so art can be swapped without touching code */
/* after changing OAO_ART, call this to repaint everything that uses it */
window.OAO_refreshArt = function () {
  try { drawShelf(); } catch (e) {}
  try { if (document.getElementById('spkMap')) drawMap(); } catch (e) {}
};
/* the companions we have art for, in picker order */
function companionKeys() {
  return Object.keys(ART.companions).filter(function (k) { return !!artURL(ART.companions[k]); });
}
function defaultCompanion() { return companionKeys()[0] || 'tawny'; }
/* a profile saved by an earlier build may name a companion we no longer
   have art for — resolve it to one we do */
function resolveCompanion(key) {
  if (key && artURL(ART.companions[key])) return key;
  return companionKeys().length ? defaultCompanion() : (key || 'tawny');
}
function artURL(pathish) {
  if (!pathish) return '';
  return /^(https?:|data:|\/)/.test(pathish) ? pathish : (ART.base + pathish);
}

/* ── owl copy (§2.4) ───────────────────────────────────────── */
var OWL = {
  correct: ['Well spotted.', "That's the one.", 'Just so.', 'Good eye.'],
  complete: 'Well read',
  stuck: "Let's look at it together."
};
var owlCorrectIdx = 0;
window.__spkOwlDrawn = function (k, n) { return owlDrawn(k, n); };
/* inside an <svg> an <img> is invalid — use <image> there */
function owlMarkSVG(key, size) {
  key = resolveCompanion(key);
  var img = artURL(ART.companions[key]);
  /* stand the owl on the road: anchor the art to the bottom of its box */
  if (img) return '<image href="' + img + '" x="0" y="0" width="' + size + '" height="' + size +
                  '" preserveAspectRatio="xMidYMax meet"/>';
  return owlDrawn(key, size);
}

/* ── owl plumages (§2.5) ───────────────────────────────────── */
var PLUMAGE = {
  barn:        { label:'Barn',        body:'#D9B98C', face:'#FBF4E7', tuft:'#C29A68' },
  snowy:       { label:'Snowy',       body:'#EDF2FA', face:'#FFFFFF', tuft:'#CBD8EA' },
  greathorned: { label:'Great Horned',body:'#8A6A4B', face:'#E4CBA8', tuft:'#5E452E' },
  tawny:       { label:'Tawny',       body:'#B87333', face:'#EBD3A8', tuft:'#8A5220' }
};
function owlSVG(key, size) {
  key = resolveCompanion(key);
  size = size || 44;
  var img = artURL(ART.companions[key]);
  if (img) {
    /* portrait artwork: give it a height and let the width follow, or
       a square box squashes the bird */
    return '<img class="spk-companion-img" src="' + img + '" height="' + size +
           '" alt="" onerror="this.outerHTML=window.__spkOwlDrawn(\'' + key + '\',' + size + ')" />';
  }
  return owlDrawn(key, size);
}
function owlDrawn(key, size) {
  var p = PLUMAGE[key] || PLUMAGE.tawny; size = size || 44;
  return '<svg viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true">' +
    '<circle cx="32" cy="32" r="31" fill="' + p.body + '"/>' +
    '<path d="M12 18 L20 6 L26 17 Z" fill="' + p.tuft + '"/>' +
    '<path d="M52 18 L44 6 L38 17 Z" fill="' + p.tuft + '"/>' +
    '<ellipse cx="23" cy="30" rx="10" ry="11" fill="' + p.face + '"/>' +
    '<ellipse cx="41" cy="30" rx="10" ry="11" fill="' + p.face + '"/>' +
    '<circle cx="23" cy="30" r="4.6" fill="#0E1C42"/>' +
    '<circle cx="41" cy="30" r="4.6" fill="#0E1C42"/>' +
    '<circle cx="24.6" cy="28.4" r="1.5" fill="#fff"/>' +
    '<circle cx="42.6" cy="28.4" r="1.5" fill="#fff"/>' +
    '<path d="M32 33 L28 39 L36 39 Z" fill="#C7922C"/>' +
    '<path d="M22 46 Q32 54 42 46" stroke="' + p.tuft + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '</svg>';
}

/* ══════════════════════════════════════════════════════════════
   LESSON CONTENT (§3) — the authored data this lesson's
   sparkle features read. In the full build this lives in the
   HTML as data-* attributes; kept here so the demo file is
   readable in one place.
   ══════════════════════════════════════════════════════════════ */
/* ── §1.3 the lesson's own content ──────────────────────────────
   DATA is PER LESSON and lives in the lesson file, not here.

   This was the rollout's worst bug: DATA used to be ~98 lines of
   lesson 7.1 written into this layer. Every sparkled lesson in the
   year would have shown Mrs. Rachel's sentence, chapter one's hint
   ladders and a connector about closing Mrs. Frisby — on lesson 12.3,
   on lesson 20.1, everywhere. The layer rendered beautifully and said
   the wrong thing, which is the worst failure mode available.

   So it is a second JSON block in the lesson's own <head>, written by
   tools/inject.py:

     <script type="application/json" id="oao-data"> { ... } </script>

   Everything in it is optional. A missing key costs exactly its own
   feature — no DOL choice, no hint ladder, no copia card — and never
   somebody else's lesson content. An EMPTY DATA is a valid lesson.

   There is no `poem` key. The By Heart card belongs to
   assets/js/oao-sparkle.js. */
var DATA = {};
try {
  var dataEl = document.getElementById('oao-data');
  if (dataEl) DATA = JSON.parse(dataEl.textContent) || {};
} catch (e) {
  if (window.console && console.warn) console.warn('[sparkle] DATA did not parse:', e);
}
window.OAO_DATA = DATA;

/* ══════════════════════════════════════════════════════════════
   THE WRITING PROJECT
   Writing runs the whole year in six genre arcs (see the scope &
   sequence). A lesson used to name only the day's step — "Week 7 ·
   VOICE" — so a student never learned what they were building. Each
   Workshop card now says the genre, what it means, and when it is
   published.
   ══════════════════════════════════════════════════════════════ */
var WRITING_ARCS = [
  { weeks:[1,6],   name:'a personal narrative',    gloss:'a true story from your own life' },
  { weeks:[7,14],  name:'a realistic fiction story', gloss:'a made-up story that could really happen' },
  { weeks:[15,19], name:'an opinion essay',        gloss:'writing where you say what you think and give reasons' },
  { weeks:[20,25], name:'a research report',       gloss:'writing that answers a real question with facts you gather' },
  { weeks:[26,30], name:'a literary analysis',     gloss:'writing that explains what a book means and how you know' },
  { weeks:[31,32], name:'your year-end project',   gloss:'comparing the books you have read this year' }
];
function titleCase(str) {
  return str.replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
}
function writingArc(week) {
  for (var i = 0; i < WRITING_ARCS.length; i++) {
    var a = WRITING_ARCS[i];
    if (week >= a.weeks[0] && week <= a.weeks[1]) return a;
  }
  return null;
}

/* Every Workshop entry is mirrored into one shared place so the next
   day's lesson can read it. The lesson's own autoSave is keyed to
   _lessonKey (which comes from document.title), so Monday's writing
   is saved but invisible on Tuesday — which defeats a project that
   is supposed to build day by day. */
function writingSaveEntry(text) {
  var all = Sparkle.get('oao.g4ela.writing', {});
  if (!text || !text.trim()) { delete all[LID]; }
  else { all[LID] = { text: text, at: new Date().toISOString(), focus: DATA.writingFocus || '' }; }
  Sparkle.set('oao.g4ela.writing', all);
}
function writingEarlierEntries() {
  var all = Sparkle.get('oao.g4ela.writing', {});
  var arc = writingArc(LESSON.week); if (!arc) return [];
  return Object.keys(all).map(function (k) {
    var p = k.split('.');
    return { id: k, week: +p[0], day: +p[1], entry: all[k] };
  }).filter(function (e) {
    return e.week >= arc.weeks[0] && e.week <= arc.weeks[1] &&
           (e.week < LESSON.week || (e.week === LESSON.week && e.day < LESSON.day));
  }).sort(function (a, b) { return a.week - b.week || a.day - b.day; });
}

function buildWritingProject() {
  var box = document.getElementById('journal-writing'); if (!box) return;
  var card = box.closest('.activity'); if (!card) return;
  var body = card.querySelector('.activity-body'); if (!body) return;
  var arc = writingArc(LESSON.week); if (!arc) return;
  var step = LESSON.week - arc.weeks[0] + 1;
  var of = arc.weeks[1] - arc.weeks[0] + 1;

  /* the headpiece for this genre, above everything else in the card.
     Six arcs, six pictures — the Workshop used to look identical in
     every week of the year. Decorative only; the goal card below
     still says the genre in words. */
  var ARC_ART = ['narrative', 'fiction', 'opinion', 'research', 'analysis', 'yearend'];
  var arcKey = ARC_ART[WRITING_ARCS.indexOf(arc)];
  var headSrc = artURL((ART.banners || {})[arcKey]);
  if (headSrc) {
    var head = document.createElement('div');
    head.className = 'spk-arc-head';
    head.setAttribute('aria-hidden', 'true');
    var hi = document.createElement('img');
    hi.src = headSrc; hi.alt = ''; hi.loading = 'lazy';
    hi.onerror = function () { head.remove(); };
    head.appendChild(hi);
    body.insertBefore(head, body.firstChild);
  }

  /* the goal banner — first thing in the card */
  var goal = document.createElement('div');
  goal.className = 'spk-goal';
  goal.innerHTML =
    '<div class="spk-goal-label">What you are writing</div>' +
    '<div class="spk-goal-title">' + arc.name.charAt(0).toUpperCase() + arc.name.slice(1) + '</div>' +
    '<div class="spk-goal-gloss">' + arc.gloss + '</div>' +
    '<div class="spk-goal-meta">Week ' + step + ' of ' + of + ' \u00b7 you finish it and publish it in Week ' +
      arc.weeks[1] + '</div>' +
    '<div class="spk-keep">' +
      '<div class="spk-keep-title">Keep your writing in one place</div>' +
      '<p>Make one document just for this project and call it <b>My ' +
      titleCase(arc.name.replace(/^an? /, '').replace(/^your /, '')) +
      '</b> \u2014 a Google Doc or a Word file. ' +
      'Every day: write in the box below, then <b>copy it into your own document</b>. ' +
      'That way your whole ' + (/report/i.test(arc.name) ? 'report' : /essay|analysis/i.test(arc.name) ? 'essay' : /project/i.test(arc.name) ? 'project' : 'story') + ' is in one place and nothing gets lost.</p>' +
    '</div>';
  var firstReal = document.querySelector('.spk-arc-head');
  if (firstReal && firstReal.parentNode === body) body.insertBefore(goal, firstReal.nextSibling);
  else body.insertBefore(goal, body.firstChild);

  /* what they wrote on the earlier days of this project */
  var earlier = writingEarlierEntries();
  if (earlier.length) {
    var box2 = document.createElement('details');
    box2.className = 'spk-earlier';
    var items = earlier.map(function (e) {
      var d = document.createElement('div');
      d.className = 'spk-earlier-item';
      var h = document.createElement('div');
      h.className = 'spk-earlier-when';
      h.textContent = 'Lesson ' + e.id + (e.entry.focus ? ' \u00b7 ' + e.entry.focus : '');
      var t = document.createElement('p');
      t.className = 'spk-earlier-text'; t.textContent = e.entry.text;   /* student text: never innerHTML */
      d.appendChild(h); d.appendChild(t);
      return d;
    });
    var sum = document.createElement('summary');
    sum.textContent = 'What you wrote on this project before (' + earlier.length + ')';
    var caveat = document.createElement('p');
    caveat.className = 'spk-earlier-caveat';
    caveat.textContent = 'This only remembers work done on this computer. Your own document is the ' +
      'copy that always has everything.';
    box2.appendChild(sum);
    box2.appendChild(caveat);
    items.forEach(function (d) { box2.appendChild(d); });

    var last = earlier[earlier.length - 1];
    var carry = document.createElement('button');
    carry.type = 'button'; carry.className = 'spk-mini-btn';
    carry.textContent = 'Put my last writing in the box below';
    carry.onclick = function () {
      if (box.value.trim()) { carry.textContent = 'Your box already has writing in it'; return; }
      box.value = last.entry.text;
      box.dispatchEvent(new Event('input', { bubbles: true }));
      carry.textContent = 'Copied \u2014 keep building on it';
      carry.disabled = true; carry.style.opacity = '.6';
    };
    box2.appendChild(carry);
    body.insertBefore(box2, goal.nextSibling);
  }

  /* a one-tap copy, so "put it in your own document" is easy to obey */
  var tools = document.createElement('div');
  tools.className = 'spk-write-tools';
  var copy = document.createElement('button');
  copy.type = 'button'; copy.className = 'spk-btn spk-copy-writing';
  copy.textContent = 'Copy today\u2019s writing';
  var note = document.createElement('span');
  note.className = 'spk-write-note';
  note.textContent = 'Then paste it into your own document.';
  copy.onclick = function () {
    var text = box.value;
    if (!text.trim()) { note.textContent = 'Write something first, then copy it.'; return; }
    function done() {
      copy.textContent = 'Copied \u2014 now paste it in your document';
      note.textContent = 'Your document is the one that always has your whole story.';
      setTimeout(function () { copy.textContent = 'Copy today\u2019s writing'; }, 4000);
    }
    try {
      navigator.clipboard.writeText(text).then(done, function () { box.select(); document.execCommand('copy'); done(); });
    } catch (e) { box.select(); document.execCommand('copy'); done(); }
  };
  tools.appendChild(copy); tools.appendChild(note);
  box.parentNode.insertBefore(tools, box.nextSibling);

  /* mirror every keystroke into the shared store */
  box.addEventListener('input', function () { writingSaveEntry(box.value); });
  if (box.value.trim()) writingSaveEntry(box.value);
}

/* ══════════════════════════════════════════════════════════════
   §2.1  PROFILE + GREETING
   ══════════════════════════════════════════════════════════════ */
function profile() { return Sparkle.get('oao.profile', null); }
function storageWorks() {
  try { var k = 'oao.__probe'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; }
  catch (e) { return false; }
}

/* ══════════════════════════════════════════════════════════════
   NAME CHECK
   Two lists, because one cannot do both jobs:
     STRONG — matched anywhere in the name. These strings do not
              occur inside real first names.
     WHOLE  — matched only as a whole word. "ass" and "hell" sit
              inside Cassandra and Hellen, so a substring match
              would turn away real children by name.
   Leetspeak is folded first (4>a, 3>e, 1>i, 0>o, $>s) and repeated
   letters collapsed, so "sh1t" and "fuuuuck" are caught too.
   A starter list, not a guarantee — worth swapping for a maintained
   one before the course ships.
   ══════════════════════════════════════════════════════════════ */
var NAME_STRONG = [
  'fuck','shit','bitch','cunt','whore','slut','wank','bollock','bastard',
  'penis','vagina','boob','anus','turd','scrotum','testicle',
  'nigg','fagg','retard','kike','chink','tranny',
  'porn','rape','nazi','hitler'
];
var NAME_WHOLE = [
  'ass','arse','hell','damn','crap','piss','poop','pee','fart','butt','bum',
  'dick','cock','prick','knob','willy','tit','sex','kill',
  'dumb','stupid','idiot','loser','ugly','fatso','poopy','poopyhead'
];
function nameFold(v) {
  return String(v).toLowerCase()
    .replace(/[4@]/g, 'a').replace(/3/g, 'e').replace(/[1!|]/g, 'i')
    .replace(/0/g, 'o').replace(/[$5]/g, 's').replace(/7/g, 't')
    .replace(/[^a-z ]+/g, ' ')
    .replace(/(.)\1+/g, '$1')
    .replace(/\s+/g, ' ').trim();
}
var _STRONG_F = null, _WHOLE_F = null;
function nameProblem(raw) {
  if (!_STRONG_F) {
    _STRONG_F = NAME_STRONG.map(nameFold);
    _WHOLE_F  = NAME_WHOLE.map(nameFold);
  }
  var name = String(raw || '').trim();
  if (!name) return 'Type your first name.';
  if (name.replace(/[^A-Za-z]/g, '').length < 2) return 'That is a bit short \u2014 what do people call you?';
  var folded = nameFold(name);
  if (!folded) return 'Use letters for your name.';
  var i;
  for (i = 0; i < NAME_STRONG.length; i++) {
    if (_STRONG_F[i] && folded.indexOf(_STRONG_F[i]) !== -1) return 'block';
  }
  /* "F U C K" — letters spaced out. Check the de-spaced form too, but
     only against entries of 4+ folded characters: shorter ones would
     start matching across the join in ordinary two-part names. */
  var squashed = folded.replace(/ /g, '');
  for (i = 0; i < _STRONG_F.length; i++) {
    if (_STRONG_F[i].length >= 4 && squashed.indexOf(_STRONG_F[i]) !== -1) return 'block';
  }
  var words = folded.split(' ');
  for (i = 0; i < words.length; i++) {
    if (_WHOLE_F.indexOf(words[i]) !== -1) return 'block';
  }
  return null;
}
/* the map title is built by string concatenation into innerHTML */
function esc(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* returns [before-the-name, after-the-name] so the name itself can
   be set apart. Never innerHTML — the name is always textContent. */
function greetingParts(p) {
  var prog = Sparkle.get('oao.g4ela.progress', {});
  var me = prog[LID];
  if (LESSON.day === 'fluency') return ['Time to read aloud, ', '.'];
  if (me && me.tabs && me.tabs.length > 1) return ['Picking up where you left off, ', '.'];
  if (LESSON.day === 1) return ['Welcome back, ', '. A new week \u2014 and a new chapter.'];
  var prev = LESSON.week + '.' + (LESSON.day - 1);
  if (prog[prev] && prog[prev].done) return ['Welcome back, ', '. Last time you finished Lesson ' + prev + '.'];
  return ['Welcome back, ', '.'];
}

function renderGreeting() {
  var p = profile(); if (!p) return;
  var panel = document.getElementById('tab-warmup'); if (!panel) return;
  var line = document.getElementById('spkGreet');
  if (!line) {
    line = document.createElement('section');
    line.className = 'spk-open'; line.id = 'spkGreet';
    line.innerHTML =
      '<div class="spk-open-head">' +
        '<span class="spk-open-owl" id="spkGreetOwl"></span>' +
        '<h2 class="spk-open-greet"><span id="spkGreetA"></span>' +
        '<b class="spk-greet-name" id="spkGreetName"></b>' +
        '<span id="spkGreetB"></span>' +
        '<button type="button" class="spk-greet-edit" title="Fix the spelling of my name">\u270E</button></h2>' +
      '</div>' +
      '<p class="spk-open-say" id="spkOpenSay"></p>';
    line.querySelector('.spk-greet-edit').onclick = function () { showProfileCard(true); };
    panel.insertBefore(line, panel.firstChild);
  }
  var parts = greetingParts(p);
  document.getElementById('spkGreetA').textContent = parts[0];
  document.getElementById('spkGreetName').textContent = p.name;   /* never innerHTML */
  document.getElementById('spkGreetB').textContent = parts[1];
  document.getElementById('spkGreetOwl').innerHTML = owlSVG(p.owl, 52);
  var say = document.getElementById('spkOpenSay');
  if (DATA.connector) say.textContent = DATA.connector;
  else say.remove();
  try { buildMedia(); } catch (e) {}
  dividerAfterOpening();
}

/* The header logo is the Optima mark and is never replaced. The
   student's chosen companion appears on the map and on the profile
   card only. */

function showProfileCard(isEdit) {
  if (document.getElementById('spkProfileCard')) return;
  var anchor = document.getElementById('introSection');
  if (!anchor) return;
  var p = profile() || { name: '', owl: defaultCompanion() };
  var card = document.createElement('div');
  card.className = 'spk-profile-card'; card.id = 'spkProfileCard';
  var keys = companionKeys();
  var pickable = keys.length > 1 ? keys : [];
  var owls = pickable.map(function (k) {
    return '<button type="button" class="spk-owl-pick' + (p.owl === k ? ' sel' : '') +
      '" data-owl="' + k + '">' + owlSVG(k, 44) +
      '<span>' + ((PLUMAGE[k] && PLUMAGE[k].label) || k) + '</span></button>';
  }).join('');
  card.innerHTML =
    '<h3>' + (isEdit ? 'Fix your name' : 'Before we begin: what should ' + (LESSON.book === 'anne' ? 'Anne' : 'we') + ' call you?') + '</h3>' +
    '<p class="spk-sub">Just your first name. It stays on this computer — nobody else sees it.</p>' +
    '<div class="spk-name-row">' +
      '<input class="spk-name-input" id="spkNameInput" maxlength="24" autocomplete="off" placeholder="Your name" />' +
      '<button class="spk-btn" id="spkBegin" type="button">' + (isEdit ? 'Save' : 'Begin') + '</button>' +
    '</div>' +
    (pickable.length
      ? '<div class="spk-owl-label">Which owl will read with you?</div>' +
        '<div class="spk-owl-row" id="spkOwlRow">' + owls + '</div>'
      : '<div class="spk-companion-solo">' + owlSVG(defaultCompanion(), 62) +
        '<span>This is Opti, the owl who reads along with you. You\u2019ll see him on the Reading Road.</span></div>');
  anchor.parentNode.insertBefore(card, anchor);

  var input = card.querySelector('#spkNameInput');
  input.value = p.name || '';
  var chosen = p.owl || defaultCompanion();
  card.querySelectorAll('.spk-owl-pick').forEach(function (b) {
    b.onclick = function () {
      chosen = b.getAttribute('data-owl');
      card.querySelectorAll('.spk-owl-pick').forEach(function (x) { x.classList.remove('sel'); });
      b.classList.add('sel');
    };
  });
  var begin = card.querySelector('#spkBegin');
  function clean(v) { return (v || '').replace(/[^A-Za-z \-']/g, '').trim().slice(0, 24); }
  function sync() { begin.disabled = clean(input.value).length === 0; }
  input.addEventListener('input', sync); sync();
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !begin.disabled) begin.click(); });
  var warn = document.createElement('div');
  warn.className = 'spk-name-warn'; warn.style.display = 'none';
  card.querySelector('.spk-name-row').insertAdjacentElement('afterend', warn);
  input.addEventListener('input', function () { warn.style.display = 'none'; });

  begin.onclick = function () {
    var name = clean(input.value);
    /* test what they typed AND what we keep — clean() strips digits,
       which is the whole trick behind "sh1t" and "n1gger" */
    var problem = nameProblem(input.value) || nameProblem(name);
    if (problem) {
      warn.style.display = 'block';
      warn.textContent = problem === 'block'
        ? 'Let\u2019s use your real first name \u2014 this is the name that goes on your work.'
        : problem;
      input.focus();
      return;
    }
    warn.style.display = 'none';
    var old = profile();
    Sparkle.set('oao.profile', { name: name, owl: chosen, created: (old && old.created) || new Date().toISOString() });
    card.parentNode.removeChild(card);
    renderGreeting();
    renderIllumAuthor();
    owlSay('Well met, ' + name + '.');
  };
  /* no scroll: the page opens at the top, banner and Start here showing
     (a plain focus() pulled the name box into view, below the fold) */
  try { input.focus({ preventScroll: true }); } catch (e) {}
}

/* ══════════════════════════════════════════════════════════════
   §2.4  OWL SPEECH SLIP
   ══════════════════════════════════════════════════════════════ */
var owlTimer = null;
function owlSay(text) {
  var brand = document.querySelector('.header'); if (!brand) return;
  var slip = document.getElementById('spkOwlSlip');
  if (!slip) {
    slip = document.createElement('div');
    slip.className = 'spk-owl-slip'; slip.id = 'spkOwlSlip';
    brand.appendChild(slip);
  }
  slip.textContent = text;
  slip.classList.add('show');
  clearTimeout(owlTimer);
  owlTimer = setTimeout(function () { slip.classList.remove('show'); }, 2500);
}
function owlCorrect() {
  owlSay(OWL.correct[owlCorrectIdx % OWL.correct.length]); owlCorrectIdx++;
}

/* ══════════════════════════════════════════════════════════════
   §2.2  PROGRESS: dot track + year map   §2.3 bookshelf
   ══════════════════════════════════════════════════════════════ */
function lessonHref(week, day) {
  if (day === 'fluency') return 'lesson-' + week + '-fluency.html';
  /* Demo build knows only Week 7's filenames; the real script
     derives these from the repo's naming convention. */
  var MAP = { '7.1':'lesson-7-1-anne-ch1.html', '7.2':'lesson-7-2-anne-ch2.html',
              '7.3':'lesson-7-3-anne-ch3-4.html', '7.4':'lesson-7-4-anne-ch5.html' };
  return MAP[week + '.' + day] || null;
}

function markTabs(tabIds) {
  var prog = Sparkle.get('oao.g4ela.progress', {});
  var me = prog[LID] || { tabs: [], done: false, doneAt: null };
  tabIds.forEach(function (t) { if (me.tabs.indexOf(t) === -1) me.tabs.push(t); });
  prog[LID] = me; Sparkle.set('oao.g4ela.progress', prog);
}
function markDone() {
  var prog = Sparkle.get('oao.g4ela.progress', {});
  var me = prog[LID] || { tabs: [], done: false, doneAt: null };
  if (me.done) return false;
  me.done = true; me.doneAt = new Date().toISOString();
  prog[LID] = me; Sparkle.set('oao.g4ela.progress', prog);

  var book = COURSE.filter(function (b) { return b.id === LESSON.book; })[0];
  if (book && LESSON.week === book.weeks[1] && LESSON.day === 4) {
    var all = true;
    for (var w = book.weeks[0]; w <= book.weeks[1]; w++) {
      var k = w + '.4'; if (!(prog[k] && prog[k].done)) all = false;
    }
    if (all) {
      var books = Sparkle.get('oao.g4ela.books', {});
      books[book.id] = { done: true, doneAt: new Date().toISOString() };
      Sparkle.set('oao.g4ela.books', books);
      document.dispatchEvent(new CustomEvent('oao:bookfinished', { detail: { book: book } }));
      return true;
    }
  }
  return false;
}

function buildTrack() {
  var wrap = document.querySelector('.progress-wrap'); if (!wrap) return;
  var box = document.createElement('div');
  box.className = 'spk-track'; box.id = 'spkTrack';
  box.innerHTML =
    '<div class="spk-track-row"><span class="spk-track-label">This week</span><span id="spkDots"></span>' +
    '<button type="button" class="spk-track-jump" id="spkJump">See the Reading Road \u2192</button></div>';
  wrap.parentNode.insertBefore(box, wrap.nextSibling);
  document.getElementById('spkJump').onclick = function () {
    if (window.switchTab) window.switchTab('reading');
    setTimeout(function () {
      var c = document.querySelector('.spk-journey');
      if (c) c.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
    }, 320);
  };
  drawDots();
}

function drawDots() {
  var host = document.getElementById('spkDots'); if (!host) return;
  var prog = Sparkle.get('oao.g4ela.progress', {});
  var items = [['1','7.1'],['2','7.2'],['3','7.3'],['4','7.4'],['fluency','Read Aloud']];
  host.innerHTML = '';
  items.forEach(function (it) {
    var day = it[0] === 'fluency' ? 'fluency' : parseInt(it[0], 10);
    var key = LESSON.week + '.' + (day === 'fluency' ? 'fluency' : day);
    var isMe = String(LESSON.day) === String(day);
    var done = prog[key] && prog[key].done;
    var d = document.createElement('span');
    d.className = 'spk-dot' + (isMe ? ' current' + (REDUCED ? '' : ' pulse') : (done ? ' done' : ''));
    d.textContent = it[1];
    var href = lessonHref(LESSON.week, day);
    if (!isMe && done && href) { d.onclick = function () { window.location.href = href; }; }
    if (isMe) d.title = 'You are here';
    host.appendChild(d);
  });
}

/* ── world palettes + vignettes (§2.10 atlas) ───────────────── */
/* ══════════════════════════════════════════════════════════════
   §2.2 / §2.3  THE READING JOURNEY
   One continuous illustrated map. A single winding road of 32
   week-spaces runs through eight regions that blend into each
   other; the student's owl stands on this week's space. The
   shelf lives in the same card, below the map.
   Lives on the Reading tab. The week's four dots stay up top.
   ══════════════════════════════════════════════════════════════ */

/* region identity: the wash of color the land takes on, and the
   ink the landmark and label are drawn in */
var REGION = {
  frisby:  { wash:'#BCDCA2', ink:'#4A7C2E', label:'Fitzgibbon Farm' },
  writing: { wash:'#F3E0B6', ink:'#A87C24', label:"Writer's Workshop" },
  anne:    { wash:'#F2C4A8', ink:'#B5543A', label:'Green Gables' },
  bridge:  { wash:'#BAD0DF', ink:'#3D5F7A', label:'The Danish Coast' },
  nts:     { wash:'#AEB8D8', ink:'#333F6B', label:'Copenhagen' },
  ft:      { wash:'#99A6C6', ink:'#2A3A63', label:'North to Canada' },
  pc:      { wash:'#A8CEAA', ink:'#2F6B4B', label:'Narnia' },
  synth:   { wash:'#F1D79C', ink:'#A8801F', label:"Journey's End" }
};

/* Landmarks sit on the land beside the road. Drawn around (0,0)
   with the ground at y = 0, roughly 70 wide. */
var LANDMARK = {
  frisby: function () {
    return '<path d="M-34 0 L-34 -22 L-22 -32 L-10 -22 L-10 0 Z" fill="#B5543A"/>' +
      '<path d="M-37 -21 L-22 -34 L-7 -21 Z" fill="#8E3F2C"/>' +
      '<rect x="-26" y="-14" width="8" height="10" fill="#F6E3C8"/>' +
      '<rect x="-4" y="-18" width="10" height="18" rx="2" fill="#C9B79A"/><ellipse cx="1" cy="-18" rx="5" ry="3" fill="#A8977C"/>' +
      '<rect x="20" y="-14" width="4" height="14" fill="#7A5A3A"/><circle cx="22" cy="-20" r="11" fill="#5E9440"/><circle cx="14" cy="-16" r="7" fill="#6EA84C"/>';
  },
  writing: function () {
    return '<rect x="-30" y="-4" width="60" height="5" rx="1" fill="#B98B52"/>' +
      '<rect x="-24" y="-24" width="30" height="21" rx="1.5" fill="#FFFDF4" stroke="#DCC79E" stroke-width="1.2" transform="rotate(-5 -9 -13)"/>' +
      '<path d="M-19 -18 h20 M-19 -13 h20 M-19 -8 h12" stroke="#D3C3A2" stroke-width="1.2" transform="rotate(-5 -9 -13)"/>' +
      '<rect x="10" y="-14" width="13" height="11" rx="2" fill="#2A3558"/><ellipse cx="16.5" cy="-14" rx="6.5" ry="2.4" fill="#1B2440"/>' +
      '<path d="M20 -13 C27 -25 34 -35 40 -40 C36 -29 30 -18 24 -8 Z" fill="#FFFDF4" stroke="#D9C69E" stroke-width="1"/>';
  },
  anne: function () {
    return '<path d="M-14 0 V-24 L2 -37 L18 -24 V0 Z" fill="#FFFDF4" stroke="#DCCFB8" stroke-width="1.1"/>' +
      '<path d="M-17 -23 L2 -39 L21 -23 Z" fill="#3E7A4E"/>' +
      '<path d="M-6 0 V-13 L2 -20 L10 -13 V0 Z" fill="#FFFDF4"/><path d="M-9 -12 L2 -21 L13 -12 Z" fill="#3E7A4E"/>' +
      '<rect x="-1" y="-9" width="7" height="9" fill="#6A8FA8"/>' +
      '<rect x="-34" y="-16" width="4" height="16" fill="#7A5A3A"/>' +
      '<circle cx="-32" cy="-22" r="11" fill="#F2C3D0"/><circle cx="-40" cy="-18" r="7" fill="#F7D3DC"/><circle cx="-24" cy="-19" r="6" fill="#EFB9C8"/>';
  },
  bridge: function () {
    return '<ellipse cx="0" cy="-1" rx="40" ry="6" fill="#7FA3BC" opacity=".75"/>' +
      '<path d="M-20 -4 L22 -4 L15 -13 L-13 -13 Z" fill="#3B4F63"/>' +
      '<rect x="-2" y="-42" width="2.4" height="29" fill="#2C3B4B"/>' +
      '<path d="M1 -40 L1 -14 L22 -14 Z" fill="#FFFDF4"/>' +
      '<path d="M-2.4 -38 L-2.4 -16 L-18 -16 Z" fill="#DCE7EE"/>';
  },
  nts: function () {
    return '<path d="M-38 0 V-22 h12 l6 -8 6 8 h10 V-30 h8 V0 Z" fill="#26325A"/>' +
      '<path d="M2 0 V-30 h10 l6 -9 6 9 h10 V0 Z" fill="#1D2748"/>' +
      '<rect x="-32" y="-16" width="5" height="6" fill="#F0C64B" opacity=".85"/>' +
      '<rect x="-12" y="-20" width="5" height="6" fill="#F0C64B" opacity=".7"/>' +
      '<rect x="12" y="-18" width="5" height="6" fill="#F0C64B" opacity=".8"/>' +
      '<path d="M30 -44 l2.4 5.8 6.2 .4 -4.8 4.1 1.5 6.1 -5.3 -3.3 -5.3 3.3 1.5 -6.1 -4.8 -4.1 6.2 -.4 Z" fill="#F0C64B"/>';
  },
  ft: function () {
    return '<path d="M-6 0 L8 -34 L22 0 Z" fill="#1B2A4A"/><path d="M14 0 L24 -24 L34 0 Z" fill="#22355A"/>' +
      '<path d="M-38 0 L-26 -26 L-14 0 Z" fill="#1B2A4A"/>' +
      '<path d="M-30 0 L-22 -20 L-14 0" stroke="#8A9DC6" stroke-width="1.8" fill="none"/>' +
      '<path d="M-29 -4 h14 M-27 -9 h11 M-25 -14 h7" stroke="#8A9DC6" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="4" cy="-14" r="11" fill="#F3D27A" opacity=".18"/>' +
      '<path d="M1 -22 h6" stroke="#C8A85A" stroke-width="1.3"/>' +
      '<path d="M0 -20 h8 l-1 9 h-6 Z" fill="#F7DE95"/>' +
      '<path d="M0 -20 q4 -6 8 0" stroke="#C8A85A" stroke-width="1.2" fill="none"/>';
  },
  pc: function () {
    return '<path d="M-42 0 V-26 h8 v26 Z M-24 0 V-34 h8 v34 Z" fill="#D2C9B1"/>' +
      '<path d="M-34 -24 q9 -11 15 -3" stroke="#D2C9B1" stroke-width="5.5" fill="none"/>' +
      '<path d="M22 0 L30 -30 L38 0 Z" fill="#1F4A30"/><path d="M34 0 L40 -20 L46 0 Z" fill="#265838"/>' +
      '<circle cx="-1" cy="-16" r="15" fill="#C9862F"/>' +
      '<path d="M-1 -31 l3 4 4 -2.4 -.8 4.8 4.8 .8 -3.2 4 4 3.2 -4.8 1.6 1.6 4.8 -4.8 -.8 -.8 4.8 -4 -3.2 -3.2 4 -3.2 -4 -4 3.2 -.8 -4.8 -4.8 .8 1.6 -4.8 -4.8 -1.6 4 -3.2 -3.2 -4 4.8 -.8 -.8 -4.8 4 2.4 Z" fill="#B5731F" opacity=".85"/>' +
      '<circle cx="-1" cy="-16" r="10" fill="#EBC077"/>' +
      '<circle cx="-7.5" cy="-22" r="3.2" fill="#D9A659"/><circle cx="5.5" cy="-22" r="3.2" fill="#D9A659"/>' +
      '<circle cx="-4.2" cy="-18" r="1.4" fill="#3A2A14"/><circle cx="2.2" cy="-18" r="1.4" fill="#3A2A14"/>' +
      '<path d="M-1 -14.5 l-2.6 2 h5.2 Z" fill="#8A5A22"/>' +
      '<path d="M-3.8 -10.5 q2.8 2.4 5.6 0" stroke="#8A5A22" stroke-width="1.2" fill="none" stroke-linecap="round"/>';
  },
  synth: function () {
    return '<path d="M0 -8 Q-18 -16 -34 -12 L-34 -34 Q-18 -38 0 -30 Z" fill="#FFFDF4" stroke="#D8C49A" stroke-width="1.2"/>' +
      '<path d="M0 -8 Q18 -16 34 -12 L34 -34 Q18 -38 0 -30 Z" fill="#FFFDF4" stroke="#D8C49A" stroke-width="1.2"/>' +
      '<path d="M0 -30 V-8" stroke="#C7922C" stroke-width="1.4"/>' +
      '<path d="M-27 -29 h18 M-27 -24 h18 M-27 -19 h12 M9 -29 h18 M9 -24 h18 M9 -19 h12" stroke="#DED0B2" stroke-width="1.3"/>' +
      '<path d="M-38 -26 q-11 10 -6 24 M38 -26 q11 10 6 24" stroke="#6E9450" stroke-width="2.2" fill="none"/>' +
      '<ellipse cx="-44" cy="-22" rx="4.4" ry="2.3" fill="#7DA85C" transform="rotate(-35 -44 -22)"/>' +
      '<ellipse cx="-46" cy="-13" rx="4.4" ry="2.3" fill="#7DA85C" transform="rotate(-8 -46 -13)"/>' +
      '<ellipse cx="-44" cy="-4" rx="4.4" ry="2.3" fill="#7DA85C" transform="rotate(20 -44 -4)"/>' +
      '<ellipse cx="44" cy="-22" rx="4.4" ry="2.3" fill="#7DA85C" transform="rotate(35 44 -22)"/>' +
      '<ellipse cx="46" cy="-13" rx="4.4" ry="2.3" fill="#7DA85C" transform="rotate(8 46 -13)"/>' +
      '<ellipse cx="44" cy="-4" rx="4.4" ry="2.3" fill="#7DA85C" transform="rotate(-20 44 -4)"/>';
  }
};

/* ── the painted board ──────────────────────────────────────
   Bethany's artwork is 1448x1086 and carries its own title, its own
   six worlds and its own forty spaces. Nothing here draws a map; it
   only lights up what the painting already shows. The coordinates
   were measured off the file (connected-component centroids), not
   eyeballed, so a repaint means re-measuring, not nudging.
   Thirty-six spaces, thirty-two weeks: a week claims its space by
   proportion, which keeps Start at week 1 and Finish at week 32
   without leaving gaps in the middle.                            */
var BOARD_W = 1448, BOARD_H = 1086, BOARD_R = 23;
/* the painted vignettes, measured off the artwork. A world the
   student has not reached yet is desaturated and veiled, exactly the
   way an unread book lies flat on the shelf: the board then shows the
   year filling with colour as they go. */
var BOARD_WORLDS = [
  { id:'frisby', x:112, y:140, w:412, h:258 },
  { id:'anne',   x:544, y:156, w:428, h:252 },
  { id:'nts',    x:996, y:156, w:446, h:290 },
  { id:'ft',     x: 84, y:652, w:438, h:288 },
  { id:'pc',     x:512, y:682, w:406, h:270 },
  { id:'synth',  x:950, y:686, w:494, h:266 }
];
/* a world is 'reached' once this lesson's week is inside it or past
   it, or once storage says any of its weeks has been worked */
function worldReached(prog, id) {
  var b = COURSE.filter(function (c) { return c.id === id; })[0];
  if (!b) return true;
  if (LESSON.week >= b.weeks[0]) return true;
  for (var w = b.weeks[0]; w <= b.weeks[1]; w++) {
    for (var d = 1; d <= 4; d++) { var k = prog[w + '.' + d]; if (k && (k.done || (k.tabs && k.tabs.length))) return true; }
  }
  return false;
}
var BOARD_SPACES = [
  [118,373,'#C7922C'],
  [220,407,'#C7922C'],
  [329,433,'#C7922C'],
  [432,435,'#C7922C'],
  [536,420,'#6E8F3A'],
  [642,418,'#6E8F3A'],
  [746,434,'#6E8F3A'],
  [850,447,'#6E8F3A'],
  [955,438,'#6E8F3A'],
  [1062,434,'#4A6E8F'],
  [1165,450,'#4A6E8F'],
  [1267,468,'#4A6E8F'],
  [1352,510,'#4A6E8F'],
  [1369,594,'#4A6E8F'],
  [1270,647,'#4A6E8F'],
  [1153,652,'#4A6E8F'],
  [1040,651,'#4A6E8F'],
  /* the four spaces that ran past Prince Caspian's picture were painted
     out of the artwork and replaced by an arrow: the road from Number
     the Stars goes straight on to Freedom Train's salmon spaces */
  [463,645,'#C0623F'],
  [356,619,'#C0623F'],
  [254,596,'#C0623F'],
  [156,605,'#C0623F'],
  [75,660,'#C0623F'],
  [60,747,'#C0623F'],
  [79,847,'#C0623F'],
  [146,909,'#C0623F'],
  [242,948,'#C0623F'],
  [347,965,'#C0623F'],
  [447,966,'#7A5C86'],
  [561,963,'#7A5C86'],
  [679,960,'#7A5C86'],
  [792,965,'#7A5C86'],
  [901,980,'#C7922C'],
  [1006,989,'#C7922C'],
  [1111,988,'#C7922C'],
  [1204,980,'#C7922C'],
  [1293,958,'#C7922C']
];
var BOARD_N = BOARD_SPACES.length;
/* ── where the owl stands ───────────────────────────────────────
   One step per LESSON DAY, not per week: 32 weeks x 4 lessons = 128
   days across 36 painted spaces, so the owl moves roughly one space
   every three lessons and the board lasts the whole year.

   The spaces are not divided evenly, because the artist placed the
   six vignettes for composition rather than in curriculum order. Each
   book is anchored to the stretch of path that actually runs past its
   own picture, so a student reading Anne stands under the green
   gables for all eight of those weeks. Freedom Train gets the
   left-hand loop, which suits a book about a journey (the road
   arrows straight past Prince Caspian's tree to get there); Prince Caspian gets the four spaces beneath its own tree.
   Change the artwork and these anchors have to be re-measured with
   it — they describe the painting, not the curriculum. */
var BOARD_LEGS = [
  { id:'frisby', weeks:[1,  6], spaces:[ 1,  4] },   /* Frisby + the wk-6 workshop */
  { id:'anne',   weeks:[7, 14], spaces:[ 5,  9] },
  { id:'nts',    weeks:[15,19], spaces:[10, 17] },   /* incl. the wk-15 bridge */
  { id:'ft',     weeks:[20,25], spaces:[18, 27] },
  { id:'pc',     weeks:[26,30], spaces:[28, 31] },
  { id:'synth',  weeks:[31,32], spaces:[32, 36] }
];
function legOfWeek(w) {
  for (var i = 0; i < BOARD_LEGS.length; i++) {
    if (w >= BOARD_LEGS[i].weeks[0] && w <= BOARD_LEGS[i].weeks[1]) return BOARD_LEGS[i];
  }
  return BOARD_LEGS[w < 1 ? 0 : BOARD_LEGS.length - 1];
}
/* the fluency page is not a numbered lesson day; it sits with day 4 */
function dayNum(d) { var n = parseInt(d, 10); return (n >= 1 && n <= 4) ? n : 4; }

/* lesson (week, day) -> space 1..36 */
function spaceOfLesson(w, d) {
  var leg = legOfWeek(w);
  var days = (leg.weeks[1] - leg.weeks[0] + 1) * 4;
  var idx  = (w - leg.weeks[0]) * 4 + dayNum(d);            /* 1..days */
  var n    = leg.spaces[1] - leg.spaces[0] + 1;
  var sp   = leg.spaces[0] + Math.floor((idx - 1) * n / days);
  return Math.max(leg.spaces[0], Math.min(leg.spaces[1], sp));
}
/* how many lesson days are behind this one, out of 128 */
function lessonIndex(w, d) { return (w - 1) * 4 + dayNum(d); }

/* space -> the week it belongs to, for the tooltip and the seal lookup */
function weekOfSpace(i) {
  for (var k = 0; k < BOARD_LEGS.length; k++) {
    var leg = BOARD_LEGS[k];
    if (i < leg.spaces[0] || i > leg.spaces[1]) continue;
    var n = leg.spaces[1] - leg.spaces[0] + 1;
    var days = (leg.weeks[1] - leg.weeks[0] + 1) * 4;
    var idx = Math.floor((i - leg.spaces[0]) * days / n);    /* 0-based day */
    return Math.min(leg.weeks[1], leg.weeks[0] + Math.floor(idx / 4));
  }
  return i <= 1 ? 1 : 32;
}

/* the one road, bottom-left to top-left, four passes */
var ROAD_D = 'M 58 600 C 200 580, 320 620, 460 598 C 600 576, 720 615, 812 591 ' +
             'C 868 577, 872 517, 812 497 C 700 475, 560 513, 420 489 ' +
             'C 300 469, 175 503, 104 479 C 46 460, 44 399, 104 377 ' +
             'C 220 357, 360 393, 500 371 C 620 353, 742 383, 816 361 ' +
             'C 872 345, 876 285, 816 263 C 700 241, 560 275, 430 253 ' +
             'C 344 239, 250 259, 176 241';

/* which region a given week belongs to */
function regionOfWeek(w) {
  for (var i = 0; i < COURSE.length; i++) {
    if (w >= COURSE[i].weeks[0] && w <= COURSE[i].weeks[1]) return COURSE[i];
  }
  return COURSE[0];
}
/* A student opening Lesson 7.1 has already read Mrs. Frisby — they
   just did it before any of this existed. So a week earlier than the
   one this lesson belongs to counts as travelled, whether or not
   local storage happens to remember it. Storage can only ever add to
   that picture, never take it away. */
function weekDone(prog, w) {
  if (w < LESSON.week) return 'done';
  var any = false, all = true;
  for (var d = 1; d <= 4; d++) {
    var k = w + '.' + d;
    if (prog[k] && prog[k].done) any = true; else all = false;
  }
  return all ? 'done' : (any ? 'started' : 'ahead');
}
/* likewise: a book whose last week is behind us has been read */
function bookRead(books, b) {
  if (books[b.id] && books[b.id].done) return true;
  return b.weeks[1] < LESSON.week;
}

/* ── the card, on the Reading tab ──────────────────────────── */
/* §2.10 chapter plate — under the quote banner, and on the left page
   of the open book. Printed with multiply so the illustration's own
   paper melts into the page instead of sitting in a white box. */
/* §2.10b the illuminated chapter numeral. A manuscript initial, set
   above the epigraph the way a chapter opens in a well-made children's
   book: numeral, then the line, then the picture. Purely decorative —
   the chapter is already named in the lesson header — so it is hidden
   from assistive tech. */
var ROMAN = [[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
function roman(n) {
  var out = '';
  for (var i = 0; i < ROMAN.length; i++) { while (n >= ROMAN[i][0]) { out += ROMAN[i][1]; n -= ROMAN[i][0]; } }
  return out;
}
var WORDNUM = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT',
               'NINE', 'TEN', 'ELEVEN', 'TWELVE'];
function chapterNumbers() {
  var m = String(LESSON.chapters || '').match(/\d+/g);
  return m ? m.map(Number) : [];
}
function buildNumeral() {
  var quote = document.querySelector('.quote-strip'); if (!quote) return;
  var ns = chapterNumbers(); if (!ns.length) return;
  var n = ns[0];
  var rn = roman(n) || String(n);
  var size = rn.length > 2 ? 30 : 40;

  var fig = document.createElement('div');
  fig.className = 'spk-numeral';
  fig.setAttribute('aria-hidden', 'true');
  fig.innerHTML =
    '<svg viewBox="0 0 96 96" width="76" height="76">' +
      '<rect x="8" y="8" width="80" height="80" rx="4" fill="#0E1C42"/>' +
      '<rect x="12.5" y="12.5" width="71" height="71" rx="2.5" fill="none" stroke="#FFFDF7" stroke-width="1.1" opacity=".85"/>' +
      /* corner vines */
      '<path d="M16 34 q0 -18 18 -18 M80 62 q0 18 -18 18" stroke="#C7922C" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M18 30 q7 -4 9 -11 q4 7 11 8 q-8 2 -10 10 q-3 -6 -10 -7 Z" fill="#C7922C" opacity=".9"/>' +
      '<path d="M78 66 q-7 4 -9 11 q-4 -7 -11 -8 q8 -2 10 -10 q3 6 10 7 Z" fill="#C7922C" opacity=".9"/>' +
      '<circle cx="74" cy="22" r="2.6" fill="#8FAE6A"/><circle cx="22" cy="74" r="2.6" fill="#8FAE6A"/>' +
      '<text x="48" y="' + (48 + size * 0.36) + '" font-size="' + size + '" text-anchor="middle" ' +
        'font-family="Lora,Georgia,serif" font-weight="700" fill="#E9C46A" letter-spacing="1">' + rn + '</text>' +
    '</svg>' +
    '<div class="spk-numeral-word">CHAPTER ' + (WORDNUM[n] || n) + '</div>';
  quote.parentNode.insertBefore(fig, quote);
}

function buildPlate() {
  /* built from the lesson's own book + chapters; hidden if absent */
  var src = plateSrc(); if (!src) return;

  var quote = document.querySelector('.quote-strip');
  if (quote) {
    var plate = document.createElement('figure');
    plate.className = 'spk-plate';
    var img = document.createElement('img');
    var dp = (DATA.plate && DATA.plate.src) ? DATA.plate : null;
    img.src = src; img.alt = (dp && dp.alt) || 'Chapter illustration'; img.loading = 'lazy';
    img.onerror = function () { plate.remove(); };
    plate.appendChild(img);
    if (dp) {
      plate.classList.add('spk-plate-photo');
      if (dp.credit) {
        var cap = document.createElement('figcaption');
        cap.className = 'spk-plate-credit'; cap.textContent = dp.credit;
        plate.appendChild(cap);
      }
    }
    quote.parentNode.insertBefore(plate, quote.nextSibling);
  }

  /* the open book gets the same picture on its left page */
  var left = document.querySelector('.open-book-left');
  if (left) {
    var deco = left.querySelector('.open-book-left-deco');
    if (deco) deco.style.display = 'none';
    var bi = document.createElement('img');
    bi.className = 'spk-book-plate'; bi.src = src; bi.alt = ''; bi.loading = 'lazy';
    bi.onerror = function () { bi.remove(); if (deco) deco.style.display = ''; };
    left.appendChild(bi);
  }
}

function buildJourney() {
  var panel = document.getElementById('tab-reading'); if (!panel) return;
  /* the old per-chapter tracker is retired — the Reading Road covers the
     same ground for the whole year, and two trackers on one tab is one
     too many */
  var after = panel.querySelector('.tracker-card');
  if (after) { after.remove(); after = null; }
  var card = document.createElement('div');
  card.className = 'spk-card spk-journey';
  /* The map and the shelf are a keepsake, not a task — lovely to visit,
     in the way every day. So the card folds, and remembers whether the
     student left it open. Closed is the default: the road is still one
     click away, and the chapter is the reason they came. */
  card.innerHTML =
    '<button type="button" class="spk-card-head spk-fold" id="spkRoadFold" aria-expanded="false" aria-controls="spkRoadBody">' +
      '<div class="spk-card-num">✦</div><div>' +
      '<div class="spk-card-title">The Reading Road</div>' +
      '<div class="spk-card-sub">Thirty-two weeks, one road, six worlds — and the shelf you fill as you go</div>' +
      '</div><span class="spk-fold-chev" aria-hidden="true"></span>' +
    '</button>' +
    '<div class="spk-card-body spk-journey-body" id="spkRoadBody" hidden>' +
      '<div class="spk-map-wrap"><svg class="spk-map" id="spkMap" viewBox="0 0 900 660"></svg></div>' +
      '<div class="spk-here" id="spkHere"></div>' +
      '<div class="spk-shelf-head">Your shelf</div>' +
      /* the case around the books. Purely decorative furniture — the
         books themselves are still the only thing in #spkShelf, so
         drawShelf() is untouched and nothing here is announced. */
      '<div class="spk-bookcase" aria-hidden="false">' +
        '<div class="spk-case-crown" aria-hidden="true">' +
          '<span class="spk-case-medallion"></span></div>' +
        '<span class="spk-case-dentil" aria-hidden="true"></span>' +
        '<div class="spk-case-body">' +
          '<span class="spk-case-stile left" aria-hidden="true"></span>' +
          '<div class="spk-shelf" id="spkShelf"></div>' +
          '<span class="spk-case-stile right" aria-hidden="true"></span>' +
          '<span class="spk-case-board" aria-hidden="true"></span>' +
        '</div>' +
        '<div class="spk-case-plinth" aria-hidden="true">' +
          '<span class="spk-case-foot left"></span>' +
          '<span class="spk-case-foot right"></span></div>' +
      '</div>' +
      '<div class="spk-shelf-note" id="spkShelfNote">A book stands up once you have read all of it.</div>' +
    '</div>';
  if (after && after.nextSibling) after.parentNode.insertBefore(card, after.nextSibling);
  else panel.insertBefore(card, panel.firstChild);
  var fold = document.getElementById('spkRoadFold');
  var body = document.getElementById('spkRoadBody');
  var openRoad = Sparkle.get('oao.g4ela.roadOpen', false) === true;
  function setFold(open) {
    body.hidden = !open;
    fold.setAttribute('aria-expanded', open ? 'true' : 'false');
    card.classList.toggle('spk-open-road', open);
    Sparkle.set('oao.g4ela.roadOpen', open);
    /* the map measures itself off the DOM, so it can only be drawn
       once the body is actually on the page */
    if (open) { try { drawMap(); drawShelf(); } catch (e) {} }
  }
  fold.onclick = function () { setFold(body.hidden); };
  setFold(openRoad);
}

/* ── §2.2 the painted board, lit up ─────────────────────────────
   The picture is the base layer. On top of it go exactly three
   things: a cream veil over the road still ahead, an ink fill on
   the spaces already travelled, and the owl standing on today's
   space. If the art ever fails to load the generated road below
   is still there to fall back on. */
function drawBoardMap(svg) {
  var prog  = Sparkle.get('oao.g4ela.progress', {});
  var seals = Sparkle.get('oao.g4ela.scholar', {});
  var p     = profile();
  var art   = artURL(ART.board.src);
  var cur   = spaceOfLesson(LESSON.week, LESSON.day);

  svg.setAttribute('viewBox', '0 0 ' + BOARD_W + ' ' + BOARD_H);
  svg.classList.add('spk-map-board');

  var s = '<defs><filter id="spkUnread" color-interpolation-filters="sRGB">' +
          '<feColorMatrix type="saturate" values="0.10"/></filter>';
  /* a blurred mask rather than a hard clip: a rectangle with visible
     corners would read as a UI panel dropped on the painting. Feathered,
     it reads as light that has not reached that part of the board yet. */
  s += '<filter id="spkSoftEdge" x="-20%" y="-20%" width="140%" height="140%">' +
       '<feGaussianBlur stdDeviation="17"/></filter>';
  BOARD_WORLDS.forEach(function (v) {
    s += '<mask id="spkWorldMask_' + v.id + '" maskUnits="userSpaceOnUse" ' +
         'x="0" y="0" width="' + BOARD_W + '" height="' + BOARD_H + '">' +
         '<rect x="' + (v.x + 6) + '" y="' + (v.y + 6) + '" width="' + (v.w - 12) +
         '" height="' + (v.h - 12) + '" rx="26" fill="#fff" filter="url(#spkSoftEdge)"/></mask>';
  });
  s += '</defs>';
  s += '<image id="spkBoardImg" href="' + art + '" x="0" y="0" width="' + BOARD_W + '" height="' + BOARD_H + '"/>';

  /* worlds not yet reached lie quiet — colour drained, paper veiled */
  BOARD_WORLDS.forEach(function (v) {
    if (worldReached(prog, v.id)) return;
    s += '<g class="spk-world-unread" data-world="' + v.id + '" mask="url(#spkWorldMask_' + v.id + ')">' +
         '<use href="#spkBoardImg" filter="url(#spkUnread)"/>' +
         '<rect x="' + v.x + '" y="' + v.y + '" width="' + v.w + '" height="' + v.h +
         '" fill="#FBF3DF" opacity=".40"/></g>';
  });

  /* the student's name, hand-written into the open field the artist
     left in the middle of the board. Second place the name appears. */
  if (p && p.name) {
    s += '<text x="724" y="543" font-size="30" text-anchor="middle" ' +
         'font-family="Lora,Georgia,serif" font-style="italic" fill="#8B6914" opacity=".85">' +
         esc(p.name) + '’s journey</text>';
  }

  for (var i = 1; i <= BOARD_N; i++) {
    var sp = BOARD_SPACES[i - 1], x = sp[0], y = sp[1], ink = sp[2];
    var w  = weekOfSpace(i);
    var st = i < cur ? 'done' : (i === cur ? 'here' : weekDone(prog, w));
    s += '<g class="spk-space spk-' + st + '" data-week="' + w + '" data-space="' + i + '">' +
         '<title>Week ' + w + ' · ' + REGION[regionOfWeek(w).id].label + '</title>';

    var sealed = !!seals['w' + w];
    var sealArt = artURL((ART.seals || {}).mark) || artURL((ART.seals || {}).scholar);
    if (st === 'done' && sealed && sealArt) {
      /* a week that earned the Scholar's mark wears the seal instead of
         the tick — the higher honour replaces the lower one, and it sits
         inside the space's own footprint so it can never collide with
         the owl standing on today's space */
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + BOARD_R + '" fill="' + ink + '" opacity=".88"/>';
    } else if (st === 'done') {
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + BOARD_R + '" fill="' + ink + '" opacity=".88"/>' +
           '<path d="M' + (x - 9) + ' ' + y + ' l6 7 12 -14" stroke="#FFF8E9" stroke-width="4" ' +
           'fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (st === 'here') {
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + (BOARD_R + 6) + '" fill="none" ' +
           'stroke="#C7922C" stroke-width="5"/>';
    } else {
      /* still ahead: veil it back so the travelled road reads first */
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + (BOARD_R + 1) + '" fill="#FBF3DF" opacity=".5"/>';
      if (st === 'started') {
        s += '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + ink + '" opacity=".55"/>';
      }
    }
    if (sealed) {                               /* the Scholar's mark for that week */
      if (sealArt) {
        s += '<image href="' + sealArt + '" x="' + (x - 27) + '" y="' + (y - 27) +
             '" width="54" height="54" preserveAspectRatio="xMidYMid meet"/>';
      } else {
        s += '<path d="M' + (x - 26) + ' ' + (y + 4) + ' q-7 -19 7 -30 M' +
             (x + 26) + ' ' + (y + 4) + ' q7 -19 -7 -30" stroke="#C7922C" stroke-width="4" ' +
             'fill="none" stroke-linecap="round"/>';
      }
    }
    s += '</g>';
  }

  /* the owl stands on today's space */
  var me = BOARD_SPACES[cur - 1], OW = 150;
  /* the owl stands clear of the ring rather than on top of it, so the
     gold marker still reads as the space the student is on */
  var oy = me[1] - OW - 26;
  s += '<g transform="translate(' + (me[0] - OW / 2) + ',' + oy + ')">' +
       owlMarkSVG(p && p.owl ? p.owl : defaultCompanion(), OW) + '</g>';
  var label = 'LESSON ' + LESSON.week + '.' + dayNum(LESSON.day);
  var bw = 20 + label.length * 10.5;
  var bx = me[0] < BOARD_W - 200 ? me[0] + 46 : me[0] - 46 - bw;
  s += '<rect x="' + bx + '" y="' + (me[1] - 17) + '" width="' + bw + '" height="34" rx="17" fill="#C7922C"/>' +
       '<text x="' + (bx + bw / 2) + '" y="' + (me[1] + 7) + '" font-size="18" text-anchor="middle" ' +
       'font-family="Nunito,sans-serif" font-weight="800" fill="#FFF8E9">' + label + '</text>';

  svg.innerHTML = s;

  var here = document.getElementById('spkHere');
  if (here) {
    var behind = lessonIndex(LESSON.week, LESSON.day) - 1;
    here.textContent = 'Lesson ' + LESSON.week + '.' + dayNum(LESSON.day) + ' \u2014 week ' +
      LESSON.week + ' of 32, in ' + REGION[LESSON.book].label + '. ' +
      behind + (behind === 1 ? ' lesson' : ' lessons') + ' behind you, of 128.';
  }
}

function drawMap() {
  var svg = document.getElementById('spkMap'); if (!svg) return;
  if (artURL((ART.board || {}).src)) { drawBoardMap(svg); return; }
  var prog = Sparkle.get('oao.g4ela.progress', {});
  var books = Sparkle.get('oao.g4ela.books', {});
  var seals = Sparkle.get('oao.g4ela.scholar', {});
  var p = profile();

  /* 1. the land: soft washes that bleed into one another */
  var defs = '<radialGradient id="spkVig" cx="50%" cy="50%" r="62%">' +
    '<stop offset="60%" stop-color="#FFF8E9" stop-opacity="0"/>' +
    '<stop offset="100%" stop-color="#E8D6AE" stop-opacity=".55"/></radialGradient>';
  var s = '<rect width="900" height="660" fill="#FCF3DF"/>';

  /* measure the road so everything can be placed along it */
  svg.innerHTML = '<path id="spkRoadMeasure" d="' + ROAD_D + '" fill="none"/>';
  var road = svg.querySelector('#spkRoadMeasure');
  var L = road.getTotalLength();
  function at(t) { var pt = road.getPointAtLength(Math.max(0, Math.min(L, t * L))); return { x: pt.x, y: pt.y }; }

  /* week w (1..32) sits at this fraction along the road */
  function weekT(w) { return (w - 0.5) / 32; }

  COURSE.forEach(function (b, i) {
    var r = REGION[b.id];
    var mid = at(weekT((b.weeks[0] + b.weeks[1]) / 2));
    var span = (b.weeks[1] - b.weeks[0] + 1);
    var rad = 92 + span * 9;
    var terrain = artURL((ART.worlds[b.id] || {}).terrain);
    /* one feather mask per region — this is what keeps eight pieces
       of art reading as a single continuous land */
    defs += '<radialGradient id="spkFeather' + i + '" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0" stop-color="#fff" stop-opacity="1"/>' +
            '<stop offset="58%" stop-color="#fff" stop-opacity=".92"/>' +
            '<stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
            '<mask id="spkMask' + i + '"><circle cx="' + mid.x.toFixed(1) + '" cy="' + mid.y.toFixed(1) +
            '" r="' + rad + '" fill="url(#spkFeather' + i + ')"/></mask>';
    if (terrain) {
      s += '<g mask="url(#spkMask' + i + ')"><image href="' + terrain + '" x="' + (mid.x - rad).toFixed(1) +
           '" y="' + (mid.y - rad).toFixed(1) + '" width="' + (rad * 2) + '" height="' + (rad * 2) +
           '" preserveAspectRatio="xMidYMid slice"/></g>';
    } else {
      defs += '<radialGradient id="spkW' + b.id + '" cx="50%" cy="50%" r="50%">' +
              '<stop offset="0" stop-color="' + r.wash + '" stop-opacity=".92"/>' +
              '<stop offset="65%" stop-color="' + r.wash + '" stop-opacity=".45"/>' +
              '<stop offset="100%" stop-color="' + r.wash + '" stop-opacity="0"/></radialGradient>';
      s += '<circle cx="' + mid.x.toFixed(1) + '" cy="' + mid.y.toFixed(1) + '" r="' + rad +
           '" fill="url(#spkW' + b.id + ')"/>';
    }
  });

  /* 2. the road itself */
  s += '<path d="' + ROAD_D + '" fill="none" stroke="#C9A97F" stroke-width="17" stroke-linecap="round"/>';
  s += '<path d="' + ROAD_D + '" fill="none" stroke="#F6E9CE" stroke-width="12" stroke-linecap="round"/>';

  /* 3. landmarks stand on the land above the road; the name sits below it */
  COURSE.forEach(function (b) {
    var r = REGION[b.id];
    var mid = at(weekT((b.weeks[0] + b.weeks[1]) / 2));
    var fin = bookRead(books, b);
    var lm = artURL((ART.worlds[b.id] || {}).landmark);
    if (lm) {
      s += '<image href="' + lm + '" x="' + (mid.x - 55).toFixed(1) + '" y="' + (mid.y - 104).toFixed(1) +
           '" width="110" height="82" preserveAspectRatio="xMidYMax meet"/>';
    } else {
      s += '<g transform="translate(' + mid.x.toFixed(1) + ',' + (mid.y - 26).toFixed(1) + ')">' +
           LANDMARK[b.id]() + '</g>';
    }
    var name = r.label + ' \u00b7 Wk ' +
      (b.weeks[0] === b.weeks[1] ? b.weeks[0] : b.weeks[0] + '\u2013' + b.weeks[1]) +
      (fin ? ' \u00b7 read' : '');
    s += '<text x="' + mid.x.toFixed(1) + '" y="' + (mid.y + 27).toFixed(1) + '" font-size="13.5" text-anchor="middle" ' +
         'font-family="Lora,Georgia,serif" font-style="italic" paint-order="stroke" stroke="#FCF3DF" stroke-width="4.5" ' +
         'stroke-linejoin="round" fill="' + r.ink + '">' + name + '</text>';
  });

  /* 4. the thirty-two week spaces */
  for (var w = 1; w <= 32; w++) {
    var pt = at(weekT(w));
    var st = weekDone(prog, w);
    var cur = w === LESSON.week;
    var ink = REGION[regionOfWeek(w).id].ink;
    var fill = st === 'done' ? ink : st === 'started' ? '#FFFDF4' : '#FFFDF4';
    s += '<g class="spk-space" data-week="' + w + '"><title>Week ' + w + ' · ' + REGION[regionOfWeek(w).id].label + '</title>' +
      '<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + (cur ? 11 : 8) + '" fill="' + fill +
        '" stroke="' + (cur ? '#C7922C' : ink) + '" stroke-width="' + (cur ? 3 : 1.8) + '" opacity="' + (st === 'ahead' && !cur ? .5 : 1) + '"/>';
    if (st === 'started' && !cur) {
      s += '<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="4" fill="' + ink + '" opacity=".55"/>';
    }
    if (seals['w' + w]) {                              /* a Scholar's laurel on that week */
      s += '<path d="M' + (pt.x - 11).toFixed(1) + ' ' + (pt.y + 2).toFixed(1) + ' q-3 -8 3 -13 M' +
           (pt.x + 11).toFixed(1) + ' ' + (pt.y + 2).toFixed(1) + ' q3 -8 -3 -13" stroke="#C7922C" stroke-width="2" fill="none" stroke-linecap="round"/>';
    }
    s += '</g>';
  }

  /* 5. the owl guide — the student's traveller on the road */
  var me = at(weekT(LESSON.week));
  var OW = 66;
  s += '<ellipse cx="' + me.x.toFixed(1) + '" cy="' + (me.y + 6).toFixed(1) +
    '" rx="22" ry="6" fill="#6B4E2A" opacity=".2"/>';
  s += '<g transform="translate(' + (me.x - OW / 2).toFixed(1) + ',' + (me.y - OW - 2).toFixed(1) + ')">' +
    owlMarkSVG(p && p.owl ? p.owl : defaultCompanion(), OW) + '</g>';
  var bw = 72, right = me.x < 760;
  var bx = right ? me.x + 24 : me.x - 24 - bw;
  s += '<rect x="' + bx.toFixed(1) + '" y="' + (me.y - 44).toFixed(1) +
    '" width="' + bw + '" height="19" rx="9.5" fill="#C7922C"/>' +
    '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (me.y - 30).toFixed(1) + '" font-size="10.5" text-anchor="middle" ' +
    'font-family="Nunito,sans-serif" font-weight="800" fill="#FFF8E9">WEEK ' + LESSON.week + '</text>';

  s += '<rect width="900" height="660" fill="url(#spkVig)" pointer-events="none"/>';
  /* the second place their name appears: the map is the keepsake */
  var who = (p && p.name) ? esc(p.name) + '’s Year of Reading' : 'A Year of Reading';
  s += '<text x="450" y="34" font-size="19" text-anchor="middle" font-family="Lora,Georgia,serif" font-style="italic" fill="#8B6914">' +
       who + ' · Grade Four</text>';

  svg.innerHTML = '<defs>' + defs + '</defs>' + s;

  var here = document.getElementById('spkHere');
  if (here) {
    var done = 0; for (var k = 1; k <= 32; k++) if (weekDone(prog, k) === 'done') done++;
    here.innerHTML = '';
    var line = document.createElement('span');
    line.textContent = 'You are on week ' + LESSON.week + ' of 32, in ' +
      REGION[LESSON.book].label + '. ' + done + (done === 1 ? ' week' : ' weeks') + ' behind you.';
    here.appendChild(line);
  }
}

function drawShelf(fillId) {
  var host = document.getElementById('spkShelf'); if (!host) return;
  var books = Sparkle.get('oao.g4ela.books', {});
  host.innerHTML = '';
  host.classList.toggle('spk-shelf-covers', SHELF.some(function (b) { return !!artURL(ART.covers[b.id]); }));

  SHELF.forEach(function (b) {
    var course = COURSE.filter(function (c) { return c.id === b.id; })[0];
    var done = !b.writing && course && bookRead(books, course);
    var cover = artURL(ART.covers[b.id]);
    var el = document.createElement('div');
    el.className = 'spk-book' + (done ? ' read' : '') + (cover ? ' has-cover' : ' no-cover') +
                   (b.gold ? ' gold' : '') + (b.writing ? ' writing' : '');

    if (cover) {
      var im = document.createElement('img');
      im.className = 'spk-book-cover';
      im.src = cover; im.alt = b.short; im.loading = 'lazy';
      /* a cover that fails to load must not leave a hole */
      im.onerror = function () { el.classList.remove('has-cover'); el.classList.add('no-cover'); im.remove(); addSpine(); };
      el.appendChild(im);
    } else { addSpine(); }

    function addSpine() {
      var sp = document.createElement('span');
      sp.className = 'spk-book-spine'; sp.textContent = b.short;
      el.appendChild(sp);
    }

    if (!b.writing) {
      el.title = done ? b.short + ' \u2014 read' : 'Find ' + REGION[b.id].label + ' on the map';
      el.onmouseenter = function () { flashRegion(b.id, true); };
      el.onmouseleave = function () { flashRegion(b.id, false); };
      el.onclick = function () { flashRegion(b.id, true); setTimeout(function () { flashRegion(b.id, false); }, 1400); };
    } else { el.title = 'Your own writing, published at the end of the year'; }

    if (b.id === fillId && !REDUCED) {
      el.classList.add('spk-book-arriving');
      setTimeout(function () { el.classList.remove('spk-book-arriving'); }, 40);
    }
    host.appendChild(el);
  });
}

/* ring the weeks of one book on the map — the shelf and the road
   are the same journey seen two ways */
function flashRegion(bookId, on) {
  var svg = document.getElementById('spkMap'); if (!svg) return;
  var b = COURSE.filter(function (x) { return x.id === bookId; })[0]; if (!b) return;
  svg.querySelectorAll('.spk-space').forEach(function (g) {
    var w = +g.getAttribute('data-week');
    var mine = w >= b.weeks[0] && w <= b.weeks[1];
    var c = g.querySelector('circle');
    if (!mine || !c) return;
    if (on) { c.setAttribute('stroke', '#C7922C'); c.setAttribute('stroke-width', '3.4'); c.setAttribute('opacity', '1'); }
    else { drawMap(); }
  });
}

document.addEventListener('oao:bookfinished', function (e) {
  drawMap(); drawShelf(e.detail.book.id);
  owlSay('The book is closed, and kept.');
  var note = document.getElementById('spkShelfNote');
  if (note) note.innerHTML = 'You have read all of <em>' + e.detail.book.title + '</em>. It is on your shelf now!';
});

function buildDolChoice() {
  if (!DATA.dol || !DATA.dol.a || !DATA.dol.b) return;   /* no second sentence for this lesson */
  var label = document.querySelector('.dol-fix-label'); if (!label) return;
  var old = label.nextElementSibling;                       /* .dol-sentence-wrap  */
  var hint = old && old.nextElementSibling;                  /* .dol-hint           */
  var btn = document.querySelector('.dol-check-btn');
  var ans = document.getElementById('dolAns');
  if (!old || !ans) return;

  label.innerHTML = '🔧 Choose one to fix';
  old.style.display = 'none';

  var box = document.createElement('div');
  box.className = 'spk-dol-choice'; box.id = 'spkDolChoice';
  box.innerHTML =
    '<div class="spk-dol-card" data-pick="a"><span class="spk-dol-tag">Sentence A</span><span class="spk-dol-text">' + DATA.dol.a.raw + '</span></div>' +
    '<div class="spk-dol-card" data-pick="b"><span class="spk-dol-tag">Sentence B</span><span class="spk-dol-text">' + DATA.dol.b.raw + '</span></div>';
  label.parentNode.insertBefore(box, old);

  var swap = document.createElement('button');
  swap.type = 'button'; swap.className = 'spk-dol-swap'; swap.textContent = 'Show me the other one instead';
  swap.style.display = 'none';
  box.parentNode.insertBefore(swap, box.nextSibling);

  function paint(pick) {
    box.querySelectorAll('.spk-dol-card').forEach(function (c) {
      var mine = c.getAttribute('data-pick') === pick;
      c.classList.toggle('chosen', mine);
      c.classList.toggle('folded', !!pick && !mine);
    });
    swap.style.display = pick ? 'inline-block' : 'none';
    if (hint) hint.style.display = pick ? '' : 'none';
    if (btn) btn.style.display = pick ? '' : 'none';
    if (pick) {
      ans.innerHTML =
        '<p style="margin-bottom:6px;"><strong>Corrected:</strong> ' + DATA.dol[pick].fixed + '</p>' +
        '<p style="font-size:13px;color:#7A88A8;font-style:italic;">' + DATA.dol[pick].why + '</p>';
    } else { ans.classList.remove('show'); }
  }
  box.querySelectorAll('.spk-dol-card').forEach(function (c) {
    c.onclick = function () {
      var pick = c.getAttribute('data-pick');
      var all = Sparkle.get('oao.g4ela.dol', {}); all[LID] = pick; Sparkle.set('oao.g4ela.dol', all);
      paint(pick);
    };
  });
  swap.onclick = function () {
    var all = Sparkle.get('oao.g4ela.dol', {});
    var next = all[LID] === 'a' ? 'b' : 'a';
    all[LID] = next; Sparkle.set('oao.g4ela.dol', all);
    ans.classList.remove('show'); paint(next);
  };
  paint(Sparkle.get('oao.g4ela.dol', {})[LID] || null);
}

/* ══════════════════════════════════════════════════════════════
   §2.5  EXPLORER / SCHOLAR   +   §2.6  COACHING
   ══════════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════════════
   §2.5  EXPLORER / SCHOLAR — the two roads
   Choosing Scholar has to feel like choosing something, so it
   pays three ways, all of them visible and none of them points:
     · the section illuminates the moment you choose it
     · finishing it seals the work with a laurel
     · the seal shows on your published page, in the work you
       turn in, and on that week's space on the map
   ══════════════════════════════════════════════════════════════ */
function currentTier() {
  var t = Sparkle.get('oao.g4ela.tier', {});
  return t[LID] || t._last || 'explorer';
}
function setTier(v) {
  var t = Sparkle.get('oao.g4ela.tier', {});
  t[LID] = v; t._last = v; Sparkle.set('oao.g4ela.tier', t);
}
function hasSeal() { return !!Sparkle.get('oao.g4ela.scholar', {})[LID]; }
function grantSeal() {
  var s = Sparkle.get('oao.g4ela.scholar', {});
  if (s[LID]) return false;
  s[LID] = true; s['w' + LESSON.week] = true;
  Sparkle.set('oao.g4ela.scholar', s);
  return true;
}

function laurelSVG(size) {
  size = size || 76;
  /* the painted seal when there is one; the drawn fallback below
     otherwise, so the mark never simply disappears. Under ~56px the
     wreath closes into a smudge, so the wax disc alone is used. */
  var seal = ART.seals || {};
  var src = (size < 56 ? (artURL(seal.mark) || artURL(seal.scholar))
                       : (artURL(seal.scholar) || artURL(seal.mark)));
  if (src) {
    return '<img class="spk-seal-img" src="' + src + '" width="' + size +
           '" alt="" aria-hidden="true" loading="lazy">';
  }
  return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="30" fill="#FFF3DC" stroke="#C7922C" stroke-width="2"/>' +
    '<path d="M32 24 Q14 46 30 74 M68 24 Q86 46 70 74" stroke="#6E9450" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="24" cy="36" rx="6" ry="3" fill="#7DA85C" transform="rotate(-40 24 36)"/>' +
    '<ellipse cx="20" cy="50" rx="6" ry="3" fill="#7DA85C" transform="rotate(-8 20 50)"/>' +
    '<ellipse cx="24" cy="64" rx="6" ry="3" fill="#7DA85C" transform="rotate(26 24 64)"/>' +
    '<ellipse cx="76" cy="36" rx="6" ry="3" fill="#7DA85C" transform="rotate(40 76 36)"/>' +
    '<ellipse cx="80" cy="50" rx="6" ry="3" fill="#7DA85C" transform="rotate(8 80 50)"/>' +
    '<ellipse cx="76" cy="64" rx="6" ry="3" fill="#7DA85C" transform="rotate(-26 76 64)"/>' +
    (size >= 56
      ? '<text x="50" y="45" font-size="15" text-anchor="middle" font-family="Lora,Georgia,serif" font-style="italic" fill="#8B6914">Scholar</text>' +
        '<path d="M34 52 h32" stroke="#C7922C" stroke-width="1.2"/>' +
        '<text x="50" y="66" font-size="10.5" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" fill="#A8801F">EVIDENCE</text>'
      : '<path d="M38 50 l7 8 16 -18" stroke="#C7922C" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>') +
    '</svg>';
}

function buildTiers() {
  if (!DATA.scholar) return;                            /* no Scholar clauses for this lesson */
  var q1 = document.getElementById('journal-q1'); if (!q1) return;
  var body = q1.closest('.activity-body');
  var firstBlock = body.querySelector('.q-block'); if (!firstBlock) return;
  var activity = q1.closest('.activity');

  var sw = document.createElement('div');
  sw.className = 'spk-roads';
  sw.innerHTML =
    '<div class="spk-roads-label">Pick how you want to answer today\u2019s three questions.</div>' +
    '<div class="spk-roads-cards">' +
      '<button type="button" class="spk-road" data-tier="explorer">' +
        '<span class="spk-road-name">Explorer</span>' +
        '<span class="spk-road-line">Answer all three questions.</span>' +
      '</button>' +
      '<button type="button" class="spk-road" data-tier="scholar">' +
        '<span class="spk-road-laurel">' + laurelSVG(46) + '</span>' +
        '<span class="spk-road-name">Scholar \u2014 go further</span>' +
        '<span class="spk-road-line">Every question asks you for <b>one more thing</b>: another detail, ' +
        'or <b>why</b> you think so. Finish all three and you earn the Scholar\u2019s seal.</span>' +
      '</button>' +
    '</div>' +
    '<div class="spk-roads-note">Either one finishes the lesson. You can switch whenever you want.</div>' +
    '<div class="spk-seal-strip" id="spkSealStrip"></div>';
  firstBlock.parentNode.insertBefore(sw, firstBlock);

  Object.keys(DATA.scholar).forEach(function (id) {
    var ta = document.getElementById(id); if (!ta) return;
    var block = ta.previousElementSibling;
    while (block && !block.classList.contains('q-block')) block = block.previousElementSibling;
    if (!block) return;
    var add = document.createElement('span');
    add.className = 'spk-scholar-add'; add.setAttribute('data-for', id);
    add.textContent = DATA.scholar[id]; add.style.display = 'none';
    block.querySelector('.q-text').appendChild(add);
  });

  function paint(v) {
    sw.querySelectorAll('.spk-road').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-tier') === v);
    });
    document.querySelectorAll('.spk-scholar-add').forEach(function (a) {
      a.style.display = v === 'scholar' ? 'block' : 'none';
    });
    if (activity) activity.classList.toggle('spk-illuminated', v === 'scholar');
    Object.keys(DATA.flags).forEach(function (id) { coach(document.getElementById(id)); });
    sealCheck(true);
  }
  sw.querySelectorAll('.spk-road').forEach(function (b) {
    b.onclick = function () {
      var v = b.getAttribute('data-tier'), was = currentTier();
      setTier(v); paint(v);
      if (v === 'scholar' && was !== 'scholar') {
        owlSay('The longer road, then. Good.');
        if (!REDUCED && activity) {
          activity.classList.remove('spk-lightup'); void activity.offsetWidth; activity.classList.add('spk-lightup');
        }
      }
    };
  });
  paint(currentTier());
}

/* the seal lands when all three Scholar answers are actually done */
function sealCheck(quiet) {
  var strip = document.getElementById('spkSealStrip'); if (!strip) return;
  var ids = Object.keys(DATA.scholar);
  var earned = hasSeal();

  if (currentTier() !== 'scholar' && !earned) { strip.innerHTML = ''; return; }

  if (!earned) {
    var ready = 0;
    ids.forEach(function (id) {
      var ta = document.getElementById(id);
      if (ta && words(ta.value) >= 20) ready++;
    });
    if (ready >= ids.length) {
      earned = grantSeal();
      if (!quiet && earned) {
        owlSay('Sealed. That is scholar’s work.');
        /* deliberately no confetti here: the stamp is the reward, and the
           spec's rule is classical, not gamified. To add it back, this
           line is all it takes:   window.fireConfetti();                */
      }
    } else {
      strip.innerHTML = '<div class="spk-seal-progress">' +
        '<span class="spk-seal-ghost">' + laurelSVG(40) + '</span>' +
        '<span><b>' + ready + ' of ' + ids.length + ' answers are long enough so far.</b><br>' +
        'To earn the seal, write about 3 sentences for each question, and say <b>why</b> you think so ' +
        '\u2014 or use words from the book.</span></div>';
      return;
    }
  }

  if (earned && !strip.querySelector('.spk-seal-won')) {
    strip.innerHTML = '<div class="spk-seal-won">' +
      '<span class="spk-seal-stamp">' + laurelSVG(86) + '</span>' +
      '<span><b>You earned the Scholar\u2019s seal.</b><br>It goes on the work you hand in, on your ' +
      'published page, and on Week ' + LESSON.week + ' of your Reading Road.</span></div>';
    drawMapIfPresent();
    if (window.gatherAnswers) window.gatherAnswers();
  }
}
function drawMapIfPresent() {
  var b = document.getElementById('spkRoadBody');
  if (b && b.hidden) return;                 /* folded away — nothing to redraw */
  if (document.getElementById('spkMap')) drawMap();
}

function words(s) { return (s.trim().match(/[A-Za-z0-9'’-]+/g) || []).length; }
function hasQuote(s) {
  return /"[^"]{2,}"/.test(s) || /“[^”]{2,}”/.test(s) || /'[^']{4,}'/.test(s);
}
function countCues(s) {
  var t = ' ' + s.toLowerCase() + ' ';
  var cues = [' and ', ' also ', ' second ', ' another ', ' then ', ' too '];
  var n = 0; cues.forEach(function (c) { if (t.indexOf(c) !== -1) n++; });
  if ((s.match(/[.!?]\s+[A-Za-z]/g) || []).length >= 1) n++;
  return n;
}

function coach(ta) {
  if (!ta) return;
  var line = ta.parentNode.querySelector('.spk-coach[data-for="' + ta.id + '"]');
  if (!line) return;
  var flags = (DATA.flags || {})[ta.id] || {};
  var v = ta.value, w = words(v);
  var minW = currentTier() === 'scholar' ? 20 : 12;
  line.classList.remove('good');
  if (!v.trim()) { line.textContent = ''; return; }
  if (w < minW) { line.textContent = 'Keep going — a full answer is about three sentences.'; return; }
  if (flags.quote && !hasQuote(v)) { line.textContent = 'Add words from the book, with "quotation marks" around them.'; return; }
  if (flags.count >= 2 && countCues(v) < 2) { line.textContent = 'This question asks for two details. I can only find one so far.'; return; }
  if (/\bbecause\b|\bso\b/i.test(v) || hasQuote(v)) {
    line.textContent = 'Good — you told why, and you used the book.'; line.classList.add('good');
    clearTimeout(line._t); line._t = setTimeout(function () { line.style.opacity = '0'; setTimeout(function () { line.textContent=''; line.style.opacity=''; }, 260); }, 3000);
    return;
  }
  line.textContent = '';
}

function buildCoaches() {
  if (!DATA.flags) return;                              /* no coaching flags for this lesson */
  Object.keys(DATA.flags).forEach(function (id) {
    var ta = document.getElementById(id); if (!ta) return;
    var line = document.createElement('div');
    line.className = 'spk-coach'; line.setAttribute('data-for', id);
    ta.parentNode.insertBefore(line, ta.nextSibling);
    var t = null;
    ta.addEventListener('input', function () {
      line.style.opacity = ''; clearTimeout(t);
      t = setTimeout(function () { coach(ta); sealCheck(false); }, 400);
    });
    coach(ta);
  });
}

/* ══════════════════════════════════════════════════════════════
   §2.7  HINT LADDERS + DISTRACTOR FEEDBACK
   ══════════════════════════════════════════════════════════════ */
function bumpHint(key) {
  var h = Sparkle.get('oao.g4ela.hints', {});
  h[LID + ':' + key] = (h[LID + ':' + key] || 0) + 1;
  Sparkle.set('oao.g4ela.hints', h);
  return h[LID + ':' + key];
}
function hintSlot(inp) {
  var slot = inp.parentNode.querySelector('.spk-hint');
  if (!slot) {
    slot = document.createElement('div'); slot.className = 'spk-hint';
    inp.parentNode.appendChild(slot);
  }
  return slot;
}
function blanks(word) {
  return word.charAt(0) + ' ' + word.slice(1).split('').map(function () { return '_'; }).join(' ');
}
window._spkRevealed = window._spkRevealed || {};

/* wraps the lesson's own checkFillIn */
var _origCheckFillIn = window.checkFillIn;
window.checkFillIn = function (btn) {
  var g = (btn && btn.closest) ? btn.closest('.fillin-game') : null;
  var scope = g || document;
  var inputs = [].slice.call(scope.querySelectorAll('.fillin-input'));
  var anyWrong = false, stuck = false;

  /* an answer with a curly apostrophe (isn’t) can never be typed on a
     plain keyboard, which gives a straight one (isn't). Match the
     student's apostrophes to the answer's before anything compares. */
  inputs.forEach(function (inp) {
    if (inp.disabled) return;
    var ans = inp.getAttribute('data-answer') || '';
    if (ans.indexOf('\u2019') >= 0) inp.value = inp.value.replace(/['\u2018`\u00B4]/g, '\u2019');
    else if (ans.indexOf("'") >= 0) inp.value = inp.value.replace(/[\u2018\u2019`\u00B4]/g, "'");
  });
  inputs.forEach(function (inp) {
    if (inp.disabled) return;
    var answer = (inp.getAttribute('data-answer') || '').toLowerCase();
    var val = inp.value.trim().toLowerCase();
    var cfg = (DATA.hints || {})[inp.id];
    var slot = cfg ? hintSlot(inp) : null;
    if (val === answer) { if (slot) slot.remove(); return; }
    anyWrong = true;
    /* An empty box is not a wrong try — the ladder only advances on
       an attempt, so tapping Check early never spends a student's hints. */
    if (val === '') { if (slot) slot.remove(); return; }
    if (!cfg) return;
    var n = bumpHint(inp.id);
    if (n === 1) { slot.className = 'spk-hint'; slot.innerHTML = cfg.h1; }
    else if (n === 2) {
      slot.className = 'spk-hint';
      slot.innerHTML = cfg.h1 + '<br><span class="spk-blanks">' + blanks(answer) + '</span>';
    } else {
      slot.className = 'spk-hint reveal';
      slot.innerHTML = '<b>' + answer + '</b> — ' + cfg.why;
      inp.value = answer; inp.disabled = true;
      inp.classList.add('spk-revealed'); inp.classList.remove('wrong', 'correct');
      window._spkRevealed[inp.id] = true;
      stuck = true;
    }
  });

  var r = _origCheckFillIn.apply(this, arguments);
  /* re-apply the revealed look the original may have cleared */
  inputs.forEach(function (inp) {
    if (window._spkRevealed[inp.id]) { inp.classList.add('spk-revealed'); inp.classList.remove('correct'); }
  });
  if (stuck) owlSay(OWL.stuck);
  else if (!anyWrong) owlCorrect();
  return r;
};

/* match-game distractor lines */
function missLine(host, text) {
  if (!text) return;
  var slot = host.querySelector('.spk-miss');
  if (!slot) { slot = document.createElement('div'); slot.className = 'spk-miss'; host.appendChild(slot); }
  slot.textContent = text;
  slot.style.animation = 'none'; void slot.offsetWidth; slot.style.animation = '';
  clearTimeout(slot._t);
  slot._t = setTimeout(function () { if (slot.parentNode) slot.parentNode.removeChild(slot); }, 4200);
}

var _origMatchClick = window.matchClick;
window.matchClick = function (item) {
  var grid = item.closest('.match-grid');
  var before = grid ? grid.querySelectorAll('.match-item.matched').length : 0;
  var sel = grid ? grid.querySelector('.match-item.selected') : null;
  var r = _origMatchClick.apply(this, arguments);
  if (!grid) return r;
  var after = grid.querySelectorAll('.match-item.matched').length;
  if (after > before) { owlCorrect(); return r; }
  if (sel && sel !== item) {
    var wordEl = sel.classList.contains('is-word') ? sel : (item.classList.contains('is-word') ? item : null);
    if (wordEl) missLine(grid.parentNode, ((DATA.miss || {}).match || {})[missWord(wordEl)]);
  }
  return r;
};
/* The 🔊 Hear the word button sits inside the word tile, so its icon was part of the text and the line was
   never found. Reads the word without it (all weeks, Bethany Dec 26 2026), and word-part matches get lines too
   when a lesson's DATA has them. */
function missWord(el) {
  var c = el.cloneNode(true);
  [].forEach.call(c.querySelectorAll('button, [role="button"]'), function (x) { x.parentNode.removeChild(x); });
  return c.textContent.replace(/[\u{1F50A}\u{1F446}]/gu, '').trim();
}
if (typeof window.rootMatchClick === 'function') {
  var _origRootMatch = window.rootMatchClick;
  window.rootMatchClick = function (item) {
    var grid = item.closest('.root-match-grid'), sel = grid ? grid.querySelector('.root-match-item.selected') : null;
    var r = _origRootMatch.apply(this, arguments);
    if (sel && sel !== item && !item.classList.contains('matched')) {
      var w = sel.classList.contains('is-word') ? sel : (item.classList.contains('is-word') ? item : null);
      if (w) missLine(grid.parentNode, ((DATA.miss || {}).match || {})[missWord(w)]);
    }
    return r;
  };
}

/* Weeks 24-32 have matching and sorting games with handlers of their own. They get the same lines (Dec 28 2026). */
['vocabMatchClick', 'morphMatchClick'].forEach(function (fn) {
  var orig = window[fn]; if (typeof orig !== 'function') return;
  window[fn] = function (item) {
    var grid = item.closest('.root-match-grid, .match-grid'), sel = grid ? grid.querySelector('.is-word.selected, .selected') : null;
    var r = orig.apply(this, arguments);
    if (sel && sel !== item && !item.classList.contains('matched')) {
      var w = sel.classList.contains('is-word') ? sel : (item.classList.contains('is-word') ? item : null);
      if (w) missLine(grid.parentNode, ((DATA.miss || {}).match || {})[missWord(w)]);
    }
    return r;
  };
});
if (typeof window.dropVocabChip === 'function') {
  var _origVocabDrop = window.dropVocabChip;
  window.dropVocabChip = function (colDrop, colName) {
    var g = colDrop.closest('.sort-game'), sel = window.vocabSortSelected;
    var wrong = sel && sel.getAttribute('data-group') !== colName, label = sel ? missWord(sel) : '';
    var r = _origVocabDrop.apply(this, arguments);
    if (wrong && g) missLine(g, ((DATA.miss || {}).sort || {})[label]);
    return r;
  };
}

var _origDrop = window.dropSortChip;
window.dropSortChip = function (colDrop, colName) {
  var g = colDrop.closest('.sort-game');
  var sel = g ? g._oaoSel : null;
  var wrong = sel && sel.getAttribute('data-group') !== colName;
  var label = sel ? sel.textContent.trim() : '';
  var r = _origDrop.apply(this, arguments);
  if (wrong) { missLine(g, ((DATA.miss || {}).sort || {})[label]); bumpHint('sort'); }
  else if (sel) { owlCorrect(); }
  return r;
};

/* ══════════════════════════════════════════════════════════════
   §2.8b  WORD GAMES — one word-study strand gets a themed game.
   Modeled on the G4 social studies vocabulary games: the theme
   acts out the word part's meaning, a "why" card explains the
   theme first, every success moves and makes a quiet sound, a
   wrong try bounces back with a hint, and finishing looks finished.

   DATA.wordgame = { type:'bridge', strand:'Morphology', kicker, h,
     voice, why:{icon,q,t}, win, winDay, spans,
     meanings:{ trans:'across', pro:'forward' }, miss:{ fill1:'…' } }

   The WORDS come from the strand's own fill-in game on the page
   (data-answer = the word part; item text = stem — meaning), so
   DATA carries only the theme and the page stays the one source of
   truth. The fill-in stays underneath: finishing the game fills it
   and runs its own check, so progress, gathered work and the
   layer-off page all behave exactly as before.
   Word clips (narrator): assets/audio/guide/narrator/
     g4ela-<w>-<d>-word-<n>.mp3 — requested only on a tap, silent
   when the file is not there yet.
   ══════════════════════════════════════════════════════════════ */
var WORDGAME = {};
function wgActivity(strand) {
  var want = String(strand || 'Morphology').toLowerCase();
  var acts = document.querySelectorAll('#tab-words .activity');
  for (var i = 0; i < acts.length; i++) {
    var t = acts[i].querySelector('.activity-title');
    if (t && t.textContent.toLowerCase().indexOf(want) >= 0) return acts[i];
  }
  return null;
}
function wgWords(game) {
  return [].slice.call(game.querySelectorAll('.fillin-item')).map(function (item) {
    var inp = item.querySelector('.fillin-input');
    var txt = item.textContent.replace(/\s+/g, ' ').trim();
    var parts = txt.split(/\s+[—–-]\s+/);
    return { id: inp ? inp.id : '', a: inp ? (inp.getAttribute('data-answer') || '').toLowerCase() : '',
             stem: (parts[0] || '').trim(), m: parts.slice(1).join(' — ').trim(), inp: inp };
  }).filter(function (w) { return w.inp && w.a && w.stem; });
}
var _wgAC = null;
function wgSfx(kind) {
  try {
    _wgAC = _wgAC || new (window.AudioContext || window.webkitAudioContext)();
    if (_wgAC.state === 'suspended') _wgAC.resume();
    var t = _wgAC.currentTime;
    var tone = function (f, f2, dur, vol, type, at) {
      var o = _wgAC.createOscillator(), g = _wgAC.createGain(); at = t + (at || 0);
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, at);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, at + dur);
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g); g.connect(_wgAC.destination); o.start(at); o.stop(at + dur + 0.05);
    };
    if (kind === 'thud') {                     /* a plank landing on the beams */
      tone(140, 70, 0.22, 0.18, 'sine');
      var len = Math.floor(_wgAC.sampleRate * 0.08), buf = _wgAC.createBuffer(1, len, _wgAC.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      var n = _wgAC.createBufferSource(), lp = _wgAC.createBiquadFilter(), ng = _wgAC.createGain();
      lp.type = 'lowpass'; lp.frequency.value = 900; ng.gain.value = 0.12;
      n.buffer = buf; n.connect(lp); lp.connect(ng); ng.connect(_wgAC.destination); n.start(t);
    } else if (kind === 'bonk') {              /* a gentle no */
      tone(220, 180, 0.16, 0.06, 'triangle');
    } else if (kind === 'chime') {             /* a star coming out */
      [1568, 2093].forEach(function (f, k) { tone(f, 0, 0.7, 0.05, 'sine', k * 0.07); });
    } else if (kind === 'win') {               /* across */
      [523, 659, 784].forEach(function (f, k) { tone(f, 0, 0.9, 0.08, 'sine', k * 0.16); });
    }
  } catch (e) {}
}
var _wgClip = null;
function wgClip(n) {
  try {
    if (_wgClip) _wgClip.pause();
    var a = new Audio(MEDIA.audioBase + 'guide/narrator/g4ela-' + LESSON.week + '-' + dayNum(LESSON.day) + '-word-' + n + '.mp3');
    _wgClip = a; if (typeof audioStopAll === 'function') audioStopAll(a);
    var p = a.play(); if (p && p.catch) p.catch(function () {});
  } catch (e) {}
}
function wgWhy(why) {
  if (!why || !why.t) return '';
  return '<div class="spk-wg-why"><span class="i">' + (why.icon || '💡') + '</span><div><b>' + esc(why.q || '') + '</b>' +
         '<p>' + why.t + '</p></div></div>';
}

/* ── Build the bridge: each right word part lays a plank and the deck
   reaches forward across the water (trans- = across, pro- = forward).
   One bridge for the whole week: day d opens with the spans from days
   1…d-1 already built, a lamp lights at the end of each finished span,
   and day 4 reaches the far bank under the star. Built from the day
   number, so nothing has to be remembered between lessons. ── */
WORDGAME.bridge = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day), SP = Math.max(day, cfg.spans || 4), per = W.length;
  var P = SP * per, X0 = 104, X1 = 536, PW = (X1 - X0) / P, DY = 106, PH = 10;
  var before = (day - 1) * per;
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  stones.sort();
  var M = cfg.meanings || {};

  /* hide the plain game and its "type the missing…" line; both stay in the page */
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  var f = function (n) { return n.toFixed(1); };
  var deck = '', slots = '', piers = '', lamps = '';
  for (var k = 0; k < P; k++) {
    var x = X0 + k * PW;
    slots += '<rect class="slot" data-k="' + k + '" x="' + f(x + 1) + '" y="' + DY + '" width="' + f(PW - 2) + '" height="' + PH + '" rx="1.5"/>';
    deck += '<g class="pk" data-k="' + k + '">' +
      '<rect class="beam" x="' + f(x) + '" y="' + (DY + PH) + '" width="' + f(PW + 0.4) + '" height="4"/>' +
      '<rect class="board" x="' + f(x + 0.6) + '" y="' + DY + '" width="' + f(PW - 1.2) + '" height="' + PH + '" rx="1.2"/>' +
      '<path class="grain" d="M' + f(x + 3) + ' ' + (DY + 3.5) + ' h' + f(PW * 0.55) + ' M' + f(x + PW * 0.35) + ' ' + (DY + 7) + ' h' + f(PW * 0.5) + '"/>' +
      '<rect class="post" x="' + f(x - 0.8) + '" y="' + (DY - 13) + '" width="2.4" height="13"/>' +
      '<path class="rail" d="M' + f(x) + ' ' + (DY - 11) + ' L' + f(x + PW) + ' ' + (DY - 11) + '"/>' +
      '<ellipse class="ripple" cx="' + f(x + PW / 2) + '" cy="150" rx="' + f(PW * 0.6) + '" ry="2.4"/>' +
    '</g>';
  }
  for (var s = 1; s < SP; s++) {
    var px = X0 + s * per * PW;
    piers += '<g class="pier"><rect class="refl" x="' + f(px - 7) + '" y="150" width="14" height="70"/>' +
      '<rect class="stone" x="' + f(px - 6) + '" y="' + (DY + PH + 4) + '" width="12" height="' + (220 - DY - PH - 4) + '"/>' +
      '<rect class="cap" x="' + f(px - 8) + '" y="' + (DY + PH + 3) + '" width="16" height="4" rx="1"/></g>';
  }
  for (s = 0; s <= SP; s++) {
    var lx = X0 + s * per * PW;
    lamps += '<g class="lamp" data-s="' + s + '"><rect class="lpost" x="' + f(lx - 1.4) + '" y="' + (DY - 26) + '" width="2.8" height="26"/>' +
      '<circle class="glow" cx="' + f(lx) + '" cy="' + (DY - 29) + '" r="13"/>' +
      '<rect class="lbox" x="' + f(lx - 3.2) + '" y="' + (DY - 33) + '" width="6.4" height="7" rx="1.2"/></g>';
  }
  var waves = function (y, cls) {
    var d = 'M-40 ' + y; for (var i = 0; i < 18; i++) d += ' q20 -4 40 0'; return '<path class="wv ' + cls + '" d="' + d + '"/>';
  };
  var svg =
    '<svg class="spk-br-svg" viewBox="0 0 640 220" role="img" aria-label="A wooden bridge being built across the water, plank by plank, toward the far shore">' +
    '<defs>' +
      '<linearGradient id="spkBrSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E6CC"/><stop offset=".55" stop-color="#E4EDF0"/><stop offset="1" stop-color="#CFE2EA"/></linearGradient>' +
      '<linearGradient id="spkBrSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB2C9"/><stop offset="1" stop-color="#2E6A86"/></linearGradient>' +
      '<linearGradient id="spkBrNear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8DB476"/><stop offset=".25" stop-color="#6E9A5C"/><stop offset="1" stop-color="#4F7A47"/></linearGradient>' +
      '<linearGradient id="spkBrFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BB08A"/><stop offset=".25" stop-color="#7E9670"/><stop offset="1" stop-color="#5D7556"/></linearGradient>' +
      '<linearGradient id="spkBrWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C08A52"/><stop offset="1" stop-color="#8E5F33"/></linearGradient>' +
      '<radialGradient id="spkBrGlow"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".95"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<rect x="0" y="0" width="640" height="220" fill="url(#spkBrSky)"/>' +
    '<g class="cloud c1"><ellipse cx="170" cy="38" rx="34" ry="8"/><ellipse cx="190" cy="32" rx="20" ry="8"/></g>' +
    '<g class="cloud c2"><ellipse cx="420" cy="26" rx="28" ry="6"/><ellipse cx="436" cy="21" rx="16" ry="6"/></g>' +
    '<path class="hills" d="M0 124 C60 104 110 114 170 110 C240 104 290 118 360 112 C430 106 480 100 540 110 C590 116 620 108 640 112 L640 130 L0 130 Z"/>' +
    '<rect x="0" y="120" width="640" height="100" fill="url(#spkBrSea)"/>' +
    waves(140, 'w1') + waves(165, 'w2') + waves(192, 'w3') +
    piers +
    /* the near shore: a white house with green gables, a tree in blossom */
    '<path d="M0 112 L' + (X0 + 6) + ' 112 Q' + (X0 + 13) + ' 120 ' + (X0 + 22) + ' 220 L0 220 Z" fill="url(#spkBrNear)"/>' +
    '<path class="shore" d="M0 112 L' + (X0 + 6) + ' 112"/>' +
    '<g class="tree" transform="translate(86 76)"><rect x="-1.6" y="14" width="3.2" height="22" fill="#6B4A2B"/>' +
      '<circle cx="0" cy="8" r="12" fill="#F7E6EC"/><circle cx="-9" cy="14" r="8" fill="#F2D6E0"/><circle cx="9" cy="13" r="8" fill="#FBEFF3"/></g>' +
    '<g class="house" transform="translate(14 74)">' +
      '<rect x="0" y="16" width="52" height="22" fill="#FFFDF4" stroke="#CFC4AC" stroke-width=".8"/>' +
      '<path d="M-3 17 L12 3 L27 17 Z M25 17 L40 3 L55 17 Z" fill="#3E7A4E"/><rect x="-3" y="15" width="58" height="3" fill="#2F6440"/>' +
      '<rect x="36" y="-2" width="5" height="10" fill="#9A5B45"/>' +
      '<rect x="7" y="22" width="7" height="7" fill="#7FA3BC"/><rect x="38" y="22" width="7" height="7" fill="#7FA3BC"/><rect x="22" y="25" width="8" height="13" fill="#3E7A4E"/></g>' +
    /* the far shore: Danish houses with red tile roofs, under the star */
    '<path d="M640 112 L' + (X1 - 6) + ' 112 Q' + (X1 - 13) + ' 120 ' + (X1 - 22) + ' 220 L640 220 Z" fill="url(#spkBrFar)"/>' +
    '<path class="shore" d="M640 112 L' + (X1 - 6) + ' 112"/>' +
    '<g class="dk" transform="translate(556 80)">' +
      '<rect x="0" y="12" width="26" height="22" fill="#F3E3C3"/><path d="M-2 13 L13 0 L28 13 Z" fill="#B5523B"/>' +
      '<rect x="28" y="8" width="24" height="26" fill="#E9D3A8"/><path d="M26 9 L40 -4 L54 9 Z" fill="#9E4433"/>' +
      '<rect x="56" y="14" width="22" height="20" fill="#F3E3C3"/><path d="M54 15 L67 4 L80 15 Z" fill="#B5523B"/>' +
      '<rect x="6" y="18" width="5" height="6" fill="#7FA3BC"/><rect x="16" y="18" width="5" height="6" fill="#7FA3BC"/>' +
      '<rect x="36" y="14" width="5" height="6" fill="#7FA3BC"/><rect x="44" y="24" width="5" height="10" fill="#6B4A2B"/><rect x="62" y="20" width="5" height="6" fill="#7FA3BC"/></g>' +
    '<g class="star" transform="translate(596 40)"><circle class="halo" r="16"/>' +
      '<path d="M0 -12 L3.5 -3.8 L12 -3.8 L5.2 1.6 L7.6 10.4 L0 5.4 L-7.6 10.4 L-5.2 1.6 L-12 -3.8 L-3.5 -3.8 Z"/></g>' +
    '<g class="slots">' + slots + '</g>' +
    '<g class="deck">' + deck + '</g>' +
    lamps +
    '<g class="tag" transform="translate(42 140)"><rect x="-26" y="-9" width="52" height="16" rx="3"/><text y="3">Anne</text></g>' +
    '<g class="tag" transform="translate(586 140)"><rect x="-50" y="-9" width="100" height="16" rx="3"/><text y="3">Number the Stars</text></g>' +
    '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-bridge';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'Build the Bridge') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'Lay the planks across') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-br-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '-</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w"><span class="blank">?</span><b>' + esc(w.stem) + '</b></span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  var selStone = null, selCard = null;
  function paint(fresh) {
    var L = before + placed.length;
    box.querySelectorAll('.pk').forEach(function (g) {
      var k = +g.getAttribute('data-k');
      g.classList.toggle('laid', k < L);
      g.classList.toggle('old', k < before);
      if (fresh && k === L - 1 && !REDUCED) { g.classList.remove('drop'); void g.getBoundingClientRect(); g.classList.add('drop'); }
    });
    box.querySelectorAll('.slot').forEach(function (r) {
      var k = +r.getAttribute('data-k'); r.classList.toggle('open', k >= L && k < before + per);
    });
    box.querySelectorAll('.lamp').forEach(function (g) {
      var s = +g.getAttribute('data-s');
      g.classList.toggle('up', s * per <= L);
      g.classList.toggle('lit', s === 0 || s * per <= L);
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> planks laid today' + (day > 1 ? ' · span ' + day + ' of ' + SP : '') + '.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var last = day >= SP, win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = last
      ? (cfg.win || 'The bridge reaches the other side.')
      : (cfg.winDay || ('Span ' + day + ' of ' + SP + ' is built, and its lamp is lit. The next lesson’s words build the next span.'));
    box.classList.add('done'); if (last) box.classList.add('across');
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. <b>' + esc(a) + '-</b> means ' + esc(M[a] || '…') + '. Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('thud'); wgClip(i + 1); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  function clearSel() {
    selStone = selCard = null;
    box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); });
  }

  /* tap a part then a word, or a word then a part */
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });

  /* …or drag a part onto a word */
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });

  /* where the student left off */
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── Light the Stars (Number the Stars, week 16): the night sky over
   Copenhagen. Each right word clears a patch of cloud and a star comes
   out; the line is led on to it from the star before (rupt = break,
   duct/duce = lead). One sky for the whole week: day 1 the bowl of
   Karlsvognen (the Big Dipper), day 2 its handle, day 3 the bowl of
   Lille Bjørn (the Little Dipper), day 4 its handle up to the North
   Star, and the last word leads a guide line from the two pointer stars
   to it. Day d opens with days 1…d-1 already shining, built from the
   day number. ── */
WORDGAME.stars = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day), per = W.length;
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  /* the order the page teaches them in, not alphabetical */
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  /* [x, y, size, name] — hand-placed so the two pointer stars really do
     point at the North Star */
  var S = {
    dubhe:[268,142,3.4,'Dubhe'], merak:[220,172,3.0,'Merak'], phecda:[176,140,2.8,'Phecda'], megrez:[222,110,2.3,'Megrez'],
    alioth:[176,84,3.2,'Alioth'], mizar:[128,74,3.1,'Mizar'], alcor:[134,62,1.5,'Alcor'], alkaid:[80,92,3.1,'Alkaid'],
    kochab:[556,72,3.2,'Kochab'], pherkad:[584,92,2.6,'Pherkad'], eta:[548,116,1.9,''], zeta:[520,98,2.1,''],
    eps:[500,70,2.0,''], yildun:[482,46,1.8,'Yildun'], polaris:[462,26,3.8,'']
  };
  /* each lesson's stars, and the line each new star is led from */
  var DAYS = [
    [['dubhe',null], ['merak','dubhe'], ['phecda','merak'], ['megrez','phecda','dubhe']],
    [['alioth','megrez'], ['mizar','alioth'], ['alcor',null], ['alkaid','mizar']],
    [['zeta',null], ['kochab','zeta'], ['pherkad','kochab'], ['eta','pherkad','zeta']],
    [['eps','zeta'], ['yildun','eps'], ['polaris','yildun'], ['__pointer',null]]
  ];
  var LABEL = [[176, 34, 'Karlsvognen · the Big Dipper'], [0, 0, ''], [548, 150, 'Lille Bjørn · the Little Dipper'], [462, 12, 'Nordstjernen · the North Star']];
  var f = function (n) { return (+n).toFixed(1); };

  /* the field: faint background stars, fixed so every visit looks the same */
  var field = '', seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  for (var k = 0; k < 90; k++) {
    var fx = rnd() * 640, fy = rnd() * 175, fr = rnd() * 0.9 + 0.3;
    field += '<circle class="fs' + (k % 3) + '" cx="' + f(fx) + '" cy="' + f(fy) + '" r="' + f(fr) + '"/>';
  }
  function line(a, b, cls, key) {
    var p = S[a], q = S[b];
    return '<line class="' + cls + '" data-k="' + key + '" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '"/>';
  }
  var lines = '', stars = '', clouds = '', names = '';
  DAYS.forEach(function (list, d) {
    list.forEach(function (it, j) {
      var key = d * 4 + j, id = it[0];
      if (id === '__pointer') {
        lines += '<line class="ptr" data-k="' + key + '" x1="' + S.merak[0] + '" y1="' + S.merak[1] + '" x2="' + S.polaris[0] + '" y2="' + S.polaris[1] + '"/>';
        return;
      }
      if (it[1]) lines += line(it[1], id, 'ln', key);
      if (it[2]) lines += line(id, it[2], 'ln', key);
      var s = S[id];
      stars += '<g class="st" data-k="' + key + '" transform="translate(' + s[0] + ' ' + s[1] + ')"><g class="in">' +
        '<circle class="halo" r="' + f(s[2] * 4.2) + '"/>' +
        '<path class="spike" d="M0 -' + f(s[2] * 3) + ' L' + f(s[2] * .35) + ' 0 L0 ' + f(s[2] * 3) + ' L-' + f(s[2] * .35) + ' 0 Z M-' + f(s[2] * 3) + ' 0 L0 ' + f(s[2] * .35) + ' L' + f(s[2] * 3) + ' 0 L0 -' + f(s[2] * .35) + ' Z"/>' +
        '<circle class="core" r="' + f(s[2]) + '"/></g></g>';
      if (s[3]) names += '<text class="nm" data-k="' + key + '" x="' + f(s[0] + s[2] + 4) + '" y="' + f(s[1] + 3) + '">' + s[3] + '</text>';
      clouds += '<g class="cl" data-k="' + key + '" transform="translate(' + s[0] + ' ' + s[1] + ')">' +
        '<g class="l"><ellipse cx="-7" cy="1" rx="11" ry="6"/><ellipse cx="-2" cy="-4" rx="7" ry="5"/></g>' +
        '<g class="r"><ellipse cx="7" cy="1" rx="11" ry="6"/><ellipse cx="3" cy="-3" rx="6" ry="5"/></g></g>';
    });
  });
  var labels = LABEL.map(function (l, d) { return l[2] ? '<text class="grp" data-d="' + d + '" x="' + l[0] + '" y="' + l[1] + '">' + l[2] + '</text>' : ''; }).join('');
  /* the city under the sky: rooftops, two green copper spires, the harbor */
  var city =
    '<path class="roofs" d="M0 214 L0 200 L18 200 L18 192 L30 184 L42 192 L42 198 L60 198 L60 188 L74 188 L74 196 L92 196 L100 186 L108 196 L126 196 L126 178 L132 178 L136 150 L140 178 L146 178 L146 194 L170 194 L170 186 L186 186 L186 196 L204 196 L212 188 L220 196 L248 196 L248 184 L262 176 L276 184 L276 196 L300 196 L300 190 L318 190 L318 198 L344 198 L352 190 L360 198 L380 198 L380 186 L388 186 L392 160 L396 186 L404 186 L404 196 L430 196 L430 188 L448 188 L448 198 L476 198 L484 190 L492 198 L516 198 L516 186 L532 186 L532 196 L556 196 L564 188 L572 196 L604 196 L604 190 L622 190 L622 198 L640 198 L640 214 Z"/>' +
    '<path class="copper" d="M136 150 L132 178 L140 178 Z M392 160 L388 186 L396 186 Z"/>' +
    '<g class="win">' + [24, 66, 112, 156, 194, 232, 288, 330, 368, 418, 460, 504, 546, 590, 628].map(function (x, i) {
      return '<rect x="' + x + '" y="' + (203 - (i % 3) * 2) + '" width="3" height="4"/>'; }).join('') + '</g>' +
    '<rect class="sea" x="0" y="214" width="640" height="46"/>' +
    '<g class="refl">' + [40, 136, 230, 300, 392, 470, 560].map(function (x, i) {
      return '<path d="M' + x + ' ' + (222 + (i % 3) * 8) + ' h' + (18 + (i % 2) * 14) + '"/>'; }).join('') + '</g>';

  var svg =
    '<svg class="spk-st-svg" viewBox="0 0 640 260" role="img" aria-label="A night sky over the rooftops of Copenhagen. Stars come out and are joined into the Big Dipper and the Little Dipper.">' +
    '<defs>' +
      '<linearGradient id="spkStSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1430"/><stop offset=".7" stop-color="#1B2B55"/><stop offset="1" stop-color="#34466F"/></linearGradient>' +
      '<radialGradient id="spkStHalo"><stop offset="0" stop-color="#FFF4D2" stop-opacity=".9"/><stop offset="1" stop-color="#FFF4D2" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<rect width="640" height="260" fill="url(#spkStSky)"/>' +
    '<g class="field">' + field + '</g>' +
    '<g class="lines">' + lines + '</g>' + stars + names + clouds + labels + city +
    '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-stars';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'Light the Stars') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'Clear the clouds, lead the lines') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-st-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones spk-st-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var first = w.inp && w.inp.parentNode.firstChild === w.inp;
        var stem = '<b>' + esc(w.stem) + '</b>', blank = '<span class="blank">?</span>';
        return '<button type="button" class="spk-br-card spk-st-card" data-i="' + i + '">' +
               '<span class="w">' + (first ? blank + stem : stem + blank) + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  var before = (day - 1) * 4;
  function paint(fresh) {
    var L = before + placed.length;
    box.querySelectorAll('[data-k]').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      var on = k < before || (k >= before && k < before + 4 && placed.indexOf(k - before) >= 0) ||
               (k >= before && k < before + 4 && placed.length === per && k - before >= per);
      /* a lesson with fewer than four words finishes its group anyway */
      el.classList.toggle('on', on);
      el.classList.toggle('old', k < before);
      if (fresh === k && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
    box.querySelectorAll('.grp').forEach(function (g) {
      var d = +g.getAttribute('data-d');
      g.classList.toggle('on', d < day - 1 || (d === day - 1 && placed.length === per));
    });
    box.querySelectorAll('.cl').forEach(function (c) {
      var k = +c.getAttribute('data-k');
      c.classList.toggle('next', k >= before && k < before + 4 && !c.classList.contains('on'));
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> stars shining' + (day > 1 ? ' · sky ' + day + ' of 4' : '') + '.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var last = day >= 4, win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = last ? (cfg.win || 'Every star is out, and the pointer stars lead you to the North Star.')
                         : (cfg.winDay || 'These stars are out. The next lesson’s words light the next part of the sky.');
    box.classList.add('done'); if (last) box.classList.add('across');
    paint(null);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. <b>' + esc(a) + '</b> means ' + esc(M[a] || '…') + '. Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(before + i); wgSfx('chime'); wgClip(i + 1); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(null); count();
  if (placed.length === W.length) finish(true);
};

/* ── Across the Water (Number the Stars, week 17): the shore at
   Gilleleje at dusk, with Sweden a dark line on the far side of the
   sound. tend = stretch, so each right tend word stretches the
   lighthouse beam one reach farther across the water; cred = believe,
   so each right cred word lights a window on the far shore, someone
   over there who believes. One crossing for the whole week: day d
   opens with days 1…d-1 already shining and the sky a little darker;
   on day 4 the beam touches the far shore and Kullen's light answers.
   Built from the day number. ── */
WORDGAME.water = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var BEAM = cfg.beam || 'tend';                       /* the root that stretches the beam */
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  /* each word's piece of the week: beam reach or far-shore window, numbered
     in page order inside its kind, two of each a day */
  var nb = 0, nl = 0, PER = 2;
  var piece = W.map(function (w) {
    return w.a === BEAM ? { kind: 'b', k: Math.min(PER - 1, nb++) + (day - 1) * PER }
                        : { kind: 'l', k: Math.min(PER - 1, nl++) + (day - 1) * PER };
  });
  var N = 4 * PER, f = function (n) { return (+n).toFixed(1); };
  var LX = 74, LY = 101, EX = 592, EY = 146;           /* lamp room → Kullen point */
  var beams = '', lamps = '';
  for (var k = 0; k < N; k++) {
    var t0 = k / N, t1 = (k + 1) / N, half0 = 1.5 + t0 * 9, half1 = 1.5 + t1 * 9;
    var x0 = LX + (EX - LX) * t0, y0 = LY + (EY - LY) * t0, x1 = LX + (EX - LX) * t1, y1 = LY + (EY - LY) * t1;
    beams += '<path class="bm" data-b="' + k + '" d="M' + f(x0) + ' ' + f(y0 - half0) + ' L' + f(x1) + ' ' + f(y1 - half1) +
             ' L' + f(x1) + ' ' + f(y1 + half1) + ' L' + f(x0) + ' ' + f(y0 + half0) + ' Z"/>';
  }
  var LAMPS = [[470, 151], [488, 149], [505, 146], [521, 141], [538, 137], [556, 135], [573, 139], [604, 145]];
  LAMPS.forEach(function (p, k) {
    lamps += '<g class="lp" data-l="' + k + '" transform="translate(' + p[0] + ' ' + p[1] + ')">' +
             '<g class="in"><circle class="halo" r="7"/><rect class="win" x="-1.6" y="-1.6" width="3.2" height="3.2" rx=".6"/></g></g>';
  });
  var field = '', seed = 11;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  for (var s = 0; s < 60; s++) field += '<circle cx="' + f(rnd() * 640) + '" cy="' + f(rnd() * 110) + '" r="' + f(rnd() * 0.8 + 0.3) + '"/>';
  var waves = [0, 1, 2, 3, 4, 5, 6].map(function (i) {
    var y = 168 + i * 13, x = (i * 97) % 520 + 150;
    return '<path d="M' + x + ' ' + y + ' q 10 -3 20 0 t 20 0"/>';
  }).join('');

  var svg =
    '<svg class="spk-wa-svg d' + day + '" viewBox="0 0 640 260" role="img" aria-label="Dusk over the sea at Gilleleje. A lighthouse beam stretches across the water toward the coast of Sweden, where windows light up.">' +
    '<defs>' +
      '<linearGradient id="spkWaSky" x1="0" y1="0" x2="0" y2="1"><stop class="s0" offset="0"/><stop class="s1" offset=".62"/><stop class="s2" offset="1"/></linearGradient>' +
      '<linearGradient id="spkWaBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF3C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFE7A0" stop-opacity=".45"/></linearGradient>' +
      '<radialGradient id="spkWaHalo"><stop offset="0" stop-color="#FFE6A0" stop-opacity=".95"/><stop offset="1" stop-color="#FFE6A0" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<rect width="640" height="160" fill="url(#spkWaSky)"/>' +
    '<g class="field">' + field + '</g>' +
    '<rect class="sea" x="0" y="150" width="640" height="110"/>' +
    '<g class="waves">' + waves + '</g>' +
    /* Sweden: the long low coast and the ridge of Kullen */
    '<path class="far" d="M430 156 C470 152 500 149 520 144 C540 136 556 132 572 134 C590 136 600 142 612 145 L640 147 L640 158 L430 158 Z"/>' +
    '<g class="kullen" transform="translate(612 145)"><rect class="tw" x="-1.6" y="-9" width="3.2" height="9"/><circle class="kh" cy="-9" r="9"/><circle class="kl" cy="-9" r="1.8"/></g>' +
    '<text class="lbl" x="528" y="124">Sverige · Sweden</text>' +
    '<g class="beams">' + beams + '</g>' + lamps +
    /* Denmark: the bluff, the lighthouse, a low farmhouse */
    '<path class="near" d="M0 128 L40 122 C70 118 96 120 118 128 C140 136 168 150 196 166 C214 178 222 196 226 260 L0 260 Z"/>' +
    '<path class="grass" d="M0 128 L40 122 C70 118 96 120 118 128 C140 136 168 150 196 166"/>' +
    '<g class="house"><rect x="118" y="136" width="34" height="14"/><path class="roof" d="M114 137 L135 124 L156 137 Z"/><rect class="hw" x="124" y="141" width="4" height="4"/><rect class="hw" x="140" y="141" width="4" height="4"/></g>' +
    '<g class="tower"><path d="M68 123 L70 104 L78 104 L80 123 Z"/><rect class="gal" x="66" y="102" width="16" height="2.4"/><rect class="room" x="70" y="96" width="8" height="6"/><path d="M69 96 L74 91 L79 96 Z"/></g>' +
    '<circle class="lamp" cx="' + LX + '" cy="' + LY + '" r="2.6"/>' +
    '<text class="lbl" x="18" y="146">Gilleleje</text>' +
    '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-water';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'Across the Water') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'Stretch the light, light the far shore') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-wa-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones spk-st-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        /* the root can sit at the front, the end, or the middle (dis·cred·it) */
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        var blank = '<span class="blank">?</span>';
        return '<button type="button" class="spk-br-card spk-st-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + blank + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  var base = (day - 1) * PER;
  function paint(fresh) {
    var doneToday = placed.length === W.length;
    var onB = {}, onL = {};
    placed.forEach(function (i) { (piece[i].kind === 'b' ? onB : onL)[piece[i].k] = 1; });
    box.querySelectorAll('.bm').forEach(function (el) {
      var k = +el.getAttribute('data-b');
      var on = k < base || onB[k] || (doneToday && k < base + PER);
      el.classList.toggle('on', !!on); el.classList.toggle('old', k < base);
    });
    box.querySelectorAll('.lp').forEach(function (el) {
      var k = +el.getAttribute('data-l');
      var on = k < base || onL[k] || (doneToday && k < base + PER);
      el.classList.toggle('on', !!on); el.classList.toggle('old', k < base);
    });
    if (fresh !== null && fresh !== undefined && !REDUCED) {
      var p = piece[fresh], el = box.querySelector(p.kind === 'b' ? '.bm[data-b="' + p.k + '"]' : '.lp[data-l="' + p.k + '"]');
      /* the window pops from its inner group: the outer one carries the
         SVG translate, which a CSS transform would override mid-animation */
      if (el && p.kind === 'l') el = el.querySelector('.in');
      if (el) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    }
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> lights burning' + (day > 1 ? ' · evening ' + day + ' of 4' : '') + '.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var last = day >= 4, win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = last ? (cfg.win || 'The light reaches all the way across, and on the far shore a light answers.')
                         : (cfg.winDay || 'These lights are burning. The next lesson’s words carry the light farther.');
    box.classList.add('done'); if (last) box.classList.add('across');
    paint(null);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. <b>' + esc(a) + '</b> means ' + esc(M[a] || '…') + '. Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(i); wgSfx('chime'); wgClip(i + 1); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(null); count();
  if (placed.length === W.length) finish(true);
};

/* ── The Way to the Boat (NTS week 18): ceed, cede and cess all mean
   "to go". The night of Chapters 9–12 at Uncle Henrik's farm: no lights
   allowed, only starlight. Each right word reveals the next stretch of
   the path from the farmhouse, past the apple tree, through the woods
   and across the meadow. Four stretches a lesson; day 4 reaches the
   harbor, where Henrik's boat is waiting. Nobody walks it: the path
   itself is what moves. ── */
WORDGAME.path = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  var PER = 4, base = (day - 1) * PER, f = function (n) { return (+n).toFixed(1); };
  var P = [[80,158],[100,166],[124,170],[148,168],[172,176],[196,186],[222,192],[250,190],[278,184],
           [306,188],[334,198],[362,204],[392,200],[424,192],[458,196],[494,206],[528,214]];
  var segs = '', under = '';
  for (var k = 0; k < P.length - 1; k++) {
    var a = P[k], b = P[k + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + (k % 2 ? 2 : -2);
    var d = 'M' + a[0] + ' ' + a[1] + ' Q' + f(mx) + ' ' + f(my) + ' ' + b[0] + ' ' + b[1];
    under += '<path class="dim" d="' + d + '"/>';
    segs += '<g class="sg" data-s="' + k + '"><path class="gl" d="' + d + '"/><path class="ln" pathLength="1" d="' + d + '"/></g>';
  }
  var field = '', seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  for (var s = 0; s < 90; s++) field += '<circle class="fs' + (s % 3) + '" cx="' + f(rnd() * 640) + '" cy="' + f(rnd() * 132) + '" r="' + f(rnd() * 0.9 + 0.35) + '"/>';
  var trees = '';
  for (var t = 0; t < 26; t++) {
    var tx = 170 + t * 9.6 + (t % 3) * 2, ty = 150 + (t % 4) * 3, th = 24 + (t * 7) % 16;
    trees += '<path d="M' + f(tx) + ' ' + f(ty - th) + ' L' + f(tx - 7) + ' ' + f(ty) + ' L' + f(tx + 7) + ' ' + f(ty) + ' Z"/>';
  }
  var front = '';
  [[214, 206], [268, 202], [318, 212], [376, 214]].forEach(function (p) {
    front += '<path d="M' + p[0] + ' ' + (p[1] - 30) + ' L' + (p[0] - 9) + ' ' + p[1] + ' L' + (p[0] + 9) + ' ' + p[1] + ' Z"/>';
  });
  var waves = [0, 1, 2, 3, 4].map(function (i) {
    var y = 196 + i * 13, x = 548 + (i * 37) % 70;
    return '<path d="M' + x + ' ' + y + ' q 8 -3 16 0 t 16 0"/>';
  }).join('');

  var svg =
    '<svg class="spk-pa-svg" viewBox="0 0 640 260" role="img" aria-label="Night at Uncle Henrik’s farm. A path runs from the farmhouse past an apple tree, through dark woods and across a meadow to a small harbor where a fishing boat waits.">' +
    '<defs><linearGradient id="spkPaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070D24"/><stop offset=".75" stop-color="#16244A"/><stop offset="1" stop-color="#26365E"/></linearGradient><radialGradient id="spkPaHalo"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="640" height="170" fill="url(#spkPaSky)"/>' +
    '<g class="field">' + field + '</g>' +
    '<g class="clouds"><ellipse cx="190" cy="40" rx="70" ry="5"/><ellipse cx="430" cy="62" rx="90" ry="6"/><ellipse cx="560" cy="30" rx="50" ry="4"/></g>' +
    '<rect class="sea" x="440" y="146" width="200" height="114"/>' +
    '<path class="far" d="M470 147 C520 143 560 142 600 144 L640 145 L640 149 L470 149 Z"/>' +
    '<text class="lbl" x="560" y="138">Sverige</text>' +
    '<g class="waves">' + waves + '</g>' +
    '<path class="land" d="M0 146 C120 140 300 142 470 146 C500 160 528 190 548 260 L0 260 Z"/>' +
    '<path class="meadow" d="M400 196 C440 186 480 190 520 206"/>' +
    '<g class="woods">' + trees + '</g>' +
    '<g class="house"><rect x="34" y="134" width="50" height="22"/><path class="roof" d="M28 136 L59 116 L90 136 Z"/>' +
      '<rect class="hw" x="42" y="141" width="6" height="6"/><rect class="hw" x="70" y="141" width="6" height="6"/><rect class="door" x="56" y="144" width="7" height="12"/></g>' +
    '<g class="tree"><path d="M136 168 C137 158 134 152 138 146 M138 150 C132 146 128 140 124 138 M138 148 C144 142 150 141 154 136"/><ellipse cx="139" cy="136" rx="18" ry="11"/></g>' +
    '<g class="trail">' + under + segs + '</g>' +
    '<g class="woods front">' + front + '</g>' +
    '<g class="pier"><rect x="526" y="214" width="40" height="3"/><rect x="532" y="217" width="2" height="9"/><rect x="556" y="217" width="2" height="9"/></g>' +
    '<g class="boat"><path class="hull" d="M566 222 L612 222 L604 233 L574 233 Z"/><rect class="mast" x="588" y="190" width="1.6" height="32"/><path class="sail" d="M590 194 L606 216 L590 216 Z"/><circle class="halo" cx="590" cy="222" r="26"/></g>' +
    '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-path';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'The Way to the Boat') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'Find the path in the dark') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-pa-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones spk-pa-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card spk-pa-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var lit = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    box.querySelectorAll('.sg').forEach(function (el) {
      var k = +el.getAttribute('data-s');
      el.classList.toggle('on', k < lit); el.classList.toggle('old', k < base);
      if (fresh && k === lit - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> stretches of path found' + (day > 1 ? ' · night ' + day + ' of 4' : '') + '.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var last = day >= 4, win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = last ? (cfg.win || 'The path reaches the harbor, where the boat is waiting.')
                         : (cfg.winDay || 'This stretch of the path is clear. The next lesson’s words carry it farther.');
    box.classList.add('done'); if (last) box.classList.add('across');
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('chime'); wgClip(i + 1); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

WORDGAME.candles = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  var PER = 4, base = (day - 1) * PER, f = function (n) { return (+n).toFixed(1); };
  /* four tall Copenhagen town houses; each has a 2 x 2 grid of candle windows */
  var B = [{ x: 40, w: 120, top: 70, c: 'h0', g: 'step' }, { x: 170, w: 130, top: 56, c: 'h1', g: 'curve' },
           { x: 310, w: 118, top: 74, c: 'h2', g: 'step' }, { x: 438, w: 134, top: 60, c: 'h3', g: 'curve' }];
  var houses = '', wins = '', slots = [];
  B.forEach(function (b, bi) {
    var r = b.x + b.w, mid = b.x + b.w / 2, t = b.top;
    var gable = b.g === 'step'
      ? 'M' + b.x + ' ' + (t + 30) + ' L' + (b.x + 14) + ' ' + (t + 30) + ' L' + (b.x + 14) + ' ' + (t + 18) + ' L' + (b.x + 30) + ' ' + (t + 18) + ' L' + (b.x + 30) + ' ' + (t + 6) + ' L' + (mid - 12) + ' ' + (t + 6) + ' L' + (mid - 12) + ' ' + (t - 6) + ' L' + (mid + 12) + ' ' + (t - 6) + ' L' + (mid + 12) + ' ' + (t + 6) + ' L' + (r - 30) + ' ' + (t + 6) + ' L' + (r - 30) + ' ' + (t + 18) + ' L' + (r - 14) + ' ' + (t + 18) + ' L' + (r - 14) + ' ' + (t + 30) + ' L' + r + ' ' + (t + 30) + ' L' + r + ' 230 L' + b.x + ' 230 Z'
      : 'M' + b.x + ' ' + (t + 34) + ' C' + (b.x + 10) + ' ' + (t + 30) + ' ' + (b.x + 22) + ' ' + (t + 22) + ' ' + (mid - 16) + ' ' + (t + 6) + ' C' + (mid - 10) + ' ' + (t - 8) + ' ' + (mid + 10) + ' ' + (t - 8) + ' ' + (mid + 16) + ' ' + (t + 6) + ' C' + (r - 22) + ' ' + (t + 22) + ' ' + (r - 10) + ' ' + (t + 30) + ' ' + r + ' ' + (t + 34) + ' L' + r + ' 230 L' + b.x + ' 230 Z';
    houses += '<g class="hs ' + b.c + '"><path d="' + gable + '"/>' +
              '<rect class="dr" x="' + f(mid - 9) + '" y="204" width="18" height="26" rx="8"/>' +
              '<rect class="cn" x="' + b.x + '" y="' + (t + 40) + '" width="' + b.w + '" height="3"/></g>';
    /* an attic window that never lights, for depth */
    wins += '<rect class="dk" x="' + f(mid - 6) + '" y="' + (t + 14) + '" width="12" height="14" rx="5"/>';
    [0, 1].forEach(function (row) {
      [0, 1].forEach(function (col) {
        var wx = b.x + 22 + col * (b.w - 64), wy = t + 56 + row * 52;
        slots.push({ bi: bi, x: wx, y: wy });
      });
    });
  });
  /* the order the windows light: spread across the street, never two in one house in a row */
  var ORDER = [0, 6, 9, 15, 3, 5, 10, 12, 1, 7, 8, 14, 2, 4, 11, 13];
  ORDER.forEach(function (si, k) {
    var s = slots[si], cx = s.x + 10;
    wins += '<g class="wn" data-k="' + k + '">' +
      '<rect class="pane" x="' + s.x + '" y="' + s.y + '" width="20" height="28" rx="2"/>' +
      '<rect class="glow" x="' + (s.x - 6) + '" y="' + (s.y - 6) + '" width="32" height="40" rx="9"/>' +
      '<g class="cd"><rect class="wax" x="' + f(cx - 1.6) + '" y="' + (s.y + 15) + '" width="3.2" height="11" rx=".8"/>' +
      '<path class="fl" d="M' + cx + ' ' + (s.y + 7) + ' C' + f(cx + 2.6) + ' ' + (s.y + 10) + ' ' + f(cx + 2) + ' ' + (s.y + 14) + ' ' + cx + ' ' + (s.y + 15) + ' C' + f(cx - 2) + ' ' + (s.y + 14) + ' ' + f(cx - 2.6) + ' ' + (s.y + 10) + ' ' + cx + ' ' + (s.y + 7) + ' Z"/></g>' +
      '<path class="mul" d="M' + cx + ' ' + s.y + ' V' + (s.y + 28) + ' M' + s.x + ' ' + (s.y + 12) + ' H' + (s.x + 20) + '"/>' +
      '</g>';
  });
  var field = '', seed = 11;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  for (var s2 = 0; s2 < 70; s2++) field += '<circle class="fs' + (s2 % 3) + '" cx="' + f(rnd() * 640) + '" cy="' + f(rnd() * 70) + '" r="' + f(rnd() * 0.9 + 0.35) + '"/>';
  var flags = B.map(function (b) {
    var px = b.x + b.w - 18, py = b.top + 44;
    return '<g class="fg"><rect class="pole" x="' + px + '" y="' + (py - 26) + '" width="1.4" height="28"/>' +
           '<g class="cloth"><rect x="' + (px + 1.4) + '" y="' + (py - 26) + '" width="18" height="12" fill="#C8102E"/>' +
           '<rect x="' + (px + 6.4) + '" y="' + (py - 26) + '" width="2.4" height="12" fill="#fff"/><rect x="' + (px + 1.4) + '" y="' + (py - 21.2) + '" width="18" height="2.4" fill="#fff"/></g></g>';
  }).join('');

  var svg =
    '<svg class="spk-cw-svg" viewBox="0 0 640 260" role="img" aria-label="A street of tall old Copenhagen houses at night. Their windows are dark, waiting for candles.">' +
    '<defs><linearGradient id="spkCwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1230"/><stop offset=".7" stop-color="#1D2B57"/><stop offset="1" stop-color="#3A3F66"/></linearGradient>' +
    '<radialGradient id="spkCwGlow"><stop offset="0" stop-color="#FFD98A" stop-opacity=".85"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="640" height="260" fill="url(#spkCwSky)"/>' +
    '<g class="field">' + field + '</g>' +
    '<g class="spire"><path d="M600 160 L604 96 L608 160 Z"/><rect x="594" y="160" width="20" height="70"/></g>' +
    '<g class="houses">' + houses + '</g>' +
    '<g class="flags">' + flags + '</g>' +
    '<g class="wins">' + wins + '</g>' +
    '<rect class="street" x="0" y="230" width="640" height="30"/>' +
    '<path class="cobble" d="M0 240 H640 M0 250 H640"/>' +
    '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-candles';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'Candles in the Windows') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'Light the street') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-cw-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones spk-cw-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card spk-cw-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var lit = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    box.querySelectorAll('.wn').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < lit); el.classList.toggle('old', k < base);
      if (fresh && k === lit - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> candles lit' + (day > 1 ? ' · lesson ' + day + ' of 4' : '') + '.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var last = day >= 4, win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = last ? (cfg.win || 'Every window on the street is lit.')
                         : (cfg.winDay || 'Four more candles are burning. The next lesson’s words light more.');
    box.classList.add('done'); if (last) box.classList.add('free');
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('chime'); wgClip(i + 1); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── Sew the quilt (Freedom Train, weeks 20–25): Old Rit's patchwork
   quilt, "green and brown and yellow" (Ch. 2), hangs on its frame in
   the cabin. Each right word part sews one patch in with a running
   stitch; four a lesson, so a week of lessons finishes one quilt of
   sixteen and the North Star is stitched across its middle. Built from
   the day number, like the candles. ── */
WORDGAME.quilt = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  var PER = 4, base = (day - 1) * PER, f = function (n) { return (+n).toFixed(1); };
  var FAB = ['#5E8C4A', '#8A5A33', '#E0B23E', '#3F6B3A', '#B07A45', '#C99A2E', '#6E9B57', '#7A4B2A', '#A9C27A', '#D9A35A'];
  var PAT = ['solid', 'stripe', 'check', 'tri', 'dot', 'stripe', 'tri', 'check', 'solid', 'dot', 'tri', 'stripe', 'check', 'dot', 'solid', 'tri'];
  var S = 46, X0 = 228, Y0 = 36;
  /* the order the patches go in: spread across the quilt, never two side by side in a row */
  var ORDER = [5, 10, 0, 15, 2, 13, 7, 8, 1, 14, 4, 11, 3, 12, 6, 9];
  var pts = '';
  ORDER.forEach(function (si, k) {
    var x = X0 + (si % 4) * S, y = Y0 + Math.floor(si / 4) * S, c1 = FAB[(si * 3) % FAB.length], c2 = FAB[(si * 7 + 4) % FAB.length];
    if (c2 === c1) c2 = FAB[(si + 5) % FAB.length];
    var p = PAT[si], fab = '<rect width="' + S + '" height="' + S + '" fill="' + c1 + '"/>';
    if (p === 'stripe') for (var i = 0; i < 4; i++) fab += '<rect x="' + f(4 + i * 11) + '" width="5" height="' + S + '" fill="' + c2 + '"/>';
    else if (p === 'check') fab += '<rect width="23" height="23" fill="' + c2 + '"/><rect x="23" y="23" width="23" height="23" fill="' + c2 + '"/>';
    else if (p === 'tri') fab += '<path d="M0 ' + S + ' L' + S + ' 0 L' + S + ' ' + S + ' Z" fill="' + c2 + '"/>';
    else if (p === 'dot') for (var j = 0; j < 9; j++) fab += '<circle cx="' + f(7.7 + (j % 3) * 15.3) + '" cy="' + f(7.7 + Math.floor(j / 3) * 15.3) + '" r="3.2" fill="' + c2 + '"/>';
    pts += '<g class="pt" data-k="' + k + '" transform="translate(' + x + ' ' + y + ')">' +
      '<rect class="bk" x=".5" y=".5" width="' + (S - 1) + '" height="' + (S - 1) + '"/>' +
      '<g class="fab">' + fab + '<rect class="st" x="3" y="3" width="' + (S - 6) + '" height="' + (S - 6) + '"/></g></g>';
  });
  var logs = '';
  for (var l = 0; l < 7; l++) logs += '<rect class="lg" x="0" y="' + (l * 34) + '" width="640" height="32" rx="12"/>';
  var ns = 'M320 92 L327 117 L353 117 L332 132 L340 157 L320 142 L300 157 L308 132 L287 117 L313 117 Z';
  var svg =
    '<svg class="spk-qu-svg" viewBox="0 0 640 260" role="img" aria-label="A patchwork quilt hangs on a frame in a log cabin, lit by the fire. Its squares are empty, waiting to be sewn.">' +
    '<defs><radialGradient id="spkQuFire" cx="8%" cy="85%" r="70%"><stop offset="0" stop-color="#F2A54A" stop-opacity=".55"/><stop offset="1" stop-color="#F2A54A" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="spkQuNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1430"/><stop offset="1" stop-color="#22325F"/></linearGradient></defs>' +
    '<rect width="640" height="260" fill="#3B2A1E"/><g class="logs">' + logs + '</g>' +
    '<g class="win"><rect x="500" y="40" width="96" height="78" rx="3" fill="url(#spkQuNight)"/><circle class="ws" cx="560" cy="62" r="2.6"/>' +
      '<circle cx="520" cy="80" r=".9" fill="#E3E9F8"/><circle cx="584" cy="96" r=".8" fill="#E3E9F8"/><circle cx="540" cy="102" r="1" fill="#E3E9F8"/>' +
      '<path class="frm" d="M500 40 h96 v78 h-96 Z M548 40 v78 M500 79 h96"/></g>' +
    '<rect width="640" height="260" fill="url(#spkQuFire)"/>' +
    '<path class="rope" d="M210 18 Q320 28 430 18"/><rect class="pole" x="214" y="24" width="212" height="6" rx="3"/>' +
    '<rect class="back" x="' + (X0 - 6) + '" y="' + (Y0 - 6) + '" width="' + (4 * S + 12) + '" height="' + (4 * S + 12) + '" rx="3"/>' +
    '<g class="pts">' + pts + '</g>' +
    '<g class="ns"><path d="' + ns + '"/></g>' +
    '<rect class="floor" x="0" y="238" width="640" height="22"/>' +
    '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-quilt';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'Sew the Quilt') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'One patch at a time') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-qu-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var sewn = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    box.querySelectorAll('.pt').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < sewn); el.classList.toggle('old', k < base);
      if (fresh && k === sewn - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> patches sewn' + (day > 1 ? ' · lesson ' + day + ' of 4' : '') + '.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var last = day >= 4, win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = last ? (cfg.win || 'The quilt is finished, and the North Star is stitched across its middle.')
                         : (cfg.winDay || 'Four more patches are sewn in. The next lesson’s words add more.');
    box.classList.add('done'); if (last) box.classList.add('free');
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('thud'); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── Stock the pantry (Mrs. Frisby, week 1): in Ch. 1 she finds eight ears of corn
   in a hollow stump and carries them home to a pantry lined with small stones. Each
   right word part sets one ear on a shelf: four in lesson 1.1, four in lesson 1.3.
   Same tap-or-drag mechanics as the quilt. ── */
WORDGAME.pantry = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  /* two shelves of four; lesson 1.1 fills the top one and lesson 1.3 the bottom one */
  var PER = 4, base = day >= 3 ? PER : 0, last = day >= 3, f = function (n) { return (+n).toFixed(1); };
  var CX = [212, 284, 356, 428], pts = '', st = '';
  for (var k = 0; k < 8; k++) {
    var ker = '';
    for (var r = 0; r < 7; r++) for (var c = 0; c < 3; c++) ker += '<ellipse class="kn' + ((r + c) % 3 ? '' : ' b') + '" cx="' + f(-6 + c * 6) + '" cy="' + f(-19 + r * 6.4) + '" rx="' + (r === 0 || r === 6 ? 2.4 : 3) + '" ry="3"/>';
    pts += '<g transform="translate(' + CX[k % 4] + ' ' + (k < 4 ? 82 : 178) + ')"><path class="gh" d="M0 -29 C10 -22 12 6 7 25 H-7 C-12 6 -10 -22 0 -29 Z"/>' +
      '<g class="pt" data-k="' + k + '"><path class="cob" d="M0 -29 C10 -22 12 6 7 25 H-7 C-12 6 -10 -22 0 -29 Z"/>' + ker +
      '<path class="hk" d="M0 27 C-16 24 -19 6 -15 -9 C-9 2 -4 14 0 27 Z"/><path class="hk d" d="M0 27 C16 24 19 6 15 -9 C9 2 4 14 0 27 Z"/></g></g>';
  }
  /* the pantry walls: small stones set in the earth (Ch. 1) */
  for (var y = 0; y < 8; y++) for (var x = 0; x < 15; x++) {
    var h = (x * 37 + y * 53) % 17;
    st += '<ellipse class="sn s' + (h % 4) + '" cx="' + f(x * 46 + (y % 2 ? 23 : 0) + h % 5) + '" cy="' + f(y * 32 + 14 + h % 4) + '" rx="' + f(20 + h % 4) + '" ry="' + f(12.5 + h % 3) + '"/>';
  }
  var svg =
    '<svg class="spk-pn-svg" viewBox="0 0 640 250" role="img" aria-label="A small pantry dug into the earth and lined with stones. Two wooden shelves wait for eight ears of corn.">' +
    '<defs><radialGradient id="spkPnGlow" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="#FFE2A0" stop-opacity=".5"/><stop offset=".6" stop-color="#FFE2A0" stop-opacity="0"/><stop offset="1" stop-color="#1A120B" stop-opacity=".5"/></radialGradient></defs>' +
    '<rect width="640" height="250" fill="#4B3828"/><g>' + st + '</g>' +
    '<path class="nook" d="M150 226 V88 Q150 26 212 26 H428 Q490 26 490 88 V226 Z"/>' +
    '<rect class="sh" x="150" y="109" width="340" height="11" rx="3"/><rect class="sh" x="150" y="205" width="340" height="11" rx="3"/>' +
    '<g class="pts">' + pts + '</g>' +
    '<g class="nuts"><ellipse cx="80" cy="218" rx="12" ry="9"/><ellipse cx="100" cy="222" rx="11" ry="8"/><ellipse cx="90" cy="207" rx="11" ry="8"/><ellipse cx="556" cy="220" rx="12" ry="9"/><ellipse cx="576" cy="218" rx="11" ry="9"/></g>' +
    '<rect class="floor" y="228" width="640" height="22"/><rect class="glow" width="640" height="250" fill="url(#spkPnGlow)"/>' +
    '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-pantry';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'Stock the Pantry') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'One ear at a time') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-pn-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var full = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    box.querySelectorAll('.pt').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < full); el.classList.toggle('old', k < base);
      if (fresh && k === full - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> ears on ' + (last ? 'the second' : 'this') + ' shelf.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = last ? (cfg.win || 'Both shelves are full.')
                         : (cfg.winDay || 'The first shelf is full.');
    box.classList.add('done'); if (last) box.classList.add('free');
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('thud'); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── The way to the rats (Mrs. Frisby, week 2): lesson 2.1 lights the way over the
   forest to the old tree (Ch. 7); lesson 2.3 moves four thorny branches off the hidden
   path to the stone doorway (Ch. 9). Places only, no characters. Same mechanics as the
   pantry. ── */
WORDGAME.way = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  /* lesson 1 of the week: the way over the forest, four lights. Lesson 3: the hidden path, four branches */
  var PER = 4, base = 0, second = day >= 3, f = function (n) { return (+n).toFixed(1); };
  var pts = '', bg = '', k, x;
  if (!second) {
    /* dusk from the air (Ch. 7): garden patch, the river like a snake, pines, and the old bare tree */
    var P = [[170, 132], [286, 82], [402, 74], [500, 98]], seg = ['M92 196 Q118 158 170 132', 'M170 132 Q226 96 286 82', 'M286 82 Q344 66 402 74', 'M402 74 Q458 78 500 98'];
    for (k = 0; k < 4; k++) pts += '<path class="gh" d="' + seg[k] + '"/><circle class="gh" cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="8"/>' +
      '<g class="pt lt" data-k="' + k + '"><path class="tr" d="' + seg[k] + '"/><circle class="ha" cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="20"/><circle class="st" cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="7"/></g>';
    for (k = 0; k < 46; k++) { x = (k * 137) % 640; bg += '<circle class="tp t' + (k % 3) + '" cx="' + x + '" cy="' + f(176 + (k * 29) % 34 + (x > 420 ? 6 : 0)) + '" r="' + (15 + k % 7) + '"/>'; }
    var svgIn = '<defs><linearGradient id="spkWySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2550"/><stop offset=".6" stop-color="#5B4B7E"/><stop offset="1" stop-color="#D98B5F"/></linearGradient><radialGradient id="spkWyGl"><stop offset="0" stop-color="#FFE7AE" stop-opacity=".95"/><stop offset=".45" stop-color="#FFD978" stop-opacity=".45"/><stop offset="1" stop-color="#FFD978" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="640" height="250" fill="url(#spkWySky)"/><circle class="moon" cx="592" cy="40" r="15"/>' +
      '<path class="hill" d="M0 150 L70 108 L140 142 L230 98 L330 146 L420 112 L520 148 L640 116 V250 H0 Z"/><g>' + bg + '</g>' +
      '<path class="ground" d="M0 214 Q160 200 330 218 T640 214 V250 H0 Z"/><path class="river" d="M236 250 Q276 232 252 218 T300 196 Q330 184 306 172"/>' +
      '<g class="patch"><rect x="46" y="196" width="66" height="30" rx="2"/><path d="M52 203 H106 M52 211 H106 M52 219 H106"/></g>' +
      '<g class="pine"><path d="M470 214 L484 146 L498 214 Z"/><path d="M590 214 L606 140 L622 214 Z"/><path d="M560 218 L572 168 L584 218 Z"/></g>' +
      '<g class="old"><path d="M520 222 C530 180 524 140 528 96 L518 66 L532 84 L538 48 L544 86 L562 62 L552 100 C556 146 548 184 562 222 Z"/><path class="lb" d="M530 128 L486 112 M550 132 L588 108 M530 160 L502 156"/></g>' +
      '<ellipse class="glow" cx="540" cy="112" rx="38" ry="40"/><ellipse class="hole" cx="540" cy="112" rx="7" ry="9"/>';
  } else {
    /* inside the rosebush (Ch. 9): a trail, four thorny branches, and the arched doorway lined with stone */
    var BX = [150, 250, 350, 446];
    for (k = 0; k < 4; k++) {
      var th = ''; for (var t = 0; t < 6; t++) th += '<path class="th" d="M' + (t % 2 ? 3 : -3) + ' ' + (28 + t * 28) + ' l' + (t % 2 ? 11 : -11) + ' -7 l' + (t % 2 ? -8 : 8) + ' 13 Z"/>';
      pts += '<g transform="translate(' + BX[k] + ' 14)"><g class="pt br" data-k="' + k + '"><path class="bh" d="M0 0 C16 54 -14 108 4 196"/>' + th +
        '<path class="lf" d="M4 52 q20 -14 26 4 q-16 10 -26 -4 M-2 118 q-22 -12 -26 6 q16 8 26 -6"/><circle class="ro" cx="2" cy="84" r="9"/><circle class="ri" cx="2" cy="84" r="4"/></g></g>';
    }
    for (k = 0; k < 60; k++) bg += '<ellipse class="lv v' + (k % 3) + '" cx="' + ((k * 107) % 640) + '" cy="' + f((k * k * 7 + k * 31) % 78) + '" rx="' + (22 + k % 9) + '" ry="' + (13 + k % 5) + '"/>';
    var ar = ''; for (k = 0; k < 7; k++) { var an = Math.PI * (1 - k / 6); ar += '<rect class="ss" x="-8" y="-7" width="16" height="14" rx="3" transform="translate(' + f(560 + 36 * Math.cos(an)) + ' ' + f(158 - 36 * Math.sin(an)) + ') rotate(' + f(90 - an * 180 / Math.PI) + ')"/>'; }
    var svgIn = '<defs><linearGradient id="spkWyIn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1E2A1C"/><stop offset="1" stop-color="#4C6B38"/></linearGradient><radialGradient id="spkWyGl"><stop offset="0" stop-color="#FFE7AE" stop-opacity=".95"/><stop offset=".45" stop-color="#FFD978" stop-opacity=".45"/><stop offset="1" stop-color="#FFD978" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="640" height="250" fill="url(#spkWyIn)"/><g>' + bg + '</g><path class="moss" d="M0 212 Q200 198 420 206 T640 200 V250 H0 Z"/><path class="trail" d="M0 238 Q220 216 540 210 L586 210 Q300 226 60 250 H0 Z"/>' +
      '<path class="mound" d="M492 212 Q500 108 560 104 Q622 108 632 212 Z"/><path class="door" d="M530 210 V160 Q530 130 560 130 Q590 130 590 160 V210 Z"/><ellipse class="glow" cx="560" cy="180" rx="74" ry="66"/>' +
      '<g><rect class="ss" x="515" y="166" width="15" height="20" rx="3"/><rect class="ss" x="515" y="189" width="15" height="21" rx="3"/><rect class="ss" x="590" y="166" width="15" height="20" rx="3"/><rect class="ss" x="590" y="189" width="15" height="21" rx="3"/>' + ar + '</g>';
  }
  var svg = '<svg class="spk-wy-svg" viewBox="0 0 640 250" role="img" aria-label="' + (second ? 'A dark path under a rosebush. Four thorny branches hang across the way to a small stone doorway.' : 'A forest at dusk, seen from the air. A dotted line runs from a garden patch, over a river, to a tall old tree.') + '">' + svgIn + (second ? '<g class="pts">' + pts + '</g>' : pts) + '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-way';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'The Way to the Rats') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'One step at a time') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-wy-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var full = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    box.querySelectorAll('.pt').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < full); el.classList.toggle('old', k < base);
      if (fresh && k === full - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> ' + (second ? 'branches moved.' : 'lights lit.') : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = second ? (cfg.win || 'The path is clear.')
                         : (cfg.winDay || 'The way is lit.');
    box.classList.add('done'); if (second) box.classList.add('free');
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('thud'); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── Nicodemus's map and the maze (Mrs. Frisby, week 3): in lesson 3.1 each right word
   moves the house one step closer to the lee of the stone (Ch. 13); in lesson 3.3 each
   right word opens one gate of the maze (Ch. 16). Places and objects only. Same
   mechanics as the pantry. ── */
WORDGAME.plan = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  /* lesson 1 of the week: Nicodemus's map, the house moves in four steps. Lesson 3: the maze, four gates */
  var PER = 4, base = 0, second = day >= 3, f = function (n) { return (+n).toFixed(1); };
  var pts = '', bg = '', k, x, y, POS, svgIn;
  if (!second) {
    /* the garden from above (Ch. 13): furrows curve around the big stone and leave a safe spot behind it */
    POS = [[196, 176], [262, 200], [336, 202], [398, 172], [436, 126]];
    for (k = 0; k < 13; k++) {
      y = 28 + k * 16.4; var d = y - 126, push = Math.max(0, 62 - Math.abs(d)) * (d < 0 ? -1 : 1);
      if (Math.abs(d) < 6) { bg += '<path class="fu" d="M44 ' + f(y) + ' H252"/><path class="fu" d="M508 ' + f(y) + ' H596"/>'; continue; }
      bg += '<path class="fu" d="M44 ' + f(y) + ' H214 C260 ' + f(y) + ' 258 ' + f(y + push) + ' 312 ' + f(y + push) + ' H352 C430 ' + f(y + push) + ' 452 ' + f(y) + ' 506 ' + f(y) + ' H596"/>';
    }
    for (k = 1; k < 5; k++) pts += '<path class="gh" d="M' + POS[k - 1].join(' ') + ' L' + POS[k].join(' ') + '"/><g class="pt fp" data-k="' + (k - 1) + '"><circle cx="' + f((POS[k - 1][0] + POS[k][0]) / 2) + '" cy="' + f((POS[k - 1][1] + POS[k][1]) / 2) + '" r="4"/></g>';
    svgIn = '<rect class="tb" width="640" height="250"/><path class="pp" d="M24 14 L618 9 L622 238 L20 243 Z"/><g>' + bg + '</g>' +
      '<path class="safe" d="M368 88 Q440 100 486 126 Q440 154 368 166 Z"/><path class="stone" d="M262 126 Q258 78 312 74 Q372 66 384 104 Q396 146 352 168 Q292 184 262 126 Z"/><path class="crk" d="M296 98 L318 116 L312 140 M340 92 L352 112"/>' +
      '<g class="pts">' + pts + '</g><g class="mv"><rect class="hs" x="-19" y="-13" width="38" height="26" rx="2"/><rect class="hh" x="-12" y="-7" width="10" height="14"/><rect class="hh" x="3" y="-7" width="10" height="14"/></g>' +
      '<text class="lb" x="323" y="60">big stone</text><text class="lb" x="520" y="98">safe spot</text><path class="ar" d="M512 104 L478 118"/><path class="pen" d="M566 226 L606 188 L612 194 L572 232 L562 236 Z"/>';
  } else {
    /* the maze (Ch. 16) from above: a straight way with four gates, and wrong turns off it that go nowhere */
    POS = [[52, 126], [160, 126], [268, 126], [376, 126], [498, 126]];
    var GX = [106, 214, 322, 430];
    for (k = 0; k < 4; k++) pts += '<g class="pt gt" data-k="' + k + '"><rect class="gb" x="' + (GX[k] - 5) + '" y="102" width="10" height="48" rx="3"/><path class="gz" d="M' + (GX[k] - 2) + ' 108 l5 8 h-6 l6 10 h-6 l6 10 h-6 l4 8"/></g>';
    svgIn = '<rect class="fl" width="640" height="250"/><path class="hl" d="M18 102 H470 V150 H18 Z M60 30 H96 V102 H60 Z M60 30 H190 V60 H60 Z M136 150 H172 V222 H136 Z M136 194 H288 V222 H136 Z M246 34 H282 V102 H246 Z M246 34 H400 V62 H246 Z M352 150 H388 V222 H352 Z M352 194 H456 V222 H352 Z"/>' +
      '<path class="wl" d="M18 102 H60 V30 H190 V60 H96 V102 H246 V34 H400 V62 H282 V102 H470 M18 150 H136 V222 H288 V194 H172 V150 H352 V222 H456 V194 H388 V150 H470 M18 102 V150"/>' +
      '<rect class="sky" x="470" y="0" width="170" height="250"/><path class="lawn" d="M470 118 Q540 104 640 116 V250 H470 Z"/><g class="bush"><circle cx="566" cy="112" r="20"/><circle cx="592" cy="106" r="24"/><circle cx="618" cy="114" r="20"/></g><circle class="sun" cx="604" cy="42" r="17"/><path class="wl" d="M470 0 V102 M470 150 V250"/>' +
      '<g class="pts">' + pts + '</g><g class="mv"><circle class="ha" r="17"/><circle class="st" r="8"/></g>';
  }
  var svg = '<svg class="spk-pl-svg" viewBox="0 0 640 250" role="img" aria-label="' + (second ? 'A maze seen from above. Four gates block the way to a green lawn.' : 'A pencil map of a garden. Plow lines curve around a big stone and leave a safe spot behind it. A small block sits in the way of the plow.') + '">' + svgIn + '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-plan';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'Nicodemus’s Map') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'One step at a time') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-pl-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var full = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    var mv = box.querySelector('.mv'), at = POS[Math.min(4, full)];
    if (mv) mv.style.transform = 'translate(' + at[0] + 'px,' + at[1] + 'px)';
    box.querySelectorAll('.pt').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < full); el.classList.toggle('old', k < base);
      if (fresh && k === full - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> ' + (second ? 'gates open.' : 'moves made.') : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = second ? (cfg.win || 'All four gates are open.')
                         : (cfg.winDay || 'The house is safe behind the stone.');
    box.classList.add('done'); if (second) box.classList.add('free');
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('thud'); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── The rats' plow and the first field (Mrs. Frisby, week 4): in lesson 4.1 each right word
   adds one part to the plow (Ch. 20); in lesson 4.3 each right word plants one row in
   Thorn Valley (Ch. 22). Places and objects only. Same mechanics as the pantry. ── */
WORDGAME.valley = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  /* lesson 1 of the week: the workshop, four parts of the plow. Lesson 3: the clearing in the valley, four rows */
  var PER = 4, base = 0, second = day >= 3, f = function (n) { return (+n).toFixed(1); };
  var pts = '', bg = '', k, x, svgIn;
  if (!second) {
    /* the rats' workshop (Ch. 20): a cave with light bulbs, a bench, and a plow that comes together on it */
    for (k = 0; k < 5; k++) { x = 80 + k * 120; bg += '<path class="wr" d="M' + x + ' 0 V' + (22 + (k % 2) * 8) + '"/><circle class="gl" cx="' + x + '" cy="' + (32 + (k % 2) * 8) + '" r="24"/><circle class="bu" cx="' + x + '" cy="' + (32 + (k % 2) * 8) + '" r="8"/>'; }
    var BODY = 'M196 176 C226 116 300 92 398 96 L404 122 C326 122 270 144 246 182 Z', PT = 'M196 176 L246 182 L172 202 Z', RING = 'M318 92 a16 16 0 1 1 26 0', ROPE = 'M344 74 C404 46 470 88 520 132';
    svgIn = '<rect class="rk" width="640" height="250"/><path class="cr" d="M0 70 L46 96 L30 140 M640 60 L590 92 L612 150 M150 60 L176 84"/>' + bg +
      '<rect class="bn" x="96" y="202" width="452" height="16" rx="3"/><path class="bl" d="M128 218 V250 M516 218 V250"/>' +
      '<g class="gh"><path d="' + BODY + '"/><path d="' + PT + '"/><path d="' + RING + '"/><path d="' + ROPE + '"/></g>' +
      '<g class="pts"><g class="pt" data-k="0"><path class="wd" d="' + BODY + '"/><path class="wg" d="M240 160 C272 126 326 110 392 110 M258 164 C288 136 336 120 396 118"/></g>' +
      '<g class="pt" data-k="1"><path class="mt" d="' + PT + '"/><circle class="rv" cx="214" cy="180" r="2.6"/><circle class="rv" cx="229" cy="182" r="2.6"/></g>' +
      '<g class="pt" data-k="2"><path class="rg" d="' + RING + '"/></g>' +
      '<g class="pt" data-k="3"><path class="ro" d="' + ROPE + '"/><path class="hr" d="M520 132 q-20 10 -14 34 q14 14 28 0 q8 -24 -14 -34 M520 132 q22 2 34 26 q-4 18 -22 14"/></g></g>';
  } else {
    /* the clearing in Thorn Valley (Ch. 22): cliffs all around, a pond, and four rows waiting for seeds */
    for (k = 0; k < 4; k++) {
      var y = 152 + k * 25, x0 = 92 - k * 16, x1 = 420 + k * 14, n = 9 + k; pts += '<g class="pt" data-k="' + k + '">';
      for (x = 0; x < n; x++) { var cx = x0 + 14 + x * (x1 - x0 - 28) / (n - 1), h = 11 + k * 2.4; pts += '<path class="sp" d="M' + f(cx) + ' ' + y + ' V' + f(y - h) + ' M' + f(cx) + ' ' + f(y - h * .55) + ' q-8 -1 -9 -9 q8 0 9 9 M' + f(cx) + ' ' + f(y - h * .7) + ' q8 -1 9 -9 q-8 0 -9 9"/>'; }
      pts += '</g>'; bg += '<path class="rw" d="M' + x0 + ' ' + y + ' H' + x1 + '"/>';
    }
    svgIn = '<rect class="sk" width="640" height="250"/><circle class="su" cx="520" cy="38" r="18"/><path class="m1" d="M0 96 L70 34 L132 78 L214 18 L300 82 L378 30 L462 86 L548 40 L640 98 V250 H0 Z"/><path class="m2" d="M0 118 L60 92 L150 112 L260 88 L360 110 L470 90 L560 112 L640 94 V250 H0 Z"/>' +
      '<path class="tr" d="M8 128 l12 -30 l12 30 Z M34 130 l11 -26 l11 26 Z M566 128 l12 -32 l12 32 Z M592 130 l12 -28 l12 28 Z M540 128 l10 -22 l10 22 Z"/><rect class="gs" y="126" width="640" height="124"/><ellipse class="po" cx="560" cy="176" rx="66" ry="25"/><path class="rp" d="M526 172 h28 M556 184 h34"/>' +
      '<path class="so" d="M96 134 H416 L484 238 H34 Z"/>' + bg + '<g class="pts">' + pts + '</g>';
  }
  var svg = '<svg class="spk-vl-svg" viewBox="0 0 640 250" role="img" aria-label="' + (second ? 'A green valley with steep mountains all around, a pond, and a dirt field with four empty rows.' : 'A workshop in a cave, lit by light bulbs. A small plow is being built on the workbench.') + '">' + svgIn + '</svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-valley';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'The Rats’ Workshop') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'One step at a time') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-vl-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var full = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    box.querySelectorAll('.pt').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < full); el.classList.toggle('old', k < base);
      if (fresh && k === full - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> ' + (second ? 'words planted.' : 'words built.') : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = second ? (cfg.win || 'All four rows are planted.')
                         : (cfg.winDay || 'The plow is finished.');
    box.classList.add('done'); if (second) box.classList.add('free');
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('thud'); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── Move the house (Mrs. Frisby, week 5): in lesson 5.1 each right word is one step of moving the
   cement block to its new hole behind the stone (Ch. 25): towers up, lift, roll, lower.
   Things and places only. Same mechanics as the pantry. ── */
WORDGAME.heave = function (cfg, act, game, W) {
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  /* a side view of the garden at night: the old hole, the big stone, and the new hole behind it (Ch. 25) */
  var PER = 4, base = 0, second = false, POS = [[0, 0], [0, 0], [0, -62], [346, -62], [346, 0]], k;
  function tower(x) { return '<path class="tw" d="M' + x + ' 152 V62 M' + (x + 122) + ' 152 V62"/><path class="ld" d="M' + (x - 5) + ' 84 h10 M' + (x - 5) + ' 106 h10 M' + (x - 5) + ' 128 h10 M' + (x + 117) + ' 84 h10 M' + (x + 117) + ' 106 h10 M' + (x + 117) + ' 128 h10"/><path class="br" d="M' + (x - 12) + ' 60 H' + (x + 134) + '"/><circle class="pu" cx="' + (x + 38) + '" cy="68" r="7"/><circle class="pu" cx="' + (x + 84) + '" cy="68" r="7"/>'; }
  var stars = ''; [[40, 26], [118, 48], [196, 20], [262, 40], [330, 18], [408, 46], [470, 22], [612, 30], [590, 62], [24, 70]].forEach(function (q) { stars += '<circle class="st" cx="' + q[0] + '" cy="' + q[1] + '" r="1.8"/>'; });
  var svg = '<svg class="spk-hv-svg" viewBox="0 0 640 250" role="img" aria-label="A garden at night. Mrs. Frisby’s house is a cement block sitting in a hole. A new hole is ready on the other side of a big stone.">' +
    '<rect class="sk" width="640" height="250"/>' + stars + '<circle class="mo" cx="540" cy="38" r="20"/><path class="hl" d="M0 128 C120 104 220 122 320 112 C430 102 540 124 640 108 V160 H0 Z"/>' +
    '<path class="bg" d="M262 154 C254 96 292 60 330 62 C374 64 402 104 396 154 Z"/><path class="bs" d="M286 142 C284 108 304 82 326 80"/>' +
    '<rect class="so" y="150" width="640" height="100"/><path class="gr" d="M0 150 H640"/><path class="ho" d="M66 150 V216 H174 V150 Z M412 150 V216 H520 V150 Z"/>' +
    '<g class="pt" data-k="0">' + tower(59) + '</g><g class="pt" data-k="2">' + tower(405) + '</g>' +
    '<g class="mv"><g class="pt" data-k="1"><circle class="ro" cx="88" cy="219" r="6"/><circle class="ro" cx="120" cy="219" r="6"/><circle class="ro" cx="152" cy="219" r="6"/></g>' +
    '<rect class="bk" x="74" y="158" width="92" height="54" rx="4"/><ellipse class="ov" cx="98" cy="185" rx="13" ry="17"/><ellipse class="ov" cx="142" cy="185" rx="13" ry="17"/></g>' +
    '<g class="pt" data-k="3"><path class="tu" d="M540 150 q-4 -22 -14 -28 M540 150 q0 -26 2 -34 M540 150 q6 -20 16 -26 M548 150 q8 -14 18 -16"/><ellipse class="lt" cx="528" cy="150" rx="10" ry="6"/></g></svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-heave';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'One Night to Do It') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'One step at a time') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-hv-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var full = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    var mv = box.querySelector('.mv'), at = POS[Math.min(4, full)];
    if (mv) mv.style.transform = 'translate(' + at[0] + 'px,' + at[1] + 'px)';
    if (mv) mv.querySelectorAll('.ro').forEach(function (r) { r.style.opacity = full >= 4 ? 0 : 1; });   /* the rollers come out at the end */
    box.querySelectorAll('.pt').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < full); el.classList.toggle('old', k < base);
      if (fresh && k === full - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> ' + 'steps done.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = cfg.winDay || cfg.win || 'The house is safe.';
    box.classList.add('done'); 
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('thud'); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── Put the book together (week 6, publishing week): in lesson 6.1 each right base word adds one part
   to a book: pages, thread, cover, title. Same mechanics as the pantry. ── */
WORDGAME.bindery = function (cfg, act, game, W) {
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');

  /* a workbench by a window, with a book that comes together on it: pages, thread, cover, title and ribbon */
  var PER = 4, base = 0;
  var svg = '<svg class="spk-bb-svg" viewBox="0 0 640 250" role="img" aria-label="A wooden workbench by a window. A book is being put together on it.">' +
    '<rect class="wl" width="640" height="250"/><rect class="wn" x="42" y="22" width="132" height="112" rx="4"/><path class="hi" d="M44 112 C80 92 130 116 172 96 V132 H44 Z"/><path class="wf" d="M42 22 H174 V134 H42 Z M108 22 V134 M42 78 H174"/>' +
    '<rect class="bn" y="204" width="640" height="46"/><path class="gn" d="M0 218 H640 M0 234 H640"/>' +
    '<path class="jr" d="M516 160 h44 v44 h-44 Z"/><path class="pc" d="M526 160 L520 112 M538 160 V104 M550 160 L558 116"/><circle class="sp" cx="96" cy="190" r="14"/><circle class="sq" cx="96" cy="190" r="5"/>' +
    '<g class="gh"><rect x="222" y="62" width="196" height="142" rx="6"/></g>' +
    '<g class="pt" data-k="0"><rect class="pa" x="232" y="68" width="192" height="130" rx="3"/><path class="ln" d="M262 92 H400 M262 108 H392 M262 124 H400 M262 140 H380 M262 156 H398 M262 172 H350"/></g>' +
    '<g class="pt" data-k="1"><path class="th" d="M242 76 V92 M242 100 V116 M242 124 V140 M242 148 V164 M242 172 V188"/></g>' +
    '<g class="pt" data-k="2"><path class="cv" d="M222 68 q0 -8 8 -8 H424 q6 0 6 6 V198 q0 6 -6 6 H230 q-8 0 -8 -8 Z"/><path class="cs" d="M246 60 V204"/><rect class="ce" x="258" y="72" width="160" height="120" rx="4"/></g>' +
    '<g class="pt" data-k="3"><rect class="lb" x="282" y="92" width="112" height="46" rx="4"/><text class="tx" x="338" y="112" text-anchor="middle">A True</text><text class="tx" x="338" y="130" text-anchor="middle">Story</text><path class="st" d="M338 150 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1 Z"/><path class="rb" d="M396 60 V46 h12 V60 M396 204 v22 l6 -6 l6 6 v-22"/></g></svg>';

  var box = document.createElement('div');
  box.className = 'spk-wg spk-bindery';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'The Book Bench') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'One step at a time') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-bb-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);

  function paint(fresh) {
    var full = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    box.querySelectorAll('.pt').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < full); el.classList.toggle('old', k < base);
      if (fresh && k === full - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> ' + 'parts added.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = cfg.winDay || cfg.win || 'The book is finished.';
    box.classList.add('done'); 
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('thud'); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

/* ── Fill the Treasure Chamber (Prince Caspian, weeks 26–30; Bethany, Nov 19 2026).
   The children find the ruined castle's treasure chamber in Ch. 2: a dark vault with
   empty niches in its walls. Each right word part sets one treasure back in its niche,
   four a lesson, so a week of lessons fills all sixteen and the chamber's torches blaze.
   Same tap-or-drag mechanics as the quilt; generic treasures (no book illustrations). ── */
WORDGAME.treasure = function (cfg, act, game, W) {
  var day = dayNum(LESSON.day);
  var KEY = 'oao.g4ela.wg.' + LID;
  var placed = (Sparkle.get(KEY, []) || []).filter(function (i) { return i >= 0 && i < W.length; });
  var M = cfg.meanings || {};
  var stones = []; W.forEach(function (w) { if (stones.indexOf(w.a) < 0) stones.push(w.a); });
  game.classList.add('spk-hide');
  var lead = game.previousElementSibling;
  if (lead && lead.classList.contains('callout')) lead.classList.add('spk-hide');
  var PER = 4, base = (day - 1) * PER;
  /* sixteen generic treasures, drawn in a 40x40 box */
  var G = '#E9C46A', D = '#B8862B', R = '#B23A3A', B = '#3D6FB8', E = '#5E9E6B', S = '#D9DEE8';
  var T = [
    '<path d="M6 30 L10 14 L16 24 L20 10 L24 24 L30 14 L34 30 Z" fill="' + G + '" stroke="' + D + '"/><circle cx="20" cy="22" r="2.4" fill="' + R + '"/>',                       /* crown */
    '<path d="M12 6 h16 l-2 12 q-6 6 -12 0 Z" fill="' + G + '" stroke="' + D + '"/><rect x="18.5" y="19" width="3" height="10" fill="' + D + '"/><rect x="12" y="29" width="16" height="4" rx="2" fill="' + G + '"/>',  /* goblet */
    '<rect x="18.5" y="4" width="3" height="24" fill="' + S + '" stroke="#8A93A6"/><rect x="11" y="27" width="18" height="3" rx="1.5" fill="' + G + '"/><rect x="18" y="30" width="4" height="7" fill="' + D + '"/>',  /* sword */
    '<path d="M20 4 L33 9 Q33 26 20 36 Q7 26 7 9 Z" fill="' + B + '" stroke="' + G + '" stroke-width="2"/><path d="M20 10 v20 M12 17 h16" stroke="' + G + '" stroke-width="2"/>',              /* shield */
    '<ellipse cx="20" cy="30" rx="13" ry="4" fill="' + D + '"/><ellipse cx="14" cy="26" rx="5" ry="2" fill="' + G + '"/><ellipse cx="24" cy="24" rx="5" ry="2" fill="' + G + '"/><ellipse cx="19" cy="20" rx="5" ry="2" fill="' + G + '"/>',  /* coins */
    '<path d="M20 6 L30 16 L20 34 L10 16 Z" fill="' + E + '" stroke="#2E6B3B"/><path d="M10 16 h20 M20 6 L16 16 L20 34 L24 16 Z" fill="none" stroke="#BFE3C6" stroke-width=".8"/>',      /* gem */
    '<rect x="7" y="16" width="26" height="16" rx="2" fill="#8A5A33" stroke="' + D + '"/><path d="M7 16 q13 -12 26 0" fill="#A06A3A" stroke="' + D + '"/><rect x="18" y="20" width="4" height="5" fill="' + G + '"/>',  /* chest */
    '<circle cx="20" cy="22" r="9" fill="none" stroke="' + G + '" stroke-width="3.5"/><circle cx="20" cy="12" r="3.2" fill="' + R + '"/>',                                                    /* ring */
    '<path d="M9 26 Q9 8 20 8 Q31 8 31 26 Z" fill="' + S + '" stroke="#8A93A6"/><rect x="9" y="25" width="22" height="4" fill="' + G + '"/><path d="M18 14 h4 v8 h-4 Z" fill="#2A2F3A"/>',     /* helm */
    '<rect x="11" y="9" width="18" height="22" fill="#F2E6C8" stroke="' + D + '"/><circle cx="11" cy="9" r="3" fill="' + D + '"/><circle cx="29" cy="31" r="3" fill="' + D + '"/><path d="M15 15 h10 M15 19 h10 M15 23 h7" stroke="#A88B57"/>',  /* scroll */
    '<path d="M12 34 L12 10 Q22 4 30 14 L30 34 Z" fill="none" stroke="' + G + '" stroke-width="2.5"/><path d="M15 12 v20 M19 10 v22 M23 10 v22 M27 13 v19" stroke="#F4E3B0" stroke-width=".8"/>',  /* harp */
    '<path d="M12 22 q8 -8 16 0 l-2 8 h-12 Z" fill="' + G + '" stroke="' + D + '"/><path d="M28 24 q6 0 5 -5" fill="none" stroke="' + D + '" stroke-width="2"/><path d="M20 14 q3 -4 0 -8 q-3 4 0 8" fill="#F2A54A"/>',  /* lamp */
    '<circle cx="13" cy="20" r="6" fill="none" stroke="' + G + '" stroke-width="3"/><path d="M19 20 h15 M29 20 v5 M33 20 v4" stroke="' + G + '" stroke-width="3"/>',                         /* key */
    '<path d="M20 4 q10 6 6 14 q-2 4 -6 4" fill="none" stroke="' + G + '" stroke-width="2.5"/><path d="M8 30 q12 -16 24 0" fill="none" stroke="' + D + '" stroke-width="3"/><path d="M14 28 L26 20" stroke="' + S + '" stroke-width="1.5"/>',  /* bow */
    '<rect x="18" y="8" width="4" height="24" fill="' + G + '"/><rect x="12" y="30" width="16" height="4" rx="2" fill="' + D + '"/><path d="M20 3 q3 3 0 6 q-3 -3 0 -6" fill="#F2A54A"/>',      /* candlestick */
    '<path d="M8 10 Q20 34 32 10" fill="none" stroke="' + G + '" stroke-width="2.5"/><circle cx="20" cy="25" r="4" fill="' + B + '" stroke="' + G + '"/><circle cx="13" cy="19" r="2" fill="' + R + '"/><circle cx="27" cy="19" r="2" fill="' + R + '"/>'  /* necklace */
  ];
  var ORDER = [5, 10, 0, 15, 2, 13, 7, 8, 1, 14, 4, 11, 3, 12, 6, 9];
  var NW = 52, NH = 44, X0 = 216, Y0 = 34, GX = 4, GY = 6, pts = '';
  ORDER.forEach(function (si, k) {
    var x = X0 + (si % 4) * (NW + GX), y = Y0 + Math.floor(si / 4) * (NH + GY);
    pts += '<g class="pt" data-k="' + k + '" transform="translate(' + x + ' ' + y + ')">' +
      '<path class="bk" d="M0 ' + NH + ' V14 Q' + (NW / 2) + ' -4 ' + NW + ' 14 V' + NH + ' Z"/>' +
      '<g class="fab" transform="translate(' + ((NW - 40) / 2) + ' 4)">' + T[si] + '</g></g>';
  });
  var bricks = '';
  for (var r = 0; r < 12; r++) for (var c = 0; c < 12; c++) bricks += '<rect class="bkk" x="' + (c * 56 - (r % 2) * 28) + '" y="' + (r * 22) + '" width="54" height="20" rx="2"/>';
  var torch = function (x) {
    return '<g class="torch" transform="translate(' + x + ' 70)"><rect x="-3" y="0" width="6" height="34" fill="#5A3A22"/><rect x="-7" y="-2" width="14" height="6" rx="2" fill="#3A2A1E"/>' +
      '<path class="fl" d="M0 -26 q10 12 0 24 q-10 -12 0 -24" /></g>';
  };
  var svg =
    '<svg class="spk-tr-svg" viewBox="0 0 640 260" role="img" aria-label="A dark stone treasure chamber. Sixteen empty niches wait in the wall for their treasures.">' +
    '<defs><radialGradient id="spkTrGlow" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#F2B65A" stop-opacity=".45"/><stop offset="1" stop-color="#F2B65A" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="640" height="260" fill="#25211F"/><g class="bricks">' + bricks + '</g>' +
    '<rect class="glow" width="640" height="260" fill="url(#spkTrGlow)"/>' +
    '<path class="arch" d="M196 238 V40 Q' + (X0 + 2 * (NW + GX)) + ' -14 444 40 V238"/>' +
    '<g class="pts">' + pts + '</g>' + torch(150) + torch(490) +
    '<rect class="floor" x="0" y="238" width="640" height="22"/>' +
    '</svg>';
  var box = document.createElement('div');
  box.className = 'spk-wg spk-treasure';
  box.innerHTML =
    '<div class="spk-wg-head"><span class="spk-wg-kicker">' + esc(cfg.kicker || 'Fill the Treasure Chamber') + '</span>' +
      '<span class="spk-wg-h">' + esc(cfg.h || 'One treasure at a time') + '</span></div>' +
    wgWhy(cfg.why) +
    (cfg.voice ? '<p class="spk-wg-voice">' + esc(cfg.voice) + '</p>' : '') +
    '<div class="spk-tr-scene">' + svg + '</div>' +
    '<p class="spk-wg-ct" aria-live="polite"></p>' +
    '<div class="spk-br-stones" role="group" aria-label="Word parts">' +
      stones.map(function (a) {
        return '<button type="button" class="spk-br-stone" data-a="' + esc(a) + '"><b>' + esc(a) + '</b>' +
               (M[a] ? '<small>' + esc(M[a]) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
    '<div class="spk-br-pile">' +
      W.map(function (w, i) {
        var pre = '', post = '', seen = false;
        [].forEach.call(w.inp.parentNode.childNodes, function (n) {
          if (n === w.inp) { seen = true; return; }
          var t = n.textContent || ''; if (seen) post += t; else pre += t;
        });
        post = post.split(/\s+[—–-]\s+/)[0].trim(); pre = pre.trim();
        return '<button type="button" class="spk-br-card" data-i="' + i + '">' +
               '<span class="w">' + (pre ? '<b>' + esc(pre) + '</b>' : '') + '<span class="blank">?</span>' + (post ? '<b>' + esc(post) + '</b>' : '') + '</span>' +
               '<small>' + esc(w.m) + '</small><span class="spk-wg-miss"></span></button>';
      }).join('') + '</div>' +
    '<div class="spk-wg-win" hidden></div>';
  game.parentNode.insertBefore(box, game);
  function paint(fresh) {
    var put = base + (placed.length === W.length ? PER : Math.min(PER, placed.length));
    box.querySelectorAll('.pt').forEach(function (el) {
      var k = +el.getAttribute('data-k');
      el.classList.toggle('on', k < put); el.classList.toggle('old', k < base);
      if (fresh && k === put - 1 && !REDUCED) { el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop'); }
    });
  }
  function count() {
    var n = placed.length;
    box.querySelector('.spk-wg-ct').innerHTML = n < W.length
      ? '<b>' + n + ' of ' + W.length + '</b> treasures back in place' + (day > 1 ? ' · lesson ' + day + ' of 4' : '') + '.' : '';
  }
  function setCard(i) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    card.classList.add('placed'); card.disabled = true;
    card.querySelector('.blank').textContent = w.a;
    card.querySelector('.spk-wg-miss').innerHTML = '';
  }
  function finish(quiet) {
    W.forEach(function (w) { w.inp.value = w.a; });
    var btn = game.querySelector('.fillin-check-btn');
    try { if (quiet) _origCheckFillIn(btn); else window.checkFillIn(btn); } catch (e) {}
    var last = day >= 4, win = box.querySelector('.spk-wg-win');
    win.hidden = false;
    win.innerHTML = last ? (cfg.win || 'The chamber is full again, and every torch is lit.')
                         : (cfg.winDay || 'Four more treasures are back in their niches.');
    box.classList.add('done'); if (last) box.classList.add('free');
    paint(false);
    if (!quiet) setTimeout(function () { wgSfx('win'); }, 350);
  }
  function miss(i, a) {
    var w = W[i], card = box.querySelector('.spk-br-card[data-i="' + i + '"]');
    var line = (cfg.miss || {})[w.id] ||
      ('Not quite. Try <b>' + esc(a) + '</b> in the blank and read the word out loud. Does it look like a word you know? Read the meaning again: <i>' + esc(w.m) + '</i>.');
    card.querySelector('.spk-wg-miss').innerHTML = line;
    card.classList.remove('nope'); void card.offsetWidth; card.classList.add('nope');
    wgSfx('bonk');
  }
  var selStone = null, selCard = null;
  function clearSel() { selStone = selCard = null; box.querySelectorAll('.sel').forEach(function (e) { e.classList.remove('sel'); }); }
  function tryPlace(i, a) {
    if (placed.indexOf(i) >= 0) return;
    if (W[i].a === a) {
      placed.push(i); Sparkle.set(KEY, placed);
      setCard(i); paint(true); wgSfx('chime'); count();
      if (placed.length === W.length) finish(false);
    } else miss(i, a);
    clearSel();
  }
  box.querySelectorAll('.spk-br-stone').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b._dragged) { b._dragged = false; return; }
      var a = b.getAttribute('data-a');
      if (selCard !== null) { tryPlace(selCard, a); return; }
      var on = selStone !== a; clearSel(); if (on) { selStone = a; b.classList.add('sel'); }
    });
    b.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      var a = b.getAttribute('data-a'), sx = e.clientX, sy = e.clientY, ghost = null;
      function move(ev) {
        if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'spk-br-stone spk-br-ghost'; document.body.appendChild(ghost); }
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) c.classList.add('over');
        ev.preventDefault();
      }
      function up(ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
        if (!ghost) return;
        ghost.remove(); b._dragged = true; setTimeout(function () { b._dragged = false; }, 50);
        box.querySelectorAll('.spk-br-card.over').forEach(function (c) { c.classList.remove('over'); });
        var t = document.elementFromPoint(ev.clientX, ev.clientY), c = t && t.closest && t.closest('.spk-br-card');
        if (c && !c.disabled) tryPlace(+c.getAttribute('data-i'), a);
      }
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
    });
  });
  box.querySelectorAll('.spk-br-card').forEach(function (c) {
    c.addEventListener('click', function () {
      var i = +c.getAttribute('data-i');
      if (selStone) { tryPlace(i, selStone); return; }
      var on = selCard !== i; clearSel(); if (on) { selCard = i; c.classList.add('sel'); }
    });
  });
  placed.forEach(setCard);
  paint(false); count();
  if (placed.length === W.length) finish(true);
};

function buildWordGame() {
  var cfg = DATA.wordgame;
  if (!cfg || !WORDGAME[cfg.type]) return;              /* no themed game for this lesson */
  var act = wgActivity(cfg.strand); if (!act) return;
  var game = act.querySelector('.fillin-game'); if (!game) return;
  var W = wgWords(game); if (W.length < 2) return;
  WORDGAME[cfg.type](cfg, act, game, W);
}

/* ══════════════════════════════════════════════════════════════
   §2.8  COPIA
   ══════════════════════════════════════════════════════════════ */
function buildCopia() {
  if (!DATA.copia || !DATA.copia.seed) return;           /* no copia seed for this lesson */
  var panel = document.getElementById('tab-words'); if (!panel) return;
  var anchor = panel.querySelector('.tab-next-wrap'); if (!anchor) return;
  var card = document.createElement('div');
  card.className = 'spk-card spk-copia-card';
  var slots = [
    ['Change the opener', 'Start with a when or a where.'],
    ['Swap the verb', 'Find a stronger word than the one in bold.'],
    ['Add a where or a how', 'Tell us where it happened, or how it was done.']
  ];
  var html =
    '<div class="spk-card-head"><div class="spk-card-num">✎</div><div>' +
    '<div class="spk-card-title">Copia · Say It Three Ways</div>' +
    '<div class="spk-card-sub">Long ago, a teacher named Erasmus had his students rewrite one sentence a hundred ways. You only need three.</div>' +
    '</div></div><div class="spk-card-body">' +
    '<p style="font-size:15px;color:#3A4A6B;">Here is one sentence about this week’s reading. There is no wrong answer here — only more ways to say it.</p>' +
    '<div class="spk-copia-seed">' + DATA.copia.seed + '</div>';
  slots.forEach(function (s, i) {
    var id = 'journal-copia' + (i + 1);
    html += '<div class="spk-copia-slot">' +
      '<div class="spk-copia-slot-label">' + (i + 1) + '. ' + s[0] + '</div>' +
      '<div class="spk-copia-slot-hint">' + s[1] + '</div>' +
      '<textarea class="journal-box" id="' + id + '" data-label="Copia ' + (i + 1) + ': ' + s[0] + '" ' +
      'placeholder="Write your way here…" style="min-height:64px;"></textarea>' +
      '<button type="button" class="spk-mini-btn" data-eg="' + i + '">Show one way</button>' +
      '</div>';
  });
  html += '</div>';
  card.innerHTML = html;
  anchor.parentNode.insertBefore(card, anchor);

  card.querySelectorAll('textarea.journal-box').forEach(function (ta) {
    try { var v = localStorage.getItem(window._lessonKey + '-' + ta.id); if (v) ta.value = v; } catch (e) {}
    ta.addEventListener('input', function () {
      try { localStorage.setItem(window._lessonKey + '-' + ta.id, ta.value); } catch (e) {}
      if (window.gatherAnswers) window.gatherAnswers();
    });
  });
  card.querySelectorAll('.spk-mini-btn').forEach(function (b) {
    b.onclick = function () {
      var i = +b.getAttribute('data-eg');
      if (b.nextElementSibling && b.nextElementSibling.classList.contains('spk-copia-eg')) return;
      var eg = document.createElement('div');
      eg.className = 'spk-copia-eg';
      /* the examples carry one <i> around the swapped word. textContent
         printed the tag itself; building the node keeps the markup as
         markup without ever handing a string to innerHTML. */
      eg.appendChild(document.createTextNode('“'));
      DATA.copia.eg[i].split(/<i>|<\/i>/).forEach(function (part, n) {
        if (!part) return;
        if (n % 2) { var em = document.createElement('i'); em.textContent = part; eg.appendChild(em); }
        else eg.appendChild(document.createTextNode(part));
      });
      eg.appendChild(document.createTextNode('”'));
      b.parentNode.insertBefore(eg, b.nextSibling);
      b.textContent = 'One way, shown';
      b.disabled = true; b.style.opacity = '.6';
    };
  });
}

/* ══════════════════════════════════════════════════════════════
   §2.9  MEMORY-WORK FADE LADDER
   ══════════════════════════════════════════════════════════════ */
function memState() {
  var m = Sparkle.get('oao.g4ela.memory', {});
  if (!m[LESSON.book]) m[LESSON.book] = { rung: 1, advancedOn: null };
  return m;
}
function rungFor(week) { return Math.max(1, Math.min(8, week - 6)); }

/* which word indices are hidden at a given rung */
function fadeMask(lineWords, lineIdx, rung) {
  var n = lineWords.length, hide = {};
  function last(k) { for (var i = Math.max(0, n - k); i < n; i++) hide[i] = 1; }
  if (rung >= 2) last(1);
  if (rung >= 3 && lineIdx % 2 === 1) last(2);
  if (rung >= 4) last(2);
  if (rung >= 5 && lineIdx % 2 === 0) last(3);
  if (rung >= 6) last(Math.ceil(n / 2));
  if (rung >= 7) for (var i = 1; i < n; i++) hide[i] = 1;
  if (rung >= 8) for (var j = 0; j < n; j++) hide[j] = 1;
  return hide;
}

/* ══════════════════════════════════════════════════════════════
   §2.11  RECORDED VOICE

   Every recording is declared in the slot table below and keyed per
   lesson. There is no poem clip here: the By Heart card and its
   reading belong to assets/js/oao-sparkle.js.

   Nothing is per-lesson in the code: drop the file in the right folder
   under the naming rule and the control appears. Take it away and the
   control disappears. There is never a dead button, because the
   control starts hidden and only shows once the browser has the file's
   metadata in hand.
   ══════════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════════════
   §2.12  THE MEDIA SLOT TABLE

   Every recording on the page — the welcome, the three guiding-voice
   clips, the poem, and any strand section you want to add one to — is
   ONE ROW in the table below. A row says where it mounts, what it is
   called, and what kind of thing it is:

     kind: ''          the slot is off. Nothing renders, nothing is
                       fetched. This is the default.
     kind: 'audio'     an .mp3 from assets/audio/
     kind: 'video'     an .mp4 from assets/video/
     kind: 'youtube'   an embedded YouTube player; needs `yt`

   Switching a slot between voice and film is a one-word edit in this
   table. Adding a recording to a section that has never had one is a
   row. No lesson HTML changes for either.

   THE ONE ASYMMETRY, and it matters:

     audio and video are hidden until the browser confirms the file is
     really there, so a missing recording is invisible — exactly like a
     missing chapter plate.

     A YouTube embed cannot be checked from the page. The iframe is a
     sealed box: if the id is wrong, private, deleted or blocked, it
     shows YouTube's own error inside the frame and the page has no way
     to know. So for 'youtube' the manifest IS the check — a row with
     no `yt` renders nothing, and a row with a bad `yt` renders a
     broken player rather than silence. Validate ids at build time.
   ══════════════════════════════════════════════════════════════ */

var MEDIA = {
  audioBase: 'assets/audio/',
  videoBase: 'assets/video/',
  /* youtube-nocookie: no cookie is written until the viewer presses
     play. For a K-5 course this is the host to use, not youtube.com. */
  ytBase: 'https://www.youtube-nocookie.com/embed/',

  slots: [
    /* ---- the guiding voice: on today ---- */
    { id:'welcome', kind:'audio', at:{greeting:true},
      path:'guide/welcome/g4ela-{w}-{d}',
      label:'Listen to today’s welcome' },

    { id:'guide1',  kind:'audio', at:{tab:'words'},
      path:'guide/turn/g4ela-{w}-{d}-1',
      label:'Before you begin the word work' },

    { id:'guide2',  kind:'audio', at:{tab:'reading'},
      path:'guide/turn/g4ela-{w}-{d}-2',
      label:'Before you open the book' },

    { id:'guide3',  kind:'audio', at:{tab:'assignment'},
      path:'guide/turn/g4ela-{w}-{d}-3',
      label:'Before you write' },


    /* ---- the sections: every one, all off until you give it a kind ----
       `section` matches the text of an .activity-title, so a clip lands
       at the head of that activity wherever it sits on the page. The
       count after each is how many of the 129 lessons have it; where a
       lesson does not, the slot simply does not render.

       Turning one on means a script for it in that lesson's script doc.
       All seventeen on, every day, would be 2,193 recordings for the
       year and far too many voices for a nine-year-old — these exist so
       you can choose the few that earn it, not so they all get used. */
    { id:'wgrd',       kind:'', at:{section:/what good readers do/i},   /* 127 */
      path:'guide/wgrd/g4ela-{w}-{d}',     label:'About today’s reading move' },
    { id:'dol',        kind:'', at:{section:/daily oral/i},             /* 127 */
      path:'guide/dol/g4ela-{w}-{d}',      label:'About today’s sentence' },
    { id:'vocabulary', kind:'', at:{section:/vocabular/i},              /* 126 */
      path:'guide/vocab/g4ela-{w}-{d}',    label:'About today’s words' },
    { id:'grammar',    kind:'', at:{section:/grammar/i},                /* 127 */
      path:'guide/grammar/g4ela-{w}-{d}',  label:'About today’s grammar' },
    { id:'morphology', kind:'', at:{section:/morpholog/i},              /* 127 */
      path:'guide/morph/g4ela-{w}-{d}',    label:'About today’s word parts' },
    { id:'spelling',   kind:'', at:{section:/spelling/i},               /* 125 */
      path:'guide/spelling/g4ela-{w}-{d}', label:'About today’s spelling' },
    { id:'workshop',   kind:'', at:{section:/writer.s workshop/i},      /* 100 */
      path:'guide/workshop/g4ela-{w}-{d}', label:'About today’s writing' },
    { id:'chapter',    kind:'', at:{section:/chapter thinking/i},       /* 100 */
      path:'guide/chapter/g4ela-{w}-{d}',  label:'About today’s chapter' },
    { id:'read',       kind:'', at:{section:/open your (book|sources)|^[\W_]*read\b/i}, /* 103 */
      path:'guide/read/g4ela-{w}-{d}',     label:'Before you read' },
    { id:'poetry',     kind:'', at:{section:/poetry corner/i},          /* 63 */
      path:'guide/poetry/g4ela-{w}-{d}',   label:'About the poem' },
    { id:'wordconn',   kind:'', at:{section:/word study connection/i},  /* 98 */
      path:'guide/wordconn/g4ela-{w}-{d}', label:'How this connects' },
    { id:'copywork',   kind:'', at:{section:/copywork/i},               /* 18 */
      path:'guide/copywork/g4ela-{w}-{d}', label:'About today’s copywork' },
    { id:'shelf',      kind:'', at:{section:/your reading shelf/i},     /* 5 */
      path:'guide/shelf/g4ela-{w}-{d}',    label:'About your shelf' },
    /* RWM is not an .activity: it is a .rwm-box inside the Reading tab,
       so it mounts by selector, just under its header. On by default:
       its clip and its video each stay hidden until the file exists. */
    { id:'rwm',        kind:'audio', at:{sel:'.rwm-box'},               /* 48 */
      path:'guide/rwm/g4ela-{w}-{d}',      label:'About Read like a Writer' },
    /* Copia is built by this layer (buildCopia runs before buildMedia),
       so it mounts under the card's own heading. On by default, like RWM. */
    { id:'copia',      kind:'audio', at:{sel:'.spk-copia-card'},
      path:'guide/copia/g4ela-{w}-{d}',    label:'About Say It Three Ways' }
  ]
};
window.OAO_MEDIA = MEDIA;
/* test hook: the media functions, for the headless sweep */
window.OAO_MEDIA_FNS = null;

/* A per-lesson override, set from the lesson's DATA block. Lets one
   lesson use film where the rest of the year uses voice, without
   touching the table above:
     DATA.media = { guide2:{kind:'youtube', yt:'dQw4w9WgXcQ'} }            */
function mediaSlots() {
  var over = (typeof DATA === 'object' && DATA && DATA.media) || {};
  return MEDIA.slots.map(function (s) {
    var o = over[s.id]; if (!o) return s;
    var m = {}; for (var k in s) m[k] = s[k];
    for (var k2 in o) m[k2] = o[k2];
    return m;
  });
}

function mediaPath(slot) {
  return String(slot.path || '')
    .replace('{w}', LESSON.week)
    .replace('{d}', dayNum(LESSON.day));
  /* there is no {poem} token: the poem card and its clip belong to
     assets/js/oao-sparkle.js, not to this layer. */
}
function mediaSrc(slot) {
  var p = mediaPath(slot); if (!p) return '';
  if (slot.src) return slot.src;                  /* explicit wins */
  if (slot.kind === 'audio') return MEDIA.audioBase + p + '.mp3';
  if (slot.kind === 'video') return MEDIA.videoBase + p + '.mp4';
  return '';
}

var GUIDE_NOTE = null;   /* what the Watch block used to say */

/* one clip plays at a time, and starting one silences the page's
   text-to-speech reader — two voices at once is the worst outcome */
var _nowPlaying = null;
function audioStopAll(except) {
  if (typeof g4wHush === 'function') g4wHush();
  if (_nowPlaying && _nowPlaying !== except) { try { _nowPlaying.pause(); } catch (e) {} }
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
}
function mmss(t) {
  if (!isFinite(t)) return '';
  var m = Math.floor(t / 60), s = Math.floor(t % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}

  /* ═══ Spotlight: page parts light up, pop, point and reveal exactly when the recorded voice names them (PowerPoint-style).
   Ported from the G4 Science Field Station layer (fs-sparkle.js cueRunner), 22 Oct 2026.
   DATA.cues     = { <clip id>: [ {at: 'regex for the spoken word (first match after the previous cue)', sel: 'CSS selector',
                                   i: n (n-th match) | all: true, fx: 'glow'|'pop'|'wiggle'|'point'|'trace'|'reveal', tag: 'short label', scroll: true} ] }
   DATA.cueWords = { <clip id>: [[start, end, 'word'], …] }  (from an ElevenLabs Scribe transcript of the clip; without it the times are estimated)
   spotlight(id, script, audio) wires one <audio>/Audio object. Nothing happens for a clip with no cues. ═══ */
function spotlight(id, script, audio) {
  var D_ = (typeof DATA === 'object' && DATA) || {};
  var C = (D_.cues || {})[id]; if (!C || !C.length || !audio) return;
  var RM = false; try { RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var toks = String(script || '').split(/\s+/).filter(Boolean), from = 0, beats = [];
  function clean(t) { return String(t).replace(/^[^\w’']+|[^\w’']+$/g, ''); }
  C.forEach(function (c) {
    var re = new RegExp(c.at, 'i'), k = from;
    while (k < toks.length && !re.test(clean(toks[k]))) k++;
    if (k >= toks.length) { try { console.warn('spotlight: cue "' + c.at + '" is not in the ' + id + ' script'); } catch (e) {} return; }
    beats.push({ c: c, k: k }); from = k + 1;
  });
  var W = (D_.cueWords || {})[id];
  if (W && W.length) { var wf = 0; beats.forEach(function (b) { var re = new RegExp(b.c.at, 'i'), j = wf; while (j < W.length && !re.test(clean(W[j][2]))) j++; if (j < W.length) { b.t = W[j][0]; wf = j + 1; } }); }
  function est(k, dur) {
    var wt = function (t) { return t.length + 2 + (/[.!?]$/.test(t) ? 7 : /[,;:]$/.test(t) ? 3 : 0); };
    var tot = toks.reduce(function (n, t) { return n + wt(t); }, 0), before = 0;
    for (var i = 0; i < k; i++) before += wt(toks[i]);
    return Math.max(0, before / (tot || 1) * (dur || 30) - 0.15);
  }
  var fired = -1, live = [], raf = 0, clr = 0;
  function els(c) { var a = [].slice.call(document.querySelectorAll(c.sel)); if (c.i != null) return a[c.i] ? [a[c.i]] : []; return c.all ? a : a.slice(0, 1); }
  function clearNow() { live.forEach(function (e) { e.classList.remove('spk-cue-now', 'spk-cue-pop', 'spk-cue-wiggle', 'spk-cue-point', 'spk-cue-trace'); var t = e.querySelector(':scope > .spk-cue-tag'); if (t) t.remove(); }); live = []; }
  function fire(i) {
    var b = beats[i]; if (!b) return; clearNow();
    els(b.c).forEach(function (e) {
      e.classList.remove('spk-cue-wait'); e.classList.add('spk-cue-lit', 'spk-cue-now');
      var fx = b.c.fx || 'glow'; if (fx !== 'glow' && fx !== 'reveal' && !RM) { void e.offsetWidth; e.classList.add('spk-cue-' + fx); }
      if ((b.c.tag || fx === 'point') && getComputedStyle(e).position === 'static') e.classList.add('spk-cue-rel');
      if (b.c.tag) { var t = document.createElement('span'); t.className = 'spk-cue-tag'; t.setAttribute('aria-hidden', 'true'); t.textContent = b.c.tag; e.appendChild(t); }
      if (b.c.scroll) { var r = e.getBoundingClientRect(); if (r.bottom < 60 || r.top > innerHeight - 60) e.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); }
      live.push(e);
    });
  }
  function at(t, dur) { var n = -1; beats.forEach(function (b, i) { if (t >= (b.t != null ? b.t - 0.1 : est(b.k, dur))) n = i; }); while (fired < n) { fired++; fire(fired); } }
  function tick() { if (audio.paused) return; at(audio.currentTime, audio.duration); raf = requestAnimationFrame(tick); }
  audio.addEventListener('play', function () {
    clearTimeout(clr); if (audio.currentTime < 0.3) { fired = -1; clearNow(); }
    beats.forEach(function (b) { if ((b.c.fx || '') === 'reveal') els(b.c).forEach(function (e) { if (!e.classList.contains('spk-cue-lit')) e.classList.add('spk-cue-wait'); }); });
    document.documentElement.classList.add('spk-cueing'); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  });
  audio.addEventListener('timeupdate', function () { if (!audio.paused) at(audio.currentTime, audio.duration); });
  function end(done) { cancelAnimationFrame(raf); document.documentElement.classList.remove('spk-cueing');
    [].forEach.call(document.querySelectorAll('.spk-cue-wait'), function (e) { e.classList.remove('spk-cue-wait'); });
    clr = setTimeout(clearNow, done ? 1600 : 0); if (done) fired = -1; }
  audio.addEventListener('pause', function () { if (!audio.ended) end(false); });
  audio.addEventListener('ended', function () { end(true); });
}

/* Built hidden, revealed only once the file is known to exist.
   A missing recording is silent in both senses. */
function audioControl(label, src) {
  if (!src) return null;
  var wrap = document.createElement('div');
  wrap.className = 'spk-audio';
  wrap.hidden = true;
  wrap.innerHTML =
    '<button type="button" class="spk-audio-btn">' +
      '<span class="spk-audio-ico" aria-hidden="true"></span>' +
      '<span class="spk-audio-label"></span>' +
    '</button>' +
    '<span class="spk-audio-bar"><i></i></span>' +
    '<span class="spk-audio-time"></span>';

  var btn  = wrap.querySelector('.spk-audio-btn');
  var lab  = wrap.querySelector('.spk-audio-label');
  var fill = wrap.querySelector('.spk-audio-bar i');
  var time = wrap.querySelector('.spk-audio-time');
  lab.textContent = label;
  btn.setAttribute('aria-label', label);

  var a = new Audio();
  a.preload = 'metadata';
  a.src = src;

  a.addEventListener('loadedmetadata', function () {
    wrap.hidden = false;                       /* the file is really there */
    time.textContent = mmss(a.duration);
  });
  a.addEventListener('error', function () { wrap.remove(); });
  a.addEventListener('timeupdate', function () {
    if (a.duration) fill.style.width = (a.currentTime / a.duration * 100) + '%';
  });
  a.addEventListener('ended', function () {
    wrap.classList.remove('playing'); btn.setAttribute('aria-pressed', 'false');
    fill.style.width = '0%'; time.textContent = mmss(a.duration); _nowPlaying = null;
  });
  a.addEventListener('pause', function () {
    wrap.classList.remove('playing'); btn.setAttribute('aria-pressed', 'false');
  });
  a.addEventListener('play', function () {
    wrap.classList.add('playing'); btn.setAttribute('aria-pressed', 'true');
  });

  btn.setAttribute('aria-pressed', 'false');
  btn.onclick = function () {
    if (a.paused) { audioStopAll(a); _nowPlaying = a; a.play().catch(function () {}); }
    else { a.pause(); }
  };
  wrap._audio = a;
  return wrap;
}

/* A film served from the repo. Same contract as the audio control:
   built hidden, revealed only once the browser confirms it can decode
   the file, removed if it cannot. That check is what catches an
   unplayable profile — the page shows nothing rather than a black box.

   Encode browser-safe or it will not play at all:
     H.264 High profile, yuv420p, AAC audio, +faststart.
   High 4:4:4 Predictive / yuv444p — what several AI video tools emit
   by default — has no decoder in any mainstream browser. */
function videoControl(label, src) {
  if (!src) return null;
  var fig = document.createElement('figure');
  fig.className = 'spk-media';
  fig.hidden = true;

  var v = document.createElement('video');
  v.className = 'spk-media-video';
  v.controls = true;
  v.playsInline = true;
  v.setAttribute('playsinline', '');
  v.preload = 'metadata';
  v.setAttribute('aria-label', label);

  var srcEl = document.createElement('source');
  srcEl.src = src;
  srcEl.type = /\.webm(\?|$)/i.test(src) ? 'video/webm' : 'video/mp4';
  v.appendChild(srcEl);

  var settled = false;
  v.addEventListener('loadedmetadata', function () {
    settled = true;
    fig.hidden = false;
    var poster = src.replace(/\.(mp4|webm)(\?|$)/i, '.jpg$2');
    if (poster !== src) v.poster = poster;
    if (v.videoWidth && v.videoHeight) {
      fig.style.setProperty('--spk-ar', v.videoWidth + ' / ' + v.videoHeight);
      if (v.videoHeight > v.videoWidth) fig.classList.add('spk-media-tall');
    }
  });
  var fail = function () {
    if (settled) return;
    settled = true;
    fig.remove();                  /* no film, or one no browser can play */
  };
  v.addEventListener('error', fail);
  srcEl.addEventListener('error', fail);
  v.addEventListener('play', function () { audioStopAll(v); _nowPlaying = v; });

  /* No caption: the films are of the teacher, not the character the
     slot label names, and the label repeats the audio button above. */
  fig.appendChild(v);
  addCaptions(v, src);
  addQuestions(v, src, label);
  return fig;
}

/* Closed captions. A film with a .vtt of the same name beside it
   (g4ela-15-2-read.mp4 + g4ela-15-2-read.vtt, as the Video Studio saves
   them) gets them as a track. The player then shows its CC button.
   Captions start OFF; a student turns them on with CC. A film with no
   .vtt is left exactly as it was: the file is checked first, so no CC
   button appears for nothing. */
function addCaptions(v, src) {
  if (!v || v.getAttribute('data-spk-cc')) return;
  v.setAttribute('data-spk-cc', '1');
  if (!src) {
    var s0 = v.querySelector('source');
    src = v.currentSrc || v.getAttribute('src') || (s0 && s0.getAttribute('src')) || '';
  }
  var vtt = String(src).replace(/\.(mp4|webm)(\?.*)?$/i, '.vtt');
  if (!vtt || vtt === src || !window.fetch || v.querySelector('track')) return;
  fetch(vtt, { method: 'HEAD', cache: 'no-cache' }).then(function (r) {
    if (!r.ok) return;
    var t = document.createElement('track');
    t.kind = 'captions';
    t.srclang = 'en';
    t.label = 'English';
    t.src = vtt;                 /* no `default`: off until CC is pressed */
    v.appendChild(t);
    if (t.track) t.track.mode = 'disabled';
    ccButton(v, t);
  }).catch(function () {});
}

/* a big, plain Captions button under every teacher video that has a
   .vtt (the Video Studio saves one). Off by default; a student's choice
   is remembered for every video on every lesson. */
function capsOn() { try { return localStorage.getItem('oao.g4ela.captions') === '1'; } catch (e) { return false; } }
function ccButton(v, t) {
  if (v.getAttribute('data-spk-ccb')) return;
  v.setAttribute('data-spk-ccb', '1');
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'spk-cc';
  b.innerHTML = '<span class="spk-cc-i">CC</span> <span class="spk-cc-t">Captions: off</span>';
  function apply(on) {
    if (t.track) t.track.mode = on ? 'showing' : 'hidden';
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.querySelector('.spk-cc-t').textContent = on ? 'Captions: on' : 'Captions: off';
  }
  b.__set = apply;
  b.addEventListener('click', function () {
    var on = !b.classList.contains('on');
    try { localStorage.setItem('oao.g4ela.captions', on ? '1' : '0'); } catch (e) {}
    document.querySelectorAll('.spk-cc').forEach(function (x) { if (x.__set) x.__set(on); });
  });
  t.addEventListener('load', function () { apply(capsOn()); });
  v.parentNode.insertBefore(b, v.nextSibling);
  apply(capsOn());
}

function captionAllFilms() {
  var vs = document.querySelectorAll('video');
  for (var i = 0; i < vs.length; i++) { addCaptions(vs[i]); addQuestions(vs[i]); }
}

/* Stop-and-answer films. A film with a <name>.questions.json beside it
   (made in the Video Studio) stops at each question until the student
   answers; see assets/js/oao-video-questions.js, which is only loaded
   when a page has such a film. */
var _vqWaiting = null;
function addQuestions(v, src, label) {
  if (!v || v.getAttribute('data-spk-vq')) return;
  v.setAttribute('data-spk-vq', '1');
  if (!src) {
    var s0 = v.querySelector('source');
    src = v.getAttribute('src') || (s0 && s0.getAttribute('src')) || '';
  }
  var url = String(src).replace(/\.(mp4|webm)(\?.*)?$/i, '.questions.json');
  if (!src || url === src || !window.fetch) return;
  fetch(url, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.questions || !d.questions.length) return;
    var go = function () { if (window.OAOVideoQ) window.OAOVideoQ.attach(v, d, src, label); };
    if (window.OAOVideoQ) { go(); return; }
    if (_vqWaiting) { _vqWaiting.push(go); return; }
    _vqWaiting = [go];
    var s = document.createElement('script');
    s.src = artURL('js/oao-video-questions.js');
    s.charset = 'utf-8';
    s.onload = function () { var w = _vqWaiting; _vqWaiting = []; w.forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }).catch(function () {});
}

/* A YouTube embed.

   Unlike the two above, this CANNOT be verified from the page — the
   iframe is cross-origin and silent about its own failures. So the
   only check is the one made here: no id, no element. A wrong id will
   render a player showing YouTube's error, which is why ids are
   checked when the lesson is built, not when it loads.

   The iframe is created lazily, on click, behind a still frame. That
   keeps YouTube from being contacted at all unless the student chooses
   to watch — which is both faster and the right default for children.
     rel=0        related videos limited to the same channel
     modestbranding=1  smaller YouTube wordmark
     playsinline=1     iOS plays in place instead of going fullscreen  */
function youtubeControl(label, id) {
  if (!id || !/^[A-Za-z0-9_-]{6,20}$/.test(id)) return null;

  var fig = document.createElement('figure');
  fig.className = 'spk-media spk-media-yt';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'spk-yt-poster';
  btn.setAttribute('aria-label', 'Play video: ' + label);
  var img = document.createElement('img');
  img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
  img.alt = '';
  img.loading = 'lazy';
  var play = document.createElement('span');
  play.className = 'spk-yt-play';
  play.setAttribute('aria-hidden', 'true');
  btn.appendChild(img); btn.appendChild(play);

  btn.onclick = function () {
    audioStopAll(null);
    var f = document.createElement('iframe');
    f.className = 'spk-media-video';
    f.src = MEDIA.ytBase + id +
      '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    f.title = label;
    f.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture';
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('frameborder', '0');
    btn.replaceWith(f);
  };

  var cap = document.createElement('figcaption');
  cap.className = 'spk-media-cap';
  cap.textContent = label;
  fig.appendChild(btn); fig.appendChild(cap);
  return fig;
}

/* Build whichever element this slot's `kind` calls for. */
function mediaElement(slot) {
  if (slot.kind === 'audio')   { var ac = audioControl(slot.label, mediaSrc(slot)); if (ac && ac._audio) spotlight(slot.id, (DATA.transcripts || {})[slot.id], ac._audio); return ac; }
  if (slot.kind === 'video')   return videoControl(slot.label, mediaSrc(slot));
  if (slot.kind === 'youtube') return youtubeControl(slot.label, slot.yt);
  return null;                                     /* kind:'' — slot off */
}

/* Where a slot mounts. Three anchors, in the order they are tried. */
function mediaMount(slot) {
  var at = slot.at || {};
  if (at.greeting) {
    var say = document.getElementById('spkOpenSay');
    return say ? { host: say.parentNode, before: say.nextSibling } : null;
  }
  if (at.el) {
    var e = document.getElementById(at.el);
    return e ? { host: e.parentNode, before: e.nextSibling } : null;
  }
  if (at.sel) {
    var box = document.querySelector(at.sel); if (!box) return null;
    var top = box.firstElementChild;
    return { host: box, before: top ? top.nextSibling : box.firstChild };
  }
  if (at.tab) {
    var p = document.getElementById('tab-' + at.tab);
    return p ? { host: p, before: p.firstChild } : null;
  }
  if (at.section) {
    var titles = document.querySelectorAll('.activity-title');
    for (var i = 0; i < titles.length; i++) {
      if (at.section.test(titles[i].textContent || '')) {
        var head = titles[i].closest('.activity-head') ||
                   titles[i].closest('.activity');
        var act  = titles[i].closest('.activity');
        if (!act) return null;
        return { host: act, before: head && head.parentNode === act
                                    ? head.nextSibling : act.firstChild };
      }
    }
  }
  return null;
}

/* Flow fix (Oct 28 2026, parent feedback): who speaks a clip, read from its folder
   (assets/audio/guide/marilla/... -> "Marilla"). Generic slot folders
   (guide/read/, guide/turn/ ...) give no name. */
var _GENERIC = /^(chapter|copia|copywork|dol|grammar|morph|poetry|read|rwm|shelf|spelling|turn|vocab|welcome|wgrd|wordconn|workshop)$/;
function speakerOf(slot) {
  var m = /(?:^|\/)guide\/([a-z-]+)\//.exec(mediaPath(slot) || slot.src || '');
  if (!m || _GENERIC.test(m[1])) return '';
  if (m[1] === 'narrator') return 'Grete';   /* weeks 15-19: the folder says narrator, students know her as Grete */
  return m[1].charAt(0).toUpperCase() + m[1].slice(1);
}

function buildMedia() {
  /* Safe to call more than once. On a first visit the greeting does
     not exist at boot — it appears only after the student enters a
     name — so renderGreeting() calls this again, and each slot checks
     whether it has already been filled. */
  mediaSlots().forEach(function (slot) {
    if (!slot.kind) return;                        /* slot off */
    var m = mediaMount(slot); if (!m) return;      /* nowhere to put it */

    var scope = m.host;
    if (scope.querySelector('[data-spk-slot="' + slot.id + '"]')) return;

    var el = mediaElement(slot); if (!el) return;
    el.setAttribute('data-spk-slot', slot.id);
    if (slot.inline) el.classList.add('spk-audio-inline');
    if (slot.at && (slot.at.tab || slot.at.section)) el.classList.add('spk-guide');

    /* A section that plays audio may also carry a video. It is looked
       for at the same name under assets/video/ (…/g4ela-7-3-grammar.mp4
       beside …/g4ela-7-3-grammar.mp3) and, like the audio, stays hidden
       unless the file is really there. Both present: both show, audio
       first. DATA.media.<slot>.video:false switches the look-up off;
       videoSrc gives an explicit file. */
    var vid = null;
    if (slot.kind === 'audio' && slot.video !== false) {
      var vp = mediaPath(slot);
      vid = videoControl(slot.label, slot.videoSrc || (vp ? MEDIA.videoBase + vp + '.mp4' : ''));
      if (vid) {
        vid.setAttribute('data-spk-slot', slot.id + '-video');
        if (slot.at && (slot.at.tab || slot.at.section)) vid.classList.add('spk-guide');
      }
    }

    var wrap = el;
    /* "Read along": the clip's own script, folded under it. Words come
       from DATA.transcripts[slot.id] and appear only once the recording
       is confirmed, so a clip that has not been made shows nothing. */
    var words = (DATA.transcripts || {})[slot.id];
    var watch = slot.id === 'guide2' && GUIDE_NOTE && GUIDE_NOTE.text;
    if (words || watch || vid) {
      wrap = document.createElement('div');
      wrap.className = 'spk-guide-wrap';
      wrap.setAttribute('data-spk-slot', slot.id);
      wrap.appendChild(el);
      if (vid) wrap.appendChild(vid);
    }
    /* Flow fix (Oct 28 2026, parent feedback): audio and film together = two steps, in order.
       Labels go on only once the film really loads (a missing film is
       removed, and then the audio stays a plain single step). */
    if (vid) {
      var v0 = vid.querySelector('video');
      var stepUp = function () {
        /* Nov 3 2026: number the steps only when BOTH are really there.
           No recording yet = the film stands alone, no "②". */
        if (el.hidden || !el.isConnected || vid.hidden || !vid.isConnected) return;
        /* Nov 10 2026: the order is shown by two numbered dots joined by a
           line (1 listen, 2 watch), not by ① ② words in the labels. */
        wrap.classList.add('spk-2step');
        if (!vid.querySelector('.spk-step-label')) {
          var step2 = document.createElement('div');
          step2.className = 'spk-step-label';
          step2.textContent = 'Watch your teacher';
          vid.insertBefore(step2, vid.firstChild);
        }
      };
      if (v0) v0.addEventListener('loadedmetadata', stepUp);
      if (window.MutationObserver) {
        var stObs = new MutationObserver(function () { if (!el.hidden) { stObs.disconnect(); stepUp(); } });
        stObs.observe(el, { attributes: true, attributeFilter: ['hidden'] });
      }
    }
    if (words) {
      var ra = document.createElement('details');
      ra.className = 'spk-note spk-readalong';
      ra.hidden = true;
      var raSum = document.createElement('summary');
      var whoRA = (slot.label && slot.label.indexOf(' \u00b7 ') > 0) ? slot.label.split(' \u00b7 ')[0] : speakerOf(slot);   /* same name as the button above it (Mrs. Lynde, not Rachel) */
      raSum.textContent = '\ud83d\udcc4 Read ' + (whoRA ? whoRA + '\u2019s' : 'the') + ' words instead';
      ra.appendChild(raSum);
      var raBody = document.createElement('div');
      raBody.className = 'spk-note-body';
      raBody.textContent = words;                /* never innerHTML */
      ra.appendChild(raBody);
      /* Nov 11 2026 (Bethany): the words sit right under the listen button, before the film */
      if (vid && vid.parentNode === wrap) wrap.insertBefore(ra, vid); else wrap.appendChild(ra);
      /* shown only once the clip itself is confirmed (Nov 3 2026): these
         are the speaker's words, so a teacher film alone does not show them */
      var seen = [el];
      var anyShown = function () { return seen.some(function (x) { return !x.hidden; }); };
      if (slot.kind === 'youtube' || anyShown()) ra.hidden = false;
      else if (window.MutationObserver) {
        var raObs = new MutationObserver(function () {
          if (anyShown()) { ra.hidden = false; raObs.disconnect(); }
        });
        seen.forEach(function (x) { raObs.observe(x, { attributes: true, attributeFilter: ['hidden'] }); });
      }
    }
    /* the Reading clip carries what the Watch block used to say, so
       its words go underneath it, folded */
    if (watch) {
      var det = document.createElement('details');
      det.className = 'spk-note';
      var sum = document.createElement('summary');
      sum.textContent = 'Read it instead' +
        (GUIDE_NOTE.title ? ' · ' + titleCase(GUIDE_NOTE.title.toLowerCase()) : '');
      det.appendChild(sum);
      var body = document.createElement('div');
      body.className = 'spk-note-body';
      body.textContent = GUIDE_NOTE.text;        /* never innerHTML */
      det.appendChild(body);
      wrap.appendChild(det);
    }
    m.host.insertBefore(wrap, m.before || null);
  });
}

/* The thematic strand runs all year under a different name per book:
     Virtue Watch      wk 1-5    (Mrs. Frisby)
     Virtue Words      wk 6
     Growing-Up Watch  wk 7-14   (Anne)
     Courage Watch     wk 15-19  (Number the Stars)
     Freedom Watch     wk 20-24  (Freedom Train)
   and nothing after 24.1 — see claude/g4-virtue-strand-survey.md.
   Match the family, not one name, or four fifths of the year is
   missed.

   The block comes off the Reading tab — it was carrying too much, and
   this is the part a teacher would simply have said. Its words are not
   thrown away: they are lifted out first and folded under the Reading
   clip as a transcript, so a student with the sound off, or on a
   lesson whose recording has not been made yet, can still read them.
   Audio is never the only copy. */
function liftWatchBlock() {
  var titles = document.querySelectorAll('.activity-title');
  for (var i = 0; i < titles.length; i++) {
    if (/\b(virtue|growing-up|courage|freedom|belief|character)\s+(watch|words)\b/i.test(titles[i].textContent || '')) {
      var act = titles[i].closest('.activity'); if (!act) return;
      var raw = (titles[i].textContent || '').trim();
      var head = raw.indexOf(':') > -1 ? raw.split(':').slice(1).join(':').trim() : raw;
      var body = act.querySelector('.activity-body');
      GUIDE_NOTE = { title: head, text: body ? (body.innerText || body.textContent || '').trim() : '' };
      act.remove();
      return;
    }
  }
}

/* kept so older call sites keep working */
function buildAudio() { liftWatchBlock(); buildMedia(); }
window.OAO_MEDIA_FNS = { buildMedia: buildMedia, liftWatchBlock: liftWatchBlock, mediaSlots: mediaSlots, mediaSrc: mediaSrc, plateSrc: plateSrc };
function buildGuide() { buildMedia(); }


/* §2.9 memory work — REMOVED, deliberately.

   The "By Heart" card is NOT ours. `assets/js/oao-sparkle.js` already
   ships it — one poem per book, an eight-rung ladder, a little less to
   lean on each week — and 66 lesson files load it. This layer used to
   build a SECOND card with a different poem, which meant two By Heart
   cards on every day-2 and day-4 lesson.

   It went unnoticed because the demo was built on lesson 7.1, and days
   1 and 3 are exactly the lessons that do NOT load the shipped script:
   Poetry Corner lives on days 2 and 4. The empty space looked like a
   gap to fill. It was not.

   So: the shipped card is the poem system. Do not rebuild it here, and
   do not add a poem key to DATA. If poetry needs changing, it changes
   in assets/js/oao-sparkle.js, which is a conversation with Bethany,
   not an edit. */

/* ══════════════════════════════════════════════════════════════
   §2.10  ILLUMINATED PUBLISHING + MARGINALIA
   ══════════════════════════════════════════════════════════════ */
function dropCapSVG(letter) {
  return '<svg viewBox="0 0 62 62" width="62" height="62" aria-hidden="true">' +
    '<rect width="62" height="62" rx="3" fill="#0E1C42"/>' +
    '<rect x="3.5" y="3.5" width="55" height="55" rx="2" fill="none" stroke="#FFFDF7" stroke-width="1"/>' +
    '<path d="M8 54 q6 -10 2 -18 q8 5 9 -3 M54 8 q-6 10 -2 18 q-8 -5 -9 3" stroke="#C7922C" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".85"/>' +
    '<circle cx="10" cy="11" r="2" fill="#C7922C"/><circle cx="52" cy="51" r="2" fill="#C7922C"/>' +
    '<text x="31" y="45" font-size="38" text-anchor="middle" font-family="Lora,Georgia,serif" font-weight="700" fill="#C7922C">' +
    letter + '</text></svg>';
}

function renderIllumAuthor() {
  var by = document.querySelector('.spk-illum .spk-by'); if (!by) return;
  var p = profile();
  by.textContent = 'by ' + (p ? p.name : 'a fourth-grade writer') +
    ' · Optima Academy Online · ' + LESSON.bookTitle + ' unit';
}

function buildPublish() {
  var actions = document.querySelector('.gathered-actions'); if (!actions) return;
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gathered-btn'; btn.style.cssText = 'background:#C7922C;color:#fff;';
  btn.innerHTML = '✒️ Publish My Writing';
  actions.appendChild(btn);

  var page = document.createElement('div');
  page.className = 'spk-illum'; page.id = 'spkIllum'; page.style.display = 'none';
  page.innerHTML =
    '<h2 id="spkIllumTitle"></h2><div class="spk-by"></div>' +
    '<div class="spk-illum-seal" id="spkIllumSeal"></div>' +
    '<div class="spk-illum-body" id="spkIllumBody"></div>' +
    '<div class="spk-colophon" id="spkColophon"></div>';
  actions.parentNode.appendChild(page);
  renderIllumAuthor();

  btn.onclick = function () {
    var src = document.getElementById('journal-writing');
    var text = (src && src.value.trim()) || '';
    if (!text) {
      text = 'Write your Writer’s Workshop piece above, then press Publish again — this page is where it goes.';
    }
    var first = text.charAt(0).toUpperCase(), rest = text.slice(1);
    document.getElementById('spkIllumTitle').textContent = 'Week ' + LESSON.week + ' · Voice';
    var body = document.getElementById('spkIllumBody');
    body.innerHTML = '<span class="spk-dropcap">' + dropCapSVG(first) + '</span>';
    var para = document.createElement('span');
    para.textContent = rest;                       /* never innerHTML with student text */
    body.appendChild(para);
    renderIllumAuthor();
    var sealSlot = document.getElementById('spkIllumSeal');
    sealSlot.innerHTML = hasSeal() ? laurelSVG(72) : '';
    document.getElementById('spkColophon').textContent =
      (hasSeal() ? 'Written on the Scholar’s road. ' : '') +
      'Set down at Optima Academy Online on ' +
      new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) + '.';
    page.style.display = 'block';
    page.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    owlSay('A page worth keeping.');
  };
}

function marginalia() {
  ['morphNotice', 'spellReveal', 'g4w7SRev', 'dolAns'].forEach(function (id) {
    var el = document.getElementById(id); if (el) el.classList.add('spk-marginalia');
  });
  document.querySelectorAll('.flip-card-back').forEach(function (b) { b.classList.add('spk-marginalia'); });
  /* emoji out of reveal bodies (§2.10); buttons keep theirs */
  var EMO = /(✅|🔍|📖|🧩|🎉|✨|🌱)️?\s*/g;
  document.querySelectorAll('.dol-answer, .flip-card-back, .decode-reveal, .sort-score, .fillin-feedback, .match-feedback').forEach(function (el) {
    var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false), t;
    while ((t = walk.nextNode())) { t.nodeValue = t.nodeValue.replace(EMO, ''); }
  });
  document.querySelectorAll('.sort-game[data-win]').forEach(function (g) {
    g.setAttribute('data-win', g.getAttribute('data-win').replace(EMO, ''));
  });
}

/* ══════════════════════════════════════════════════════════════
   HOOKS into the lesson's own functions
   ══════════════════════════════════════════════════════════════ */
function hookProgress() {
  var _orig = window.updateProgress;
  window.updateProgress = function () {
    var r = _orig.apply(this, arguments);
    var visited = [].slice.call(document.querySelectorAll('.tab-btn.visited'))
      .map(function (b) { return b.getAttribute('data-tab'); });
    markTabs(visited);
    var total = document.querySelectorAll('.tab-btn').length;
    if (visited.length >= total) {
      var finishedBook = markDone();
      if (!window._spkComplete) {
        window._spkComplete = true;
        var p = profile();
        if (!finishedBook) owlSay(OWL.complete + (p ? ', ' + p.name : '') + '.');
      }
    }
    drawDots();
    drawMapIfPresent();
    return r;
  };
}

function hookTabs() {
  var _orig = window.switchTab;
  window.switchTab = function (tabId) {
    var out = document.querySelector('.tab-panel.active');
    var r = _orig.apply(this, arguments);
    var plate = document.querySelector('.spk-plate');
    if (plate) plate.classList.toggle('spk-folded', tabId !== 'warmup');
    var next = document.getElementById('tab-' + tabId);
    if (next && !REDUCED && out !== next) {
      next.classList.remove('spk-in'); void next.offsetWidth; next.classList.add('spk-in');
      var voice = next.querySelector('.tab-transition-voice');
      if (voice) { voice.style.opacity = '0'; setTimeout(function () { voice.style.transition = 'opacity .2s'; voice.style.opacity = ''; }, 200); }
    }
    return r;
  };
}

function hookGather() {
  var _orig = window.gatherAnswers;
  window.gatherAnswers = function () {
    var r = _orig.apply(this, arguments);
    var out = document.getElementById('gatheredOutput'); if (!out) return r;
    var extra = '\n—— SPARKLE ——\n';
    extra += 'Question path: ' + (currentTier() === 'scholar' ? 'Scholar' : 'Explorer') + '\n';
    if (hasSeal()) extra += 'THE SCHOLAR\u2019S SEAL \u2014 all three answers given with evidence.\n';
    var dol = Sparkle.get('oao.g4ela.dol', {})[LID];
    if (dol) extra += 'DOL sentence chosen: ' + dol.toUpperCase() + '\n';
    var helped = Object.keys(window._spkRevealed || {});
    if (helped.length) extra += 'Answered with help: ' + helped.join(', ') + '\n';
    var copia = ['journal-copia1', 'journal-copia2', 'journal-copia3']
      .map(function (id) { var e = document.getElementById(id); return e && e.value.trim() ? e.value.trim() : null; })
      .filter(Boolean);
    if (copia.length && !window.OAO_TURNIN) {
      extra += '\n✎ COPIA — SAY IT THREE WAYS\n────────────────\n';
      copia.forEach(function (c, i) { extra += (i + 1) + '. ' + c + '\n'; });
    }
    /* the boxes the layer added (the DOL fix, reading notes, other on-page
       answers) go into what the student copies and turns in */
    var added = window.OAO_TURNIN ? [] : Array.prototype.filter.call(document.querySelectorAll('textarea.spk-onpage'), function (e) { return e.value.trim(); });
    if (added.length) {
      extra += '\n📝 MORE OF MY WORK\n────────────────\n';
      added.forEach(function (e) { extra += (e.getAttribute('data-label') || e.id) + '\n' + e.value.trim() + '\n\n'; });
    }
    /* many lessons' own header names another day's chapter (copied
       forward from week 7); say the right lesson and chapter */
    if (LESSON.bookTitle && LESSON.chapters) {
      out.value = out.value.replace(/^LESSON [^\n]*\n/, 'LESSON ' + LID + ' \u2014 ' + LESSON.bookTitle + ', ' + LESSON.chapters + '\n');
    }
    out.value += extra;
    return r;
  };
}

/* ══════════════════════════════════════════════════════════════
   BOOT
   ══════════════════════════════════════════════════════════════ */
function ornaments() {
  var o = ART.ornaments || {}, root = document.documentElement;
  ['divider', 'corner', 'quill', 'blossom', 'books', 'letter', 'sprig', 'divider2'].forEach(function (k) {
    var u = artURL(o[k]);
    if (u) root.style.setProperty('--spk-orn-' + k, 'url("' + u + '")');
  });
  if (!artURL(o.divider)) return;
  /* a rule at the close of each tab, and under the opening card */
  /* two dividers now, alternating, so four section breaks in a row do
     not print the same sprig four times */
  var alt = !!artURL(o.divider2), n = 0;
  document.querySelectorAll('.tab-next-wrap').forEach(function (w) {
    var d = document.createElement('div');
    d.className = 'spk-divider' + (alt && (n++ % 2) ? ' spk-divider-b' : '');
    d.setAttribute('aria-hidden', 'true');
    w.parentNode.insertBefore(d, w);
  });
  dividerAfterOpening();
}
/* called again after the greeting card is created, because on a first
   visit that happens after ornaments() has already run */
function dividerAfterOpening() {
  if (!artURL((ART.ornaments || {}).divider)) return;
  var open = document.getElementById('spkGreet');
  if (!open || open.nextElementSibling && open.nextElementSibling.classList.contains('spk-divider')) return;
  var d = document.createElement('div');
  d.className = 'spk-divider'; d.setAttribute('aria-hidden', 'true');
  open.parentNode.insertBefore(d, open.nextSibling);
}

/* ══════════════════════════════════════════════════════════════
   §2.14  DECLUTTER

   Four small removals, all additive: the original file is untouched,
   and dropping the sparkle layer puts every one of them back.
   ══════════════════════════════════════════════════════════════ */
function declutter() {
  /* 1. Today's Path and the You'll-need strip. Both restate the tab bar
     and the materials the student already has in front of them, and
     they sit in the most valuable space on the page — above the fold,
     before the lesson starts. */
  ['.todays-path', '.need-strip'].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) { el.remove(); });
  });

  /* 2. The "you don't have to write this down" reassurances. They sit
     under prompts that are already marked as thinking prompts, so they
     tell a student something the page has just told them — 295 times
     across 102 of the 129 files, six different wordings, which is why
     matching one string was not enough.

     The rule is whole-line: a thinking-stop goes only when reassurance
     is ALL it says. Anything that also carries a direction survives —
     "Hold this question in your mind as you read", "you'll answer
     these in the Assignment", every "Think: …" prompt. That leaves
     181 of the 476 standing, which are the ones doing work. */
  var FILLER = new RegExp(
    '^(?:\\u{1F4AD}\\s*)?(?:' +
      "pause and think(?: about this)?\\s*-\\s*no need to write(?: here)?" +
      "|think about this as you read today\\s*-\\s*you don't need to write anything here" +
      "|think:?\\s*no need to write\\s*-\\s*just carry this question into your reading" +
      "|let this question sit with you\\s*-\\s*you don't need to write anything here" +
    ')\\.?$', 'iu');
  document.querySelectorAll('.thinking-stop').forEach(function (el) {
    var t = (el.textContent || '')
      .replace(/[\u2018\u2019]/g, "'")        /* curly apostrophes */
      .replace(/[\u2013\u2014]/g, '-')        /* en and em dashes  */
      .replace(/\s+/g, ' ').trim();
    if (FILLER.test(t)) el.remove();
  });
}

/* 3. Changing tabs used to jump to the top of the page. That is
   disorienting: a student two thirds of the way down Word Study clicks
   Reading and is thrown back to the header. The tab bar is sticky, so
   there is nothing to go back up for. This holds the scroll position
   across the switch by suppressing the original's scrollIntoView for
   the length of the call, then putting the scroll back. */
function hookTabScroll() {
  if (typeof window.switchTab !== 'function') return;
  if (DATA.navFixes) return;   /* buildNav's navTabTop does the same job */
  if (window.switchTab._tabTop) return;
  var inner = window.switchTab;
  var f = function (tabId) {
    var top = document.getElementById('pageTop');
    var real = top && top.scrollIntoView;
    if (real) top.scrollIntoView = function () {};     /* goTabTop places the page instead */
    try { return inner.apply(this, arguments); }
    finally { if (real) top.scrollIntoView = real; goTabTop(tabId); }
  };
  f._tabTop = true; window.switchTab = f;
}

/* Every tab change lands at the top of the new tab (Bethany, Nov 19 2026):
   the new panel's first line sits just under the sticky progress bar and
   tab bar, not at the very top of the page and not where the last tab
   was left. Placed twice, because the plate folding and the intro
   collapsing can still move the panel a frame or two later. Skipped when
   the page is restoring the last-used tab on load. */
function goTabTop(tabId) {
  if (window.__oaoRestoringTab) return;
  function place() {
    var panel = document.getElementById('tab-' + tabId) || document.querySelector('.tab-panel.active');
    if (!panel) { window.scrollTo(0, 0); return; }
    var off = 8, bar = document.querySelector('.tab-bar');
    if (bar) { var cs = getComputedStyle(bar); off += (parseFloat(cs.top) || 0) + bar.offsetHeight; }
    var y = panel.getBoundingClientRect().top + (window.pageYOffset || 0) - off;
    window.scrollTo(0, Math.max(0, Math.round(y)));
    last = Math.round(window.pageYOffset || 0);
  }
  /* a later pass only re-places the page if nothing else has moved it
     since (a button that jumps to a spot on the new tab, or the student) */
  function again() { if (Math.abs((window.pageYOffset || 0) - last) <= 2) place(); }
  var last = -1;
  place();
  requestAnimationFrame(again);
  setTimeout(again, 380);
}

/* ══════════════════════════════════════════════════════════════
   MY LEARNING JOURNAL
   The Assignment tab's "Download as PDF" used to print only the
   chapter answers. On a lesson whose DATA carries `notes`, it now
   prints a journal page the student can keep: the day's Big
   Question, one-line notes on what was taught (reading move,
   vocabulary, word parts, grammar, spelling), everything they
   typed, each under the question it answers, and their writing.
   Lessons without `notes` keep the lesson's own download untouched,
   so this rolls out lesson by lesson.

   DATA.notes = {
     wgrd:      "one line",
     vocab:     [["word","short meaning"], ...],
     wordParts: "one line",
     grammar:   "one line",
     spelling:  "one line",
     more:      ["optional extra one-liners"]
   }
   ══════════════════════════════════════════════════════════════ */
function buildJournal() {
  if (!DATA.notes) return;
  window.downloadJournal = sparkleJournal;
  /* the button now gives a journal, not a bare PDF of answers, so say so */
  var btns = document.querySelectorAll('.gathered-btn-pdf');
  for (var i = 0; i < btns.length; i++) btns[i].textContent = '\ud83d\udcd3 Download your ELA journal for the day';
  var intros = document.querySelectorAll('.gathered-intro');
  for (var j = 0; j < intros.length; j++) {
    intros[j].textContent = intros[j].textContent.replace(/download as a PDF\./i, 'download your ELA journal for the day.');
  }
}

function journalText(el) {
  return el ? (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim() : '';
}

/* the prompt a box answers: the nearest question before it, trying
   the real question first and the hint line only as a fallback */
function journalPrompt(field) {
  if (field.id === 'my-story') return 'My story so far';
  if (/^journal-copia/.test(field.id)) return field.getAttribute('data-label') || '';
  var order = ['.q-text', '.swyk-prompt', '.rwm-step-label', '.task-instruction', '.textbox-prompt'];
  var node = field.parentElement;
  for (var up = 0; node && up < 5; up++, node = node.parentElement) {
    for (var c = 0; c < order.length; c++) {
      var found = node.querySelectorAll(order[c]), best = null;
      for (var i = 0; i < found.length; i++) {
        if (found[i].compareDocumentPosition(field) & Node.DOCUMENT_POSITION_FOLLOWING) best = found[i];
      }
      if (best) {
        /* the Scholar road adds a clause to the question; keep it, set apart */
        var extra = best.querySelector('.spk-scholar-add'), more = '';
        if (extra && extra.style.display !== 'none') more = journalText(extra);
        var copy = best.cloneNode(true), x = copy.querySelector('.spk-scholar-add');
        if (x) x.remove();
        var q = journalText(copy).replace(/^\d+[.)]?\s*/, '').replace(/^[^A-Za-z0-9\u201c"]+/, '');
        return more ? q + ' Scholar: ' + more.replace(/^[\u2026.\s]+/, '') : q;
      }
    }
  }
  return field.getAttribute('data-label') || '';
}

/* which part of the lesson a box sits in, e.g. "Grammar: Irregular Plural Nouns" */
function journalSection(field) {
  var rwm = field.closest('.rwm-box');
  if (rwm) { var sen = journalText(rwm.querySelector('.rwm-sentence')); return 'Read like a Writer' + (sen ? ' · ' + sen : ''); }
  var act = field.closest('.activity');
  var t = act ? act.querySelector('.activity-title') : null;
  if (!t && field.closest('.spk-copia-card')) return 'Copia · Say It Three Ways';
  return t ? journalText(t).replace(/^[^A-Za-z]+/, '') : '';
}

function sparkleJournal() {
  try { if (window.gatherAnswers) window.gatherAnswers(); } catch (e) {}
  var N = DATA.notes || {};
  var p = profile();
  var name = p && p.name ? p.name : '';
  var bq = journalText(document.querySelector('.theme-question .intro-card-body p'));
  var today = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  var title = (LESSON.bookTitle || '') + (LESSON.chapters ? ' — ' + LESSON.chapters : '');

  var TABS = [['tab-warmup', 'Warm-Up'], ['tab-words', 'Word Study'],
              ['tab-reading', 'Reading'], ['tab-assignment', 'Chapter Thinking']];
  var WRITING = /^(my-story|journal-writing|spk-)/;

  var h = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>My Learning Journal — Lesson ' + esc(LID) + '</title><style>' +
    "body{font-family:Georgia,'Lora',serif;max-width:720px;margin:36px auto;padding:0 24px;color:#1F2A44;line-height:1.6;font-size:16px}" +
    'h1{font-size:26px;margin:0;color:#0E1C42}' +
    '.sub{color:#5A4A2C;font-style:italic;margin:2px 0 4px}' +
    '.meta{font-family:Arial,sans-serif;font-size:13px;color:#56627F;border-bottom:3px double #C7922C;padding-bottom:10px;margin-bottom:18px}' +
    '.bq{background:#FFF7E6;border-left:5px solid #C7922C;padding:10px 14px;margin:0 0 20px;font-size:17px}' +
    '.bq b{display:block;font-family:Arial,sans-serif;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#8A6212}' +
    'h2{font-size:19px;color:#0E1C42;margin:26px 0 8px;padding-bottom:4px;border-bottom:1px solid #E4D3AC}' +
    'ul{margin:6px 0 0 0;padding-left:20px}li{margin:4px 0}' +
    '.k{font-weight:bold;color:#0E1C42}' +
    'h3{font-family:Arial,sans-serif;font-size:13px;letter-spacing:.05em;text-transform:uppercase;color:#56627F;margin:18px 0 4px}' +
    '.s{font-style:italic;color:#6A5A3A;margin:16px 0 0;font-size:15px}' +
    '.q{font-weight:bold;margin:12px 0 3px;font-size:15px}' +
    '.a{white-space:pre-wrap;background:#FAFBFF;border-left:3px solid #9FB4D8;padding:6px 12px;border-radius:3px}' +
    '.none{color:#8A93A8;font-style:italic}' +
    '@media print{body{margin:0}h2{break-after:avoid}.q{break-after:avoid}}' +
    '</style></head><body>';
  h += '<h1>My Learning Journal</h1>';
  h += '<div class="sub">Lesson ' + esc(LID) + (title ? ' · ' + esc(title) : '') + '</div>';
  h += '<div class="meta">' + (name ? esc(name) + ' · ' : '') + esc(today) + '</div>';
  if (bq) h += '<div class="bq"><b>Big Question</b>' + esc(bq) + '</div>';

  /* what was taught, one line each */
  var notes = '';
  if (N.wgrd) notes += '<li><span class="k">What good readers do:</span> ' + esc(N.wgrd) + '</li>';
  if (N.vocab && N.vocab.length) {
    notes += '<li><span class="k">Vocabulary:</span><ul>';
    N.vocab.forEach(function (v) { notes += '<li><span class="k">' + esc(v[0]) + '</span> — ' + esc(v[1]) + '</li>'; });
    notes += '</ul></li>';
  }
  if (N.wordParts) notes += '<li><span class="k">Word parts:</span> ' + esc(N.wordParts) + '</li>';
  if (N.grammar) notes += '<li><span class="k">Grammar:</span> ' + esc(N.grammar) + '</li>';
  if (N.spelling) notes += '<li><span class="k">Spelling:</span> ' + esc(N.spelling) + '</li>';
  (N.more || []).forEach(function (m) { notes += '<li>' + esc(m) + '</li>'; });
  if (notes) h += '<h2>What I learned</h2><ul>' + notes + '</ul>';

  /* everything they typed, in page order, under its question */
  var thinking = '', writing = '';
  TABS.forEach(function (t) {
    var panel = document.getElementById(t[0]); if (!panel) return;
    var part = '', lastSec = '';
    panel.querySelectorAll('textarea[data-label], input[type="text"][data-label]').forEach(function (f) {
      var val = (f.value || '').trim();
      var sec = journalSection(f);
      if (sec === t[1]) sec = '';
      var block = (sec && sec !== lastSec ? '<div class="s">' + esc(sec) + '</div>' : '') +
                  '<div class="q">' + esc(journalPrompt(f)) + '</div>' +
                  (val ? '<div class="a">' + esc(val) + '</div>' : '<div class="a none">(not answered yet)</div>');
      lastSec = sec;
      if (WRITING.test(f.id || '')) writing += block; else part += block;
    });
    if (part) thinking += '<h3>' + t[1] + '</h3>' + part;
  });
  if (thinking) h += '<h2>My thinking</h2>' + thinking;
  if (writing) h += '<h2>My writing</h2>' + writing;
  h += '</body></html>';

  var win = window.open('', '_blank');
  if (!win) { alert('Please allow pop-ups so your journal can open.'); return; }
  win.document.write(h);
  win.document.close();
  setTimeout(function () { try { win.focus(); win.print(); } catch (e) {} }, 400);
}

/* Bridge week (15.x): the four "immersive" cards from
   assets/js/oao-bridge-kit.js. The kit decides which days each card
   appears on (Secret Message + map every day; records + ration card
   day 2; phone + secret newspaper day 3; radio day 4); this only loads it and says where each card sits. */
function buildBridgeKit() {
  if (LESSON.book !== 'bridge' || typeof LESSON.day !== 'number') return;
  var s = document.createElement('script');
  s.src = artURL('js/oao-bridge-kit.js');
  s.onload = function () {
    var K = window.OAOBridgeKit; if (!K || !K.mount) return;
    K.DATA = K.DATA || {};
    K.DATA.radio = { 1: artURL('audio/radio/news-1.mp3'), 2: artURL('audio/radio/news-2.mp3'),
                     3: artURL('audio/radio/news-3.mp3'), 4: artURL('audio/radio/news-4.mp3') };
    K.DATA.phone = {};
    ['operator-hello', 'operator-connect', 'bakery', 'neighbor', 'paper'].forEach(function (k) { K.DATA.phone[k] = artURL('audio/phone/' + k + '.mp3'); });
    var opt = { day: LESSON.day, base: ART.base };
    function mount(kind, ref, before) {
      if (!ref) return;
      var host = document.createElement('div');
      host.className = 'spk-bkit spk-bkit-' + kind;
      ref.parentNode.insertBefore(host, before ? ref : ref.nextSibling);
      if (K.mount(kind, host, opt) === false || !host.firstChild) host.parentNode.removeChild(host);
    }
    var warm = document.getElementById('tab-warmup');
    var tabs = document.getElementById('tabBar');
    var read = document.getElementById('tab-reading');
    var asg = document.getElementById('tab-assignment');
    /* Secret Message: right after the welcome video on the Warm-Up tab */
    if (warm && warm.firstElementChild) mount('morse', warm.firstElementChild, false);
    /* Records: top of the lesson, just above the tabs */
    if (tabs) mount('records', tabs, true);
    /* Map: on the Reading tab, just above the reading activity */
    if (read) {
      var acts = read.querySelectorAll('.activity'), target = null;
      for (var i = 0; i < acts.length; i++) {
        var t = acts[i].querySelector('.activity-title');
        if (t && /Read/.test(t.textContent)) { target = acts[i]; break; }
      }
      if (target) mount('map', target, true);
      /* Ration card (day 2) and secret newspaper (day 3): right after the reading */
      if (target) mount('paper', target, false);
      if (target) mount('ration', target, false);
    }
    /* Telephone (day 3) and radio (day 4): top of the Assignment tab */
    if (asg && asg.firstElementChild) mount('phone', asg.firstElementChild, true);
    if (asg && asg.firstElementChild) mount('radio', asg.firstElementChild, true);
  };
  document.head.appendChild(s);
}

/* Freedom Train (20.x–25.x): assets/js/oao-ft-kit.js. The opening
   (quilt → North Star) on every lesson, and the Songs With a Hidden
   Meaning card after the reading when this lesson's DATA.ft has songs. */
function buildFtKit() {
  if (LESSON.book !== 'ft' || typeof LESSON.day !== 'number') return;
  var s = document.createElement('script');
  s.src = artURL('js/oao-ft-kit.js');
  s.onload = function () {
    var K = window.OAOFtKit; if (!K) return;
    try { if (K.intro) K.intro({ base: ART.base }); } catch (e) {}
    var read = document.getElementById('tab-reading');
    if (!read || !K.mount) return;
    var acts = read.querySelectorAll('.activity'), target = null;
    for (var i = 0; i < acts.length; i++) {
      var t = acts[i].querySelector('.activity-title');
      if (t && /Read/.test(t.textContent)) { target = acts[i]; break; }
    }
    if (!target) return;
    var host = document.createElement('div');
    host.className = 'spk-fkit spk-fkit-songs';
    target.parentNode.insertBefore(host, target.nextSibling);
    if (K.mount('songs', host, { cfg: DATA.ft || {} }) === false) host.parentNode.removeChild(host);
  };
  document.head.appendChild(s);
}

/* Number the Stars (16.x–19.x): the history cards from
   assets/js/oao-nts-kit.js. Annemarie's Path above the reading every
   day; the Museum Case and Then & Now after it when this lesson's
   DATA.nts has them; Real Rescuers at the top of the Assignment tab
   once the roster reaches this lesson; the Psalm card on 18.2. */
function buildNtsKit() {
  if (LESSON.book !== 'nts' || typeof LESSON.day !== 'number') return;
  var s = document.createElement('script');
  s.src = artURL('js/oao-nts-kit.js');
  s.onload = function () {
    var K = window.OAONtsKit; if (!K || !K.mount) return;
    var opt = { week: LESSON.week, day: LESSON.day, base: ART.base, cfg: DATA.nts || {},
                stopAll: function (a) { try { audioStopAll(a); } catch (e) {} } };
    function mount(kind, ref, before) {
      if (!ref) return;
      var host = document.createElement('div');
      host.className = 'spk-nkit spk-nkit-' + kind;
      ref.parentNode.insertBefore(host, before ? ref : ref.nextSibling);
      /* the case and the slider build after their images load, so an
         empty host is normal for a moment; only a refusal removes it */
      if (K.mount(kind, host, opt) === false) host.parentNode.removeChild(host);
    }
    var read = document.getElementById('tab-reading');
    var asg = document.getElementById('tab-assignment');
    if (read) {
      var acts = read.querySelectorAll('.activity'), target = null;
      for (var i = 0; i < acts.length; i++) {
        var t = acts[i].querySelector('.activity-title');
        if (t && /Read/.test(t.textContent)) { target = acts[i]; break; }
      }
      if (target) {
        mount('path', target, true);
        mount('psalm', target, false);
        mount('thennow', target, false);
        mount('case', target, false);
      }
    }
    if (asg && asg.firstElementChild) mount('rescuers', asg.firstElementChild, true);
  };
  document.head.appendChild(s);
}


/* ══════════════════════════════════════════════════════════════
   THE COMPACT PAGE TOP (28 Oct 2026, from science / social studies)
   One header row: title, a meta line, a 🔊 Read aloud pill that opens
   the existing read-aloud player, and a ⓘ Lesson details pill that
   holds the unit / week / reading / focus cells and the standards.
   The progress bar, the standards bar and the info strip leave the
   top. The chapter numeral, quote and Big Question show on the first
   tab only (the plate already folds off it). Nothing is deleted: the
   original nodes are moved or hidden, so the lesson's own scripts
   keep working.
   ══════════════════════════════════════════════════════════════ */
function buildTop() {
  var header = document.querySelector('.header'); if (!header) return;
  var root = document.documentElement;
  root.classList.add('spk-top');
  header.classList.add('spk-hd');

  var title = header.querySelector('.header-title');
  var badge = header.querySelector('.header-badge-text');
  var meta = document.createElement('div');
  meta.className = 'spk-hd-meta';
  var bits = [];
  if (badge && badge.textContent.trim()) bits.push('<b>' + esc(badge.textContent.trim()) + '</b>');
  if (LESSON.week) bits.push('Week ' + LESSON.week);
  meta.innerHTML = bits.join(' · ');
  if (title) title.appendChild(meta);

  var tools = document.createElement('div');
  tools.className = 'spk-hd-tools';
  header.appendChild(tools);

  var after = header;
  function panel(html) {
    var pn = document.createElement('div');
    pn.className = 'spk-hd-panel';
    pn.innerHTML = html || '';
    after.parentNode.insertBefore(pn, after.nextSibling);
    after = pn;
    return pn;
  }
  function pill(label, pn, aria) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'spk-pill'; b.innerHTML = label;
    b.setAttribute('aria-expanded', 'false');
    if (aria) b.setAttribute('aria-label', aria);
    b.addEventListener('click', function () {
      var open = !pn.classList.contains('open');
      document.querySelectorAll('.spk-hd-panel.open').forEach(function (x) { x.classList.remove('open'); });
      document.querySelectorAll('.spk-pill[aria-expanded="true"]').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
      if (open) { pn.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
      try { localStorage.setItem('oao.g4ela.hdOpen', open ? (pn.getAttribute('data-k') || '') : ''); } catch (e) {}
    });
    tools.appendChild(b);
    return b;
  }

  /* 🔊 Read aloud — the player itself is the page's own, just moved */
  var ra = document.getElementById('optima-read-aloud');
  var raPill = null;
  if (ra) {
    var rp = panel(''); rp.setAttribute('data-k', 'ra'); rp.classList.add('spk-hd-ra');
    rp.appendChild(ra);
    raPill = pill('🔊 Read aloud', rp);
  }

  /* ⓘ Lesson details — the info strip cells and both standards lists */
  var dl = '';
  document.querySelectorAll('.info-strip .info-cell').forEach(function (c) {
    var l = c.querySelector('.info-label'), v = c.querySelector('.info-value'), d = c.querySelector('.info-detail');
    if (!l || !v) return;
    dl += '<dt>' + esc(l.textContent.trim()) + '</dt><dd><b>' + esc(v.textContent.trim()) + '</b>' +
          (d && d.textContent.trim() ? ' · ' + esc(d.textContent.replace(/\s+/g, ' ').trim()) : '') + '</dd>';
  });
  document.querySelectorAll('.standards-panel .standards-group').forEach(function (g) {
    var l = g.querySelector('.standards-group-label');
    var codes = Array.prototype.map.call(g.querySelectorAll('.standards-codes span'), function (x) { return x.textContent.trim(); })
      .filter(function (x) { return x && x !== '·'; });
    if (!l || !codes.length) return;
    dl += '<dt>' + esc(l.textContent.trim()) + '</dt><dd class="spk-std">' + codes.map(esc).join(' · ') + '</dd>';
  });
  if (dl) {
    var dp = panel('<dl>' + dl + '</dl>'); dp.setAttribute('data-k', 'details');
    pill('ⓘ Lesson details', dp);
  }

  /* the first tab carries the chapter's front matter; the others don't */
  function mark(id) { root.setAttribute('data-spk-tab', id || 'warmup'); }
  var active = document.querySelector('.tab-panel.active');
  mark(active && active.id ? active.id.replace(/^tab-/, '') : 'warmup');
  var inner = window.switchTab;
  if (typeof inner === 'function') {
    window.switchTab = function (id) { var r = inner.apply(this, arguments); mark(id); return r; };
  }
}

/* ══════════════════════════════════════════════════════════════
   EVERYTHING ANSWERED ON THE PAGE (28 Oct 2026)
   1. Every "rewrite this sentence … in your notebook" (the Daily Oral
      Language fix, the mimic lines) gets a box right there, and the
      line is reworded to point at it.
   2. DATA.inputs adds a box anywhere else a lesson asks for writing
      with nowhere to put it:
        inputs: [{ id, after: '<text the element starts with or contains>',
                   label, hint, rows, min }]
   3. Every journal box shows a live word counter. A goal shows only when
      DATA.counters[id] sets one (about 8 words per sentence the task
      asks for); with no goal it simply counts.
   Each box is a journal-box with a data-label, so it is saved, and it
   reaches the journal download under its tab.
   ══════════════════════════════════════════════════════════════ */
function onPageBox(id, label, hint, rows) {
  var ta = document.createElement('textarea');
  ta.className = 'journal-box spk-onpage';
  ta.id = id;
  ta.setAttribute('data-label', label);
  ta.placeholder = hint || 'Type here…';
  ta.rows = rows || 2;
  try { var v = localStorage.getItem(window._lessonKey + '-' + id); if (v) ta.value = v; } catch (e) {}
  ta.addEventListener('input', function () {
    try { localStorage.setItem(window._lessonKey + '-' + id, ta.value); } catch (e) {}
    if (window.gatherAnswers) try { window.gatherAnswers(); } catch (e) {}
  });
  return ta;
}
var NOTEBOOK_RX = /\b(?:rewrite|write|try)\b[^.]*?\b(?:in|into) your (?:reading )?(?:notebook|journal)\b/i;

/* ══════════════════════════════════════════════════════════════
   WHAT GOOD READERS DO: THE NOTE-CATCHER (28 Oct 2026)
   The reading move asks students to jot, chart or tally while they
   read; this gives them the place to do it, shaped like that day's
   How-to. It sits in What Good Readers Do, follows the student to the
   Reading tab as a "📝 My reading notes" drawer, opens from the
   Assignment question that uses the same skill, and its boxes go into
   the journal.
     DATA.wgrd = { catcher: { title, intro, layout: 'stack'|'row',
                              fields: [{ label, hint, rows }],
                              end: { label, hint } },          // optional "put it together" line
                   useAt: ['journal-q1', …] }
   Short notes, no word goals.
   ══════════════════════════════════════════════════════════════ */
function buildCatcher() {
  var W = DATA.wgrd, C = W && W.catcher;
  if (!C || !C.fields || !C.fields.length) return;
  var act = null;
  document.querySelectorAll('.activity').forEach(function (a) {
    var t = a.querySelector('.activity-title');
    if (!act && t && /What Good Readers Do/i.test(t.textContent)) act = a;
  });
  if (!act) return;
  var body = act.querySelector('.activity-body') || act;
  var card = document.createElement('div');
  card.className = 'spk-catcher' + (C.layout === 'row' ? ' spk-catcher-row' : '');
  var html = '<div class="spk-catcher-head">📝 ' + esc(C.title || 'My reading notes') + '</div>' +
    (C.intro ? '<p class="spk-catcher-intro">' + C.intro + '</p>' : '') + '<div class="spk-catcher-fields"></div>';
  card.innerHTML = html;
  var wrap = card.querySelector('.spk-catcher-fields');
  C.fields.forEach(function (f, i) {
    var cell = document.createElement('label');
    cell.className = 'spk-catcher-cell';
    cell.innerHTML = '<span class="spk-catcher-l">' + esc(f.label) + '</span>';
    var ta = onPageBox('journal-wgrd' + (i + 1), 'Reading notes: ' + f.label, f.hint || '', f.rows || 2);
    ta.classList.add('spk-catcher-box');
    cell.appendChild(ta);
    wrap.appendChild(cell);
  });
  if (C.end) {
    var endc = document.createElement('label');
    endc.className = 'spk-catcher-cell spk-catcher-end';
    endc.innerHTML = '<span class="spk-catcher-l">' + esc(C.end.label) + '</span>';
    var te = onPageBox('journal-wgrd-end', 'Reading notes: ' + C.end.label, C.end.hint || '', 2);
    te.classList.add('spk-catcher-box');
    endc.appendChild(te);
    card.appendChild(endc);
  }
  /* the notes live where the reading happens: at the end of the Read activity on
     the Reading tab, every day. If What Good Readers Do sits on another tab (days
     1-2), it gets a one-line pointer instead, so nobody clicks back mid-chapter. */
  var readAct = null;
  document.querySelectorAll('#tab-reading .activity').forEach(function (a) {
    var t = a.querySelector('.activity-title');
    if (!readAct && t && /^\W*Read\b/.test(t.textContent.trim())) readAct = a;
  });
  var wgrdPanel = act.closest('.tab-panel');
  if (readAct) {
    (readAct.querySelector('.activity-body') || readAct).appendChild(card);
    if (!(wgrdPanel && wgrdPanel.id === 'tab-reading')) {
      var ptr = document.createElement('p');
      ptr.className = 'spk-catcher-ptr';
      ptr.innerHTML = '📝 Your note boxes for this, <b>' + esc(C.title || 'My reading notes') + '</b>, are on the <b>Reading</b> tab, right where you read.';
      var bx = body.querySelector('.socratic-box');
      if (bx) bx.parentNode.insertBefore(ptr, bx); else body.appendChild(ptr);
    }
  } else {
    var before = body.querySelector('.socratic-box');
    if (before) before.parentNode.insertBefore(card, before); else body.appendChild(card);
  }
  var home = card.parentNode, homeNext = card.nextSibling;

  /* the drawer: the same card, carried along to the Reading tab */
  var drawer = document.createElement('div');
  drawer.className = 'spk-notes-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-label', 'My reading notes');
  drawer.innerHTML = '<div class="spk-notes-top"><b>📝 My reading notes</b><button type="button" class="spk-notes-x" aria-label="Close my reading notes">✕</button></div><div class="spk-notes-in"></div>';
  document.body.appendChild(drawer);
  var fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'spk-notes-fab'; fab.textContent = '📝 My reading notes';
  /* the notes sit on the Reading tab now, so the floating button would only
     repeat them there; 'Use your reading notes' still opens the drawer later */
  var homePanel = card.closest('.tab-panel');
  if (homePanel && homePanel.id === 'tab-reading') fab.classList.add('hide');
  document.body.appendChild(fab);
  function open() { drawer.querySelector('.spk-notes-in').appendChild(card); drawer.classList.add('open'); fab.classList.add('hide'); var f = card.querySelector('textarea'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {} }
  function close() { home.insertBefore(card, homeNext && homeNext.parentNode === home ? homeNext : null); drawer.classList.remove('open'); if (!(homePanel && homePanel.id === 'tab-reading')) fab.classList.remove('hide'); }
  fab.addEventListener('click', open);
  drawer.querySelector('.spk-notes-x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) close(); });
  /* put the card home before the journal reads the page */
  var dj = window.downloadJournal;
  if (typeof dj === 'function') window.downloadJournal = function () { if (drawer.classList.contains('open')) close(); return dj.apply(this, arguments); };

  (W.useAt || []).forEach(function (id) {
    var ta = document.getElementById(id); if (!ta) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'spk-notes-use'; b.textContent = '📝 Use your reading notes';
    b.addEventListener('click', open);
    ta.parentNode.insertBefore(b, ta);
  });
}

function buildOnPage() {
  var made = 0;
  /* 1. the notebook lines */
  document.querySelectorAll('.dol-hint, .tab-panel p, .tab-panel div').forEach(function (el) {
    if (el.closest('.spk-card') || el.getAttribute('data-spk-np')) return;
    if (Array.prototype.some.call(el.children, function (c) { return !/^(B|I|EM|STRONG|SPAN|U|BR)$/.test(c.tagName); })) return;
    var t = el.textContent.replace(/\s+/g, ' ').trim();
    if (t.length > 220 || !NOTEBOOK_RX.test(t)) return;
    if (/cursive|copywork|copy (?:it|this|the)/i.test(t)) return;   /* handwriting stays on paper */
    el.setAttribute('data-spk-np', '1');
    var isDol = !!el.closest('.dol-fix, [class*="dol"]') || el.classList.contains('dol-hint') || /rewrite this sentence/i.test(t);
    var id = isDol ? 'journal-dol' : ('journal-np' + (++made));
    if (document.getElementById(id)) id = 'journal-np' + (++made);
    /* swap only the words "in your notebook / journal", keeping the line's own formatting */
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), tn;
    while ((tn = tw.nextNode())) tn.nodeValue = tn.nodeValue.replace(/\s*\b(?:in|into) your (?:reading )?(?:notebook|journal)\b/i, ' in the box below');
    /* a "Your turn" line followed by a fill-in frame (Statement: ___) gets
       its box under the frame, so students read the frame first */
    var at = el, nx = el.nextElementSibling;
    if (!isDol && nx && /_{3,}/.test(nx.textContent)) at = nx;
    var box = onPageBox(id, isDol ? 'Daily Oral Language: my fixed sentence' : 'My sentence',
      isDol ? 'Type your sentence here, with every fix made…' : (at !== el ? 'Copy the frame and fill it in here…' : 'Type your sentence here…'), at !== el ? 3 : 2);
    if (at !== el) el.innerHTML = el.innerHTML.replace(' in the box below', ' in the box under the frame');
    at.parentNode.insertBefore(box, at.nextSibling);
  });
  /* 2. DATA.inputs */
  (DATA.inputs || []).forEach(function (I, n) {
    if (!I || !I.after || document.getElementById(I.id || ('journal-in' + n))) return;
    var want = String(I.after).toLowerCase(), hit = null;
    document.querySelectorAll('.tab-panel p, .tab-panel li, .tab-panel div, .tab-panel h3, .tab-panel h4').forEach(function (el) {
      if (hit || el.children.length > 3) return;
      if (el.textContent.replace(/\s+/g, ' ').trim().toLowerCase().indexOf(want) >= 0) hit = el;
    });
    if (!hit) { (window.OAO_SPARKLE_MISSED = window.OAO_SPARKLE_MISSED || []).push('inputs: ' + I.after); return; }
    var box = onPageBox(I.id || ('journal-in' + n), I.label || 'My notes', I.hint, I.rows || 2);
    if (I.swap) hit.innerHTML = I.swap;
    hit.parentNode.insertBefore(box, hit.nextSibling);
    if (I.min) (DATA.counters = DATA.counters || {})[box.id] = I.min;
  });
  /* 3. word counters on every journal box */
  document.querySelectorAll('textarea.journal-box').forEach(addCounter);
}
function words(t) { return (String(t).trim().match(/[A-Za-z0-9’']+/g) || []).length; }
function addCounter(ta) {
  if (!ta || ta.getAttribute('data-spk-wc') || ta.readOnly || ta.id === 'gatheredOutput') return;
  if (document.getElementById(ta.id + '-count')) return;      /* My Story keeps its own counter */
  ta.setAttribute('data-spk-wc', '1');
  /* goals come only from DATA.counters, set from each task by hand:
     reading the number off the prompt guessed wrong too often ("pick ONE
     sentence from Anne" is a quote, not a length) */
  var goal = (DATA.counters && DATA.counters[ta.id]) || 0;
  var c = document.createElement('div');
  c.className = 'spk-wc';
  c.setAttribute('aria-live', 'polite');
  ta.parentNode.insertBefore(c, ta.nextSibling);
  function upd() {
    var n = words(ta.value);
    if (goal) {
      c.textContent = '📝 ' + n + ' of ' + goal + ' words' + (n >= goal ? ' ✓' : n ? '. Keep going…' : '');
      c.classList.toggle('met', n >= goal);
    } else c.textContent = '📝 ' + n + (n === 1 ? ' word' : ' words');
  }
  ta.addEventListener('input', upd); upd();
  setTimeout(upd, 600);            /* after the lesson restores saved answers */
}

/* ══════════════════════════════════════════════════════════════
   PILOT-REVIEW FIXES (Nov 10 2026), from the G3 ELA pilot review,
   applied to G4 ahead of its own review. Lesson by lesson: only a
   lesson whose DATA has `navFixes: true` gets them (week 7 first).
     · a new tab starts at the top of the lesson (and asks Canvas to
       scroll its page up, since the lesson sits in an iframe there)
     · 👆 on every button that does something; a key line under the
       header says 👆 = tap, 🔊 = listen
     · fewer words: the Writer's Workshop banner and the Explorer /
       Scholar choice say it in one line each
     · Opti's "How to use your lesson" video in a Start here drawer at
       the very top of the lesson
   ══════════════════════════════════════════════════════════════ */
function navTabTop() {
  if (typeof window.switchTab !== 'function' || window.switchTab._navTop) return;
  var inner = window.switchTab;
  var f = function () {
    var r = inner.apply(this, arguments);
    try { goTabTop(arguments[0]); } catch (e) { window.scrollTo(0, 0); }
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(JSON.stringify({ subject: 'lti.scrollToTop' }), '*');
        window.parent.postMessage({ subject: 'lti.scrollToTop' }, '*');
      }
    } catch (e) {}
    return r;
  };
  f._navTop = true; window.switchTab = f;
}
var NAV_TAP_BTN = 'button.dol-check-btn, button.fillin-check-btn, button.tab-next-btn, button.spk-mini-btn, ' +
  'button.spk-dol-swap, button.spk-btn, button.gathered-btn, button.spk-notes-use, button.check-btn, button.game-btn';
function navTaps(root) {
  (root || document).querySelectorAll(NAV_TAP_BTN).forEach(function (b) {
    if (b.querySelector('.nav-hand')) return;
    var t = b.firstChild;
    if (t && t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/^\s*(?:\p{Extended_Pictographic}️?\s*)+/u, '');
    var h = document.createElement('span'); h.className = 'nav-hand'; h.setAttribute('aria-hidden', 'true'); h.textContent = '👆';
    b.insertBefore(h, b.firstChild);
  });
  (root || document).querySelectorAll('.fc-tap').forEach(function (t) {
    if (!/👆/.test(t.textContent)) t.textContent = '👆 ' + t.textContent;
  });
}
function navKey() {
  if (document.querySelector('.nav-key')) return;
  var hdr = document.querySelector('.spk-hd, .header'); if (!hdr) return;
  var k = document.createElement('div'); k.className = 'nav-key';
  k.innerHTML = '<span><b>👆</b> You can tap it.</span><span><b>🔊</b> You can listen.</span>';
  hdr.parentNode.insertBefore(k, hdr.nextSibling);
}
function navFewerWords() {
  document.querySelectorAll('.spk-goal-gloss').forEach(function (g) { g.remove(); });
  document.querySelectorAll('.spk-keep').forEach(function (k) {
    if (k._nav) return; k._nav = true;
    var b = k.querySelector('p b'); var name = b ? b.textContent : 'your project';
    k.innerHTML = '<p><b>Every day:</b> copy your writing into one document called <b>' + name + '</b>.</p>';
  });
  var lab = document.querySelector('.spk-roads-label'); if (lab) lab.textContent = 'Pick one. Both finish the lesson.';
  document.querySelectorAll('.spk-road[data-tier="scholar"] .spk-road-line').forEach(function (l) {
    l.innerHTML = 'Add <b>one more</b> detail or reason to each answer. Earn the Scholar’s seal.';
  });
  document.querySelectorAll('.spk-roads-note').forEach(function (n) { n.remove(); });
}
function navHowTo() {
  if (document.querySelector('.nav-start')) return;
  var src = window.NAV_HOWTO_SRC || 'assets/video/g4ela-howto.mp4';
  var poster = window.NAV_HOWTO_POSTER || 'assets/video/g4ela-howto.jpg';
  var card = document.createElement('details'); card.className = 'nav-start';
  card.innerHTML = '<summary class="nav-start-bar"><span class="nav-start-play" aria-hidden="true">▶</span>' +
    '<span class="nav-start-txt"><span class="nav-start-k">Start here</span>' +
    '<span class="nav-start-t">Watch how to use your lesson · 1 minute</span></span>' +
    '<span class="nav-start-face" aria-hidden="true">' + owlSVG('optima', 46) + '</span>' +
    '<span class="nav-start-chev" aria-hidden="true">▾</span></summary>' +
    '<div class="nav-howto"><video class="nav-howto-v" controls preload="metadata" playsinline></video></div>';
  var v = card.querySelector('video');
  v.poster = poster;
  v.addEventListener('play', function () { audioStopAll(); });
  v.src = src;
  card.addEventListener('toggle', function () { if (!card.open) { try { v.pause(); } catch (e) {} } });
  var key = document.querySelector('.nav-key') || document.querySelector('.spk-hd, .header');
  if (key && key.parentNode) key.parentNode.insertBefore(card, key.nextSibling);
  else document.body.insertBefore(card, document.body.firstChild);
}
/* "What to do" at the top of every activity: DATA.todo = [{find:'title regex', steps:[...]}] */
function navTodo() {
  (DATA.todo || []).forEach(function (T) {
    var re = new RegExp(T.find, 'i'), mod = null, t = document.querySelectorAll('.activity-title, .spk-card-title');
    for (var i = 0; i < t.length; i++) if (re.test(t[i].textContent || '')) { mod = t[i].closest('.activity, .spk-card'); break; }
    if (!mod) return;
    var body = mod.querySelector('.activity-body, .spk-card-body') || mod;
    if (body.querySelector(':scope > .nav-do')) return;
    var box = document.createElement('div'); box.className = 'nav-do';
    box.innerHTML = '<div class="nav-do-h">What to do</div><ol>' + (T.steps || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    var first = body.firstChild;
    while (first && first.nodeType === 1 && /spk-guide-wrap|g3-opti-row|spk-arc-head/.test(first.className || '')) first = first.nextSibling;
    body.insertBefore(box, first);
  });
}
function buildNav() {
  if (!DATA.navFixes) return;
  document.body.classList.add('nav-fixes');
  navTabTop(); navKey(); navFewerWords(); navHowTo(); navTodo(); navTaps();
  if (window.MutationObserver) {
    var t = null;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { navTaps(); }, 60); })
      .observe(document.body, { childList: true, subtree: true });
  }
}


/* ══════════════════════════════════════════════════════════════
   READING LENS + VIRTUE WATCH AFTER READING — 4th grade PILOT (week 7,
   Bethany Nov 12 2026). Same design as 5th grade (g5-sparkle.js):
   * lens: the What Good Readers Do "How to Do It" list
     (<li><strong>Name:</strong> tip</li>) becomes tap cards; the pick shows
     as a bookmark in the Read box and comes back as one line at the end of
     Chapter Thinking (into My Work as MY READING LENS).
   * DATA.virtue: one after-reading job on the Reading tab; kind changes
     across the week: line (one "I wonder" line), sort, log, meter.
   Only on lessons whose DATA has "lens": true / a "virtue" block.
   ══════════════════════════════════════════════════════════════ */
function g4ActByTitle(re) {
  var t = [].slice.call(document.querySelectorAll('.activity-title')).filter(function (x) { return re.test(x.textContent); })[0];
  return t ? t.closest('.activity') : null;
}
function g4After(ref, node) { ref.parentNode.insertBefore(node, ref.nextSibling); }
function buildLens4() {
  if (!DATA.lens) return;
  var act = g4ActByTitle(/What Good Readers Do/i); if (!act) return;
  var src = [].slice.call(act.querySelectorAll('.callout, .key-concept')).filter(function (k) { return /How to Do It/i.test(k.textContent) && k.querySelector('ol li strong'); })[0];
  if (!src) return;
  var lenses = [];
  [].forEach.call(src.querySelectorAll('ol > li'), function (li) {
    var st = li.querySelector('strong'); if (!st) return;
    lenses.push({ name: st.textContent.replace(/[:\s]+$/, '').trim(),
                  tip: li.textContent.slice(li.textContent.indexOf(st.textContent) + st.textContent.length).trim() });
  });
  if (lenses.length < 2) return;
  src.style.display = 'none'; src.classList.add('g4-lens-src');
  var all = Sparkle.get('oao.g4ela.lens', {}), pick = all[LID];
  var box = document.createElement('div'); box.className = 'g4-lens';
  box.innerHTML = '<div class="g4-lens-h">🔍 Choose your reading lens</div><p class="g4-lens-sub">Tap one. You will read today’s chapter through it.</p><div class="g4-lens-row"></div><p class="g4-lens-said" aria-live="polite"></p>';
  var row = box.querySelector('.g4-lens-row'), said = box.querySelector('.g4-lens-said');
  lenses.forEach(function (L2, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'g4-lens-card';
    b.innerHTML = '<span class="g4-lens-n">' + (i + 1) + '</span><span class="g4-lens-name">' + esc(L2.name) + '</span><span class="g4-lens-tip">' + esc(L2.tip) + '</span>';
    b.onclick = function () { pick = i; all[LID] = i; Sparkle.set('oao.g4ela.lens', all); paint(); };
    row.appendChild(b);
  });
  src.parentNode.insertBefore(box, src);
  var mark = null, use = null, ta = null;
  var ct = g4ActByTitle(/Chapter Thinking/i);
  if (ct) {
    var cb = ct.querySelector(':scope > .activity-body') || ct;
    use = document.createElement('div'); use.className = 'g4-lens-use';
    use.innerHTML = '<div class="g4-lens-use-h">🔍 Through your lens</div><p class="g4-lens-use-q"></p>';
    ta = document.createElement('textarea'); ta.className = 'journal-box g4-lens-ta'; ta.id = 'journal-lens'; ta.rows = 3;
    ta.placeholder = 'Through my lens, I noticed…';
    var notes = Sparkle.get('oao.g4ela.lensNote', {}); ta.value = notes[LID] || '';
    ta.addEventListener('input', function () { var n = Sparkle.get('oao.g4ela.lensNote', {}); n[LID] = ta.value; Sparkle.set('oao.g4ela.lensNote', n); if (window.gatherAnswers) try { window.gatherAnswers(); } catch (e) {} });
    use.appendChild(ta); cb.appendChild(use);
  }
  function goHome() {
    var home = box.closest('.tab-panel');
    if (home && window.switchTab) window.switchTab(home.id.replace(/^tab-/, ''));
    setTimeout(function () { box.scrollIntoView({ block: 'center' }); }, 60);
  }
  function paint() {
    var L2 = typeof pick === 'number' ? lenses[pick] : null;
    [].forEach.call(row.children, function (b, j) { b.setAttribute('aria-pressed', j === pick ? 'true' : 'false'); });
    said.textContent = L2 ? 'Your lens today: ' + L2.name + '. Keep it in mind as you read. You will use it at the end.' : '';
    if (mark) mark.remove(); mark = null;
    var rd = g4ActByTitle(/^\W*Read:/i);
    if (rd) {
      var body = rd.querySelector(':scope > .activity-body') || rd;
      mark = document.createElement('div'); mark.className = 'g4-lens-mark';
      var first = body.querySelector(':scope > .os-todo') || body.querySelector(':scope > .spk-todo, :scope > .g4-todo');
      if (first) g4After(first, mark); else body.insertBefore(mark, body.firstChild);
      mark.innerHTML = L2 ? '<span class="g4-lens-mark-ico" aria-hidden="true">🔍</span><span><b>Your lens:</b> ' + esc(L2.name) + '<span class="g4-lens-mark-tip">' + esc(L2.tip) + '</span></span><button type="button" class="g4-lens-change">Change</button>'
                          : '<span class="g4-lens-mark-ico" aria-hidden="true">🔍</span><span><b>Pick your reading lens first.</b></span><button type="button" class="g4-lens-change">Go pick</button>';
      mark.querySelector('button').onclick = goHome;
    }
    if (use) use.querySelector('.g4-lens-use-q').innerHTML = L2 ? 'Your lens was <b>' + esc(L2.name) + '</b>. In 1 or 2 sentences, tell what it helped you notice in today’s chapter.' : 'First pick a reading lens in What Good Readers Do. Then tell what it helped you notice.';
    if (window.gatherAnswers) try { window.gatherAnswers(); } catch (e) {}
  }
  var _o = window.gatherAnswers;
  if (typeof _o === 'function') window.gatherAnswers = function () {
    var r = _o.apply(this, arguments), out = document.getElementById('gatheredOutput');
    if (out && !window.OAO_TURNIN && typeof pick === 'number') out.value += '\n🔍 MY READING LENS\n────────────────\nLens: ' + lenses[pick].name + '\n' + ((ta && ta.value.trim()) || '(no answer)') + '\n';
    return r;
  };
  paint();
  window.addEventListener('load', function () { setTimeout(paint, 900); });   /* after onestep.js has moved things */
}

function buildVirtue4() {
  var V = DATA.virtue; if (!V || !V.kind) return;
  var wk = 'oao.g4ela.virtue.wk' + LESSON.week, all = Sparkle.get(wk, {}), mine = all[LESSON.day] || {};
  function save() { all[LESSON.day] = mine; Sparkle.set(wk, all); if (window.gatherAnswers) try { window.gatherAnswers(); } catch (e) {} }
  var card = document.createElement('div'); card.className = 'g4-virtue';
  card.innerHTML = '<div class="g4-virtue-head"><span class="g4-virtue-ico" aria-hidden="true">' + esc(V.icon || '🌱') + '</span><div><div class="g4-virtue-k">' + esc(V.kicker || 'Growing-Up Watch · after you read') + '</div><div class="g4-virtue-t">' + esc(V.title) + '</div></div></div>' +
    (V.intro ? '<p class="g4-virtue-intro">' + esc(V.intro) + '</p>' : '');
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lineBox(ph) {
    var ta = el('textarea', 'journal-box g4-virtue-ta'); ta.rows = 2; ta.placeholder = ph || '';
    ta.value = mine.why || '';
    ta.addEventListener('input', function () { mine.why = ta.value; save(); });
    return ta;
  }
  if (V.kind === 'sort') {
    mine.sort = mine.sort || {};
    var yes = V.yes || 'Yes', no = V.no || 'Not this time';
    V.items.forEach(function (it, i) {
      var r = el('div', 'g4-virtue-row'); r.appendChild(el('p', 'g4-virtue-moment', it.t));
      var btns = el('div', 'g4-virtue-btns'), fb = el('p', 'g4-virtue-fb'); fb.setAttribute('aria-live', 'polite');
      [[true, '👆 ' + yes], [false, '👆 ' + no]].forEach(function (pr) {
        var b = el('button', 'g4-virtue-btn', pr[1]); b.type = 'button';
        b.onclick = function () { mine.sort[i] = pr[0]; show(); save(); };
        btns.appendChild(b);
      });
      function show() {
        var a = mine.sort[i]; if (a === undefined) return;
        var right = a === it.ok;
        [].forEach.call(btns.children, function (b, j) { b.setAttribute('aria-pressed', (j === 0) === a ? 'true' : 'false'); });
        fb.className = 'g4-virtue-fb ' + (right ? 'ok' : 'no'); fb.textContent = (right ? '✓ Right. ' : 'Look again. ') + it.why;
      }
      r.appendChild(btns); r.appendChild(fb); card.appendChild(r); show();
    });
  } else if (V.kind === 'pillars') {   /* Seven Pillars Watch (Prince Caspian): which pillar does each moment show? */
    mine.pil = mine.pil || {};
    var P = V.pillars || ['Honesty', 'Respect', 'Courtesy', 'Responsibility', 'Courage', 'Service', 'Perseverance'];
    V.items.forEach(function (it, i) {
      var r = el('div', 'g4-virtue-row'); r.appendChild(el('p', 'g4-virtue-moment', it.t));
      var btns = el('div', 'g4-virtue-btns g4-virtue-pils'), fb = el('p', 'g4-virtue-fb'); fb.setAttribute('aria-live', 'polite');
      P.forEach(function (p) {
        var b = el('button', 'g4-virtue-btn g4-virtue-pil', '👆 ' + p); b.type = 'button'; b.setAttribute('data-p', p);
        b.onclick = function () { mine.pil[i] = p; show(); save(); };
        btns.appendChild(b);
      });
      function show() {
        var a = mine.pil[i]; if (!a) return;
        var ok = (it.ok || []).indexOf(a) >= 0;
        [].forEach.call(btns.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-p') === a ? 'true' : 'false'); });
        fb.className = 'g4-virtue-fb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? '✓ Yes. ' + it.why : 'Look again. ' + (it.hint || 'Which pillar does this moment show most?');
      }
      r.appendChild(btns); r.appendChild(fb); card.appendChild(r); show();
    });
    if (V.line) { card.appendChild(el('p', 'g4-virtue-q', V.line)); card.appendChild(lineBox(V.placeholder)); }
  } else if (V.kind === 'log') {
    var g = el('div', 'g4-virtue-opts');
    V.options.forEach(function (o, i) {
      var b = el('button', 'g4-virtue-opt', o.t); b.type = 'button'; b.setAttribute('aria-pressed', mine.pick === i ? 'true' : 'false');
      b.onclick = function () { mine.pick = i; mine.pickText = o.t; [].forEach.call(g.children, function (x, j) { x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); save(); };
      g.appendChild(b);
    });
    card.appendChild(g); card.appendChild(el('p', 'g4-virtue-q', V.line)); card.appendChild(lineBox(V.placeholder));
  } else if (V.kind === 'meter') {
    card.appendChild(el('p', 'g4-virtue-moment', V.moment)); card.appendChild(el('p', 'g4-virtue-q', V.ask));
    var lab = V.scale || ['Not at all', 'A little', 'Some', 'A lot', 'More than anything'];
    var wrap = el('div', 'g4-virtue-meter'), sl = el('input'); sl.type = 'range'; sl.min = 1; sl.max = lab.length; sl.step = 1; sl.value = mine.score || 3; sl.setAttribute('aria-label', V.ask);
    var out = el('div', 'g4-virtue-meter-out'), take = el('div', 'g4-virtue-take'); take.hidden = true; take.textContent = V.take;
    function pm() { out.textContent = lab[sl.value - 1]; }
    sl.addEventListener('input', function () { mine.score = +sl.value; mine.scoreLabel = lab[mine.score - 1]; pm(); take.hidden = false; save(); });
    wrap.appendChild(sl); wrap.appendChild(out); card.appendChild(wrap); pm();
    card.appendChild(el('p', 'g4-virtue-q', V.line)); card.appendChild(lineBox(V.placeholder)); card.appendChild(take);
    if (mine.score) take.hidden = false;
  } else {   /* line */
    card.appendChild(el('p', 'g4-virtue-q', V.line)); card.appendChild(lineBox(V.placeholder));
  }
  var rd = g4ActByTitle(/^\W*Read:/i), panel = document.getElementById('tab-reading');
  if (rd) g4After(rd, card); else if (panel) panel.insertBefore(card, panel.querySelector(':scope > .tab-next-wrap'));
  var _o = window.gatherAnswers;
  if (typeof _o === 'function') window.gatherAnswers = function () {
    var r = _o.apply(this, arguments), o = document.getElementById('gatheredOutput');
    if (o && !window.OAO_TURNIN) {
      var t = '';
      if (V.kind === 'sort') V.items.forEach(function (it, i) { if (mine.sort && mine.sort[i] !== undefined) t += (mine.sort[i] === it.ok ? '✅ ' : '⬜ ') + it.t + '\n'; });
      else if (V.kind === 'pillars') { V.items.forEach(function (it, i) { if (mine.pil && mine.pil[i]) t += ((it.ok || []).indexOf(mine.pil[i]) >= 0 ? '✅ ' : '⬜ ') + mine.pil[i] + ': ' + it.t + '\n'; }); if (mine.why && mine.why.trim()) t += mine.why.trim() + '\n'; }
      else { if (mine.pickText) t += 'Moment: ' + mine.pickText + '\n'; if (mine.scoreLabel) t += 'Rating: ' + mine.scoreLabel + '\n'; t += ((mine.why && mine.why.trim()) || '(no answer)') + '\n'; }
      o.value += '\n🌱 ' + V.title.toUpperCase() + '\n────────────────\n' + t;
    }
    return r;
  };
}

/* ══════════════════════════════════════════════════════════════
   WRITER'S WORKSHOP ROUTINE (Dec 23 2026), ported from 3rd grade's approved version (g4w-sparkle.js, weeks 18-32).
   On ONLY when a lesson's DATA has a "ww" block, so every other week is untouched. Built by tools/ww_g4/ww.py.
     DATA.ww = { who: { guide: {name, pitch, rate}, writer: {...} },   the book's guide and the page's example writer
                 demo: { title, doc, moves: [{who, act, say, find, text}], end, ask },
                 guess: [{ id, q, opts: [{t, ok, why}] }],
                 studio: { boxes, label, glasses, mic }, check: { box, title, items, next, min },
                 carry: [{ lid, title }], carryTitle, carryNone }
   Demo lines use the browser's voice until clips exist (demo.clips, demo.endClip, ask.clip, ask.clips).
   Everything saved stays on this computer (keys oao.g4ela.ww.*).
   ══════════════════════════════════════════════════════════════ */
var G4W_WHO = { guide: { name: 'Grete', pitch: 0.95, rate: 0.9 }, writer: { name: 'Sam', pitch: 1.2, rate: 0.97 }, me: { name: 'You', pitch: 1, rate: 1 } };
var G4W_NB = 'oao.g4ela.ww.nb';
/* portraits from Bethany (Dec 28 2026). The letter stays underneath, so it shows if a picture can't load. */
var G4W_PICS = { Sam: 'sam', June: 'june' };
function g4wFace(who, size) {
  var art = G4W_PICS[G4W_WHO[who].name], pic = art ? '<img src="assets/companions/' + art + '.jpg" alt="" onerror="this.remove()">' : '';
  if (pic) size = Math.round(size * 1.3);
  return '<span class="g4w-face g4w-face-' + who + '" style="width:' + size + 'px;height:' + size + 'px" aria-hidden="true">' + esc(G4W_WHO[who].name.charAt(0)) + pic + '</span>';
}
function g4wSay(text, who, done) {
  var w = G4W_WHO[who] || G4W_WHO.guide;
  if (!('speechSynthesis' in window)) { if (done) done(); return; }
  try {
    var q = speechSynthesis; q.cancel();
    var u = new SpeechSynthesisUtterance(text), v = q.getVoices().filter(function (x) { return /^en(-|_)US/i.test(x.lang); });
    var want = who === 'writer' || w.male ? /Guy|Andrew|Brian|David|Mark|Alex|Fred|(^|\W)Male/i : /Aria|Jenny|Ava|Samantha|Zira|Google US English/i;
    var pick = v.filter(function (x) { return want.test(x.name); })[0] || v[0];
    if (pick) u.voice = pick; u.pitch = w.pitch; u.rate = w.rate;
    u.onend = u.onerror = function () { if (done) done(); };
    q.speak(u);
  } catch (e) { if (done) done(); }
}
/* a recorded Workshop line (tools/ww_g4/attach_ww.py puts the paths in DATA). No file: the browser voice reads it.
   g4wHush stops both kinds. */
var _g4wAu = null;
function g4wHush() {
  var a = _g4wAu; _g4wAu = null; if (a) { try { a.pause(); } catch (e) {} }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
function g4wPlay(src, text, who, done) {
  g4wHush(); if (_nowPlaying) { try { _nowPlaying.pause(); } catch (e) {} }
  if (!src) { g4wSay(text, who, done); return; }
  var a = new Audio(src), fell = false; _g4wAu = a;
  var fall = function () { if (fell || _g4wAu !== a) return; fell = true; _g4wAu = null; if (text) g4wSay(text, who, done); else if (done) done(); };
  a.onended = function () { if (_g4wAu === a) { _g4wAu = null; if (done) done(); } };
  a.onerror = fall; var p = a.play(); if (p && p.catch) p.catch(fall);
}
function g4wSpeak(text, onWord, onEnd) {
  if (!('speechSynthesis' in window)) { if (onEnd) onEnd(); return null; }
  speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(text);
  var vs = speechSynthesis.getVoices(), pref = [/Natural/i, /Aria/i, /Jenny/i, /Samantha/i, /Google US English/i, /Zira/i];
  var en = vs.filter(function (v) { return /^en(-|_)US/i.test(v.lang); });
  for (var i = 0; i < pref.length && !u.voice; i++) { var hit = en.filter(function (v) { return pref[i].test(v.name); })[0]; if (hit) u.voice = hit; }
  if (!u.voice && en[0]) u.voice = en[0];
  u.rate = 0.9; u.pitch = 1.05;
  if (onWord) u.onboundary = function (e) { if (e.name === 'word' || e.name === undefined) onWord(e.charIndex); };
  u.onend = u.onerror = function () { if (onEnd) onEnd(); };
  speechSynthesis.speak(u);
  return u;
}
function g4wWords(text) { var out = [], re = /\S+/g, m; while ((m = re.exec(text))) out.push({ w: m[0], i: m.index }); return out; }
var G4W_TIRED = {
  big: [['enormous', 'an enormous bulletin board'], ['huge', 'a huge wave'], ['giant', 'a giant pancake'], ['gigantic', 'a gigantic dog']],
  small: [['tiny', 'a tiny bird'], ['little', 'a little nest'], ['teeny', 'a teeny bug']],
  good: [['great', 'a great day'], ['wonderful', 'a wonderful surprise'], ['kind', 'a kind friend'], ['tasty', 'a tasty pancake']],
  bad: [['awful', 'an awful smell'], ['terrible', 'a terrible storm'], ['scary', 'a scary noise']],
  said: [['shouted', '“Look!” he shouted.'], ['whispered', 'She whispered a secret.'], ['asked', '“Why?” I asked.'], ['laughed', '“Ha!” Dad laughed.'], ['cried', '“Help!” she cried.']],
  went: [['ran', 'I ran outside.'], ['hurried', 'We hurried home.'], ['walked', 'I walked to the door.'], ['raced', 'He raced down the hall.']],
  got: [['grabbed', 'I grabbed my coat.'], ['found', 'I found a shell.'], ['picked up', 'I picked up the bird.']],
  happy: [['glad', 'I was glad to see her.'], ['excited', 'I was excited to go.'], ['proud', 'I felt proud.'], ['thrilled', 'She was thrilled!']],
  sad: [['upset', 'I was upset.'], ['gloomy', 'a gloomy day'], ['heartbroken', 'He was heartbroken.']],
  scared: [['afraid', 'I was afraid of the dark.'], ['nervous', 'My hands felt nervous.'], ['frightened', 'The cat looked frightened.']],
  nice: [['friendly', 'a friendly neighbor'], ['kind', 'a kind nurse'], ['gentle', 'a gentle voice']],
  fun: [['exciting', 'an exciting ride'], ['silly', 'a silly game'], ['amazing', 'an amazing trip']],
  looked: [['stared', 'I stared at the bird.'], ['peeked', 'I peeked under the bed.'], ['noticed', 'I noticed a crack.']],
  very: [['really', 'really fast'], ['super', 'super loud']],
  things: [['toys', 'my toys'], ['tools', 'Dad’s tools'], ['clothes', 'my clothes']],
  stuff: [['toys', 'my toys'], ['snacks', 'our snacks'], ['books', 'my books']]
};
var G4W_GLASS_Q = {
  capital: 'Does this sentence start with a capital letter?',
  endmark: 'How does this sentence end? Does it need a period, a question mark or an exclamation point?',
  i: 'When you write about yourself, how do you write the word I?',
  andthen: 'You used “and then” a lot. Could some of these start new sentences?',
  repeat: 'You used this word three times or more. Could you use a different word for one of them?',
  samestart: 'These sentences start the same way. Could you start one a different way?',
  long: 'This sentence is very long. Is it really two sentences?'
};
var G4W_STOP = /^(the|and|then|that|this|with|they|were|have|from|when|what|there|their|very|just|into|your|said|went|was|for|but|she|her|his|him|you|are|had|not|all|our|one|two|got|out|saw)$/i;
function g4wGlasses(text, rules) {
  var marks = [], on = {}; (rules || []).forEach(function (r) { on[r] = 1; });
  var sents = [], re = /[^.!?\n]+[.!?]*["”’]?/g, m;
  while ((m = re.exec(text))) { var s = m[0], lead = s.match(/^\s*/)[0].length; if (s.trim()) sents.push({ t: s.trim(), i: m.index + lead, end: m.index + s.replace(/\s+$/, '').length }); }
  sents.forEach(function (s, k) {
    var fw = s.t.match(/^["“‘(]*([A-Za-z]+)/);
    if (on.capital && fw && /^[a-z]/.test(fw[1])) { var off = s.t.indexOf(fw[1]); marks.push({ a: s.i + off, b: s.i + off + fw[1].length, r: 'capital' }); }
    if (on.endmark && !/[.!?]["”’]?$/.test(s.t)) { var lw = s.t.match(/(\S+)$/); if (lw) marks.push({ a: s.end - lw[1].length, b: s.end, r: 'endmark' }); }
    if (on.long && s.t.split(/\s+/).length > 25) { var f = s.t.match(/^\S+/)[0]; marks.push({ a: s.i, b: s.i + f.length, r: 'long' }); }
  });
  if (on.i) { var ri = /(^|[^A-Za-z’'])(i)(?=$|[^A-Za-z’'])/g; while ((m = ri.exec(text))) marks.push({ a: m.index + m[1].length, b: m.index + m[1].length + 1, r: 'i' }); }
  if (on.andthen) { var at = [], ra = /\band then\b/gi; while ((m = ra.exec(text))) at.push({ a: m.index, b: m.index + m[0].length, r: 'andthen' }); if (at.length >= 2) marks = marks.concat(at); }
  if (on.repeat) {
    var cnt = {}, rw = /[A-Za-z’']+/g, ws = [];
    while ((m = rw.exec(text))) { var w = m[0].toLowerCase(); if (w.length < 4 || G4W_STOP.test(w)) continue; ws.push({ w: w, a: m.index, b: m.index + m[0].length }); cnt[w] = (cnt[w] || 0) + 1; }
    ws.forEach(function (x) { if (cnt[x.w] >= 3) marks.push({ a: x.a, b: x.b, r: 'repeat', w: x.w }); });
  }
  if (on.samestart) {
    for (var k = 0; k + 2 < sents.length; k++) {
      var f0 = (sents[k].t.match(/^[A-Za-z]+/) || [''])[0].toLowerCase();
      if (f0 && [1, 2].every(function (d) { return ((sents[k + d].t.match(/^[A-Za-z]+/) || [''])[0].toLowerCase() === f0); })) {
        [0, 1, 2].forEach(function (d) { marks.push({ a: sents[k + d].i, b: sents[k + d].i + f0.length, r: 'samestart' }); });
      }
    }
  }
  marks.sort(function (x, y) { return x.a - y.a || y.b - x.b; });
  var out = [], last = -1; marks.forEach(function (x) { if (x.a >= last) { out.push(x); last = x.b; } });
  return out;
}
function g4wMarkHTML(text, marks, cls) {
  var h = '', p = 0;
  marks.forEach(function (x, n) { h += esc(text.slice(p, x.a)) + '<mark class="' + cls + '" data-n="' + n + '" tabindex="0" role="button">' + esc(text.slice(x.a, x.b)) + '</mark>'; p = x.b; });
  return (h + esc(text.slice(p))).replace(/\n/g, '<br>');
}
function g4wDiff(a, b) {   /* word-level LCS: [{t, k:'same'|'del'|'add'}] */
  var A = a.split(/(\s+)/).filter(Boolean), B = b.split(/(\s+)/).filter(Boolean), n = A.length, m = B.length;
  if (n * m > 400000) return [{ t: a, k: 'del' }, { t: ' ', k: 'same' }, { t: b, k: 'add' }];
  var L = []; for (var i = 0; i <= n; i++) { L.push(new Array(m + 1).fill(0)); }
  for (i = n - 1; i >= 0; i--) for (var j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  var out = []; i = 0; j = 0;
  while (i < n && j < m) { if (A[i] === B[j]) { out.push({ t: A[i], k: 'same' }); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { out.push({ t: A[i++], k: 'del' }); } else { out.push({ t: B[j++], k: 'add' }); } }
  while (i < n) out.push({ t: A[i++], k: 'del' }); while (j < m) out.push({ t: B[j++], k: 'add' });
  return out;
}
function g4wMountStudio(ta, cfg) {
  if (!ta || ta._studio) return; ta._studio = 1; cfg = cfg || {};
  var KEY = 'oao.g4ela.ww.st.' + LID + '.' + ta.id;
  var wrap = document.createElement('div'); wrap.className = 'g4w-st';
  var tools = [['bold', '<b>B</b>', 'Bold'], ['italic', '<i>I</i>', 'Italic'], ['underline', '<u>U</u>', 'Underline'], ['insertUnorderedList', '•&nbsp;List', 'Bulleted list'], ['undo', '↶', 'Undo'], ['redo', '↷', 'Redo']];
  wrap.innerHTML = '<div class="g4w-st-bar" role="toolbar" aria-label="Writing tools">' +
    tools.map(function (t) { return '<button type="button" class="g4w-st-b" data-cmd="' + t[0] + '" aria-label="' + t[2] + '" title="' + t[2] + '">' + t[1] + '</button>'; }).join('') +
    '<button type="button" class="g4w-st-b g4w-st-size" aria-label="Make the words bigger" title="Bigger words">A<span>A</span></button>' +
    '<span class="g4w-st-wc" aria-live="polite">0 words</span></div>' +
    '<div class="g4w-st-ed" contenteditable="true" spellcheck="true" lang="en" role="textbox" aria-multiline="true" aria-label="' + esc(cfg.label || 'Your writing') + '" data-ph="' + esc(ta.getAttribute('placeholder') || 'Start writing here...') + '"></div>' +
    '<div class="g4w-st-read" hidden aria-live="off"></div>' +
    '<div class="g4w-st-row">' +
      '<button type="button" class="g4w-st-act g4w-st-hear">🔊 Hear your writing</button>' +
      (cfg.mic !== false && (window.SpeechRecognition || window.webkitSpeechRecognition) ? '<button type="button" class="g4w-st-act g4w-st-mic">🎤 Say it, then fix it</button>' : '') +
      ((cfg.glasses || []).length ? '<button type="button" class="g4w-st-act g4w-st-gl">👓 Put on the editing glasses</button>' : '') +
      (cfg.stronger ? '<button type="button" class="g4w-st-act g4w-st-sw">💪 Stronger words</button>' : '') +
      (cfg.compare ? '<button type="button" class="g4w-st-act g4w-st-ba">↔ Before and after</button>' : '') +
    '</div><p class="g4w-st-live" aria-live="polite"></p><div class="g4w-st-panel" hidden></div>';
  ta.parentNode.insertBefore(wrap, ta); ta.classList.add('g4w-seed-hidden'); ta.hidden = true;
  var ed = wrap.querySelector('.g4w-st-ed'), wc = wrap.querySelector('.g4w-st-wc'), rd = wrap.querySelector('.g4w-st-read'),
      live = wrap.querySelector('.g4w-st-live'), panel = wrap.querySelector('.g4w-st-panel');
  var saved = Sparkle.get(KEY, null);
  if (saved && saved.html) ed.innerHTML = saved.html;
  else if (cfg.startHTML) ed.innerHTML = cfg.startHTML;
  else if (ta.value) ed.innerHTML = esc(ta.value).replace(/\n/g, '<br>');
  function text() {
    var c = ed.cloneNode(true);
    c.querySelectorAll('li').forEach(function (li) { li.insertBefore(document.createTextNode('• '), li.firstChild); li.appendChild(document.createTextNode('\n')); });
    c.querySelectorAll('br').forEach(function (b) { b.replaceWith('\n'); });
    c.querySelectorAll('div, p').forEach(function (d) { d.insertBefore(document.createTextNode('\n'), d.firstChild); });
    return c.textContent.replace(/\u00a0/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  }
  function sync() {
    var t = text(), n = t ? t.split(/\s+/).length : 0;
    wc.textContent = n + (n === 1 ? ' word' : ' words');
    ed.classList.toggle('empty', !t);
    Sparkle.set(KEY, { html: ed.innerHTML, text: t, t: Date.now() });
    if (ta.value !== t) { ta.value = t; ta.dispatchEvent(new Event('input', { bubbles: true })); }
    if (!panel.hidden && panel._mode) paint(panel._mode);
  }
  ed.addEventListener('input', sync);
  function pull() { if (ta.value.trim() && ta.value.trim() !== text()) { ed.innerHTML = esc(ta.value).replace(/\n/g, '<br>'); sync(); } }
  ta.addEventListener('input', pull);
  [600, 1600].forEach(function (ms) { setTimeout(function () { if (!text()) pull(); }, ms); });
  ed.addEventListener('paste', function (e) { e.preventDefault(); var t = (e.clipboardData || window.clipboardData).getData('text'); document.execCommand('insertText', false, t); });
  wrap.querySelectorAll('.g4w-st-b[data-cmd]').forEach(function (b) {
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () { ed.focus(); document.execCommand(b.getAttribute('data-cmd'), false, null); sync(); });
  });
  var sizes = ['', 'g4w-st-big', 'g4w-st-bigger'], si = 0;
  wrap.querySelector('.g4w-st-size').addEventListener('click', function () { ed.classList.remove(sizes[si]); rd.classList.remove(sizes[si]); si = (si + 1) % 3; if (sizes[si]) { ed.classList.add(sizes[si]); rd.classList.add(sizes[si]); } });

  /* Hear your writing: the browser's voice, each word lights up */
  var hear = wrap.querySelector('.g4w-st-hear');
  function stopHear() { if ('speechSynthesis' in window) speechSynthesis.cancel(); rd.hidden = true; ed.hidden = false; hear.textContent = '🔊 Hear your writing'; hear.classList.remove('on'); }
  document.addEventListener('click', function (e) { if (hear.classList.contains('on') && e.target.closest && e.target.closest('.os-next, .os-back, .tab-btn')) stopHear(); });
  hear.addEventListener('click', function () {
    if (hear.classList.contains('on')) { stopHear(); return; }
    var t = text(); if (!t) { live.textContent = 'Write something first. Then you can hear it.'; return; }
    if (!('speechSynthesis' in window)) { live.textContent = 'This browser can’t read aloud. Try reading it to yourself in a whisper.'; return; }
    var ws = g4wWords(t); rd.innerHTML = ''; var p = 0;
    ws.forEach(function (x, k) { rd.appendChild(document.createTextNode(t.slice(p, x.i))); var s = document.createElement('span'); s.textContent = x.w; s.dataset.i = x.i; rd.appendChild(s); p = x.i + x.w.length; });
    rd.innerHTML = rd.innerHTML.replace(/\n/g, '<br>');
    var spans = rd.querySelectorAll('span');
    ed.hidden = true; rd.hidden = false; hear.textContent = '⏹ Stop'; hear.classList.add('on');
    g4wSpeak(t, function (ci) { spans.forEach(function (s) { var i = +s.dataset.i; s.classList.toggle('now', ci >= i && ci < i + s.textContent.length); }); }, stopHear);
  });

  /* Say it, then fix it: speech to text */
  var micB = wrap.querySelector('.g4w-st-mic'), rec = null;
  if (micB) micB.addEventListener('click', function () {
    if (rec) { rec.stop(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition; rec = new SR();
    rec.lang = 'en-US'; rec.interimResults = true; rec.continuous = true;
    micB.textContent = '⏹ Stop talking'; micB.classList.add('on'); live.textContent = 'I’m listening. Say your sentence.';
    rec.onresult = function (e) {
      var fin = '', mid = '';
      for (var i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript; else mid += e.results[i][0].transcript; }
      if (mid) live.textContent = '… ' + mid;
      if (fin) {
        ed.focus(); var sel = window.getSelection();
        if (!sel.rangeCount || !ed.contains(sel.anchorNode)) { var r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); sel.removeAllRanges(); sel.addRange(r); }
        var before = text(); document.execCommand('insertText', false, (before && !/\s$/.test(before) ? ' ' : '') + fin.trim());
        sync(); live.textContent = 'Got it. Now read it and fix anything that’s not right.';
      }
    };
    rec.onerror = function (e) { live.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'The microphone is blocked. Ask a grown-up to allow it.' : 'I didn’t catch that. Try again.'; };
    rec.onend = function () { rec = null; micB.textContent = '🎤 Say it, then fix it'; micB.classList.remove('on'); };
    try { rec.start(); } catch (e) { rec = null; }
  });

  /* the three panels: glasses, stronger words, before and after */
  function paint(mode) {
    var t = text(); panel._mode = mode;
    if (mode === 'gl') {
      var mk = g4wGlasses(t, cfg.glasses);
      panel.innerHTML = '<div class="g4w-st-ph">👓 Editing glasses</div>' +
        (!t ? '<p>Write something first.</p>' : mk.length ? '<p class="g4w-st-pk">There ' + (mk.length > 1 ? 'are' : 'is') + ' <b>' + mk.length + '</b> thing' + (mk.length > 1 ? 's' : '') + ' to check. Tap each yellow part.</p><div class="g4w-st-view">' + g4wMarkHTML(t, mk, 'g4w-gl') + '</div><p class="g4w-st-q" hidden></p>'
          : '<p class="g4w-st-pk">✓ Nothing to check here. Read it out loud one more time to be sure.</p>') +
        '<button type="button" class="g4w-st-close">Back to my writing</button>';
      panel.querySelectorAll('.g4w-gl').forEach(function (g) {
        function show() { var x = mk[+g.dataset.n], q = panel.querySelector('.g4w-st-q'); panel.querySelectorAll('.g4w-gl').forEach(function (o) { o.classList.toggle('on', o === g); }); q.hidden = false; q.innerHTML = '' + esc(G4W_GLASS_Q[x.r] || ''); }
        g.addEventListener('click', show); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
      });
    } else if (mode === 'sw') {
      var tired = Object.assign({}, G4W_TIRED), add = cfg.addWords || {};
      Object.keys(add).forEach(function (k) { tired[k] = add[k].map(function (w) { return w; }).concat(tired[k] || []); });
      var marks = [], re = new RegExp('\\b(' + Object.keys(tired).join('|') + ')\\b', 'gi'), m;
      while ((m = re.exec(t))) marks.push({ a: m.index, b: m.index + m[0].length, w: m[0].toLowerCase(), occ: marks.filter(function (x) { return x.w === m[0].toLowerCase(); }).length });
      panel.innerHTML = '<div class="g4w-st-ph">💪 Stronger words</div>' +
        (marks.length ? '<p class="g4w-st-pk">Tap a dotted word to see stronger choices. You decide which word fits.</p><div class="g4w-st-view">' + g4wMarkHTML(t, marks, 'g4w-sw') + '</div><div class="g4w-st-choose" hidden></div>'
          : '<p class="g4w-st-pk">No tired words found. Nice word choices!</p>') + '<button type="button" class="g4w-st-close">Back to my writing</button>';
      panel.querySelectorAll('.g4w-sw').forEach(function (s) {
        s.addEventListener('click', function () {
          var x = marks[+s.dataset.n], box = panel.querySelector('.g4w-st-choose'), opts = tired[x.w] || [];
          box.hidden = false;
          box.innerHTML = '<p>Instead of <b>' + esc(t.slice(x.a, x.b)) + '</b>, you could try:</p><div class="g4w-st-opts">' +
            opts.map(function (o, k) { var w = Array.isArray(o) ? o : [o, '']; return '<button type="button" class="g4w-st-opt" data-k="' + k + '"><b>' + esc(w[0]) + '</b>' + (w[1] ? '<small>' + esc(w[1]) + '</small>' : '') + '</button>'; }).join('') +
            '<button type="button" class="g4w-st-opt keep">Keep my word</button></div>';
          box.querySelectorAll('.g4w-st-opt').forEach(function (b) {
            b.addEventListener('click', function () {
              if (b.classList.contains('keep')) { box.hidden = true; return; }
              var o = opts[+b.dataset.k], nw = Array.isArray(o) ? o[0] : o, orig = t.slice(x.a, x.b);
              if (/^[A-Z]/.test(orig)) nw = nw.charAt(0).toUpperCase() + nw.slice(1);
              replaceNth(x.w, x.occ, nw); sync(); paint('sw'); live.textContent = 'Swapped in “' + nw + '.” Read the sentence again to check it sounds right.';
            });
          });
        });
      });
    } else if (mode === 'ba') {
      var old = typeof cfg.compare === 'string' ? ((Sparkle.get(cfg.compare, null) || {}).text || '') : (cfg.compare.text || '');
      panel.innerHTML = '<div class="g4w-st-ph">↔ Before and after</div>' +
        (!old ? '<p class="g4w-st-pk">There’s no earlier draft on this computer to compare with.</p>' :
        '<p class="g4w-st-pk"><span class="g4w-ba-add">Green</span> words are new. <span class="g4w-ba-del">Crossed-out</span> words you took away.</p><div class="g4w-ba"><div><b>Before</b><div class="g4w-st-view">' + esc(old).replace(/\n/g, '<br>') + '</div></div><div><b>After (now)</b><div class="g4w-st-view">' +
          g4wDiff(old, t).map(function (d) { return d.k === 'same' ? esc(d.t) : d.k === 'add' ? '<ins>' + esc(d.t) + '</ins>' : '<del>' + esc(d.t) + '</del>'; }).join('').replace(/\n/g, '<br>') + '</div></div></div>') +
        '<button type="button" class="g4w-st-close">Back to my writing</button>';
    }
    var cl = panel.querySelector('.g4w-st-close'); if (cl) cl.onclick = function () { panel.hidden = true; panel._mode = null; ed.hidden = false; ed.focus(); };
  }
  function replaceNth(word, nth, nw) {
    var walker = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT), node, seen = 0, re = new RegExp('\\b' + word + '\\b', 'gi'), m;
    while ((node = walker.nextNode())) { re.lastIndex = 0; while ((m = re.exec(node.nodeValue))) { if (seen === nth) { node.nodeValue = node.nodeValue.slice(0, m.index) + nw + node.nodeValue.slice(m.index + m[0].length); return; } seen++; } }
  }
  [['.g4w-st-gl', 'gl'], ['.g4w-st-sw', 'sw'], ['.g4w-st-ba', 'ba']].forEach(function (p) {
    var b = wrap.querySelector(p[0]); if (b) b.addEventListener('click', function () { stopHear(); panel.hidden = false; paint(p[1]); panel.scrollIntoView({ block: 'nearest' }); });
  });
  sync();
  return { text: text, ed: ed };
}
function g4wStudio() {
  var S = DATA.ww.studio; if (!S) return;
  (S.boxes || ['journal-writing']).forEach(function (id) {
    var ta = document.getElementById(id); if (!ta) return;
    var cfg = Object.assign({}, S);
    if (S.compareLid) cfg.compare = 'oao.g4ela.ww.st.' + S.compareLid + '.' + id;
    g4wMountStudio(ta, cfg);
  });
}
function g4wDemoApply(doc, mv) {
  var i = mv.find ? doc.indexOf(mv.find) : -1;
  if (mv.act === 'type') return mv.find && i >= 0 ? doc.slice(0, i + mv.find.length) + mv.text + doc.slice(i + mv.find.length) : doc + mv.text;
  if (mv.act === 'replace' && i >= 0) return doc.slice(0, i) + mv.text + doc.slice(i + mv.find.length);
  if (mv.act === 'strike' && i >= 0) return doc.slice(0, i) + doc.slice(i + mv.find.length);
  return doc;
}
function g4wDemo(D) {
  var host = document.querySelector(D.host || (D.id ? '.g4w-demo-host[data-demo="' + D.id + '"]' : '.g4w-demo-host:not([data-demo])'));
  if (!host) return;
  var states = [D.doc], crossed = [[]];
  D.moves.forEach(function (mv) {
    states.push(g4wDemoApply(states[states.length - 1], mv));
    crossed.push(crossed[crossed.length - 1].concat(mv.act === 'cross' && mv.find ? [mv.find] : []));
  });
  var N = D.moves.length, cur = -1, playing = false, timer = null, token = 0;
  var box = document.createElement('div'); box.className = 'g4w-demo g4w-demo-talk';
  box.innerHTML = '<div class="g4w-demo-grid"><div class="g4w-demo-pagewrap"><div class="g4w-demo-pagek">' + (G4W_PICS[G4W_WHO.writer.name] ? g4wFace('writer', 40) : '') + esc(D.pageLabel || (G4W_WHO.writer.name + '’s page')) + '</div><div class="g4w-demo-paper" aria-live="polite"></div></div>' +
    '<div class="g4w-demo-chat" aria-live="polite"></div></div>' +
    '<div class="g4w-demo-ask" hidden></div>' +
    '<div class="g4w-demo-ctl"><button type="button" class="g4w-demo-back" aria-label="Back one part">◀ Back</button>' +
    '<button type="button" class="g4w-demo-play">▶ Play</button><button type="button" class="g4w-demo-next" aria-label="Next part">Next ▶</button><span class="g4w-demo-step"></span></div>';
  host.appendChild(box);
  var paper = box.querySelector('.g4w-demo-paper'), chat = box.querySelector('.g4w-demo-chat'),
      stepL = box.querySelector('.g4w-demo-step'), playB = box.querySelector('.g4w-demo-play'), askB = box.querySelector('.g4w-demo-ask');
  function bubble(who, text, now) {
    var w = G4W_WHO[who] ? who : (who === 'me' ? 'me' : 'guide');
    var name = w === 'me' ? ((typeof profile === 'function' && profile() && profile().name) || 'You') : G4W_WHO[w].name;
    return '<div class="g4w-bub g4w-bub-' + w + (now ? ' now' : '') + '">' + (w === 'me' ? '' : g4wFace(w, 40)) + '<p><b>' + esc(name) + '</b>' + esc(text) + '</p></div>';
  }
  function paintChat(n) {
    var h = '';
    if (n < 0 && D.intro) h = '<p class="g4w-demo-hint">' + esc(D.intro) + '</p>';
    for (var k = 0; k <= Math.min(n, N - 1); k++) h += bubble(D.moves[k].who || 'guide', D.moves[k].say || '', k === n);
    if (n >= N) h += bubble(D.endWho || 'guide', D.end || 'Now it’s your turn.', true);
    chat.innerHTML = h;
    var last = chat.lastElementChild; if (last) chat.scrollTop = chat.scrollHeight;
  }
  function crossHTML(html, n) { (crossed[n] || []).forEach(function (c) { var e = esc(c); html = html.split(e).join('<s class="g4w-d-cross">' + e + '</s>'); }); return html; }
  function render(doc, mv, phase, n) {
    var ci = n === undefined ? cur + 1 : n;
    if (!mv || !mv.find || doc.indexOf(mv.find) < 0 || phase === 'after' && mv.act !== 'highlight' && mv.act !== 'glasses') { paper.innerHTML = crossHTML(esc(doc), ci).replace(/\n/g, '<br>'); return; }
    var i = doc.indexOf(mv.find), a = crossHTML(esc(doc.slice(0, i)), ci), f = esc(mv.find), z = crossHTML(esc(doc.slice(i + mv.find.length)), ci);
    var cls = { highlight: 'g4w-d-hl', glasses: 'g4w-d-gl', replace: 'g4w-d-x', strike: 'g4w-d-x', type: 'g4w-d-at', cross: 'g4w-d-hl' }[mv.act] || 'g4w-d-hl';
    var inner = (crossed[ci - 1] || []).indexOf(mv.find) >= 0 ? '<s class="g4w-d-cross">' + f + '</s>' : f;
    paper.innerHTML = (a + '<span class="' + cls + '">' + inner + '</span>' + (mv.act === 'glasses' && mv.q ? '<span class="g4w-d-q">👓 ' + esc(mv.q) + '</span>' : '') + '<span class="g4w-d-type"></span>' + z).replace(/\n/g, '<br>');
  }
  function typeIn(txt, done, my) {
    var slot = paper.querySelector('.g4w-d-type'); if (!slot) { done(); return; }
    var k = 0; (function tick() { if (my !== token) return; slot.textContent = txt.slice(0, ++k); if (k < txt.length) timer = setTimeout(tick, 34); else done(); })();
  }
  function showAsk() {
    var A = D.ask; if (!A) return;
    var KEY = 'oao.g4ela.ww.ask.' + LID + (D.id ? '.' + D.id : ''), mine = Sparkle.get(KEY, null), who = A.who || 'writer';
    askB.hidden = false;
    function paint() {
      askB.innerHTML = bubble(who, A.q, !mine) +
        '<p class="g4w-demo-askk">Tap your answer. It’s just for you and ' + esc(G4W_WHO[who].name) + '.</p><div class="g4w-opts">' +
        A.opts.map(function (o, k) { return '<button type="button" class="g4w-opt-btn' + (mine && mine.k === k ? ' picked' : '') + '" data-k="' + k + '">' + esc(o.t) + '</button>'; }).join('') + '</div>' +
        (mine ? bubble('me', A.opts[mine.k].t, false) + bubble(who, A.opts[mine.k].reply, true) : '');
      askB.querySelectorAll('.g4w-opt-btn').forEach(function (b) {
        b.onclick = function () {
          var k = +b.dataset.k, o = A.opts[k]; mine = { k: k, t: o.t }; Sparkle.set(KEY, mine); paint();
          if (window.innerWidth <= 760) { var lb = askB.lastElementChild, r = lb && lb.getBoundingClientRect(); if (r && r.bottom > innerHeight - 110) scrollBy({ top: r.bottom - innerHeight + 130, behavior: 'smooth' }); }
          g4wPlay(A.clips && A.clips[k], o.reply, who);
        };
      });
    }
    paint();
    /* the caller speaks the question, after the demo's closing line; recorded clip only */
    return mine || !A.clip ? null : function () { if (Sparkle.get(KEY, null)) return; g4wPlay(A.clip, '', who); };
  }
  function show(n, animate) {
    token++; var my = token; clearTimeout(timer); g4wHush();
    cur = n;
    stepL.textContent = n < 0 || n >= N ? '' : 'Part ' + (n + 1) + ' of ' + N;
    box.querySelector('.g4w-demo-back').disabled = n < 0; box.querySelector('.g4w-demo-next').disabled = n >= N;
    if (n < N) askB.hidden = true;
    paintChat(n);
    if (n < 0) { render(states[0], null, null, 0); return; }
    if (n >= N) {
      render(states[N], null, null, N); var wasPlaying = playing; playing = false; playB.textContent = '↺ Again'; var sayAsk = showAsk();
      if (animate && wasPlaying) {
        var then = function () { if (my === token && sayAsk) sayAsk(); };
        if (!D.end) then();
        else g4wPlay(D.endClip, D.end, D.endWho || 'guide', then);
      }
      return;
    }
    var mv = D.moves[n];
    var after = function () {
      if (my !== token) return;
      if (mv.act === 'replace' || mv.act === 'type') render(states[n + 1], mv, 'after', n + 1);
      if (mv.act === 'cross') render(states[n + 1], mv, 'show', n + 1);
      if (mv.act === 'strike') { var x = paper.querySelector('.g4w-d-x'); if (x) x.classList.add('gone'); setTimeout(function () { if (my === token) render(states[n + 1], null, null, n + 1); }, 500); }
    };
    if (!animate) { if (mv.act === 'highlight' || mv.act === 'glasses') render(states[n], mv, null, n + 1); else render(states[n + 1], mv, 'after', n + 1); return; }
    render(states[n], mv.act === 'none' ? null : mv, null, n);
    var spoken = false, moved = false;
    function both() { if (spoken && moved && playing && my === token) timer = setTimeout(function () { show(cur + 1, true); }, 650); }
    var moveDone = function () { after(); moved = true; both(); };
    if (mv.act === 'type' || mv.act === 'replace') setTimeout(function () { typeIn(mv.text, moveDone, my); }, mv.act === 'replace' ? 900 : 300);
    else setTimeout(moveDone, mv.act === 'none' ? 100 : 900);
    g4wPlay(D.clips && D.clips[n], mv.say || '', mv.who, function () { spoken = true; both(); });
  }
  /* leaving the step stops the talk */
  document.addEventListener('click', function (e) {
    if (_g4wAu && e.target.closest && e.target.closest('.os-next, .os-back, .tab-btn')) g4wHush();
    if (playing && e.target.closest && e.target.closest('.os-next, .os-back, .tab-btn')) { playing = false; token++; clearTimeout(timer); g4wHush(); playB.textContent = '▶ Play'; }
  });
  playB.addEventListener('click', function () {
    if (playing) { playing = false; token++; clearTimeout(timer); g4wHush(); playB.textContent = '▶ Play'; return; }
    audioStopAll(); playing = true; playB.textContent = '⏸ Pause'; show(cur >= N - 1 ? 0 : cur + 1, true);
  });
  box.querySelector('.g4w-demo-next').addEventListener('click', function () { playing = false; playB.textContent = '▶ Play'; show(Math.min(N, cur + 1), true); });
  box.querySelector('.g4w-demo-back').addEventListener('click', function () { playing = false; playB.textContent = '▶ Play'; show(Math.max(-1, cur - 1), false); });
  show(-1);
}
function g4wGuess() {
  (DATA.ww.guess || []).forEach(function (G) {
    var host = document.querySelector('.g4w-guess-host[data-guess="' + G.id + '"]'); if (!host || host._g) return; host._g = 1;
    var KEY = 'oao.g4ela.ww.guess.' + LID + '.' + G.id, mine = Sparkle.get(KEY, null);
    var rv = G.reveal && document.querySelector(G.reveal);
    function paint() {
      host.innerHTML = '<div class="g4w-guess"><p class="g4w-guess-q">' + esc(G.q) + '</p><div class="g4w-opts">' +
        G.opts.map(function (o, k) {
          var cls = mine === null ? '' : (o.ok ? ' right' : (mine === k ? ' wrong' : ' dim'));
          return '<button type="button" class="g4w-opt-btn g4w-guess-btn' + cls + '" data-k="' + k + '"' + (mine !== null ? ' aria-pressed="' + (mine === k) + '"' : '') + '>' + esc(o.t) + '</button>';
        }).join('') + '</div>' +
        (mine !== null ? '<p class="g4w-guess-why ' + (G.opts[mine].ok ? 'ok' : 'no') + '">' + (G.opts[mine].ok ? '✅ ' : '🤔 ') + esc(G.opts[mine].why) + '</p>' +
          (G.opts[mine].ok ? '' : '<p class="g4w-guess-why ok">✅ ' + esc(G.opts.filter(function (o) { return o.ok; })[0].why) + '</p>') +
          (G.more ? '<p class="g4w-guess-more">' + esc(G.more) + '</p>' : '') : '') + '</div>';
      host.querySelectorAll('.g4w-guess-btn').forEach(function (b) {
        b.onclick = function () {
          if (mine !== null) return;
          mine = +b.dataset.k; Sparkle.set(KEY, mine); paint();
        };
      });
      if (rv) rv.classList.toggle('show', mine !== null);
    }
    paint();
  });
}
function g4wNbSave(page) {
  var L = Sparkle.get(G4W_NB, []) || [], i = L.map(function (x) { return x.lid; }).indexOf(page.lid), first = i < 0;
  page.t = Date.now(); if (first) L.push(page); else L[i] = page;
  Sparkle.set(G4W_NB, L); return first;
}
function g4wNbShelf(nowLid, fresh) {
  var L = Sparkle.get(G4W_NB, []) || []; if (!L.length) return '';
  return '<div class="g4w-nb' + (fresh ? ' fresh' : '') + '"><div class="g4w-nb-h">📒 My Writer’s Notebook' + (fresh ? ' <span class="g4w-nb-saved">Page saved!</span>' : '') + '</div><div class="g4w-nb-row">' +
    L.map(function (p) {
      return '<details class="g4w-nb-page' + (p.lid === nowLid ? ' now' : '') + '"><summary><span class="g4w-nb-l">Lesson ' + esc(p.lid) + '</span><b>' + esc(p.title) + '</b></summary><div class="g4w-nb-text">' + esc(p.text).replace(/\n/g, '<br>') + '</div></details>';
    }).join('') + '<div class="g4w-nb-page next" aria-hidden="true"><span class="g4w-nb-l">Next</span><b>Your next page</b></div></div>' +
    '<p class="g4w-nb-note">Your notebook remembers your pages on this computer.</p></div>';
}
function g4wCheck() {
  var W = DATA.ww.check; if (!W) return;
  var host = document.querySelector('.g4w-wwcheck-host'), box = document.getElementById(W.box || 'journal-writing');
  if (!host || !box || host._w) return; host._w = 1;
  var KEY = 'oao.g4ela.ww.wwcheck.' + LID, on = Sparkle.get(KEY, []) || [];
  function paint() {
    var wrote = (box.value || '').trim().length >= (W.min || 10), all = on.length >= W.items.length && wrote;
    var fresh = false;
    if (all && true) fresh = g4wNbSave({ lid: LID, title: W.title || 'My writing', text: box.value.trim() });
    host.innerHTML = '<ul class="g4w-seed-checks g4w-wwc">' + W.items.map(function (t, i) {
        var ok = on.indexOf(i) >= 0;
        return '<li><button type="button" class="g4w-wwc-btn' + (ok ? ' ok' : '') + '" data-i="' + i + '" aria-pressed="' + ok + '"><span aria-hidden="true">' + (ok ? '✅' : '⬜') + '</span> ' + esc(t) + '</button></li>';
      }).join('') + '</ul>' +
      (!wrote ? '<p class="g4w-seed-notyet">Write in your box first. Then these lines will save your page.</p>' : '') +
      (all ? '<p class="g4w-seed-next">' + esc(W.next || '') + '</p>' : '') +
      (all ? g4wNbShelf(LID, fresh) : '');
    host.querySelectorAll('.g4w-wwc-btn').forEach(function (b) {
      b.onclick = function () { var i = +b.dataset.i, k = on.indexOf(i); if (k >= 0) on.splice(k, 1); else on.push(i); Sparkle.set(KEY, on); paint(); };
    });
  }
  box.addEventListener('input', function () { clearTimeout(host._t); host._t = setTimeout(paint, 400); });
  paint();
}
/* what the student wrote on earlier days of this essay, above today's box: the notebook page if there is one,
   otherwise the Workshop entry that lesson saved (oao.g4ela.writing) */
function g4wPageCarry() {
  var C = DATA.ww.carry || [], host = document.querySelector('.g4w-carry-host'); if (!host || !C.length) return;
  var nb = Sparkle.get(G4W_NB, []) || [], old = Sparkle.get('oao.g4ela.writing', {}) || {};
  var pages = C.map(function (c) {
    var p = nb.filter(function (x) { return String(x.lid) === c.lid; })[0];
    var t = old[c.lid] && old[c.lid].text || p && p.text || '';
    return { lid: c.lid, title: c.title, text: t.trim() };
  }).filter(function (p) { return p.text; });
  host.innerHTML = pages.length
    ? '<div class="g4w-page-carry"><div class="g4w-carry-k">📒 ' + esc(DATA.ww.carryTitle || 'Your writing so far') + '</div><div class="g4w-carry-pages">' + pages.map(function (p) {
        return '<div class="g4w-carry-page"><b>Lesson ' + esc(p.lid) + ' · ' + esc(p.title) + '</b><p>' + esc(p.text).replace(/\n/g, '<br>') + '</p></div>'; }).join('') + '</div></div>'
    : '<p class="g4w-carry-none">📒 ' + esc(DATA.ww.carryNone || 'Open your own essay document. Your earlier writing isn’t saved on this computer.') + '</p>';
}
function buildWW() {
  var W = DATA.ww; if (!W) return;
  ['guide', 'writer'].forEach(function (k) { var o = (W.who || {})[k] || {}; for (var p in o) G4W_WHO[k][p] = o[p]; });
  var goal = document.querySelector('.g4w-goal'), act = goal && goal.closest('.activity'); if (!act) return;
  /* the week path and the notebook pages do these two jobs now */
  act.querySelectorAll('.spk-goal, .spk-earlier').forEach(function (g) { g.remove(); });
  /* the guide's recorded clip belongs with the goal it says */
  var clip = act.querySelector(':scope > [data-spk-slot="workshop"]'); if (clip) goal.insertBefore(clip, goal.firstChild);
  var ra = clip && clip.querySelector('.spk-readalong summary'); if (ra) ra.textContent = '📄 Read ' + G4W_WHO.guide.name + '’s words instead';
  goal.querySelectorAll('.g4w-hear-eg').forEach(function (b) {
    b.onclick = function () {
      if (b.classList.contains('on')) { b.classList.remove('on'); g4wHush(); return; }
      audioStopAll(); b.classList.add('on');
      g4wPlay(W.exampleClip, b.parentNode.querySelector('.g4w-eg-t').textContent, 'guide', function () { b.classList.remove('on'); });
    };
  });
  if (W.demo) g4wDemo(W.demo);
  g4wGuess(); g4wPageCarry(); g4wStudio(); g4wCheck();
}

function boot() {
  /* Each step is isolated. Previously all eighteen sat inside one
     try/catch, so a lesson whose DATA was missing a key — no DOL pair,
     no copia seed — threw in the middle and silently skipped every step
     after it: no guiding voice, no ornaments, no declutter, and only a
     console warning to say so. Rolling this across 129 lessons, that
     failure mode would have been invisible and common.

     Now a builder that throws costs exactly its own feature. The names
     are logged so a broken lesson says which piece is missing. */
/* ── Hear the word: 🔊 beside each vocabulary word (Nov 2026).
   One recording per word, course-wide: assets/audio/words/g4ela-word-<word>.mp3
   (Opti). No file, no button. Cards and the match game only; never on a
   fill-in (it would give the answer away). ── */
var _wordSayNow = null;
function wordSaySlug(w) { return String(w).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
function buildWordSay() {
  /* every Vocabulary activity on the page. The name comes first in the title, so
     "Morphology: Biography Vocabulary Roots" is not one (Dec 29 2026). */
  var acts = [].filter.call(document.querySelectorAll('.activity'), function (a) {
    var t = a.querySelector('.activity-title');
    return t && /^[^A-Za-z]*(Vocabulary|The Four Virtues)/.test(t.textContent.trim());
  });
  if (!acts.length) return;
  function add(el, say) {
    if (!el || el.querySelector('.wordsay')) return;
    var word = (say || el.textContent).trim(); if (!word || /^-|-$/.test(word)) return;
    var src = MEDIA.audioBase + 'words/g4ela-word-' + wordSaySlug(word) + '.mp3';
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'wordsay'; b.hidden = true; b.textContent = '🔊';
    b.setAttribute('aria-label', 'Hear the word ' + word); b.title = 'Hear the word';
    var probe = new Audio(); probe.preload = 'metadata';
    probe.addEventListener('loadedmetadata', function () { b.hidden = false; });
    probe.src = src;
    b.addEventListener('click', function (e) {
      e.stopPropagation(); e.preventDefault();
      try {
        if (_wordSayNow) _wordSayNow.pause();
        var a = new Audio(src); _wordSayNow = a;
        if (typeof audioStopAll === 'function') audioStopAll(a);
        var p = a.play(); if (p && p.catch) p.catch(function () {});
      } catch (err) {}
    });
    el.appendChild(b);
  }
  acts.forEach(function (act) {
    [].forEach.call(act.querySelectorAll('.fc-word, .match-item.is-word'), function (el) { add(el); });
    /* the word we work out together: "Let's try it together: “obtain”" and "Three-Step Decode: council" */
    [].forEach.call(act.querySelectorAll('.key-concept-label'), function (el) {
      var t = el.textContent, m = /try it together:\s*[“"]([A-Za-z-]+)[”"]/.exec(t) || /Three-Step Decode:\s*([A-Za-z-]+)/.exec(t);
      if (m) add(el, m[1]);
    });
    /* flip cards with no .fc-word (weeks 28-32): emoji, then the word */
    [].forEach.call(act.querySelectorAll('.flip-card'), function (c) {
      var w = c.querySelector('.fc-word') ? null : c.querySelector('.flip-card-inner > div > div:nth-child(2)');
      if (w && /^[A-Za-z-]+$/.test(w.textContent.trim())) add(w);
    });
    /* a word list with meanings: "council — a group of people ..." */
    [].forEach.call(act.querySelectorAll('strong'), function (el) {
      var n = el.nextSibling, after = '', k = 0;
      while (n && k++ < 4 && after.length < 60) { after += n.textContent; n = n.nextSibling; }
      if (/^[A-Za-z-]+$/.test(el.textContent.trim()) && /^\s*(\([^)]*\)\s*)?[—–]\s/.test(after)) add(el);
    });
  });
}

  var steps = [
    ['warm',        function () { document.body.classList.add('spk-warm'); }],
    ['hooks',       function () { hookProgress(); hookTabs(); hookGather(); hookTabScroll(); }],
    ['declutter',   declutter],
    ['top',         buildTop],
    ['numeral',     buildNumeral],
    ['plate',       buildPlate],
    ['writing',     buildWritingProject],
    ['journey',     buildJourney],
    ['greeting',    function () {
        /* Ask for the name on whichever sparkled lesson a student
           reaches first, not only on day 1: someone starting on day 2
           would otherwise never see the greeting, the connector or the
           welcome clip. Where storage is blocked the name cannot be
           kept, so off day 1 we don't ask on every page load. */
        if (profile()) renderGreeting();
        else if (LESSON.day === 1 || storageWorks()) showProfileCard(false);
    }],
    ['dol',         buildDolChoice],
    ['tiers',       buildTiers],
    ['coaches',     buildCoaches],
    ['copia',       buildCopia],
    ['wordgame',    buildWordGame],
    ['watch',       liftWatchBlock],
    ['media',       buildMedia],
    ['ww',          buildWW],
    ['captions',    captionAllFilms],
    ['bridgekit',   buildBridgeKit],
    ['ntskit',      buildNtsKit],
    ['ftkit',       buildFtKit],
    ['publish',     buildPublish],
    ['catcher',     buildCatcher],
    ['lens',        buildLens4],
    ['virtue',      buildVirtue4],
    ['onpage',      buildOnPage],
    ['journal',     buildJournal],
    ['wordsay',     buildWordSay],
    ['nav',         buildNav],
    ['marginalia',  marginalia],
    ['ornaments',   ornaments],
    ['seal',        function () { sealCheck(true); }],
    ['progress',    function () { if (window.updateProgress) window.updateProgress(); }]
  ];
  var failed = [];
  for (var i = 0; i < steps.length; i++) {
    try { steps[i][1](); }
    catch (e) {
      failed.push(steps[i][0]);
      if (window.console && console.warn) console.warn('[sparkle] ' + steps[i][0] + ' failed:', e);
    }
  }
  if (failed.length && window.console && console.warn) {
    console.warn('[sparkle] ' + failed.length + ' of ' + steps.length +
                 ' steps did not run: ' + failed.join(', '));
  }
  window.OAO_SPARKLE_FAILED = failed;   /* the sweep asserts this is empty */
}


if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

/* Flow fix (Oct 28 2026, parent feedback): remember the open tab, so a Canvas reload (after
   Submit) reopens where the student was instead of on Warm-Up. */
(function () {
  var KEY = 'oao-tab-' + location.pathname;
  function put(v) { try { localStorage.setItem(KEY, v); } catch (e) { try { sessionStorage.setItem(KEY, v); } catch (e2) {} } }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { try { return sessionStorage.getItem(KEY); } catch (e2) { return null; } } }
  function hook() {
    if (typeof window.switchTab !== 'function' || window.switchTab._remembers) return;
    var orig = window.switchTab;
    var wrapped = function (id) { var r = orig.apply(this, arguments); put(id); return r; };
    wrapped._remembers = true;
    window.switchTab = wrapped;
    var last = get();
    if (last && last !== 'warmup' && document.getElementById('tab-' + last)) {
      var pt = document.getElementById('pageTop'), keep = pt && pt.scrollIntoView;
      if (pt) pt.scrollIntoView = function () {};   /* no jump on restore */
      window.__oaoRestoringTab = true;
      try { orig(last); } catch (e) {}
      window.__oaoRestoringTab = false;
      if (pt) pt.scrollIntoView = keep;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook);
  else hook();
})();

})();

/* One step at a time (onestep.js), on for every sparkled lesson since Nov 10 2026; ?steps=0 turns it off */
(function () { try { if (/[?&]steps=0/.test(location.search)) return;
  var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "onestep.css"; document.head.appendChild(l);
  var s = document.createElement("script"); s.src = "onestep.js"; document.body.appendChild(s); } catch (e) {} })();
