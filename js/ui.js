/* ============================================================
   Shared UI helpers
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var U = {};

  U.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  U.toast = function (msg, kind) {
    var wrap = document.getElementById('toastWrap');
    var t = document.createElement('div');
    t.className = 'toast' + (kind ? ' ' + kind : '');
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; }, 2400);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2800);
  };

  U.modal = function (html) {
    var root = document.getElementById('modalRoot');
    root.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + '</div>';
    root.hidden = false;
    var close = function (e) { if (e.target === root) U.closeModal(); };
    root.onclick = close;
    document.addEventListener('keydown', U._escClose);
    var focusable = root.querySelector('button, a, input, textarea');
    if (focusable) focusable.focus();
    return root;
  };
  U._escClose = function (e) { if (e.key === 'Escape') RM.ui.closeModal(); };
  U.closeModal = function () {
    var root = document.getElementById('modalRoot');
    root.hidden = true; root.innerHTML = '';
    document.removeEventListener('keydown', U._escClose);
  };

  /* Band for a 5x5 score */
  U.bandFor = function (score) {
    var bands = RM.data.matrixBands;
    for (var i = 0; i < bands.length; i++) { if (score >= bands[i].min && score <= bands[i].max) return bands[i]; }
    return bands[0];
  };
  U.heatColor = function (score) { return U.bandFor(score).color; };

  /* Render the 5x5 matrix. opts: { active:{l,i}, onClick(l,i) } */
  U.matrix = function (opts) {
    opts = opts || {};
    var html = '<div class="matrix" role="group" aria-label="5 by 5 risk matrix">';
    // top-left spacer
    html += '<div class="cell axis"></div>';
    for (var i = 1; i <= 5; i++) html += '<div class="cell axis">I' + i + '</div>';
    // rows from likelihood 5 (top) down to 1
    for (var l = 5; l >= 1; l--) {
      html += '<div class="cell axis">L' + l + '</div>';
      for (var im = 1; im <= 5; im++) {
        var score = l * im;
        var isActive = opts.active && opts.active.l === l && opts.active.i === im;
        html += '<button type="button" class="cell" data-l="' + l + '" data-i="' + im + '" ' +
          'style="background:' + U.heatColor(score) + ';outline:' + (isActive ? '3px solid var(--color-ink)' : 'none') + ';outline-offset:-3px;cursor:' + (opts.onClick ? 'pointer' : 'default') + '" ' +
          'aria-label="Likelihood ' + l + ', impact ' + im + ', score ' + score + '">' + score + '</button>';
      }
    }
    html += '</div>';
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    if (opts.onClick) {
      wrap.querySelectorAll('.cell[data-l]').forEach(function (c) {
        c.addEventListener('click', function () { opts.onClick(+c.dataset.l, +c.dataset.i); });
      });
    }
    return wrap.firstChild;
  };

  U.bandLegend = function () {
    return '<div class="grid cols-4" style="gap:8px">' + RM.data.matrixBands.map(function (b) {
      return '<div class="card" style="padding:12px;border-left:4px solid ' + b.color + '">' +
        '<strong style="font-family:var(--font-head)">' + b.name + '</strong> · ' + b.range +
        '<div class="muted" style="font-size:12.5px;margin-top:4px">' + b.action + '</div></div>';
    }).join('') + '</div>';
  };

  RM.ui = U;
})(window.RM);
