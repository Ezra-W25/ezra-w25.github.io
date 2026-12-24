// Plays the page for people who only watch: a tour of the 3D builds, then the three shop demos.
// It presses the page's own buttons, waits while off screen, and stops as soon as someone uses that section.
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s), stage = $('#stage'), rig = $('.rig'), demo = $('#demo'), station = $('#station'), slider = $('#apart');
  if (!stage || !rig || !demo || !station || !slider || $('#controlRow').hidden) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, light = navigator.connection?.saveData === true;
  const svg = { pause: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>', play: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 4.8v14.4L19 12z"/></svg>' };
  const STOP = Symbol('stop');

  // one tour: runs its steps while it is on screen; the pill pauses and restarts it
  function tour({ watch, share, label, steps, loop, wait }) {
    const pill = document.createElement('button'); pill.type = 'button'; pill.className = 'autopill';
    let on = !still, run = 0, seen = false;
    const draw = () => { pill.innerHTML = (on ? svg.pause : svg.play) + '<span>' + (on ? 'Pause ' : 'Play ') + label + '</span>'; };
    const live = (id) => { if (id !== run) throw STOP; };
    const tick = () => new Promise((r) => requestAnimationFrame(r));
    const api = (id) => ({
      // time only counts while the section is on screen and the tab is open
      async rest(ms) { let last = performance.now(), left = ms; while (left > 0) { await tick(); live(id); const now = performance.now(); if (seen && !document.hidden) left -= Math.min(100, now - last); last = now; } },
      async until(f, ms = 20000) { const end = performance.now() + ms; while (!f()) { await tick(); live(id); if (performance.now() > end) throw STOP; } },
      async press(el, hold = 420) { live(id); if (!el || el.hidden || el.disabled) return; el.classList.add('autopress'); try { await this.rest(hold); } finally { el.classList.remove('autopress'); } const had = document.activeElement; el.click(); if (document.activeElement !== had) document.activeElement?.blur?.(); },
      async slide(to, ms) { const from = +slider.value; let t = 0, last = performance.now(); while (t < 1) { await tick(); live(id); const now = performance.now(); if (seen && !document.hidden) t = Math.min(1, t + Math.min(100, now - last) / ms); last = now; const e = t * t * (3 - 2 * t); slider.value = Math.round(from + (to - from) * e); slider.dispatchEvent(new Event('input', { bubbles: true })); } },
    });
    const stop = () => { if (!on) return; on = false; run++; draw(); };
    async function start(first) { on = true; draw(); const id = ++run, a = api(id); try { await a.rest(first); do await steps(a); while (loop); live(id); stop(); } catch (e) { if (e !== STOP) console.error(e); if (id === run) stop(); } }
    pill.onclick = () => { if (on) stop(); else start(250); };
    new IntersectionObserver((v) => { const r = v[v.length - 1]; seen = r.intersectionRect.height >= share * Math.min(r.boundingClientRect.height, innerHeight); }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }).observe(watch);
    draw(); if (on) start(wait);
    return { pill, stop };
  }
  // a section never gets shorter while it plays, so the words below do not jump
  const hold = (el) => { let w = innerWidth; new ResizeObserver(() => requestAnimationFrame(() => { if (innerWidth !== w) { w = innerWidth; el.style.minHeight = ''; return; } const h = Math.ceil(el.getBoundingClientRect().height); if (h > (parseFloat(el.style.minHeight) || 0)) el.style.minHeight = h + 'px'; })).observe(el); };

  // ---- the 3D builds
  const ready = (b) => () => stage.classList.contains('ready') && stage.getAttribute('aria-busy') === 'false' && $(`[data-build=${b}]`).getAttribute('aria-pressed') === 'true';
  const builds = tour({ watch: stage, share: .55, label: 'tour', loop: true, wait: 1500, async steps(a) {
    const open = async (b) => { await a.press($(`[data-build=${b}]`)); await a.until(ready(b)); await a.rest(900); };
    await a.until(() => stage.classList.contains('ready'));
    if (!ready('r1')() || +slider.value > 0) await open('r1');
    await a.slide(85, 2600); await a.rest(1500); await a.slide(0, 1900); await a.rest(500);
    await a.press($('#run')); await a.rest(5000); await a.press($('#run')); await a.rest(500);
    await a.press($('#bolts')); await a.rest(3200); await a.press($('#bolts')); await a.rest(700);
    if (light) { await a.rest(4000); return; } // data saver: stay on the bike, load nothing more
    await open('car'); await a.slide(80, 2200); await a.rest(1300); await a.slide(0, 1600); await a.press($('#tires')); await a.rest(2400);
    await open('panel'); await a.slide(80, 2200); await a.rest(1800); await a.slide(0, 1600);
    await open('turbo'); await a.slide(60, 2000); await a.rest(1300); await a.slide(0, 1600); await a.press($('#run')); await a.rest(4200);
    await open('r1');
  } });
  stage.append(builds.pill); hold($('.captionBox')); hold($('#controlRow'));
  const mine = (e) => e.isTrusted && !e.target.closest?.('.autopill');
  for (const t of ['click', 'input', 'keydown']) rig.addEventListener(t, (e) => { if (mine(e) && !(t === 'keydown' && e.key === 'Tab')) builds.stop(); }, true);
  // on a phone a finger that lands on the bike may only be scrolling past: a sideways drag takes over, a scroll does not
  let from = null;
  stage.addEventListener('pointerdown', (e) => { if (!mine(e)) return; if (e.pointerType === 'touch') from = e.clientX; else builds.stop(); }, true);
  stage.addEventListener('pointermove', (e) => { if (e.isTrusted && from !== null && Math.abs(e.clientX - from) > 10) { from = null; builds.stop(); } }, true);
  for (const t of ['pointerup', 'pointercancel']) stage.addEventListener(t, () => { from = null; }, true);

  // ---- the shop demos: each one once, with time to read, then it rests on the last
  const shops = tour({ watch: station, share: .6, label: 'demo', loop: false, wait: 3500, async steps(a) {
    for (const n of [0, 1, 2]) {
      const tab = $(`.switches [data-case="${n}"]`);
      if (tab.getAttribute('aria-pressed') !== 'true') { await a.press(tab); await a.rest(4500); }
      $('#reset').click(); document.activeElement?.blur?.(); await a.rest(400);
      for (let i = 0; i < 3; i++) { const b = station.querySelector('button.primary[data-do]:not(:disabled)'); if (!b) break; await a.press(b, 900); await a.rest(2600); }
      await a.rest(4000);
    }
  } });
  $('#demo .casebar').append(shops.pill); hold(station); hold($('#demo .pitch'));
  for (const t of ['click', 'input', 'keydown']) demo.addEventListener(t, (e) => { if (mine(e) && !(t === 'keydown' && e.key === 'Tab')) shops.stop(); }, true);
})();
