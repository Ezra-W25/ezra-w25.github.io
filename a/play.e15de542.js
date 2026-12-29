// play.html only: opens the example the link asked for and plays an example when asked.
(() => {
'use strict';
const $ = (s) => document.querySelector(s), ex = window.ewExample, icon = window.ewIcon, STOP = Symbol('stop');
const quiet = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- links: #station (the old address) and #repair, #number, #extra-work open that example and survive a reload
const names = ['repair', 'number', 'extra-work'], from = (h) => h === '#station' ? 0 : names.indexOf(h.slice(1));
const box = $('#station');
const land = () => { const n = from(location.hash); if (n < 0) return; tours.example.stop(); ex.choose(n, false); box.scrollIntoView({ block: 'start', behavior: 'instant' }); };
document.querySelectorAll('.switches [data-case]').forEach((b) => b.addEventListener('click', (e) => {
  tours.example.stop(); ex.choose(+b.dataset.case); history.replaceState(null, '', '#' + names[+b.dataset.case]);
  if (e.detail && ex.station.getBoundingClientRect().top > innerHeight - 160) box.scrollIntoView({ block: 'start', behavior: quiet ? 'instant' : 'smooth' }); // in a low window the example stands below the edge
}));
document.addEventListener('click', (e) => { const a = e.target.closest('a[href]'); if (a?.matches('.skip')) { e.preventDefault(); box.scrollIntoView({ block: 'start', behavior: 'instant' }); $('#title').focus({ preventScroll: true }); return; } if (a && a.hash && a.pathname === location.pathname && from(a.hash) >= 0) { e.preventDefault(); history.pushState(null, '', a.hash); land(); $('#title').focus({ preventScroll: true }); } });
addEventListener('hashchange', land); addEventListener('popstate', () => { if (location.hash) land(); else { tours.example.stop(); ex.choose(0, false); } });

// ---- a tour presses the page's own buttons, waits while off screen, and stops as soon as someone uses that section
function tour({ watch, pill, play, pause, steps }) {
  let on = false, run = 0, seen = false;
  const draw = () => { pill.parentElement.classList.toggle('touring', on); pill.innerHTML = icon(on ? 'pause' : 'play') + '<span>' + (on ? pause : play) + '</span>'; };
  const live = (id) => { if (id !== run) throw STOP; }, tick = () => new Promise((r) => requestAnimationFrame(r));
  const api = (id) => ({
    async rest(ms) { let last = performance.now(), left = ms; while (left > 0) { await tick(); live(id); const now = performance.now(); if (seen && !document.hidden) left -= Math.min(100, now - last); last = now; } },
    async until(f, ms = 25000) { const end = performance.now() + ms; while (!f()) { await tick(); live(id); if (performance.now() > end) throw STOP; } },
    async press(el, hold = 450) { live(id); if (!el || el.hidden || el.disabled) return; el.classList.add('autopress'); try { await this.rest(hold); } finally { el.classList.remove('autopress'); } const had = document.activeElement; el.click(); if (document.activeElement !== had) { if (had === document.body) document.activeElement.blur(); else if (had?.isConnected) had.focus({ preventScroll: true }); } },
  });
  const stop = () => { if (!on) return; on = false; run++; draw(); };
  async function start() { on = true; draw(); const id = ++run, a = api(id); try { await steps(a); live(id); stop(); } catch (e) { if (e !== STOP) console.error(e); if (id === run) stop(); } }
  pill.onclick = () => { if (on) stop(); else start(); };
  new IntersectionObserver((v) => { const r = v[v.length - 1]; seen = r.intersectionRect.height >= .35 * Math.min(r.boundingClientRect.height, innerHeight); }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }).observe(watch);
  draw(); return { stop, get on() { return on; } };
}
const mine = (e) => e.isTrusted && !e.target.closest?.('.autopill');
const tours = {};
tours.example = tour({ watch: ex.station, pill: $('#watch'), play: 'Watch an example', pause: 'Pause', async steps(a) {
  ex.restart(); if (matchMedia('(max-width:740px)').matches) ex.station.scrollIntoView({ block: 'start', behavior: quiet ? 'instant' : 'smooth' }); await a.rest(1200);
  for (let i = 0; i < 3; i++) { const b = ex.station.querySelector('.button.primary:not(:disabled)'); if (!b) break; await a.press(b, 1100); await a.rest(2200); }
} });
for (const t of ['click', 'change', 'keydown']) $('.example').addEventListener(t, (e) => { if (mine(e) && e.key !== 'Tab') tours.example.stop(); }, true);

if (location.hash === '#more') ex.choose(1, false); // "Try more examples": the first one was on the front page
if (from(location.hash) >= 0) { land(); addEventListener('load', () => { if (scrollY < 5 || Math.abs(box.getBoundingClientRect().top) > 120) land(); }, { once: true }); }
})();
