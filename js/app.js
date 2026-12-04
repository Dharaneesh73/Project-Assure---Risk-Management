/* ============================================================
   App shell — navigation, hash router, boot.
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var U = RM.ui, S = RM.state, V = RM.views, I = RM.icons;

  var NAV = [
    { route: '#/dashboard', label: 'Dashboard', icon: I.dashboard },
    { route: '#/path', label: 'Learning Path', icon: I.path },
    { route: '#/fundamentals', label: 'Fundamentals', icon: I.book },
    { route: '#/exercises', label: 'Practical Exercises', icon: I.dumbbell },
    { route: '#/simulation', label: 'Simulation Centre', icon: I.sim },
    { route: '#/montecarlo', label: 'Monte Carlo Lab', icon: I.target },
    { route: '#/mc-dashboard', label: 'Monte Carlo Dashboard', icon: I.chart },
    { route: '#/documentation', label: 'Documentation Centre', icon: I.docs },
    { route: '#/progress', label: 'Progress & Assessment', icon: I.chart },
    { route: '#/library', label: 'Reference Library', icon: I.library }
  ];

  var Router = {
    go: function (hash) { if (location.hash === hash) this.render(); else location.hash = hash; },
    reveal: function (container) {
      requestAnimationFrame(function () {
        container.querySelectorAll('.reveal:not(.in)').forEach(function (el) { el.classList.add('in'); });
      });
    },
    render: function () {
      var hash = location.hash || '#/welcome';
      var parts = hash.replace(/^#\//, '').split('/'); // e.g. ['lesson','1','b2']
      var base = parts[0] || 'welcome';
      var view = document.getElementById('view');
      var main = document.getElementById('main');

      // Welcome mode toggles the whole chrome off
      document.body.classList.toggle('welcome-mode', base === 'welcome');

      // close mobile sidebar on navigation
      App.setSidebar(false);

      view.innerHTML = '';
      try {
        switch (base) {
          case 'welcome': V.welcome(view); break;
          case 'dashboard': V.dashboard(view); break;
          case 'path': V.path(view); break;
          case 'fundamentals': V.fundamentals(view); break;
          case 'exercises': V.exercises(view); break;
          case 'exercise': V.exercise(view, parts[1]); break;
          case 'simulation':
            if (parts[1] === 'meridian') V.simMeridian(view);
            else if (parts[1]) V.simRun(view, parts[1]);
            else V.simulation(view);
            break;
          case 'montecarlo': V.montecarlo(view); break;
          case 'mc-dashboard': V.mcDashboard(view, parts[1]); break;
          case 'documentation': V.documentation(view); break;
          case 'document': V.document(view, parts[1]); break;
          case 'lesson': V.lesson(view, parts[1], parts[2]); break;
          case 'progress': V.progress(view); break;
          case 'library': V.library(view); break;
          default: V.dashboard(view);
        }
      } catch (e) {
        view.innerHTML = '<div class="card pad-lg"><h2>Something went wrong rendering this view.</h2><p class="muted">' + U.esc(e.message) + '</p><button class="btn btn-primary" onclick="RM.router.go(\'#/dashboard\')">Back to dashboard</button></div>';
        if (window.console) console.error(e);
      }

      App.highlightNav(base);
      App.refreshChrome();
      this.reveal(view);
      if (main) main.scrollTop = 0;
      window.scrollTo(0, 0);
      if (base !== 'welcome' && base !== 'lesson') { main.focus({ preventScroll: true }); }
    }
  };

  var App = {
    buildNav: function () {
      var nav = document.getElementById('nav');
      nav.innerHTML = NAV.map(function (n) {
        return '<button class="nav-item" data-route="' + n.route + '" title="' + U.esc(n.label) + '">' + n.icon + '<span class="nav-label">' + U.esc(n.label) + '</span><span class="nav-badge" data-badge="' + n.route + '" hidden></span></button>';
      }).join('');
      nav.querySelectorAll('.nav-item').forEach(function (b) {
        b.addEventListener('click', function () { Router.go(b.dataset.route); });
      });
      // brand → dashboard
      document.querySelector('.brand').style.cursor = 'pointer';
      document.querySelector('.brand').addEventListener('click', function () { Router.go('#/dashboard'); });
    },
    highlightNav: function (base) {
      document.querySelectorAll('.nav-item').forEach(function (b) {
        var r = b.dataset.route.replace(/^#\//, '');
        var map = { lesson: 'path', exercise: 'exercises', document: 'documentation' };
        var active = (map[base] || base) === r;
        b.classList.toggle('active', active);
        if (active) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
    },
    refreshChrome: function () {
      // sidebar level chip + assistant sub
      var chip = document.getElementById('sidebarLevel');
      if (chip) chip.textContent = S.currentLevelName() + ' · ' + S.overallPct() + '%';
      // learning path badge = remaining lessons
      var c = S.counts();
      var badge = document.querySelector('[data-badge="#/path"]');
      if (badge) {
        if (c.pendingLessons > 0) { badge.hidden = false; badge.textContent = c.pendingLessons; }
        else badge.hidden = true;
      }
    },
    setSidebar: function (open) {
      var sb = document.getElementById('sidebar');
      var scrim = document.getElementById('scrim');
      var toggle = document.getElementById('navToggle');
      sb.classList.toggle('open', open);
      scrim.hidden = !open;
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
    },
    wireChrome: function () {
      document.getElementById('navToggle').addEventListener('click', function () {
        App.setSidebar(!document.getElementById('sidebar').classList.contains('open'));
      });
      document.getElementById('scrim').addEventListener('click', function () { App.setSidebar(false); });

      // Desktop collapsible sidebar — one toggle button; state persists.
      var collapseBtn = document.getElementById('navCollapse');
      if (collapseBtn) {
        var KEY = 'pa_rm_navcollapsed';
        var apply = function (on) {
          document.body.classList.toggle('nav-collapsed', on);
          collapseBtn.setAttribute('aria-pressed', String(on));
          collapseBtn.title = on ? 'Expand sidebar' : 'Collapse sidebar';
        };
        var stored = '0';
        try { stored = localStorage.getItem(KEY) || '0'; } catch (e) {}
        apply(stored === '1');
        collapseBtn.addEventListener('click', function () {
          var on = !document.body.classList.contains('nav-collapsed');
          apply(on);
          try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
        });
      }
    },
    boot: function () {
      S.load();
      S.onChange(function () { App.refreshChrome(); });
      this.buildNav();
      this.wireChrome();
      RM.assistant.init();

      // initial route: returning learners go to dashboard; new ones see the welcome
      if (!location.hash || location.hash === '#' || location.hash === '#/') {
        var hasProgress = S.counts().doneLessons > 0 || !!S.data.name;
        location.hash = hasProgress ? '#/dashboard' : '#/welcome';
      }
      window.addEventListener('hashchange', function () { Router.render(); });
      Router.render();
    }
  };

  RM.router = Router;
  RM.app = App;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { App.boot(); });
  else App.boot();
})(window.RM);
