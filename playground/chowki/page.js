// Chowki: a night scene lit by the visitor's torch, then five small things to try. All records are samples.
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  gs = !stillPage && window.gsap;
// the watchman, drawn once and used three times
const MAN = `<g class="leg" stroke="#0d1326" stroke-width="9" stroke-linecap="round"><path class="l1" d="M-7 56v36"/><path class="l2" d="M8 56v36"/></g><path d="M-22 64q-5-58 12-66h21q18 9 13 66-23 7-46 0z" fill="#7a4b32"/><path d="M-14 4q14 26 34 28l2 14Q-8 42-22 18z" fill="#c9935a"/><circle cy="-15" r="14" fill="#a9714d"/><path d="M-15-19q2-15 16-15t15 13l7 3-1 4h-37z" fill="#28324f"/><path d="M16 22l22 6" stroke="#7a4b32" stroke-width="10" stroke-linecap="round"/><path d="M36 22l13 3-2 11-13-3z" fill="#ffc65c"/>`;
const T = (x, y, s, z = 20, f = '#222', a = 'middle', w = 500) =>
  `<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="${a}" font-weight="${w}" font-family="Instrument Sans,sans-serif">${s}</text>`;
const win = (x, y, on) =>
  `<path d="M${x} ${y}h44v50h-44z" fill="${on ? '#ffd98c' : '#5d6f92'}"/><path d="M${x + 22} ${y}v50M${x} ${y + 25}h44" stroke="#8a5f45" stroke-width="4"/>`;
const tree = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0l3-86h8l4 86z" fill="#5b4334"/><circle cy="-120" r="52" fill="#3f6a4c"/><circle cx="-38" cy="-92" r="34" fill="#355c42"/><circle cx="40" cy="-96" r="36" fill="#4a7857"/></g>`;
const lamp = (x) =>
  `<g transform="translate(${x} 770)"><path d="M0 0v-250q0-22 26-22" fill="none" stroke="#5d6780" stroke-width="7"/><path d="M18-278h34l7 14H12z" fill="#7d88a3"/></g>`;
