/* ============================================================
   Learning Assistant — a content-aware guide.
   It answers from the bundled Project Assure guide material
   (glossary + lessons). It is NOT a live AI language model, and
   says so, per the honesty requirement.
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var U = RM.ui, S = RM.state, D = RM.data;
  var A = {};

  function norm(s) { return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim(); }

  // Find a glossary term mentioned in the query
  function findTerm(q) {
    var n = norm(q), best = null, bestLen = 0;
    D.glossary.forEach(function (g) {
      var t = norm(g.term.split('(')[0]);
      if ((n.indexOf(t) !== -1 || t.indexOf(n) !== -1) && n.length > 2 && t.length > bestLen) { best = g; bestLen = t.length; }
    });
    return best;
  }

  // Keyword score a lesson against the query
  function searchLessons(q) {
    var n = norm(q), words = n.split(' ').filter(function (w) { return w.length > 3; });
    if (!words.length) return null;
    var best = null, bestScore = 0;
    D.levels.forEach(function (lvl) {
      lvl.lessons.forEach(function (ls) {
        var hay = norm(ls.title + ' ' + (ls.summary || '') + ' ' + (ls.preview || '') + ' ' + (ls.objectives || []).join(' '));
        var score = 0;
        words.forEach(function (w) { if (hay.indexOf(w) !== -1) score++; });
        if (score > bestScore) { bestScore = score; best = { lvl: lvl, ls: ls }; }
      });
    });
    return bestScore > 0 ? best : null;
  }

  A.levelMode = function () {
    var id = S.currentLevel();
    var map = { 1: 'Beginner', 2: 'Intermediate', 3: 'Advanced', 4: 'Professional' };
    return map[id] || 'Beginner';
  };

  A.greeting = function () {
    var mode = A.levelMode();
    var depth = {
      Beginner: 'I’ll keep things plain and use everyday examples.',
      Intermediate: 'I’ll connect ideas to the risk process and the 5×5 matrix.',
      Advanced: 'I’ll bring in analysis, governance and documentation.',
      Professional: 'I’ll frame answers around whole-organisation risk.'
    }[mode];
    return 'Hello, ' + U.esc(S.getName()) + '. I’m your learning assistant, set to <strong>' + mode + '</strong> mode — ' + depth +
      ' Ask me to define a term, explain a concept, or give a hint.';
  };

  // Main engine. Returns {html, source?}
  A.respond = function (query) {
    var q = query.trim(); if (!q) return null;
    var n = norm(q);

    // Hint requests — guide without revealing the answer
    if (/\bhint\b|help me|stuck|where do i start|how do i start/.test(n)) {
      return { html: 'Here’s a nudge, not the answer: start by writing the risk as one sentence — <em>"Because of [cause], [risk] may happen, which would lead to [effect]."</em> Then ask two questions: <strong>how likely</strong> is it (1–5) and <strong>how big</strong> the impact (1–5)? Likelihood × impact points you to what matters. Try it, and I’ll check your thinking.' };
    }

    // Process / steps
    if (/\bseven steps\b|life ?cycle|the process|risk process/.test(n)) {
      return { html: 'The risk life cycle has <strong>seven repeatable steps</strong>: 1) Plan, 2) Identify, 3) Analyse qualitatively, 4) Analyse quantitatively, 5) Plan responses, 6) Implement responses, 7) Monitor — looped again and again. In one line: <em>plan, find, understand, act, and keep watching.</em>', source: 'Guide: The Life Cycle (ch. 4)' };
    }
    // Responses
    if (/response|mitigate|avoid|transfer|accept|escalate|exploit|enhance|\bshare\b/.test(n) && /strateg|respons|handle|options?/.test(n)) {
      return { html: 'Five ways to handle a <strong>threat</strong>: Escalate, Avoid, Transfer, Mitigate, Accept. Five to seize an <strong>opportunity</strong>: Escalate, Exploit, Share, Enhance, Accept. Each threat move has an opportunity twin — mitigate mirrors enhance, avoid mirrors exploit.', source: 'Guide: The Life Cycle, step 5' };
    }
    // Matrix / scoring
    if (/5\s*x?\s*5|matrix|likelihood|impact|score|priorit/.test(n)) {
      return { html: 'Score likelihood 1–5 and impact 1–5; the product (1–25) sets the band: <strong>Low 1–4</strong> accept &amp; monitor, <strong>Moderate 5–9</strong> treat in the team, <strong>High 10–16</strong> report to the board, <strong>Critical 17–25</strong> escalate to the sponsor. The same grid works for opportunities — the top corner is where you want to be.', source: 'Guide: step 3 / PA 5×5 matrix' };
    }

    // Glossary term
    var term = findTerm(q);
    if (term) {
      return { html: '<strong>' + U.esc(term.term) + '</strong> — ' + U.esc(term.def), source: 'Guide glossary' };
    }

    // Lesson search
    var hit = searchLessons(q);
    if (hit) {
      var locked = !S.isLevelUnlocked(hit.lvl.id);
      return { html: 'That’s covered in <strong>' + U.esc(hit.ls.title) + '</strong> (' + U.esc(hit.lvl.name) + ' level). ' +
        U.esc(hit.ls.summary || hit.ls.preview || '') + (locked ? ' <em>This level unlocks once you finish the one before it.</em>' : ' Open it from the Learning Path to go deeper.'),
        source: hit.ls.source || 'Project Assure guide' };
    }

    // Fallback — honest about limits
    return { html: 'I don’t have that in the bundled guide material yet. I’m a <strong>content guide</strong>, not a live AI model, so I answer from Project Assure’s "Risk Management, Made Simple". Try a term like <em>risk</em>, <em>threat</em>, <em>mitigate</em>, or ask for a <em>hint</em>.' };
  };

  A.suggestions = function () {
    var id = S.currentLevel();
    var base = ['What is a risk?', 'Threat vs opportunity', 'Give me a hint'];
    if (id >= 2) base = ['Explain the 5×5 matrix', 'Response strategies', 'What is risk appetite?'];
    if (id >= 3) base = ['Qualitative vs quantitative', 'What is expected value?', 'Explain Monte Carlo'];
    return base;
  };

  /* ---------------- DOM wiring ---------------- */
  var bodyEl, suggestEl, inputEl, panelEl;

  function push(role, html) {
    var m = document.createElement('div');
    m.className = 'msg ' + role;
    m.innerHTML = html;
    bodyEl.appendChild(m);
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  function renderSuggestions() {
    suggestEl.innerHTML = A.suggestions().map(function (s) {
      return '<button type="button" class="suggest-chip">' + U.esc(s) + '</button>';
    }).join('');
    suggestEl.querySelectorAll('.suggest-chip').forEach(function (c) {
      c.addEventListener('click', function () { A.ask(c.textContent); });
    });
  }

  A.ask = function (text) {
    push('user', U.esc(text));
    var r = A.respond(text);
    setTimeout(function () {
      var html = r.html + (r.source ? '<span class="src">Source: ' + U.esc(r.source) + '</span>' : '');
      push('bot', html);
    }, 160);
  };

  A.open = function (seedTerm) {
    panelEl.classList.add('open');
    panelEl.setAttribute('aria-hidden', 'false');
    document.getElementById('assistantLevelSub').textContent = A.levelMode() + ' mode';
    if (!bodyEl.childElementCount) {
      push('bot', A.greeting());
      push('bot', '<span class="assistant-note">Note: I’m a built-in content guide that answers from the bundled Project Assure guide — not a live AI language model. No external service is configured.</span>');
    }
    renderSuggestions();
    if (seedTerm) A.ask(seedTerm);
    setTimeout(function () { inputEl.focus(); }, 120);
  };
  A.close = function () { panelEl.classList.remove('open'); panelEl.setAttribute('aria-hidden', 'true'); };
  A.toggle = function () { panelEl.classList.contains('open') ? A.close() : A.open(); };

  A.init = function () {
    panelEl = document.getElementById('assistant');
    bodyEl = document.getElementById('assistantBody');
    suggestEl = document.getElementById('assistantSuggest');
    inputEl = document.getElementById('assistantInput');

    document.getElementById('assistantFab').addEventListener('click', function () { A.open(); });
    document.getElementById('assistantToggleMobile').addEventListener('click', function () { A.open(); });
    document.getElementById('assistantClose').addEventListener('click', function () { A.close(); });
    document.getElementById('assistantForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inputEl.value.trim(); if (!v) return;
      inputEl.value = '';
      A.ask(v);
    });
  };

  RM.assistant = A;
})(window.RM);
