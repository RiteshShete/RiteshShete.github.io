// "Next case study" cards. The links are plain HTML; this adds the scene and makes it react.
// With a mouse or keyboard a card plays on hover or focus. On touch it plays while it is in the middle of the screen.
function nxArt() {
  const TX = 0.8,
    TY = 0.93,
    still = matchMedia('(prefers-reduced-motion:reduce)').matches,
    touch = matchMedia('(hover:none)');
  const art = {
    'nx-lynx': () =>
      `<svg class="art" viewBox="0 0 600 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M-900 372H1500V480H-900z" fill="#3a4448"/><path d="M-900 396H1500" stroke="#ffdf1f" stroke-width="5" stroke-dasharray="44 28"/><g class="car">${SUV.replace('<svg ', '<svg x="34" y="222" width="400" height="152" ').replace(/ (role|aria-label)="[^"]*"/g, '')}</g><g class="arm"><rect x="300" y="256" width="196" height="12" rx="3" fill="#fff"/><path d="M316 256h26l-9 12h-26zM372 256h26l-9 12h-26zM428 256h26l-9 12h-26z" fill="#d8210f"/></g><path d="M482 230h20v142h-20z" fill="#26302a"/><circle class="lamp" cx="492" cy="216" r="15"/><g font-size="20" font-weight="600" fill="#111"><text class="no" x="516" y="212">On<tspan x="516" dy="23">hold</tspan></text><text class="ok" x="516" y="212">Clear to<tspan x="516" dy="23">move</tspan></text></g></svg>`,
    'nx-ib': () =>
      `<svg class="art" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><path d="M186 226q0-10 10-10h112q8 0 13 8l9 14h230q10 0 10 10v182H186z" fill="#dcbd78"/><g class="pg"><rect x="212" y="162" width="320" height="250" rx="4" fill="#fff"/><g font-size="19" font-weight="600" fill="#12123f"><text class="no" x="236" y="200">Waiting for Sudha to sign</text><text class="ok" x="236" y="200">Signed off</text></g><path d="M236 274h150" stroke="#12123f" stroke-width="1.5"/><path class="pen" pathLength="1" d="M242 262c8-20 17-24 16-12s-12 21-6 17 12-19 15-13-5 17 1 10 10-11 11-4-3 9 5 3 9-11 10-4-3 8 6 2 18-8 38-4" fill="none" stroke="#1d2a8c" stroke-width="3" stroke-linecap="round"/><path d="M420 256h84M420 270h56" stroke="#dfe3f3" stroke-width="8"/></g><path d="M168 302q-1-10 9-10h394q10 0 9 10l-9 128H178z" fill="#f0d9a6"/><g stroke="#a3283a" stroke-width="4" fill="none" stroke-linecap="round"><path class="tie" pathLength="1" d="M334 356c0-34 80 34 80 0s-80 34-80 0 80-34 80 0"/></g><g fill="#c9a25a" stroke="#8f6c2a" stroke-width="1.5"><circle cx="334" cy="356" r="15"/><circle cx="414" cy="356" r="15"/></g></svg>`,
    'nx-ke': () =>
      `<div class="art" aria-hidden="true"></div><svg aria-hidden="true"><line/></svg>${[
        ['Stores, on plan', 24, 54],
        ['Paint, 61%', 38, 80, 1],
        ['Trim, on plan', 66, 62],
      ]
        .map(
          ([t, x, y, b]) =>
            `<span class="shop${b ? ' bad' : ''}" aria-hidden="true" style="left:${x}%;top:${y}%">${t}</span>`,
        )
        .join('')}`,
    'nx-ap': () =>
      `<div class="art" aria-hidden="true"><div class="inv"><b>Interview, Thursday 11:00</b><span class="a1">Accept</span><span class="a2">Both sides know</span></div></div>`,
    'nx-pg': () =>
      `<div class="art" aria-hidden="true">${['dreamvault-win', 'loop-inbox', 'walletpay-home', 'fastcred-street'].map((k) => `<i style="background-image:url(${SITE}playground/images/${k}.webp)"></i>`).join('')}</div>`,
    'nx-fl': () =>
      `<div class="art" aria-hidden="true"><div class="ph2"><div class="ask"></div><div class="ans"><i>Critical</i>7 vehicles need service before their next trip.</div></div></div>`,
  };
  document.querySelectorAll('a.nx:not(:has(.go))').forEach((a) => {
    const k = Object.keys(art).find((c) => a.classList.contains(c));
    a.insertAdjacentHTML(
      'beforeend',
      art[k]() +
        '<span class="go" aria-hidden="true"><svg width="20" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8h17M12 2l6 6-6 6"/></svg></span>',
    );
    let on = false,
      timer = 0,
      aim = () => {};
    if (k === 'nx-ke') {
      const ln = a.querySelector('line'),
        shops = [...a.querySelectorAll('.shop')];
      // the ledge you look out from, as a share of the card
      aim = (x, y) => {
        const w = a.clientWidth,
          h = a.clientHeight;
        const near =
          x === undefined
            ? shops[1]
            : shops.reduce((m, s) =>
                Math.hypot(s.offsetLeft - x, s.offsetTop - y) < Math.hypot(m.offsetLeft - x, m.offsetTop - y) ? s : m,
              );
        shops.forEach((s) => s.classList.toggle('at', on && s === near));
        ln.setAttribute('stroke', near === shops[1] ? '#ff5c7a' : '#fff');
        ln.style.stroke = near === shops[1] ? '#ff8a7f' : '#fff';
        [
          ['x1', w * TX],
          ['y1', h * TY],
          ['x2', near.offsetLeft],
          ['y2', near.offsetTop],
        ].forEach(([n, v]) => ln.setAttribute(n, v));
      };
    }
    if (k === 'nx-fl') {
      const q = a.querySelector('.ask'),
        T = 'Which trucks need me today?';
      aim = (x) => {
        if (x !== undefined) return;
        clearInterval(timer);
        a.classList.remove('done');
        if (!on) {
          q.textContent = '';
          return;
        }
        if (still) {
          q.textContent = T;
          a.classList.add('done');
          return;
        }
        let n = 0;
        timer = setInterval(() => {
          q.textContent = T.slice(0, ++n);
          if (n === T.length) {
            clearInterval(timer);
            a.classList.add('done');
          }
        }, 38);
      };
    }
    const set = (v) => {
      if (v === on) return;
      on = v;
      a.classList.toggle('on', v);
      aim();
    };
    a.onpointerenter = (e) => e.pointerType === 'mouse' && set(true);
    a.onpointerleave = (e) => e.pointerType === 'mouse' && set(false);
    a.onfocus = () => a.matches(':focus-visible') && set(true);
    a.onblur = () => set(false);
    a.onpointermove = (e) => {
      if (!on || e.pointerType !== 'mouse') return;
      const r = a.getBoundingClientRect();
      aim(e.clientX - r.x, e.clientY - r.y);
    };
    new IntersectionObserver(([e]) => touch.matches && set(e.isIntersecting), {
      rootMargin: '-38% 0px -38% 0px',
    }).observe(a);
  });
}
// pages that add cards later call this again
nxArt();
