/* THE TURN-IN LIST (Dec 25 2026). Every 4th grade lesson turns in exactly five answers.
   The page names them:  <script src="assets/js/oao-turnin.js" data-boxes="journal-q1 ..." data-draft="my-story"></script>
   Every other box stays on the page as practice: it still saves, and it is still in the PDF the student keeps.
     data-boxes  the ids that go into the copied work, in order
     data-draft  a running draft (story or essay) that travels under the writing answer once it has words in it
   The page's own gatherAnswers still runs first, so its heading and its game results are kept.
   sparkle.js, onestep.js and oao-video-questions.js check window.OAO_TURNIN and add no other boxes. */
(function () {
  var me = document.currentScript, orig = window.gatherAnswers;
  if (!me || typeof orig !== 'function' || window.OAO_TURNIN) return;
  var ids = (me.getAttribute('data-boxes') || '').split(/\s+/).filter(Boolean), draft = me.getAttribute('data-draft') || '';
  if (!ids.length) return;
  var RULE = '────────────────────────────────';
  function heading(id) {
    if (/^Card \d/.test(label(id))) return '🎤 MY TALK';
    if (/-q\d$/.test(id)) return document.getElementById('pf-piece-1') ? '🎓 MY PORTFOLIO' : '📖 CHAPTER THINKING';
    if (/-intro$/.test(id)) return '🎓 MY PORTFOLIO';
    if (/-(writing|rwm|rwm-mimic)$/.test(id)) return '🪶 WRITING';
    return '🔤 WORD STUDY';
  }
  function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  function label(id) { var e = document.getElementById(id); return (e && e.getAttribute('data-label')) || id; }
  window.OAO_TURNIN = { boxes: ids, draft: draft };
  window.gatherAnswers = function () {
    var r = orig.apply(this, arguments), out = document.getElementById('gatheredOutput');
    if (!out) return r;
    var full = out.value.replace(/\r/g, ''), L = [full.split('\n\n')[0]], last = '', games = full.search(/^.*(?:HOW I PRESENTED|PRACTICE ACTIVITIES).*$/m);
    var folio = ids.indexOf('journal-intro') >= 0 && typeof window.pfGatherText === 'function';
    ids.forEach(function (id) {
      var h = heading(id);
      if (folio && h.indexOf('PORTFOLIO') >= 0) {      /* 32.3: the three pieces travel with the answers about them */
        if (last !== h) L.push('', h, RULE, window.pfGatherText().trim());
        last = h; return;
      }
      if (h !== last) L.push('', h, RULE);
      last = h;
      L.push('', label(id), val(id) || '(no answer)');
    });
    if (draft && val(draft)) L.push('', label(draft), val(draft));
    if (games >= 0) L.push('', full.slice(games).trim());
    out.value = L.join('\n') + '\n';
    return r;
  };
  try { window.gatherAnswers(); } catch (e) {}
})();
