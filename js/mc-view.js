/* ============================================================
   Monte Carlo Risk Lab — UI (view + reusable <MonteCarloSimulator>).
   Plain-JS adaptation of the build spec's component tree, matching
   this app's conventions (RM.views, imperative render, PA theme).
   Depends on RM.mc (engine), RM.ui, RM.icons, RM.router.
   ============================================================ */
window.RM = window.RM || {};
(function (RM) {
  var U = RM.ui, I = RM.icons, MC = RM.mc;
  var V = RM.views || (RM.views = {});

  function esc(s) { return U.esc(s); }
  function go(r) { RM.router.go(r); }
  function pageHead(t, s) { return '<div class="page-head reveal in"><h1>' + esc(t) + '</h1>' + (s ? '<p class="sub">' + esc(s) + '</p>' : '') + '</div>'; }
  function icTitle(ic, t) { return '<span class="ic">' + ic + '</span>' + esc(t); }
  function uid() { return 'x' + Math.random().toString(36).slice(2, 8); }
  function nv(v) { return (v == null || isNaN(v)) ? '' : v; }
  function fmt(v) { if (v == null || isNaN(v)) return '—'; var r = Math.abs(v) >= 100 ? Math.round(v) : Math.round(v * 10) / 10; return r.toLocaleString(); }
  function trim(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /* ---------- Persistence (matches the app's "saves on this device" pattern) ---------- */
  var KEY = 'pa_rm_montecarlo_v1';
  function loadAll() { try { var raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {} return {}; }
  function saveAll(all) { try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} }
  function getModel(mode) { var all = loadAll(); return all[mode] ? all[mode] : MC.workedExample(mode); }
  function putModel(mode, model) { var all = loadAll(); all[mode] = model; all.lastMode = mode; saveAll(all); }
  function lastMode() { var all = loadAll(); return all.lastMode || 'schedule'; }

  /* ---------- Engine runner: Web Worker with main-thread fallback ---------- */
  var worker = null, workerTried = false, pending = {}, reqId = 0;
  function ensureWorker() {
    if (workerTried) return worker;
    workerTried = true;
    if (typeof Worker === 'undefined') return null;
    try {
      worker = new Worker('js/mc.worker.js?v=5');
      worker.onmessage = function (e) { var d = e.data || {}; var job = pending[d.id]; if (!job) return; delete pending[d.id]; if (d.ok) job.cb(d.bundle); else mainThread(job.cfg, job.cb); };
      worker.onerror = function () { worker = null; Object.keys(pending).forEach(function (id) { var job = pending[id]; delete pending[id]; mainThread(job.cfg, job.cb); }); };
    } catch (e) { worker = null; }
    return worker;
  }
  function mainThread(cfg, cb) { setTimeout(function () { try { cb(MC.analyze(cfg)); } catch (e) { cb(null, e); } }, 20); }
  function runEngine(cfg, cb) {
    var w = ensureWorker();
    if (w) { var id = ++reqId; pending[id] = { cb: cb, cfg: cfg }; try { w.postMessage({ id: id, cfg: cfg }); return; } catch (e) { delete pending[id]; } }
    mainThread(cfg, cb);
  }

  /* ================= Charts (inline SVG, themed via CSS vars) ================= */
  function scurveSVG(b, unit) {
    var W = 680, H = 300, pl = 58, pr = 20, pt = 16, pb = 44;
    var xmin = b.stats.min, xmax = b.stats.max; if (xmax === xmin) xmax = xmin + 1;
    var X = function (v) { return pl + (v - xmin) / (xmax - xmin) * (W - pl - pr); };
    var Y = function (p) { return pt + (1 - p) * (H - pt - pb); };
    var d = b.scurve.map(function (p, i) { return (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1); }).join(' ');
    var grid = '';
    [0, 0.25, 0.5, 0.75, 1].forEach(function (p) { var y = Y(p); grid += '<line x1="' + pl + '" y1="' + y.toFixed(1) + '" x2="' + (W - pr) + '" y2="' + y.toFixed(1) + '" class="mc-grid"/><text x="' + (pl - 8) + '" y="' + (y + 4).toFixed(1) + '" class="mc-axis" text-anchor="end">' + (p * 100) + '%</text>'; });
    var xt = '';
    [b.stats.min, b.stats.p50, b.stats.p80, b.stats.max].forEach(function (v) { xt += '<text x="' + X(v).toFixed(1) + '" y="' + (H - pb + 20) + '" class="mc-axis" text-anchor="middle">' + fmt(v) + '</text>'; });
    var conf = b.confidence / 100, cy = Y(conf), cx = X(b.pConfidence);
    var guide = '<line x1="' + pl + '" y1="' + cy.toFixed(1) + '" x2="' + cx.toFixed(1) + '" y2="' + cy.toFixed(1) + '" class="mc-guide"/>' +
      '<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + cx.toFixed(1) + '" y2="' + Y(0).toFixed(1) + '" class="mc-guide"/>' +
      '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.5" class="mc-dot"/>' +
      '<text x="' + Math.min(cx + 8, W - pr - 90).toFixed(1) + '" y="' + (cy - 8).toFixed(1) + '" class="mc-axis strong">P' + b.confidence + ' = ' + fmt(b.pConfidence) + '</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="mc-chart" role="img" aria-label="Cumulative S-curve">' + grid +
      '<path d="' + d + '" class="mc-scurve"/>' + guide +
      '<line x1="' + pl + '" y1="' + Y(0) + '" x2="' + (W - pr) + '" y2="' + Y(0) + '" class="mc-axisline"/>' +
      '<line x1="' + pl + '" y1="' + pt + '" x2="' + pl + '" y2="' + Y(0) + '" class="mc-axisline"/>' +
      '<text x="' + ((pl + W - pr) / 2) + '" y="' + (H - 6) + '" class="mc-axis" text-anchor="middle">Project ' + esc(unit) + ' →</text></svg>';
  }
  function histogramSVG(b, unit) {
    var W = 680, H = 250, pl = 50, pr = 20, pt = 16, pb = 36;
    var bins = b.histogram.bins, peak = b.histogram.peak || 1;
    var xmin = b.histogram.min, xmax = b.histogram.max; if (xmax === xmin) xmax = xmin + 1;
    var X = function (v) { return pl + (v - xmin) / (xmax - xmin) * (W - pl - pr); };
    var bw = (W - pl - pr) / bins.length;
    var bars = bins.map(function (bin, i) { var h = (bin.count / peak) * (H - pt - pb); var x = pl + i * bw; return '<rect x="' + (x + 0.5).toFixed(1) + '" y="' + ((H - pb) - h).toFixed(1) + '" width="' + Math.max(0.5, bw - 1).toFixed(1) + '" height="' + h.toFixed(1) + '" class="mc-bar"/>'; }).join('');
    function vref(v, cls, label) { var x = X(v); return '<line x1="' + x.toFixed(1) + '" y1="' + pt + '" x2="' + x.toFixed(1) + '" y2="' + (H - pb) + '" class="' + cls + '"/><text x="' + (x + 4).toFixed(1) + '" y="' + (pt + 12) + '" class="mc-axis strong">' + label + '</text>'; }
    var xt = '';
    [b.stats.min, (b.stats.min + b.stats.max) / 2, b.stats.max].forEach(function (v) { xt += '<text x="' + X(v).toFixed(1) + '" y="' + (H - pb + 18) + '" class="mc-axis" text-anchor="middle">' + fmt(v) + '</text>'; });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="mc-chart" role="img" aria-label="Histogram of outcomes">' + bars + vref(b.stats.p50, 'mc-ref-p50', 'P50') + vref(b.stats.p80, 'mc-ref-p80', 'P80') + '<line x1="' + pl + '" y1="' + (H - pb) + '" x2="' + (W - pr) + '" y2="' + (H - pb) + '" class="mc-axisline"/>' + xt + '</svg>';
  }
  function tornadoSVG(sens, nameFn) {
    var top = sens.filter(function (s) { return Math.abs(s.corr) > 0.001; }).slice(0, 8);
    if (!top.length) return '<p class="muted">No variable shows measurable influence yet (every input is fixed).</p>';
    var maxc = Math.abs(top[0].corr) || 1;
    var W = 680, rowH = 30, pl = 180, pr = 56, pt = 10, H = pt * 2 + top.length * rowH;
    var rows = top.map(function (s, i) {
      var y = pt + i * rowH, len = (Math.abs(s.corr) / maxc) * (W - pl - pr);
      return '<text x="' + (pl - 10) + '" y="' + (y + rowH / 2 + 4) + '" class="mc-axis" text-anchor="end">' + esc(trim(nameFn(s), 26)) + '</text>' +
        '<rect x="' + pl + '" y="' + (y + 5) + '" width="' + len.toFixed(1) + '" height="' + (rowH - 12) + '" rx="3" class="' + (s.kind === 'risk' ? 'mc-torn-risk' : 'mc-torn-input') + '"/>' +
        '<text x="' + (pl + len + 6).toFixed(1) + '" y="' + (y + rowH / 2 + 4) + '" class="mc-axis">' + s.corr.toFixed(2) + '</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="mc-chart" role="img" aria-label="Tornado sensitivity chart">' + rows + '</svg>';
  }
  function convergenceSVG(conv) {
    var pts = conv.points; if (pts.length < 2) return '';
    var W = 680, H = 150, pl = 58, pr = 16, pt = 14, pb = 30;
    var xmin = pts[0].n, xmax = pts[pts.length - 1].n, ys = pts.map(function (p) { return p.value; });
    var ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys), pad = (ymax - ymin) * 0.35 || 1; ymin -= pad; ymax += pad;
    var X = function (v) { return pl + (v - xmin) / (xmax - xmin || 1) * (W - pl - pr); };
    var Y = function (v) { return pt + (1 - (v - ymin) / (ymax - ymin || 1)) * (H - pt - pb); };
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p.n).toFixed(1) + ' ' + Y(p.value).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="mc-chart" role="img" aria-label="Convergence of P' + conv.p + '">' +
      '<path d="' + d + '" class="mc-scurve"/>' +
      '<text x="' + (pl - 8) + '" y="' + (Y(pts[pts.length - 1].value) + 4).toFixed(1) + '" class="mc-axis" text-anchor="end">P' + conv.p + '</text>' +
      '<text x="' + pl + '" y="' + (H - 6) + '" class="mc-axis">iterations →</text></svg>';
  }

  /* ================= The reusable simulator ================= */
  function mountSimulator(container, options) {
    var opts = options || {};
    var mode = opts.mode || lastMode();
    var model = getModel(mode);
    var host = container;

    function persist() { putModel(mode, model); }
    function cell(inp, f) { return '<td><input class="mc-in mc-num" type="number" step="any" inputmode="decimal" data-f="' + f + '" data-id="' + inp.id + '" value="' + nv(inp[f]) + '"></td>'; }
    function groupSelect(inp) {
      var opt = [['series', 'Series'], ['g1', 'Parallel A'], ['g2', 'Parallel B'], ['g3', 'Parallel C']];
      return '<select class="mc-in mc-group" data-f="group" data-id="' + inp.id + '">' + opt.map(function (o) { return '<option value="' + o[0] + '"' + (inp.group === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
    }
    function inputRow(inp, i) {
      var bad = !(inp.min <= inp.mode && inp.mode <= inp.max) || isNaN(inp.min) || isNaN(inp.mode) || isNaN(inp.max);
      return '<tr' + (bad ? ' class="mc-badrow"' : '') + '><td>' + (i + 1) + '</td>' +
        '<td><input class="mc-in mc-name" data-f="name" data-id="' + inp.id + '" value="' + esc(inp.name) + '"></td>' +
        cell(inp, 'min') + cell(inp, 'mode') + cell(inp, 'max') +
        (mode === 'schedule' ? '<td>' + groupSelect(inp) + '</td>' : '') +
        '<td><button class="mc-del" data-del-input="' + inp.id + '" aria-label="Remove row">✕</button></td></tr>';
    }
    function riskRow(rk) {
      var isT = rk.impactType === 'threepoint';
      var impactCell = isT
        ? '<input class="mc-in mc-num mc-small" type="number" step="any" data-rf="min" data-id="' + rk.id + '" value="' + nv(rk.min) + '" title="optimistic"> ' +
          '<input class="mc-in mc-num mc-small" type="number" step="any" data-rf="mode" data-id="' + rk.id + '" value="' + nv(rk.mode) + '" title="most likely"> ' +
          '<input class="mc-in mc-num mc-small" type="number" step="any" data-rf="max" data-id="' + rk.id + '" value="' + nv(rk.max) + '" title="pessimistic">'
        : '<input class="mc-in mc-num" type="number" step="any" data-rf="value" data-id="' + rk.id + '" value="' + nv(rk.value) + '">';
      return '<tr><td><input class="mc-in" data-rf="name" data-id="' + rk.id + '" value="' + esc(rk.name) + '"></td>' +
        '<td><input class="mc-in mc-num mc-small" type="number" step="any" data-rf="prob" data-id="' + rk.id + '" value="' + nv(rk.prob) + '"> %</td>' +
        '<td><select class="mc-in" data-rf="impactType" data-id="' + rk.id + '"><option value="point"' + (!isT ? ' selected' : '') + '>Point</option><option value="threepoint"' + (isT ? ' selected' : '') + '>3-point</option></select></td>' +
        '<td>' + impactCell + '</td>' +
        '<td><button class="mc-del" data-del-risk="' + rk.id + '" aria-label="Remove risk">✕</button></td></tr>';
    }
    function renderInputs() { host.querySelector('#mcInputBody').innerHTML = model.inputs.map(inputRow).join(''); }
    function renderRisks() { host.querySelector('#mcRiskBody').innerHTML = model.risks.length ? model.risks.map(riskRow).join('') : '<tr><td colspan="5" class="muted" style="text-align:center">No risk events. Add one, or run with the three-point estimates alone.</td></tr>'; }

    function ctlSelect(label, field, opt, tip) {
      return '<div class="mc-ctl"><label' + (tip ? ' title="' + esc(tip) + '"' : '') + '>' + esc(label) + '</label><select class="mc-in" data-ctl="' + field + '">' +
        opt.map(function (o) { return '<option value="' + o[0] + '"' + (String(model.controls[field]) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>';
    }
    function explainPanel() {
      return '<div class="card pad-lg mc-explain reveal in"><button class="mc-explain-toggle" id="mcExplainToggle" aria-expanded="false">' + I.bulb + ' What do these numbers mean? <span class="mc-chev">▾</span></button>' +
        '<div class="mc-explain-body" id="mcExplainBody" hidden>' +
        '<p><strong>Three-point estimate.</strong> Instead of one guess, give an optimistic (min), most-likely (mode) and pessimistic (max) value. Reality lives in that range.</p>' +
        '<p><strong>Triangular vs PERT.</strong> Both sample between your three points. Triangular is the simplest to picture; PERT (Beta-PERT) is smoother and weighted toward the most-likely value — the QSRA/QCRA standard.</p>' +
        '<p><strong>P-value.</strong> P80 is the value 80% of the simulated projects came in at or under — so you are 80% confident of finishing at or under it.</p>' +
        '<p><strong>S-curve.</strong> The cumulative chart: choose a confidence on the left axis and read the ' + esc(model.controls.unit) + ' below. It is the headline output.</p>' +
        '<p><strong>Tornado.</strong> Ranks which inputs move the total most (rank correlation). The longest bars are where tightening an estimate — or managing a risk — pays off most.</p>' +
        '<p><strong>Contingency.</strong> The buffer you add over the base (sum of most-likely values) to reach your chosen confidence.</p>' +
        '</div></div>';
    }

    function shell() {
      var unit = model.controls.unit;
      var intro = mode === 'schedule'
        ? 'QSRA — Schedule Risk Analysis. Estimate each activity with three points, tag it Series or a Parallel group, add any discrete risks, and run thousands of possible projects to see how long it is really likely to take.'
        : 'QCRA — Cost Risk Analysis. Estimate each cost line with three points, add any discrete cost risks, and run thousands of possible budgets to see the contingency you need for a chosen confidence level.';
      var h = '';
      if (!opts.embed) h += pageHead('Monte Carlo Risk Lab', 'Quantitative schedule (QSRA) and cost (QCRA) risk simulation — thousands of iterations, entirely in your browser.');
      h += '<div class="mc-tabs reveal in"><button class="mc-tab' + (mode === 'schedule' ? ' active' : '') + '" data-mode="schedule">' + I.clipboard + ' Schedule · QSRA</button><button class="mc-tab' + (mode === 'cost' ? ' active' : '') + '" data-mode="cost">' + I.chart + ' Cost · QCRA</button></div>';
      h += '<div class="callout reveal in" style="margin-top:14px">' + esc(intro) + '</div>';
      h += '<div class="card pad-lg reveal in" style="margin-top:16px"><div class="flex-between"><div class="card-title">' + icTitle(I.grid, mode === 'schedule' ? 'Activities' : 'Cost lines') + '</div><button class="btn btn-sm btn-secondary" id="mcAddInput">+ Add ' + (mode === 'schedule' ? 'activity' : 'cost line') + '</button></div>' +
        '<div class="table-wrap"><table class="table mc-table"><thead><tr><th>#</th><th>Name</th><th title="optimistic">Min</th><th title="most likely">Most likely</th><th title="pessimistic">Max</th>' + (mode === 'schedule' ? '<th title="Series adds; a Parallel group takes the longest of its members">Logic</th>' : '') + '<th></th></tr></thead><tbody id="mcInputBody"></tbody></table></div></div>';
      h += '<div class="card pad-lg reveal in"><div class="flex-between"><div class="card-title">' + icTitle(I.shield, 'Discrete risk events (optional)') + '</div><button class="btn btn-sm btn-secondary" id="mcAddRisk">+ Add risk</button></div>' +
        '<div class="table-wrap"><table class="table mc-table"><thead><tr><th>Risk</th><th>Probability</th><th>Impact type</th><th>Impact (' + esc(unit) + ')</th><th></th></tr></thead><tbody id="mcRiskBody"></tbody></table></div></div>';
      h += '<div class="card pad-lg reveal in"><div class="card-title">' + icTitle(I.target, 'Run controls') + '</div><div class="mc-controls-grid">' +
        ctlSelect('Iterations', 'iterations', [['1000', '1,000'], ['5000', '5,000'], ['10000', '10,000'], ['50000', '50,000']], 'More iterations = smoother, more stable results') +
        ctlSelect('Distribution', 'distribution', [['triangular', 'Triangular'], ['pert', 'PERT']]) +
        ctlSelect('Confidence', 'confidence', [['50', 'P50'], ['80', 'P80'], ['90', 'P90'], ['95', 'P95']], 'Confidence level used for the contingency readout') +
        '<div class="mc-ctl"><label>Random seed <span class="muted">(optional)</span></label><input class="mc-in" id="mcSeed" type="number" step="1" placeholder="auto" value="' + nv(model.controls.seed) + '"></div>' +
        '<div class="mc-ctl"><label>Unit label</label><input class="mc-in" id="mcUnit" value="' + esc(unit) + '"></div></div>' +
        '<div class="flex" style="gap:10px;margin-top:14px;flex-wrap:wrap"><button class="btn btn-primary" id="mcRun">' + I.sim + ' Run simulation</button><button class="btn btn-secondary" id="mcReset">Reset to worked example</button></div>' +
        '<p class="hint" id="mcValidate"></p></div>';
      h += '<div id="mcResults" class="mc-results"></div>';
      h += explainPanel();
      host.innerHTML = h;
    }

    function nameFn(s) { var o = (s.kind === 'risk' ? model.risks : model.inputs).filter(function (x) { return x.id === s.id; })[0]; return o ? o.name : s.id; }

    function renderResults(b, err) {
      var el = host.querySelector('#mcResults');
      if (err || !b) { el.innerHTML = '<div class="card pad-lg"><p class="muted">Could not run the simulation' + (err ? ': ' + esc(err.message || String(err)) : '') + '.</p></div>'; return; }
      var unit = model.controls.unit, sign = b.contingency >= 0 ? '+' : '';
      function pcard(label, val, desc, hi, tip) { return '<div class="mc-pcard' + (hi ? ' hi' : '') + '"' + (tip ? ' title="' + esc(tip) + '"' : '') + '><span class="mc-plabel">' + esc(label) + '</span><span class="mc-pval">' + val + ' <small>' + esc(unit) + '</small></span><span class="mc-pdesc">' + esc(desc) + '</span></div>'; }
      function chartCard(title, desc, svg) { return '<div class="card pad-lg mc-chartcard"><div class="card-title">' + icTitle(I.chart, title) + '</div><p class="muted" style="font-size:12.5px;margin:0 0 10px">' + esc(desc) + '</p><div class="mc-chart-wrap">' + svg + '</div></div>'; }
      function row(k, v) { return '<tr><th style="width:52%">' + esc(k) + '</th><td>' + v + '</td></tr>'; }
      var h = '<div class="mc-cards reveal in">' +
        pcard('P50 (median)', fmt(b.stats.p50), '50% finish at or under this.', false, 'Half the simulated projects came in at or under this value.') +
        pcard('P80', fmt(b.stats.p80), '80% confident at or under this.', true, 'P80: 80% of iterations finished at or under this value.') +
        pcard('P90', fmt(b.stats.p90), '90% confident at or under this.', false, 'P90: 90% of iterations finished at or under this value.') +
        pcard('Contingency → P' + b.confidence, sign + fmt(b.contingency), 'Buffer over base (' + fmt(b.base) + ').', false, 'P' + b.confidence + ' minus the deterministic base estimate.') + '</div>';
      h += '<div class="callout mc-headline reveal in">To be <strong>' + b.confidence + '% confident</strong>, plan for <strong>' + fmt(b.pConfidence) + ' ' + esc(unit) + '</strong> — that is <strong>' + sign + fmt(b.contingency) + ' ' + esc(unit) + '</strong> of contingency over the base estimate of ' + fmt(b.base) + ' ' + esc(unit) + '.</div>';
      h += chartCard('Cumulative S-curve', 'The headline chart: pick a confidence on the left, read the ' + unit + ' below. The marked point is your P' + b.confidence + '.', scurveSVG(b, unit));
      h += chartCard('Outcome histogram', 'How often each range of ' + unit + ' came up across ' + b.meta.iterations.toLocaleString() + ' iterations. P50 and P80 are marked.', histogramSVG(b, unit));
      h += chartCard('Tornado (sensitivity)', 'Which inputs drive the uncertainty most, by rank correlation with the total. Longest bars first; risks shown in a second colour.', tornadoSVG(b.sensitivity, nameFn));
      h += chartCard('Convergence of P' + b.confidence, 'P' + b.confidence + ' settled to within about ±' + fmt(b.convergence.band / 2) + ' ' + unit + ' over the last trials — this is why you run many iterations.', convergenceSVG(b.convergence));
      h += '<div class="card pad-lg"><div class="card-title">' + icTitle(I.grid, 'Statistics') + '</div><div class="table-wrap"><table class="table"><tbody>' +
        row('Mean', fmt(b.stats.mean)) + row('Standard deviation', fmt(b.stats.sd)) + row('Minimum / Maximum', fmt(b.stats.min) + ' / ' + fmt(b.stats.max)) +
        row('Deterministic base (Σ most-likely)', fmt(b.base)) + row('P10 / P50 / P90 / P95', fmt(b.stats.p10) + ' / ' + fmt(b.stats.p50) + ' / ' + fmt(b.stats.p90) + ' / ' + fmt(b.stats.p95)) +
        row('Iterations', b.meta.iterations.toLocaleString()) + row('Distribution', b.meta.distribution === 'pert' ? 'PERT (Beta-PERT)' : 'Triangular') +
        row('Random seed (reproduce this run)', '<code>' + b.meta.seed + '</code>') + '</tbody></table></div>' +
        '<p class="hint" style="margin-top:8px">Re-run with seed <code>' + b.meta.seed + '</code> and the same inputs to reproduce this exact result.</p></div>';
      el.innerHTML = h;
      requestAnimationFrame(function () { el.querySelectorAll('.reveal:not(.in)').forEach(function (n) { n.classList.add('in'); }); });
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* ---- validation + run ---- */
    function validateModel() {
      var errs = [];
      if (!model.inputs.length) errs.push('Add at least one ' + (mode === 'schedule' ? 'activity' : 'cost line') + '.');
      model.inputs.forEach(function (inp) { if (isNaN(inp.min) || isNaN(inp.mode) || isNaN(inp.max) || !(inp.min <= inp.mode && inp.mode <= inp.max)) errs.push('“' + (inp.name || 'row') + '”: need min ≤ most likely ≤ max.'); });
      model.risks.forEach(function (rk) {
        if (isNaN(rk.prob) || rk.prob < 0 || rk.prob > 100) errs.push('“' + (rk.name || 'risk') + '”: probability must be 0–100%.');
        if (rk.impactType === 'threepoint' && (isNaN(rk.min) || isNaN(rk.mode) || isNaN(rk.max) || !(rk.min <= rk.mode && rk.mode <= rk.max))) errs.push('“' + (rk.name || 'risk') + '”: impact needs min ≤ mode ≤ max.');
      });
      return errs;
    }
    function validate() {
      var errs = validateModel(), run = host.querySelector('#mcRun'), v = host.querySelector('#mcValidate');
      if (errs.length) { run.setAttribute('disabled', 'true'); v.textContent = '⚠ ' + errs[0]; v.classList.add('bad'); }
      else { run.removeAttribute('disabled'); v.textContent = 'Ready — ' + model.inputs.length + ' ' + (mode === 'schedule' ? 'activities' : 'cost lines') + ', ' + model.risks.length + ' risk event' + (model.risks.length === 1 ? '' : 's') + '.'; v.classList.remove('bad'); }
    }
    function toCfg() {
      var ctl = model.controls;
      return { mode: mode, iterations: +ctl.iterations, distribution: ctl.distribution, seed: (ctl.seed === '' || ctl.seed == null) ? '' : (+ctl.seed), confidence: +ctl.confidence,
        inputs: model.inputs.map(function (inp) { return { id: inp.id, name: inp.name, min: +inp.min, mode: +inp.mode, max: +inp.max, group: inp.group || 'series' }; }),
        risks: model.risks.map(function (rk) { return { id: rk.id, name: rk.name, prob: +rk.prob, impactType: rk.impactType, value: +rk.value || 0, min: +rk.min || 0, mode: +rk.mode || 0, max: +rk.max || 0 }; }) };
    }
    function run() {
      var errs = validateModel(); if (errs.length) { U.toast(errs[0]); return; }
      persist();
      var cfg = toCfg(), btn = host.querySelector('#mcRun');
      btn.setAttribute('disabled', 'true');
      host.querySelector('#mcResults').innerHTML = '<div class="card pad-lg" style="text-align:center"><div class="mc-spinner"></div><p class="muted" style="margin-top:8px">Running ' + cfg.iterations.toLocaleString() + ' iterations…</p></div>';
      runEngine(cfg, function (bundle, err) { btn.removeAttribute('disabled'); renderResults(bundle, err); if (bundle && !err) U.toast('Simulation complete — P' + cfg.confidence + ' ' + fmt(bundle.pConfidence) + ' ' + model.controls.unit, 'success'); });
    }

    /* ---- mutations ---- */
    function addInput() { model.inputs.push(mode === 'schedule' ? { id: uid(), name: 'New activity', min: 1, mode: 2, max: 4, group: 'series' } : { id: uid(), name: 'New cost line', min: 10, mode: 20, max: 40 }); persist(); renderInputs(); validate(); }
    function removeInput(id) { model.inputs = model.inputs.filter(function (x) { return x.id !== id; }); persist(); renderInputs(); validate(); }
    function addRisk() { model.risks.push({ id: uid(), name: 'New risk', prob: 20, impactType: 'point', value: 5 }); persist(); renderRisks(); validate(); }
    function removeRisk(id) { model.risks = model.risks.filter(function (x) { return x.id !== id; }); persist(); renderRisks(); validate(); }
    function switchMode(m) { persist(); mode = m; model = getModel(m); putModel(m, model); rebuild(); }
    function resetModel() { model = MC.workedExample(mode); persist(); rebuild(); U.toast('Reset to the worked example.'); }

    function bind() {
      host.querySelectorAll('.mc-tab').forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.mode !== mode) switchMode(b.dataset.mode); }); });
      host.querySelector('#mcAddInput').addEventListener('click', addInput);
      host.querySelector('#mcAddRisk').addEventListener('click', addRisk);
      host.querySelector('#mcRun').addEventListener('click', run);
      host.querySelector('#mcReset').addEventListener('click', resetModel);
      host.querySelectorAll('[data-ctl]').forEach(function (sel) { sel.addEventListener('change', function () { model.controls[sel.dataset.ctl] = sel.value; persist(); if (sel.dataset.ctl === 'iterations' || sel.dataset.ctl === 'distribution' || sel.dataset.ctl === 'confidence') {} validate(); }); });
      host.querySelector('#mcSeed').addEventListener('input', function () { model.controls.seed = this.value; persist(); });
      host.querySelector('#mcUnit').addEventListener('input', function () { model.controls.unit = this.value; persist(); });
      var et = host.querySelector('#mcExplainToggle'); et.addEventListener('click', function () { var b = host.querySelector('#mcExplainBody'); b.hidden = !b.hidden; et.setAttribute('aria-expanded', String(!b.hidden)); });
      var ib = host.querySelector('#mcInputBody');
      ib.addEventListener('input', onInputEdit); ib.addEventListener('change', onInputEdit);
      ib.addEventListener('click', function (e) { var d = e.target.closest ? e.target.closest('[data-del-input]') : null; if (d) removeInput(d.getAttribute('data-del-input')); });
      var rb = host.querySelector('#mcRiskBody');
      rb.addEventListener('input', onRiskEdit); rb.addEventListener('change', onRiskEdit);
      rb.addEventListener('click', function (e) { var d = e.target.closest ? e.target.closest('[data-del-risk]') : null; if (d) removeRisk(d.getAttribute('data-del-risk')); });
    }
    function onInputEdit(e) {
      var el = e.target, id = el.getAttribute && el.getAttribute('data-id'), f = el.getAttribute && el.getAttribute('data-f'); if (!id || !f) return;
      var inp = model.inputs.filter(function (x) { return x.id === id; })[0]; if (!inp) return;
      if (f === 'name' || f === 'group') inp[f] = el.value; else inp[f] = el.value === '' ? NaN : parseFloat(el.value);
      // live-toggle the row's invalid styling without a full re-render
      var tr = el.closest('tr'); if (tr) { var bad = isNaN(inp.min) || isNaN(inp.mode) || isNaN(inp.max) || !(inp.min <= inp.mode && inp.mode <= inp.max); tr.classList.toggle('mc-badrow', bad); }
      persist(); validate();
    }
    function onRiskEdit(e) {
      var el = e.target, id = el.getAttribute && el.getAttribute('data-id'), f = el.getAttribute && el.getAttribute('data-rf'); if (!id || !f) return;
      var rk = model.risks.filter(function (x) { return x.id === id; })[0]; if (!rk) return;
      if (f === 'impactType') { rk.impactType = el.value; if (el.value === 'threepoint' && rk.min == null) { rk.min = 0; rk.mode = rk.value || 1; rk.max = (rk.value || 1) * 2; } persist(); renderRisks(); validate(); return; }
      if (f === 'name') rk.name = el.value; else rk[f] = el.value === '' ? NaN : parseFloat(el.value);
      persist(); validate();
    }

    function rebuild() { shell(); renderInputs(); renderRisks(); bind(); validate(); }
    rebuild();
  }

  /* ---------- Route view + reusable mount ---------- */
  V.montecarlo = function (c) { mountSimulator(c, { mode: lastMode() }); };
  RM.mcMount = function (container, options) { mountSimulator(container, options); };

  RM.views = V;
})(window.RM);