$('#sc').innerHTML =
  `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#22355f"/><stop offset="1" stop-color="#7a7f9e"/></linearGradient><radialGradient id="g"><stop offset=".15" stop-color="#000"/><stop offset=".6" stop-color="#000" stop-opacity=".82"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><radialGradient id="w"><stop stop-color="#ffd98c" stop-opacity=".42"/><stop offset="1" stop-color="#ffc65c" stop-opacity="0"/></radialGradient><radialGradient id="fg"><stop stop-color="#aeb9d0" stop-opacity=".95"/><stop offset=".6" stop-color="#8b98b4" stop-opacity=".8"/><stop offset="1" stop-color="#8b98b4" stop-opacity="0"/></radialGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900"><path d="M0 0h1600v900H0z" fill="#fff"/><circle class="torch" r="215" fill="url(#g)"/></mask></defs>
<path d="M0 0h1600v900H0z" fill="url(#sky)"/><path d="M0 610q260-90 520-30t560-40 520 40v320H0z" fill="#51607f"/><path d="M0 690h1600v210H0z" fill="#8c7a63"/><path d="M0 770h1600v130H0z" fill="#6d6256"/><path d="M0 836h1600" stroke="#efe5cf" stroke-width="5" stroke-dasharray="60 44" opacity=".6"/>
<g id="flat"><path d="M96 400h330v372H96z" fill="#d9a06a"/><path d="M82 386h358v20H82z" fill="#a86d45"/>${[426, 540, 654].map((y, r) => [126, 206, 286, 358].map((x, c) => (r === 2 && c === 3 ? '' : win(x, y, r === 0 && c === 1))).join('')).join('')}<path d="M352 654h56v118h-56z" fill="#6b4531"/><path d="M96 516h330M96 630h330" stroke="#a86d45" stroke-width="8"/><path d="M128 500h92" stroke="#efe5cf" stroke-width="2"/><path d="M134 500v20h16v-20zM160 500v26h20v-26zM190 500v18h18v-18z" fill="#c25b4a"/><rect x="284" y="704" width="60" height="34" rx="3" fill="#fbf4e4"/>${T(314, 727, 'Baner', 17)}</g>
${tree(640, 760, 1.05)}<g id="plot"><path d="M600 772l70-120h290l64 120z" fill="#9b8a5f"/><g stroke="#efe5cf" stroke-width="7" stroke-linecap="round"><path d="M604 770v-78M690 770v-78M776 770v-78M862 770v-78M948 770v-78"/></g><path d="M604 710h344M604 736h344" stroke="#efe5cf" stroke-width="2.500"/><path d="M792 770v-190M900 770v-190" stroke="#5b4334" stroke-width="8"/><path d="M768 540h156v96H768z" fill="#fbf4e4"/><path d="M768 540h156v96H768z" fill="none" stroke="#5b4334" stroke-width="5"/>${T(846, 568, 'Plot 114, owner', 16, '#6d6256')}${T(846, 594, 'R. Kulkarni', 18, '#a19780')}<path d="M800 588h92" stroke="#a19780" stroke-width="2.500"/><g transform="rotate(-3 846 616)">${T(846, 622, 'S. Deshmukh', 22, '#b32a12', 'middle', 600)}</g></g>
<g id="stone"><path d="M976 764l8-34h26l8 34z" fill="none" stroke="#fbf4e4" stroke-width="2.500" stroke-dasharray="6 5"/><path d="M1000 772q26 10 44 2" fill="none" stroke="#fbf4e4" stroke-width="2.500" stroke-dasharray="3 6"/><path d="M1044 778l8-40h30l8 40z" fill="#d8d3c6"/>${T(1067, 766, '114', 14, '#444')}</g>
${lamp(1128)}<g id="note" transform="rotate(4 1128 600)"><path d="M1094 556h68v88h-68z" fill="#fff"/>${T(1128, 578, 'NOTICE', 15, '#b32a12', 'middle', 600)}<path d="M1104 592h48M1104 604h48M1104 616h34" stroke="#777" stroke-width="3"/></g>
<g id="shop"><path d="M1216 480h300v292h-300z" fill="#7f9b92"/><path d="M1200 470h332v44h-332z" fill="#4c6a62"/><path d="M1246 560h240v212h-240z" fill="#b9c2c6"/><path d="M1246 586h240M1246 612h240M1246 638h240M1246 664h240M1246 690h240M1246 716h240M1246 742h240" stroke="#8d989d" stroke-width="4"/>${T(1366, 500, 'Shop, Thane', 22, '#fff')}</g>
<g id="man"></g><path d="M0 0h1600v900H0z" fill="#0a1020" opacity=".93" mask="url(#m)"/><circle class="torch" r="215" fill="url(#w)"/>
<g id="stars" fill="#dfe6f7">${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 197 + 60) % 1600}" cy="${((i * 83) % 360) + 10}" r="${1 + (i % 3) * 0.6}" opacity="${0.3 + (i % 4) * 0.16}"/>`).join('')}</g><g id="moon"><circle cx="1290" cy="150" r="46" fill="#f3ead7"/><circle cx="1272" cy="140" r="42" fill="#0e1629"/></g>
<g id="fog"><ellipse cx="1370" cy="630" rx="270" ry="190" fill="url(#fg)"/><ellipse cx="1240" cy="720" rx="210" ry="110" fill="url(#fg)"/><ellipse cx="1500" cy="560" rx="190" ry="120" fill="url(#fg)"/></g>`;
$('#man').innerHTML = MAN;
$('.man2').innerHTML = MAN;

// the logbook: five spots in the scene
const SPOT = [
    [314, 690, 130, 'The flat', 'Same as last week', 'Nothing moved. Written down anyway.'],
    [846, 590, 100, 'The plot', 'A new name on the record', 'One form today. A lawyer after a sale starts.'],
    [1050, 752, 62, 'The plot', 'The boundary stone moved', 'A neighbour’s wall usually starts like this.'],
    [1128, 598, 70, 'The lamp post', 'A notice to acquire land', 'It went up here, not in your inbox.'],
    [1366, 620, 130, 'The shop', 'Couldn’t see it tonight', 'So it says that. It never says “all good”.'],
  ],
  log = $('#log');
log.innerHTML = SPOT.map((s, i) => `<li${i ? '' : ' class="cur"'}><b>${i + 1}.</b>Not found yet</li>`).join('');
const found = new Set(),
  li = $$('#log li');
const see = (i) => {
  if (found.has(i)) return;
  found.add(i);
  const s = SPOT[i];
  li[i].innerHTML = `<b>${s[4]}</b>${s[3]}. ${s[5]}`;
  li.forEach((l) => l.classList.remove('cur'));
  li[i].classList.add('in', 'cur');
  if (gs) gs.from(li[i], { y: 18, duration: 0.5, ease: 'back.out(2)', clearProps: 'transform' });
  if (found.size === 5) $('.job .play span').textContent = 'That’s the round. Now the rest of the night.';
};
const sc = $('#sc'),
  hero = $('#nite'),
  L = { x: 560, y: 640 },
  man = { x: 520, d: 1 },
  narrow = () => hero.clientWidth / hero.clientHeight < 1.1;
let vw = 1600;
const frame = () => {
  vw = narrow() ? (900 * hero.clientWidth) / hero.clientHeight : 1600;
  sc.setAttribute(
    'viewBox',
    narrow() ? `${Math.max(0, Math.min(1600 - vw, (L.x / 1600) * (1600 - vw)))} 0 ${vw} 900` : '0 0 1600 900',
  );
};
const put = () => {
  $$('.torch').forEach((c) => {
    c.setAttribute('cx', L.x);
    c.setAttribute('cy', L.y);
  });
  if (narrow()) frame();
};
let dwell = [0, 0, 0, 0, 0],
  was = 0,
  inView = true;
const step = (t) => {
  if (inView) {
    const dt = Math.min(60, t - was);
    SPOT.forEach((s, i) => {
      const near = Math.hypot(L.x - s[0], L.y - s[1]) < s[2];
      dwell[i] = near ? dwell[i] + dt : 0;
      if (dwell[i] > 320) see(i);
    });
    const to = Math.max(40, Math.min(1540, L.x - 90)),
      dx = to - man.x,
      go = Math.abs(dx) > 6;
    if (go) {
      man.x += Math.sign(dx) * Math.min(Math.abs(dx), dt * 0.21);
      man.d = 1;
    }
    const k = go ? Math.sin(t / 95) * 13 : 0;
    $('#man').setAttribute('transform', `translate(${man.x} 690) scale(${dx < -40 ? -1 : 1} 1)`);
    $('#man .l1').setAttribute('transform', `rotate(${k} -7 56)`);
    $('#man .l2').setAttribute('transform', `rotate(${-k} 8 56)`);
  }
  was = t;
  requestAnimationFrame(step);
};
new IntersectionObserver(([e]) => (inView = e.isIntersecting)).observe(hero);
const aim = (e) => {
  const r = hero.getBoundingClientRect();
  if (narrow()) {
    L.x = Math.max(0, Math.min(1600, (((e.clientX - r.x) / r.width) * 1.16 - 0.08) * 1600));
    L.y = ((e.clientY - r.y) / r.height) * 900;
  } else {
    const k = Math.max(r.width / 1600, r.height / 900);
    L.x = (e.clientX - r.x - r.width / 2) / k + 800;
    L.y = 900 - (r.bottom - e.clientY) / k;
  }
  put();
};
hero.addEventListener('pointermove', aim);
hero.addEventListener('pointerdown', aim);
addEventListener('resize', () => {
  frame();
  put();
});
frame();
put();
requestAnimationFrame(step);
// before anyone touches it, the torch wanders between the flat and the plot
demo(hero, (t) => {
  L.x = 590 + Math.sin(t * 0.55) * 240;
  L.y = 640 + Math.sin(t * 1.1) * 36;
  put();
});
// keyboard: the arrow keys move the torch once the scene has focus
sc.setAttribute('tabindex', '0');
sc.addEventListener('keydown', (e) => {
  const d = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }[e.key];
  if (!d) return;
  e.preventDefault();
  L.x = Math.max(0, Math.min(1600, L.x + d[0]));
  L.y = Math.max(0, Math.min(900, L.y + d[1]));
  put();
});
if (gs)
  gs.to('#fog ellipse', {
    x: 'random(-46,46)',
    duration: 7,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
    repeatRefresh: true,
    stagger: 1,
  });

// the clock: each part of the page has its hour, and the time in between runs with the scroll
const HR = $$('[data-t]');
onScroll(() => {
  const y = Math.min(scrollY, innerHeight * 0.45),
    a = HR.map((e) => e.getBoundingClientRect().top),
    i = Math.max(
      0,
      a.findLastIndex((t) => t <= y),
    ),
    n = HR[i + 1],
    t0 = +HR[i].dataset.t,
    t = Math.round(n && a[i] <= y ? t0 + ((n.dataset.t - t0) * (y - a[i])) / (a[i + 1] - a[i]) : t0),
    h = ((t / 60) | 0) % 24,
    q = t % 60;
  $('#ct').textContent = `${h % 12 || 12}:${String(q).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  $('#ch').setAttribute('transform', `rotate(${t / 2} 20 20)`);
  $('#cm').setAttribute('transform', `rotate(${q * 6} 20 20)`);
});

