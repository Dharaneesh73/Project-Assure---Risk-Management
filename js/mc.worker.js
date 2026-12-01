/* ============================================================
   Monte Carlo Web Worker — wraps the pure engine off the main
   thread (Section 11). The view falls back to running the engine
   on the main thread if a worker cannot be created (e.g. file://).
   ============================================================ */
try { importScripts('mc-engine.js?v=5'); } catch (e) { /* reported on first message */ }

self.onmessage = function (ev) {
  var cfg = ev.data && ev.data.cfg;
  var id = ev.data && ev.data.id;
  try {
    if (!self.RM || !self.RM.mc) throw new Error('engine not loaded in worker');
    var bundle = self.RM.mc.analyze(cfg);
    self.postMessage({ id: id, ok: true, bundle: bundle });
  } catch (err) {
    self.postMessage({ id: id, ok: false, error: String(err && err.message || err) });
  }
};
