/* ============================================================
   Monte Carlo Dashboard — interactive, draw-by-draw learning
   module (PA style). A faithful re-creation of the numiqo.com
   /lab/monte-carlo-simulation experience, adapted to the PA
   design system and this plain-JS app.

   Two live widgets:
     1. "Will the online shop reach its target?" — revenue model
        (visitors × share who buy × order value), built up draw
        by draw into a histogram + cumulative curve.
     2. "Will the reservoir run empty within 100 days?" — a
        day-by-day path simulation (rain in, consumption out).

   Pure maths is reused from RM.mc (mulberry32 PRNG, gaussian,
   triangular, percentile, histogram, spearman). No fabricated
   numbers — every outcome is computed from the model.

   Attaches RM.views.mcDashboard. Independent of the existing
   Monte Carlo Lab (RM.views.montecarlo), which is untouched.
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var U = RM.ui, V = RM.views, I = RM.icons, MC = RM.mc;

  /* ---------- small helpers (match app conventions) ---------- */
  function esc(s) { return U && U.esc ? U.esc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var go = function (r) { RM.router.go(r); };
  function pageHead(title, sub) { return '<div class="page-head reveal in"><h1>' + esc(title) + '</h1>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '') + '</div>'; }
  function icTitle(ic, t) { return '<span class="ic">' + ic + '</span>' + esc(t); }
  function fmtInt(n) { if (!isFinite(n)) return '–'; return Math.round(n).toLocaleString('en-US'); }
  function eur(n) { return '€' + fmtInt(n); }
  function m3(n) { return fmtInt(n) + ' m³'; }
  function pct(x) { return (x * 100).toFixed(x >= 0.9995 ? 0 : 1) + '%'; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  /* ---------- sampling (reuse RM.mc primitives) ---------- */
  function normal(rng, mean, sd) { return MC.gaussian(rng) * sd + mean; }
  function uniform(rng, a, b) { return a + rng() * (b - a); }
  function triangular(rng, min, mode, max) { return MC.sampleTriangular(min, mode, max, rng()); }
  function expo(rng, mean) { var u = rng(); if (u <= 0) u = 1e-9; return -mean * Math.log(u); }

  function stats(arr) {
    var a = arr.slice().sort(function (x, y) { return x - y; });
    var n = a.length, sum = 0, i;
    for (i = 0; i < n; i++) sum += a[i];
    var mean = sum / n;
    return {
      sorted: a, n: n, mean: mean, min: a[0], max: a[n - 1],
      p10: MC.percentile(a, 10), p50: MC.percentile(a, 50),
      p80: MC.percentile(a, 80), p90: MC.percentile(a, 90)
    };
  }
  function probBelow(sorted, t) {
    // fraction of samples <= t via binary search
    var lo = 0, hi = sorted.length;
    while (lo < hi) { var m = (lo + hi) >> 1; if (sorted[m] <= t) lo = m + 1; else hi = m; }
    return lo / sorted.length;
  }

  /* ============================================================
     SVG CHART BUILDERS (inline, themed with PA CSS variables)
     ============================================================ */
  function histogramSVG(sorted, opts) {
    opts = opts || {};
    var W = 620, H = 196, padL = 46, padR = 12, padT = 22, padB = 32;
    if (!sorted.length) return '<svg class="mcd-svg" viewBox="0 0 ' + W + ' ' + H + '"><text x="' + (W / 2) + '" y="' + (H / 2) + '" text-anchor="middle" class="mcd-empty-txt">Run a draw to build the distribution</text></svg>';
    var h = MC.histogram(sorted, opts.bins || 32);
    var iw = W - padL - padR, ih = H - padT - padB;
    var x0 = h.min, x1 = h.max, span = (x1 - x0) || 1;
    var sx = function (v) { return padL + (v - x0) / span * iw; };
    var peak = h.peak || 1;
    var sy = function (c) { return padT + ih - (c / peak) * ih; };
    var thr = opts.threshold, fmt = opts.fmt || fmtInt;
    var bars = h.bins.map(function (b) {
      var x = sx(b.x0), w = Math.max(1, sx(b.x1) - sx(b.x0) - 1), y = sy(b.count), bh = padT + ih - y;
      var risk = (thr != null) && (b.x1 <= thr);
      return '<rect class="mcd-bar' + (risk ? ' mcd-bar-risk' : '') + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(0, bh).toFixed(1) + '" rx="1"><title>' + fmt(b.x0) + ' – ' + fmt(b.x1) + ': ' + b.count + ' draws</title></rect>';
    }).join('');
    // x ticks (5)
    var ticks = '';
    for (var t = 0; t <= 4; t++) {
      var vx = x0 + span * t / 4, px = sx(vx);
      ticks += '<line class="mcd-grid" x1="' + px.toFixed(1) + '" y1="' + padT + '" x2="' + px.toFixed(1) + '" y2="' + (padT + ih) + '"/>' +
        '<text class="mcd-axl" x="' + px.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle">' + fmt(vx) + '</text>';
    }
    var thrLine = '';
    if (thr != null && thr >= x0 && thr <= x1) {
      var tpx = sx(thr);
      thrLine = '<line class="mcd-thr" x1="' + tpx.toFixed(1) + '" y1="' + padT + '" x2="' + tpx.toFixed(1) + '" y2="' + (padT + ih) + '"/>';
    }
    // percentile markers — labels sit ABOVE the plot so they never collide with the x-axis
    var pm = '';
    (opts.marks || []).forEach(function (mk) {
      var px = sx(mk.v); if (mk.v < x0 || mk.v > x1) return;
      pm += '<line class="mcd-pmark" x1="' + px.toFixed(1) + '" y1="' + padT + '" x2="' + px.toFixed(1) + '" y2="' + (padT + ih) + '"/>' +
        '<text class="mcd-pmark-l" x="' + clamp(px, padL + 10, W - padR - 10).toFixed(1) + '" y="14" text-anchor="middle">' + mk.label + '</text>';
    });
    return '<svg class="mcd-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img">' + ticks + bars + pm + thrLine + '</svg>';
  }

  function scurveSVG(sorted, threshold, opts) {
    opts = opts || {};
    var W = 620, H = 178, padL = 46, padR = 12, padT = 14, padB = 32;
    if (!sorted.length) return '<svg class="mcd-svg" viewBox="0 0 ' + W + ' ' + H + '"><text x="' + (W / 2) + '" y="' + (H / 2) + '" text-anchor="middle" class="mcd-empty-txt">Cumulative probability appears here</text></svg>';
    var iw = W - padL - padR, ih = H - padT - padB;
    var x0 = sorted[0], x1 = sorted[sorted.length - 1], span = (x1 - x0) || 1, fmt = opts.fmt || fmtInt;
    var sx = function (v) { return padL + (v - x0) / span * iw; };
    var sy = function (p) { return padT + ih - p * ih; };
    var n = sorted.length, M = Math.min(180, n), d = '';
    for (var i = 0; i < M; i++) {
      var idx = (M === 1) ? 0 : Math.floor(i * (n - 1) / (M - 1));
      d += (i === 0 ? 'M' : 'L') + sx(sorted[idx]).toFixed(1) + ' ' + sy((idx + 1) / n).toFixed(1);
    }
    // y gridlines at 0/.25/.5/.75/1
    var grid = '';
    [0, 0.25, 0.5, 0.75, 1].forEach(function (p) {
      var y = sy(p);
      grid += '<line class="mcd-grid" x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '"/>' +
        '<text class="mcd-axl" x="' + (padL - 6) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end">' + (p * 100) + '%</text>';
    });
    var xticks = '';
    for (var t = 0; t <= 4; t++) { var vx = x0 + span * t / 4; xticks += '<text class="mcd-axl" x="' + sx(vx).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle">' + fmt(vx) + '</text>'; }
    var thrG = '';
    if (threshold != null && threshold >= x0 && threshold <= x1) {
      var p = probBelow(sorted, threshold), tpx = sx(threshold), tpy = sy(p);
      thrG = '<line class="mcd-thr" x1="' + tpx.toFixed(1) + '" y1="' + padT + '" x2="' + tpx.toFixed(1) + '" y2="' + (padT + ih) + '"/>' +
        '<line class="mcd-thr" x1="' + padL + '" y1="' + tpy.toFixed(1) + '" x2="' + tpx.toFixed(1) + '" y2="' + tpy.toFixed(1) + '"/>' +
        '<circle class="mcd-thr-dot" cx="' + tpx.toFixed(1) + '" cy="' + tpy.toFixed(1) + '" r="4"/>';
    }
    return '<svg class="mcd-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img">' + grid + xticks + '<path class="mcd-scline" d="' + d + '"/>' + thrG + '</svg>';
  }

  function tornadoSVG(items, fmtCorr) {
    var W = 560, rowH = 30, padL = 150, padR = 48, padT = 10;
    var H = padT * 2 + items.length * rowH;
    var mid = padL + (W - padL - padR) / 2, half = (W - padL - padR) / 2;
    var maxC = 0.0001; items.forEach(function (it) { maxC = Math.max(maxC, Math.abs(it.corr)); });
    var rows = items.map(function (it, i) {
      var y = padT + i * rowH + 4, bw = (Math.abs(it.corr) / maxC) * half;
      var x = it.corr >= 0 ? mid : mid - bw;
      return '<text class="mcd-torn-lbl" x="' + (padL - 8) + '" y="' + (y + rowH / 2) + '" text-anchor="end">' + esc(it.name) + '</text>' +
        '<rect class="mcd-torn-bar" x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(1, bw).toFixed(1) + '" height="' + (rowH - 10) + '" rx="2"/>' +
        '<text class="mcd-torn-val" x="' + (W - padR + 6) + '" y="' + (y + rowH / 2) + '">' + (fmtCorr ? fmtCorr(it.corr) : it.corr.toFixed(2)) + '</text>';
    }).join('');
    return '<svg class="mcd-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img"><line class="mcd-grid" x1="' + mid + '" y1="' + padT + '" x2="' + mid + '" y2="' + (H - padT) + '"/>' + rows + '</svg>';
  }

  function reservoirSVG(paths, cur, cfg) {
    var W = 1040, H = 234, padL = 52, padR = 16, padT = 14, padB = 30;
    var iw = W - padL - padR, ih = H - padT - padB;
    var days = cfg.days, cap = cfg.cap;
    var sx = function (dd) { return padL + dd / days * iw; };
    var sy = function (lv) { return padT + ih - clamp(lv, 0, cap) / cap * ih; };
    var grid = '';
    [0, 0.25, 0.5, 0.75, 1].forEach(function (p) {
      var y = padT + ih - p * ih, lv = p * cap;
      grid += '<line class="mcd-grid" x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '"/>' +
        '<text class="mcd-axl" x="' + (padL - 6) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end">' + fmtInt(lv / 1000) + 'k</text>';
    });
    for (var t = 0; t <= 4; t++) { var dd = days * t / 4; grid += '<text class="mcd-axl" x="' + sx(dd).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle">' + Math.round(dd) + '</text>'; }
    // empty line
    grid += '<line class="mcd-empty-line" x1="' + padL + '" y1="' + sy(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + sy(0).toFixed(1) + '"/>';
    // start line
    grid += '<line class="mcd-start-line" x1="' + padL + '" y1="' + sy(cfg.start).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + sy(cfg.start).toFixed(1) + '"/>';
    function pathD(levels) { var s = ''; for (var i = 0; i < levels.length; i++) s += (i === 0 ? 'M' : 'L') + sx(i).toFixed(1) + ' ' + sy(levels[i]).toFixed(1); return s; }
    var faint = paths.slice(-30).map(function (p) { return '<path class="mcd-path' + (p.empty ? ' mcd-path-empty' : '') + '" d="' + pathD(p.levels) + '"/>'; }).join('');
    var last = '';
    if (cur && cur.levels.length) last = '<path class="mcd-path-last" d="' + pathD(cur.levels) + '"/>';
    else if (paths.length) last = '<path class="mcd-path-last" d="' + pathD(paths[paths.length - 1].levels) + '"/>';
    var holder = (!paths.length && !(cur && cur.levels.length));
    if (holder) return '<svg class="mcd-svg" viewBox="0 0 ' + W + ' ' + H + '">' + grid + '<text x="' + (W / 2) + '" y="' + (H / 2) + '" text-anchor="middle" class="mcd-empty-txt">Step a day or run a path to begin</text></svg>';
    return '<svg class="mcd-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img">' + grid + faint + last + '</svg>';
  }

  /* ============================================================
     WIDGET 1 — ONLINE SHOP REVENUE
     ============================================================ */
  function mountShop(host) {
    var S = {
      vMean: 12000, vSd: 1800,
      sMin: 2.5, sMode: 4, sMax: 6,
      oMin: 42, oMax: 68,
      fixed: 8000, unit: 22,
      metric: 'revenue',
      targetRev: 18000, targetProf: 0,
      seed: 20260,
      rng: null,
      rev: [], prof: [], vis: [], shr: [], ord: [],
      last: null, running: false
    };
    S.rng = MC.mulberry32(S.seed >>> 0);

    function reset() { S.rng = MC.mulberry32(S.seed >>> 0); S.rev = []; S.prof = []; S.vis = []; S.shr = []; S.ord = []; S.last = null; }

    function oneDraw() {
      var v = Math.max(0, Math.round(normal(S.rng, S.vMean, S.vSd)));
      var s = clamp(triangular(S.rng, S.sMin, S.sMode, S.sMax), 0, 100);
      var o = uniform(S.rng, S.oMin, S.oMax);
      var orders = v * (s / 100);
      var rev = orders * o;
      var prof = rev - S.fixed - orders * S.unit;
      S.vis.push(v); S.shr.push(s); S.ord.push(o); S.rev.push(rev); S.prof.push(prof);
      S.last = { v: v, s: s, o: o, orders: orders, rev: rev, prof: prof };
    }

    function metricArr() { return S.metric === 'revenue' ? S.rev : S.prof; }
    function target() { return S.metric === 'revenue' ? S.targetRev : S.targetProf; }

    function run(n) {
      // Synchronous: even 50,000 draws of this model complete in a few ms,
      // and this avoids requestAnimationFrame throttling in background tabs.
      var pf = host.querySelector('#shopProgFill'), prog = host.querySelector('#shopProg');
      if (n > 5000 && prog) prog.classList.add('on');
      for (var k = 0; k < n; k++) oneDraw();
      if (pf) pf.style.width = '100%';
      render();
    }

    /* ---- render ---- */
    function numField(id, val, step, min) {
      return '<input class="mcd-field" type="number" data-f="' + id + '" value="' + val + '" step="' + step + '"' + (min != null ? ' min="' + min + '"' : '') + '>';
    }

    function render() {
      var arr = metricArr(), unit = S.metric === 'revenue' ? 'revenue' : 'profit';
      var st = arr.length ? stats(arr) : null;
      var thr = target();
      var pBelow = st ? probBelow(st.sorted, thr) : 0;
      var fmtMoney = eur;

      // current draw
      var L = S.last;
      var drawHtml = L
        ? '<div class="mcd-draw-vals">' +
            '<div class="mcd-dv"><span>Visitors</span><b class="mcd-pulse">' + fmtInt(L.v) + '</b></div>' +
            '<div class="mcd-op">×</div>' +
            '<div class="mcd-dv"><span>Share who buy</span><b class="mcd-pulse">' + L.s.toFixed(2) + '%</b></div>' +
            '<div class="mcd-op">×</div>' +
            '<div class="mcd-dv"><span>Order value</span><b class="mcd-pulse">' + eur(L.o) + '</b></div>' +
            '<div class="mcd-op">=</div>' +
            '<div class="mcd-dv out"><span>' + (S.metric === 'revenue' ? 'Revenue' : 'Profit') + '</span><b class="mcd-pulse">' + eur(S.metric === 'revenue' ? L.rev : L.prof) + '</b></div>' +
          '</div>'
        : '<p class="mcd-note">Each draw picks one random value for every input, runs them through the model, and drops the result into the histogram below.</p>';

      // stat cards
      var statCards = st
        ? [['Expected (mean)', fmtMoney(st.mean)], ['P10 (optimistic low)', fmtMoney(st.p10)], ['P50 (median)', fmtMoney(st.p50)], ['P80', fmtMoney(st.p80)], ['P90 (cautious)', fmtMoney(st.p90)], ['Worst seen', fmtMoney(st.min)]]
          .map(function (c) { return '<div class="mcd-stat"><div class="k">' + c[0] + '</div><div class="val">' + c[1] + '</div></div>'; }).join('')
        : '';

      // tornado
      var torn = '';
      if (arr.length >= 100) {
        var items = [
          { name: 'Visitors', corr: MC.spearman(S.vis, arr) },
          { name: 'Share who buy', corr: MC.spearman(S.shr, arr) },
          { name: 'Order value', corr: MC.spearman(S.ord, arr) }
        ].sort(function (a, b) { return Math.abs(b.corr) - Math.abs(a.corr); });
        torn = '<div class="mcd-sub"><div class="card-title">' + icTitle(I.trend, 'Which input drives ' + unit + ' most?') + '</div>' +
          '<p class="mcd-note">Rank correlation of each input with the outcome — the longest bar is the biggest risk driver (your best lever).</p>' +
          tornadoSVG(items, function (c) { return c.toFixed(2); }) + '</div>';
      } else {
        torn = '<div class="mcd-sub"><p class="mcd-note">Run at least 100 draws to reveal the sensitivity (tornado) chart.</p></div>';
      }

      var probLabel = S.metric === 'revenue'
        ? ('Revenue below ' + eur(S.targetRev))
        : ('A loss (profit below ' + eur(S.targetProf) + ')');

      host.innerHTML =
        '<section class="card pad-lg mcd-widget">' +
          '<div class="mcd-eyebrow">Example 1 · build-up</div>' +
          '<div class="card-title">' + icTitle(I.chart, 'Will the online shop reach its target?') + '</div>' +
          '<p class="mcd-lead">Visitors, buyers and order values are all uncertain. Rather than guess one answer, let the computer try thousands of random combinations and look at the whole range of results.</p>' +

          '<div class="mcd-controls">' +
            [['1', 'Run 1'], ['10', 'Run 10'], ['100', 'Run 100'], ['1000', 'Run 1,000'], ['10000', 'Run 10,000'], ['50000', 'Run All']]
              .map(function (b) { return '<button class="btn btn-secondary btn-sm mcd-runbtn" data-run="' + b[0] + '">' + b[1] + '</button>'; }).join('') +
            '<button class="btn btn-ghost btn-sm mcd-runbtn" id="shopReset">' + I.refresh + ' Reset</button>' +
            '<span class="mcd-counter" id="shopCount">' + fmtInt(S.rev.length) + ' draws</span>' +
            '<span class="mcd-prog" id="shopProg"><span class="mcd-prog-fill" id="shopProgFill"></span></span>' +
          '</div>' +

          '<div class="mcd-toggle" role="tablist">' +
            '<button class="' + (S.metric === 'revenue' ? 'on' : '') + '" data-metric="revenue">Revenue</button>' +
            '<button class="' + (S.metric === 'profit' ? 'on' : '') + '" data-metric="profit">Revenue + profit</button>' +
          '</div>' +

          // flow: inputs -> model -> output(current draw)
          '<div class="mcd-flow">' +
            '<div class="mcd-col"><h4>' + I.grid + ' Random inputs</h4>' +
              '<div class="mcd-input"><label>Visitors <span class="mcd-dist">Normal</span></label>' +
                '<div class="mcd-fields">about ' + numField('vMean', S.vMean, 100, 0) + ' ± ' + numField('vSd', S.vSd, 50, 0) + '</div></div>' +
              '<div class="mcd-input"><label>Share who buy <span class="mcd-dist">Triangular</span></label>' +
                '<div class="mcd-fields">' + numField('sMin', S.sMin, 0.1, 0) + ' to ' + numField('sMax', S.sMax, 0.1, 0) + '%, likely ' + numField('sMode', S.sMode, 0.1, 0) + '</div></div>' +
              '<div class="mcd-input"><label>Order value <span class="mcd-dist">Uniform</span></label>' +
                '<div class="mcd-fields">€' + numField('oMin', S.oMin, 1, 0) + ' to €' + numField('oMax', S.oMax, 1, 0) + '</div></div>' +
              (S.metric === 'profit' ? '<div class="mcd-input"><label>Costs <span class="mcd-dist">for profit</span></label><div class="mcd-fields">fixed €' + numField('fixed', S.fixed, 100, 0) + ' + €' + numField('unit', S.unit, 1, 0) + '/order</div></div>' : '') +
            '</div>' +
            '<div class="mcd-col mcd-model"><h4>' + I.trend + ' Model</h4>' +
              '<div class="mcd-eq"><span>visitors</span><em>×</em><span>share who buy</span><em>×</em><span>order value</span><em>=</em><strong>' + (S.metric === 'revenue' ? 'revenue' : 'revenue') + '</strong>' +
              (S.metric === 'profit' ? '<div class="mcd-eq2">profit = revenue − fixed costs − cost per order</div>' : '') + '</div>' +
              '<div class="mcd-draw">' + drawHtml + '</div>' +
            '</div>' +
            '<div class="mcd-col"><h4>' + I.chart + ' Output</h4>' +
              '<div class="mcd-prob ' + (S.metric === 'revenue' ? 'risk' : (pBelow > 0.2 ? 'risk' : 'good')) + '">' +
                '<div class="mcd-prob-val">' + (st ? pct(pBelow) : '–') + '</div>' +
                '<div class="mcd-prob-k">' + probLabel + '</div>' +
                '<div class="mcd-prob-edit">target €' + numField(S.metric === 'revenue' ? 'targetRev' : 'targetProf', thr, 500) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          // charts
          '<div class="mcd-two">' +
            '<div class="mcd-chart"><div class="mcd-chart-h">Distribution of ' + unit + '</div>' +
              histogramSVG(st ? st.sorted : [], { threshold: thr, fmt: function (v) { return eur(v); }, marks: st ? [{ v: st.p50, label: 'P50' }, { v: st.p80, label: 'P80' }] : [] }) +
              '<div class="mcd-legend"><span class="sw sw-bar"></span>outcome frequency <span class="sw sw-risk"></span>below target <span class="sw sw-thr"></span>target</div>' +
            '</div>' +
            '<div class="mcd-chart"><div class="mcd-chart-h">Cumulative probability (S-curve)</div>' +
              scurveSVG(st ? st.sorted : [], thr, { fmt: function (v) { return eur(v); } }) +
              '<div class="mcd-legend"><span class="sw sw-line"></span>P(outcome ≤ x) — read the target line to get the risk</div>' +
            '</div>' +
          '</div>' +

          (st ? '<div class="mcd-stats">' + statCards + '</div>' : '') +
          torn +

          '<div class="callout"><div><strong>What is happening?</strong> Each draw samples one value from every input’s distribution (a Normal for visitors, a Triangular for the buy-rate, a Uniform for order value), multiplies them through the model, and adds the result to the histogram. A single draw tells you almost nothing; after thousands, the <em>shape</em> reveals the full range of outcomes and how likely each is. Read P80 as "we beat this 4 times in 5".</div></div>' +
        '</section>';

      bind();
    }

    function bind() {
      host.querySelectorAll('.mcd-runbtn[data-run]').forEach(function (b) {
        b.addEventListener('click', function () { run(parseInt(b.dataset.run, 10)); });
      });
      var rb = host.querySelector('#shopReset'); if (rb) rb.addEventListener('click', function () { reset(); render(); });
      host.querySelectorAll('.mcd-toggle button').forEach(function (b) {
        b.addEventListener('click', function () { S.metric = b.dataset.metric; render(); });
      });
      host.querySelectorAll('.mcd-field').forEach(function (f) {
        f.addEventListener('change', function () {
          var key = f.dataset.f, val = parseFloat(f.value);
          if (!isFinite(val)) return;
          if (key === 'targetRev') { S.targetRev = val; render(); return; }
          if (key === 'targetProf') { S.targetProf = val; render(); return; }
          // model parameter changed -> re-run invalid; reset draws
          S[key] = val;
          // keep min<=mode<=max sane for the triangular
          if (S.sMin > S.sMax) { var t = S.sMin; S.sMin = S.sMax; S.sMax = t; }
          S.sMode = clamp(S.sMode, S.sMin, S.sMax);
          if (S.oMin > S.oMax) { var u = S.oMin; S.oMin = S.oMax; S.oMax = u; }
          reset(); render();
        });
      });
    }

    render();
  }

  /* ============================================================
     WIDGET 2 — RESERVOIR OVER TIME (path simulation)
     ============================================================ */
  function mountReservoir(host) {
    var R = {
      start: 10000, cap: 20000, days: 100,
      rainProb: 0.30, rainMean: 800,
      consMean: 250, consSd: 40,
      seed: 777, rng: null,
      paths: [], total: 0, empty: 0,
      cur: null, running: false, lastStep: null
    };
    R.rng = MC.mulberry32(R.seed >>> 0);

    function reset() { R.rng = MC.mulberry32(R.seed >>> 0); R.paths = []; R.total = 0; R.empty = 0; R.cur = null; R.lastStep = null; }

    function oneDay(level) {
      var rain = (R.rng() < R.rainProb) ? expo(R.rng, R.rainMean) : 0;
      var cons = Math.max(0, normal(R.rng, R.consMean, R.consSd));
      var nl = level + rain - cons;
      var empty = false;
      if (nl > R.cap) nl = R.cap;
      if (nl <= 0) { nl = 0; empty = true; }
      return { level: nl, empty: empty, rain: rain, cons: cons };
    }

    function runPath() {
      var level = R.start, levels = [level], empty = false, last = null;
      for (var d = 1; d <= R.days; d++) {
        var prev = level, r = oneDay(level); level = r.level; if (r.empty) empty = true; levels.push(level);
        last = { day: d, yesterday: prev, rain: r.rain, cons: r.cons, level: level };
      }
      R.paths.push({ levels: levels, empty: empty });
      if (R.paths.length > 40) R.paths.shift();
      R.total++; if (empty) R.empty++;
      R.lastStep = last; // breakdown of the final day of the latest path
    }

    function stepDay() {
      if (!R.cur || R.cur.day >= R.days) { R.cur = { levels: [R.start], day: 0, level: R.start, empty: false }; }
      var prev = R.cur.level, r = oneDay(R.cur.level); R.cur.level = r.level; R.cur.levels.push(r.level); R.cur.day++;
      if (r.empty) R.cur.empty = true;
      R.lastStep = { day: R.cur.day, yesterday: prev, rain: r.rain, cons: r.cons, level: r.level };
      if (R.cur.day >= R.days) { R.paths.push({ levels: R.cur.levels, empty: R.cur.empty }); if (R.paths.length > 40) R.paths.shift(); R.total++; if (R.cur.empty) R.empty++; }
      render();
    }

    function runPaths(n) {
      // Synchronous (see note in the shop widget's run()).
      R.cur = null;
      var prog = host.querySelector('#resProg'); if (n > 500 && prog) prog.classList.add('on');
      for (var k = 0; k < n; k++) runPath();
      render();
    }

    function numField(id, val, step, min) { return '<input class="mcd-field" type="number" data-f="' + id + '" value="' + val + '" step="' + step + '"' + (min != null ? ' min="' + min + '"' : '') + '>'; }

    function render() {
      var pEmpty = R.total ? R.empty / R.total : 0;
      host.innerHTML =
        '<section class="card pad-lg mcd-widget">' +
          '<div class="mcd-eyebrow">Example 2 · over time</div>' +
          '<div class="card-title">' + icTitle(I.repeat, 'Will the reservoir run empty within 100 days?') + '</div>' +
          '<p class="mcd-lead">Now one "draw" is a whole 100-day path. The reservoir starts at ' + m3(R.start) + ' (max ' + m3(R.cap) + '). Each day, random rain fills it and random consumption drains it. Repeat many times to see how often it runs dry.</p>' +

          '<div class="mcd-controls">' +
            '<button class="btn btn-secondary btn-sm mcd-runbtn" id="resStep">' + I.play + ' Step 1 day</button>' +
            [['1', 'Run 1 path'], ['10', 'Run 10'], ['100', 'Run 100'], ['1000', 'Run 1,000']]
              .map(function (b) { return '<button class="btn btn-secondary btn-sm mcd-runbtn" data-run="' + b[0] + '">' + b[1] + '</button>'; }).join('') +
            '<button class="btn btn-ghost btn-sm mcd-runbtn" id="resReset">' + I.refresh + ' Reset</button>' +
            '<span class="mcd-counter" id="resCount">' + fmtInt(R.total) + ' paths</span>' +
            '<span class="mcd-prog" id="resProg"><span class="mcd-prog-fill" id="resProgFill"></span></span>' +
          '</div>' +

          '<div class="mcd-flow">' +
            '<div class="mcd-col"><h4>' + I.grid + ' Random inputs</h4>' +
              '<div class="mcd-input"><label>Rain <span class="mcd-dist">each day</span></label><div class="mcd-fields">on ' + numField('rainProb', R.rainProb, 0.05, 0) + ' of days, about ' + numField('rainMean', R.rainMean, 50, 0) + ' m³</div></div>' +
              '<div class="mcd-input"><label>Consumption <span class="mcd-dist">Normal</span></label><div class="mcd-fields">about ' + numField('consMean', R.consMean, 10, 0) + ' ± ' + numField('consSd', R.consSd, 5, 0) + ' m³/day</div></div>' +
            '</div>' +
            '<div class="mcd-col mcd-model"><h4>' + I.trend + ' Model, applied every day</h4>' +
              (R.lastStep
                ? '<div class="mcd-model-day">Water level after day ' + R.lastStep.day + '</div>' +
                  '<div class="mcd-draw-vals mcd-water">' +
                    '<div class="mcd-dv"><span>yesterday</span><b class="mcd-yd mcd-pulse">' + m3(R.lastStep.yesterday) + '</b></div>' +
                    '<div class="mcd-op">+</div>' +
                    '<div class="mcd-dv"><span>rain</span><b class="mcd-rn mcd-pulse">' + m3(R.lastStep.rain) + '</b></div>' +
                    '<div class="mcd-op">−</div>' +
                    '<div class="mcd-dv"><span>consumption</span><b class="mcd-cn mcd-pulse">' + m3(R.lastStep.cons) + '</b></div>' +
                    '<div class="mcd-op">=</div>' +
                    '<div class="mcd-dv out"><span>level</span><b class="mcd-pulse">' + m3(R.lastStep.level) + '</b></div>' +
                  '</div>'
                : '<div class="mcd-eq"><span>yesterday</span><em>+</em><span>rain</span><em>−</em><span>consumption</span></div>' +
                  '<p class="mcd-note" style="margin-top:8px">Press <strong>Step 1 day</strong> to watch one day unfold, or run whole paths.</p>') +
              '<p class="mcd-note">Capped at ' + m3(R.cap) + ' — extra rain overflows. If it hits 0 the reservoir has run empty.</p>' +
            '</div>' +
            '<div class="mcd-col"><h4>' + I.chart + ' Output</h4>' +
              '<div class="mcd-prob ' + (pEmpty > 0.1 ? 'risk' : 'good') + '"><div class="mcd-prob-val">' + (R.total ? pct(pEmpty) : '–') + '</div><div class="mcd-prob-k">Runs empty within 100 days</div></div>' +
            '</div>' +
          '</div>' +

          '<div class="mcd-chart wide"><div class="mcd-chart-h">Water level each day' + (R.total ? ' — ' + fmtInt(R.empty) + ' of ' + fmtInt(R.total) + ' paths ran dry' : '') + '</div>' +
            reservoirSVG(R.paths, R.cur, R) +
            '<div class="mcd-legend"><span class="sw sw-line"></span>latest path <span class="sw sw-faint"></span>recent paths <span class="sw sw-empty"></span>empty (0 m³)</div>' +
          '</div>' +

          '<div class="callout"><div><strong>Reading it:</strong> each grey line is one possible 100-day future; the bold line is the latest. Because rain is erratic (only ' + pct(R.rainProb) + ' of days) but consumption is steady, some paths drain to zero. The percentage is a real risk estimate — run more paths and it settles down (the law of large numbers).</div></div>' +
        '</section>';
      bind();
    }

    function bind() {
      var sd = host.querySelector('#resStep'); if (sd) sd.addEventListener('click', stepDay);
      host.querySelectorAll('.mcd-runbtn[data-run]').forEach(function (b) { b.addEventListener('click', function () { runPaths(parseInt(b.dataset.run, 10)); }); });
      var rb = host.querySelector('#resReset'); if (rb) rb.addEventListener('click', function () { reset(); render(); });
      host.querySelectorAll('.mcd-field').forEach(function (f) {
        f.addEventListener('change', function () { var v = parseFloat(f.value); if (!isFinite(v)) return; R[f.dataset.f] = v; reset(); render(); });
      });
    }

    render();
  }

  /* ============================================================
     EXAMPLE 3 — CONSTRUCTION PROJECT COST (QCRA-style)
     ============================================================ */
  function mountProject(host) {
    var P = {
      items: [
        { id: 'gw', name: 'Groundworks', min: 80, mode: 100, max: 140 },
        { id: 'st', name: 'Structure', min: 150, mode: 180, max: 240 },
        { id: 'me', name: 'MEP services', min: 120, mode: 150, max: 210 },
        { id: 'fn', name: 'Finishes & fit-out', min: 70, mode: 90, max: 130 }
      ],
      risk: { prob: 40, min: 10, mode: 20, max: 35 },
      budget: 600, seed: 4242, rng: null,
      totals: [], per: {}, last: null
    };
    function reset() { P.rng = MC.mulberry32(P.seed >>> 0); P.totals = []; P.per = { risk: [] }; P.items.forEach(function (it) { P.per[it.id] = []; }); P.last = null; }
    reset();
    function money(v) { return '₹' + fmtInt(v) + ' lakh'; }

    function oneDraw() {
      var total = 0, parts = {};
      P.items.forEach(function (it) { var v = triangular(P.rng, it.min, it.mode, it.max); parts[it.id] = v; P.per[it.id].push(v); total += v; });
      var rk = (P.rng() < P.risk.prob / 100) ? triangular(P.rng, P.risk.min, P.risk.mode, P.risk.max) : 0;
      P.per.risk.push(rk); total += rk;
      P.totals.push(total); P.last = { parts: parts, risk: rk, total: total };
    }
    function run(n) { for (var k = 0; k < n; k++) oneDraw(); render(); }
    function field(it, k) { return '<input class="mcd-field" type="number" data-it="' + it.id + '" data-k="' + k + '" value="' + it[k] + '" step="5" min="0">'; }
    function rfield(k, step) { return '<input class="mcd-field" type="number" data-risk="' + k + '" value="' + P.risk[k] + '" step="' + (step || 1) + '" min="0">'; }

    function render() {
      var arr = P.totals, st = arr.length ? stats(arr) : null;
      var over = st ? (1 - probBelow(st.sorted, P.budget)) : 0;
      var L = P.last;

      var drawHtml = L
        ? '<div class="mcd-draw-vals mcd-water">' +
            P.items.map(function (it) { return '<div class="mcd-dv"><span>' + esc(it.name.split(' ')[0]) + '</span><b class="mcd-pulse">' + fmtInt(L.parts[it.id]) + '</b></div>'; }).join('<div class="mcd-op">+</div>') +
            '<div class="mcd-op">+</div><div class="mcd-dv"><span>risk</span><b class="mcd-rn mcd-pulse">' + fmtInt(L.risk) + '</b></div>' +
            '<div class="mcd-op">=</div><div class="mcd-dv out"><span>total</span><b class="mcd-pulse">' + money(L.total) + '</b></div>' +
          '</div>'
        : '<p class="mcd-note">Each draw samples a cost for every line item, adds the steel-price risk if it fires, and totals them — all in ₹ lakh.</p>';

      var statCards = st
        ? [['Expected (mean)', money(st.mean)], ['P10 (optimistic)', money(st.p10)], ['P50 (median)', money(st.p50)], ['P80', money(st.p80)], ['P90 (cautious)', money(st.p90)], ['Worst seen', money(st.max)]]
            .map(function (c) { return '<div class="mcd-stat"><div class="k">' + c[0] + '</div><div class="val">' + c[1] + '</div></div>'; }).join('')
        : '';

      var torn;
      if (arr.length >= 100) {
        var tItems = P.items.map(function (it) { return { name: it.name, corr: MC.spearman(P.per[it.id], arr) }; });
        tItems.push({ name: 'Steel-price risk', corr: MC.spearman(P.per.risk, arr) });
        tItems.sort(function (a, b) { return Math.abs(b.corr) - Math.abs(a.corr); });
        torn = '<div class="mcd-sub"><div class="card-title">' + icTitle(I.trend, 'Which cost drives the total most?') + '</div>' +
          '<p class="mcd-note">The longest bar is the biggest risk driver — where a firmer quote or tighter control pays off most.</p>' +
          tornadoSVG(tItems, function (c) { return c.toFixed(2); }) + '</div>';
      } else {
        torn = '<div class="mcd-sub"><p class="mcd-note">Run at least 100 draws to reveal the tornado (sensitivity) chart.</p></div>';
      }

      host.innerHTML =
        '<section class="card pad-lg mcd-widget">' +
          '<div class="mcd-eyebrow">Construction · QCRA</div>' +
          '<div class="card-title">' + icTitle(I.building, 'Will the project stay within budget?') + '</div>' +
          '<p class="mcd-lead">A building’s cost is the sum of uncertain packages, plus the odd nasty surprise. Rather than a single estimate, simulate thousands of outcomes to see the realistic range — and the chance of busting the budget.</p>' +

          '<div class="mcd-controls">' +
            [['1', 'Run 1'], ['10', 'Run 10'], ['100', 'Run 100'], ['1000', 'Run 1,000'], ['10000', 'Run 10,000'], ['50000', 'Run All']]
              .map(function (b) { return '<button class="btn btn-secondary btn-sm mcd-runbtn" data-run="' + b[0] + '">' + b[1] + '</button>'; }).join('') +
            '<button class="btn btn-ghost btn-sm mcd-runbtn" id="projReset">' + I.refresh + ' Reset</button>' +
            '<span class="mcd-counter">' + fmtInt(P.totals.length) + ' draws</span>' +
          '</div>' +

          '<div class="mcd-flow">' +
            '<div class="mcd-col"><h4>' + I.grid + ' Cost items <span class="mcd-dist">₹ lakh · triangular</span></h4>' +
              P.items.map(function (it) { return '<div class="mcd-input"><label>' + esc(it.name) + '</label><div class="mcd-fields">min ' + field(it, 'min') + ' likely ' + field(it, 'mode') + ' max ' + field(it, 'max') + '</div></div>'; }).join('') +
              '<div class="mcd-input"><label>Steel-price surge <span class="mcd-dist">risk</span></label><div class="mcd-fields">' + rfield('prob') + '% chance, +' + rfield('min') + '/' + rfield('mode') + '/' + rfield('max') + ' lakh</div></div>' +
            '</div>' +
            '<div class="mcd-col mcd-model"><h4>' + I.trend + ' Model</h4>' +
              '<div class="mcd-eq"><span>sum of cost items</span><em>+</em><span>risk events</span><em>=</em><strong>total cost</strong></div>' +
              '<div class="mcd-draw">' + drawHtml + '</div>' +
            '</div>' +
            '<div class="mcd-col"><h4>' + I.chart + ' Output</h4>' +
              '<div class="mcd-prob ' + (over > 0.2 ? 'risk' : 'good') + '"><div class="mcd-prob-val">' + (st ? pct(over) : '–') + '</div><div class="mcd-prob-k">Cost over budget</div><div class="mcd-prob-edit">budget ₹<input class="mcd-field" type="number" data-budget="1" value="' + P.budget + '" step="10"> lakh</div></div>' +
            '</div>' +
          '</div>' +

          '<div class="mcd-two">' +
            '<div class="mcd-chart"><div class="mcd-chart-h">Distribution of project cost</div>' +
              histogramSVG(st ? st.sorted : [], { threshold: P.budget, fmt: function (v) { return '₹' + fmtInt(v); }, marks: st ? [{ v: st.p50, label: 'P50' }, { v: st.p80, label: 'P80' }] : [] }) +
              '<div class="mcd-legend"><span class="sw sw-bar"></span>outcome frequency <span class="sw sw-risk"></span>over budget <span class="sw sw-thr"></span>budget</div></div>' +
            '<div class="mcd-chart"><div class="mcd-chart-h">Cumulative probability (S-curve)</div>' +
              scurveSVG(st ? st.sorted : [], P.budget, { fmt: function (v) { return '₹' + fmtInt(v); } }) +
              '<div class="mcd-legend"><span class="sw sw-line"></span>P(cost ≤ x) — read the budget line to get the overrun risk</div></div>' +
          '</div>' +

          (st ? '<div class="mcd-stats">' + statCards + '</div>' : '') + torn +

          '<div class="callout"><div><strong>How to use it:</strong> fund to a confidence level, not a single guess. Carrying P80' + (st ? ' (₹' + fmtInt(st.p80) + ' lakh)' : '') + ' as the budget means you’d come in under it 4 times in 5; the gap between P50 and P80 is your contingency, and the tornado shows which package to tighten first.</div></div>' +
        '</section>';
      bind();
    }

    function bind() {
      host.querySelectorAll('.mcd-runbtn[data-run]').forEach(function (b) { b.addEventListener('click', function () { run(parseInt(b.dataset.run, 10)); }); });
      var rb = host.querySelector('#projReset'); if (rb) rb.addEventListener('click', function () { reset(); render(); });
      host.querySelectorAll('.mcd-field').forEach(function (f) {
        f.addEventListener('change', function () {
          var val = parseFloat(f.value); if (!isFinite(val)) return;
          if (f.dataset.budget) { P.budget = val; render(); return; }
          if (f.dataset.risk) { P.risk[f.dataset.risk] = val; reset(); render(); return; }
          if (f.dataset.it) { var it = P.items.filter(function (x) { return x.id === f.dataset.it; })[0]; if (it) { it[f.dataset.k] = val; if (it.min > it.max) { var t = it.min; it.min = it.max; it.max = t; } it.mode = clamp(it.mode, it.min, it.max); } reset(); render(); return; }
        });
      });
    }
    render();
  }

  /* ============================================================
     MAIN VIEW — gallery of example cards + per-example detail
     ============================================================ */
  var EXAMPLES = [
    { id: 'shop', no: '01', title: 'Online Shop Revenue', cat: 'Business · product model', level: 'Beginner', lvl: 'beg', icon: I.chart, desc: 'Visitors × buy-rate × order value. Watch revenue build up draw by draw and read the chance of missing a target.' },
    { id: 'reservoir', no: '02', title: 'Reservoir Over Time', cat: 'Operations · time-series', level: 'Beginner', lvl: 'beg', icon: I.repeat, desc: 'A 100-day path of random rain and steady draw-off. See how often the reservoir runs dry — a day or a path at a time.' },
    { id: 'project', no: '03', title: 'Project Cost Risk', cat: 'Construction · QCRA', level: 'Intermediate', lvl: 'int', icon: I.building, desc: 'Uncertain cost packages plus a steel-price risk. Find the P80 cost and the chance of busting the budget.' }
  ];

  var introCard =
    '<div class="card pad-lg mcd-intro reveal in">' +
      '<div class="card-title">' + icTitle(I.bulb, 'What is a Monte Carlo simulation?') + '</div>' +
      '<p>When several inputs are uncertain, you cannot work out one tidy answer. Monte Carlo takes a different route: it draws a <strong>random value for each input</strong>, runs them through a <strong>model</strong>, and records the <strong>result</strong>. Do that thousands of times and the pile of results becomes a <strong>distribution</strong> — the full picture of what could happen and how likely each outcome is.</p>' +
      '<div class="mcd-steps">' +
        '<div class="mcd-step"><span class="n">1</span><div><strong>Describe the uncertainty.</strong> Give each input a distribution (a range and a shape), not a single guess.</div></div>' +
        '<div class="mcd-step"><span class="n">2</span><div><strong>Draw &amp; run.</strong> Pick random values, push them through the model, keep the result.</div></div>' +
        '<div class="mcd-step"><span class="n">3</span><div><strong>Repeat &amp; read.</strong> After many draws, read the percentiles (P10/P50/P80/P90) and the chance of exceeding a threshold.</div></div>' +
      '</div>' +
    '</div>';

  function galleryView(c) {
    var cards = EXAMPLES.map(function (e) {
      return '<button class="mcd-ecard reveal in" data-ex="' + e.id + '">' +
        '<div class="mcd-ecard-top"><span class="mcd-ecard-no">Example ' + e.no + '</span><span class="mcd-ecard-lvl lvl-' + e.lvl + '">' + e.level + '</span></div>' +
        '<h3>' + icTitle(e.icon, e.title) + '</h3>' +
        '<div class="mcd-ecard-cat">' + esc(e.cat) + '</div>' +
        '<p>' + esc(e.desc) + '</p>' +
        '<span class="mcd-ecard-go">Open example ' + I.arrowRight + '</span>' +
      '</button>';
    }).join('');
    c.innerHTML =
      pageHead('Monte Carlo Dashboard', 'Interactive, draw-by-draw simulations. Pick an example to open it, run thousands of trials, and read the risk.') +
      introCard +
      '<div class="mcd-gallery reveal in">' + cards + '</div>' +
      '<div class="card pad-lg mcd-cta reveal in">' +
        '<div class="card-title">' + icTitle(I.target, 'Run it on your own project model') + '</div>' +
        '<p>These examples teach the idea. To run a full Monte Carlo analysis on an actual project — your own cost line-items or activity durations, discrete risk events, P80 contingency and a tornado of risk drivers — use the professional tool.</p>' +
        '<button class="btn btn-primary" id="mcdToLab">Open the Monte Carlo Lab ' + I.arrowRight + '</button>' +
      '</div>';
    c.querySelectorAll('.mcd-ecard').forEach(function (b) { b.addEventListener('click', function () { go('#/mc-dashboard/' + b.dataset.ex); }); });
    var lab = c.querySelector('#mcdToLab'); if (lab) lab.addEventListener('click', function () { go('#/montecarlo'); });
  }

  function detailView(c, id) {
    var e = EXAMPLES.filter(function (x) { return x.id === id; })[0];
    if (!e) { return galleryView(c); }
    c.innerHTML =
      '<button class="btn btn-ghost btn-sm reveal in" id="mcdBack" style="margin-bottom:12px">' + I.arrowLeft + ' All examples</button>' +
      '<div id="mcdHost" class="reveal in"></div>';
    var back = c.querySelector('#mcdBack'); if (back) back.addEventListener('click', function () { go('#/mc-dashboard'); });
    var host = c.querySelector('#mcdHost');
    if (id === 'shop') mountShop(host);
    else if (id === 'reservoir') mountReservoir(host);
    else if (id === 'project') mountProject(host);
  }

  V.mcDashboard = function (c, example) {
    if (example) detailView(c, example);
    else galleryView(c);
  };
  RM.views.mcDashboard = V.mcDashboard;
})(window.RM);
