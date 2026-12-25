// play.html only: opens the example the link asked for, plays an example when asked, and fetches the 3D viewer when a model is picked.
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
  const live = (id) => { if (id !== run) throw STOP; }, tick = () => new Promise((r) => requestAnimationFrame(r)), slider = $('#apart');
  const api = (id) => ({
    async rest(ms) { let last = performance.now(), left = ms; while (left > 0) { await tick(); live(id); const now = performance.now(); if (seen && !document.hidden) left -= Math.min(100, now - last); last = now; } },
    async until(f, ms = 25000) { const end = performance.now() + ms; while (!f()) { await tick(); live(id); if (performance.now() > end) throw STOP; } },
    async press(el, hold = 450) { live(id); if (!el || el.hidden || el.disabled) return; el.classList.add('autopress'); try { await this.rest(hold); } finally { el.classList.remove('autopress'); } const had = document.activeElement; el.click(); if (document.activeElement !== had) { if (had === document.body) document.activeElement.blur(); else if (had?.isConnected) had.focus({ preventScroll: true }); } },
    async slide(to, ms) { const a = +slider.value; let t = 0, last = performance.now(); if (quiet) t = 1; do { await tick(); live(id); const now = performance.now(); if (seen && !document.hidden) t = Math.min(1, t + Math.min(100, now - last) / ms); last = now; const e = t * t * (3 - 2 * t); slider.value = Math.round(a + (to - a) * e); slider.dispatchEvent(new Event('input', { bubbles: true })); } while (t < 1); },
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

// ---- the 3D models: a still picture until someone asks, then about 1 to 3 MB per model
const stage = $('#stage'), rig = $('.rig'), tip = $('#viewerTip'), tabs = [...document.querySelectorAll('[data-build]')], still = stage.querySelector('img'), start = $('#start3d');
const run = $('#run'), bolts = $('#bolts'), tires = $('#tires'), slider = $('#apart');
let asked = false, up = false, broken = false;
const tab = (id) => tabs.find((b) => b.dataset.build === id);
const show = (id) => { const d = document.querySelector(`[data-model="${id}"]`); tabs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.build === id))); still.src = d.dataset.still; still.alt = d.dataset.alt; $('#modelName').textContent = d.dataset.name; $('#head').textContent = d.dataset.title; $('#say').textContent = d.textContent; if (!up) { run.hidden = id !== 'r1' && id !== 'turbo'; bolts.hidden = id !== 'r1'; tires.hidden = id !== 'car'; } };
const ready = (id) => () => stage.classList.contains('ready') && stage.getAttribute('aria-busy') === 'false' && tab(id).getAttribute('aria-pressed') === 'true';
function fail() { broken = true; stage.classList.remove('waiting'); stage.classList.add('failed'); $('#controlRow').hidden = true; start.hidden = true; $('#tour').hidden = true; $('#modelTabs').hidden = false; tip.textContent = 'The 3D view can’t run here, so these are still pictures. Pick a model to see it and read what it’s for.'; }
window.ewModelFail = fail; window.ewShow = show;
// the viewer passes on what went wrong: a file that did not arrive can be tried again, anything else means no 3D here
window.ewModelMiss = (e) => { if (!/^model \d|fetch|network|load failed/i.test(e?.message || '')) return fail(); stage.classList.remove('ready', 'waiting'); tip.textContent = 'This model didn’t load. Check the connection, then pick it again.'; };
function wake(id) { // resolves when the viewer has the model on screen
  if (broken) { show(id); return Promise.reject(new Error('no 3D')); }
  return new Promise((ok, no) => {
    const end = performance.now() + 45000, poll = () => { if (broken) return no(new Error('no 3D')); if (ready(id)()) return ok(); if (performance.now() > end) return no(new Error('slow')); setTimeout(poll, 120); };
    if (!asked) { asked = true; window.ewFirstModel = id; stage.classList.add('waiting'); start.hidden = true; tip.textContent = 'Getting the model ready…'; const s = document.createElement('script'); s.src = document.querySelector('[data-viewer]').dataset.viewer; s.onload = () => { up = true; }; s.onerror = () => { asked = false; stage.classList.remove('waiting'); start.hidden = false; tip.textContent = 'The model didn’t load. Check the connection and try again.'; no(new Error('load')); }; document.body.append(s); }
    poll();
  });
}
tabs.forEach((b) => b.addEventListener('click', (e) => { if (up && !broken) return; e.stopImmediatePropagation(); const id = b.dataset.build; show(id); if (asked) window.ewFirstModel = id; else if (!broken) wake(id).catch(() => {}); }, true));
start.onclick = () => { const id = tabs.find((b) => b.getAttribute('aria-pressed') === 'true').dataset.build; wake(id).then(() => stage.querySelector('canvas')?.focus({ preventScroll: true })).catch(() => {}); };
new MutationObserver(() => { if (stage.classList.contains('ready') && stage.classList.contains('waiting')) stage.classList.remove('waiting'); }).observe(stage, { attributes: true, attributeFilter: ['class'] });
tours.models = tour({ watch: stage, pill: $('#tour'), play: 'Play tour', pause: 'Pause tour', async steps(a) {
  const open = async (id) => { if (!asked) wake(id).catch(() => {}); else if (!ready(id)()) await a.press(tab(id)); await a.until(ready(id), 45000); await a.rest(900); };
  await open('r1'); await a.slide(85, 2600); await a.rest(1500); await a.slide(0, 1900); await a.rest(500);
  await a.press(bolts); await a.rest(3200); await a.press(bolts); await a.rest(500);
  await open('car'); await a.slide(80, 2200); await a.rest(1300); await a.slide(0, 1600); await a.press(tires); await a.rest(2400);
  await open('panel'); await a.slide(80, 2200); await a.rest(1800); await a.slide(0, 1600);
  await open('turbo'); await a.slide(60, 2000); await a.rest(1300); await a.slide(0, 1600); await a.press(run); await a.rest(4200); await a.press(run);
} });
for (const t of ['click', 'input', 'keydown']) rig.addEventListener(t, (e) => { if (mine(e) && e.key !== 'Tab') tours.models.stop(); }, true);
// a finger that lands on the model may only be scrolling past: a sideways drag takes over, a scroll does not
let x0 = null;
stage.addEventListener('pointerdown', (e) => { if (!mine(e)) return; if (e.pointerType === 'touch') x0 = e.clientX; else tours.models.stop(); }, true);
stage.addEventListener('pointermove', (e) => { if (e.isTrusted && x0 !== null && Math.abs(e.clientX - x0) > 10) { x0 = null; tours.models.stop(); } }, true);
for (const t of ['pointerup', 'pointercancel']) stage.addEventListener(t, () => { x0 = null; }, true);

