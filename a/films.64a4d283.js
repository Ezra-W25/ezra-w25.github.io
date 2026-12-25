// The silent films. data-play="auto": plays while on screen. "once": plays through, then rests on its last picture. "ask": waits for a tap.
// One film moves at a time: the one nearest the middle of the screen. When it ends or is paused, the next one gets its turn.
// Nothing on the page depends on them: each has a still picture, and the words beside it say the same thing.
(() => {
const phone = matchMedia('(max-width:740px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData === true, films = [...document.querySelectorAll('.film')];
const all = []; let turn = null, frame = 0;
function pick() {
  frame = 0; if (document.hidden) return;
  let best = null, near = 1e9;
  for (const a of all) { if (!a.ready()) continue; const r = a.f.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2) - (a === turn ? (a.asked() ? 1e6 : 80) : 0); if (d < near) { near = d; best = a; } }
  if (best !== turn) { turn?.rest(); turn = best; }
  best?.start();
}
const soon = () => { if (!frame) frame = requestAnimationFrame(pick); };
for (const f of films) {
  const v = f.querySelector('video'), b = f.querySelector('button'), mode = f.dataset.play, once = mode === 'once', wait = calm || mode === 'ask';
  let held = wait, seen = 0, off = true, tries = 0, asked = false, refused = false, shape = '';
  const still = (x) => { f.classList.toggle('still', x); b.setAttribute('aria-label', (x ? 'Play film: ' : 'Pause film: ') + f.dataset.t); };
  const load = () => { const src = phone.matches || f.dataset.only ? f.dataset.tall : f.dataset.wide; if (src !== shape) { shape = src; v.src = src; v.load(); } };
  // the large button only where a film cannot start by itself
  const no = () => { refused = true; f.classList.add('big'); still(true); };
  const go = () => { if (v.error) { f.classList.remove('on'); v.load(); } load(); const p = v.play(); if (p) p.then(() => still(false), (e) => { if (e.name !== 'AbortError') { no(); soon(); } }); };
  const me = { f, ready: () => !held && !refused && seen >= (turn === me ? .2 : .45), asked: () => asked, rest() { asked = false; if (!v.paused) v.pause(); if (!v.ended) still(true); },
    start() { if (!v.paused) return; if (off) { off = false; if (v.readyState && !once) v.currentTime = 0; } go(); } };
  all.push(me);
  v.muted = true; v.loop = !once && mode !== 'ask';
  if (f.closest('#hello')) edges(f, v);
  v.addEventListener('playing', () => { refused = false; f.classList.add('on'); f.classList.remove('big'); still(false); });
  v.addEventListener('ended', () => { held = true; asked = false; still(true); soon(); });
  // a decoder that trips gets two more goes, then the still picture with a play button
  v.addEventListener('error', () => { if (!v.src) return; f.classList.remove('on'); still(true); if (tries++ < 2 && (asked || !held) && seen >= .45) { if (turn === me) setTimeout(go, 300 * tries); } else { no(); soon(); } });
  b.addEventListener('click', () => { if (v.paused) { held = false; refused = false; if (turn !== me) turn?.rest(); turn = me; asked = true; go(); } else { held = true; asked = false; v.pause(); still(true); soon(); } });
  still(wait); f.classList.toggle('big', wait);
  // a phone turned on its side: the frame changes its shape, so the film does too
  phone.addEventListener('change', () => { if (!shape || f.dataset.only) return; const on = !v.paused; f.classList.remove('on'); load(); if (on) go(); });
  // a film that has its data but does not move: nudge it, then load it again, then rest on the still picture with a play button
  let last = -1, stuck = 0, helps = 0;
  setInterval(() => {
    const t = v.currentTime, ready = v.buffered.length && v.buffered.end(v.buffered.length - 1) > t + 1;
    if (v.paused || v.ended || v.seeking || document.hidden || !ready || t !== last) { if (t !== last && t > last + .5) helps = 0; last = t; stuck = 0; return; }
    if (++stuck < 2) return;
    stuck = 0; helps++;
    if (helps === 1) v.currentTime = t + .05; else if (helps === 2) { v.load(); go(); } else { held = true; helps = 0; f.classList.remove('on'); v.pause(); no(); soon(); }
  }, 700);
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !wait) load(); }, { rootMargin: '60% 0px' }).observe(f);
  new IntersectionObserver(([e]) => {
    seen = e.intersectionRect.height / Math.min(e.boundingClientRect.height || 1, innerHeight); // in a low window a film can be taller than the window
    if (seen < .2) { off = true; if (!v.paused) v.pause(); if (wait) { held = true; still(true); } }
    soon();
  }, { threshold: [0, .1, .2, .3, .45, .7] }).observe(f);
}
// The opening film's white is the page's white. --pale says how white its edges are right now: 1 while the drawing stands on the white floor, 0 in the dark scenes. site.css fades the floor lines with it
function edges(f, v) {
  const c = document.createElement('canvas'), W = c.width = 12, H = c.height = 15, set = (x) => f.style.setProperty('--pale', x); let g, n = 0;
  const look = () => { try { g ??= c.getContext('2d', { willReadFrequently: true }); g.drawImage(v, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data; let sum = 0, k = 0; for (let y = 5; y < H; y++) for (const x of [0, W - 1]) { const i = (y * W + x) * 4; sum += d[i] + d[i + 1]; k += 2; } set(Math.max(0, Math.min(1, (sum / k - 205) / 25)).toFixed(2)); } catch { set(0); } };
  if (v.requestVideoFrameCallback) { const each = () => { if (n++ % 2 === 0 || v.paused) look(); v.requestVideoFrameCallback(each); }; v.requestVideoFrameCallback(each); } else v.addEventListener('timeupdate', look);
  v.addEventListener('ended', look);
}
if (!calm) addEventListener('scroll', soon, { passive: true });
document.addEventListener('visibilitychange', soon);
// a phone in Low Power Mode refuses to start films by itself: the first touch anywhere starts the one on screen
addEventListener('touchend', (ev) => {
  if (calm || ev.target.closest('.film')) return;
  for (const f of films) { const v = f.querySelector('video'), r = f.getBoundingClientRect(); if (f.dataset.play !== 'ask' && v.paused && !v.ended && f.classList.contains('big') && r.top < innerHeight * .6 && r.bottom > innerHeight * .4) { v.play().catch(() => {}); break; } }
}, { once: true, passive: true });
})();
