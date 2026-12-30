const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
// Row of buttons that shows one item at a time
function stepper(box, labels, show, start = 0) {
  box.innerHTML = labels.map((l) => `<button>${l}</button>`).join('');
  const bs = [...box.children],
    go = (i) => {
      bs.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      show(i);
    };
  bs.forEach((b, i) => (b.onclick = () => go(i)));
  go(start);
  return go;
}

const how = [
  [
    'Pick a focus',
    'setup',
    'Choose at least three areas you care about, such as vehicle health or driving behaviour. That is the whole setup.',
  ],
  ['Open AI mode', 'home', 'One swipe from the classic app. Answers sit on top and the question box waits below.'],
  ['Read the feed', 'feed', 'Your questions are already answered, with the worst problem first.'],
  [
    'Ask and check',
    'graph',
    'Name a vehicle, a metric and a time. The answer comes with its evidence, a thumb to rate it and the next question to ask.',
  ],
];
const goHow = stepper(
  $('#how'),
  how.map((h, i) => `${i + 1}<span>. ${h[0]}</span>`),
  (i) => {
    const [t, f, p] = how[i];
    const o = $('#howImg'),
      n = document.createElement('fleetly-app');
    n.className = 'ph';
    n.id = 'howImg';
    n.setAttribute('shot', f);
    n.setAttribute('aria-label', `Fleetly screen: ${t}`);
    o.replaceWith(n);
    $('#howT').textContent = t;
    $('#howP').textContent = p;
  },
);

const audit = [
  [
    'Six counts, no baseline',
    '21 moving. Is that good for a Tuesday? The screen never says what normal looks like.',
    'Match with the real world',
    3,
    'Compare every number with its usual value',
  ],
  [
    'Seven critical, but which seven?',
    'The chart shows proportion. The owner needs names, and has to leave the screen to find them.',
    'Visibility of system status',
    4,
    'Name the vehicles in the first line',
  ],
  [
    'Overdue looks like not due',
    'Eleven overdue services carry the same weight as 28 that can wait.',
    'Aesthetic and minimalist design',
    3,
    'Rank by severity',
  ],
  [
    '112 vehicles, one total',
    'The one truck that broke pattern is somewhere inside this number. Finding it is the owner’s job.',
    'Flexibility and efficiency of use',
    3,
    'Show the exception and quieten the rest',
  ],
  [
    'Five tabs, one decision',
    'Tracking is in one tab and insights in another. The owner has to remember one while reading the other.',
    'Recognition rather than recall',
    4,
    'Bring the evidence to the answer',
  ],
  [
    'Nothing to do next',
    'The chart shows the split, but it never suggests an action. That fits the replays, where checks ended without one.',
    'Help users recover from problems',
    3,
    'End every answer with a next step',
  ],
];
const old = $('#old');
const spotOn = (i) => {
  const r = old.firstElementChild.shadowRoot,
    b = r.querySelector('.cl .body'),
    t = r.querySelector(`[data-s="${i + 1}"]`);
  if (!t) return setTimeout(() => spotOn(i), 50);
  if (b.contains(t)) {
    b.scrollTop = 0;
    const k = old.clientWidth / 411;
    b.scrollTop = (t.getBoundingClientRect().top - b.getBoundingClientRect().top) / k - 150;
  }
  const e = t.getBoundingClientRect(),
    o = old.getBoundingClientRect();
  $('#spot').style.cssText =
    `left:${e.left - o.left - 5}px;top:${e.top - o.top - 5}px;width:${e.width + 6}px;height:${e.height + 8}px`;
  $('#spot').firstElementChild.textContent = i + 1;
};
let aud = 0;
old.firstElementChild.shadowRoot.querySelector('link').addEventListener('load', () => spotOn(aud));
addEventListener('resize', () => spotOn(aud));
const goAud = stepper(
  $('#audB'),
  audit.map((_, i) => i + 1),
  (i) => {
    const [t, p, h, s, f] = audit[i];
    aud = i;
    spotOn(i);
    $('#audT').innerHTML =
      `<h3>${t}</h3><p>${p}</p><p style="margin-top:14px;font-size:16px"><b>Heuristic:</b> ${h}<br><b>Severity:</b> ${s} of 4<br><b>Became:</b> ${f}</p>`;
  },
);

