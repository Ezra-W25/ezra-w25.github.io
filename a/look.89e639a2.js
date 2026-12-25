// Movement for the sample job, the larger view of a sample screen, and the motorcycle that comes apart. The page is complete and right without this file.
(() => {
'use strict';
const calm = matchMedia('(prefers-reduced-motion:reduce)'), phone = matchMedia('(max-width:740px)'), root = document.querySelector('.example'), station = root?.querySelector('.station');

// ---- one tap: the amount leaves the customer's phone, draws the line between the two screens and lands on the shop's. Over in less than a second
if (station && Element.prototype.animate) {
  const EASE = 'cubic-bezier(.2,.8,.2,1)';
  let from = null, chip = null, ghost = null;
  const clear = () => { chip?.remove(); ghost?.remove(); chip = ghost = null; };
  const spot = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + scrollX + r.width / 2, y: r.top + scrollY + r.height / 2, l: r.left + scrollX, w: r.width }; }, value = (row) => row.querySelector('.stamp+div>span');
  // a curve through four points, cut into short pieces
  const curve = (a, b, c, d) => Array.from({ length: 24 }, (_, i) => { const t = (i + 1) / 24, u = 1 - t; return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
  // before the page redraws both screens: what stands on the shop's? (window, capture: ahead of the example's own listener)
  addEventListener('click', (e) => {
    from = null; const b = e.target.closest?.('[data-do]'); if (!b || !station.contains(b)) return clear();
    if (calm.matches) return;
    const wait = station.querySelector('.soon');
    from = { node: station.firstChild, rows: !!station.querySelector('.line') };
    if (wait?.offsetWidth) { const r = wait.getBoundingClientRect(), p = wait.closest('.panel'), q = p.getBoundingClientRect(); from.wait = [wait, r.left - q.left - p.clientLeft, r.top - q.top - p.clientTop, r.width, r.height]; }
  }, true);
  // after it: every word is in place already, only its arrival is shown
  root.addEventListener('click', () => {
    const f = from; from = null; if (!f || f.node === station.firstChild) return; // the second half of a double click changed nothing: the amount flies on
    clear(); if (!root.classList.contains('done')) return;
    const shop = station.querySelector('.result'), rows = [...shop.querySelectorAll('.line')], good = shop.querySelector('.badge.good'), wire = station.querySelector('.wire'), total = station.querySelector('.sum.yes strong');
    const show = (e, delay, start, ms) => e?.animate([{ opacity: 0, transform: start }, { opacity: 1, transform: 'none' }], { duration: ms, delay, easing: EASE, fill: 'backwards' });
    station.querySelector('.panel:not(.result) .button')?.animate([{ transform: 'scale(.97)' }, { transform: 'none' }], { duration: 160, easing: EASE });
    show(station.querySelector('.sum.yes svg'), 60, 'scale(.3)', 260);
    // the way the amount takes: out of the phone, along the line, past the badge, down to the row that shows it. On a phone straight down
    const row = good && total && rows.find((r) => value(r).textContent === total.textContent);
    let badge = 100, land = 0;
    if (row) {
      const word = value(row), text = document.createRange(); text.selectNodeContents(word);
      const a = spot(total), b = spot(text), g = spot(good), joined = wire?.offsetWidth ? spot(wire) : null, way = [[a.x, a.y]];
      if (joined) { const l = joined.l, r = l + joined.w, d = r - l; way.push([l, a.y], ...curve([l, a.y], [l + d * .6, a.y], [l + d * .4, g.y], [r, g.y]), ...curve([r, g.y], [r + (b.x - r) * .55, g.y], [b.x, g.y + (b.y - g.y) * .3], [b.x, b.y])); }
      else way.push([b.x, b.y]);
      const far = [0]; for (let i = 1; i < way.length; i++) far.push(far[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]));
      const all = far[far.length - 1], at = (p) => { const s = p * all; let i = 1; while (i < far.length - 1 && far[i] < s) i++; const k = Math.min(1, (s - far[i - 1]) / (far[i] - far[i - 1] || 1)); return [0, 1].map((n) => way[i - 1][n] + (way[i][n] - way[i - 1][n]) * k); };
      const steps = 30, places = Array.from({ length: steps + 1 }, (_, i) => { const p = i / steps; return at(p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p)); });
      land = joined ? 620 : 520;
      const c = chip = document.createElement('div'); c.className = 'order'; c.textContent = word.textContent; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
      // it starts as large as the total and ends as large as the number it turns into
      const w = c.offsetWidth / 2, h = c.offsetHeight / 2, size = (e) => parseFloat(getComputedStyle(e).fontSize), s0 = size(total) / size(c), s1 = size(word) / size(c), swap = { duration: 120, delay: land - 10 };
      c.animate(places.map(([x, y], i) => ({ transform: `translate(${x - w}px,${y - h}px) scale(${s0 + (s1 - s0) * (i / steps) ** 3})` })), { duration: land, fill: 'forwards' });
      c.animate([{ opacity: 1 }, { opacity: 0 }], { ...swap, fill: 'forwards' }).onfinish = () => c.remove();
      word.animate([{ opacity: 0 }, { opacity: 1 }], { ...swap, fill: 'backwards' });
      if (joined) { // the line grows behind it: two moves that cancel out uncover it from left to right
        const open = places.map(([x]) => Math.max(0, Math.min(1, (x - joined.l) / joined.w)) * 100 - 100), move = (e, s) => e.animate(open.map((x) => ({ transform: `translateX(${s * x}%)` })), { duration: land, fill: 'backwards' });
        move(wire, 1); move(wire.firstChild, -1);
        badge = land * places.findIndex(([x]) => x >= joined.l + joined.w) / steps;
      }
    }
    show(shop.querySelector('.badge'), badge, 'scale(.9)', 220);
    const first = badge + 60, gap = land ? (land - first) / Math.max(1, rows.indexOf(row)) * .85 : 70;
    rows.forEach((r, i) => { if (!f.rows) show(r, first + i * gap, 'translateY(8px)', 220); else if (r !== row) show(value(r), first + i * gap, 'translateY(8px)', 220); }); // rows that were there already only change their answer
    show(root.querySelector('.after'), Math.min(780, first + (rows.length - 1) * gap + 110), 'none', 200); // what it all means comes last
    // the empty places stay until the answers take them
    if (f.wait) {
      const [g, l, t, w, h] = f.wait; ghost = g; g.classList.add('ghost'); g.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px`; shop.append(g);
      const fades = [...g.children].map((r, i) => r.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, delay: first + i * gap, fill: 'forwards' }));
      fades[fades.length - 1].onfinish = () => g.remove();
    }
  });
}

// ---- a sample screen, larger. Without this script the link opens the picture itself
const links = [...document.querySelectorAll('a.see')];
if (links.length && window.HTMLDialogElement?.prototype.showModal) {
  const box = document.createElement('dialog'); box.innerHTML = '<div class="shut"><button type="button" class="button primary">Close</button></div><div class="pane" tabindex="0"><img alt=""></div>'; document.body.append(box);
  const img = box.querySelector('img'), pane = box.querySelector('.pane'), page = document.documentElement;
  // on a phone the picture is wider than the window: its right side fades, and it moves a little once, so a finger knows it can be moved
  const more = () => box.classList.toggle('more', pane.scrollWidth > pane.clientWidth + 8 && pane.scrollLeft < 8);
  img.onload = () => { more(); if (box.classList.contains('more') && !calm.matches) img.animate?.([{ transform: 'none' }, { transform: 'translateX(-56px)' }, { transform: 'none' }], { duration: 1300, delay: 350, easing: 'ease-in-out' }); };
  pane.addEventListener('scroll', more, { passive: true }); pane.addEventListener('pointerdown', () => img.getAnimations?.().forEach((x) => x.cancel()));
  box.querySelector('button').onclick = () => box.close(); box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => { page.style.overflow = page.style.paddingRight = ''; });
  for (const a of links) {
    const pic = a.closest('figure').querySelector('picture'), one = pic.querySelector('img');
    const open = (e) => { e.preventDefault(); img.src = a.href; img.alt = one.alt; box.setAttribute('aria-label', one.alt); page.style.paddingRight = innerWidth - page.clientWidth + 'px'; page.style.overflow = 'hidden'; box.showModal(); pane.scrollTop = pane.scrollLeft = 0; };
    a.addEventListener('click', (e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey) open(e); }); pic.addEventListener('click', open);
  }
}

// ---- the motorcycle comes apart and goes back together, once, when most of it is in view. The clip starts and ends on the still picture under it
const moto = document.querySelector('[data-clip]');
if (moto && window.IntersectionObserver && !calm.matches && !navigator.connection?.saveData) {
  let v = null, over = false;
  const end = () => { over = true; near.disconnect(); seen.disconnect(); if (v) { v.classList.remove('on'); const old = v; v = null; setTimeout(() => { old.remove(); URL.revokeObjectURL(old.src); }, 400); } };
  const near = new IntersectionObserver(async (s) => {
    if (over || v || !s.some((e) => e.isIntersecting)) return;
    near.disconnect();
    // the whole clip first, then the movement: on a slow line it would stop halfway
    let src = moto.dataset.clip; try { const r = await fetch(src); if (r.ok) src = URL.createObjectURL(await r.blob()); } catch {}
    v = document.createElement('video'); v.muted = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.preload = 'auto';
    v.addEventListener('playing', () => v?.classList.add('on')); v.addEventListener('ended', end); v.addEventListener('error', end);
    v.src = src; moto.append(v); seen.observe(moto);
  }, { rootMargin: '100% 0px' });
  const seen = new IntersectionObserver((s) => {
    if (over || !v) return;
    if (s[s.length - 1].intersectionRatio >= .6) { if (v.paused) v.play().catch((e) => { if (e.name !== 'AbortError') end(); }); } // refused: the still picture stays
    else if (!v.currentTime) v.pause(); // it had not begun: wait for the next time
  }, { threshold: [0, .6] });
  near.observe(moto);
}
})();
