// The five case studies as one walk. The section pins, the mascot jumps down from the corner,
// and scrolling walks it sideways through five worlds. Each world reacts when the mascot gets there.
// The titles stay still on the screen, and the edge of the next world wipes them away.
// WALK.k: 0 while the mascot stands in its corner, 1 while it walks. home-plan.js reads it to move the figure.
const WALK = { k: 0, x: 0, gx: 0, gy: 0, s: 1, l: 0, f: 1, up: false, name: '', tick() {} };
{
  const KEYS = Object.keys(CASE),
    ASK = 'Which trucks need me today?',
    TEAM = ['Farida', 'Neha', 'Anand', 'Thomas', 'Sudha'],
    pic = (c, f) => `${SITE}case-studies/${c}/images/${f}`,
    truck = (x, t, bad) =>
      `<span class="tr${bad ? ' bad' : ''}" style="left:${x}%"><i>${t}</i><img src="${pic('kestrel', 'truck.svg')}" alt=""></span>`;
  const SCENE = {
    approach: `<div class="fr fp" style="left:33%"><img src="${pic('approach', 'mobile-home.webp')}" alt=""></div><div class="fr fw" style="left:58%"><img src="${pic('approach', 'web-dashboard.webp')}" alt=""></div><div class="inv2"><b>Interview, Thursday 11:00</b><span></span></div>`,
    fleetly: `${truck(4, 'Fine')}${truck(27, 'Service today', 1)}<div class="fp fa" style="left:51%"><div class="ask"></div><div class="ans"><b>Critical</b>2 of these trucks need service before their next trip.</div></div>${truck(68, 'Fine')}${truck(90, 'Service today', 1)}`,
    kestrel: `<div class="fix"><svg><line/></svg><img class="brd" src="${pic('kestrel', 'kestrel.webp')}" alt=""></div>${[
      ['Stores, on plan', 34, 210],
      ['Paint, 61% of plan', 60, 130, 1],
      ['Trim, on plan', 86, 230],
    ]
      .map(
        ([t, x, y, b]) =>
          `<span class="shp${b ? ' bad' : ''}" style="left:${x}%;bottom:calc(var(--k)*${y})">${t}</span>`,
      )
      .join('')}`,
    lynx: `<svg class="gate" style="left:32%" viewBox="0 190 640 186"><g class="car">${SUV.replace('<svg ', '<svg x="34" y="222" width="400" height="152" ').replace(/ (role|aria-label)="[^"]*"/g, '')}</g><g class="arm"><rect x="300" y="256" width="196" height="12" rx="3" fill="#fff"/><path d="M316 256h26l-9 12h-26zM372 256h26l-9 12h-26zM428 256h26l-9 12h-26z" fill="#d8210f"/></g><path d="M482 230h20v144h-20z" fill="#26302a"/><circle class="lamp" cx="492" cy="216" r="14"/><g font-size="21" font-weight="600" fill="#111"><text class="no" x="518" y="223">On hold</text><text class="ok" x="518" y="223">Clear to move</text></g></svg>`,
    ibis:
      TEAM.map(
        (n, i) =>
          `<span class="door" style="--i:${i}"><img src="${pic('ibis', `person-${n.toLowerCase()}.webp`)}" alt=""><b>${n}</b></span>`,
      ).join('') +
      '<span class="fil"><b></b><svg viewBox="0 0 120 86"><path d="M8 14q0-6 6-6h30q5 0 8 5l4 7h50q6 0 6 6v54H8z" fill="#dcbd78"/><path d="M22 4h78v60H22z" fill="#fff"/><path d="M34 18h46M34 29h54" stroke="#b9c1e6" stroke-width="5"/><path d="M4 34h112l-6 46q-.6 4-5 4H15q-4.400 0-5-4z" fill="#f0d9a6"/></svg></span>',
  };
  const text = (k, m) =>
    `<div class="tx"><b>${CASE[k].t}</b><h3>${CASE[k].q}</h3><p>${CASE[k].d}</p><a class="btn1" href="${SITE}case-studies/${k}/index.html">Read ${CASE[k].t}${m ? `<small>${m}</small>` : ''}</a></div>`;
  // min: the reading time of the case studies that fit into the visitor's minutes, by key
  WALK.html = (min) =>
    `<div class="wlk"><div class="vw"><div class="trk"><div class="wd w-in"><div class="tx"><h2>Five products I’ve designed</h2><p>${stillPage ? 'Each one opens as a full case study.' : 'Keep scrolling. I’ll walk you through them.'}</p></div><i class="gr"></i></div>${KEYS.map(
      (k) =>
        `<section class="wd w-${k}" aria-label="${CASE[k].t}">${text(k, min[k])}<div class="sc" aria-hidden="true">${SCENE[k]}</div><i class="gr"></i>${k === 'kestrel' ? '<p class="cr">Kestrel photo: <a href="https://commons.wikimedia.org/wiki/File:Common_kestrel_hovering.jpg">Alexis Lours</a>, CC BY 2.0</p>' : ''}</section>`,
    ).join(
      '',
    )}</div><nav class="hop" aria-label="Case studies">${KEYS.map((k) => `<button type="button" data-k="${k}">${CASE[k].t}</button>`).join('')}</nav>${$('#wk') ? '' : `<div class="wk dk mine" aria-hidden="true"><svg viewBox="-60 -100 120 102"><g class="bd"><g class="la">${LEG(-1)}</g><g class="lb">${LEG(1)}</g>${TORSO}<g class="ar">${arm(-1, 'up')}${arm(1, 'up')}</g><g class="ad">${arm(-1, 'down')}${arm(1, 'down')}</g>${HEAD}</g></svg></div>`}</div></div>`;

  // what each world does. q: how far the mascot is through it, from 0 to 1. l: its left edge on the screen
  const ease = (t) => t * t * (3 - 2 * t),
    span = (q, a, b) => clamp01((q - a) / (b - a)),
    ACT = {
      approach(e, q) {
        const a = 0.39,
          b = 0.76,
          t = clamp01((q - a) / (b - a)),
          lift = ease(span(q, a - 0.04, a + 0.03)) * (1 - ease(span(q, b - 0.02, b + 0.05))),
          c = e.querySelector('.inv2'),
          u = WALK.unit;
        c.style.transform = `translate(${(a + (b - a) * t) * e._w}px,${-(q < (a + b) / 2 ? 200 : 170) * u * (1 - lift) - (WALK.head + 4) * lift}px) translateX(-50%) rotate(${WALK.l * 0.5 * lift}deg)`;
        c.classList.toggle('ok', q > b);
        c.lastChild.textContent = q > b ? 'Both sides know' : q > a ? 'On its way' : 'Accepted';
        return q > a && q < b;
      },
      fleetly(e, q) {
        e.querySelector('.ask').textContent = ASK.slice(0, Math.round(ASK.length * span(q, 0.24, 0.46)));
        e.classList.toggle('done', q > 0.49);
      },
      kestrel(e, q, l, W) {
        const s = [...e.querySelectorAll('.shp')],
          n = s.reduce((m, x, i) => (Math.abs(x._x - q) < Math.abs(s[m]._x - q) ? i : m), 0),
          o = q > 0.2;
        s.forEach((x, i) => x.classList.toggle('at', o && i === n));
        const b = e.querySelector('.brd'),
          ln = e.querySelector('line'),
          H = e.offsetHeight;
        ln.classList.toggle('on', o);
        ln.classList.toggle('bad', n === 1);
        [
          ['x1', b.offsetLeft + b.offsetWidth * 0.09],
          ['y1', b.offsetTop + b.offsetHeight * 0.69],
          ['x2', l + s[n].offsetLeft],
          ['y2', H - e.lastElementChild._g - s[n]._y],
        ].forEach(([k, v]) => ln.setAttribute(k, v));
      },
      lynx(e, q) {
        e.classList.toggle('on', q > 0.44);
        e.querySelector('.car').setAttribute('transform', `translate(${ease(span(q, 0.5, 1.02)) * 760})`);
      },
      ibis(e, q) {
        const i = Math.max(0, Math.min(4, Math.floor((q - 0.33) / 0.13))),
          f = e.querySelector('.fil'),
          end = q > 0.915;
        f.style.setProperty('--i', i);
        f.firstChild.textContent = end ? 'Signed off' : 'Waiting for ' + TEAM[i];
        f.classList.toggle('ok', end);
        [...e.querySelectorAll('.door')].forEach((d, j) => d.classList.toggle('at', j === i));
      },
    };

  WALK.start = (sec) => {
    const el = sec.querySelector('.wlk'),
      vw = el.firstChild,
      trk = vw.firstChild,
      W0 = [...trk.children],
      nav = vw.querySelector('.hop'),
      mine = vw.querySelector('.mine');
    let W = 0,
      H = 0,
      max = 0,
      end = 0,
      gx0 = 0,
      v = 0,
      far = 0,
      last = 0;
    const lay = () => {
      sec.style.marginLeft = 0;
      W = document.documentElement.clientWidth;
      sec.style.width = W + 'px';
      sec.style.marginLeft = -sec.getBoundingClientRect().left + 'px';
      H = vw.offsetHeight;
      const g = W0[1].querySelector('.gr').offsetHeight;
      WALK.unit = parseFloat(getComputedStyle(vw.querySelector('.inv2')).getPropertyValue('width')) / 236;
      gx0 = W * (W < 861 ? 0.3 : 0.36);
      W0.forEach((e) => {
        e._w = e.offsetWidth;
        e._l = e.offsetLeft;
        e.querySelector('.gr').style.backgroundPositionX = -e._l + 'px';
      });
      vw.querySelectorAll('.shp').forEach((x) => {
        x._x = parseFloat(x.style.left) / 100;
        x._y = parseFloat(getComputedStyle(x).bottom) + x.offsetHeight / 2;
      });
      vw.querySelector('.w-kestrel').lastElementChild._g = g;
      max = trk.scrollWidth - W;
      end = W * 0.56;
      far = max + end;
      if (!stillPage) el.style.height = H + far * (W < 861 ? 0.85 : 0.66) + 'px';
      WALK.feet = g * 0.5;
      WALK.s = (150 * WALK.unit) / 86;
      WALK.head = 92 * WALK.s + WALK.feet - g;
      paint();
    };
    const paint = () => {
      const x = Math.min(v, max);
      WALK.x = v;
      WALK.gx = gx0 + v - x;
      WALK.up = false;
      if (!stillPage) trk.style.transform = `translateX(${-x}px)`;
      W0.forEach((e, i) => {
        const l = stillPage ? 0 : e._l - x,
          on = l < W && l + e._w > 0;
        if (!on && !e._on) return;
        e._on = on;
        e.style.setProperty('--wl', -l + 'px');
        const k = KEYS[i - 1],
          q = stillPage ? { kestrel: 0.6, lynx: 0.48 }[k] || 1 : (WALK.gx - l) / e._w;
        if (k && ACT[k](e, q, l, W)) WALK.up = true;
        if (q >= 0 && q < 1) WALK.name = k ? CASE[k].t : '';
      });
      [...nav.children].forEach((b) => b.toggleAttribute('aria-current', CASE[b.dataset.k].t === WALK.name));
      if (mine) {
        const u = WALK.s,
          amp = Math.min(1, Math.abs(WALK.l) / 3),
          ph = v / (u * 13);
        mine.style.transform = `translate(${WALK.gx - 60 * u}px,${H - WALK.feet - 100 * u - Math.abs(Math.sin(ph)) * amp * 4 * u}px)`;
        mine.style.width = 120 * u + 'px';
        mine.style.height = 102 * u + 'px';
        mine.classList.toggle('dk', !WALK.up);
        mine.style.setProperty('--fx', WALK.f);
        mine.querySelector('.bd').setAttribute('transform', `rotate(${WALK.l}) scale(${WALK.f} 1)`);
        ['.la', '.lb'].forEach((c, i) =>
          mine
            .querySelector(c)
            .setAttribute('transform', `translate(0 ${-Math.max(0, (i ? -1 : 1) * Math.sin(ph)) * amp * 6})`),
        );
      }
      if ($('#wk')) {
        tickHero();
        // the walk glides on after the last scroll, so the name in the bar has to follow it
        if (WALK.k > 0.98) $('#nn').textContent = WALK.name || PART.cases.n;
      }
    };
    const state = { v: 0 },
      step = () => {
        const d = state.v - v;
        v = state.v;
        if (Math.abs(d) > 0.6) WALK.f = Math.sign(d);
        WALK.l += (Math.max(-8, Math.min(8, d * 0.45)) - WALK.l) * 0.25;
        paint();
      };
    WALK.tick = (h, big) => {
      if (!el.isConnected) return;
      const r = el.getBoundingClientRect(),
        dock = big ? 210 : 130,
        t = stillPage ? 0 : Math.min(clamp01(1 - r.top / (h * 0.5)), clamp01((r.bottom - dock) / (h * 0.62 - dock)));
      WALK.k = ease(t);
      WALK.gy = Math.min(r.bottom, h) - WALK.feet;
      const to = clamp01(-r.top / (r.height - H)) * far;
      if (stillPage || to === last) return;
      last = to;
      if (gs)
        gs.to(state, {
          v: to,
          duration: 0.55,
          ease: 'power3.out',
          overwrite: true,
          onUpdate: step,
          onComplete: () => gs.to(WALK, { l: 0, duration: 0.3, onUpdate: paint }),
        });
      else {
        state.v = to;
        step();
      }
    };
    // the row of names, and the keyboard, go straight to a world
    const seek = (k, how) => {
      const e = trk.querySelector('.w-' + k),
        r = el.getBoundingClientRect();
      if (!stillPage) scrollTo({ top: r.top + scrollY + (e._l / far) * (r.height - H) + 2, behavior: how });
    };
    nav.onclick = (e) => e.target.dataset.k && seek(e.target.dataset.k, 'smooth');
    trk.addEventListener('focusin', (e) => {
      const k = KEYS[W0.indexOf(e.target.closest('.wd')) - 1];
      if (k && e.target.matches(':focus-visible')) seek(k, 'instant');
    });
    new ResizeObserver(lay).observe(document.documentElement);
    lay();
  };
}