// the slider and the buttons are there from the start: a touch on one opens the model, then does what was asked
const row = $('#controlRow'), early = () => !broken && !(up && stage.classList.contains('ready')), current = () => tabs.find((b) => b.getAttribute('aria-pressed') === 'true').dataset.build;
let want = null;
const later = (f) => { const first = !want; want = f; if (first) wake(current()).then(() => { const g = want; want = null; g(); }, () => { want = null; }); };
row.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.id === 'tour' || !early()) return; e.stopImmediatePropagation(); later(() => b.click()); }, true);
row.addEventListener('input', (e) => { if (e.target !== slider || !early()) return; e.stopImmediatePropagation(); const to = slider.value; slider.style.setProperty('--v', to + '%'); $('#reading').textContent = to + '%'; later(() => { slider.value = to; slider.dispatchEvent(new Event('input', { bubbles: true })); }); }, true);

// once, when the model is really on screen and movement and data allow: it opens, comes apart and goes back together. Any touch stops it
const net = navigator.connection;
if (!quiet && !net?.saveData && !(net?.effectiveType && net.effectiveType !== '4g')) {
  let left = false, timer = 0, on = false;
  const end = () => { left = true; on = false; clearTimeout(timer); eye.disconnect(); for (const t of ['pointerdown', 'keydown', 'click', 'wheel']) $('#models').removeEventListener(t, stopIt, true); };
  const stopIt = (e) => { if (e.isTrusted && !(e.type === 'keydown' && e.key === 'Tab') && !(e.type === 'wheel') && !(e.type === 'pointerdown' && e.pointerType === 'touch' && !e.target.closest('button,input'))) end(); };
  const drift = () => { if (!on) return; const t0 = performance.now(), step = (now) => { if (!on) return; const p = Math.min(1, (now - t0) / 5200); slider.value = Math.round(72 * Math.sin(p * Math.PI) ** 2); slider.dispatchEvent(new Event('input', { bubbles: true })); if (p < 1) requestAnimationFrame(step); else end(); }; requestAnimationFrame(step); };
  const eye = new IntersectionObserver(([e]) => { clearTimeout(timer); if (left || on || e.intersectionRatio < .6) return; timer = setTimeout(() => { if (left || asked || tours.models.on) return end(); on = true; eye.disconnect(); wake('r1').then(() => setTimeout(drift, 500), end); }, 900); }, { threshold: [0, .6] });
  for (const t of ['pointerdown', 'keydown', 'click']) $('#models').addEventListener(t, stopIt, true);
  eye.observe(stage);
}

show('r1');
if (location.hash === '#more') ex.choose(1, false); // "Try more examples": the first one was on the front page
if (from(location.hash) >= 0) { land(); addEventListener('load', () => { if (scrollY < 5 || Math.abs(box.getBoundingClientRect().top) > 120) land(); }, { once: true }); }
})();