// fourteen windows, four floors
const FL = [
  [
    'Who owns it',
    [
      [
        'Unclear title',
        'A gap somewhere in the chain of ownership, found when you try to sell.',
        'Pull the full title history, going back at least 30 years.',
      ],
      ['Sold twice', 'Someone registers a sale of your property with forged or duplicate papers.'],
      [
        'Benami holding',
        'The name on paper isn’t the person who paid. The law can take it away.',
        'Check that the seller’s identity matches every registration document.',
      ],
      [
        'Disputed inheritance',
        'A relative says it’s theirs too, and the record agrees with nobody.',
        'Ask for a legal heir certificate, and a no-objection from everyone.',
      ],
    ],
  ],
  [
    'What the record says',
    [
      ['Mutation not done', 'You bought it, but the revenue record still carries the last owner’s name.'],
      ['A loan against it', 'An old mortgage or charge that was never cleared from the record.'],
      ['Unpaid property tax', 'Dues that build up quietly and can end in the property being attached.'],
      ['Wrong land use', 'Farm land that was never converted, with a house already on it.'],
    ],
  ],
  [
    'Who’s standing on it',
    [
      ['Encroachment', 'Somebody builds a little over the line, then a little more.'],
      ['Boundary dispute', 'Two maps, two fences, and no agreement on where the land ends.'],
      ['Adverse possession', 'Stay long enough without being asked to leave, and a stranger can claim it.'],
    ],
  ],
  [
    'What’s been decided',
    [
      ['A court case', 'A suit is filed on your survey number and nobody writes to you.'],
      [
        'Land acquisition',
        'The government notifies the land. There’s a window to object, and it closes.',
        'Check the local planning authority’s notices for the zone.',
      ],
      [
        'A zoning change',
        'The master plan now shows a road where your plan shows a home.',
        'Check the land use against the approved master plan.',
      ],
    ],
  ],
];
const wn = [];
$('#face').innerHTML = FL.map(
  ([f, w]) =>
    `<div class="flr"><h3>${f}</h3>${w
      .map((x) => {
        wn.push([f, ...x]);
        return `<button type="button" aria-pressed="false">${x[0]}</button>`;
      })
      .join('')}</div>`,
).join('');
const wb = $$('#face button');
const light = (i) => {
  wb.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('#tell').innerHTML =
    `<p class="g">${wn[i][0]}</p><h3>${wn[i][1]}</h3><p>${wn[i][2]}</p>${wn[i][3] ? `<p class="chk"><b>What to check</b>${wn[i][3]}</p>` : ''}`;
  if (gs) gs.from('#tell>*', { y: 12, opacity: 0, duration: 0.4, stagger: 0.05, clearProps: 'all' });
};
wb.forEach((b, i) => (b.onclick = () => light(i)));
light(5);
scrollTabs(wb, light, $('.bld'), { pass: true });

