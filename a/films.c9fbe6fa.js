// The silent films. data-play="auto": plays while on screen. "once": plays through, then rests on its last picture. "ask": waits for a tap.
// Nothing on the page depends on them: each has a still picture, and the words beside it say the same thing.
(() => {
const phone = matchMedia('(max-width:740px)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData === true, films = [...document.querySelectorAll('.film')];
for (const f of films) {
  const v = f.querySelector('video'), b = f.querySelector('button'), bar = f.querySelector('i'), mode = f.dataset.play, once = mode === 'once', wait = calm || mode === 'ask';
  let held = wait, seen = 0, off = true, tries = 0, asked = false;
  const still = (x) => { f.classList.toggle('still', x); b.setAttribute('aria-label', (x ? 'Play film: ' : 'Pause film: ') + f.dataset.t); };
  const load = () => { if (!v.src) { v.src = phone || f.dataset.only ? f.dataset.tall : f.dataset.wide; v.load(); } };
  const go = () => { if (v.error) { f.classList.remove('on'); v.load(); } load(); const p = v.play(); if (p) p.then(() => still(false), (e) => { if (e.name !== 'AbortError') still(true); }); };
  v.muted = true; v.loop = !once && mode !== 'ask';
  v.addEventListener('playing', () => { f.classList.add('on'); still(false); });
  v.addEventListener('ended', () => { held = true; still(true); });
  // a decoder that trips gets two more goes, then the still picture with a play button
  v.addEventListener('error', () => { if (!v.src) return; f.classList.remove('on'); still(true); if (tries++ < 2 && (asked || !held) && seen >= .45) setTimeout(go, 300 * tries); });
  v.addEventListener('timeupdate', () => { if (v.duration) bar.style.transform = 'scaleX(' + v.currentTime / v.duration + ')'; });
  b.addEventListener('click', () => { if (v.paused) { held = false; asked = true; go(); } else { held = true; v.pause(); still(true); } });
  still(wait);
  // a film that has its data but does not move: nudge it, then load it again, then rest on the still picture with a play button
  let last = -1, stuck = 0, helps = 0;
  setInterval(() => {
    const t = v.currentTime, ready = v.buffered.length && v.buffered.end(v.buffered.length - 1) > t + 1;
    if (v.paused || v.ended || v.seeking || document.hidden || !ready || t !== last) { if (t !== last && t > last + .5) helps = 0; last = t; stuck = 0; return; }
    if (++stuck < 2) return;
    stuck = 0; helps++;
    if (helps === 1) v.currentTime = t + .05; else if (helps === 2) { v.load(); go(); } else { held = true; helps = 0; f.classList.remove('on'); v.pause(); still(true); }
  }, 700);
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !wait) load(); }, { rootMargin: '60% 0px' }).observe(f);
  new IntersectionObserver(([e]) => {
    seen = e.intersectionRatio;
    if (seen >= .45 && !held) { if (off) { off = false; if (v.readyState && !once) v.currentTime = 0; } go(); } else if (seen < .2) { off = true; if (!v.paused) v.pause(); if (wait) { held = true; still(true); } }
  }, { threshold: [0, .2, .45, .7] }).observe(f);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && seen >= .45 && !held && v.paused) go(); });
}
// a phone in Low Power Mode refuses to start films by itself: the first touch anywhere starts the one on screen
addEventListener('touchend', (ev) => {
  if (calm || ev.target.closest('.film')) return;
  for (const f of films) { const v = f.querySelector('video'), r = f.getBoundingClientRect(); if (f.dataset.play !== 'ask' && v.paused && !v.ended && f.classList.contains('still') && !f.classList.contains('on') && r.top < innerHeight * .6 && r.bottom > innerHeight * .4) v.play().catch(() => {}); }
}, { once: true, passive: true });
})();
