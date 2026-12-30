const how = [
  ['Scan', 'scan', 'Tap your ID, and your plan of cars opens. Scan the first one to begin.'],
  ['Read', 'card', 'One card says what has passed, what is open and what is next.'],
  ['Pin', 'entry', 'Tap the spot, then pick the defect and how bad it is.'],
  ['Hold', 'hold', 'If it is serious, ask for a hold. A supervisor confirms, and only this car stops.'],
  ['Verify', 'verify', 'The Maker fixes it. Any inspector at that gate can check it.'],
  ['Release', 'done', 'Only then does the button open and the car move on.'],
];
const goHow = stepper(
  $('#how'),
  how.map((h, i) => `${i + 1}<span>. ${h[0]}</span>`),
  (i) => {
    const o = $('#howApp'),
      n = document.createElement('lynx-app');
    n.id = 'howApp';
    if (innerWidth > 760) n.setAttribute('wide', '');
    $('#howGo').dataset.shot = how[i][1];
    n.setAttribute('shot', how[i][1]);
    n.setAttribute('aria-label', `Kiosk screen: ${how[i][0]}`);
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

// Twelve notes fly into the four defects they actually describe
const N = [
    ['brk line not clampd', 0],
    ['scrach on bonet', 1],
    ['pipe out of clip', 0],
    ['bolt loose rear', 2],
    ['clamp ?? brk', 0],
    ['scratch bonnet LH', 1],
    ['harness tape miss', 3],
    ['brake ln loose from clamp', 0],
    ['bolt not tight', 2],
    ['no tape on wire', 3],
    ['paint mark hood', 1],
    ['brk pipe hanging', 0],
  ],
  B = ['Brake line, not in clamp', 'Bonnet, scratched', 'Rear bolt, loose', 'Harness tape, missing'];
const pile = $('#pile');
let sorted = 0;
pile.innerHTML = N.map(([t]) => `<span class="hw">${t}</span>`).join('');
const scraps = [...pile.children];
$('#sortB').onclick = (e) => {
  const from = scraps.map((s) => s.getBoundingClientRect());
  sorted = !sorted;
  if (sorted) {
    pile.className = 'bins';
    pile.innerHTML = B.map(
      (b, i) => `<div class="bin"><b>${b}<span>${N.filter((n) => n[1] === i).length}</span></b></div>`,
    ).join('');
    scraps.forEach((s, i) => pile.children[N[i][1]].append(s));
  } else {
    pile.className = 'pile';
    pile.replaceChildren(...scraps);
  }
  e.target.textContent = sorted ? 'Put them back' : 'Sort the notes';
  $('#sortT').textContent = sorted
    ? 'Four defects, written twelve ways. Sorted once, they can be counted every day.'
    : 'Twelve notes from the floor. How many different defects are there?';
  if (gs)
    scraps.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      gs.from(s, {
        x: from[i].x - r.x,
        y: from[i].y - r.y,
        duration: 0.8,
        delay: i * 0.03,
        ease: 'power3.inOut',
        clearProps: 'transform',
      });
    });
};

// A gloved fingertip covers about 46 by 58 px here; every button it touches gets pressed
const pad = $('#pad'),
  cells = [];