$('#baR').oninput = (e) => $('#ba').style.setProperty('--p', e.target.value + '%');

const tb =
    '<table style="font-size:15px;margin-top:8px"><tr><th>Date</th><th>km/L</th></tr><tr><td>Dec 01</td><td>0.0</td></tr><tr><td>Dec 02</td><td>4.0</td></tr><tr><td>Dec 03</td><td>6.0</td></tr><tr><td>Dec 04</td><td>4.0</td></tr></table>',
  v = '<b>GJ08AU0000 is 34% below fleet average this week.</b>';
const tr = [
  ['<b>GJ08: low.</b>', 'Fastest to read. Nobody knows how low, or why, so nobody acts.'],
  [v, 'Works for Sana. Imran has no way to check it, so Imran won’t use it.'],
  [
    v + '2 harsh-braking events flagged.<br><span style="color:#5b3df5;font-weight:600">Show the evidence</span>',
    'What shipped. Sana stops at the first line, Rahul reads the second, Imran taps the third.',
  ],
  [
    v + '2 harsh-braking events flagged.' + tb,
    'Proves itself, but pushes the next card off the screen. Test 3 checks whether that is worth it.',
  ],
  [tb, 'All proof, no verdict. This is the dashboard again.'],
];
const trade = () => {
  const [c, t] = tr[$('#trR').value];
  $('#trC').innerHTML = c;
  $('#trT').textContent = t;
};
$('#trR').oninput = trade;
trade();

// Users per group for a two-sided test of two proportions, 95% confidence, 80% power
function perGroup(a, b) {
  const m = (a + b) / 2;
  return Math.ceil(
    (1.96 * Math.sqrt(2 * m * (1 - m)) + 0.8416 * Math.sqrt(a * (1 - a) + b * (1 - b))) ** 2 / (a - b) ** 2,
  );
}
console.assert(
  perGroup(0.62, 0.72) === 346 && perGroup(0.55, 0.65) === 376 && perGroup(0.3, 0.22) === 471,
  'sample size formula',
);
const chip = (t, on) => `<span class="chip${on ? ' on' : ''}">${t}</span>`,
  WK = 120;
