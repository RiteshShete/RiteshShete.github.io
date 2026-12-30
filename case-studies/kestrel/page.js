const how = [
  ['Arrive', 'net', 'Five plants on one map. The one in trouble is the biggest thing on it.'],
  ['Notice', 'plant', 'The plant is drawn as it stands. Seven vehicles are queued at Paint.'],
  ['Open', 'open', 'Tap 61%. The table narrows to the vehicles it counts, and the chart says why.'],
  ['Trace', 'gap', 'Open one vehicle. Twenty-five stations, and one scan is missing.'],
  ['Act', 'save', 'Bookmark the report. It becomes a KPI on the dashboard, so tomorrow starts there.'],
];
const goHow = stepper(
  $('#how'),
  how.map((h, i) => `${i + 1}<span>. ${h[0]}</span>`),
  (i) => {
    const o = $('#howApp'),
      n = document.createElement('kestrel-app');
    n.id = 'howApp';
    if (innerWidth > 760) n.setAttribute('wide', '');
    $('#howGo').dataset.shot = how[i][1];
    n.setAttribute('shot', how[i][1]);
    n.setAttribute('aria-label', `Kestrel screen: ${how[i][0]}`);
    o.replaceWith(n);
    $('#howT').textContent = how[i][0];
    $('#howP').textContent = how[i][2];
    if (gs)
      gs.fromTo(
        [$('#howT'), $('#howP')],
        { x: 14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.35, stagger: 0.05, overwrite: true },
      );
  },
);

const box = [
  [
    'Problems are places',
    'Floor',
    '“Paint is backed up. Frame is starved.” Nobody ever said that WIP had passed a threshold.',
    'The main screen had to be the plant itself, drawn as it stands.',
  ],
  [
    'Private spreadsheets',
    'Floor',
    'Almost every team kept a sheet of its own to fill a gap in the official systems.',
    'Each sheet was a module we were missing. They became the backlog.',
  ],
  [
    'Location, please',
    'Floor',
    'The thing people most wanted to know was where a part was. It was also what the old systems recorded worst.',
    'A part is stored as a scan with a location, everywhere in the product.',
  ],
  [
    'Which of the five?',
    'Office',
    'Leaders never asked how one plant was doing. They asked which of the five needed them today.',
    'The first screen compares. It’s a map with one loud pin, not a dashboard.',
  ],
  [
    'Show me the list',
    'Office',
    'Every escalation, from every level, ended in the same request.',
    'Every number opens into its records, and every table exports.',
  ],
  [
    'Why, not how much',
    'Office',
    'Adherence was reported as a percentage. Every conversation about it was about causes.',
    'Causes come ranked, with the owner’s name on each one.',
  ],
];
const goBox = stepper(
  $('#boxes'),
  box.map((b) => `<span>${b[0]}</span><small>${b[1]}</small>`),
  (i) => {
    $('#open').innerHTML =
      `<div><h3>What I heard</h3><p style="margin-top:8px">${box[i][2]}</p></div><div><h3>What it became</h3><p style="margin-top:8px">${box[i][3]}</p></div>`;
    if (gs) gs.from('#open>*', { y: -16, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'power3.out' });
  },
);

const role = [
  [
    'I don’t need five dashboards. I need to know which one to worry about today.',
    'Compares plants on last night’s figures, already interpreted by someone else.',
    'A map, not a dashboard. And the same drill-down as everyone, so any claim can be checked in three clicks.',
    'net',
  ],
  [
    'Tell me where it’s stuck. I already know what to do about it.',
    'Finds a bottleneck by phoning the shops one by one.',
    'A live plan of the plant. Every count on it opens the vehicles behind it.',
    'plant',
  ],
  [
    'When the sequence breaks, the first question is whose fault it was. I want that answered before it’s asked.',
    'Gets a percentage with no cause attached, and defends it without evidence.',
    'Causes, already ranked, with planned and actual times side by side.',
    'open',
  ],
  [
    'I don’t need the summary. I need the list of vehicles that won’t have parts on Thursday.',
    'Rebuilds the same shortage list by hand every morning.',
    'Two questions kept apart, will we have it and will we need it, for the next nine days. Exportable.',
    'parts',
  ],
];
const fl = $$('#floors button'),
  up = (i) => {
    fl.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    $('.lift').style.transform = `translateY(${fl[i].offsetTop - fl[0].offsetTop}px)`;
    const [q, f, r, s] = role[i];
    $('#who').innerHTML =
      `<div><q>${q}</q><dl><div><dt>In the way</dt><dd>${f}</dd></div><div><dt>What I designed</dt><dd>${r}</dd></div></dl></div><kestrel-app ${innerWidth > 1000 ? 'wide' : ''} shot="${s}" aria-label="The screen this person lands on"></kestrel-app>`;
    if (gs)
      gs.from('#who q,#who dl>div,#who kestrel-app', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
      });
  };