const lay = () => {
  cells.length = 0;
  const w = pad.clientWidth,
    k = [
      [44, 4, 3, w * 0.25],
      [64, 16, w < 420 ? 2 : 3, w * 0.72],
    ];
  pad.innerHTML =
    k
      .map(([s, g, c, cx], p) =>
        [...Array(c * 3)]
          .map((_, i) => {
            const x = cx - (c * s + (c - 1) * g) / 2 + (i % c) * (s + g),
              y = 125 - (3 * s + 2 * g) / 2 + ((i / c) | 0) * (s + g),
              t = i === (p && c < 3 ? 2 : 4);
            cells.push([x, y, s, p, t]);
            return `<span class="${t ? 't' : ''}" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px">${t ? 'Hold' : ''}</span>`;
          })
          .join(''),
      )
      .join('') + '<div class="gl"></div>';
  touch(k[0][3], 125);
};
const touch = (x, y) => {
  const gl = pad.querySelector('.gl');
  gl.style.left = x + 'px';
  gl.style.top = y + 'px';
  let n = 0;
  cells.forEach(([a, b, s], i) => {
    const h = x + 20 > a && x - 20 < a + s && y + 26 > b && y - 26 < b + s;
    n += h;
    pad.children[i].style.outline = h ? '3px solid #ffdf1f' : '';
  });
  $('#padT').textContent = n
    ? `This press hits ${n} button${n > 1 ? 's' : ''}. Left: 44px, 4px apart. Right: 64px, 16px apart, as shipped.`
    : 'Left: 44px buttons, 4px apart. Right: 64px, 16px apart, as shipped.';
};
pad.onpointermove = pad.onpointerdown = (e) => {
  const r = pad.getBoundingClientRect();
  touch(e.clientX - r.x, e.clientY - r.y);
};
new ResizeObserver(lay).observe(pad);

const dist = () => {
  const m = $('#mR').value / 10;
  $('#mO').textContent = m.toFixed(1) + ' m';
  $$('#signs>div').forEach((d) => (d.style.transform = `scale(${Math.min(1.1, 1.5 / m ** 0.85)})`));
};
$('#mR').oninput = dist;
dist();

