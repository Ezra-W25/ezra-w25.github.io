// The three sample jobs. One copy of the rules, used on the front page (repair only) and on play.html (all three).
// Markup: <div class="example" data-cases="0"> or data-cases="0 1 2"> with [data-slot] children; see render().
(() => {
'use strict';
const P = {
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  play: '<path d="M6 4.8a1.2 1.2 0 0 1 1.85-1l12 7.2a1.18 1.18 0 0 1 0 2l-12 7.2a1.2 1.2 0 0 1-1.85-1Z" fill="currentColor" stroke-width="1.2"/>',
  pause: '<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" fill="currentColor" stroke="none"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>', close: '<path d="m5 5 14 14M5 19 19 5"/>',
  car: '<path d="m4 10 2-5h12l2 5m-16 0h16q2 0 2 3v5H2v-5q0-3 2-3Zm0 8v2h2v-2m12 0v2h2v-2M5.5 14h2m9 0h2"/>',
  plane: '<path d="M21 3c-1.2-1.2-3.5-.1-4.5.9L12 8.4l-8-2-2 2 6.500 3.600-3.400 4-2.400-.300L1.500 17 5 19l2 3.500 1.300-1.200L8 19l4-3.400 3.600 6.500 2-2-2-8 4.500-4.500c1-1 2.100-3.400.900-4.600Z"/>',
  hat: '<path d="M3 16v-2a9 9 0 0 1 6-8m6 0a9 9 0 0 1 6 8v2M1.5 16h21v3.5h-21zM10 11 9 4h6l-1 7"/>',
  reset: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
  moto: '<circle cx="5" cy="16.5" r="3.5"/><circle cx="19" cy="16.5" r="3.5"/><path d="M5 16.5 9 10h6l4 6.500M9 10 7 8H4m11 2-1.500-4H17m-8 10h5l2-6"/>',
  truck: '<path d="m2 13 3-1 4-5h7l5 5 1 4h-3M2 13v3h2m5 0h6"/><circle cx="6.500" cy="16.500" r="2.600"/><circle cx="17" cy="16.500" r="2.600"/>',
  turbo: '<path d="M21 4h-9a8 8 0 1 0 8 8V9h1z"/><circle cx="12" cy="12" r="3"/>',
  bolt: '<path d="m12 2.500 8 4.700v9.600l-8 4.700-8-4.700V7.200z"/><circle cx="12" cy="12" r="3.400"/>',
  tool: '<path d="M19 3a6 6 0 0 0-8 7L3 18a2.200 2.200 0 1 0 3 3l8-8a6 6 0 0 0 7-8l-4 4-2-2z"/>',
  check: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m7.500 12 3 3 6-6"/>',
  phone: '<rect x="5" y="1.7" width="14" height="20.6" rx="3"/><path d="M10 18.500h4"/>',
  screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
  box: '<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12m9-5-9 5-9-5m4.500-2.500 9 5"/>',
  bell: '<path d="M6 17V10a6 6 0 0 1 12 0v7l2 2H4zM10 21.500h4"/>',
  bill: '<path d="M5 2h14v20l-3.500-2.500L12 22l-3.500-2.500L5 22zM9 8h6m-6 5h6"/>',
  file: '<path d="M5 2h10l5 5v15H5zm9 0v6h6M9 12h7m-7 4h6"/>',
  time: '<circle cx="12" cy="12" r="9.500"/><path d="M12 6v6l4 2"/>', done: '<path d="M5 12.500 10 17 20 7"/>',
  plus: '<path d="M5 12h14M12 5v14"/>', minus: '<path d="M5 12h14"/>',
};
const icon = (n) => '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round">' + P[n] + '</svg>';
window.ewIcon = icon;
document.querySelectorAll('[data-i]').forEach((e) => { e.innerHTML = icon(e.dataset.i); });

const cash = (n) => '$' + n.toLocaleString('en-US'), cap = (s) => s[0].toUpperCase() + s.slice(1);
const btn = (id, text, style = 'primary') => `<button type="button" class="button ${style}" data-do="${id}">${text}</button>`;
const panel = (ic, name, body, cls = '') => `<section class="panel ${cls}" aria-label="${name}"${cls === 'result' ? ' tabindex="-1"' : ''}><div class="panelhead">${icon(ic)}<strong>${name}</strong></div><div class="inside">${body}</div></section>`;
const badge = (text, kind) => `<p class="badge ${kind}">${icon(kind === 'good' ? 'done' : 'time')}<span>${text}</span></p>`;
const line = (ic, name, value) => `<div class="line"><span class="stamp">${icon(ic)}</span><div><b>${name}</b><span>${value}</span></div></div>`;
// the four places the answer will fill, without words
const soon = '<div class="soon" aria-hidden="true">' + ['tool', 'box', 'bill', 'bell'].map((n) => `<div><span class="stamp">${icon(n)}</span><i></i><i></i></div>`).join('') + '</div>';
// after a yes, one line joins the two screens: from the total to the answer. Only where they stand side by side (site.css)
const wire = '<div class="wire" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100C60 100 40 0 100 0"/></svg></div>';
const sum = (name, amount, id = '', yes = false) => `<div class="sum${yes ? ' yes' : ''}"><span>${yes ? icon('done') : ''}${name}</span><strong${id ? ` id="${id}"` : ''}>${cash(amount)}</strong></div>`;

// ---- approve a repair
const jobs = [
  { name: 'Front brakes', about: 'New pads and rotors, including labor', cost: 425 },
  { name: 'Cabin air filter', about: 'Filter and installation', cost: 48 },
];
const outcome = { // [brakes, filter]
  '1,0': { job: 'Replace the front brakes.', parts: 'Front pads and two rotors', when: 'Next visit', next: 'Ask about the filter.', why: 'One tap gives the mechanic a job list and a parts list. The filter stays off the bill, and the shop has a reminder to ask about it later.' },
  '0,1': { job: 'Replace the cabin air filter.', parts: 'One cabin air filter', when: 'Next visit', next: 'Ask about the brakes.', why: 'One tap gives the mechanic a job list and a parts list. The brakes stay off the bill, and the shop has a reminder to ask about them later.' },
  '1,1': { job: 'Replace the brakes and filter.', parts: 'Front pads, two rotors and a cabin air filter', when: 'Next step', next: 'Let the customer know when the car is ready.', why: 'One tap gives the mechanic one job list and one parts list for both repairs. The shop has a reminder to call when the car is ready.' },
  '0,0': { job: 'No work approved.', parts: 'None', when: 'Next visit', next: 'Ask about both repairs.', why: 'The mechanic knows not to start. Nothing goes on the bill, and the shop has a reminder to ask about both repairs later.' },
};
const repair = {
  title: 'Which repairs would you approve?', field: 'Car repair',
  intro: 'The shop needs your permission to start. Choose the repairs you want, then see what the mechanic receives. This example uses made-up details.',
  test: 'I’d compare before and after. How long does it take to get an answer? How many calls does the shop make per job?',
  start: () => ({ pick: [1, 0], done: false }),
  view(s) {
    const total = jobs.reduce((t, j, i) => t + s.pick[i] * j.cost, 0), o = outcome[s.pick.join()];
    const rows = jobs.map((j, i) => `<label class="choice${s.done ? ' locked' : ''}"><input type="checkbox" autocomplete="off" data-pick="${i}" ${s.pick[i] ? 'checked' : ''} ${s.done ? 'disabled' : ''}><span><b>${j.name}</b><small>${j.about}</small></span><b>${s.done && !s.pick[i] ? '<em>Skipped</em>' : cash(j.cost)}</b></label>`).join('');
    const left = `<fieldset><legend class="sr">Repairs to approve</legend>${rows}</fieldset>` + sum(s.done ? 'You approved' : 'Your total today', total, '', s.done && total > 0) +
      (s.done ? btn('change', 'Change my choice', 'plain') : btn('approve', total ? `Approve ${cash(total)} in this demo` : 'Skip both for now'));
    const right = s.done
      ? badge(total ? 'The customer answered' : 'The customer skipped both', total ? 'good' : 'wait') + line('tool', 'Today’s job', o.job) + line('box', 'Parts needed', o.parts) + line('bill', 'Approved total', cash(total)) + line('bell', o.when, o.next)
      : '<div class="state">' + badge('Waiting for the customer', 'wait') + '<p class="idle">No work approved yet.</p></div>' + soon;
    return { left: panel('phone', 'What the customer sees', left, 'phone'), right: panel('screen', 'What the mechanic sees', right, 'result'), why: s.done ? o.why : '', done: s.done, joined: s.done && total > 0,
      say: s.done ? `The mechanic now sees: ${o.job} Parts needed: ${o.parts}. Approved total: ${cash(total)}. ${o.when}: ${o.next}` : `Your total today is ${cash(total)}.` };
  },
  act(s, a) { if (a === 'approve') s.done = true; if (a === 'change') s.done = false; },
};

// ---- check a number
const number = {
  title: 'Two forms disagree. Which number is right?', field: 'Aircraft repair',
  intro: 'Two forms list different serial numbers for the same aircraft display. One says 4728. The other says 4782. Check the label on the display before copying either number.',
  test: 'I’d compare before and after. How often does someone have to correct an equipment number after a price goes out?',
  start: () => ({ label: false, answer: '' }),
  view(s) {
    const yes = s.answer === 'use', ask = s.answer === 'ask';
    let left = '<div class="record"><span>Equipment list</span><b>47<mark>28</mark></b></div><div class="record"><span>Repair form</span><b>47<mark>82</mark></b></div>';
    if (s.label) left += '<div class="tag"><small>Label on the display</small><b>Serial number 4728</b></div>';
    left += s.answer ? btn('again', 'Try again', 'plain') : s.label ? btn('use', 'Use 4728') + btn('ask', 'Ask a mechanic to check', 'plain') : btn('label', 'Show the equipment label');
    const right = badge(yes ? 'Number confirmed' : ask ? 'A mechanic is checking' : 'Numbers don’t match', yes ? 'good' : 'wait') +
      line('file', 'Estimate', yes ? 'Serial number 4728' : 'Serial number left blank') + line('box', 'Parts request', yes ? 'Serial number 4728' : 'Serial number left blank') +
      line('check', 'Record notes', yes ? 'The repair form originally said 4782.' : ask ? 'Two forms disagree: 4728 and 4782. Waiting for a mechanic.' : 'Two forms disagree: 4728 and 4782.');
    const why = yes ? 'The estimate and parts request now show 4728. The records keep a note that the repair form originally said 4782.' : ask ? 'The mechanic has been asked to check the number. It stays blank until someone confirms it.' : '';
    return { left: panel('file', 'What the records say', left, 'sheet'), right: panel('screen', 'What the shop sees', right, 'result'), why, done: !!s.answer,
      say: why || (s.label ? 'The label on the display says serial number 4728. Choose what to do.' : 'Numbers don’t match. Leave the number blank on the estimate and parts request.') };
  },
  act(s, a) { if (a === 'label') s.label = true; if (a === 'use' || a === 'ask') s.answer = a; if (a === 'again') { s.label = false; s.answer = ''; } },
};

// ---- price extra work
const FEET = 80, RATE = 32, BASE = FEET * RATE;
const extra = {
  title: 'The customer wants extra work. Who updates the bill?', field: 'Construction',
  intro: 'The crew is digging an 80-foot trench for $2,560. The customer wants 20 more feet. At $32 per foot, that adds $640. The crew still has instructions to dig 80 feet.',
  test: 'I’d compare before and after. Did every change the customer approved make it onto the final bill?',
  start: () => ({ feet: 20, step: 'draft' }),
  view(s) {
    const add = s.feet * RATE, all = BASE + add, yes = s.step === 'yes', no = s.step === 'no', wait = s.step === 'wait';
    const deal = sum(`${s.feet} extra feet`, add).replace('<strong>', '<strong>+') + sum('New total', all);
    let left;
    if (s.step === 'draft') left = `<p class="note">How much longer should the trench be?</p><div class="counter"><button type="button" data-do="less" aria-label="Remove 5 feet" ${s.feet <= 5 ? 'disabled' : ''}>${icon('minus')}</button><b>${s.feet} extra feet</b><button type="button" data-do="more" aria-label="Add 5 feet" ${s.feet >= 60 ? 'disabled' : ''}>${icon('plus')}</button></div>` + deal + btn('price', 'Show the customer the price');
    else if (wait) left = `<p class="note"><span><span class="nb">${s.feet} extra feet ·</span> <span class="nb">${cash(add)} more ·</span> <span class="nb">New total ${cash(all)}</span></span></p>` + btn('yes', `Approve the extra ${cash(add)}`) + btn('no', 'Keep the original job', 'plain');
    else left = `<p class="note">${yes ? `You approved ${s.feet} extra feet for ${cash(add)}.` : 'You kept the original job.'}</p>` + sum('Your total', yes ? all : BASE, '', yes) + btn('again', 'Try a different length', 'plain');
    const right = badge(yes ? 'The customer approved it' : no ? 'The customer said no' : wait ? 'Waiting for the customer' : 'Original job', yes ? 'good' : 'wait') +
      line('hat', 'The crew’s instructions', `Dig ${yes ? FEET + s.feet : FEET} feet.`) + line('bill', 'Draft bill', cash(yes ? all : BASE)) +
      line('check', 'Job record', yes ? `The customer approved the extra ${s.feet} feet.` : no ? 'The customer turned down the extra work.' : wait ? `Keep the original ${FEET} feet and ${cash(BASE)} for now.` : 'No changes yet.');
    const why = yes ? `The crew now sees ${FEET + s.feet} feet. The draft bill changes to ${cash(all)}. The job record shows that the customer approved the extra ${s.feet} feet.` : no ? `The crew still sees ${FEET} feet. The bill stays at ${cash(BASE)}. The job record shows that the customer turned down the extra work.` : '';
    return { left: panel('phone', 'What the customer sees', left, 'phone'), right: panel('screen', 'What the crew and office see', right, 'result'), why, done: yes || no, joined: yes,
      say: why || (wait ? `Waiting for the customer. Keep the original ${FEET} feet and ${cash(BASE)} for now.` : `${s.feet} extra feet. ${cash(add)} more. New total ${cash(all)}.`) };
  },
  act(s, a) { if (a === 'less' || a === 'more') s.feet = Math.max(5, Math.min(60, s.feet + (a === 'less' ? -5 : 5))); if (a === 'price') s.step = 'wait'; if (a === 'yes' || a === 'no') s.step = a; if (a === 'again') s.step = 'draft'; },
};

const cases = [repair, number, extra];
function mount(root) {
  const slot = (n) => root.querySelector(`[data-slot=${n}]`), put = (n, v) => { const e = slot(n); if (e) e.textContent = v; };
  const station = slot('station'), state = cases.map((c) => c.start()); let now = 0, locked = 0, settled = 0;
  function render(speak, focus) {
    const v = cases[now].view(state[now]);
    station.innerHTML = v.left + v.right + (v.joined ? wire : ''); put('why', v.why); root.classList.toggle('done', v.done);
    if (speak) put('notice', v.say);
    if (focus) (station.querySelector(focus) || station.querySelector('.button'))?.focus({ preventScroll: true });
    return v;
  }
  function choose(n, speak = true) {
    now = n; const c = cases[n];
    put('title', c.title); put('intro', c.intro); put('test', c.test); put('field', c.field);
    document.querySelectorAll('.switches [data-case]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.case === n)));
    root.querySelectorAll('[data-for]').forEach((e) => { e.hidden = +e.dataset.for !== n; });
    render(false); if (speak) put('notice', c.field + '. ' + c.title);
  }
  function restart() { state[now] = cases[now].start(); render(false); put('notice', 'Started over.'); }
  const bar = () => (document.querySelector('.bar')?.offsetHeight || 0) + 8, glide = (by) => { if (Math.abs(by) > 3) scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  // whoever goes back to choosing sees the question and every choice again
  const again = () => { const q = root.closest('section').querySelector('.ask').getBoundingClientRect(), c = station.firstElementChild.getBoundingClientRect(); if (q.top < bar() || c.bottom > innerHeight) glide(q.top - bar()); };
  let finger = false; // iPads count every tap as a first one
  root.addEventListener('pointerdown', (e) => { finger = e.pointerType === 'touch'; }, true);
  // the next step slides to where the finger just was: the second half of a double tap must not follow it
  root.addEventListener('click', (e) => { if (e.detail && performance.now() < settled && e.target.closest('.after a')) e.preventDefault(); }, true);
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-do]'); if (!b || b.disabled || !station.contains(b)) return;
    if (performance.now() < locked && (e.detail > 1 || finger) && !/^(less|more)$/.test(b.dataset.do)) return; // the second half of a double tap must not undo the first
    const a = b.dataset.do, was = root.classList.contains('done'); cases[now].act(state[now], a); locked = performance.now() + 500;
    const v = render(true, a === 'change' ? '[data-pick]' : `[data-do="${a}"]:not(:disabled)`);
    if (!v.done) { if (was) again(); return; }
    settled = performance.now() + 900;
    const shop = station.querySelector('.result'); if (e.isTrusted && !e.detail) shop.focus({ preventScroll: true }); // by keyboard: on to the answer, so a second Enter does not take it back
    // the whole answer comes into view, with the words and the next step under it. Its own top never goes under the bar; in a very low window it starts right there
    if (innerHeight <= 500) return glide(shop.querySelector('.badge').getBoundingClientRect().top - bar());
    const r = shop.getBoundingClientRect(), top = matchMedia('(max-width:740px)').matches ? r.top : Math.min(station.firstElementChild.getBoundingClientRect().top, r.top);
    glide(Math.max(0, Math.min(slot('why').parentElement.getBoundingClientRect().bottom + 16 - innerHeight, top - bar())));
  });
  root.addEventListener('keydown', (e) => { if (e.repeat && e.key === 'Enter' && e.target.closest('[data-do]') && !/^(less|more)$/.test(e.target.closest('[data-do]').dataset.do)) e.preventDefault(); }); // a held Enter must not answer twice
  root.addEventListener('change', (e) => { const i = e.target.dataset?.pick; if (i === undefined) return; state[0].pick[i] = e.target.checked ? 1 : 0; render(true, `[data-pick="${i}"]`); });
  root.querySelector('[data-restart]')?.addEventListener('click', () => { restart(); again(); });
  choose(0, false); root.classList.add('live');
  return { choose, restart, station, get now() { return now; }, root };
}
const el = document.querySelector('.example'); if (el) window.ewExample = mount(el);

// the menu on phones
const menu = document.getElementById('menu'), nav = document.getElementById('nav');
if (menu && nav) {
  const open = (on) => { menu.setAttribute('aria-expanded', String(on)); nav.classList.toggle('open', on); menu.innerHTML = icon(on ? 'close' : 'menu'); };
  menu.onclick = () => open(!nav.classList.contains('open'));
  document.addEventListener('click', (e) => { if (!e.composedPath().includes(menu)) open(false); });
  nav.addEventListener('focusout', (e) => { if (e.relatedTarget && e.relatedTarget !== menu && !nav.contains(e.relatedTarget)) open(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { open(false); menu.focus(); } });
}
})();