fl.forEach((b, i) => (b.onclick = () => up(i)));
up(0);
addEventListener('resize', () => {
  const i = fl.findIndex((b) => b.ariaPressed === 'true');
  $('.lift').style.transform = `translateY(${fl[i].offsetTop - fl[0].offsetTop}px)`;
});

// Find the shop holding the line: the stuck shop has the longest wait, in the table and on the plan
const SH = ['Stores', 'Frame', 'Paint', 'Trim', 'Engine', 'Axle', 'Chassis', 'Dispatch'];
let mode = 0,
  hot = 0,
  t0 = 0,
  won = 0;
const best = [0, 0];
const deal = () => {
  const old = hot;
  while (hot === old) hot = (Math.random() * 8) | 0;
  const n = SH.map((_, i) => (i === hot ? 7 : (1 + Math.random() * 4) | 0)),
    w = SH.map((_, i) => (i === hot ? 185 : (10 + Math.random() * 80) | 0)),
    h = (m) => `${(m / 60) | 0} h ${String(m % 60).padStart(2, '0')}`;
  won = 0;
  $('#gQ').innerHTML = '<b>Which shop is holding the line?</b> It has the longest wait.';
  $('#game').innerHTML =
    `<div class="uih"><b>${mode ? 'Plant map' : 'Shop status'}</b><span>Live, 8 shops</span></div>` +
    (mode
      ? `<div class="gmap">${SH.map((s, i) => (i === 4 ? '<div class="way"></div>' : '') + `<button type="button" data-s="${i}" class="${i === hot ? 'hot' : ''}">${s}<span>${'<i></i>'.repeat(n[i])}</span></button>`).join('')}</div>`
      : `<table><tr><th>Shop</th><th>WIP</th><th>Buffer</th><th>Longest wait</th><th></th></tr>${SH.map((s, i) => `<tr data-s="${i}"><td>${s}</td><td>${n[i]}</td><td>${1 + ((i * 7 + hot) % 5)} h</td><td>${h(w[i])}</td><td><button type="button" class="btn" style="min-height:34px;padding:3px 12px;font-size:15px" aria-label="Pick ${s}">Pick</button></td></tr>`).join('')}</table>`) +
    cover(mode ? 'Now on the plan' : 'First, in a table', 'Eight shops, one is stuck. Tap it as soon as you see it.');
  t0 = 0;
};
const tell = (x) =>
  ($('#gS').innerHTML =
    `<span>${x}</span>${won ? `<button type="button" class="btn k" id="other">Try the ${mode ? 'table' : 'plan'}</button>` : ''}`);
const GM = stepper($('#gB'), ['As a table', 'As a plan'], (i) => {
  mode = i;
  deal();
  tell(
    best[0] || best[1]
      ? `Table: ${best[0] ? best[0].toFixed(1) + ' s' : 'not tried'}. Plan: ${best[1] ? best[1].toFixed(1) + ' s' : 'not tried'}.`
      : 'The clock starts when you press Start.',
  );
});
$('#gS').onclick = (e) => {
  if (e.target.id === 'other') GM(mode ? 0 : 1);
};
$('#game').onclick = (e) => {
  if (e.target.closest('[data-start]')) {
    $('#game .gcov').remove();
    t0 = performance.now();
    return tell('The clock is running.');
  }
  const s = e.target.closest('[data-s]');
  if (!s || !t0) return;
  if (+s.dataset.s !== hot) return tell('Not that one. Keep looking.');
  best[mode] = (performance.now() - t0) / 1000;
  t0 = 0;
  won = 1;
  s.classList.add('found1');
  tell(
    best[0] && best[1]
      ? `Table: ${best[0].toFixed(1)} s. Plan: ${best[1].toFixed(1)} s. ${best[1] < best[0] ? 'You found it faster on the plan.' : 'The table won this time.'}`
      : `Found it in ${best[mode].toFixed(1)} s.`,
  );
};

// one layout: the same three layers wherever the data comes from. Where 1, 2 and 3 sit, in percent of the screen
const LM = [
    ['Plan vs Actual', 'pva', [18, 24], [62, 38], [50, 80]],
    ['Sequence Adherence', 'shop', [18, 28], [62, 38], [50, 88]],
    ['Part Shortage', 'short', [18, 24], [62, 38], [50, 80]],
    ['Material Overview', 'mat', [66, 24], [22, 46], [50, 84]],
  ],
  lay = $('#rep');
