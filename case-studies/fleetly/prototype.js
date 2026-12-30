// Fleetly prototype. <fleetly-app> is the live phone, <fleetly-app shot="feed"> a still mock of one screen.
(() => {
  const I = (n, a = '') => `<img src="${SITE}case-studies/fleetly/images/app/${n}" alt="" ${a}>`;
  // Vehicle numbers are samples: HR00 and 0000 are not issued, and VINs start with SAMPLE.
  const CAR = 'GJ08AU0000',
    ROWS = Array.from({ length: 10 }, (_, i) => [
      'HR00AA01' + String(i + 1).padStart(2, '0'),
      'SAMPLE000000001' + String(i + 1).padStart(2, '0'),
    ]);
  const AREAS = [
    'Vehicle Health',
    'Fuel Efficiency',
    'Safety & Maintenance',
    'Trips',
    'Utilisation',
    'Live Location',
    'Vehicle Status',
    'Driving Behaviour',
  ];
  const DAYS = [
    ['Dec 01', '0.0'],
    ['Dec 02', '4.0'],
    ['Dec 03', '6.0'],
    ['Dec 04', '4.0'],
    ['Dec 05', '0.0'],
  ];
  const STEPS = [
    'Working on your answer right now...',
    'Incorporated relevant details from your past queries. Now working on...',
    'Fetching the database to get your information...',
    'Looking for your response to get your data...',
    'Processing final response now...',
  ];
  const ERR = [
    'We’re having delay fetching data right now. Please try again.',
    'We’re having trouble fetching data right now. Please try again.',
    'Your data is on its way! We’re experiencing a slight delay. Please try again',
  ];
  const Q = {
    list: 'Show subscribed vehicle list',
    fuel: `How much refuelling was done for vehicle ${CAR} in December`,
    perf: 'What was the performance of my vehicle ending with 7823 in Nov 2024?',
    pump: 'Tell me the petrol pump location for the last refuelling event',
    login: 'Give steps for signin',
  };
  const ORDER = Object.keys(Q);
  const intent = (t) =>
    /pump|location/i.test(t)
      ? 'pump'
      : /sign|log ?in|password|email/i.test(t)
        ? 'login'
        : /perform|complian|improve|accelerator/i.test(t)
          ? 'perf'
          : /refuel|fuel|consum|efficien/i.test(t)
            ? 'fuel'
            : /list|subscri/i.test(t)
              ? 'list'
              : 'none';
  const table = (h, r) =>
    `<table><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr>${r.map((x) => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table>`;
  const curve = `<svg class="gr" viewBox="0 0 361 198" role="img" aria-label="Line graph. Efficiency rises to about 5 on Dec 02 and 6 on Dec 03, then falls to 0"><g stroke="#c9c9d6" stroke-dasharray="5 5"><path d="M43 37h292M43 72h292M43 107h292"/></g><image href="${SITE}case-studies/fleetly/images/app/curve.svg" x="43" y="41" width="305" height="101"/>${[6, 4, 2, 0].map((n, i) => `<text x="25" y="${41 + 35 * i}">${n}</text>`).join('')}${DAYS.map((d, i) => `<text x="${57 + 63 * i}" y="161">${d[0]}</text>`).join('')}<text class="i" x="184" y="181">Days</text><text class="i" transform="translate(17 100) rotate(-90)">Km/L</text></svg>`;
  const peak = `<svg class="gr" viewBox="0 0 361 228" role="img" aria-label="Line graph. Only speed is compliant"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#2f80e4"/><stop offset="1" stop-color="#2f80e400"/></linearGradient></defs><g stroke="#c9c9d6" stroke-dasharray="5 5"><path d="M88 16h262M88 51h262M88 86h262"/></g><path d="M74 119L141 16C160 55 180 119 203 119H350V121H74Z" fill="url(#g)"/><path d="M74 119L141 16C160 55 180 119 203 119H350" fill="none" stroke="#2f80e4" stroke-width="2"/><text x="12" y="20" style="font-size:10.5px">Compliant</text><text x="12" y="113" style="font-size:10.5px">Non-</text><text x="12" y="125" style="font-size:10.5px">Compliant</text>${['Accelerator', 'Speed', 'Gear shift', 'RPM band', 'Idling'].map((t, i) => `<text text-anchor="end" style="font-size:11px" transform="translate(${108 + 58 * i} 138) rotate(-45)">${t}</text>`).join('')}<text class="i" x="160" y="217">Parameters</text></svg>`;
  const ANS = {
    list: {
      t: 'Subscribed vehicle list from 22/Feb/2025 to 24/Mar/2025',
      pin: 1,
      body: () => table(['VRN', 'VIN'], ROWS),
      sum: 'Total Vehicles: <b>10</b>',
      next: [Q.fuel, `Did ${ROWS[0][0]} encounter any breakdowns?`],
    },
    fuel: {
      t: `Day Wise Consumption for vehicle ${CAR}`,
      pin: 1,
      g: curve,
      body: () => table(['Date', 'Efficiency (Km/L)'], DAYS),
      sum: 'Best day: <b>Dec 03, 6.0 km/L</b>',
      next: [Q.perf, 'Which day had the highest efficiency?'],
    },
    perf: {
      t: '<b style="font-weight:600">Performance Compliance Summary</b>',
      g: peak,
      body: () =>
        `<ul class="pl"><li>Accelerator Pedal Position – <b>Non-Compliant</b><small>Increase driving percentage from 10.3% to 13.4% to improve this.</small></li><li>Speed – <b>Compliant</b></li><li>Gear Shift Adherence – <b>Non-Compliant</b><small>Currently 85.6%</small></li><li>RPM Band – <b>Non-Compliant</b><small>Maintain this parameter between 0-900 for maximum efficiency</small></li><li>Idling – <b>Non-Compliant</b><small>Decrease this value from 14.8% to 8.7% to avoid fuel wastage.</small></li></ul><p style="font-size:14px;line-height:19px">Please focus on improving the non-compliant metrics to improve the performance of the vehicle in the long-run</p>`,
      next: [Q.pump, 'Which metrics are non-compliant?'],
    },
    login: {
      t: '',
      body: () =>
        `<div class="ph" role="img" aria-label="Trucks and vans parked at a depot"></div><ol>${['User needs to enter their registered mobile number, email address, or username.', 'User needs to enter their password.', 'User can log in by clicking on the Login button.', 'User can go to the home page by clicking on the Home button.', 'A new customer can initiate the process of joining the connected vehicle program by clicking on Sign Up.', 'User can recover their password on the registered mobile number by clicking on Forgot Password.', 'User can recover their email on the registered mobile number by clicking on Forgot Email ID.', 'Click on the Talk to Our Helpdesk button to view the helpline number.'].map((x) => `<li>${x}</li>`).join('')}</ol>`,
      next: ['How to recover a forgotten password?', Q.list],
    },
  };
  const CARDS = {
    fuel: { q: Q.fuel },
    list: { q: Q.list },
    status: {
      q: 'What is the current status of my vehicle X?',
      a: 'Current status of my vehicle X: <b>Moving</b>',
      m: '<p style="margin-top:12px">Vehicle X</p><div class="big">Moving</div>',
    },
    harsh: {
      q: `How many harsh driving events did ${ROWS[2][0]} have?`,
      a: `Count of harsh acceleration, harsh braking of vehicle <b>${ROWS[2][0]}</b>: <b>02</b>`,
      m: `<p style="margin-top:12px">Total harsh driving events, ${ROWS[2][0]}</p><div class="big">02</div>`,
    },
  };
  const AREA = [
    [
      'Fuel Efficiency',
      'i-fuel',
      '<li>Count of total refuelling events in December: <b>06</b></li><li>Average fuel efficiency of the fleet in December: <b>4.1 km/L</b></li>',
      [
        ['Refuelling events', '06'],
        ['Average, December', '4.1 km/L'],
      ],
      ['ok', 'On target', 'Fleet average is 4.1 km/L, on target.', 1],
    ],
    [
      'Vehicle Status',
      'i-status',
      'Current status of my vehicle X: <b>Moving</b>',
      [['Vehicle X', 'Moving']],
      ['live', 'Live', 'Vehicle X is one of 55 moving now.', 6],
    ],
    [
      'Safety & Maintenance',
      'i-safe',
      'Count of Vehicles that are due for servicing: <b>07</b>',
      [['Vehicles due for servicing', '07']],
      ['crit', 'Critical', '7 vehicles slipped to critical. Book them before their next trip.', 2],
    ],
    [
      'Driving Behaviour',
      'i-drive',
      'Total harsh driving events this month: <b>02</b>',
      [['Total harsh driving events', '02']],
      ['warn', 'Warning', '2 harsh driving events this month. Coach the driver.', 1],
    ],
  ];
  const fresh = () => ({
    scr: 'splash',
    step: 0,
    picks: [],
    sheet: 0,
    prefs: ['Vehicle Health', 'Fuel Efficiency', 'Trips', 'Driving Behaviour', 'Safety & Maintenance'],
    draft: null,
    chat: [],
    stream: true,
    pins: [],
    open: {},
    st: {},
    metric: 0,
    fail: 0,
    menu: 0,
    toast: '',
    det: 'list',
    scrolled: 0,
  });
  const said = (k, x) => ({ q: Q[k], k, st: 'ok', ...x });

  const calm = matchMedia('(prefers-reduced-motion:reduce)'),
    G = () => !calm.matches && window.gsap,
    POP = ['.mn', '[role=dialog]', '.scrim', '.toast'];
  class App extends HTMLElement {
    connectedCallback() {
      if (this.r) return;
      this.r = this.attachShadow({ mode: 'open' });
      this.r.innerHTML =
        '<link rel="stylesheet" href="' +
        SITE +
        'case-studies/fleetly/prototype.css"><div class="dev" style="visibility:hidden"><div class="app"><div class="live"></div><div class="gh" inert aria-hidden="true"></div></div><i class="isl"></i></div>';
      this.d = this.r.querySelector('.dev');
      this.a = this.r.querySelector('.app');
      this.l = this.r.querySelector('.live');
      this.gh = this.r.querySelector('.gh');
      this.r.querySelector('link').onload = () => {
        this.d.style.visibility = '';
        this.view();
      };
      const fit = () => (this.d.style.transform = `scale(${this.clientWidth / 411})`);
      new ResizeObserver(fit).observe(this);
      fit();
      const shot = this.getAttribute('shot');
      if (shot !== null) {
        this.inert = true;
        this.setAttribute('role', 'img');
        this.s = Object.assign(fresh(), SHOTS[shot]);
        return this.view();
      }
      this.a.onclick = (e) => {
        const b = e.target.closest('[data-a]');
        if (this.sw) {
          this.sw = 0;
          return;
        }
        if (this.s.menu && !b) {
          this.s.menu = 0;
          this.view();
        }
        this.a.classList.remove('hint');
        if (b && !b.disabled) this.act(b.dataset.a, b.dataset.v);
        else if (!e.target.closest('input')) {
          void this.a.offsetWidth;
          this.a.classList.add('hint');
          setTimeout(() => this.a.classList.remove('hint'), 700);
        }
      };
      this.a.onsubmit = (e) => {
        e.preventDefault();
        this.ask(e.target.q.value.trim() || this.next());
      };
      if (G()) this.d.classList.add('g');
      const off = () => {
          if (this.b) G() && G().to(this.b, { scale: 1, duration: 0.3, ease: 'back.out(3)' });
          this.b = null;
        },
        home = () => {
          off();
          this.p = null;
          if (this.dx) G().to(this.l, { x: 0, duration: 0.4, ease: 'power3.out', onComplete: () => (this.dx = 0) });
        };
      this.a.onpointerdown = (e) => {
        this.sw = 0;
        this.p = e.target.closest('.hs,input') ? null : [e.clientX, e.clientY];
        const b = e.target.closest('[data-a]:not(.scr,.gd,[disabled])');
        if (b && G()) {
          this.b = b;
          G().to(b, { scale: 0.95, duration: 0.12 });
        }
      };
      // the screen follows the finger when a swipe can lead somewhere
      this.a.onpointermove = (e) => {
        if (!this.p || !e.buttons || !G()) return;
        const k = this.clientWidth / 411,
          x = (e.clientX - this.p[0]) / k,
          y = (e.clientY - this.p[1]) / k,
          c = this.s.scr;
        if (!this.dx && (Math.abs(x) < 8 || Math.abs(x) < 2 * Math.abs(y))) return;
        if (x > 0 ? /^(home|feed|guide)$/.test(c) : /^(classic|guide)$/.test(c)) {
          off();
          this.dx = x * 0.7;
          G().set(this.l, { x: this.dx });
        }
      };
      this.a.onpointerup = (e) => {
        off();
        if (!this.p) return;
        const x = (e.clientX - this.p[0]) / this.clientWidth,
          y = (e.clientY - this.p[1]) / this.clientWidth;
        this.p = null;
        if (Math.abs(x) > 0.18 && Math.abs(x) > 2 * Math.abs(y)) {
          this.sw = 1;
          setTimeout(() => (this.sw = 0), 50);
          this.swipe(x < 0 ? 'left' : 'right');
        }
        if (this.dx) home();
      };
      this.a.onpointerleave = this.a.onpointercancel = home;
      this.tabIndex = -1;
      this.onkeydown = (e) => {
        if (e.composedPath()[0].tagName !== 'INPUT' && /^Arrow(Left|Right)$/.test(e.key)) {
          e.preventDefault();
          this.swipe(e.key.slice(5).toLowerCase());
        }
      };
      this.go(this.getAttribute('start') || 'first');
    }
    // Timers belong to one run, so a restart or a stop cancels everything still waiting
    later(ms, f) {
      const n = this.n;
      setTimeout(() => {
        if (n === this.n) {
          f();
          this.view();
        }
      }, ms);
    }
    go(id) {
      const j = JOURNEYS.find((j) => j.id === id) || JOURNEYS[0];
      this.n = (this.n || 0) + 1;
      this.s = Object.assign(fresh(), structuredClone(j.s));
      this.last = null;
      if (this.was) this.was = 'restart';
      if (this.a) {
        this.view();
        j.run && j.run(this);
        this.view();
      }
    }
    splash(to) {
      Object.assign(this.s, { scr: 'splash', step: 0, menu: 0 });
      [600, 1400, 2200].forEach((t, i) =>
        this.later(t, () => {
          if (this.s.scr === 'splash') this.s.step = i + 1;
        }),
      );
      this.later(3300, () => {
        if (this.s.scr === 'splash') this.s.scr = to;
      });
      this.s.to = to;
    }
    toast(t) {
      const k = (this.s.toast = { t });
      this.later(2200, () => {
        if (this.s.toast === k) this.s.toast = '';
      });
    }
    next() {
      const asked = this.s.chat.map((m) => m.k);
      return Q[ORDER.find((k) => !asked.includes(k)) || 'list'];
    }
    ask(q) {
      if (this.s.chat.at(-1)?.st === 'load') return;
      const s = this.s,
        m = { q, k: intent(q), st: 'load', step: 0 };
      s.scr = 'chat';
      s.chat.push(m);
      this.last = null;
      const tick = () => {
        if (m.st !== 'load') return;
        if (++m.step >= (s.stream ? 5 : 2)) {
          m.st = 'ok';
          this.last = null;
        } else this.later(this.pace(m), tick);
      };
      this.later(this.pace(m), tick);
      this.view();
    }
    pace(m) {
      return m.k === 'pump' ? 2200 : 1100;
    }
    swipe(d) {
      const s = this.s.scr;
      if (d === 'right' && (s === 'home' || s === 'feed' || s === 'guide')) this.act('classic');
      if (d === 'left' && (s === 'classic' || s === 'guide')) this.act('ai');
    }
    act(a, v) {
      const s = this.s,
        m = s.chat[v];
      ({
        tap() {
          s.scr = s.to || 'intro';
        },
        skip() {
          s.sheet = 1;
        },
        cancel() {
          s.sheet = 0;
        },
        home() {
          s.sheet = 0;
          s.scr = 'home';
        },
        setup() {
          s.scr = 'setup';
        },
        pick() {
          s.picks.includes(v) ? s.picks.splice(s.picks.indexOf(v), 1) : s.picks.push(v);
        },
        save: () => {
          s.prefs = [...s.picks];
          s.scr = 'done';
          this.later(2600, () => {
            if (s.scr === 'done') s.scr = 'home';
          });
        },
        ask: () => this.ask(v),
        stop: () => {
          s.chat.at(-1).st = 'stop';
          this.last = null;
        },
        stream() {
          s.stream = !s.stream;
        },
        close() {
          s.scr = 'home';
          s.toast = '';
        },
        copy: () => {
          m.copied = 1;
          this.later(2200, () => (m.copied = 0));
          this.toast('Answer copied to clipboard!');
        },
        up: () => {
          m.up = !m.up;
          m.down = 0;
          if (m.up) this.toast('Thank you! Your response is submitted');
        },
        down: () => {
          m.down = !m.down;
          m.up = 0;
          if (m.down) this.toast('Thank you! Your response is submitted');
        },
        graph() {
          m.graph = !m.graph;
        },
        pin: () => {
          const on = s.pins.includes(v);
          s.pins = on ? s.pins.filter((p) => p !== v) : [v, ...s.pins];
          if (on && s.scr === 'detail') s.scr = 'home';
          this.toast(on ? 'Removed from your dashboard' : 'You pinned this information on dashboard');
        },
        q() {
          s.open[v] = !s.open[v];
        },
        st() {
          s.st[v] = !s.st[v];
        },
        detail() {
          s.det = v;
          s.scr = 'detail';
        },
        metric() {
          s.metric = !s.metric;
        },
        orb() {
          s.scr = s.scr === 'feed' ? 'home' : 'feed';
        },
        retry: () => {
          s.busy = 1;
          this.later(1200, () => {
            s.busy = 0;
            s.fail = s.fail >= ERR.length ? 0 : s.fail + 1;
          });
        },
        menu() {
          s.menu = !s.menu;
        },
        prefs() {
          s.menu = 0;
          s.draft = [...s.prefs];
          s.scr = 'prefs';
        },
        pref() {
          const d = s.draft;
          d.includes(v) ? d.splice(d.indexOf(v), 1) : d.push(v);
        },
        psave: () => {
          s.prefs = [...s.draft];
          this.toast('Preferences saved successfully!');
        },
        back() {
          s.scr = 'home';
          s.toast = '';
        },
        classic: () => {
          s.menu = 0;
          s.scr = 'toclassic';
          this.later(1800, () => {
            if (s.scr === 'toclassic') {
              s.scr = 'classic';
              s.scrolled = v > 1 ? 1 : 0;
              s.jump = v;
            }
          });
        },
        ai: () => {
          if (s.scr === 'classic' && !s.guided) {
            s.guided = 1;
            s.fail = ERR.length;
            s.scr = 'guide';
            return;
          }
          this.splash('feed');
        },
      })[a]();
      if (a !== 'ask') this.view(a, v);
    }
    view(act, val) {
      if (!this.s || !this.a) return;
      const s = this.s,
        f = this.r.activeElement,
        key = f && [f.dataset.a, f.dataset.v],
        typed = this.r.querySelector('input')?.value;
      const keep = {};
      this.l.querySelectorAll('[data-k]').forEach((e) => (keep[e.dataset.k] = [e.scrollTop, e.scrollLeft]));
      const same = this.last === s.scr;
      const m = this.getAttribute('shot') === null && this.was && G() ? this.before(s, keep) : null;
      this.l.innerHTML =
        SCREENS[s.scr](s) +
        (s.toast
          ? `<div class="toast" role="status" style="${s.scr === 'prefs' ? 'top:699px' : ''}">${s.toast.t}</div>`
          : '');
      if (same) {
        this.l.querySelectorAll('.in,.fade,.sheet').forEach((e) => (e.style.animation = 'none'));
        this.l.querySelectorAll('[data-k]').forEach((e) => {
          const p = keep[e.dataset.k];
          if (p) [e.scrollTop, e.scrollLeft] = p;
        });
      }
      const log = this.l.querySelector('.log');
      if (log && !same) {
        const mm = log.querySelectorAll('.me');
        const l = mm[mm.length - 1];
        const an = l?.nextElementSibling,
          ac = an?.querySelector('.ac');
        // keep the question in view, unless that would hide the icons under the answer
        log.scrollTop = !l
          ? 0
          : Math.max(
              l.offsetTop - 28,
              ac ? Math.min(ac.offsetTop + an.offsetTop + 52 - log.clientHeight, an.offsetTop - 40) : 0,
            );
      }
      this.last = s.scr;
      const i = this.r.querySelector('input');
      if (i) {
        if (same && typed && s.chat.at(-1)?.q !== typed) i.value = typed;
        const go = () => i.form.querySelector('[data-send]')?.classList.toggle('on', !!i.value);
        i.oninput = go;
        go();
        i.onfocus = () => (i.placeholder = this.next());
        i.onblur = () => (i.placeholder = 'Ask Fleetly');
      }
      if (f) {
        const t =
          f.tagName === 'INPUT'
            ? i
            : [...this.l.querySelectorAll('[data-a]')].find((e) => e.dataset.a === key[0] && e.dataset.v === key[1]);
        t?.focus({ preventScroll: true });
      }
      const b = this.l.querySelector('.cl .body');
      if (b) {
        if (s.top) b.scrollTop = s.top;
        if (this.getAttribute('shot') === null)
          b.onscroll = () => {
            const on = b.scrollTop > 30 ? 1 : 0;
            if (on && !s.scrolled) {
              s.scrolled = 1;
              this.view();
            }
          };
      }
      if (b && s.jump > 1) {
        const t = b.querySelector(`[data-s="${s.jump}"]`);
        b.scrollTop = t.offsetTop - 24;
        if (G() && m)
          G().fromTo(
            t,
            { boxShadow: '0 0 0 3px #6165f1' },
            { boxShadow: '0 0 0 3px #6165f100', duration: 1.2, delay: 0.8 },
          );
      }
      s.jump = 0;
      if (m) this.move(m, act, val);
      this.was = s.scr;
      if (this.getAttribute('shot') === null) this.setAttribute('aria-label', `Fleetly prototype, ${s.scr} screen`);
    }
    // GSAP layer. view() swaps the markup at once, so taps always work; these two only animate from the old look to the new one.
    before(s, keep) {
      const g = G(),
        l = this.l,
        gh = this.gh,
        m = { from: this.was, go: this.was !== s.scr, x: this.dx || 0, r: {}, had: {}, busy: 0 };
      // a re-render during a slide (a loader step, a toast) must not cut the slide short
      if (!m.go && this.tl?.isActive()) {
        m.busy = 1;
      } else {
        this.tl?.kill();
        g.killTweensOf([l, gh]);
        gh.replaceChildren();
      }
      for (const q of POP) m.had[q] = !!l.querySelector(q);
      if (m.go) {
        gh.append(...l.childNodes);
        gh.querySelectorAll('[data-k]').forEach((e) => ([e.scrollTop, e.scrollLeft] = keep[e.dataset.k]));
      } else {
        const k = this.clientWidth / 411;
        l.querySelectorAll('[data-f]').forEach((e) => {
          const r = e.getBoundingClientRect();
          m.r[e.dataset.f] = [r.x / k, r.y / k, e.offsetHeight];
        });
        m.log = l.querySelector('.log')?.scrollTop;
        const on = { '.mn': s.menu, '[role=dialog]': s.sheet, '.scrim': s.sheet, '.toast': s.toast };
        if (!m.busy)
          for (const q of POP) {
            const e = !on[q] && l.querySelector(q);
            if (e) gh.append(e);
          }
      }
      gh.querySelectorAll('[data-a],[data-k],[data-f]').forEach((e) =>
        ['a', 'k', 'f'].forEach((x) => delete e.dataset[x]),
      );
      this.dx = 0;
      return m;
    }
    move(m, act, val) {
      const g = G(),
        { l, gh } = this,
        s = this.s,
        $ = (q) => l.querySelector(q),
        $$ = (q) => [...l.querySelectorAll(q)],
        W = 393,
        H = 852,
        from = (e, v) =>
          e &&
          e.length !== 0 &&
          g.from(e, {
            duration: 0.5,
            ease: 'power3.out',
            clearProps: Object.keys(v).some((k) => /scale|x|y|rotation/.test(k)) ? 'transform,opacity' : 'opacity',
            ...v,
          }),
        end = () => {
          gh.replaceChildren();
          g.set([l, gh], { clearProps: 'all' });
        };
      if (!m.busy) g.set([l, gh], { clearProps: 'all' });
      if (m.go) {
        const t = (this.tl = g.timeline({ defaults: { duration: 0.6, ease: 'expo.out' }, onComplete: end })),
          a = m.from,
          b = s.scr,
          over = (n) => g.set(n, { zIndex: 2 });
        if (b === 'toclassic' || a === 'prefs')
          (over(l),
            t
              .fromTo(l, { x: m.x - W }, { x: 0 }, 0)
              .fromTo(gh, { x: m.x, opacity: 1 }, { x: W * 0.35, opacity: 0.4 }, 0));
        else if (b === 'prefs' || (b === 'splash' && /classic|guide/.test(a)))
          (over(l),
            t
              .fromTo(l, { x: m.x + W }, { x: 0 }, 0)
              .fromTo(gh, { x: m.x, opacity: 1 }, { x: -W * 0.35, opacity: 0.4 }, 0));
        else if (/chat|detail/.test(b))
          (over(l),
            t.fromTo(l, { y: H }, { y: 0 }, 0).fromTo(gh, { scale: 1, opacity: 1 }, { scale: 0.94, opacity: 0.5 }, 0));
        else if (/chat|detail/.test(a) && b === 'home')
          (over(gh),
            t
              .fromTo(gh, { y: 0 }, { y: H, ease: 'power3.in', duration: 0.38 }, 0)
              .fromTo(l, { scale: 0.94 }, { scale: 1 }, 0.1));
        else if (/home|feed/.test(a) && /home|feed/.test(b)) {
          t.fromTo(gh, { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0);
          const d = b === 'feed' ? -392 : 392;
          from($('.purple'), { y: d, duration: 0.7, ease: 'expo.out' });
          from($('.ho'), { y: d, duration: 0.7, ease: 'expo.out' });
        } else (over(gh), t.fromTo(gh, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 0));
        if (/home|feed/.test(b)) from($$('.card'), { y: 28, opacity: 0, stagger: 0.07, delay: 0.1 });
        if (b === 'home' && a !== 'feed') from($$('.sg button'), { x: 40, opacity: 0, stagger: 0.05, delay: 0.25 });
        if (b === 'intro')
          from($$('.feat div'), { x: (i) => (i % 2 ? -70 : 70), opacity: 0, stagger: 0.06, duration: 0.8 });
        if (b === 'setup')
          (from($('.sheet'), { y: 490, duration: 0.7, ease: 'expo.out' }),
            from($$('.ch'), { scale: 0.8, opacity: 0, stagger: 0.035, delay: 0.22, ease: 'back.out(1.8)' }));
        if (b === 'done')
          (from($('.orb'), { y: -180, duration: 0.9, ease: 'expo.out' }),
            from($$('h1,p'), { y: 22, opacity: 0, stagger: 0.12, delay: 0.25 }));
        if (b === 'classic' && !l.querySelector('.pill'))
          from($$('.ban,.blue,.bx'), { y: (i) => 30 + i * 14, duration: 0.7, ease: 'expo.out' });
        if (b === 'prefs')
          from($$('.pc'), { scale: 0.85, opacity: 0, stagger: 0.03, delay: 0.15, ease: 'back.out(1.8)' });
      } else {
        if (gh.firstChild && !m.busy) {
          g.set(gh, { zIndex: 2 });
          const t = g.timeline({ onComplete: end }),
            q = (x) => gh.querySelector(x);
          if (q('[role=dialog]'))
            t.to(q('[role=dialog]'), { y: 344, duration: 0.3, ease: 'power2.in' }, 0).to(
              q('.scrim'),
              { opacity: 0, duration: 0.3 },
              0,
            );
          if (q('.mn')) t.to(q('.mn'), { scale: 0.92, opacity: 0, transformOrigin: '90% 0', duration: 0.15 }, 0);
          if (q('.toast')) t.to(q('.toast'), { y: -10, opacity: 0, duration: 0.25 }, 0);
        }
        if (s.scr === 'splash') {
          if (s.step === 1) from($('.orb'), { scale: 0.5, opacity: 0, duration: 0.8, ease: 'back.out(1.5)' });
          if (s.step === 2)
            (from($('.orb'), { y: 90, duration: 0.7 }), from($('.wm'), { y: 16, opacity: 0, delay: 0.2 }));
          if (s.step === 3) from($('p'), { y: 12, opacity: 0 });
        }
        // cards and chips slide to their new place; an opened card grows and pushes the rest down
        const k = this.clientWidth / 411,
          grow = /^(st|q)$/.test(act);
        $$('[data-f]').forEach((e) => {
          const o = m.r[e.dataset.f],
            r = e.getBoundingClientRect();
          if (!o) return from(e, { scale: 0.7, opacity: 0, ease: 'back.out(1.6)' });
          const h = e.offsetHeight;
          if (h !== o[2]) return g.from(e, { height: o[2], duration: 0.4, ease: 'power3.out', clearProps: 'height' });
          const x = o[0] - r.x / k,
            y = o[1] - r.y / k;
          if (!grow && (Math.abs(x) > 1 || Math.abs(y) > 1)) from(e, { x, y });
        });
        if (act === 'st') {
          const c = $$('.tag')
            .find((e) => e.dataset.v === val)
            ?.closest('.card');
          from(c?.querySelectorAll('.bd>*'), { y: 10, opacity: 0, stagger: 0.07, duration: 0.35 });
        }
        if (act === 'metric')
          (from($$('.card .bd>*,.two'), { y: 12, opacity: 0, stagger: 0.04, duration: 0.4 }),
            g.fromTo(
              $('.xc'),
              { rotation: s.metric ? 0 : 180 },
              { rotation: s.metric ? 180 : 0, duration: 0.45, ease: 'back.out(1.6)' },
            ));
        if (act === 'stream')
          g.fromTo(
            $('.sw i'),
            { '--x': s.stream ? '0px' : '16px' },
            { '--x': s.stream ? '16px' : '0px', duration: 0.3, ease: 'back.out(2)' },
          );
      }
      for (const [q, v] of [
        ['.mn', { scale: 0.9, opacity: 0, transformOrigin: '90% 0', duration: 0.25, ease: 'back.out(1.6)' }],
        ['[role=dialog]', { y: 344, duration: 0.5, ease: 'expo.out' }],
        ['.scrim', { opacity: 0, duration: 0.3 }],
        ['.toast', { y: -18, opacity: 0, duration: 0.35, ease: 'back.out(1.8)' }],
      ])
        if (!m.had[q]) from($(q), v);
      // chat: each message, loader step and answer animates once, when its state changes
      const c = s.chat.at(-1),
        id = c && [s.chat.length, c.st, c.step, c.graph].join();
      if (s.scr === 'chat' && c && id !== this.cid) {
        const me = $$('.me').at(-1),
          n = c.step * 25,
          an = $$('.an').at(-1);
        if (c.st === 'load') {
          if (!c.step)
            from(me, {
              y: 24,
              scale: 0.92,
              opacity: 0,
              transformOrigin: '100% 100%',
              ease: 'back.out(1.5)',
              delay: m.go ? 0.2 : 0,
            });
          else if ($('.pu'))
            (g.fromTo($('.pu'), { '--p': n - 25 + '%' }, { '--p': n + '%', duration: 0.7 }),
              g.fromTo($('.pu span'), { height: c.step * 5 - 5 }, { height: c.step * 5, duration: 0.7 }));
          from($('.ld>span:last-child'), { y: 8, opacity: 0, duration: 0.35 });
        } else if (an && this.cid) {
          if (act !== 'graph') {
            from([...an.children], { y: 16, opacity: 0, stagger: 0.07 });
            if (!m.go && m.log != null) {
              const L = $('.log'),
                to = L.scrollTop;
              g.fromTo(L, { scrollTop: Math.min(m.log, to) }, { scrollTop: to, duration: 0.5, ease: 'power2.out' });
            }
          }
          from([...an.querySelectorAll('tr')].slice(0, 12), {
            opacity: 0,
            x: -8,
            stagger: 0.03,
            delay: 0.08,
            duration: 0.35,
          });
        }
        const line = an?.querySelectorAll('.gr image,.gr>path');
        if (line?.length)
          g.fromTo(
            line,
            { clipPath: 'inset(-5% 100% -5% 0%)' },
            { clipPath: 'inset(-5% 0% -5% 0%)', duration: 1, ease: 'power2.inOut' },
          );
      }
      this.cid = id;
      if (act && !m.go) {
        const b = [...l.querySelectorAll('[data-a]')].find(
          (e) => e.dataset.a === act && e.dataset.v === String(val ?? ''),
        );
        if (b && act !== 'metric') from(b, { scale: 0.86, duration: 0.45, ease: 'back.out(3)', clearProps: 'scale' });
      }
    }
  }

  const btn = (a, html, c = '', v = '', x = '') =>
    `<button type="button" data-a="${a}" data-v="${v}" class="${c}" ${x}>${html}</button>`;
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const orb = (y) => `<div class="orb" style="left:102px;top:${y}px"><i></i>${I('orb.webp')}</div>`;
  const head = (r, x = '') =>
    `<div class="hd"><span class="tm">15:30</span>${I('status.svg', 'class="st"')}<div class="lg" role="img" aria-label="Fleetly"></div>${x}${r === 'menu' ? btn('menu', I('menu.svg'), 'ic', '', 'aria-label="Menu"') : r === 'x' ? btn('close', I('plus.svg', 'style="transform:rotate(45deg)"'), 'ic', '', 'aria-label="Close chat"') : ''}</div>`;
  const field = (o, busy) =>
    `<form class="pf">${o ? `<span class="o">${I('orb.webp')}</span>` : ''}<input name="q" autocomplete="off" maxlength="160" placeholder="Ask Fleetly" aria-label="Ask Fleetly">${busy ? btn('stop', '<span class="stop"></span>', 'on', '', 'aria-label="Stop the answer"') : `<button data-send aria-label="Send">${I('send.svg')}</button>`}</form>`;
  const sugg = (l) => `<div class="sg hs" data-k="sg">${l.map((q) => btn('ask', esc(q), '', esc(q))).join('')}</div>`;
  const swap = (s, y = 115) =>
    btn(
      'metric',
      `<span>${I('ex1.svg', 'style="left:1px;top:0"')}${I('ex2.svg', 'style="left:1px;top:8px"')}</span>`,
      'ic xc',
      '',
      `aria-label="Switch between sentences and big numbers" aria-pressed="${!!s.metric}" style="top:${y}px${s.metric ? ';transform:rotate(180deg)' : ''}"`,
    );
  const pinCard = (k, s, w) => {
    const c = CARDS[k],
      A = ANS[k];
    return `<div class="card pin" data-f="p-${k}" style="width:${w}px">${btn('q', s.open[k] ? 'Hide Question' : 'View Question', 'vq', k)}${btn('pin', I('pin-on.svg'), 'pn', k, 'aria-label="Unpin"')}${s.open[k] ? `<p class="q">${c.q}</p>` : ''}${
      A
        ? (s.metric
            ? `<div class="two">${
                k === 'list'
                  ? ROWS.slice(0, 2)
                      .map((r) => `<div>${r[0]}<div class="big s">${r[1].slice(0, 9)}<br>${r[1].slice(9)}</div></div>`)
                      .join('')
                  : '<div>Best day, Dec 03<div class="big">6.0 km/L</div></div>'
              }</div>`
            : `<p class="t">${A.t}</p><p class="tot">${A.sum}</p>`) + btn('detail', 'See details', 'sd', k)
        : s.metric
          ? c.m
          : `<p class="t">${c.a}</p>`
    }</div>`;
  };
  const areas = (s) => [...AREA].sort((a, b) => s.prefs.includes(b[0]) - s.prefs.includes(a[0]));
  const areaCard = ([t, i, a, m, [c, l, why, to]], s, w) => {
    const on = s.st[t];
    return `<div class="card" data-f="${esc(t)}" style="width:${w}px"><header>${I(i + '.svg')}<span>${t}</span>${btn('st', l, 'tag ' + c, t, `aria-expanded="${!!on}" aria-label="${esc(t)} status: ${l}"`)}</header><div class="bd ${on ? 'why' : ''}">${on ? `<p>${why}</p>${btn('classic', 'Switch to classic <span aria-hidden="true">→</span>', 'go', to)}` : s.metric ? `<div class="two" style="margin:0">${m.map((x) => `<div>${x[0]}<div class="big">${x[1]}</div></div>`).join('')}</div>` : a.startsWith('<li') ? `<ul>${a}</ul>` : a}</div></div>`;
  };
  const failCard = (s, w) =>
    `<div class="card" style="width:${w}px;min-height:172px;position:relative;background:#dadbfb;text-align:center;padding:46px 26px 0" role="status">${s.busy ? 'We’re working to get your data.' : ERR[s.fail - 1]}${btn('retry', I('retry.svg'), 'ic', '', `aria-label="Try again" style="left:calc(50% - 22px);top:92px;${s.busy ? 'opacity:.4' : ''}" ${s.busy ? 'disabled' : ''}`)}</div>`;
  const menu = (s) =>
    s.menu
      ? `<div class="mn">${btn('prefs', '<svg width="18" height="16" stroke="#0a0a5f" stroke-width="1.6" fill="#fff"><path d="M0 3h18M0 8h18M0 13h18"/><circle cx="12" cy="3" r="2"/><circle cx="5" cy="8" r="2"/><circle cx="12" cy="13" r="2"/></svg>Preferences')}${btn('classic', '<svg width="18" height="16" stroke="#0a0a5f" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1l4 3.500-4 3.500M16 4.500H3M6 8L2 11.500 6 15M2 11.500h13"/></svg>Switch to classic')}</div>`
      : '';
  const acts = (m, i) => {
    const A = ANS[m.k];
    return `<div class="ac">${btn('copy', m.copied ? '<svg width="20" height="20" fill="none" stroke="#0a0a5f" stroke-width="2"><path d="M3 11l5 5L18 5"/></svg>' : I('copy.svg'), '', i, 'aria-label="Copy"')}${btn('graph', I(!A.g ? 'graph-off.svg' : m.graph ? 'text.svg' : 'graph.svg'), '', i, A.g ? `aria-label="${m.graph ? 'Show as text' : 'Show as graph'}"` : 'disabled aria-label="No graph for this answer"')}${btn('up', I(m.up ? 'up-on.svg' : 'up.svg'), '', i, `aria-label="Good answer" aria-pressed="${!!m.up}"`)}${btn('down', I(m.down ? 'up-on.svg' : 'down.svg', m.down ? 'style="transform:rotate(180deg)"' : ''), '', i, `aria-label="Bad answer" aria-pressed="${!!m.down}"`)}</div>`;
  };
  const reply = (m, i, s) => {
    if (m.st === 'load') {
      const n = s.stream ? m.step : 0;
      return `<div class="ld" role="status">${s.stream ? `<span class="pu" style="--p:${n * 25}%"><span style="height:${n * 5}px"></span>${I('pump.svg', 'height="21"')}</span>` : ''}<span>${STEPS[n]}</span></div>`;
    }
    if (m.st === 'stop') return `<div class="ab" role="status">${I('c-info.svg')}The response was aborted</div>`;
    const A = ANS[m.k];
    if (!A)
      return `<div class="an in fb"><div class="t">This prototype can only answer the questions from the design. Try one of these:</div><div class="sg">${['list', 'fuel', 'perf', 'login'].map((k) => btn('ask', Q[k].length > 38 ? Q[k].slice(0, 36) + '…' : Q[k], '', Q[k])).join('')}</div></div>`;
    return `<div class="an in">${A.t ? `<div class="t">${A.t}</div>` : ''}${A.pin ? btn('pin', I(s.pins.includes(m.k) ? 'pin-on.svg' : 'pin.svg'), 'pn', m.k, `aria-label="Pin to dashboard" aria-pressed="${s.pins.includes(m.k)}"`) : ''}${m.graph ? A.g : A.body()}${acts(m, i)}</div>`;
  };
  const SCREENS = {
    splash: (s) =>
      `<button type="button" data-a="tap" class="scr grad" aria-label="Fleetly is opening. Tap to skip">${s.step ? `<div class="${s.step === 1 ? 'fade' : ''}">${orb(s.step > 1 ? 230 : 320)}</div>` : ''}${s.step > 1 ? `<div class="wm abs ${s.step === 2 ? 'fade' : ''}" style="left:107px;top:440px"></div>` : ''}${s.step > 2 ? `<p class="abs sub fade" style="left:22px;width:349px;top:508px;font-size:16px;line-height:24px;text-align:center">A conversational fleet management solution, designed to deliver tailored insights.</p>` : ''}</button>`,
    intro: (s) =>
      `<div class="scr grad fade"><div ${s.sheet ? 'inert' : ''}>${orb(34)}<div class="wm abs" style="left:103px;top:237px"></div><p class="abs sub" style="left:22px;width:349px;top:311px;font-size:16px;line-height:24px;text-align:center">A conversational fleet management solution, designed to deliver tailored insights.</p><div class="feat">${[
        ['i-health', 'Vehicle Health', 80, 200],
        ['i-safe', 'Safety & Maintenance', 31, 260],
        ['i-drive', 'Driving Behaviour', 100, 230],
        ['i-status', 'Vehicle Status', 162, 194],
        ['i-loc', 'Live Location', 45, 190],
      ]
        .map(
          ([i, t, x, w]) =>
            `<div><span style="right:${393 - x + 10}px;width:120px"></span><span style="left:${x}px;width:${w}px">${I(i + '.svg', 'height="22"')}${t}</span><span style="left:${x + w + 10}px;width:140px"></span></div>`,
        )
        .join(
          '',
        )}</div>${btn('skip', 'SKIP SETUP', 'btn o c abs', '', 'style="left:14px;top:770px;width:176px"')}${btn('setup', 'GET STARTED', 'btn abs', '', 'style="left:203px;top:770px;width:176px"')}</div>${s.sheet ? `<div class="scr fade scrim" style="background:#000000a0"></div><div class="sheet" role="dialog" aria-label="Skip setup" style="height:344px;text-align:center;padding-top:52px">${I('i-warn.svg', 'style="margin:0 auto 12px"')}<b class="navy" style="font-size:16px">Are you sure you want to skip setup ?</b>${btn('cancel', 'CANCEL', 'btn abs', '', 'style="left:36px;top:185px;width:320px"')}${btn('home', 'SKIP SETUP', 'btn o abs', '', 'style="left:36px;top:245px;width:320px"')}</div>` : ''}</div>`,
    setup: (s) => {
      const n = 3 - s.picks.length;
      return `<div class="scr grad">${orb(34)}<h1 class="abs gt" style="left:0;width:393px;top:248px;font-size:26px;line-height:36px;text-align:center">Help me know you better</h1><p class="abs sub" style="left:22px;width:349px;top:295px;font-size:16px;line-height:22px;text-align:center">Share what area of fleet management is most important to you.</p><div class="sheet" style="height:490px;padding:24px 18px"><p class="gt" style="font-size:18px;line-height:25px;font-weight:600;margin-bottom:15px;width:277px">Select all that are most relevant</p><div class="cw">${AREAS.map((t) => btn('pick', t, 'ch', t, `aria-pressed="${s.picks.includes(t)}"`)).join('')}</div>${btn('save', 'SAVE', 'btn abs', '', `style="left:36px;top:387px;width:320px" ${n > 0 ? 'disabled' : ''}`)}<p class="abs navy" role="status" style="left:0;width:393px;top:446px;text-align:center">${n > 0 ? `Select ${n} more to continue` : ''}</p></div></div>`;
    },
    done: () =>
      `<button type="button" data-a="home" class="scr grad fade" aria-label="All done. Continue">${orb(214)}<h1 class="abs gt" style="left:0;width:393px;top:411px;font-size:24px;line-height:33px;text-align:center">Thanks, Rahul<br>You're all done!</h1><p class="abs sub" style="left:30px;width:333px;top:491px;font-size:18px;line-height:25px;text-align:center">I’m now gearing up to bring the best insights tailored just for you!</p></button>`,
    home: (s) =>
      `<div class="scr">${head('menu')}${menu(s)}<h1 class="abs" style="left:13px;top:122px">Fleet Insights</h1>${swap(s)}<div class="abs hs fade" data-k="cards" style="left:0;right:0;top:155px;height:206px;padding:10px 13px 24px;gap:20px">${s.pins.map((k) => pinCard(k, s, 318)).join('')}${areas(
        s,
      )
        .map((c, i) => (i === 0 && s.fail ? failCard(s, 318) : areaCard(c, s, 318)))
        .join(
          '',
        )}</div><div class="purple"></div>${btn('orb', I('orb.webp'), 'ho', '', 'style="top:358px" aria-label="Open the full insights feed"')}<p class="abs" style="left:0;width:361px;top:499px;font-size:28px;line-height:38px;font-weight:700;color:#fff;text-align:center">What can I help<br>you with?</p>${I('stars.svg', 'class="abs" style="left:285px;top:485px"')}<p class="abs" style="left:13px;top:652px;font-size:18px;line-height:25px;color:#fff;font-weight:500">Get Started</p><div class="abs" style="left:0;right:0;top:689px">${sugg([Q.list, 'How can I improve my Fleet Efficiency ?', Q.fuel])}</div>${field()}</div>`,
    feed: (s) =>
      `<div class="scr">${head('menu')}${menu(s)}<div class="scr y" data-k="feed" style="top:96px;padding:26px 16px 130px"><h1>Fleet Insights</h1>${swap(s, 19)}<div class="fade" style="display:grid;gap:20px;margin-top:16px">${s.pins.map((k) => pinCard(k, s, 361)).join('')}${areas(
        s,
      )
        .map((c, i) => (i === 0 && s.fail ? failCard(s, 361) : areaCard(c, s, 361)))
        .join(
          '',
        )}</div></div><div class="purple" style="top:788px"></div>${btn('orb', I('orb.webp'), 'ho', '', 'style="top:750px;box-shadow:0 0 0 9px #eeeefc,0 0 0 1px #fff" aria-label="Ask Fleetly a question"')}</div>`,
    chat: (s) => {
      const l = s.chat.at(-1),
        w = l?.st === 'load',
        nx = ANS[l?.k]?.next || [Q.login, Q.list];
      return `<div class="scr chat">${head('x', btn('stream', `<span>Streaming<br>Mode <b>${s.stream ? 'ON' : 'OFF'}</b></span><i></i>`, 'sw', '', `role="switch" aria-checked="${s.stream}"`))}<div class="date">Fri, Jul 26</div><div class="log y ${w ? 'w' : ''}" data-k="log">${s.chat.map((m, i) => `<div class="me">${esc(m.q)}</div>${reply(m, i, s)}`).join('')}<div style="height:${w ? 0 : 120}px"></div></div><div class="ft ${w ? 'w' : ''}">${w ? '' : `<p>Other suggested questions</p>${sugg(nx)}`}${field(1, w)}</div></div>`;
    },
    detail: (s) => {
      const A = ANS[s.det];
      return `<div class="scr chat">${head('x')}<div class="card pin y in" data-k="det" style="position:absolute;left:14px;top:116px;width:361px;height:491px">${btn('q', s.open[s.det] ? 'Hide Question' : 'View Question', 'vq', s.det)}${btn('pin', I('pin-on.svg'), 'pn', s.det, 'aria-label="Unpin"')}${s.open[s.det] ? `<p class="q">${Q[s.det]}</p>` : ''}<p class="t">${A.t}</p><p class="tot">${A.sum}</p>${A.body()}</div><div class="ft"><p>Other suggested questions</p>${sugg(A.next)}${field(1)}</div></div>`;
    },
    prefs: (s) => {
      const on = AREAS.filter((a) => s.draft.includes(a)),
        off = AREAS.filter((a) => !s.draft.includes(a)),
        ch = on.join() !== AREAS.filter((a) => s.prefs.includes(a)).join();
      return `<div class="scr">${head()}<div class="abs in" style="left:14px;top:112px;width:365px"><div style="display:flex;align-items:center;margin-left:-13px">${btn('back', I('back.svg', 'width="18"'), '', '', 'style="width:44px;height:44px;display:grid;place-items:center" aria-label="Back"')}<h1 style="margin-left:-5px">Preferences</h1></div><p class="gt" style="font-size:18px;line-height:25px;font-weight:600;width:170px;margin-top:11px">Selected focus area</p><p class="sub" style="font-size:16px;line-height:22px;margin:6px 60px 18px 0">These are the areas the AI will focus on for your needs</p><div class="cw">${on.map((t) => btn('pref', t + '<b>✕</b>', 'pc', t, `data-f="${t}" aria-label="Remove ${t}"`)).join('')}${off.map((t) => btn('pref', '<b>+</b>' + t, 'pc n', t, `data-f="${t}" aria-label="Add ${t}"`)).join('')}</div></div>${btn('psave', 'SAVE', 'btn abs', '', `style="left:36px;top:751px;width:320px" ${ch && on.length ? '' : 'disabled'}`)}</div>`;
    },
    toclassic: () =>
      `<div class="scr grad fade"><h1 class="abs gt" style="left:0;width:393px;top:378px;font-size:24px;line-height:33px;text-align:center">Redirecting to classic</h1><div class="abs" style="left:0;width:393px;top:418px;font:600 32px/40px Outfit,sans-serif;color:#111;text-align:center">Fleetonthego</div></div>`,
    guide: () =>
      `<div class="scr" style="background:#6165f1">${btn('ai', `${I('swipe-l.svg', 'style="left:28px;top:114px"')}<p style="left:121px;top:111px;width:262px">Swipe left for an<br><b>AI-powered experience</b><br>with information tailored to your needs.</p><span style="left:154px;top:273px"><div class="wm" style="margin:0 -21px"></div></span>`, 'gd', '', 'style="top:0;background:linear-gradient(#6165f1 30%,#0a0a5f)"')}${btn('classic', `${I('swipe-r.svg', 'style="left:304px;top:114px"')}<p style="left:10px;top:111px;width:268px;text-align:right">Swipe right for <b>classic Fleetonthego</b>, an ever reliable platform to manage and optimize your fleet</p><span style="left:135px;top:272px">Fleetonthego</span>`, 'gd', '', 'style="top:426px"')}</div>`,
    classic: (
      s,
    ) => `<div class="scr cl"><div class="hd"><div class="cs"><span>9:41</span><span>100%</span></div><b>Fleetonthego</b>${s.scrolled ? btn('ai', 'Fleetly' + I('orb.webp'), 'pill', '', 'aria-label="Open Fleetly AI mode"') : ''}${btn('menu', I('menu.svg'), 'ic', '', 'aria-label="Menu" style="top:20px"')}</div>${
      s.menu
        ? `<div class="mn" style="top:58px;right:23px;padding:12px 0">${[
            ['Notifications', 2],
            ['Alerts', 2],
            ['Incidents', 0],
          ]
            .map(
              ([t, n]) =>
                `<div style="width:165px;height:34px">${n ? `<b style="background:#ed6c02;color:#fff;border-radius:9px;width:18px;text-align:center;font-size:11px">${n}</b>` : '<b style="width:18px"></b>'}${t}</div>`,
            )
            .join('')}</div>`
        : ''
    }
<div class="body y" data-k="cl">${s.scrolled ? '' : `<div class="ban"><span>Experience AI-driven insights,<br>designed just for you</span>${btn('ai', 'Ask Fleetly' + I('orb.webp'), 'ask')}</div>`}<div class="blue"><div class="row"><h2>Track your Fleet</h2><span style="font-size:14px">Branch : <b style="color:#2f80e4">All ▾</b></span></div><div class="tk" data-s="1"><div class="row"><div class="seg"><b>All</b>On Trip</div><div class="mp">${I('c-map.svg')}Track on Map</div></div><p data-s="4" style="padding:14px 15px;font-size:14px">All Trip Vehicles : &nbsp;<b>112</b></p><div class="ti">${[
      ['21', 'Moving', '#f1f8f3', '#0f9d3f'],
      ['04', 'Idling', '#fff8ef', '#ff9d00'],
      ['59', 'Stopped', '#f8f1fc', '#a32cd6', 1],
      ['27', 'Offline', '#f6f6f6', '#999', 1],
      ['21', 'UnSubscribed', '#fcf0f1', '#c81e2c'],
      ['05', 'Geofence', '#f0f8fd', '#2d9cdb'],
    ]
      .map(([n, t, b, c, i]) => `<div style="--b:${b};--c:${c}"><b>${n}</b>${t}${i ? I('c-info.svg') : ''}</div>`)
      .join('')}</div></div></div>
<div class="bx" data-s="6"><div class="row"><h2>Live Fleet Overview</h2>${I('c-acc.svg', 'class="acc"')}</div><div class="br"><i style="width:17%;background:#ab00bd"></i><i style="width:26%;background:#f2c94c"></i><i style="width:39%;background:#0f9d3f"></i><i style="flex:1;background:#999"></i></div><div class="tl"><span style="width:17%;--c:#ab00bd">15%</span><span style="width:26%;--c:#f2c94c">30%</span><span style="width:39%;--c:#0f9d3f">40%</span><span style="flex:1;--c:#999">15%</span></div><div class="lgd"><span style="--c:#ab00bd">Stopped <b>(20)</b></span><span style="--c:#f2c94c">Idling <b>(45)</b></span><span style="--c:#0f9d3f">Moving <b>(55)</b></span><span style="--c:#999">Offline <b>(20)</b></span></div></div>
<div class="bx" data-s="2"><div class="row"><h2>Live Fleet Health</h2>${I('c-acc.svg', 'class="acc"')}</div><div class="don">${I('c-donut.svg')}<b style="left:22px;top:12px">6.67%</b><b style="left:8px;top:88px">36.19%</b><b style="left:232px;top:30px">57.14%</b></div><div class="lgd"><span style="--c:#c81e2c">Critical <b>(07)</b></span><span style="--c:#ff9d00">Warning <b>(38)</b></span><span style="--c:#2f80e4">Good <b>(60)</b></span></div></div>
<div class="bx" data-s="3"><div class="row"><h2>Service Report</h2>${I('c-acc.svg', 'class="acc"')}</div>${[
      ['Due', '03', '15%', '#ff9d00'],
      ['Overdue', '11', '35%', '#c81e2c'],
      ['Not Due', '28', '50%', '#0f9d3f'],
    ]
      .map(
        ([t, n, w, c]) =>
          `<div class="row" style="margin-top:16px;gap:10px"><span style="width:62px">${t}</span><i style="flex:1;height:10px;border-radius:5px;background:linear-gradient(90deg,${c} ${w},#eee ${w})"></i><b>${n}</b></div>`,
      )
      .join('')}</div></div>
<div class="nv" data-s="5">${['Plan', 'Track', 'Analyse', 'Insights', 'More'].map((t, i) => `<div class="${i === 1 ? 'on' : ''}"><span>${I(`c-n${i + 1}.svg`)}</span>${t}</div>`).join('')}</div></div>`,
  };

  // Starting points for share links, for example prototype.html#graph
  const HOME = { scr: 'home' },
    LIST = { scr: 'chat', chat: [said('list')] },
    FEED = { pins: ['list', 'status', 'harsh'] };
  const JOURNEYS = [
    { id: 'first', s: {}, run: (a) => a.splash('intro') },
    { id: 'home', s: HOME },
    { id: 'ask', s: HOME, run: (a) => a.ask(Q.list) },
    { id: 'copy', s: LIST },
    { id: 'insight', s: { ...HOME, pins: ['list'] } },
    { id: 'graph', s: { scr: 'chat', chat: [said('list'), said('fuel')] } },
    { id: 'nopin', s: { scr: 'chat', chat: [said('fuel', { graph: 1 }), said('perf')] } },
    { id: 'abort', s: { scr: 'chat', chat: [said('perf', { graph: 1 })] }, run: (a) => a.ask(Q.pump) },
    { id: 'image', s: { scr: 'chat', chat: [said('login')] } },
    { id: 'prefs', s: { ...HOME, pins: ['list'], menu: 1 } },
    { id: 'classic', s: {}, run: (a) => a.act('classic') },
    { id: 'return', s: { ...FEED, scr: 'guide' } },
    { id: 'feed', s: { ...FEED, scr: 'feed' } },
    { id: 'stream', s: { scr: 'chat' }, run: (a) => a.ask(Q.list) },
    { id: 'fail', s: { ...HOME, fail: 1 } },
  ];
  const SHOTS = {
    intro: { scr: 'intro' },
    setup: { scr: 'setup', picks: ['Vehicle Health', 'Trips', 'Live Location'] },
    home: HOME,
    pinned: { ...HOME, pins: ['list'] },
    feed: { ...FEED, scr: 'feed' },
    metric: { ...FEED, scr: 'feed', metric: 1 },
    list: LIST,
    table: { scr: 'chat', chat: [said('fuel')] },
    graph: { scr: 'chat', chat: [said('fuel', { graph: 1 })] },
    perf: { scr: 'chat', chat: [said('perf')] },
    load: { scr: 'chat', chat: [{ q: Q.list, k: 'list', st: 'load', step: 2 }] },
    stop: { scr: 'chat', chat: [{ q: Q.pump, k: 'pump', st: 'stop' }] },
    fail: { ...HOME, fail: 1 },
    prefs: {
      scr: 'prefs',
      draft: ['Vehicle Health', 'Fuel Efficiency', 'Trips', 'Driving Behaviour', 'Safety & Maintenance'],
    },
    classic: { scr: 'classic' },
    guide: { scr: 'guide' },
  };

  // Opens the phone over the page, growing out of whatever was clicked. Any element with data-proto opens it.
  const X =
    '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l10 10M13 3L3 13"/></svg>';
  const dlg = document.createElement('dialog');
  dlg.className = 'proto';
  dlg.setAttribute('aria-label', 'Fleetly prototype');
  dlg.innerHTML = `<fleetly-app role="group"></fleetly-app><div class="proto-c"><button type="button" class="btn" data-c="re">Restart</button><button type="button" class="btn" data-c="x" aria-label="Close the prototype">${X}</button></div>`;
  let from;
  const grow = (back) =>
    new Promise((done) => {
      const a = dlg.firstChild,
        o = a.getBoundingClientRect(),
        f = from?.getBoundingClientRect();
      if (!G() || !f?.width) return done();
      G().killTweensOf(a);
      const small = {
          x: f.x + f.width / 2 - o.x - o.width / 2,
          y: f.y + f.height / 2 - o.y - o.height / 2,
          scale: Math.min(1, f.height / o.height),
          opacity: 0,
        },
        big = { x: 0, y: 0, scale: 1, opacity: 1 };
      G().fromTo(a, back ? big : small, {
        ...(back ? small : big),
        duration: back ? 0.28 : 0.7,
        ease: back ? 'power3.in' : 'expo.out',
        onComplete: () => {
          G().set(a, { clearProps: 'all' });
          done();
        },
      });
    });
  const shut = async () => {
    dlg.classList.add('bye');
    await grow(1);
    dlg.close();
  };
  dlg.onclose = () => {
    dlg.classList.remove('bye');
    document.documentElement.style.overflow = '';
    from?.focus({ preventScroll: true });
  };
  dlg.oncancel = (e) => {
    e.preventDefault();
    shut();
  };
  dlg.onclick = (e) => {
    const c = e.target.closest('[data-c]')?.dataset.c;
    if (c === 're') dlg.firstChild.go('first');
    if (c === 'x' || e.target === dlg) shut();
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-proto]');
    if (!b) return;
    e.preventDefault();
    if (!dlg.isConnected) document.body.append(dlg);
    from = b;
    dlg.showModal();
    document.documentElement.style.overflow = 'hidden';
    grow();
  });
  console.assert(
    [
      ['Which metrics are non-compliant?', 'perf'],
      ['How to recover a forgotten password?', 'login'],
      [Q.fuel, 'fuel'],
      [Q.pump, 'pump'],
      [Q.list, 'list'],
      ['How can I improve my Fleet Efficiency ?', 'perf'],
      ['hello', 'none'],
    ].every(([q, k]) => intent(q) === k),
    'question matching',
  );
  customElements.define('fleetly-app', App);
})();