// One serious defect, two answers: stop the whole line, or take one car off it
const race = $('#race');
{
  const N = 4,
    BAD = 1,
    pic = 'data:image/svg+xml,' + encodeURIComponent(SUV.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')),
    cars = [...Array(N)]
      .map((_, i) => `<div class="lc"><img src="${pic}" alt="">${i === BAD ? '<b></b>' : ''}</div>`)
      .join('');
  race.innerHTML = ['Stop the whole line', 'Hold one car, as shipped']
    .map(
      (t, i) =>
        `<div><header><b>${t}</b><span aria-live="polite"></span></header><div class="lane${i ? ' ln2' : ''}" aria-hidden="true">${i ? '<i>Rework area</i>' : ''}${cars}</div><button type="button" class="hold nudge" data-r="${i}"></button></div>`,
    )
    .join('');
  const L = [...race.children].map((p) => ({
    st: 0,
    t: 0,
    h: 0,
    lane: p.querySelector('.lane'),
    say: p.querySelector('span'),
    b: p.querySelector('button'),
    c: [...p.querySelectorAll('.lc')],
  }));
  const TXT = [
    [
      ['Line moving', 'Stop the line'],
      ['4 cars waiting', 'Start again'],
    ],
    [
      ['Line moving', 'Ask to hold this car'],
      ['Waiting for the supervisor', 'Confirm, as Meera'],
      ['1 car waiting, line moving', 'Start again'],
    ],
  ];
  const label = (l, k) => {
    [l.say.textContent, l.b.textContent] = TXT[k][l.st];
    l.b.className = l.st === 0 ? 'hold nudge' : l.st === 1 && k ? 'conf nudge' : '';
  };
  const place = () =>
    L.forEach((l, k) => {
      const W = l.lane.clientWidth,
        w = l.c[0].clientWidth,
        T = W + w * 1.6,
        held = k && l.st === 2;
      l.h += ((held ? 1 : 0) - l.h) * (stillPage ? 1 : 0.09);
      l.c.forEach((c, i) => {
        let x = ((l.t * 40 + ((i + 0.4) * T) / N) % T) - w,
          y = 0;
        if (k && i === BAD && l.h > 0.001) {
          l.x0 ??= Math.min(W - w, Math.max(0, x));
          x = l.x0 + (W / 2 - w / 2 - l.x0) * l.h;
          y = 76 * l.h;
        }
        c.style.transform = `translate(${x}px,${y}px)`;
      });
    });
  let run = 0,
    was = 0;
  const tick = (n) => {
    const d = Math.min(0.05, (n - was) / 1000);
    was = n;
    L.forEach((l, k) => {
      if (k || !l.st) l.t += d;
    });
    place();
    if (run) requestAnimationFrame(tick);
  };
  race.onclick = (e) => {
    const b = e.target.closest('[data-r]');
    if (!b) return;
    const k = +b.dataset.r,
      l = L[k];
    l.st = (l.st + 1) % TXT[k].length;
    if (l.st === 0) {
      l.h = 0;
      l.x0 = null;
    }
    label(l, k);
    place();
  };
  L.forEach(label);
  if (stillPage) {
    L.forEach((l) => (l.t = 1));
    place();
    addEventListener('resize', place);
  } else
    new IntersectionObserver(([e]) => {
      const on = e.isIntersecting;
      if (on && !run) {
        run = 1;
        was = performance.now();
        requestAnimationFrame(tick);
      }
      run = +on;
    }).observe(race);
}

const ch = (t, y) => `<div class="tl2 ${y || ''}">${t}</div>`;
tests([
  {
    t: 'Is the kiosk as fast as paper?',
    h: 'Because a whole section passes in one tap and chips replace writing, we believe the kiosk wins back most of the 40 seconds spent on notes.',
    a: [
      'A: paper checklist',
      `<b>Inspection sheet</b><span class="hw">brk line not clampd</span><span class="hw">ok</span><span class="hw">ok ??</span>`,
    ],
    b: [
      'B: Lynx kiosk',
      `<b>Brake line</b><div class="gridc">${ch('Not in clamp', 'y')}${ch('Loose')}${ch('Leaking')}${ch('Other')}</div>`,
    ],
    how: 'Same station, same inspectors. Half the cars on paper, half on the kiosk.',
    m: 'Median gate time per car',
    g: 'Defects found per car. Faster is no good if people miss more',
    r: 'Roll out if the kiosk is within 10% of paper by week three.',
    plan: [
      ['200 s', 'assumed gate time on paper, if 40 seconds is a fifth'],
      ['20 s', 'the most slowdown I’d accept'],
      ['30 s', 'assumed spread between cars'],
      ['40 + 40', 'cars. 28 each is the minimum'],
    ],
  },
  {
    t: 'Is the list of defects complete?',
    h: 'Because 20 phrases covered most paper notes, we believe adding the top “Other” note as a chip brings “Other” under 10%.',
    a: [
      'A: the launch list',
      `<div class="gridc">${ch('Not in clamp')}${ch('Loose')}${ch('Leaking')}${ch('Other', 'y')}</div>`,
    ],
    b: [
      'B: launch list plus the top “Other”',
      `<div class="gridc">${ch('Not in clamp')}${ch('Loose')}${ch('Chafing', 'y')}${ch('Other')}</div>`,
    ],
    how: 'A/B test, split by station so nobody sees two lists.',
    m: 'Share of defects logged as “Other”',
    g: 'Time to pick a chip',
    r: 'Below 10%, keep the list. Above it, add chips until it is.',
    plan: [
      ['18%', 'assumed share at launch'],
      ['10%', 'target'],
      [perGroup(0.18, 0.1), 'defects in each group'],
      [Math.ceil((2 * perGroup(0.18, 0.1)) / 150) + ' weeks', 'at 150 defects a week'],
    ],
  },
  {
    t: 'Is a hold confirmed before the car moves on?',
    h: 'Because a supervisor is rarely standing at the gate, we believe confirming on their own screen holds more serious defects in time than walking over to the kiosk.',
    a: ['A: confirm at the kiosk', `${ch('Hold requested', 'r')}<div>Waiting for a supervisor to walk over</div>`],
    b: [
      'B: confirm on their own screen, as shipped',
      `${ch('Hold requested', 'r')}${ch('Confirm the hold', 'y')}<div>Seen on the supervisor’s screen</div>`,
    ],
    how: 'Simulated line with planted defects. Not on live production.',
    m: 'Serious defects held before the car leaves the gate',
    g: 'Hold requests the supervisor turns down, meaning false alarms',
    r: 'Keep it on their own screen if more cars are held in time and fewer than one request in five is turned down.',
    plan: [
      ['60%', 'assumed baseline'],
      ['80%', 'target'],
      [perGroup(0.6, 0.8), 'planted defects in each group'],
      ['12', 'inspectors, about 14 defects each'],
    ],
  },
  {
    t: 'Do people still check fixes when the line is late?',
    h: 'Because checking is part of releasing the car, we believe it holds up on bad days too.',
    a: [
      'A: normal days',
      `<b>Checks through the shift</b><svg viewBox="0 0 240 70"><path d="M4 66V40h34V66M46 66V34h34V66M88 66V42h34V66M130 66V36h34V66M172 66V40h34V66" fill="#0d7a3a"/></svg>`,
    ],
    b: [
      'B: days behind schedule',
      `<b>The pattern I’m worried about</b><svg viewBox="0 0 240 70"><path d="M4 66V58h34V66M46 66V60h34V66M88 66V56h34V66M130 66V50h34V66M172 66V4h34V66" fill="#d8210f"/></svg>`,
    ],
    how: 'Observation over a month. Nobody is split, so it shows a pattern, not a cause.',
    m: 'Time from fixed to verified',
    g: 'Share of checks in the last hour of the shift',
    r: 'If checks bunch up at the end, the gate is being gamed and I redesign it.',
    plan: [
      ['1 month', 'of normal use'],
      ['2 plants', 'if the second line is live'],
      ['0', 'changes to the product'],
      ['1 in 5', 'checks in the last hour is my limit'],
    ],
  },
]);
calculator(
  [
    ['“Other” rate', [18, 10]],
    ['Held in time', [60, 80]],
  ],
  150,
  'cases',
);

const secs = $$('main>section[id]'),
  links = $$('.gates a'),
  stat = $('.stat'),
  last = secs.length - 1;
reader(secs, (k, p, ch) => {
  if (!ch) return;
  links.forEach((a, i) => {
    a.classList.toggle('y', i < k || k === last);
    a.classList.toggle('on', i === k && k < last);
    i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
  const o = last + 1 - Math.max(k, 0);
  stat.textContent = k === last ? 'Clear to move' : `Hold: ${o} gate${o > 1 ? 's' : ''} open`;
  stat.classList.toggle('ok', k === last);
});
// The released car, the same drawing as in the app
$('#go').innerHTML = SUV.replace('<svg ', '<svg x="180" y="66" width="376" height="143" ');
// Torch: the lamp follows the pointer, keyboard focus lights the spot it lands on
const to = $('#torch'),
  spots = [...to.querySelectorAll('button')];
let tS = 0;
const beam = (x, y) => {
  to.style.setProperty('--x', x + 'px');
  to.style.setProperty('--y', y + 'px');
  tS ||= performance.now();
};
to.onpointermove = to.onpointerdown = (e) => {
  const r = to.getBoundingClientRect();
  beam(e.clientX - r.x, e.clientY - r.y);
};
spots.forEach((b) => {
  b.onfocus = () => b.matches(':focus-visible') && beam(b.offsetLeft, b.offsetTop);
  b.onclick = () => {
    if (b.classList.contains('hit')) return;
    b.classList.add('hit');
    b.setAttribute('aria-label', b.textContent + ', found');
    const n = spots.filter((x) => x.classList.contains('hit')).length;
    if (n === 3) {
      to.classList.add('lit');
      $('#tL').textContent = 'Lights off';
    }
    $('#tT').textContent =
      n < 3
        ? `${n} of 3 found.`
        : `All three in ${Math.round((performance.now() - tS) / 1000)} seconds. Now take off a glove, find a pen and describe where each one is.`;
    if (gs) gs.from(b.firstElementChild, { y: 8, opacity: 0, duration: 0.3 });
  };
});
$('#tL').onclick = (e) => {
  const l = to.classList.toggle('lit');
  e.target.textContent = l ? 'Lights off' : 'Lights on';
};
if (gs) {
  const t = gs.timeline({ defaults: { ease: 'power3.out' } });
  t.from('.pic img', { scale: 1.06, transformOrigin: '40% 60%', duration: 1.4 })
    .fromTo('.scanl', { opacity: 1, left: '26%' }, { left: '74%', duration: 1.3, ease: 'power1.inOut' }, 0.5)
    .to('.scanl', { opacity: 0, duration: 0.2 })
    .from('.pic .dot', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(3)' }, 1.3)
    .from('.lead-l', { strokeDasharray: 120, strokeDashoffset: 120, duration: 0.35 }, 1.6)
    .from('.pic .tag', { opacity: 0, y: 10, duration: 0.4 }, 1.8);
  gs.fromTo(
    '.ring',
    { opacity: 0.9, scale: 1, transformOrigin: '50% 50%' },
    { opacity: 0, scale: 3.2, duration: 1.6, repeat: 3, delay: 2.2, ease: 'power1.out' },
  );
  seen(
    $('.drive'),
    () =>
      gs
        .timeline()
        .set('#lampR', { fill: '#0d7a3a' })
        .to('#barr', { rotation: -84, svgOrigin: '764 118', duration: 0.8, ease: 'power2.inOut' })
        .to('#go', { x: 610, duration: 2, ease: 'power2.inOut' }, '-=.1'),
    0.9,
  );
}

// scroll-driven parts: key lines light up, and one car goes through the loop while the gates pass behind it
if (gs) {
  $$('.big').forEach(litUp);
  const dr = $('#drill'),
    D = 1100,
    names = ['Scan', 'Card', 'Checklist', 'Inspection', 'Hold', 'Release'],
    sh = ['scan', 'card', 'check', 'under', 'hold', 'verify', 'done'],
    says = [
      ['Scanning', ''],
      ['Identified', ''],
      ['Working the list', ''],
      ['One defect open', 'r'],
      ['On hold', 'r'],
      ['Fixed, not verified', ''],
      ['Clear to move', 'g'],
    ];
  // its own gradient ids, so hiding one drawing never blanks another
  const suv = SUV.replace(/\b(s[BGKRES])\b/g, 'gw$1')
    .replace('<svg ', '<svg x="150" y="164" width="700" height="267" ')
    .replace(/ (role|aria-label)="[^"]*"/g, '');
  const gw = document.createElement('div');
  gw.className = 'gw';
  gw.innerHTML = `<div class="gw-s"><svg viewBox="0 0 1000 480" aria-hidden="true"><g class="gw-w">${names.map((n, i) => `<g transform="translate(${500 + i * D} 0)"><path d="M-405 432V70H405V432" fill="none" stroke="#c9d2d6" stroke-width="24"/><path d="M-405 432V70H405V432" fill="none" stroke="#7d898e" stroke-width="6"/><path d="M-405 432v-110M405 432v-110" stroke="#ffdf1f" stroke-width="24"/><path d="M-405 432v-110M405 432v-110" stroke="#111" stroke-width="24" stroke-dasharray="14 14"/><path d="M-370 88H370" stroke="#fff" stroke-width="7" opacity=".9"/><path d="M-370 92H370L320 420H-320z" fill="#fff" opacity=".07"/><rect x="-105" y="34" width="210" height="60" rx="6" fill="#ffdf1f"/><text y="75" text-anchor="middle" font-size="32" font-weight="600" fill="#111">${n}</text></g>`).join('')}<path d="M-600 449H${6 * D + 600}" stroke="#ffdf1f" stroke-width="5" stroke-dasharray="60 40" opacity=".7"/></g><path d="M-200 432H1200" stroke="#0b1012" stroke-width="6"/>${suv}<g class="gw-l"><path d="M0 130V428" stroke="#ff5a48" stroke-width="4"/><path d="M0 130V428" stroke="#ff5a48" stroke-width="26" opacity=".22"/></g><g class="gw-p"><path class="gw-n" d="M614 380L690 208" stroke="#d8210f" stroke-width="4"/><circle class="gw-d" cx="614" cy="380" r="13" fill="#d8210f" stroke="#fff" stroke-width="4"/><rect class="gw-d" x="630" y="128" width="236" height="82" rx="6" fill="#d8210f"/><text x="648" y="163" font-size="27" font-weight="600" fill="#fff">Brake line</text><text class="gw-t" x="648" y="194" font-size="22" fill="#fff"></text></g></svg><div class="gw-b"><i></i><span></span></div></div><div class="gw-k">${sh.map((s) => `<lynx-app shot="${s}" aria-label="Kiosk screen, ${s}"></lynx-app>`).join('')}</div>`;
  dr.firstElementChild.append(gw);
  const q$ = (s) => gw.querySelector(s),
    art = q$('.gw-s>svg'),
    world = q$('.gw-w'),
    beam = q$('.gw-l'),
    pin = q$('.gw-p'),
    say = q$('.gw-b'),
    ks = [...q$('.gw-k').children],
    wheels = [...art.querySelectorAll('.carsvg>g')].slice(1).map((w) => [w, w.getAttribute('transform')]);
  const crop = () => art.setAttribute('viewBox', innerWidth <= 760 ? '90 24 820 456' : '0 0 1000 480');
  addEventListener('resize', crop);
  crop();
  let was = -1;
  drill(dr, $$('#drill .loop li'), (q, i) => {
    const f = q - i,
      t = i < 5 ? clamp01((f - 0.66) / 0.34) : 0,
      x = i + t * t * (3 - 2 * t);
    world.setAttribute('transform', `translate(${-x * D} 0)`);
    wheels.forEach(([w, b]) =>
      w.setAttribute('transform', `${b} rotate(${(((x * D) / 0.843 / 64.7) * 57.296) % 360})`),
    );
    const s = clamp01(q / 0.62);
    beam.setAttribute('transform', `translate(${140 + s * 720} 0)`);
    beam.style.opacity = s > 0 && s < 1 ? 1 : 0;
    pin.style.opacity = clamp01((q - 3) / 0.12);
    pin.setAttribute('transform', `translate(0 ${-40 * (1 - clamp01((q - 3) / 0.18)) ** 2})`);
    const k = q >= 5.5 ? 6 : i;
    if (k === was) return;
    was = k;
    const c = k === 6 ? '#0d7a3a' : k === 5 ? '#8a6d00' : '#d8210f';
    gw.querySelectorAll('.gw-d').forEach((e) => e.setAttribute('fill', c));
    q$('.gw-n').setAttribute('stroke', c);
    q$('.gw-t').textContent = k === 6 ? 'Verified by Kiran' : k === 5 ? 'Fixed by Sandeep' : 'Not in clamp';
    say.className = 'gw-b ' + says[k][1];
    say.lastChild.textContent = says[k][0];
    ks.forEach((a, j) => a.classList.toggle('at', j === k));
  });
}

// tabs turn as you scroll; the parts you can play with say so, and show how until someone joins in
scrollTabs($$('#how button'), goHow, $('#hw'));
{
  let own = false;
  $('#sortB').addEventListener('click', (e) => {
    if (e.isTrusted) own = true;
  });
  if (gs)
    onScroll(() => {
      if (own) return;
      const r = $('#sortW').getBoundingClientRect(),
        want = r.top + r.height / 2 < innerHeight * 0.42;
      if (want !== !!sorted) $('#sortB').click();
    });
}
sweep($('#mR'), $('#signs'), 8, 36);
invite(race);
demo(to, (t) => {
  const w = to.clientWidth,
    h = to.clientHeight;
  to.style.setProperty('--x', w * (0.5 - 0.36 * Math.cos(t * 0.7)) + 'px');
  to.style.setProperty('--y', h * (0.5 + 0.16 * Math.sin(t * 1.3)) + 'px');
});
demo(pad, (t) => touch(pad.clientWidth * (0.5 - 0.27 * Math.cos(t * 0.8)), 125 + 34 * Math.sin(t * 1.7)));

// every screen as a picture that opens the live one
screens('lynx-app', [
  ['parts', 'Part Scanning'],
  ['drop', 'Label Printing'],
  ['scan', 'Vehicle Plan'],
  ['card', 'History Card'],
  ['check', 'Checklist'],
  ['machine', 'Machine Data'],
  ['visual', 'Visual Inspection'],
  ['entry', 'Defect Entry'],
  ['list', 'Rework List'],
  ['verify', 'Checking a Fix'],
  ['roll', 'Vehicle Roll Out'],
  ['console', 'Supervisor Console'],
]);