lay.innerHTML =
  LM.map((m) => `<kestrel-app wide shot="${m[1]}" aria-label="${m[0]} report"></kestrel-app>`).join('') +
  '<i>1</i><i>2</i><i>3</i>';
const goLay = stepper(
  $('#lB'),
  LM.map((m) => m[0]),
  (i) => {
    [...lay.querySelectorAll('kestrel-app')].forEach((a, j) => a.classList.toggle('at', i === j));
    [...lay.querySelectorAll('i')].forEach((b, j) => {
      [b.style.left, b.style.top] = LM[i][j + 2].map((x) => x + '%');
    });
  },
);

// every report as a picture that opens the live one
screens('kestrel-app', [
  ['pva', 'Plan vs Actual'],
  ['seqs', 'All Plants Sequence'],
  ['shop', 'Sequence Adherence'],
  ['asn', 'ASN Report'],
  ['shift', 'Shift-wise Report'],
  ['tat', 'Vehicle TAT'],
  ['gap', 'Part Genealogy'],
  ['parts', 'Part Shortage'],
  ['short', 'Part Shortage Summary'],
  ['mat', 'Material Overview'],
  ['fcst', 'Material Forecasting'],
  ['covs', 'All Plants Coverage'],
  ['cov', 'Coverage Report'],
  ['adop', 'Adoption Report'],
  ['ado', 'Coverage and Adoption'],
]);

const AG = ['Frame', 'Engine', 'Rear axle', 'Front axle', 'Cab', 'Misc'],
  bad = [[1], [1], [], [1, 4], [1], [1], [], [1], [1, 2], [1], [1], []];
const goAgg = stepper(
  $('#cB'),
  ['Six columns', 'One chain'],
  (i) => {
    $('#agg').innerHTML =
      `<div class="uic"><div class="uih"><b>Vehicle readiness</b><span>Line 2, next 12 vehicles</span></div><div class="ag ${i ? '' : 'w'}">${
        i ? '' : `<div class="hd"><span>Vehicle</span>${AG.map((a) => `<span>${a}</span>`).join('')}</div>`
      }${bad
        .map(
          (b, r) =>
            `<div><b>VC ${1042 + r * 3}</b>${
              i
                ? kestrelChain(AG.map((_, j) => (b.includes(j) ? 'LO' : 'RO'))) +
                  `<span class="wo">${b.map((j) => AG[j]).join(', ') || 'Ready'}</span>`
                : AG.map((_, j) => `<span>${b.includes(j) ? 'Lined out' : 'Rolled out'}</span>`).join('')
            }</div>`,
        )
        .join('')}</div></div>`;
    $('#cT').textContent = i ? 'Engine. You saw it before you read it.' : 'Twelve vehicles. Which part is the problem?';
    if (gs && i) gs.from('#agg .LO', { scale: 0.4, duration: 0.4, stagger: 0.03, ease: 'back.out(2)' });
  },
  0,
);

const BD = [
    [42, 30, 18, 12],
    [36, 38, 10, 22],
    [50, 22, 26, 6],
  ],
  BN = ['Ready for drop', 'Dropped', 'Rolled', 'Short'],
  BC = ['#6d4aff', '#3f97e0', '#6cc5b0', '#d92d20'];
const goBar = stepper(
  $('#bB'),
  ['Stacked, as sketched', 'Side by side, as shipped'],
  (i) => {
    $('#bar').innerHTML =
      `<div class="uic"><div class="uih"><b>Drop status by line</b><div class="lgd">${BN.map((n, j) => `<span><i style="background:${BC[j]}"></i>${n}</span>`).join('')}</div></div><div class="bars">${BD.map((d, n) => `<div class="${i ? '' : 'sk'}">${d.map((v, j) => (i ? `<i style="background:${BC[j]}2e"><u style="background:${BC[j]};height:${v * 1.7}%"></u><em style="bottom:${v * 1.7}%">${v}</em></i>` : `<i style="background:${BC[j]};height:${v * 0.86}%"><em>${v}</em></i>`)).join('')}</div>`).join('')}</div><div class="cap">${[1, 2, 3].map((n) => `<span class="${i && n === 2 ? 'hot' : ''}">Line ${n}</span>`).join('')}</div></div><p style="margin-top:14px">${i ? 'Line 2 is short on 22. Nothing hides it.' : 'All three lines look about the same. Line 2 has a problem you can’t see.'}</p>`;
    if (gs)
      gs.from(i ? '#bar .bars u' : '#bar .bars i', {
        scaleY: 0,
        transformOrigin: '50% 100%',
        duration: 0.5,
        stagger: 0.02,
        ease: 'power3.out',
      });
  },
  0,
);

