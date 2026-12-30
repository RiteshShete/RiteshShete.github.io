// Chowki, second half: the picture that goes from dusk to night to morning, and Ritesh's boards and wireframes walked as three rounds.
// Box text and sticky notes come from the research boards in images/. The screens are the live app in prototype.js.
{
  const IM = (id) => `${SITE}playground/chowki/images/${id}.webp`;

  // ---- the picture: night falls over it in the first scene and lifts in the last one ----
  $$('[data-pic]').forEach((el, k) => {
    el.innerHTML = `<svg viewBox="0 0 1472 828" preserveAspectRatio="xMidYMid slice"><defs><clipPath id="cp${k}"><path d="M756 474h42v32h-42z"/></clipPath><radialGradient id="gl${k}"><stop stop-color="#d9ffd0" stop-opacity=".85"/><stop offset=".3" stop-color="#a9e6a0" stop-opacity=".3"/><stop offset="1" stop-color="#a9e6a0" stop-opacity="0"/></radialGradient><mask id="ms${k}"><radialGradient id="mg${k}"><stop stop-color="#fff"/><stop offset=".45" stop-color="#999"/><stop offset="1" stop-color="#000"/></radialGradient><ellipse cx="742" cy="528" rx="190" ry="150" fill="url(#mg${k})"/></mask><linearGradient id="tp${k}" x2="0" y2="1"><stop stop-color="#08202c" stop-opacity=".82"/><stop offset=".62" stop-color="#08202c" stop-opacity="0"/></linearGradient></defs>
<image href="${IM('watchman')}" width="1472" height="828"/><path d="M0 0h1472v828H0z" fill="url(#tp${k})"/><g class="nt"><path d="M0 0h1472v828H0z" fill="#101d4a" style="mix-blend-mode:multiply"/><path d="M0 0h1472v828H0z" fill="#0a1020" opacity=".62"/>${Array.from({ length: 64 }, (_, i) => `<circle cx="${(i * 211 + 40) % 1472}" cy="${((i * 67) % 400) + 8}" r="${0.8 + (i % 4) * 0.45}" fill="#dfe6f7" opacity="${0.35 + (i % 4) * 0.18}"/>`).join('')}<image href="${IM('watchman')}" width="1472" height="828" mask="url(#ms${k})" opacity=".5"/><circle cx="777" cy="492" r="130" fill="url(#gl${k})" opacity=".8"/><image href="${IM('watchman')}" width="1472" height="828" clip-path="url(#cp${k})"/></g></svg>`;
    const nt = el.querySelector('.nt'),
      sc = el.closest('[data-t]');
    if (stillPage) {
      nt.style.opacity = 0;
      return;
    }
    onScroll(() => {
      const r = sc.getBoundingClientRect(),
        p = clamp01(-r.top / Math.max(1, r.height - innerHeight));
      nt.style.opacity = k ? 1 - clamp01(p * 1.15) : clamp01(p * 1.1);
    });
  });

  const { groups: G, shots: SH } = CHOWKI;
  protoDialog(
    'chowki-app',
    'Chowki prototype',
    '<div class="pside"><p class="pcue" aria-live="polite"></p><button type="button" class="btn aw" data-c="away">Put the phone away</button></div>',
  );

  // ---- a phone inside the story: the live app, told which screen to be on. on(action) may answer a tap itself ----
  function phone(el, on) {
    const a = document.createElement('chowki-app');
    a.setAttribute('walk', '');
    a.setAttribute('guide', '');
    a.setAttribute('role', 'group');
    el.append(a);
    if (on)
      a.addEventListener('tap', (e) => {
        if (on(e.detail)) e.preventDefault();
      });
    return (id) => {
      if (a.s.sid !== id) a.go(id);
    };
  }
  const BD = [
    ['board-problem', 'The problem'],
    ['board-narrative', 'The story behind the problem'],
    ['board-issues', 'What goes wrong with property'],
    ['board-guardian', 'Locker or guardian'],
    ['board-model', 'What the product is made of'],
    ['board-loop', 'What Chowki does all day'],
    ['board-flow1', 'Round one: a new property'],
    ['board-flow2', 'Round two: a quick look'],
    ['board-flow3', 'Round three: something changed'],
    ['board-deadlock', 'Dead ends'],
  ];

  // ---- the viewer for the boards ----
  const vw = $('#vw'),
    [vP, vN] = $$('.pn button');
  let vi = 0;
  const show = () => {
    const [id, t] = BD[vi],
      im = vw.querySelector('img');
    im.src = IM(id);
    im.alt = t;
    const bx = vw.querySelector('.im'),
      mid = () => bx.scrollTo((bx.scrollWidth - bx.clientWidth) / 2, 0);
    mid();
    im.decode().then(mid, mid);
    vw.querySelector('.c').textContent = 'Research board';
    $('#vwT').textContent = t;
    vP.disabled = !vi;
    vN.disabled = vi === BD.length - 1;
  };
  const openBd = (id) => {
    vi = BD.findIndex((b) => b[0] === id);
    show();
    vw.showModal();
  };
  const turn = (d) => {
    if (BD[vi + d]) {
      vi += d;
      show();
    }
  };
  vP.onclick = () => turn(-1);
  vN.onclick = () => turn(1);
  vw.querySelector('.x').onclick = () => vw.close();
  vw.onclick = (e) => {
    if (e.target === vw) vw.close();
  };
  vw.onkeydown = (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) turn(d);
  };

  // ---- the object model: a branch of the tree, and the tab it became ----
  {
    const p = phone($('#om .ph')),
      to = ['e1', 'e2', 'e3b', 'c2a'],
      bs = $$('.br4 button'),
      go = (i) => {
        bs.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
        p(to[i]);
      };
    bs.forEach((b, i) => (b.onclick = () => go(i)));
    go(0);
    scrollTabs(bs, go, $('#om'));
  }

  // ---- three rounds. s start, b step, d decision, g data, e end: [kind, text, screen, caption, sticky note] ----
  const RD = [
    {
      t: 'A new property joins the round',
      f: 'board-flow1',
      s: 'a1',
      n: [
        [
          's',
          'Land on Chowki',
          'a1',
          'It says what it does before it asks for anything.',
          'Must not feel stuck or unclear what to do.',
        ],
        ['b', 'Guided onboarding, with one clear button'],
        ['b', 'Claim a property', 'a2'],
        ['b', 'Enter a survey number or an address', 'a2b', 'One field, with an example of what to type.'],
        ['b', 'Property identified. No document required', 'a3', , 'Reduces drop-off at this exact step.'],
        [
          'd',
          'Add a proof document?',
          'a3',
          ,
          ,
          1,
          [
            ['Upload', [['b', 'Document attached', 'a3b']]],
            ['Skip', [['b', 'Carry on without a document', 'a3', 'Chowki starts watching either way.']]],
          ],
        ],
        ['b', 'Fetch begins', 'a4', 'It names the three things it’s doing, so the wait makes sense.'],
        ['g', 'Checking records…'],
        ['b', 'Fetch complete. A partial result is normal', 'a5'],
        [
          'd',
          'What did the first check find?',
          'a6',
          'No status on the card until a check has finished.',
          ,
          2,
          [
            ['Still checking', [['b', 'Checking more sources, and saying so clearly']]],
            ['All clear', [['b', 'Everything looks good. No issues found', 'a7a']]],
            [
              'Issues',
              [
                [
                  'b',
                  'Needs your attention: the last owner is still on the record',
                  'a7b',
                  'One reason, in plain words, and one button.',
                ],
                [
                  'b',
                  'A way to resolve it, with the next steps',
                  'mut',
                  'What it blocks, where to go, and the papers to take.',
                ],
              ],
            ],
          ],
        ],
        [
          'e',
          'Show what couldn’t be fetched, so the owner can add it',
          'a9',
          'Each line says where the paper lives.',
          'Never framed as the user having failed a task.',
        ],
      ],
    },
    {
      t: 'Nothing’s wrong, they’re just looking',
      f: 'board-flow2',
      s: 'b1',
      n: [
        ['s', 'Open Chowki', 'b1', , 'Casual, no urgency.'],
        ['b', 'Home, with a status card for each property', , 'Three properties, three different answers.'],
        [
          'd',
          'Back after a long gap?',
          'b1',
          ,
          ,
          0,
          [
            [
              'Yes, months',
              [['b', '“While you were away”', 'b4', '57 checks in one sentence, with the one that needs you on top.']],
            ],
            ['No, recent', []],
          ],
        ],
        ['b', 'Tap a property card'],
        ['b', 'Property detail view', 'e1', , 'Name, last checked, timeline, documents.'],
        [
          'd',
          'Summary popup',
          ,
          ,
          ,
          0,
          [
            ['No issues', [['b', '“All clear”', 'b3a', '“Checked 57 times” is the proof that somebody was looking.']]],
            [
              'Issues',
              [['b', '“This needs attention”', 'b3b', 'The same sheet and the same count. Only the answer changes.']],
            ],
          ],
        ],
        ['e', 'Return home', 'b1'],
      ],
    },
    {
      t: 'Something changed on the record',
      f: 'board-flow3',
      s: 'c1u',
      n: [
        [
          's',
          'Notification: a property needs attention',
          'c1u',
          'The alert goes to the owner. Nobody has to open the app to find out.',
        ],
        ['b', 'Opens directly to the change record', 'c2f', 'What changed, when, and that it wasn’t you.'],
        [
          'b',
          'A resolution card is made',
          'c3f',
          ,
          ,
          ,
          ,
          [
            'What this means for the owner',
            'What to do, step by step',
            'A folder with exactly the papers needed',
            'Hard copies by courier, on request',
          ],
        ],
        ['b', 'The owner reviews it and takes action'],
        [
          'd',
          'What kind of issue is it?',
          ,
          'Pick the other one and the whole tone changes.',
          ,
          0,
          [
            [
              'False claim',
              [
                [
                  'b',
                  'False claim or fraudulent registration',
                  'c2f',
                  ,
                  'Calm, plain tone. States what happened clearly.',
                ],
                ['b', 'The owner learns their rights and the next steps', 'c3f', '“This needs a lawyer, not a form.”'],
                [
                  'd',
                  'Is legal help needed?',
                  'c3f',
                  ,
                  ,
                  0,
                  [
                    [
                      'Yes',
                      [
                        ['b', 'Pointed to legal help', 'c3l', 'Say yes, and the property moves to “In progress”.'],
                        ['b', 'Papers for the legal process', 'pack'],
                      ],
                    ],
                    [
                      'No',
                      [
                        ['b', 'The owner goes ahead alone', 'c3f'],
                        ['b', 'Papers to resolve it', 'pack'],
                      ],
                    ],
                  ],
                ],
                ['b', 'Hard copies by courier, on request'],
                ['e', 'Escalated the right way', 'e5', 'Chowki keeps checking while the lawyer works.'],
              ],
            ],
            [
              'Routine tax',
              [
                [
                  'b',
                  'Routine tax filing',
                  'c1r',
                  '“A routine reminder”, not “needs you”.',
                  'Lighter tone. Seasonal, expected, not alarming.',
                ],
                ['b', 'Step-by-step filing guidance', 'c2r'],
                ['b', 'The papers it needs', 'c3r', '“This is routine. It happens every year.”'],
                [
                  'b',
                  'The owner completes the filing',
                  'r4a',
                  'Marked as resolved, but not clear yet. Chowki checks first.',
                ],
                ['e', 'Issue resolved', 'r4b'],
              ],
            ],
          ],
        ],
      ],
    },
  ];
  // taps on the phone that belong to the round: 1 walks on, a list makes the choice at that decision. Anything else just works in the app
  const LH = 'Is legal help needed?',
    PD = 'Add a proof document?',
    ON = {
      a1: { add: 1 },
      a2: { go: 1, eg: 1 },
      a2b: { go: 1 },
      a3: { attach: [PD, 0], skip: [PD, 1] },
      a3b: { skip: 1 },
      a5: { home: 1 },
      a6: { open: 1 },
      a7b: { todo: 1 },
      mut: { pack: 1, mark: 1 },
      b1: { open: 1 },
      b4: { open: 1 },
      b3a: { shut: 1 },
      c1u: { note: 1 },
      c1r: { note: 1 },
      c2f: { todo: 1 },
      c2r: { todo: 1 },
      c3f: { lawyer: [LH, 0], pack: [LH, 1] },
      c3l: { yes: 1 },
      pack: { save: 1, send: 1 },
      c3r: { pack: 1, mark: 1 },
      r4a: { home: 1 },
    };
  // on a phone each round is one fixed stage, and the scroll walks the boxes through it
  const PIN = matchMedia('(max-width:760px) and (min-height:520px)');

  RD.forEach((R, ri) => {
    const el = document.createElement('article');
    el.className = 'rd';
    el.innerHTML = `<div class="gd"><header><p class="no">Round ${ri + 1} of 3<span></span></p><h3>${R.t}</h3><div class="obs"><button type="button" class="ob" data-proto data-shot="${R.s}">Play this round</button><button type="button" class="ob" data-bd>See my board</button></div></header><div class="wm" aria-hidden="true"><svg viewBox="-44 -44 104 144"><defs><linearGradient id="be${ri}"><stop stop-color="#ffc65c" stop-opacity=".5"/><stop offset="1" stop-color="#ffc65c" stop-opacity="0"/></linearGradient></defs><g class="bm"><path d="M46 28L330-34v128z" fill="url(#be${ri})"/></g>${MAN}</svg></div><ol></ol><div class="pc"><div class="ph"></div><button type="button" class="big" data-proto>Enlarge</button></div></div>`;
    $('#rounds').append(el);
    el.querySelector('[data-bd]').onclick = () => openBd(R.f);
    const ol = el.querySelector('ol'),
      pc = el.querySelector('.pc'),
      pick = {};
    let L = [],
      li = [],
      at = -1,
      sy = 0;
    // the path as it stands: every box up to a decision, then the chosen branch
    const walk = (ns, key, shot) => {
      ns.forEach((n, i) => {
        const id = `${key}.${i}`,
          b = { id, k: n[0], t: n[1], shot: (shot = n[2] || shot), cap: n[3], note: n[4], opt: n[6], four: n[7] };
        L.push(b);
        if (n[6]) {
          b.pick = pick[id] ?? n[5];
          shot = walk(n[6][b.pick][1], `${id}.${b.pick}`, shot);
        }
      });
      return shot;
    };
    const build = () => {
      L = [];
      walk(R.n, 'r', '');
      el.style.setProperty('--n', L.length);
      ol.innerHTML = L.map(
        (b, i) =>
          `<li class="${b.k}"><div class="nd">${b.t}${b.opt ? `<span class="op" role="group" aria-label="${b.t}">${b.opt.map((o, j) => `<button type="button" data-b="${i}" data-o="${j}" aria-pressed="${b.pick === j}">${o[0]}</button>`).join('')}</span>` : ''}${b.four ? `<ul>${b.four.map((f) => `<li>${f}</li>`).join('')}</ul>` : ''}</div>${b.note ? `<p class="st">${b.note}</p>` : ''}${b.cap ? `<p class="cp">${b.cap}</p>` : ''}</li>`,
      ).join('');
      li = [...ol.children];
      at = -1;
    };
    const choose = (i, o) => {
      pick[L[i].id] = o;
      build();
      if (pin) goTo(i, 1);
      read();
      ol.querySelector(`[data-b="${i}"][data-o="${o}"]`).focus({ preventScroll: true });
      if (gs && !pin)
        gs.from(li.slice(i + 1, i + 4), { y: 22, opacity: 0, duration: 0.4, stagger: 0.06, clearProps: 'all' });
    };
    ol.onclick = (e) => {
      const b = e.target.closest('button');
      if (b) choose(+b.dataset.b, +b.dataset.o);
    };
    let pin = false;
    const goTo = (i, now) => {
      const r = (pin ? el : li[i])?.getBoundingClientRect();
      if (r)
        scrollTo({
          top:
            scrollY +
            r.top +
            (pin ? ((i + 0.5) / li.length) * (r.height - innerHeight) : r.height / 2 - innerHeight / 2),
          behavior: stillPage || now ? 'instant' : 'smooth',
        });
    };
    const ph = phone(el.querySelector('.ph'), (a) => {
      const c = ON[L[at]?.shot]?.[a];
      if (!c) return false;
      if (c !== 1) {
        const d = L.findIndex((b, i) => i >= at && b.t === c[0]);
        if (d >= 0) {
          choose(d, c[1]);
          goTo(d + 1);
          return true;
        }
      }
      const n = L.findIndex((b, i) => i > at && b.shot !== L[at].shot);
      if (n < 0) return false;
      goTo(n);
      return true;
    });
    const mode = () => {
      pin = PIN.matches && !stillPage;
      el.classList.toggle('pin', pin);
      at = -1;
    };
    PIN.addEventListener('change', mode);
    mode();
    const wm = el.querySelector('.wm svg'),
      bm = el.querySelector('.bm'),
      l1 = wm.querySelector('.l1'),
      l2 = wm.querySelector('.l2');
    function read() {
      const r = el.getBoundingClientRect(),
        h = innerHeight;
      if (r.bottom < -h || r.top > h * 2) return;
      let i = 0,
        best = 1e9;
      if (pin) {
        const p = clamp01(-r.top / (r.height - h));
        i = Math.min(li.length - 1, Math.floor(p * li.length));
        el.style.setProperty('--p', p);
      } else
        li.forEach((e, j) => {
          const b = e.firstElementChild.getBoundingClientRect(),
            d = Math.abs(b.top + b.height / 2 - h / 2);
          if (d < best) {
            best = d;
            i = j;
          }
        });
      if (i !== at) {
        at = i;
        li.forEach((e, j) => {
          e.classList.toggle('at', j === i);
          e.classList.toggle('past', j < i);
        });
        el.querySelector('.no span').textContent = `, box ${i + 1} of ${li.length}`;
        ph(L[i].shot);
        pc.querySelector('.big').dataset.shot = L[i].shot;
      }
      const w = wm.getBoundingClientRect();
      if (w.width && !stillPage) {
        if (!pin) {
          const b = li[i].firstElementChild.getBoundingClientRect(),
            u = w.height / 144,
            x = w.left + 90 * u,
            y = w.top + 72 * u;
          bm.style.transform = `rotate(${Math.max(-0.5, Math.min(0.5, Math.atan2(b.top + b.height / 2 - y, b.left + b.width / 3 - x)))}rad)`;
        }
        const k = Math.sin(scrollY / 26) * (scrollY === sy ? 0 : 13);
        sy = scrollY;
        l1.setAttribute('transform', `rotate(${k} -7 56)`);
        l2.setAttribute('transform', `rotate(${-k} 8 56)`);
      }
    }
    build();
    onScroll(read);
  });

  // ---- four dead ends, and the fog lifting off each one ----
  const DE = [
    [
      'e7',
      'The portal didn’t answer',
      'Retry quietly in the background, give a reason, and never ask the owner to try again.',
    ],
    ['e7b', 'It still doesn’t answer', 'This isn’t a blip. Say it needs a person, and say who to go to.'],
    ['e9', 'The record was never made', 'A fact about the property, not a failure. Explain how it gets created.'],
    ['e3', 'Too many papers', 'Not a data problem. Show a count, and open the list only when asked.'],
  ];
  $('#fogs').innerHTML = DE.map(
    (d) =>
      `<button type="button" data-proto data-shot="${d[0]}"><span class="cr"><chowki-app shot="${d[0]}" flat></chowki-app><i></i></span><b>${d[1]}</b><span>${d[2]}</span></button>`,
  ).join('');
  $$('#fogs button').forEach((b, i) => {
    const f = b.querySelector('i');
    if (stillPage) {
      f.style.opacity = 0;
      return;
    }
    scrub(
      b,
      (p) => {
        const q = clamp01(p * (innerWidth > 1000 ? 1.75 : 1) - (innerWidth > 1000 ? i * 0.22 : 0));
        f.style.opacity = 1 - q;
        f.style.transform = `translate(${q * 46}%,${q * 12}%)`;
      },
      0.8,
      0.22,
    );
  });

  // ---- the guard room: every wireframe on one wall, seen by torch ----
  const wall = $('#wall'),
    W = Object.entries(SH).filter(([, w]) => w[0] < 9),
    cnt = G.map((_, g) => W.filter(([, w]) => w[0] === g).length);
  wall.innerHTML =
    W.map(
      ([id, w]) => `<button type="button" data-proto data-shot="${id}" data-g="${w[0]}" aria-label="${w[1]}"></button>`,
    ).join('') + '<div class="dkn" aria-hidden="true"></div>';
  new IntersectionObserver(
    ([e], o) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      $$('#wall button').forEach((b) => (b.innerHTML = `<chowki-app shot="${b.dataset.shot}" flat></chowki-app>`));
    },
    { rootMargin: '1400px' },
  ).observe(wall);
  $('.fil').innerHTML = [`All ${W.length}`, ...G.map((g, i) => `${g} (${cnt[i]})`)]
    .map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`)
    .join('');
  $$('.fil button').forEach(
    (b, i) =>
      (b.onclick = () => {
        $$('.fil button').forEach((x) => x.setAttribute('aria-pressed', x === b));
        wall.classList.toggle('on', i > 0);
        $$('#wall button').forEach((w) => w.classList.toggle('off', i > 0 && +w.dataset.g !== i - 1));
      }),
  );
  const beam = (x, y) => {
    wall.style.setProperty('--x', x + 'px');
    wall.style.setProperty('--y', y + 'px');
  };
  let mine = false;
  wall.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mine = true;
    const r = wall.getBoundingClientRect();
    beam(e.clientX - r.x, e.clientY - r.y);
  });
  wall.addEventListener('pointerleave', () => (mine = false));
  onScroll(() => {
    if (mine) return;
    const r = wall.getBoundingClientRect(),
      y = innerHeight * 0.5 - r.top;
    beam(r.width * (0.5 + 0.36 * Math.sin(y / 170)), Math.max(0, Math.min(r.height, y)));
  });
  $('#strip').innerHTML = BD.map(
    (b) => `<button type="button"><span><img src="${IM(b[0])}" alt="" loading="lazy"></span>${b[1]}</button>`,
  ).join('');
  $$('#strip button').forEach((b, i) => (b.onclick = () => openBd(BD[i][0])));
}