// the pile
const GAP = [
  ['tonight', 'One form.', 'The record moved a few hours ago. You object, and it goes back.', 2],
  [
    'in a month',
    'A form and a visit.',
    'The change has been noticed by someone else too. You need to show up with papers.',
    5,
  ],
  ['in a year', 'A lawyer.', 'Other records have copied the new name. Each one has to be undone.', 9],
  ['in five years', 'A court date.', 'The land may have been sold on, to someone who also believes it’s theirs.', 13],
  [
    'when you sell',
    'No sale.',
    'The buyer’s lawyer finds it before you do. That’s the moment this owner is afraid of.',
    16,
  ],
];
const pile = $('#pile');
pile.innerHTML = Array.from(
  { length: 16 },
  (_, i) =>
    `<i style="bottom:${i * 6.2}%;transform:translateX(${((i * 37) % 22) - 11}px) rotate(${((i * 29) % 7) - 3}deg)"></i>`,
).join('');
let pn = 0;
const gap = () => {
  const [o, w, t, n] = GAP[$('#gR').value];
  $('#gO').textContent = o;
  $('#gW').textContent = w;
  $('#gT').textContent = t;
  [...pile.children].forEach((s, i) => {
    const on = i < n,
      had = i < pn;
    s.style.visibility = on ? '' : 'hidden';
    if (on && !had && gs)
      gs.from(s, {
        y: -260,
        opacity: 0,
        duration: 0.45,
        delay: (i - pn) * 0.05,
        ease: 'bounce.out',
        onComplete: () => (s.style.opacity = ''),
      });
  });
  pn = n;
};
$('#gR').oninput = gap;
gap();
sweep($('#gR'), $('.gapx'), 0, 4);