const T = (t, o) => `<div class="tl2 ${o ? 'o' : ''}">${t}</div>`;
tests([
  {
    t: 'Does the plant map beat a table?',
    h: 'Because people describe problems as places, we believe they’ll find a bottleneck faster on the map.',
    a: ['A: sortable table', '<b>Shop status</b>' + T('Frame: WIP 4') + T('Paint: WIP 7') + T('Trim: WIP 2')],
    b: ['B: plant map', '<div class="mm"><i></i><i></i><i class="o"></i><i></i><i></i><i></i><i></i><i></i></div>'],
    how: 'Usability test. Everyone tries both, in a mixed order, and knows the building.',
    m: 'Time to point at the right shop',
    g: 'Share who name the right shop',
    r: 'A tie means the table wins, because the map cost more to build.',
    plan: [
      ['14 s', 'assumed time with the table'],
      ['9 s', 'target with the map'],
      ['8 s', 'assumed spread'],
      ['24', 'people. 21 is the minimum'],
    ],
  },
  {
    t: 'Do people open the numbers?',
    h: 'Because “61%” doesn’t say that anything is behind it, we believe naming the count will get more people through the door.',
    a: ['A: a percentage', 'Sequence adherence<span class="num" style="font-size:44px">61%</span>'],
    b: [
      'B: a percentage and its count',
      'Sequence adherence<span class="num" style="font-size:44px">61%</span><b>See 7 vehicles</b>',
    ],
    how: 'A/B test on the card, split by user.',
    m: 'Sessions that open at least one card',
    g: 'Time to the first useful action',
    r: 'Ship B if it wins. Under one in three for plant heads means a bigger rethink.',
    plan: [
      ['25%', 'assumed baseline'],
      ['33%', 'target, one session in three'],
      [perGroup(0.25, 0.33), 'sessions in each group'],
      [Math.ceil((2 * perGroup(0.25, 0.33)) / 300) + ' weeks', 'at 300 sessions a week'],
    ],
  },
  {
    t: 'Is one layout still easy at thirty modules?',
    h: 'Because every module has the same three layers, we believe learning one transfers to the next.',
    a: ['A: a layout made for the data', T('Map') + T('Two tables') + T('Filters on the side')],
    b: ['B: the shared layout', T('Numbers', 1) + T('Chart') + T('Records')],
    how: 'First-use test on a module the person has never opened.',
    m: 'Task done within a minute, first try',
    g: 'Mistakes per task',
    r: 'If the custom layout wins clearly, the rule needs exceptions.',
    plan: [
      ['60%', 'assumed with a custom layout'],
      ['80%', 'target with the shared one'],
      [perGroup(0.6, 0.8), 'people in each group'],
      ['2 rounds', 'at different plants'],
    ],
  },
  {
    t: 'Can people spot a plant that only looks healthy?',
    h: 'Because the roll-up counts scans, we believe showing coverage next to the status will stop thinly scanned plants passing as good ones.',
    a: ['A: status only', T('West plant: healthy')],
    b: ['B: status and coverage', T('West plant: healthy') + T('Based on 48% of stations', 1)],
    how: 'Scenario test with people who read the five-plant view.',
    m: 'Share who question the low-coverage plant',
    g: 'Share who wrongly doubt a healthy one',
    r: 'Add coverage if more people catch it and false doubts stay under one in ten.',
    plan: [
      ['40%', 'assumed baseline'],
      ['75%', 'target'],
      [perGroup(0.4, 0.75), 'people in each group'],
      ['5', 'scenarios each, one of them a trap'],
    ],
  },
]);
calculator(
  [
    ['Opening a number', [25, 33]],
    ['Shared layout', [60, 80]],
    ['Coverage', [40, 75]],
  ],
  300,
  'needed',
);

// conveyor bar: the truck gains a part in every shop, and waits as it is at the logbook
const secs = $$('main>section[id]').slice(0, 8),
  li = $$('.line li'),
  tr = $('#truck'),
  parts = [...tr.children];
reader([...secs, $('#out')], (k, p, ch) => {
  const i = Math.min(k, 7),
    w = tr.parentNode.clientWidth;
  tr.style.transform = `translateX(${Math.min(w - 84, (Math.max(0, i + (k > 7 ? 1 : p)) / 8) * (w - 60))}px)`;
  if (!ch) return;
  li.forEach((l, j) => {
    l.classList.toggle('on', j === i);
    l.classList.toggle('pa', i === 3 && j === 3);
    l.firstElementChild.classList.toggle('on', j === i);
    l.firstElementChild.classList.toggle('pa', j === 3);
  });
  const b = k > 5 ? k - 1 : k;
  parts.forEach((g, j) => (g.style.opacity = (b >= j && !(j === 0 && b > 1)) || (b < 0 && j === 0) ? 1 : 0));
});
$('#bye .p1').remove();

