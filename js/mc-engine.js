/* ============================================================
   Monte Carlo engine — QSRA (schedule) + QCRA (cost) risk.
   Pure, framework-agnostic. Attaches to RM.mc on window (main
   thread) or self (Web Worker). No DOM, no app dependencies, so
   it is testable and worker-safe (see js/mc.worker.js).

   Maths follows the build spec (Sections 6–7) exactly; only the
   surrounding code style is adapted to this plain-JS app.
   ============================================================ */
(function (G) {
  G.RM = G.RM || {};
  var MC = {};

  /* ---------- 6.1 Seedable PRNG (mulberry32) ---------- */
  MC.mulberry32 = function (seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  /* ---------- 6.2 Triangular (inverse-transform, kept explicit) ---------- */
  MC.sampleTriangular = function (min, mode, max, u) {
    if (max <= min) return min;
    var fc = (mode - min) / (max - min);
    if (u < fc) return min + Math.sqrt(u * (max - min) * (mode - min));
    return max - Math.sqrt((1 - u) * (max - min) * (max - mode));
  };

  /* ---------- 6.3 PERT / Beta-PERT (Marsaglia–Tsang gamma, Box–Muller normal) ---------- */
  MC.gaussian = function (rng) {
    var u = 0, v = 0;
    while (u === 0) u = rng();
    while (v === 0) v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  MC.sampleGamma = function (k, rng) {
    if (k < 1) return MC.sampleGamma(1 + k, rng) * Math.pow(rng(), 1 / k);
    var d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
    while (true) {
      var x, v;
      do { x = MC.gaussian(rng); v = 1 + c * x; } while (v <= 0);
      v = v * v * v;
      var u = rng();
      if (u < 1 - 0.0331 * x * x * x * x) return d * v;
      if (Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v;
    }
  };
  MC.sampleBeta = function (a, b, rng) {
    var x = MC.sampleGamma(a, rng), y = MC.sampleGamma(b, rng);
    return x / (x + y);
  };
  MC.samplePERT = function (min, mode, max, rng) {
    if (max <= min) return min;
    var alpha = 1 + 4 * (mode - min) / (max - min);
    var beta = 1 + 4 * (max - mode) / (max - min);
    return min + MC.sampleBeta(alpha, beta, rng) * (max - min);
  };

  /* dispatch: triangular consumes one uniform; PERT consumes several (gamma) */
  MC.sampleValue = function (min, mode, max, dist, rng) {
    return dist === 'pert'
      ? MC.samplePERT(min, mode, max, rng)
      : MC.sampleTriangular(min, mode, max, rng());
  };

  /* ---------- 6.5 Deterministic base (sum of modes; parallel groups take max of modes) ---------- */
  MC.deterministicBase = function (cfg) {
    var inputs = cfg.inputs || [], base = 0;
    if (cfg.mode === 'schedule') {
      var gm = {};
      inputs.forEach(function (inp) {
        if (inp.group && inp.group !== 'series') {
          gm[inp.group] = (gm[inp.group] === undefined) ? inp.mode : Math.max(gm[inp.group], inp.mode);
        } else { base += inp.mode; }
      });
      for (var k in gm) base += gm[k];
    } else {
      inputs.forEach(function (inp) { base += inp.mode; });
    }
    return base;
  };

  /* ---------- 6.4–6.6 Main simulation loop ---------- */
  MC.simulate = function (cfg) {
    var N = cfg.iterations || 10000;
    var dist = cfg.distribution || 'triangular';
    var seed = (cfg.seed != null && cfg.seed !== '') ? (cfg.seed >>> 0) : (Date.now() >>> 0);
    var rng = MC.mulberry32(seed);
    var inputs = cfg.inputs || [];
    var risks = cfg.risks || [];
    var isSchedule = cfg.mode === 'schedule';

    var totals = new Float64Array(N);
    var perInput = {}; inputs.forEach(function (inp) { perInput[inp.id] = new Float64Array(N); });
    var perRisk = {}; risks.forEach(function (rk) { perRisk[rk.id] = new Float64Array(N); });

    for (var i = 0; i < N; i++) {
      var total = 0, j, inp, val;
      if (isSchedule) {
        var groupMax = {};
        for (j = 0; j < inputs.length; j++) {
          inp = inputs[j];
          val = MC.sampleValue(inp.min, inp.mode, inp.max, dist, rng);
          perInput[inp.id][i] = val;
          if (inp.group && inp.group !== 'series') {
            groupMax[inp.group] = (groupMax[inp.group] === undefined) ? val : Math.max(groupMax[inp.group], val);
          } else { total += val; }
        }
        for (var gk in groupMax) total += groupMax[gk];
      } else {
        for (j = 0; j < inputs.length; j++) {
          inp = inputs[j];
          val = MC.sampleValue(inp.min, inp.mode, inp.max, dist, rng);
          perInput[inp.id][i] = val;
          total += val;
        }
      }
      // discrete risk events
      for (var r = 0; r < risks.length; r++) {
        var rk = risks[r], contrib = 0;
        if (rng() < (rk.prob / 100)) {
          contrib = (rk.impactType === 'threepoint')
            ? MC.sampleValue(rk.min, rk.mode, rk.max, dist, rng)
            : (rk.value || 0);
          total += contrib;
        }
        perRisk[rk.id][i] = contrib;
      }
      totals[i] = total;
    }
    return { totals: totals, perInput: perInput, perRisk: perRisk,
      meta: { seed: seed, iterations: N, distribution: dist, mode: cfg.mode, base: MC.deterministicBase(cfg) } };
  };

  /* ---------- 7.1 Percentiles (linear interpolation between order statistics) ---------- */
  MC.percentile = function (sorted, p) {
    var n = sorted.length; if (n === 0) return NaN; if (n === 1) return sorted[0];
    var rank = (p / 100) * (n - 1), lo = Math.floor(rank), hi = Math.ceil(rank);
    if (lo === hi) return sorted[lo];
    var frac = rank - lo;
    return sorted[lo] * (1 - frac) + sorted[hi] * frac;
  };

  MC.describe = function (totals) {
    var arr = Array.prototype.slice.call(totals);
    arr.sort(function (a, b) { return a - b; });
    var n = arr.length, sum = 0, i;
    for (i = 0; i < n; i++) sum += arr[i];
    var mean = sum / n, sq = 0;
    for (i = 0; i < n; i++) { var d = arr[i] - mean; sq += d * d; }
    return {
      sorted: arr, n: n, mean: mean, sd: Math.sqrt(sq / n), min: arr[0], max: arr[n - 1],
      p10: MC.percentile(arr, 10), p20: MC.percentile(arr, 20), p50: MC.percentile(arr, 50),
      p80: MC.percentile(arr, 80), p90: MC.percentile(arr, 90), p95: MC.percentile(arr, 95)
    };
  };

  /* ---------- 7.2 Histogram ---------- */
  MC.histogram = function (sorted, bins) {
    bins = bins || 40; var n = sorted.length, min = sorted[0], max = sorted[n - 1];
    if (max === min) return { bins: [{ x0: min, x1: min, count: n }], min: min, max: max, width: 0, peak: n };
    var width = (max - min) / bins, counts = new Array(bins), i;
    for (i = 0; i < bins; i++) counts[i] = 0;
    for (i = 0; i < n; i++) { var b = Math.floor((sorted[i] - min) / width); if (b >= bins) b = bins - 1; if (b < 0) b = 0; counts[b]++; }
    var out = [], peak = 0;
    for (i = 0; i < bins; i++) { out.push({ x0: min + i * width, x1: min + (i + 1) * width, count: counts[i] }); if (counts[i] > peak) peak = counts[i]; }
    return { bins: out, min: min, max: max, width: width, peak: peak };
  };

  /* ---------- 7.4 Spearman rank correlation ---------- */
  MC.rank = function (arr) {
    var idx = arr.map(function (v, i) { return [v, i]; });
    idx.sort(function (a, b) { return a[0] - b[0]; });
    var ranks = new Array(arr.length), i = 0;
    while (i < idx.length) {
      var j = i; while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++;
      var avg = (i + j) / 2 + 1; // 1-based average rank for ties
      for (var k = i; k <= j; k++) ranks[idx[k][1]] = avg;
      i = j + 1;
    }
    return ranks;
  };
  MC.spearman = function (x, y) {
    var n = x.length; if (n !== y.length || n === 0) return 0;
    var rx = MC.rank(Array.prototype.slice.call(x)), ry = MC.rank(Array.prototype.slice.call(y));
    var mx = 0, my = 0, i;
    for (i = 0; i < n; i++) { mx += rx[i]; my += ry[i]; } mx /= n; my /= n;
    var num = 0, dx = 0, dy = 0;
    for (i = 0; i < n; i++) { var a = rx[i] - mx, b = ry[i] - my; num += a * b; dx += a * a; dy += b * b; }
    if (dx === 0 || dy === 0) return 0;
    return num / Math.sqrt(dx * dy);
  };

  /* Sensitivity (tornado): |Spearman| of each input and risk vs totals, sorted desc */
  MC.sensitivity = function (result) {
    var out = [];
    Object.keys(result.perInput).forEach(function (id) {
      out.push({ id: id, kind: 'input', corr: MC.spearman(result.perInput[id], result.totals) });
    });
    Object.keys(result.perRisk).forEach(function (id) {
      // a risk that never fires has zero variance -> spearman 0, which is correct
      out.push({ id: id, kind: 'risk', corr: MC.spearman(result.perRisk[id], result.totals) });
    });
    out.sort(function (a, b) { return Math.abs(b.corr) - Math.abs(a.corr); });
    return out;
  };

  /* ---------- 7.5 Convergence (running percentile) ---------- */
  MC.convergence = function (totals, p, step) {
    p = p || 80;
    var N = totals.length;
    step = step || Math.max(500, Math.floor(N / 40));
    var pts = [], n;
    for (n = step; n <= N; n += step) {
      var sub = Array.prototype.slice.call(totals.subarray ? totals.subarray(0, n) : totals.slice(0, n));
      sub.sort(function (a, b) { return a - b; });
      pts.push({ n: n, value: MC.percentile(sub, p) });
    }
    if (pts.length === 0 || pts[pts.length - 1].n !== N) {
      var full = Array.prototype.slice.call(totals); full.sort(function (a, b) { return a - b; });
      pts.push({ n: N, value: MC.percentile(full, p) });
    }
    // stability over the last quarter of the points
    var tail = pts.slice(Math.max(0, pts.length - Math.ceil(pts.length / 4)));
    var lo = Infinity, hi = -Infinity;
    tail.forEach(function (pt) { if (pt.value < lo) lo = pt.value; if (pt.value > hi) hi = pt.value; });
    return { points: pts, band: (hi - lo), p: p };
  };

  /* ---------- 7.6 Contingency ---------- */
  MC.contingency = function (pValue, base) { return pValue - base; };

  /* ---------- Full analysis bundle (shared by main thread + worker) ----------
     Runs the simulation and every statistic, and returns a small, serialisable
     bundle (no raw N-length arrays) ready for the charts. */
  MC.analyze = function (cfg) {
    var r = MC.simulate(cfg);
    var d = MC.describe(r.totals);
    var conf = cfg.confidence || 80;
    var hist = MC.histogram(d.sorted, 40);
    var sens = MC.sensitivity(r);
    var conv = MC.convergence(r.totals, conf);
    // Down-sample the S-curve to at most ~240 points for a light payload.
    var n = d.sorted.length, M = Math.min(240, n), scurve = [], i, idx;
    for (i = 0; i < M; i++) { idx = (M === 1) ? 0 : Math.floor(i * (n - 1) / (M - 1)); scurve.push({ x: d.sorted[idx], y: (idx + 1) / n }); }
    var pConf = MC.percentile(d.sorted, conf);
    return {
      meta: r.meta,
      stats: { mean: d.mean, sd: d.sd, min: d.min, max: d.max, n: d.n,
        p10: d.p10, p20: d.p20, p50: d.p50, p80: d.p80, p90: d.p90, p95: d.p95 },
      histogram: hist, scurve: scurve, sensitivity: sens, convergence: conv,
      confidence: conf, pConfidence: pConf, base: r.meta.base,
      contingency: MC.contingency(pConf, r.meta.base)
    };
  };

  /* ---------- Preloaded worked examples (Section 5) ---------- */
  MC.workedExample = function (mode) {
    if (mode === 'cost') {
      return {
        mode: 'cost',
        inputs: [
          { id: 'c1', name: 'Groundworks', min: 80, mode: 100, max: 140 },
          { id: 'c2', name: 'Structure', min: 150, mode: 180, max: 240 },
          { id: 'c3', name: 'Envelope / cladding', min: 90, mode: 110, max: 150 },
          { id: 'c4', name: 'MEP services', min: 120, mode: 150, max: 210 },
          { id: 'c5', name: 'Finishes', min: 70, mode: 90, max: 130 },
          { id: 'c6', name: 'Preliminaries', min: 40, mode: 50, max: 70 }
        ],
        risks: [
          { id: 'cr1', name: 'Steel price rise', prob: 40, impactType: 'threepoint', min: 10, mode: 20, max: 35 },
          { id: 'cr2', name: 'Design-change rework', prob: 25, impactType: 'point', value: 15 }
        ],
        controls: { iterations: 10000, distribution: 'triangular', seed: '', confidence: 80, unit: '₹ lakh' }
      };
    }
    return {
      mode: 'schedule',
      inputs: [
        { id: 's1', name: 'Mobilisation', min: 5, mode: 7, max: 12, group: 'series' },
        { id: 's2', name: 'Foundations', min: 20, mode: 25, max: 40, group: 'series' },
        { id: 's3', name: 'Steel frame', min: 15, mode: 20, max: 35, group: 'series' },
        { id: 's4', name: 'Cladding', min: 18, mode: 25, max: 40, group: 'g1' },
        { id: 's5', name: 'M&E first fix', min: 20, mode: 28, max: 45, group: 'g1' },
        { id: 's6', name: 'Fit-out', min: 25, mode: 35, max: 60, group: 'series' },
        { id: 's7', name: 'Commissioning', min: 8, mode: 12, max: 20, group: 'series' }
      ],
      risks: [
        { id: 'sr1', name: 'Steel delivery delay', prob: 30, impactType: 'threepoint', min: 5, mode: 10, max: 20 },
        { id: 'sr2', name: 'Permit / approval delay', prob: 20, impactType: 'point', value: 10 }
      ],
      controls: { iterations: 10000, distribution: 'triangular', seed: '', confidence: 80, unit: 'days' }
    };
  };

  /* ---------- Section 13 acceptance tests (known-answer checks) ---------- */
  MC.test = function () {
    var results = [];
    function chk(name, pass, detail) { results.push({ name: name, pass: !!pass, detail: detail }); }

    (function () { // 1 Triangular mean ≈ 25
      var r = MC.simulate({ mode: 'cost', distribution: 'triangular', iterations: 50000, seed: 12345, inputs: [{ id: 'a', min: 10, mode: 20, max: 45 }], risks: [] });
      var d = MC.describe(r.totals), exp = (10 + 20 + 45) / 3;
      chk('1 · Triangular mean≈25', Math.abs(d.mean - exp) / exp < 0.02, 'mean=' + d.mean.toFixed(3) + ' exp=' + exp.toFixed(3));
    })();
    (function () { // 2 Deterministic collapse
      var r = MC.simulate({ mode: 'cost', distribution: 'triangular', iterations: 5000, seed: 1, inputs: [{ id: 'a', min: 30, mode: 30, max: 30 }], risks: [] });
      var d = MC.describe(r.totals);
      chk('2 · Deterministic collapse=30', d.p10 === 30 && d.p50 === 30 && d.p90 === 30, 'p10=' + d.p10 + ' p50=' + d.p50 + ' p90=' + d.p90);
    })();
    (function () { // 3 Percentile monotonicity
      var d = MC.describe(MC.simulate({ mode: 'cost', distribution: 'pert', iterations: 20000, seed: 7, inputs: [{ id: 'a', min: 5, mode: 12, max: 40 }], risks: [] }).totals);
      chk('3 · Percentiles monotonic', d.p10 <= d.p50 && d.p50 <= d.p80 && d.p80 <= d.p90, [d.p10, d.p50, d.p80, d.p90].map(function (x) { return x.toFixed(1); }).join(' ≤ '));
    })();
    (function () { // 4 Risk frequency ≈ 30%
      var r = MC.simulate({ mode: 'cost', distribution: 'triangular', iterations: 50000, seed: 42, inputs: [{ id: 'a', min: 0, mode: 0, max: 0 }], risks: [{ id: 'r', prob: 30, impactType: 'point', value: 1 }] });
      var sum = 0; for (var i = 0; i < r.totals.length; i++) sum += r.totals[i];
      var freq = sum / r.totals.length;
      chk('4 · Risk fires≈30%', Math.abs(freq - 0.30) < 0.02, 'freq=' + (freq * 100).toFixed(2) + '%');
    })();
    (function () { // 5 Additivity (cost)
      var d = MC.describe(MC.simulate({ mode: 'cost', distribution: 'triangular', iterations: 50000, seed: 99, inputs: [{ id: 'a', min: 0, mode: 10, max: 20 }, { id: 'b', min: 0, mode: 20, max: 40 }], risks: [] }).totals);
      chk('5 · Additivity mean≈30', Math.abs(d.mean - 30) / 30 < 0.02, 'mean=' + d.mean.toFixed(2));
    })();
    (function () { // 6 Parallel = max (schedule)
      var d = MC.describe(MC.simulate({ mode: 'schedule', distribution: 'triangular', iterations: 50000, seed: 5, inputs: [{ id: 'a', min: 5, mode: 10, max: 15, group: 'g1' }, { id: 'b', min: 5, mode: 10, max: 15, group: 'g1' }], risks: [] }).totals);
      var single = (5 + 10 + 15) / 3;
      chk('6 · Parallel>single & <sum', d.mean > single && d.mean < 2 * single, 'groupMean=' + d.mean.toFixed(2) + ' single≈' + single.toFixed(2));
    })();
    (function () { // 7 Seed reproducibility
      var cfg = { mode: 'cost', distribution: 'pert', iterations: 3000, seed: 2024, inputs: [{ id: 'a', min: 1, mode: 5, max: 20 }, { id: 'b', min: 2, mode: 3, max: 9 }], risks: [{ id: 'r', prob: 25, impactType: 'threepoint', min: 1, mode: 2, max: 5 }] };
      var t1 = MC.simulate(cfg).totals, t2 = MC.simulate(cfg).totals, same = true;
      for (var i = 0; i < t1.length; i++) { if (t1[i] !== t2[i]) { same = false; break; } }
      chk('7 · Seed reproducible', same, same ? 'identical arrays' : 'differs');
    })();
    (function () { // 8 Tornado ordering
      var r = MC.simulate({ mode: 'cost', distribution: 'triangular', iterations: 20000, seed: 3, inputs: [{ id: 'wide', min: 0, mode: 50, max: 100 }, { id: 'narrow', min: 49, mode: 50, max: 51 }], risks: [] });
      var sWide = Math.abs(MC.spearman(r.perInput.wide, r.totals)), sNarrow = Math.abs(MC.spearman(r.perInput.narrow, r.totals));
      chk('8 · Widest range → highest |ρ|', sWide > sNarrow, 'wide=' + sWide.toFixed(3) + ' narrow=' + sNarrow.toFixed(3));
    })();

    results.allPass = results.every(function (x) { return x.pass; });
    return results;
  };

  G.RM.mc = MC;
})(typeof self !== 'undefined' ? self : this);