// four fixes for the locker, then the owner's question to both
const an = $$('.ans'),
  FX = [
    ['Smarter grouping', '“3 documents, sorted into 3 groups.”'],
    ['A status label', '“3 documents, all marked complete.”'],
    ['A summary', '“You have a sale deed, a tax receipt and a will.”'],
    ['A timeline', '“Your last upload was 7 months ago.”'],
  ],
  lk = $('#lk');
$('.fx').innerHTML = FX.map((f) => `<button type="button" aria-pressed="false">${f[0]}</button>`).join('');
const fb = $$('.fx button');
let asked = false;
const fix = (i) => {
  fb.forEach((b, j) => b.setAttribute('aria-pressed', j <= i));
  FX.forEach((_, j) => lk.querySelector('.f' + j).classList.toggle('on', j <= i));
  if (!asked) an[0].textContent = FX[i][1];
};
fb.forEach(
  (b, i) =>
    (b.onclick = () => {
      asked = false;
      an[1].textContent = '…';
      fix(i);
    }),
);
an[1].textContent = '…';
fix(stillPage ? 3 : 0);
scrollTabs(fb, fix, lk, { pass: true });
$('#vb').onclick = () => {
  asked = true;
  fix(3);
  an[0].textContent = '“I have 3 documents. Would you like to add another?”';
  an[1].textContent = '“The flat, yes. The plot, no. The name changed on 3 March. The shop, I couldn’t see.”';
  $('#vb').textContent = 'Ask again';
  if (gs) gs.from(an, { opacity: 0, y: 10, duration: 0.6, stagger: 0.7 });
};

$$('.turn,.qt,.dawn .cl').forEach((e) => stillPage || litUp(e));
