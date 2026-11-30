/* ============================================================
   Views — renders each section and wires its interactivity.
   Each view takes the container element (+ params) and owns
   its own event wiring.
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var U = RM.ui, S = RM.state, D = RM.data, I = RM.icons;
  var V = {};
  var go = function (r) { RM.router.go(r); };

  function pageHead(title, sub) {
    return '<div class="page-head reveal in"><h1>' + U.esc(title) + '</h1>' + (sub ? '<p class="sub">' + U.esc(sub) + '</p>' : '') + '</div>';
  }

  /* ========================================================
     WELCOME — first impression (Persuade)
     ======================================================== */
  V.welcome = function (c) {
    var p = D.proof;
    var journey = D.levels.map(function (l, i) {
      return '<div class="journey-item reveal d' + (i + 2) + '">' +
        '<span class="jn lvl-' + l.id + '">' + l.id + '</span>' +
        '<span style="flex:1"><span class="jt">' + U.esc(l.name) + '</span><br><span class="jd">' + U.esc(l.tag) + '</span></span>' +
        '<span class="jr">' + I.arrowRight + '</span></div>';
    }).join('');

    c.innerHTML =
      '<section class="welcome">' +
        '<div class="welcome-inner">' +
          '<div class="welcome-top reveal">' +
            '<span class="brand-mark"><img src="assets/pa-mark.png" alt="Project Assure logo"></span>' +
            '<span><b>Project Assure</b><span>Risk Management Academy</span></span>' +
          '</div>' +
          '<div class="welcome-grid">' +
            '<div>' +
              '<h1 class="reveal d1">Name the risk.<br><em>Price the uncertainty.</em></h1>' +
              '<p class="welcome-lead reveal d2">A guided path from absolute beginner to professional — structured lessons, real construction scenarios, documentation you can fill in, and a live organisational simulation. Built on Project Assure’s plain-English guide to the PMI Standard.</p>' +
              '<div class="welcome-cta reveal d3">' +
                '<button class="btn btn-primary" id="wStart">Begin Level 1 &nbsp;' + I.arrowRight + '</button>' +
                '<button class="btn btn-glass" id="wExplore">Explore the path</button>' +
              '</div>' +
              '<div class="welcome-proof reveal d4">' +
                p.map(function (x) { return '<div class="pf"><b>' + U.esc(x.v) + '</b><span>' + U.esc(x.label) + '</span></div>'; }).join('') +
                '<div class="pf-src">Source: PMI Pulse of the Profession, as cited in the guide.</div>' +
              '</div>' +
            '</div>' +
            '<div class="journey reveal d2">' + journey + '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    c.querySelector('#wStart').addEventListener('click', function () {
      var nx = S.nextLesson();
      if (nx) go('#/lesson/' + nx.levelId + '/' + nx.lesson.id); else go('#/dashboard');
    });
    c.querySelector('#wExplore').addEventListener('click', function () { go('#/path'); });
    RM.router.reveal(c);
  };

  /* ========================================================
     DASHBOARD
     ======================================================== */
  V.dashboard = function (c) {
    var counts = S.counts();
    var pct = S.overallPct();
    var avg = S.avgQuizScore();
    var nx = S.nextLesson();
    var curLevel = S.level(S.currentLevel());
    var greeting = (function () { var h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; })();

    var levelCards = D.levels.map(function (l) {
      var pr = S.levelProgress(l.id);
      var unlocked = S.isLevelUnlocked(l.id);
      return '<div class="card" style="padding:16px">' +
        '<div class="flex-between"><span class="flex" style="gap:10px">' +
          '<span class="level-num lvl-' + l.id + '" style="width:34px;height:34px;font-size:15px">' + l.id + '</span>' +
          '<span><strong style="font-family:var(--font-head)">' + U.esc(l.name) + '</strong><br><span class="muted" style="font-size:12px">' + U.esc(l.tag) + '</span></span></span>' +
          (unlocked ? '<span class="muted" style="font-size:13px">' + pr.done + '/' + pr.total + '</span>' : '<span class="badge badge-locked">' + I.lock + ' Locked</span>') +
        '</div>' +
        '<div class="progress-track" style="margin-top:12px"><div class="progress-fill" style="width:' + (unlocked ? pr.pct : 0) + '%"></div></div>' +
      '</div>';
    }).join('');

    c.innerHTML =
      pageHead(greeting + ', ' + S.getName() + '.', 'Here is where you are in your risk management journey.') +
      '<div class="grid cols-4 reveal in" style="margin-bottom:20px">' +
        statCard(I.trend, pct + '%', 'Overall progress') +
        statCard(I.check, counts.doneLessons + ' / ' + counts.totalLessons, 'Lessons completed') +
        statCard(I.clipboard, counts.pendingLessons, 'Lessons remaining') +
        statCard(I.award, avg == null ? '—' : avg + '%', 'Average quiz score') +
      '</div>' +
      '<div class="grid cols-3 reveal in" style="align-items:start">' +
        '<div class="card pad-lg" style="grid-column:span 2">' +
          '<div class="card-title">' + icTitle(I.play, 'Recommended next') + '</div>' +
          (nx ? (
            '<div class="lesson-row done" style="cursor:default;align-items:flex-start">' +
              '<span class="lesson-ic">' + (nx.lesson.icon || I.book) + '</span>' +
              '<span class="lesson-meta"><span class="t">' + U.esc(nx.lesson.title) + '</span>' +
              '<span class="d">' + U.esc(S.level(nx.levelId).name) + ' level · ' + U.esc(nx.lesson.summary || '') + '</span></span>' +
            '</div>' +
            '<button class="btn btn-primary mt-4" id="dashResume">Resume learning ' + I.arrowRight + '</button>'
          ) : (
            '<p class="muted">You’ve completed every lesson in this release. Revisit the Simulation Centre or Practical Exercises to keep sharp.</p>' +
            '<button class="btn btn-primary mt-4" id="dashSim">Open Simulation Centre</button>'
          )) +
        '</div>' +
        '<div class="card pad-lg">' +
          '<div class="card-title">' + icTitle(I.shield, 'Current level') + '</div>' +
          '<div class="ring-wrap" style="margin:4px auto 10px;display:block;text-align:center">' +
            '<div class="ring" style="--p:' + S.levelProgress(curLevel.id).pct + ';margin:0 auto"></div>' +
            '<div class="ring-label" style="position:absolute;inset:0;display:grid;place-items:center">' +
              '<div><div class="pct">' + S.levelProgress(curLevel.id).pct + '%</div><div class="cap">' + U.esc(curLevel.name) + '</div></div>' +
            '</div></div>' +
          '<p class="muted" style="text-align:center;font-size:13px">' + U.esc(curLevel.blurb) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="card pad-lg mt-6 reveal in">' +
        '<div class="card-title">' + icTitle(I.path, 'Your four-level path') + '</div>' +
        '<div class="grid cols-4">' + levelCards + '</div>' +
        '<button class="btn btn-secondary mt-4" id="dashPath">Open Learning Path</button>' +
      '</div>';

    var r;
    if ((r = c.querySelector('#dashResume'))) r.addEventListener('click', function () { go('#/lesson/' + nx.levelId + '/' + nx.lesson.id); });
    if ((r = c.querySelector('#dashSim'))) r.addEventListener('click', function () { go('#/simulation'); });
    if ((r = c.querySelector('#dashPath'))) r.addEventListener('click', function () { go('#/path'); });
  };

  function statCard(ic, val, label) {
    return '<div class="card stat"><span class="ic-wrap">' + ic + '</span>' +
      '<span class="val">' + U.esc(val) + '</span><span class="label">' + U.esc(label) + '</span></div>';
  }
  function icTitle(ic, t) { return '<span class="ic">' + ic + '</span>' + U.esc(t); }

  /* ========================================================
     LEARNING PATH
     ======================================================== */
  V.path = function (c) {
    var html = pageHead('Learning Path', 'Four levels, each unlocking the next. Complete a level to open the one beyond it.');
    html += D.levels.map(function (l) {
      var unlocked = S.isLevelUnlocked(l.id);
      var pr = S.levelProgress(l.id);
      var lessons = l.lessons.map(function (ls, idx) {
        var done = S.isLessonDone(ls.id);
        var lUnlocked = S.isLessonUnlocked(l.id, ls.id);
        var cls = 'lesson-row' + (done ? ' done' : '') + (!lUnlocked ? ' locked' : '');
        var ic = done ? I.check : (!lUnlocked ? I.lock : (ls.icon || I.book));
        var right = done ? '<span class="badge badge-done">' + I.check + ' Done</span>'
          : (!lUnlocked ? '<span class="badge badge-locked">Locked</span>'
          : (ls.status === 'outline' ? '<span class="badge badge-new">Preview</span>' : '<span class="badge badge-progress">Start</span>'));
        return '<button class="' + cls + '" data-level="' + l.id + '" data-lesson="' + ls.id + '"' + (lUnlocked ? '' : ' disabled') + '>' +
          '<span class="lesson-ic">' + ic + '</span>' +
          '<span class="lesson-meta"><span class="t">' + U.esc(ls.title) + '</span>' +
          '<span class="d">' + U.esc(ls.summary || '') + ' · ' + (ls.minutes || 6) + ' min</span></span>' +
          right + '</button>';
      }).join('');

      return '<div class="card pad-lg level-card reveal in' + (unlocked ? '' : ' locked') + '" style="margin-bottom:20px">' +
        '<div class="level-head">' +
          '<span class="level-num lvl-' + l.id + '">' + l.id + '</span>' +
          '<div style="flex:1"><h2 style="margin:0;font-size:20px">' + U.esc(l.name) + ' <span class="muted" style="font-size:14px;font-weight:400">· ' + U.esc(l.tag) + '</span></h2>' +
            '<p class="muted" style="margin:4px 0 0">' + U.esc(l.blurb) + '</p></div>' +
          (unlocked ? '<div style="text-align:right;min-width:120px"><div class="progress-row"><span>' + pr.done + '/' + pr.total + '</span><span>' + pr.pct + '%</span></div><div class="progress-track" style="width:120px"><div class="progress-fill" style="width:' + pr.pct + '%"></div></div></div>'
            : '<span class="badge badge-locked">' + I.lock + ' Complete Level ' + l.prereq + ' first</span>') +
        '</div>' +
        '<ul class="lesson-list">' + lessons + '</ul>' +
      '</div>';
    }).join('');

    c.innerHTML = html;
    c.querySelectorAll('.lesson-row[data-lesson]').forEach(function (b) {
      if (b.disabled) return;
      b.addEventListener('click', function () { go('#/lesson/' + b.dataset.level + '/' + b.dataset.lesson); });
    });
  };

  /* ========================================================
     FUNDAMENTALS — always-available core reference
     ======================================================== */
  V.fundamentals = function (c) {
    var lang = [
      ['Risk', 'An uncertain event that would affect your goals if it happened.'],
      ['Threat', 'A risk with a bad effect.'],
      ['Opportunity', 'A risk with a good effect.'],
      ['Issue', 'A threat that has actually happened.']
    ];
    var steps = ['Plan risk management', 'Identify risks', 'Analyse qualitatively', 'Analyse quantitatively', 'Plan responses', 'Implement responses', 'Monitor risks'];
    var levels4 = [['Enterprise', 'The whole company and its strategy — sets appetite and rules.'], ['Portfolio', 'The chosen mix of programs, projects and operations.'], ['Program', 'Linked projects managed together for one benefit.'], ['Project', 'A single effort to create a specific result.']];

    c.innerHTML =
      pageHead('Risk Management Fundamentals', 'The core ideas on one page — a quick reference you can return to any time.') +
      '<div class="grid cols-2 reveal in" style="align-items:start">' +
        '<div class="card pad-lg"><div class="card-title">' + icTitle(I.target, 'The language of risk') + '</div>' +
          lang.map(function (x) { return '<p style="margin:0 0 10px"><strong>' + x[0] + '</strong> — ' + U.esc(x[1]) + '</p>'; }).join('') +
          '<div class="callout" style="margin-bottom:0"><strong>Cause → Risk → Effect:</strong> "Because of [cause], [risk] may happen, which would lead to [effect]."</div>' +
        '</div>' +
        '<div class="card pad-lg"><div class="card-title">' + icTitle(I.repeat, 'The seven-step life cycle') + '</div>' +
          '<ol style="margin:0;padding-left:20px">' + steps.map(function (s) { return '<li style="margin-bottom:6px">' + U.esc(s) + '</li>'; }).join('') + '</ol>' +
          '<p class="muted" style="margin:12px 0 0;font-size:13px">In one line: plan, find, understand, act, and keep watching — in a loop.</p>' +
        '</div>' +
      '</div>' +
      '<div class="card pad-lg mt-6 reveal in"><div class="card-title">' + icTitle(I.grid, 'The 5×5 likelihood × impact matrix') + '</div>' +
        '<div class="flex flex-wrap" style="gap:28px;align-items:flex-start">' +
          '<div id="fMatrix"></div>' +
          '<div style="flex:1;min-width:260px">' + U.bandLegend() +
          '<p class="tag-src mt-4">Likelihood: 1 Rare (&lt;10%) · 2 Unlikely · 3 Possible · 4 Likely · 5 Almost certain (&gt;70%). Impact 1 Negligible → 5 Severe.</p></div>' +
        '</div>' +
      '</div>' +
      '<div class="card pad-lg mt-6 reveal in"><div class="card-title">' + icTitle(I.layers, 'Risk lives at four connected levels') + '</div>' +
        '<div class="grid cols-4">' + levels4.map(function (x, i) {
          return '<div class="card" style="padding:14px;border-top:3px solid var(--color-cyan)"><strong style="font-family:var(--font-head)">' + U.esc(x[0]) + '</strong><p class="muted" style="font-size:13px;margin:6px 0 0">' + U.esc(x[1]) + '</p></div>';
        }).join('') + '</div>' +
        '<p class="tag-src mt-4">' + U.esc(D.brand.source) + '</p>' +
      '</div>';

    c.querySelector('#fMatrix').appendChild(U.matrix({}));
  };

  /* ========================================================
     LESSON READER
     ======================================================== */
  var sectionMeta = {
    concept: { cls: 'plain', label: 'Concept' },
    simple: { cls: 'plain', label: 'In simple terms' },
    everyday: { cls: 'every', label: 'Everyday example' },
    business: { cls: 'biz', label: 'Business example' },
    real: { cls: 'real', label: 'Real-world project example' }
  };

  V.lesson = function (c, levelId, lessonId) {
    levelId = +levelId;
    var lvl = S.level(levelId);
    var ls = lvl && lvl.lessons.filter(function (x) { return x.id === lessonId; })[0];
    if (!ls) { c.innerHTML = pageHead('Lesson not found') + '<button class="btn btn-secondary" onclick="RM.router.go(\'#/path\')">Back to path</button>'; return; }
    if (!S.isLessonUnlocked(levelId, lessonId)) {
      c.innerHTML = pageHead(ls.title, 'This lesson is locked.') +
        '<div class="card pad-lg"><p>Finish the earlier lessons' + (lvl.prereq ? ' and complete Level ' + lvl.prereq : '') + ' to unlock this one.</p>' +
        '<button class="btn btn-primary" id="bk">Back to Learning Path</button></div>';
      c.querySelector('#bk').addEventListener('click', function () { go('#/path'); });
      return;
    }

    // Outline lessons (L2–L4): honest preview + mark reviewed
    if (ls.status === 'outline') { return renderOutlineLesson(c, lvl, ls); }

    var secHtml = ls.sections.map(function (sec) {
      if (sec.kind === 'callout') return '<div class="callout">' + sec.body + '</div>';
      var m = sectionMeta[sec.kind] || { cls: 'plain', label: '' };
      return '<div class="concept-block ' + m.cls + '">' + (m.label ? '<h4>' + m.label + '</h4>' : '') +
        (sec.heading ? '<h3 style="font-size:18px;margin-bottom:8px">' + U.esc(sec.heading) + '</h3>' : '') +
        '<div>' + sec.body + '</div></div>';
    }).join('');

    var objectives = '<div class="card" style="background:var(--color-info-bg);border-color:#BAE6FD;margin-bottom:20px"><strong style="font-family:var(--font-head);color:var(--color-accent-700)">In this lesson you will:</strong><ul class="list-check" style="margin:10px 0 0">' +
      ls.objectives.map(function (o) { return '<li>' + U.esc(o) + '</li>'; }).join('') + '</ul></div>';

    // Knowledge check
    var kc = ls.check;
    var kcHtml = '<div class="card pad-lg" id="kcCard"><div class="card-title">' + icTitle(I.bulb, 'Interactive knowledge check') + '</div>' +
      '<div class="scenario"><span class="scn-label">Scenario</span><p style="margin:6px 0 0">' + U.esc(kc.scenario) + '</p></div>' +
      '<p class="muted" style="font-size:13px">Write your own answers first. Nothing is revealed until you submit.</p>' +
      kc.prompts.map(function (p, i) {
        return '<div class="reflect" style="margin-bottom:14px"><label class="field-label">' + (i + 1) + '. ' + U.esc(p.q) + '</label>' +
          '<textarea data-kc="' + i + '" placeholder="Your answer…"></textarea>' +
          '<div class="feedback ok" data-model="' + i + '" hidden><strong>A model answer:</strong> ' + U.esc(p.model) + '</div></div>';
      }).join('') +
      '<button class="btn btn-secondary" id="kcSubmit">Submit &amp; see model answers</button></div>';

    // Quiz
    var quizHtml = '<div class="card pad-lg mt-6" id="quizCard"><div class="card-title">' + icTitle(I.clipboard, 'Short assessment') + '</div>' +
      '<p class="muted" style="font-size:13px">Pass mark ' + S.PASS + '%. You can retry.</p>' +
      ls.quiz.map(function (q, qi) {
        return '<div class="kc-q" data-q="' + qi + '"><p class="q-text">' + (qi + 1) + '. ' + U.esc(q.q) + '</p>' +
          q.options.map(function (opt, oi) {
            return '<label class="opt" data-opt="' + oi + '"><input type="radio" name="q' + qi + '" value="' + oi + '"><span>' + U.esc(opt) + '</span></label>';
          }).join('') +
          '<div class="feedback" data-explain hidden></div></div>';
      }).join('') +
      '<div class="flex flex-wrap" style="gap:10px"><button class="btn btn-primary" id="quizCheck">Check answers</button>' +
      '<span id="quizResult" class="hint" style="align-self:center"></span></div></div>';

    var doneBadge = S.isLessonDone(ls.id) ? '<span class="badge badge-done">' + I.check + ' Completed · ' + S.lessonScore(ls.id) + '%</span>' : '';

    c.innerHTML =
      '<div class="lesson-wrap">' +
        '<button class="btn btn-ghost btn-sm" id="lsBack" style="margin-bottom:12px">' + I.arrowLeft + ' Learning Path</button>' +
        '<div class="flex-between" style="align-items:flex-start"><div class="page-head" style="margin-bottom:8px"><h1 style="font-size:26px">' + U.esc(ls.title) + '</h1>' +
          '<p class="sub">' + U.esc(lvl.name) + ' level · ' + (ls.minutes || 6) + ' min · ' + U.esc(ls.summary) + '</p></div>' + doneBadge + '</div>' +
        '<div class="flex" style="gap:8px;margin:10px 0 18px"><button class="btn btn-ghost btn-sm" id="askLesson">' + I.bulb + ' Ask the assistant</button></div>' +
        objectives +
        secHtml +
        kcHtml +
        quizHtml +
        '<div class="lesson-nav"><button class="btn btn-secondary" id="lsPrev">' + I.arrowLeft + ' Previous</button>' +
          '<button class="btn btn-primary" id="lsNext" aria-disabled="' + (!S.isLessonDone(ls.id)) + '">Next lesson ' + I.arrowRight + '</button></div>' +
      '</div>';

    c.querySelector('#lsBack').addEventListener('click', function () { go('#/path'); });
    c.querySelector('#askLesson').addEventListener('click', function () { RM.assistant.open(ls.title); });

    // Knowledge check submit
    c.querySelector('#kcSubmit').addEventListener('click', function () {
      var answered = false;
      c.querySelectorAll('[data-kc]').forEach(function (t) { if (t.value.trim()) answered = true; });
      c.querySelectorAll('[data-model]').forEach(function (m) { m.hidden = false; });
      S.markChecked(ls.id);
      U.toast(answered ? 'Model answers revealed — compare your thinking.' : 'Have a go first, then compare.', answered ? 'success' : '');
    });

    // Quiz grading (reusable so a completed lesson can be replayed from saved answers)
    function gradeQuiz(silent) {
      var correct = 0, total = ls.quiz.length, allAnswered = true, answers = [];
      ls.quiz.forEach(function (q, qi) {
        var qEl = c.querySelector('.kc-q[data-q="' + qi + '"]');
        var sel = qEl.querySelector('input[name="q' + qi + '"]:checked');
        var exp = qEl.querySelector('[data-explain]');
        qEl.querySelectorAll('.opt').forEach(function (o) { o.classList.remove('correct', 'wrong'); });
        answers.push(sel ? +sel.value : null);
        if (!sel) { allAnswered = false; }
        else {
          var val = +sel.value;
          var chosen = qEl.querySelector('.opt[data-opt="' + val + '"]');
          var right = qEl.querySelector('.opt[data-opt="' + q.answer + '"]');
          if (val === q.answer) { chosen.classList.add('correct'); correct++; }
          else { chosen.classList.add('wrong'); right.classList.add('correct'); }
        }
        exp.hidden = false;
        exp.className = 'feedback ' + (sel && +sel.value === q.answer ? 'ok' : 'no');
        exp.innerHTML = (sel ? (+sel.value === q.answer ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> ') : '<strong>Pick an answer.</strong> ') + U.esc(q.explain);
      });
      var resEl = c.querySelector('#quizResult');
      if (!allAnswered) {
        if (!silent) resEl.textContent = 'Answer every question to score.';
        return;
      }
      var score = Math.round(correct / total * 100);
      resEl.textContent = 'You scored ' + score + '% (' + correct + '/' + total + ').';
      if (score >= S.PASS) {
        var firstTime = !S.isLessonDone(ls.id);
        S.markLessonDone(ls.id, score, answers);
        resEl.textContent += silent ? ' Lesson complete — your answers below.' : ' Lesson complete!';
        c.querySelector('#lsNext').setAttribute('aria-disabled', 'false');
        if (!silent) U.toast(firstTime ? 'Lesson complete — ' + score + '%' : 'Updated — ' + score + '%', 'success');
      } else {
        S.saveLessonAnswers(ls.id, answers);
        resEl.textContent += ' Review the explanations and try again to reach ' + S.PASS + '%.';
      }
    }
    c.querySelector('#quizCheck').addEventListener('click', function () { gradeQuiz(false); });

    // Restore the learner's saved answers when they come back to a lesson
    var saved = S.lessonAnswers(ls.id);
    if (saved && saved.length) {
      saved.forEach(function (val, qi) {
        if (val == null) return;
        var input = c.querySelector('input[name="q' + qi + '"][value="' + val + '"]');
        if (input) input.checked = true;
      });
      gradeQuiz(true);
      c.querySelector('#quizCheck').textContent = 'Re-check answers';
    } else if (S.isLessonDone(ls.id)) {
      // Completed before answers were saved: reveal the correct answers as a review.
      ls.quiz.forEach(function (q, qi) {
        var qEl = c.querySelector('.kc-q[data-q="' + qi + '"]');
        qEl.querySelector('.opt[data-opt="' + q.answer + '"]').classList.add('correct');
        var exp = qEl.querySelector('[data-explain]');
        exp.hidden = false; exp.className = 'feedback ok';
        exp.innerHTML = '<strong>Correct answer.</strong> ' + U.esc(q.explain);
      });
      c.querySelector('#quizResult').textContent = 'You passed this lesson (' + S.lessonScore(ls.id) + '%). Correct answers shown — pick again to re-score.';
      c.querySelector('#quizCheck').textContent = 'Re-check answers';
    }

    // Prev / next
    var idx = -1; lvl.lessons.forEach(function (x, i) { if (x.id === ls.id) idx = i; });
    var prev = c.querySelector('#lsPrev'); var next = c.querySelector('#lsNext');
    if (idx <= 0) { prev.setAttribute('aria-disabled', 'true'); prev.disabled = true; }
    prev.addEventListener('click', function () { if (idx > 0) go('#/lesson/' + levelId + '/' + lvl.lessons[idx - 1].id); });
    next.addEventListener('click', function () {
      if (next.getAttribute('aria-disabled') === 'true') { U.toast('Pass the short assessment to continue.'); return; }
      if (idx < lvl.lessons.length - 1) go('#/lesson/' + levelId + '/' + lvl.lessons[idx + 1].id);
      else { U.toast('Level complete!', 'success'); go('#/path'); }
    });
  };

  function renderOutlineLesson(c, lvl, ls) {
    var done = S.isLessonDone(ls.id);
    c.innerHTML =
      '<div class="lesson-wrap">' +
        '<button class="btn btn-ghost btn-sm" id="lsBack" style="margin-bottom:12px">' + I.arrowLeft + ' Learning Path</button>' +
        pageHead(ls.title, lvl.name + ' level · ' + (ls.minutes || 6) + ' min') +
        '<div class="card pad-lg" style="border:1px solid #BAE6FD;background:var(--color-info-bg)">' +
          '<span class="badge badge-new" style="margin-bottom:10px">Preview / outline</span>' +
          '<p style="font-size:17px;color:var(--color-ink)">' + U.esc(ls.summary) + '</p>' +
          '<p>' + U.esc(ls.preview || '') + '</p>' +
          '<p class="tag-src">Source: ' + U.esc(ls.source || D.brand.source) + '</p>' +
        '</div>' +
        '<div class="card pad-lg mt-6" style="background:var(--color-warn-bg);border-color:#FDE68A">' +
          '<strong style="font-family:var(--font-head)">About this level</strong>' +
          '<p style="margin:8px 0 0">Level 1 (Beginner) is built in full with interactive lessons, knowledge checks and quizzes. Levels 2–4 currently show the real roadmap and an authentic preview of each lesson drawn from the Project Assure guide. Full interactive lessons for this level arrive in the next release — so nothing here pretends to be more than it is.</p>' +
        '</div>' +
        '<div class="lesson-nav">' +
          '<button class="btn btn-ghost" id="askLesson">' + I.bulb + ' Ask the assistant about this</button>' +
          '<button class="btn ' + (done ? 'btn-secondary' : 'btn-primary') + '" id="markReviewed">' + (done ? I.check + ' Reviewed' : 'Mark as reviewed') + '</button>' +
        '</div>' +
      '</div>';
    c.querySelector('#lsBack').addEventListener('click', function () { go('#/path'); });
    c.querySelector('#askLesson').addEventListener('click', function () { RM.assistant.open(ls.title); });
    c.querySelector('#markReviewed').addEventListener('click', function () {
      S.markLessonDone(ls.id, 0);
      U.toast('Marked as reviewed.', 'success');
      go('#/path');
    });
  }

  /* ========================================================
     PRACTICAL EXERCISES
     ======================================================== */
  V.exercises = function (c) {
    var cats = D.exercises.map(function (e) { return e.category; });
    var html = pageHead('Practical Exercise Centre', 'Scenario-based practice from real construction and project work. Work the problem, then compare with the recommended approach.');
    html += '<div class="chip-row reveal in" style="margin-bottom:18px" id="exFilter">' +
      '<button class="filter-chip active" data-cat="all">All</button>' +
      cats.map(function (cat) { return '<button class="filter-chip" data-cat="' + U.esc(cat) + '">' + U.esc(cat) + '</button>'; }).join('') + '</div>';
    html += '<div class="grid cols-2 reveal in" id="exGrid">' + D.exercises.map(exCard).join('') + '</div>';
    c.innerHTML = html;

    c.querySelectorAll('#exFilter .filter-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        c.querySelectorAll('#exFilter .filter-chip').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        var cat = b.dataset.cat;
        c.querySelectorAll('#exGrid > [data-cat]').forEach(function (card) {
          card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
        });
      });
    });
    c.querySelectorAll('#exGrid [data-open]').forEach(function (b) {
      b.addEventListener('click', function () { go('#/exercise/' + b.dataset.open); });
    });
  };

  function exCard(e) {
    var done = S.isExerciseDone(e.id);
    var diff = ['', 'Starter', 'Intermediate', 'Advanced'][e.difficulty] || 'Starter';
    return '<div class="card" data-cat="' + U.esc(e.category) + '">' +
      '<div class="flex-between"><span class="badge badge-progress">' + U.esc(e.category) + '</span>' + (done ? '<span class="badge badge-done">' + I.check + ' Done</span>' : '<span class="muted" style="font-size:12px">' + diff + '</span>') + '</div>' +
      '<h3 style="font-size:17px;margin:12px 0 6px">' + U.esc(e.title) + '</h3>' +
      '<p class="muted" style="font-size:14px">' + U.esc(e.scenario) + '</p>' +
      '<button class="btn btn-secondary btn-sm mt-4" data-open="' + e.id + '">' + (done ? 'Review' : 'Open exercise') + ' ' + I.arrowRight + '</button>' +
    '</div>';
  }

  V.exercise = function (c, id) {
    var e = D.exercises.filter(function (x) { return x.id === id; })[0];
    if (!e) { go('#/exercises'); return; }
    c.innerHTML =
      '<div class="lesson-wrap">' +
        '<button class="btn btn-ghost btn-sm" id="exBack" style="margin-bottom:12px">' + I.arrowLeft + ' All exercises</button>' +
        pageHead(e.title, e.category) +
        '<div class="scenario"><span class="scn-label">Scenario</span><p style="margin:6px 0 0;font-size:16px">' + U.esc(e.scenario) + '</p></div>' +
        '<div class="card" style="margin-bottom:18px"><strong style="font-family:var(--font-head)">Background</strong><p style="margin:8px 0 0">' + U.esc(e.background) + '</p></div>' +
        '<div class="card pad-lg"><div class="card-title">' + icTitle(I.bulb, 'Your turn') + '</div>' +
          e.questions.map(function (q, i) {
            return '<div class="reflect" style="margin-bottom:14px"><label class="field-label">' + (i + 1) + '. ' + U.esc(q.q) + '</label>' +
              '<textarea data-q="' + i + '" placeholder="Work it through…"></textarea>' +
              '<div class="feedback ok" data-model="' + i + '" hidden><strong>Recommended approach:</strong> ' + U.esc(q.model) + '</div></div>';
          }).join('') +
          '<button class="btn btn-secondary" id="exReveal">Submit &amp; compare</button>' +
        '</div>' +
        '<div class="card pad-lg mt-6" id="exApproachCard" hidden>' +
          '<div class="card-title">' + icTitle(I.check, 'The recommended overall approach') + '</div>' +
          '<p>' + U.esc(e.approach) + '</p>' +
          '<strong style="font-family:var(--font-head)">Learning points</strong>' +
          '<ul class="list-check" style="margin-top:10px">' + e.learning.map(function (l) { return '<li>' + U.esc(l) + '</li>'; }).join('') + '</ul>' +
          '<button class="btn btn-primary mt-4" id="exDone">Mark exercise complete</button>' +
        '</div>' +
      '</div>';

    c.querySelector('#exBack').addEventListener('click', function () { go('#/exercises'); });
    c.querySelector('#exReveal').addEventListener('click', function () {
      c.querySelectorAll('[data-model]').forEach(function (m) { m.hidden = false; });
      c.querySelector('#exApproachCard').hidden = false;
      c.querySelector('#exApproachCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    c.querySelector('#exDone').addEventListener('click', function () {
      S.markExerciseDone(e.id); U.toast('Exercise complete.', 'success'); go('#/exercises');
    });
  };

  /* ========================================================
     SIMULATION CENTRE (beginner)
     ======================================================== */
  V.simulation = function (c) {
    var sim = D.simulation;
    var sel = { l: 0, i: 0 };
    var identified = {};   // role index -> isRisk bool chosen
    var step = 1;

    function render() {
      var html = pageHead('Simulation Centre', 'A guided, beginner-level organisational simulation. Each department contributes its own expertise — your job is to coordinate the risk.');
      html += '<div class="card pad-lg reveal in" style="border:1px solid #BAE6FD;background:var(--color-info-bg)">' +
        '<div class="flex-between"><h2 style="margin:0;font-size:20px">' + I.building + ' ' + U.esc(sim.project) + '</h2><span class="badge badge-progress">Beginner scenario</span></div>' +
        '<p class="muted" style="margin:8px 0 12px">' + U.esc(sim.summary) + '</p>' +
        '<div class="chip-row">' + sim.facts.map(function (f) { return '<span class="filter-chip" style="cursor:default">' + U.esc(f) + '</span>'; }).join('') + '</div></div>';

      // Steps
      html += '<div class="lesson-steps reveal in" style="margin-top:18px">' +
        ['1 · Read updates', '2 · Spot the risks', '3 · Assess one', '4 · Decide'].map(function (s, i) {
          var st = i + 1; return '<span class="step-dot ' + (step === st ? 'active' : (step > st ? 'done' : '')) + '">' + U.esc(s) + '</span>';
        }).join('') + '</div>';

      html += '<div id="simStage" class="mt-6"></div>';
      c.innerHTML = html;
      stage();
    }

    function stage() {
      var st = c.querySelector('#simStage');
      if (step === 1) {
        st.innerHTML = '<div class="card pad-lg"><div class="card-title">' + icTitle(I.users, 'Departmental updates') + '</div>' +
          '<p class="muted">Your managers each send an update. Read them — some are risks, some are not.</p>' +
          '<div class="grid" style="gap:12px;margin-top:8px">' + sim.roles.map(function (r) {
            return '<div class="role-card"><span class="role-avatar">' + U.esc(r.initial) + '</span><div><strong style="font-family:var(--font-head)">' + U.esc(r.name) + '</strong><p style="margin:4px 0 0">' + U.esc(r.update) + '</p></div></div>';
          }).join('') + '</div>' +
          '<button class="btn btn-primary mt-4" id="simNext1">Continue ' + I.arrowRight + '</button></div>';
        st.querySelector('#simNext1').addEventListener('click', function () { step = 2; render(); });
      }
      else if (step === 2) {
        st.innerHTML = '<div class="card pad-lg"><div class="card-title">' + icTitle(I.search, 'Which updates describe a risk?') + '</div>' +
          '<p class="muted">A risk is an uncertain event that would affect scope, schedule or cost. Mark each update.</p>' +
          sim.roles.map(function (r, i) {
            return '<div class="opt" style="cursor:default;justify-content:space-between"><span><strong>' + U.esc(r.name) + ':</strong> ' + U.esc(r.update) + '</span>' +
              '<span class="flex" style="gap:6px;flex:none"><button class="btn btn-sm btn-secondary" data-risk="' + i + '" data-val="1">Risk</button>' +
              '<button class="btn btn-sm btn-secondary" data-risk="' + i + '" data-val="0">Not a risk</button></span></div>';
          }).join('') +
          '<div id="simFeedback2" class="mt-4"></div>' +
          '<button class="btn btn-primary mt-4" id="simNext2" aria-disabled="true">Continue ' + I.arrowRight + '</button></div>';
        // all four are genuine risks here (uncertain future events affecting the project)
        st.querySelectorAll('[data-risk]').forEach(function (b) {
          b.addEventListener('click', function () {
            var i = +b.dataset.risk, val = +b.dataset.val;
            identified[i] = val;
            // visual
            var group = b.parentNode;
            group.querySelectorAll('[data-risk]').forEach(function (x) { x.classList.remove('btn-primary'); x.classList.add('btn-secondary'); });
            b.classList.remove('btn-secondary'); b.classList.add('btn-primary');
            if (Object.keys(identified).length === sim.roles.length) {
              var allRisk = sim.roles.every(function (_, idx) { return identified[idx] === 1; });
              var fb = c.querySelector('#simFeedback2');
              fb.innerHTML = '<div class="feedback ' + (allRisk ? 'ok' : 'no') + '">' + (allRisk
                ? '<strong>Correct.</strong> All four are genuine risks — each is an uncertain future event that could hit scope, schedule or cost.'
                : '<strong>Look again.</strong> In fact all four are risks: each is an uncertain event that could affect the project. (Steel, working at height, the design clash’s knock-on, and the budget trend are all uncertain future impacts.)') + '</div>';
              c.querySelector('#simNext2').setAttribute('aria-disabled', 'false');
            }
          });
        });
        c.querySelector('#simNext2').addEventListener('click', function () {
          if (this.getAttribute('aria-disabled') === 'true') { U.toast('Mark each update first.'); return; }
          step = 3; render();
        });
      }
      else if (step === 3) {
        st.innerHTML = '<div class="card pad-lg"><div class="card-title">' + icTitle(I.grid, 'Assess the steel-supply risk') + '</div>' +
          '<div class="scenario" style="margin-bottom:16px"><span class="scn-label">Risk</span><p style="margin:6px 0 0">Structural steel from a single overseas supplier may arrive late, delaying frame erection — which is on the critical path.</p></div>' +
          '<p class="muted">Click the grid to set likelihood (row) × impact (column).</p>' +
          '<div class="flex flex-wrap" style="gap:24px;align-items:flex-start;margin-top:8px"><div id="simMatrix"></div>' +
          '<div style="flex:1;min-width:240px" id="simScore"><p class="muted">No cell selected yet.</p></div></div>' +
          '<button class="btn btn-primary mt-4" id="simNext3" aria-disabled="true">Continue ' + I.arrowRight + '</button></div>';
        var mWrap = c.querySelector('#simMatrix');
        var draw = function () {
          mWrap.innerHTML = '';
          mWrap.appendChild(U.matrix({ active: sel.l ? sel : null, onClick: function (l, i) { sel = { l: l, i: i }; draw(); } }));
          if (sel.l) {
            var score = sel.l * sel.i, band = U.bandFor(score);
            c.querySelector('#simScore').innerHTML = '<div class="card" style="border-left:4px solid ' + band.color + '"><strong style="font-family:var(--font-head)">Score ' + score + ' — ' + band.name + '</strong>' +
              '<p style="margin:8px 0 0">' + U.esc(band.action) + '</p>' +
              (score >= 10 ? '<p class="hint" style="margin:8px 0 0">Good call — a critical-path supplier risk usually lands High or Critical.</p>' : '<p class="hint" style="margin:8px 0 0">Remember this hits the critical path — impact is likely Major or Severe.</p>') + '</div>';
            c.querySelector('#simNext3').setAttribute('aria-disabled', 'false');
          }
        };
        draw();
        c.querySelector('#simNext3').addEventListener('click', function () {
          if (this.getAttribute('aria-disabled') === 'true') { U.toast('Select a cell to score the risk.'); return; }
          step = 4; render();
        });
      }
      else if (step === 4) {
        var options = [
          { k: 'mitigate', label: 'Mitigate — qualify a second supplier and bring forward other work', kind: 'good', text: 'Strong choice. You reduce both chance and impact while keeping the schedule moving. Pair it with a contract term (transfer) and a schedule reserve (accept the residual). Assign the Procurement Manager as owner with a trigger date.' },
          { k: 'accept', label: 'Accept — do nothing now, hope the steel arrives', kind: 'bad', text: 'Risky. For a Critical, critical-path risk, pure acceptance leaves the completion date exposed. At minimum hold a reserve — but active mitigation is warranted here.' },
          { k: 'escalate', label: 'Escalate everything straight to the sponsor', kind: 'mixed', text: 'Partly right. Escalation suits risks beyond your reach, but you can act at project level first (qualify a second source). Escalate if it threatens the whole programme, with a decision-led note.' }
        ];
        st.innerHTML = '<div class="card pad-lg"><div class="card-title">' + icTitle(I.shield, 'Choose your response') + '</div>' +
          '<p class="muted">The steel risk scored High/Critical. What do you do?</p>' +
          options.map(function (o) { return '<button class="opt" data-choice="' + o.k + '" style="width:100%;text-align:left">' + U.esc(o.label) + '</button>'; }).join('') +
          '<div id="simOutcome"></div></div>';
        st.querySelectorAll('[data-choice]').forEach(function (b) {
          b.addEventListener('click', function () {
            var o = options.filter(function (x) { return x.k === b.dataset.choice; })[0];
            st.querySelectorAll('[data-choice]').forEach(function (x) { x.classList.remove('correct', 'wrong'); });
            b.classList.add(o.kind === 'good' ? 'correct' : (o.kind === 'bad' ? 'wrong' : ''));
            c.querySelector('#simOutcome').innerHTML = '<div class="sim-outcome ' + o.kind + '"><strong style="font-family:var(--font-head)">Consequence</strong><p style="margin:8px 0 0">' + U.esc(o.text) + '</p></div>' +
              '<button class="btn btn-primary mt-4" id="simFinish">Finish simulation</button>';
            c.querySelector('#simFinish').addEventListener('click', function () {
              S.recordSim([{ risk: 'steel', choice: o.k, score: sel.l * sel.i }]);
              U.toast('Simulation complete.', 'success');
              c.querySelector('#simStage').innerHTML = '<div class="card pad-lg" style="text-align:center">' + I.award +
                '<h2 style="margin:10px 0 6px">Well coordinated.</h2>' +
                '<p class="muted" style="max-width:48ch;margin:0 auto 16px">You read the departmental updates, separated risks from noise, scored one on the 5×5 matrix, and chose a response with its consequences. That is the risk life cycle in miniature.</p>' +
                '<div class="flex" style="gap:10px;justify-content:center"><button class="btn btn-secondary" id="simReplay">Run again</button><button class="btn btn-primary" id="simToPath">Back to path</button></div></div>';
              c.querySelector('#simReplay').addEventListener('click', function () { step = 1; sel = { l: 0, i: 0 }; identified = {}; render(); });
              c.querySelector('#simToPath').addEventListener('click', function () { go('#/path'); });
            });
          });
        });
      }
    }

    render();
  };

  /* ========================================================
     DOCUMENTATION CENTRE
     ======================================================== */
  V.documentation = function (c) {
    var html = pageHead('Documentation Centre', 'Learn the documents that carry risk management — from a simple identification sheet to the full risk register.');
    html += '<div class="grid cols-2 reveal in">' + D.documents.map(function (d) {
      var done = S.isDocDone(d.id);
      return '<div class="card"><div class="flex-between"><span class="lesson-ic" style="width:34px;height:34px">' + (d.icon || I.file) + '</span>' +
        (d.interactive ? '<span class="badge badge-new">Fillable</span>' : '<span class="muted" style="font-size:12px">Reference</span>') + '</div>' +
        '<h3 style="font-size:16px;margin:12px 0 6px">' + U.esc(d.title) + '</h3>' +
        '<p class="muted" style="font-size:13.5px">' + U.esc(d.purpose) + '</p>' +
        '<button class="btn btn-secondary btn-sm mt-4" data-doc="' + d.id + '">Open ' + I.arrowRight + '</button>' +
        (done ? ' <span class="badge badge-done" style="vertical-align:middle">' + I.check + '</span>' : '') + '</div>';
    }).join('') + '</div>';
    c.innerHTML = html;
    c.querySelectorAll('[data-doc]').forEach(function (b) { b.addEventListener('click', function () { go('#/document/' + b.dataset.doc); }); });
  };

  V.document = function (c, id) {
    var d = D.documents.filter(function (x) { return x.id === id; })[0];
    if (!d) { go('#/documentation'); return; }
    var meta = [['Purpose', d.purpose], ['When it is used', d.whenUsed], ['Who prepares it', d.prepared], ['Who provides information', d.provides], ['Who reviews / approves', d.reviews]];
    var html = '<div class="lesson-wrap">' +
      '<button class="btn btn-ghost btn-sm" id="docBack" style="margin-bottom:12px">' + I.arrowLeft + ' Documentation Centre</button>' +
      pageHead(d.title) +
      '<div class="card pad-lg"><div class="table-wrap" style="border:none"><table class="table">' +
        meta.map(function (m) { return '<tr><th style="width:190px;background:var(--color-bg)">' + U.esc(m[0]) + '</th><td>' + U.esc(m[1]) + '</td></tr>'; }).join('') +
      '</table></div></div>';

    if (d.fields) {
      // Field explanations
      html += '<div class="card pad-lg mt-6"><div class="card-title">' + icTitle(I.info, 'What each field means') + '</div>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th>Field</th><th>Explanation</th></tr></thead><tbody>' +
        d.fields.map(function (f) { return '<tr><th>' + U.esc(f.label) + '</th><td>' + U.esc(f.help) + '</td></tr>'; }).join('') +
        '</tbody></table></div></div>';

      // Blank template (fillable)
      html += '<div class="card pad-lg mt-6"><div class="card-title">' + icTitle(I.clipboard, 'Blank template — fill it in') + '</div>' +
        '<p class="muted" style="font-size:13px">Have a go, then submit to compare with a completed example.</p>' +
        d.fields.map(function (f) {
          return '<div class="doc-field" style="margin-bottom:12px"><label class="field-label">' + U.esc(f.label) + '</label>' +
            '<textarea data-f="' + f.key + '" rows="2" placeholder="…"></textarea></div>';
        }).join('') +
        '<button class="btn btn-secondary" id="docSubmit">Submit &amp; compare</button></div>';

      // Completed example (hidden until submit)
      html += '<div class="card pad-lg mt-6" id="docExample" hidden><div class="card-title">' + icTitle(I.check, 'A completed example') + '</div>' +
        '<div class="table-wrap"><table class="table"><tbody>' +
        d.fields.map(function (f) { return '<tr><th style="width:190px">' + U.esc(f.label) + '</th><td>' + U.esc(d.example[f.key] || '') + '</td></tr>'; }).join('') +
        '</tbody></table></div>' +
        '<button class="btn btn-primary mt-4" id="docComplete">Mark as practised</button></div>';
    } else {
      html += '<div class="card pad-lg mt-6" style="background:var(--color-info-bg);border-color:#BAE6FD">' +
        '<strong style="font-family:var(--font-head)">About this document</strong><p style="margin:8px 0 0">' + U.esc(d.note || '') + '</p>' +
        '<p class="muted" style="font-size:13px;margin-top:10px">A fillable template for this document is part of a later release. Its purpose and roles above are accurate to the Project Assure guide.</p></div>';
    }

    html += '</div>';
    c.innerHTML = html;
    c.querySelector('#docBack').addEventListener('click', function () { go('#/documentation'); });
    var sub = c.querySelector('#docSubmit');
    if (sub) {
      sub.addEventListener('click', function () {
        var ex = c.querySelector('#docExample'); ex.hidden = false; ex.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      c.querySelector('#docComplete').addEventListener('click', function () { S.markDocDone(d.id); U.toast('Nice work — practised.', 'success'); go('#/documentation'); });
    }
  };

  /* ========================================================
     PROGRESS & ASSESSMENT
     ======================================================== */
  V.progress = function (c) {
    var c2 = S.counts();
    var avg = S.avgQuizScore();
    var html = pageHead('Progress & Assessment', 'Your progress by level, and an honest read on what you understand and what needs more practice.');

    // Per-level progress
    html += '<div class="grid cols-2 reveal in" style="align-items:start">';
    D.levels.forEach(function (l) {
      var pr = S.levelProgress(l.id); var unlocked = S.isLevelUnlocked(l.id);
      html += '<div class="card"><div class="flex-between"><strong style="font-family:var(--font-head)">Level ' + l.id + ' · ' + U.esc(l.name) + '</strong>' +
        (unlocked ? '<span class="muted" style="font-size:13px">' + pr.done + '/' + pr.total + '</span>' : '<span class="badge badge-locked">' + I.lock + '</span>') + '</div>' +
        '<div class="progress-track" style="margin-top:10px"><div class="progress-fill" style="width:' + (unlocked ? pr.pct : 0) + '%"></div></div>' +
        '<ul style="list-style:none;padding:0;margin:12px 0 0;font-size:13.5px">' + l.lessons.map(function (ls) {
          var done = S.isLessonDone(ls.id);
          return '<li style="display:flex;gap:8px;align-items:center;padding:3px 0;color:' + (done ? 'var(--color-ink)' : 'var(--color-muted-fg)') + '">' +
            '<span style="color:' + (done ? 'var(--color-success)' : 'var(--color-border-strong)') + '">' + (done ? I.check : I.target) + '</span>' + U.esc(ls.title) +
            (done && S.lessonScore(ls.id) ? ' <span class="muted">· ' + S.lessonScore(ls.id) + '%</span>' : '') + '</li>';
        }).join('') + '</ul></div>';
    });
    html += '</div>';

    // Readiness assessment (honest)
    var l1done = S.isLevelComplete(1);
    var strengths = [], gaps = [];
    D.levels[0].lessons.forEach(function (ls) {
      if (S.isLessonDone(ls.id) && S.lessonScore(ls.id) >= 85) strengths.push(ls.title);
      else if (!S.isLessonDone(ls.id) || S.lessonScore(ls.id) < S.PASS) gaps.push(ls.title);
    });

    html += '<div class="card pad-lg mt-6 reveal in"><div class="card-title">' + icTitle(I.award, 'Readiness') + '</div>' +
      '<p>Completing lessons is not the same as being professionally ready. Readiness comes from practical assessments, exercises and simulation performance — so this is a guide, not a certificate.</p>' +
      '<div class="grid cols-2" style="margin-top:12px">' +
        '<div class="card" style="background:var(--color-success-bg);border-color:#BBF7D0"><strong style="font-family:var(--font-head)">Looking solid</strong>' +
          (strengths.length ? '<ul class="list-check" style="margin-top:10px">' + strengths.map(function (s) { return '<li>' + U.esc(s) + '</li>'; }).join('') + '</ul>' : '<p class="muted" style="margin:8px 0 0;font-size:13px">Score 85%+ on a quiz to see strengths here.</p>') + '</div>' +
        '<div class="card" style="background:var(--color-warn-bg);border-color:#FDE68A"><strong style="font-family:var(--font-head)">Needs more practice</strong>' +
          (gaps.length ? '<ul style="margin:10px 0 0;padding-left:18px">' + gaps.map(function (g) { return '<li style="margin-bottom:4px">' + U.esc(g) + '</li>'; }).join('') + '</ul>' : '<p class="muted" style="margin:8px 0 0;font-size:13px">Nothing outstanding in Level 1 — great work.</p>') + '</div>' +
      '</div>' +
      '<div class="flex flex-wrap mt-6" style="gap:20px">' +
        miniStat(c2.doneLessons + '/' + c2.totalLessons, 'Lessons done') +
        miniStat(avg == null ? '—' : avg + '%', 'Avg quiz score') +
        miniStat(c2.doneEx + '/' + c2.totalEx, 'Exercises done') +
        miniStat(S.data.sim.done ? 'Yes' : 'Not yet', 'Simulation run') +
      '</div></div>';

    html += '<div class="card mt-6 reveal in" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">' +
      '<span class="muted" style="font-size:13.5px">Progress is saved on this device. You can clear it to start fresh.</span>' +
      '<button class="btn btn-secondary btn-sm" id="resetBtn">Reset my progress</button></div>';

    c.innerHTML = html;
    c.querySelector('#resetBtn').addEventListener('click', function () {
      U.modal('<h3>Reset progress?</h3><p>This clears all completed lessons, scores and exercises on this device. It cannot be undone.</p>' +
        '<div class="flex" style="gap:10px;justify-content:flex-end"><button class="btn btn-secondary" id="mCancel">Cancel</button><button class="btn btn-primary" id="mOk" style="background:var(--color-danger)">Reset everything</button></div>');
      document.getElementById('mCancel').addEventListener('click', U.closeModal);
      document.getElementById('mOk').addEventListener('click', function () { S.reset(); U.closeModal(); U.toast('Progress reset.'); go('#/dashboard'); RM.app.refreshChrome(); });
    });
  };
  function miniStat(v, l) { return '<div><div style="font-family:var(--font-head);font-size:24px;color:var(--color-primary)">' + U.esc(v) + '</div><div class="muted" style="font-size:12.5px">' + U.esc(l) + '</div></div>'; }

  /* ========================================================
     REFERENCE LIBRARY
     ======================================================== */
  V.library = function (c) {
    var chapters = [
      ['01 · Why Risk Management Matters', 'The value of risk management and seven guiding principles.', 'b1,b3'],
      ['02 · The Language of Risk', 'Risk, threat, opportunity, appetite, threshold and the four levels.', 'b2,b4,b5'],
      ['03 · The Framework', 'Who is responsible and how risk flows through a company.', 'b6'],
      ['04 · The Life Cycle', 'The seven repeatable steps, from planning to monitoring.', 'b7'],
      ['05 · Risk in Portfolios', 'Choosing the right mix of work for the whole company.', ''],
      ['06 · Risk in Programs', 'Steering many linked projects toward one big benefit.', ''],
      ['07 · Risk in Projects', 'Protecting scope, schedule and cost on the ground.', ''],
      ['A · The Techniques Toolbox', 'Practical tools for every step of the cycle.', ''],
      ['B · Glossary & Takeaways', 'Key words in one line, and what to remember.', '']
    ];

    var html = pageHead('Reference Library', 'Your primary study material, organised. The Project Assure guide is the source of truth for every lesson here.');

    html += '<div class="card pad-lg reveal in" style="border:1px solid #BAE6FD;background:var(--color-info-bg)">' +
      '<div class="flex-between" style="flex-wrap:wrap;gap:12px"><div><h2 style="margin:0;font-size:19px">' + U.esc(D.brand.source) + '</h2>' +
      '<p class="muted" style="margin:6px 0 0">"' + U.esc(D.brand.motto) + '"</p></div>' +
      '<button class="btn btn-secondary" id="pdfOpen">' + I.upload + ' Open my PDF</button></div>' +
      '<input type="file" id="pdfInput" accept="application/pdf" hidden>' +
      '<div id="pdfViewer" class="mt-4"></div>' +
      '<p class="muted" style="font-size:12.5px;margin-top:12px">Open your copy of the guide to read it alongside the lessons. The file stays on your device — it is shown in your browser and not uploaded anywhere. Automatic text extraction and lesson-linking are not performed, so nothing is invented and attributed to the PDF.</p>' +
    '</div>';

    // Chapter map
    html += '<h2 style="margin:24px 0 12px;font-size:18px" class="reveal in">Chapter map</h2>';
    html += '<div class="grid cols-3 reveal in">' + chapters.map(function (ch) {
      var links = ch[2] ? ch[2].split(',') : [];
      return '<div class="card"><strong style="font-family:var(--font-head);font-size:15px">' + U.esc(ch[0]) + '</strong>' +
        '<p class="muted" style="font-size:13px;margin:6px 0 0">' + U.esc(ch[1]) + '</p>' +
        (links.length ? '<div class="chip-row" style="margin-top:10px">' + links.map(function (lid) {
          var ls = D.levels[0].lessons.filter(function (x) { return x.id === lid; })[0];
          return ls ? '<button class="suggest-chip" data-lesson="' + lid + '">' + U.esc(ls.title) + '</button>' : '';
        }).join('') + '</div>' : '<p class="tag-src mt-4">Covered in later levels.</p>') + '</div>';
    }).join('') + '</div>';

    // Glossary
    html += '<h2 style="margin:28px 0 12px;font-size:18px" class="reveal in">Glossary</h2>';
    html += '<div class="card pad-lg reveal in"><input type="text" id="glossarySearch" placeholder="Search terms…" style="width:100%;max-width:320px;padding:10px 12px;border:1px solid var(--color-border-strong);border-radius:var(--radius-sm);margin-bottom:14px;font-family:var(--font-body);font-size:14.5px">' +
      '<div class="table-wrap"><table class="table"><thead><tr><th style="width:230px">Term</th><th>In plain English</th></tr></thead><tbody id="glossaryBody">' +
      D.glossary.map(function (g) { return '<tr data-term="' + U.esc((g.term + ' ' + g.def).toLowerCase()) + '"><th>' + U.esc(g.term) + '</th><td>' + U.esc(g.def) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';

    c.innerHTML = html;

    // PDF open
    var input = c.querySelector('#pdfInput');
    c.querySelector('#pdfOpen').addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () {
      var f = input.files[0]; if (!f) return;
      var url = URL.createObjectURL(f);
      c.querySelector('#pdfViewer').innerHTML = '<object data="' + url + '" type="application/pdf" width="100%" height="560" style="border:1px solid var(--color-border);border-radius:var(--radius)"><p class="muted">Your browser can’t display the PDF inline. <a href="' + url + '" target="_blank" rel="noopener">Open it in a new tab</a>.</p></object>';
      U.toast('Opened ' + f.name, 'success');
    });

    // Chapter → lesson links
    c.querySelectorAll('[data-lesson]').forEach(function (b) { b.addEventListener('click', function () { go('#/lesson/1/' + b.dataset.lesson); }); });

    // Glossary search
    c.querySelector('#glossarySearch').addEventListener('input', function () {
      var q = this.value.toLowerCase().trim();
      c.querySelectorAll('#glossaryBody tr').forEach(function (tr) { tr.style.display = (!q || tr.dataset.term.indexOf(q) !== -1) ? '' : 'none'; });
    });
  };

  RM.views = V;
})(window.RM);
