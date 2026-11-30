/* ============================================================
   Progress state + localStorage persistence
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var KEY = 'pa_rm_academy_v1';
  var PASS = 70; // quiz pass mark (%)

  var defaults = function () {
    return {
      name: '',
      startedAt: Date.now(),
      lessons: {},      // id -> { done:true, score:0-100, checked:true }
      exercises: {},    // id -> { done:true }
      documents: {},    // id -> { submitted:true }
      sim: { done: false, decisions: [] },   // legacy Meridian organisation simulation
      sims: {},         // id -> { done:true, score, bestScore, evaluation, decisions, completedAt }
      assistantSeen: false
    };
  };

  var S = {
    data: defaults(),
    PASS: PASS,

    load: function () {
      try {
        var raw = localStorage.getItem(KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          this.data = Object.assign(defaults(), parsed);
        }
      } catch (e) { this.data = defaults(); }
      return this;
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) {}
      if (typeof this._onChange === 'function') this._onChange();
    },
    onChange: function (fn) { this._onChange = fn; },
    reset: function () { this.data = defaults(); this.save(); },

    setName: function (n) { this.data.name = (n || '').trim(); this.save(); },
    getName: function () { return this.data.name || 'Learner'; },

    /* ---- lessons ---- */
    isLessonDone: function (id) { return !!(this.data.lessons[id] && this.data.lessons[id].done); },
    lessonScore: function (id) { return this.data.lessons[id] ? (this.data.lessons[id].score || 0) : 0; },
    lessonAnswers: function (id) {
      var rec = this.data.lessons[id];
      return rec && Array.isArray(rec.answers) ? rec.answers : null;
    },
    markLessonDone: function (id, score, answers) {
      var rec = this.data.lessons[id] || {};
      rec.done = true;
      if (typeof score === 'number') rec.score = Math.max(rec.score || 0, Math.round(score));
      if (Array.isArray(answers)) rec.answers = answers.slice();
      this.data.lessons[id] = rec;
      this.save();
    },
    saveLessonAnswers: function (id, answers) {
      var rec = this.data.lessons[id] || {};
      if (Array.isArray(answers)) rec.answers = answers.slice();
      this.data.lessons[id] = rec;
      this.save();
    },
    markChecked: function (id) {
      var rec = this.data.lessons[id] || {};
      rec.checked = true; this.data.lessons[id] = rec; this.save();
    },

    /* ---- level helpers ---- */
    level: function (id) { return RM.data.levels.filter(function (l) { return l.id === id; })[0]; },
    levelProgress: function (id) {
      var lvl = this.level(id); if (!lvl) return { done: 0, total: 0, pct: 0 };
      var total = lvl.lessons.length, done = 0, self = this;
      lvl.lessons.forEach(function (ls) { if (self.isLessonDone(ls.id)) done++; });
      return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0 };
    },
    isLevelComplete: function (id) { var p = this.levelProgress(id); return p.total > 0 && p.done === p.total; },
    isLevelUnlocked: function (id) {
      var lvl = this.level(id); if (!lvl) return false;
      if (!lvl.prereq) return true;
      return this.isLevelComplete(lvl.prereq);
    },
    isLessonUnlocked: function (levelId, lessonId) {
      if (!this.isLevelUnlocked(levelId)) return false;
      // Within a level, lessons unlock in sequence (previous done).
      var lvl = this.level(levelId); var idx = -1, self = this;
      lvl.lessons.forEach(function (ls, i) { if (ls.id === lessonId) idx = i; });
      if (idx <= 0) return true;
      return self.isLessonDone(lvl.lessons[idx - 1].id);
    },

    currentLevel: function () {
      // highest unlocked level that is not yet complete, else highest unlocked
      var best = 1;
      for (var i = 0; i < RM.data.levels.length; i++) {
        var id = RM.data.levels[i].id;
        if (this.isLevelUnlocked(id)) { best = id; if (!this.isLevelComplete(id)) return id; }
      }
      return best;
    },
    currentLevelName: function () { var l = this.level(this.currentLevel()); return l ? l.name : 'Beginner'; },

    /* next recommended lesson {levelId, lesson} */
    nextLesson: function () {
      for (var i = 0; i < RM.data.levels.length; i++) {
        var lvl = RM.data.levels[i];
        if (!this.isLevelUnlocked(lvl.id)) continue;
        for (var j = 0; j < lvl.lessons.length; j++) {
          if (!this.isLessonDone(lvl.lessons[j].id)) return { levelId: lvl.id, lesson: lvl.lessons[j] };
        }
      }
      return null;
    },

    counts: function () {
      var totalLessons = 0, doneLessons = 0, self = this;
      RM.data.levels.forEach(function (l) {
        l.lessons.forEach(function (ls) { totalLessons++; if (self.isLessonDone(ls.id)) doneLessons++; });
      });
      var totalEx = RM.data.exercises.length, doneEx = 0;
      RM.data.exercises.forEach(function (e) { if (self.data.exercises[e.id]) doneEx++; });
      return { totalLessons: totalLessons, doneLessons: doneLessons, pendingLessons: totalLessons - doneLessons,
               totalEx: totalEx, doneEx: doneEx };
    },
    overallPct: function () { var c = this.counts(); return c.totalLessons ? Math.round(c.doneLessons / c.totalLessons * 100) : 0; },

    avgQuizScore: function () {
      var scores = [], self = this;
      Object.keys(this.data.lessons).forEach(function (id) {
        var r = self.data.lessons[id];
        if (r && r.done && typeof r.score === 'number' && r.score > 0) scores.push(r.score);
      });
      if (!scores.length) return null;
      return Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length);
    },

    /* ---- exercises / docs / sim ---- */
    isExerciseDone: function (id) { return !!this.data.exercises[id]; },
    markExerciseDone: function (id) { this.data.exercises[id] = { done: true }; this.save(); },
    isDocDone: function (id) { return !!this.data.documents[id]; },
    markDocDone: function (id) { this.data.documents[id] = { submitted: true }; this.save(); },
    recordSim: function (decisions) { this.data.sim = { done: true, decisions: decisions || [] }; this.save(); },

    /* ---- Simulation Centre (10 scenarios) — progress + evaluation saved per simulation ---- */
    isSimDone: function (id) { return !!(this.data.sims[id] && this.data.sims[id].done); },
    simRecord: function (id) { return this.data.sims[id] || null; },
    simScore: function (id) { var r = this.data.sims[id]; return r ? (r.bestScore || r.score || 0) : 0; },
    simEvaluation: function (id) { var r = this.data.sims[id]; return r ? r.evaluation : null; },
    saveSimResult: function (id, result) {
      var rec = this.data.sims[id] || {};
      rec.done = true;
      rec.score = result.score;
      rec.bestScore = Math.max(rec.bestScore || 0, result.score || 0);
      rec.evaluation = result.evaluation || null;   // full 6-part evaluation object
      rec.decisions = result.decisions || null;
      rec.completedAt = Date.now();
      this.data.sims[id] = rec;
      this.save();
    },
    simCounts: function () {
      var list = (RM.data.simulations || []), done = 0, self = this;
      list.forEach(function (s) { if (self.isSimDone(s.id)) done++; });
      return { total: list.length, done: done };
    }
  };

  RM.state = S;
})(window.RM);