const ex = [
  {
    t: 'Is three focus areas the right minimum?',
    h: 'Because setup asks for a commitment before showing any value, we believe removing the minimum will get more owners to the feed.',
    a: [
      'A: pick at least three',
      `<b>What matters to you?</b><div>${chip('Vehicle health', 1)}${chip('Safety')}${chip('Driving')}${chip('Status')}${chip('Location')}</div><div>Select 2 more to continue</div><div class="cta" style="opacity:.45">Continue</div>`,
    ],
    b: [
      'B: no minimum',
      `<b>What matters to you?</b><div>${chip('Vehicle health', 1)}${chip('Safety')}${chip('Driving')}${chip('Status')}${chip('Location')}</div><div>You can change this later</div><div class="cta">Continue</div><div class="cta o">Skip for now</div>`,
    ],
    m: 'Setup completion rate',
    g: 'Relevance of the feed: cards expanded against cards dismissed',
    r: 'Drop the minimum if B completes more setups and its feed is no less relevant.',
    u: 'New users, split 50/50',
    p: [62, 72],
  },
  {
    t: 'Do people read the cards, or go straight to chat?',
    h: 'Because owners didn’t know what to ask, we believe opening on the feed will get more of them to a verdict within two turns than opening on chat.',
    a: [
      'A: open on chat, as briefed',
      `<b style="font-size:19px">What can I help you with?</b><div>${chip('Which truck uses most fuel?')}${chip('Any services overdue?')}</div><div class="mc">Ask Fleetly…</div>`,
    ],
    b: [
      'B: open on the feed',
      `<b>Fleet insights</b><div class="mc"><b>7 slipped to critical</b>Book them before trips</div><div class="mc"><b>GJ08 down 34%</b>Inspect injectors</div><div class="mc">Ask Fleetly…</div>`,
    ],
    m: 'Users who reach a verdict within two turns',
    g: 'Thumbs-down rate, by answer type',
    r: 'Keep the feed first only if it wins. Otherwise lead with chat.',
    u: 'All users, split 50/50',
    p: [55, 65],
  },
  {
    t: 'Does showing the source build trust?',
    h: 'Because three of nine people distrusted “AI numbers”, we believe showing evidence by default will mean fewer trips back to the classic app to verify.',
    a: [
      'A: evidence on tap, as shipped',
      `<b>GJ08AU0000 is 34% below fleet average.</b><div>2 harsh-braking events flagged.</div><div style="color:#5b3df5;font-weight:600">Show the evidence</div>`,
    ],
    b: [
      'B: two rows always visible',
      `<b>GJ08AU0000 is 34% below fleet average.</b><div>2 harsh-braking events flagged.</div><div class="mc">Dec 03, 6.0 km/L</div><div class="mc">Dec 04, 4.0 km/L</div><div style="color:#5b3df5;font-weight:600">See all rows</div>`,
    ],
    m: 'Swipe-back-to-verify rate. Lower is better',
    g: 'Time to answer',
    r: 'Show rows by default if fewer people swipe back and answers don’t get slower.',
    u: 'All users, split 50/50',
    p: [30, 22],
  },
  {
    t: 'Did Fleetly cause the fuel saving?',
    h: 'Because the 31% drop is a before-and-after figure, we believe fleets with Fleetly will cut fuel cost by at least 5 points more than fleets without it.',
    a: [
      'A: Fleet without AI mode',
      '<b>Track</b><div class="mc">55 moving, 45 idling</div><div class="mc">60 good, 38 warning</div><div class="mc">All vehicles (112)</div>',
    ],
    b: [
      'B: Fleet with Fleetly',
      '<b>Fleet insights</b><div class="mc"><b>GJ08 down 34%</b>Inspect injectors</div><div class="mc"><b>Idling up 12%</b>Re-route 4 vehicles</div>',
    ],
    m: 'Change in fuel cost per kilometre',
    g: 'Trips completed on time',
    r: 'Claim only the difference between the two groups. Offer Fleetly to group A afterwards.',
    u: 'Whole fleets, so drivers in one company never see two versions',
    fleet: 1,
  },
];
$('#exps').innerHTML = ex
  .map((e, i) => {
    const n = e.p && perGroup(e.p[0] / 100, e.p[1] / 100);
    return `<article class="exp"><header><div class="top"><h3>Test ${i + 1}. ${e.t}</h3><span class="as">Not run yet</span></div><p style="font-size:16px"><b>Hypothesis:</b> ${e.h}</p></header><div class="panel">${[e.a, e.b].map(([t, m]) => `<div class="vr"><b>${t}</b><div class="m">${m}</div></div>`).join('')}</div><dl><dt>Primary metric</dt><dd>${e.m}</dd><dt>Guardrail</dt><dd>${e.g}</dd><dt>Who is split</dt><dd>${e.u}</dd><dt>Decision rule</dt><dd>${e.r}</dd></dl><div class="plan">${(e.fleet
      ? [
          ['12 pts', 'assumed spread between fleets'],
          ['5 pts', 'smallest change worth detecting'],
          ['91', 'fleets in each group'],
          ['8 weeks', 'to match the first measurement'],
        ]
      : [
          [e.p[0] + '%', 'assumed baseline'],
          [e.p[1] + '%', 'target worth shipping'],
          [n, 'users in each group'],
          [Math.ceil((2 * n) / WK) + ' weeks', `at ${WK} eligible users a week`],
        ]
    )
      .map(([a, b]) => `<div><span class="num">${a}</span>${b}</div>`)
      .join('')}</div></article>`;
  })
  .join('');