// one line from the kestrel's eye to every shop it can see, whatever the width of the page
new ResizeObserver(() => {
  const v = $('.view'),
    b = $('.bird'),
    at = (x, y) => `${((x / v.clientWidth) * 150).toFixed(2)} ${((y / v.clientHeight) * 100).toFixed(2)}`,
    eye = at(b.offsetLeft + b.offsetWidth * 0.103, b.offsetTop + b.offsetHeight * 0.698),
    pins = $$('.pin');
  $$('.view path').forEach((p, i) =>
    p.setAttribute('d', pins[i].offsetWidth ? `M${eye}L${at(pins[i].offsetLeft, pins[i].offsetTop)}` : ''),
  );
}).observe($('.view'));
if (gs) {
  const ln = $$('.view svg path');
  gs.set(ln, { strokeDasharray: '130 130', strokeDashoffset: 130 });
  gs.timeline({ defaults: { ease: 'power2.out' } })
    .from('.view>img', { scale: 1.05, transformOrigin: '80% 40%', duration: 1.6 })
    .from('.bird', { x: 150, y: -110, opacity: 0, duration: 1.3, ease: 'power3.out', clearProps: 'all' }, 0)
    .to(ln, { strokeDashoffset: 0, duration: 0.9, stagger: 0.09 }, 0.9)
    .from(
      '.pin',
      { scale: 0.4, opacity: 0, duration: 0.45, stagger: 0.09, ease: 'back.out(2)', clearProps: 'scale,opacity' },
      1.3,
    );
  seen($('.hall'), () => gs.from('.wall', { y: -90, duration: 1.2, ease: 'power3.out' }), 0.25);
  const cl = $('.cl'),
    L = cl.getTotalLength();
  gs.set(cl, { strokeDasharray: L, strokeDashoffset: L });
  seen($('#call'), () => gs.to(cl, { strokeDashoffset: 0, duration: 2.4, ease: 'power1.inOut' }), 0.5);
  seen(
    $('.leave'),
    () =>
      gs
        .timeline()
        .to('#door', { scaleY: 0.06, transformOrigin: '50% 0', duration: 0.9, ease: 'power2.inOut' })
        .to('#bye', { x: '+=550', duration: 2.1, ease: 'power2.inOut' }, '-=.1'),
    0.8,
  );
}

// scroll-driven parts: key lines light up, station dots fill, and the drill-down walks seven steps while its screen stays put
if (gs) {
  $$('.big').forEach(litUp);
  const dots = $$('.rail25 i');
  $('.rail25').classList.add('fill');
  scrub($('.rail25'), (p) => dots.forEach((d, i) => d.classList.toggle('in', p * 11 > i || p === 1)), 0.85, 0.45);
  const dr = $('#drill'),
    scr = $('#drill .scr-f'),
    li = $$('#drill .loop li'),
    sh = ['net', 'plant', 'open', 'cause', 'gap', 'save', 'home'],
    alt = [
      'Five plants on one map',
      'The plant map, with Paint holding the line',
      'Paint shop, filtered by the adherence card',
      'The vehicles short of material',
      'One vehicle and its stations',
      'The shortage report, saved as a KPI',
      'Back on the live map, with the new KPI on the dashboard',
    ];
  scr.innerHTML = sh
    .map((s, i) => `<kestrel-app ${innerWidth > 700 ? 'wide' : ''} shot="${s}" aria-label="${alt[i]}"></kestrel-app>`)
    .join('');
  const ap = [...scr.children];
  let at = -1;
  const show = (i) => {
    if (i === at) return;
    at = i;
    ap.forEach((a, j) => a.classList.toggle('at', i === j));
  };
  drill(dr, li, (q, i) => show(i));
}

// tabs turn as you scroll; the parts you can play with say so
scrollTabs($$('#how button'), goHow, $('#hw'));
scrollTabs($$('#boxes button'), goBox, $('#rackP'), { step: 0.22, above: true });
scrollTabs(fl, up, $('.bldg'), { above: true });
scrollTabs($$('#lB button'), goLay, $('#lD'), { step: 0.26 });
scrollTabs($$('#cB button'), goAgg, $('#cW'), { pass: true });
scrollTabs($$('#bB button'), goBar, $('#bW'), { pass: true });