const calc = () => {
  let a = +c1.value,
    d = +c2.value,
    b = a + d >= 99 ? a - d : a + d;
  o1.value = a + '%';
  o2.value = d + ' points';
  o3.value = c3.value;
  const n = perGroup(a / 100, b / 100);
  cn.textContent = n.toLocaleString('en-IN');
  const w = Math.ceil((2 * n) / c3.value);
  cw.textContent = `About ${w} week${w > 1 ? 's' : ''} to run, moving from ${a}% to ${b}%.`;
  return b;
};
[c1, c2, c3].forEach(
  (x) =>
    (x.oninput = () => {
      [...calcB.children].forEach((b) => b.setAttribute('aria-pressed', false));
      calc();
    }),
);
// Test 3 aims downward, so it is loaded as 22% to 30%: same gap, same sample size
stepper($('#calcB'), ['Test 1', 'Test 2', 'Test 3'], (i) => {
  const p = ex[i].p;
  c1.value = Math.min(...p);
  c2.value = Math.abs(p[1] - p[0]);
  calc();
});

const secs = $$('main>section'),
  names = {
    context: 'Context',
    cost: 'Cost of the hunt',
    audit: 'UX audit',
    research: 'Research',
    users: 'Users',
    market: 'Competitive audit',
    strategy: 'Strategy',
    priority: 'Prioritisation',
    model: 'Architecture',
    solution: 'Solution',
    tradeoff: 'Trade-off',
    flow: 'User flow',
    decisions: 'Design decisions',
    log: 'Logbook',
    evals: 'AI quality',
    experiments: 'Experiments',
    metrics: 'Success metrics',
    next: 'What’s next',
    reflection: 'Reflection',
  };
$('.idx').innerHTML = secs
  .map(
    (s) =>
      (s.previousElementSibling?.dataset.ch ? `<b>${s.previousElementSibling.dataset.ch}</b>` : '') +
      `<a href="#${s.id}">${names[s.id]}</a>`,
  )
  .join('');
const chaps = $$('.chap');
chaps.forEach((c) => (c.id = c.dataset.ch.toLowerCase()));
$('.jump').innerHTML = chaps.map((c) => `<a href="#${c.id}">${c.dataset.ch}</a>`).join('');
const mark = () => {
  let k = 0,
    h = 0;
  secs.forEach((s, i) => {
    if (s.getBoundingClientRect().top < 200) k = i;
  });
  chaps.forEach((c, i) => {
    if (c.getBoundingClientRect().top < 200) h = i;
  });
  $$('.idx a').forEach((a, i) => a.classList.toggle('on', i === k));
  $$('.jump a').forEach((a, i) => a.classList.toggle('on', i === h));
};
addEventListener('scroll', mark, { passive: true });
mark();

// The docked phone shows once the hero button has scrolled away
new IntersectionObserver(([e]) => $('#dock').classList.toggle('on', !e.isIntersecting)).observe($('#use'));
$('#share').onclick = async (e) => {
  const u = new URL('prototype.html', location.href).href;
  try {
    await navigator.clipboard.writeText(u);
    e.target.textContent = 'Link copied';
  } catch {
    prompt('Copy this link', u);
  }
  setTimeout(() => (e.target.textContent = 'Copy prototype link'), 2000);
};

// Mocks and their cards settle in once, the first time they scroll into view
if (window.gsap && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const io = new IntersectionObserver(
    (l) =>
      l.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        gsap.to(e.target.kids, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.09,
          clearProps: 'transform,opacity',
        });
      }),
    { threshold: 0.2 },
  );
  $$('.prob .panel,.desk,.mocks').forEach((p) => {
    if (p.getBoundingClientRect().top < innerHeight) return;
    p.kids = [...p.querySelectorAll('.hand,.pair,.desk .shell,.ui,.slots span,.ba,figure,.box')];
    gsap.set(p.kids, { y: 36, opacity: 0 });
    io.observe(p);
  });
}

// On a phone, wordy tables stack into labelled cards; tables of short values scroll sideways under a fixed first column
$$('.tw').forEach((w) => {
  const h = [...w.querySelectorAll('th')].map((t) => t.textContent),
    c = [...w.querySelectorAll('td')],
    short = h.length > 4 && c.every((d) => !d.cellIndex || d.textContent.length < 12);
  w.classList.add(short ? 'wide' : 'stack');
  c.forEach((d) => (d.dataset.l = h[d.cellIndex].replace(/^Why, and the principle.*/, 'Why')));
  if (short) {
    w.tabIndex = 0;
    w.setAttribute('role', 'region');
    w.setAttribute('aria-label', `${h[0]} table, scrolls sideways`);
  }
});

// Scroll-driven parts: key lines light up, and the user flow table plays out on a phone that stays put
if (window.gsap && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  $$('.big,.say').forEach(litUp);
  const tw = $('#flowT'),
    rows = [...tw.querySelectorAll('tr')].slice(1).map((r) => [...r.cells].map((c) => c.textContent)),
    dr = document.createElement('div');
  dr.className = 'drill';
  dr.id = 'drill';
  // one screen per moment: [from step position, shot]
  const at = [
    [0, 'classic'],
    [0.5, 'intro'],
    [1, 'setup'],
    [2, 'feed'],
    [3, 'home'],
    [4, 'load'],
    [4.4, 'table'],
    [4.72, 'graph'],
    [5, 'pinned'],
    [5.5, 'classic'],
  ];
  dr.innerHTML = `<div class="pinned"><ol class="fw">${rows.map(([a, b, c]) => `<li><b>${a}</b><div><div><p>${b}</p><span class="chip">${c}</span></div></div></li>`).join('')}</ol><div class="fp">${at.map(([, s]) => `<fleetly-app shot="${s}" aria-label="Fleetly screen, ${s}"></fleetly-app>`).join('')}</div></div>`;
  tw.before(dr);
  tw.classList.add('swap');
  const ap = [...dr.querySelectorAll('fleetly-app')],
    [, , su, , ho, lo] = ap,
    ask = 'How much refuelling was done for vehicle GJ08AU0000 in December',
    picks = ['Vehicle Health', 'Trips', 'Live Location'];
  lo.s.chat[0].q = ask;
  ap[3].s.pins = [];
  ap[3].view();
  let was = -1,
    n = -1,
    st = -1;
  drill(dr, [...dr.querySelectorAll('.fw li')], (q) => {
    const k = at.findLastIndex(([f]) => q >= f);
    if (k !== was) {
      was = k;
      ap.forEach((a, j) => {
        a.classList.toggle('at', j === k);
        a.classList.toggle('gone', j < k);
      });
    }
    const c = Math.min(3, (clamp01((q - 1.1) / 0.6) * 4) | 0);
    if (c !== n) {
      n = c;
      su.s.picks = picks.slice(0, c);
      su.view();
    }
    const l = Math.min(4, (clamp01((q - 4) / 0.38) * 5) | 0);
    if (l !== st) {
      st = l;
      lo.s.chat[0].step = l;
      lo.view();
    }
    const inp = ho.r.querySelector('input');
    if (inp) {
      const v = ask.slice(0, Math.round(clamp01((q - 3.12) / 0.66) * ask.length));
      if (inp.value !== v) {
        inp.value = v;
        inp.oninput?.();
        inp.scrollLeft = inp.scrollWidth;
      }
    }
  });
}

// tabs and sliders move as you scroll; the parts you can play with say so
scrollTabs($$('#how button'), goHow, $('#hw'));
scrollTabs($$('#audB button'), goAud, $('#audP'), { step: 0.26 });
sweep($('#baR'), $('#ba'), 88, 20);
sweep($('#trR'), $('#trW'), 0, 4);
invite($('#evi'));
