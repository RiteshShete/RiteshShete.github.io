// FastCred on a phone: from "what's free this month" to a paid order and the months after it.
// Every amount is worked out from the plans below, so the screens can't disagree. People, prices and dates are samples.
(() => {
  const DIR = SITE + 'playground/fastcred/images/',
    LIMIT = 45000,
    MONTHS = [3, 6, 9, 12],
    TABS = ['shop', 'repay', 'calendar', 'you'],
    MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    LONG = 'January February March April May June July August September October November December'.split(' ');
  const rs = (n) => '₹' + Math.round(n).toLocaleString('en-IN'),
    sum = (l) => l.reduce((a, b) => a + b, 0),
    // months are counted from February 2026, and today is Friday the 20th
    at = (m, d = 1) => new Date(2026, 1 + m, d),
    day = (m, d) => {
      const x = at(m, d);
      return `${x.getDate()} ${MON[x.getMonth()]}${x.getFullYear() > 2026 ? ' ' + x.getFullYear() : ''}`;
    },
    icon = (n, w, h = w) => `<img class="ic" src="${DIR}icon-${n}.svg" width="${w}" height="${h}" alt="">`,
    line = (d, s = 24, w = 1.9) =>
      `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const TICK = '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    CROSS = '<path d="M7 7l10 10M17 7 7 17"/>',
    TAB = {
      shop: '<path d="M5 9h14l-1 10.5H6zM8.5 9V7.5a3.5 3.5 0 0 1 7 0V9"/>',
      repay: '<path d="M6.5 4.5h11M6.5 9h11M6.5 4.5h4a4.5 4.5 0 0 1 0 9h-4l8 6.5"/>',
      calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="4"/><path d="M4 10.5h16M8.5 3.5v3.5M15.5 3.5v3.5"/>',
      you: '<circle cx="12" cy="8.5" r="3.800"/><path d="M5 20c.6-3.800 3.400-5.700 7-5.700s6.400 1.900 7 5.700"/>',
    };
  // ring: how much of a plan is behind you
  const ring = (f, s, t, w = 3) =>
    `<span class="rg" style="--s:${s}px"><svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" pathLength="1" stroke-width="${w}"/><circle class="v" cx="20" cy="20" r="17" pathLength="1" stroke-width="${w}" style="--f:${f}"/></svg><b>${t}</b></span>`;
  const pic = (n, alt = '') => `<img class="ph" src="${DIR}${n}.webp" alt="${alt}">`;
  const P = {
    buds: {
      t: 'Sanag Wireless ANC Earbuds',
      s: 'Wireless earbuds',
      cat: 'Headphones',
      price: 4499,
      mrp: 6000,
      off: 153,
      rate: '4.4',
      pic: pic('earbuds', 'Sage green earbuds floating over their case'),
      d: 'Up to 55dB Active Noise Cancellation, Adaptive Mode, Dual DAC Drivers',
      more: '. 30 hours with the case, and a 10-minute charge plays for 2 hours.',
    },
    lamp: {
      t: 'Folding study lamp',
      s: 'Study lamp',
      cat: 'Furniture',
      price: 1799,
      rate: '4.3',
      c: '#b9bcc1',
      pic: pic('lamp', 'An orange desk lamp with two joints, switched on'),
      d: 'Three shades of white, bends at two joints, charges by USB-C',
      more: '. Runs for 6 hours on one charge.',
    },
    speaker: {
      t: 'Pocket speaker with strap',
      s: 'Pocket speaker',
      cat: 'Speakers',
      price: 2999,
      rate: '4.1',
      c: '#5d666b',
      pic: pic('speaker', 'A small round speaker with a leather strap'),
      d: '12 hours of music, safe in light rain, and a strap for your bag',
      more: '. Two of them play as a pair.',
    },
    phone: {
      t: '5G phone, 128 GB',
      s: '5G phone',
      cat: 'Phones',
      price: 24999,
      rate: '4.5',
      c: '#c9ccd2',
      pic: pic('phone', 'A white phone with a see-through back, held in one hand'),
      d: 'See-through back, two cameras, and a battery that lasts two days',
      more: '. Comes with a two-year warranty.',
    },
    watch: { t: 'Noise ColorFit Ultra', s: 'Watch', c: '#eef1f6', pic: pic('watch') },
    laptop: { t: 'Dell Inspiron 14 Laptop', s: 'Laptop', c: '#efefef', pic: pic('laptop') },
  };
  const cost = (p) => P[p].price - (P[p].off || 0),
    // equal payments. The first one takes the odd rupees, so the parts always add up to the price
    base = (x) => Math.ceil(x.total / x.n),
    part = (x, k) => (k ? base(x) : x.total - base(x) * (x.n - 1));

  // the line beside the phone. The key is the button it is asking for
  const SAY = {
    'open:buds': 'It starts with what’s free this month, before a single price. Open the earbuds.',
    'sheet:plan': 'The monthly cost sits under the price, with a plain answer: it fits. Tap Buy.',
    'add:': 'Every payment has a date, and the parts add up to the price. Confirm the plan.',
    'go:review': 'The bag says what leaves your account today, not only the total. Review it.',
    'agree:': 'The dates again, in one sentence. Tick it if it’s true.',
    'go:pay': 'Nothing new turns up this late. Go on to pay.',
    'pay:': 'UPI comes first, because these shoppers trust it more than credit. Pay.',
    'tab:repay': 'Paid. Now see what the month looks like from here.',
    'tab:shop': 'One number: what’s left to pay. Now for the harder answer. Go back to the shop.',
    'go:shop': 'Back to the shop.',
    'fil:all': 'Show everything again.',
    'open:phone': 'This phone costs more than the limit that’s left. Open it anyway.',
    'remind:': '“Not yet” comes with a date and a plan that would fit. Ask for a reminder.',
    'shut:': 'Three steps, in plain words. Close it and go on.',
  };
  const FREE = {
    shop: 'Change your comfortable amount and watch the answers change.',
    product: 'Try 6, 9 or 12 months. The answer changes with the amount.',
    phone: 'That’s the whole idea. Now try it your way: lower your comfortable amount, or pay something off early.',
    repay: 'What’s due next, and how far along each plan is.',
    plan: 'One plan, payment by payment. Paying early costs nothing.',
    calendar: 'Every date that’s coming, a month at a time.',
    you: 'The shopper sets the comfortable amount, not the app.',
  };

  class FastcredApp extends PhoneApp {
    css = SITE + 'playground/fastcred/prototype.css';
    title = 'FastCred';
    // an iPhone 16: a screen of 393 by 852, like the screens in Figma
    get slim() {
      return 393;
    }
    pics = {};
    order = ['shop', 'repay', 'calendar', 'you', 'product', 'plan', 'bag', 'review', 'pay', 'done'];
    names = {
      shop: 'Shop',
      product: 'Product',
      bag: 'Bag',
      review: 'Review order',
      pay: 'Pay',
      done: 'Order placed',
      repay: 'Repay',
      plan: 'Plan',
      calendar: 'Calendar',
      you: 'You',
    };
    get shots() {
      const old = this.fresh().plans,
        buds = { id: 'o1', p: 'buds', total: 4346, n: 3, done: 1, d: 20, m: 0 },
        after = {
          plans: [buds, ...old],
          log: [['buds', 'Payment 1 of 3', 1448, 'Today'], ...this.fresh().log],
          seen: true,
        };
      return {
        shop: {},
        product: { scr: 'product' },
        plan: { scr: 'product', sheet: 'plan' },
        how: { scr: 'product', sheet: 'how' },
        bag: { scr: 'bag', bag: { p: 'buds', n: 3 } },
        review: { scr: 'review', bag: { p: 'buds', n: 3 }, agree: true },
        done: { ...after, scr: 'done' },
        repay: { ...after, scr: 'repay' },
        calendar: { ...after, scr: 'calendar' },
        phone: { ...after, scr: 'product', item: 'phone' },
      };
    }
    fresh() {
      return {
        scr: 'shop',
        sheet: '',
        toast: '',
        item: 'buds',
        n: 3,
        bag: null,
        safe: 8000,
        fil: 'all',
        more: false,
        agree: false,
        way: 'upi',
        auto: false,
        due: null,
        busy: false,
        nudge: true,
        seen: false,
        asked: false,
        all: false,
        mon: 0,
        plan: 'w1',
        score: 78,
        // d is the day of the month, m the month of the first payment
        plans: [
          { id: 'w1', p: 'watch', total: 3600, n: 3, done: 1, d: 23, m: -1 },
          { id: 'l1', p: 'laptop', total: 31500, n: 9, done: 7, d: 28, m: -7 },
        ],
        log: [
          ['laptop', 'Payment 7 of 9', 3500, '28 Jan'],
          ['watch', 'Payment 1 of 3', 1200, '23 Jan'],
          ['laptop', 'Payment 6 of 9', 3500, '28 Dec'],
          ['laptop', 'Payment 5 of 9', 3500, '28 Nov'],
        ],
      };
    }
    // ---- the sums
    // every payment in a month, paid or not
    month(m) {
      return this.s.plans
        .flatMap((x) => (m >= x.m && m < x.m + x.n ? [{ x, k: m - x.m, amt: part(x, m - x.m) }] : []))
        .filter((y) => !(y.x.early != null && y.k >= y.x.early && m > 0))
        .map((y) => ({ ...y, paid: y.k < y.x.done }))
        .sort((a, b) => a.x.d - b.x.d);
    }
    owed(m) {
      return sum(this.month(m).map((y) => y.amt));
    }
    get left() {
      return LIMIT - sum(this.s.plans.filter((x) => x.done < x.n).map((x) => x.total));
    }
    busiest(n, from = 0) {
      return Math.max(...Array.from({ length: n }, (_, i) => this.owed(from + i)));
    }
    get free() {
      return this.s.safe - this.owed(0);
    }
    // 'ok' fits the month, 'over' doesn't, 'no' is more than the limit that is left
    fit(p, n, from = 0) {
      const b = base({ total: cost(p), n }),
        spare = this.s.safe - this.busiest(n, from) - b;
      return { b, spare, is: !from && cost(p) > this.left ? 'no' : spare < 0 ? 'over' : 'ok' };
    }
    best(p, from = 0) {
      return MONTHS.find((n) => this.fit(p, n, from).is === 'ok');
    }
    get next1() {
      return this.s.plans
        .filter((x) => x.done < x.n)
        .map((x) => ({ x, m: x.m + x.done }))
        .sort((a, b) => at(a.m, a.x.d) - at(b.m, b.x.d))[0];
    }
    acts = {
      go(s, v) {
        [s.scr, s.sheet, s.toast] = [v, '', ''];
        if (v === 'review') s.agree = false;
        if (v === 'pay') s.due = null;
      },
      tab(s, v) {
        [s.scr, s.sheet, s.toast] = [v, '', ''];
        if (v === 'repay' && s.plans.length > 2) s.seen = true;
      },
      open(s, v) {
        [s.item, s.scr, s.more, s.toast] = [v, 'product', false, ''];
        s.n = this.best(v) || 3;
      },
      n(s, v) {
        s.n = +v;
      },
      more(s) {
        s.more = true;
      },
      sheet(s, v) {
        [s.sheet, s.toast] = [v, ''];
      },
      shut(s) {
        s.sheet = '';
      },
      add(s) {
        [s.bag, s.sheet, s.scr] = [{ p: s.item, n: s.n }, '', 'bag'];
      },
      change(s) {
        [s.item, s.n, s.sheet] = [s.bag.p, s.bag.n, 'plan'];
      },
      drop(s) {
        s.bag = null;
      },
      fil(s, v) {
        s.fil = v;
      },
      safe(s, v) {
        s.safe = Math.min(12000, Math.max(this.least, s.safe + +v));
      },
      agree(s) {
        s.agree = !s.agree;
      },
      way(s, v) {
        s.way = v;
      },
      auto(s) {
        s.auto = !s.auto;
      },
      nudge(s) {
        s.nudge = !s.nudge;
      },
      remind(s) {
        s.asked = !s.asked;
      },
      all(s) {
        s.all = !s.all;
      },
      mon(s, v) {
        s.mon = Math.min(this.last1, Math.max(0, s.mon + +v));
      },
      plan(s, v) {
        [s.plan, s.scr, s.toast] = [v, 'plan', ''];
      },
      // pay one coming payment, or everything left on a plan
      due(s, v) {
        const [id, all] = v.split(':');
        [s.due, s.scr, s.toast] = [{ id, all: !!all }, 'pay', ''];
      },
      pay(s) {
        if (s.busy) return;
        s.busy = true;
        this.later(1500, () => {
          s.busy = false;
          if (s.due) this.settle(s);
          else this.place(s);
        });
      },
    };
    settle(s) {
      const x = s.plans.find((y) => y.id === s.due.id),
        amt = this.toPay;
      s.log.unshift([x.p, s.due.all ? 'Paid in full, early' : `Payment ${x.done + 1} of ${x.n}`, amt, 'Today']);
      if (s.due.all) [x.early, x.done] = [x.done, x.n];
      else x.done++;
      s.score++;
      [s.due, s.scr] = [null, 'repay'];
      s.toast = x.done === x.n ? `${P[x.p].s} paid off. ${rs(x.total)} is back in your limit` : 'Paid, and on time';
    }
    place(s) {
      const { p, n } = s.bag,
        x = { id: 'o' + s.plans.length, p, total: cost(p), n, done: 1, d: 20, m: 0 };
      s.plans.unshift(x);
      s.log.unshift([p, `Payment 1 of ${n}`, part(x, 0), 'Today']);
      [s.bag, s.agree, s.scr, s.nudge] = [null, false, 'done', true];
    }
    get toPay() {
      const s = this.s;
      if (!s.due) return s.bag ? part({ total: cost(s.bag.p), n: s.bag.n }, 0) : 0;
      const x = s.plans.find((y) => y.id === s.due.id);
      return s.due.all ? sum(Array.from({ length: x.n - x.done }, (_, i) => part(x, x.done + i))) : part(x, x.done);
    }
    // the comfortable amount can't go under what is already promised
    get least() {
      return Math.max(5000, Math.ceil(this.busiest(3) / 500) * 500);
    }
    get last1() {
      return Math.max(1, ...this.s.plans.filter((x) => x.done < x.n).map((x) => x.m + x.n - 1));
    }
    // ---- the story beside the phone
    get want() {
      const s = this.s,
        { scr, sheet } = s,
        home = TABS.includes(scr) || scr === 'plan' ? 'tab:shop' : 'go:shop';
      if (s.busy || sheet === 'safe' || sheet === 'score') return '';
      if (sheet === 'how') return 'shut:';
      if (s.plans.length < 3) {
        if (scr === 'shop') return s.bag ? 'go:bag' : 'open:buds';
        if (scr === 'product') return s.item === 'phone' ? home : sheet ? 'add:' : 'sheet:plan';
        if (scr === 'bag') return sheet ? 'add:' : s.bag ? 'go:review' : home;
        if (scr === 'review') return s.agree ? 'go:pay' : 'agree:';
        return scr === 'pay' ? 'pay:' : home;
      }
      if (!s.seen) return scr === 'done' ? 'tab:repay' : '';
      if (s.asked || ['bag', 'review', 'pay', 'done'].includes(scr) || sheet) return '';
      if (scr === 'shop') return s.fil === 'all' ? 'open:phone' : 'fil:all';
      if (scr === 'product') return s.item === 'phone' ? 'remind:' : 'go:shop';
      return scr === 'plan' ? '' : home;
    }
    get next() {
      const s = this.s,
        w = this.want;
      if (s.busy) return ['Only today’s part is paid. The rest waits for its date.', ''];
      if (w === 'tab:shop' && !(s.scr === 'repay' && s.plans.length > 2)) return ['Back to the shop.', w];
      if (w === 'go:bag') return ['Your earbuds are in the bag. Go back to them.', w];
      return [
        SAY[w] ||
          FREE[s.scr === 'product' && s.item === 'phone' ? 'phone' : s.scr] ||
          'Look around. Everything here is a sample.',
        w,
      ];
    }
    view(a, v) {
      const s = this.s;
      s.p = s.scr + this.want; // a new wish from the story brings its button into sight
      super.view(a, v);
      if (this.still || !a) return;
      // the keyboard follows: into a sheet, back to what opened it, or to the top of a new screen
      const q = (x) => this.l.querySelector(x),
        d = q('[role=dialog]'),
        here = this.r.activeElement;
      const to = d
        ? !d.contains(here) && d.querySelector('button')
        : a === 'shut'
          ? this.taps[this.opener] || q('h1')
          : !here && q('h1');
      if (to) {
        if (to.tagName === 'H1') to.tabIndex = -1;
        to.focus({ preventScroll: true });
      }
    }
    get taps() {
      return [...this.l.querySelectorAll('[data-a]')];
    }
    do(a, v) {
      if (a === 'sheet' || a === 'change') this.opener = this.taps.indexOf(this.r.activeElement);
      super.do(a, v);
    }
    // Escape closes a sheet first, and the prototype after that
    connectedCallback() {
      if (!this.hasAttribute('shot')) this.classList.add('iphone16');
      super.connectedCallback();
      if (this.still) return;
      this.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.s.sheet) {
          e.preventDefault();
          this.do('shut', 'x');
        }
      });
    }
    motion(g, q, a, v, go) {
      if (a === 'n' || a === 'safe')
        g.from(q('.pop'), { y: 10, opacity: 0, duration: 0.35, ease: 'power3.out', clearProps: 'all' });
      if (go && this.s.scr === 'done') {
        g.from(q('.ok svg path'), { strokeDashoffset: 1, duration: 0.5, delay: 0.35, ease: 'power2.out' });
        g.from(q('.ok'), { scale: 0.5, duration: 0.7, ease: 'back.out(2.2)', clearProps: 'all' });
      }
      if (go || a === 'sheet')
        g.from(q('.rg .v'), {
          strokeDashoffset: 1,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.15,
          ease: 'power3.out',
          clearProps: 'strokeDashoffset',
        });
    }
    b(a, html, c = '', v = '', x = '') {
      return act(a, html, `${a}:${v}` === this.want && !this.still ? c + ' nx' : c, v, x);
    }
    // ---- pieces
    logo() {
      return '<span class="logo"><svg width="17" height="14" viewBox="0 0 17 14" fill="none" stroke="#2f62e8" stroke-width="2.300" stroke-linecap="round" aria-hidden="true"><path d="M5.5 2H15M1.5 7h12M4 12h8"/></svg>FastCred</span>';
    }
    top(mid, back) {
      const n = this.s.bag ? 1 : 0;
      return `<header class="tp">${back ? (this.s.scr === 'product' ? this.b('go', icon('back', 24), 'sq', back, 'aria-label="Back"') : act(TABS.includes(back) ? 'tab' : 'go', icon('back', 24), 'sq', back, 'aria-label="Back"')) : '<i></i>'}<h1>${mid}</h1>${
        ['bag', 'review', 'pay'].includes(this.s.scr)
          ? '<i></i>'
          : this.b(
              'go',
              icon('bag', 20) + (n ? `<em>${n}</em>` : ''),
              'sq',
              'bag',
              `aria-label="Bag, ${n || 'nothing'} in it"`,
            )
      }</header>`;
    }
    page(body, foot, c = '') {
      const s = this.s,
        tabs = TABS.includes(s.scr) || s.scr === 'plan';
      return `<div class="pg p-${s.scr} ${c}" ${s.sheet || s.busy ? 'inert' : ''}><div class="sd" data-k="${s.scr + s.item + s.plan}"><div class="tall ${tabs ? '' : foot ? 'f' : 'f0'}">${body}</div></div><div class="sb" aria-hidden="true"><b>9:41</b><span>${icon('signal', 19, 12)}${icon('wifi', 17, 12)}${icon('battery', 27, 13)}</span></div><i class="isl"></i>${
        tabs
          ? `<nav class="tb">${TABS.map((k) => this.b('tab', line(TAB[k], 25) + this.names[k], (s.scr === 'plan' ? 'repay' : s.scr) === k ? 'on' : '', k, s.scr === k ? 'aria-current="page"' : '')).join('')}</nav>`
          : foot
            ? `<div class="ft">${foot}</div>`
            : ''
      }<i class="hb"></i>${s.toast ? `<p class="toast" role="status">${s.toast}</p>` : ''}</div>${s.busy ? this.wait() : this.sheet()}`;
    }
    wait() {
      return `<div class="scrim"></div><div class="sh wt" role="dialog" aria-label="Paying"><i class="spin"></i><h2>Paying ${rs(this.toPay)}</h2><p>${this.s.way === 'upi' ? 'Approve it in your UPI app.' : 'Waiting for your bank.'}</p><i class="hb"></i></div>`;
    }
    thumb(p, c = '') {
      return `<span class="th ${c} t-${p}" style="background:${P[p].c || '#dfe3d6'}">${P[p].pic.replace(/alt="[^"]*"/, 'alt=""')}</span>`;
    }
    parts(x, from = 0) {
      return Array.from({ length: x.n - from }, (_, i) => ({
        k: from + i,
        amt: part(x, from + i),
        on: day(x.m + from + i, x.d),
      }));
    }
    // ---- sheets
    sheet() {
      const s = this.s;
      if (!s.sheet) return '';
      const [t, body, foot = ''] = this['sh_' + s.sheet](s);
      return `<div class="scrim" data-a="shut" data-v=""></div><div class="sh" role="dialog" aria-label="${t}"><i class="grab"></i><header><h2>${t}</h2>${this.b('shut', line(CROSS, 22, 2.2), 'cx', 'x', 'aria-label="Close"')}</header><div class="sc" data-k="sheet">${body}</div>${foot}<i class="hb"></i></div>`;
    }
    sh_plan(s) {
      const p = P[s.item],
        x = { total: cost(s.item), n: s.n, m: 0, d: 20 },
        l = this.parts(x);
      return [
        'Plan your payments',
        `<div class="seg" role="group" aria-label="Months">${MONTHS.map((n) => this.b('n', n + ' months', n === s.n ? 'on' : '', n, `aria-pressed="${n === s.n}"`)).join('')}</div><p class="huge">${rs(x.total)}</p><p class="mu">Everything you’ll pay</p><dl class="tab"><div><dt>Price</dt><dd>${rs(p.price)}</dd></div>${p.off ? `<div><dt>Off with FastCred</dt><dd class="gr">−${rs(p.off)}</dd></div>` : ''}<div><dt>Fees and interest</dt><dd>₹0</dd></div><div class="tot"><dt>You pay today</dt><dd class="pop">${rs(l[0].amt)}</dd></div></dl><h3>When you pay</h3><ol class="cards" data-k="cards" tabindex="0" aria-label="Payments">${l.map((y) => `<li>${ring((y.k + 1) / x.n, 46, y.k + 1)}<b>${rs(y.amt)}</b><small>${y.k ? y.on : 'Today'}</small></li>`).join('')}</ol><p class="mu sm">No hidden charges. Pay early any time, for free.</p>`,
        this.b('add', `Confirm ${s.n}-month plan`, 'big'),
      ];
    }
    sh_how() {
      return [
        'How FastCred works',
        `<p class="mu">You split a price into equal monthly payments. Banks call this EMI.</p><ol class="how">${[
          ['Pick something', 'You see the monthly cost first, and whether it fits your month.'],
          ['Pay the first part today', 'The rest follow on the same date each month.'],
          ['Finish in 3 to 12 months', 'When it’s all paid, the full amount is back in your limit.'],
        ]
          .map(([a, b], i) => `<li><i>${i + 1}</i><span><b>${a}</b><small>${b}</small></span></li>`)
          .join(
            '',
          )}</ol><ul class="bd"><li>${line(TICK, 18, 2.6)}No hidden charges</li><li>${line(TICK, 18, 2.6)}Pay early for free</li></ul>`,
        this.b('shut', this.s.scr === 'product' ? 'Got it, choose months' : 'Got it', 'big'),
      ];
    }
    dial(s) {
      return `<div class="dial">${this.b('safe', line('<path d="M6 12h12"/>', 24, 2.4), 'rd', -500, `aria-label="₹500 less" ${s.safe <= this.least ? 'disabled' : ''}`)}<p class="pop"><b>${rs(s.safe)}</b>a month</p>${this.b('safe', line('<path d="M6 12h12M12 6v12"/>', 24, 2.4), 'rd', 500, `aria-label="₹500 more" ${s.safe >= 12000 ? 'disabled' : ''}`)}</div>`;
    }
    sh_safe(s) {
      return [
        'What feels comfortable?',
        `<p class="mu">The most you’d like to pay back in one month, for everything together. You decide, and you can change it any time.</p>${this.dial(s)}<dl class="tab"><div><dt>Already due in February</dt><dd>${rs(this.owed(0))}</dd></div><div class="tot"><dt>Free this month</dt><dd class="gr pop">${rs(this.free)}</dd></div></dl>`,
        this.b('shut', 'Done', 'big', 'ok'),
      ];
    }
    sh_score(s) {
      return [
        'Payback score',
        `<p class="huge">${s.score}<small> of 100</small></p><p class="mu">It goes up by one each time you pay on time. Nothing else changes it.</p><div class="mile"><i style="width:${s.score}%"></i><u style="left:85%"></u></div><p class="ml">At 85, you can ask for a higher limit. It never grows on its own.</p>`,
        this.b('shut', 'Got it', 'big', 'ok'),
      ];
    }
    // ---- shop and product
    p_shop(s) {
      const used = this.owed(0),
        list = ['buds', 'lamp', 'speaker', 'phone'].filter((p) => s.fil === 'all' || this.best(p));
      return this.page(
        `${this.top(this.logo())}<section class="hero"><p>Free this month</p><p class="num pop">${rs(Math.max(0, this.free))}<small>/ ${rs(s.safe)}</small></p><div class="meter" role="img" aria-label="${rs(used)} of ${rs(s.safe)} is already due"><i style="width:${Math.min(100, (used / s.safe) * 100)}%"></i></div><p class="mu">${rs(used)} is already due in February</p>${this.b('sheet', 'Change what feels comfortable', 'lk', 'safe')}</section>
        <section class="pre" data-in>${icon('rupee', 40)}<span><b>You’re already approved</b><small>${rs(this.left)} left of your ${rs(LIMIT)} limit</small></span>${this.b('sheet', icon('info', 20), 'inf', 'how', 'aria-label="How FastCred works"')}</section>
        <div class="flt" role="group" aria-label="Show">${this.b('fil', 'Everything', s.fil === 'all' ? 'on' : '', 'all', `aria-pressed="${s.fil === 'all'}"`)}${this.b('fil', 'Fits my month', s.fil === 'fits' ? 'on' : '', 'fits', `aria-pressed="${s.fil === 'fits'}"`)}</div>
        <div class="grid">${list
          .map((p) => {
            const n = this.best(p),
              f = this.fit(p, n || 3);
            return this.b(
              'open',
              `${this.thumb(p)}<b>${P[p].s}</b><span class="mo">${f.is === 'no' ? rs(P[p].price) : `<strong>${rs(f.b)}</strong> × ${n || 3} months`}</span><span class="tg ${f.is}">${{ ok: 'Comfortable', over: 'Over your amount', no: 'Not yet' }[f.is]}</span>`,
              'it',
              p,
            );
          })
          .join('')}</div>`,
      );
    }
    p_product(s) {
      const p = P[s.item],
        f = this.fit(s.item, s.n),
        no = f.is === 'no',
        alt = this.best(s.item),
        used = LIMIT - this.left,
        to = alt && f.is === 'over' ? ` Try ${alt} months` : '';
      return this.page(
        `${this.top(p.cat, 'shop')}<div class="shot t-${s.item}" style="background:${p.c || '#dfe3d6'}">${p.pic}${p.mrp ? `<span class="rib"><img src="${DIR}ribbon.svg" alt="">${Math.round((1 - p.price / p.mrp) * 100)}% off</span>` : ''}<span class="rate" aria-label="Rated ${p.rate} of 5">${p.rate}${icon('star', 18, 17)}</span></div>
        <section class="inf1"><h2>${p.t}</h2><p>${p.d}${s.more ? p.more : `… ${this.b('more', 'more', 'mr')}`}</p><p class="pr">${p.mrp ? `<s>MRP ${rs(p.mrp)}</s>` : ''}<b>${rs(p.price)}</b></p></section>
        ${
          no
            ? this.later1(s)
            : `<section class="emi ${f.is}"><p class="zone"><i></i>${f.is === 'ok' ? 'Within your comfort zone' : `${rs(-f.spare)} a month too much.${to}`}</p><div class="eb"><p class="pop">Pay <b>${rs(f.b)}</b>/m <span class="un">× <b>${s.n}</b><img src="${DIR}underline.svg" alt=""></span></p>${p.off ? `<span class="off">${rs(p.off)} off</span>` : '<span></span>'}<p>with ${this.logo()}</p>${act('sheet', 'View plan details', 'lk', 'plan')}</div></section>
        <section><h3>Choose how long to pay</h3><div class="ten" role="group" aria-label="Months to pay">${MONTHS.map(
          (n) => {
            const y = this.fit(s.item, n);
            return this.b(
              'n',
              `<span><b>${n}</b>months</span><em class="${y.is}">${rs(y.b)}</em>`,
              n === s.n ? 'on' : '',
              n,
              `aria-pressed="${n === s.n}"`,
            );
          },
        ).join('')}</div>${this.b('sheet', icon('info', 18) + 'How does FastCred work?', 'hw', 'how')}</section>`
        }
        <section class="lim"><h3>Your FastCred limit</h3><div class="lb"><i style="width:${(used / LIMIT) * 100}%"></i><u style="left:${(used / LIMIT) * 100}%"><img src="${DIR}limit-knob.svg" alt=""><b>₹</b></u></div><p><span><b>${rs(LIMIT)}</b> Total</span><span>Left <b class="gr">${rs(this.left)}</b></span></p>${no ? '' : `<small>After this order: ${rs(this.left - cost(s.item))}. It comes back when a plan is fully paid.</small>`}</section>`,
        no
          ? this.b(
              'remind',
              s.asked ? line(TICK, 22, 2.6) + 'We’ll remind you on 1 April' : 'Remind me on 1 April',
              s.asked ? 'big q' : 'big',
              '',
              `aria-pressed="${s.asked}"`,
            )
          : this.b('sheet', `Buy with EMI <b>${rs(f.b)}/m</b>`, 'big', 'plan'),
      );
    }
    // the honest answer when something costs more than the limit that's left
    later1(s) {
      const n = this.best(s.item, 2) || 12,
        f = this.fit(s.item, n, 2),
        lap = s.plans.find((x) => x.id === 'l1'),
        open = lap.done < lap.n;
      return `<section class="emi no"><p class="zone"><i></i>Not yet</p><div class="eb nb"><p>This costs more than the ${rs(this.left)} you have left.${open ? ` Your laptop is paid off on ${day(1, 28)}, and then ${rs(lap.total)} comes back.` : ''}</p><p class="ap"><small>From April, this would fit</small><b>${rs(f.b)}</b>/m × ${n}</p></div></section>`;
    }
    // ---- bag to order
    p_bag(s) {
      if (!s.bag)
        return this.page(
          `${this.top('Your bag', 'shop')}<div class="em">${line(TAB.shop, 54, 1.3)}<h2>Nothing in here yet</h2><p class="mu">Start with what fits your month.</p></div>`,
          this.b('go', 'Go to the shop', 'big', 'shop'),
        );
      const { p, n } = s.bag,
        x = { total: cost(p), n };
      return this.page(
        `${this.top('Your bag', 'shop')}<section class="cd br" data-in>${this.thumb(p)}<div><b>${P[p].t}</b><p>${n} payments of ${rs(base(x))}</p><p class="ac">${this.b('change', 'Change plan', 'lk')}${this.b('drop', 'Remove', 'lk dim')}</p></div></section>
        <section class="cd" data-in><dl class="tab"><div><dt>Price</dt><dd>${rs(P[p].price)}</dd></div>${P[p].off ? `<div><dt>Off with FastCred</dt><dd class="gr">−${rs(P[p].off)}</dd></div>` : ''}<div><dt>Delivery by Tue, 24 Feb</dt><dd>Free</dd></div><div><dt>Fees and interest</dt><dd>₹0</dd></div><div class="tot"><dt>Total</dt><dd>${rs(x.total)}</dd></div></dl></section>
        <section class="cd now" data-in><span><b>You pay today</b><small>Then ${rs(base(x))} a month, until ${day(n - 1, 20)}</small></span><strong>${rs(part(x, 0))}</strong></section>`,
        this.b('go', 'Review order', 'big', 'review'),
      );
    }
    p_review(s) {
      if (!s.bag) return this.p_bag(s);
      const { p, n } = s.bag,
        x = { total: cost(p), n, m: 0, d: 20 },
        l = this.parts(x),
        spare = this.fit(p, n).spare;
      return this.page(
        `${this.top('Check before you pay', 'bag')}<section class="cd br sm1" data-in>${this.thumb(p, 's')}<div><b>${P[p].t}</b><p>Arrives Tue, 24 Feb<br>14 Lake View Road, Pune 411001</p></div></section>
        <section class="cd" data-in><h3>Your ${n} payments</h3><ol class="dts">${l
          .filter((_, i) => i < 3 || i === n - 1)
          .map(
            (y, i) =>
              `${i === 3 ? `<li class="gap">and ${n - 4} more, one each month</li>` : ''}<li class="${y.k ? '' : 'on'}"><i></i><span>${y.k ? y.on : 'Today, 20 Feb'}</span><b>${rs(y.amt)}</b></li>`,
          )
          .join(
            '',
          )}</ol><dl class="tab"><div class="tot"><dt>Total, with ₹0 in fees</dt><dd>${rs(x.total)}</dd></div></dl></section>
        <p class="ln ${spare < 0 ? 'hot' : ''}">${line(TICK, 20, 2.4)}<span>${spare < 0 ? `This is ${rs(-spare)} a month over what you said feels comfortable.` : `You’ll still have at least ${rs(spare)} free each month.`}</span></p>
        <p class="ln">${line(TICK, 20, 2.4)}<span>Your identity was checked in July. Nothing to upload.</span></p>
        ${this.b('agree', `<i>${s.agree ? line(TICK, 19, 3) : ''}</i><span>I’ll pay ${rs(base(x))} on the 20th of each month, until ${day(n - 1, 20)}.</span>`, s.agree ? 'ag on' : 'ag', '', `role="checkbox" aria-checked="${s.agree}"`)}`,
        this.b('go', `Continue to pay <b>${rs(l[0].amt)}</b>`, 'big', 'pay', s.agree ? '' : 'disabled'),
      );
    }
    p_pay(s) {
      const x = s.due && s.plans.find((y) => y.id === s.due.id),
        ways = [
          ['upi', 'UPI', 'Opens your UPI app'],
          ['card', 'Debit card', 'Ends in 0042'],
          ['bank', 'Net banking', 'Sign in to your bank'],
        ];
      if (!x && !s.bag) return this.p_bag(s);
      return this.page(
        `${this.top('Pay', x ? 'repay' : 'review')}<section class="amt"><p>${x ? (s.due.all ? 'Everything left on your' : 'This month’s part of your') + ' ' + P[x.p].s.toLowerCase() : 'Today’s part'}</p><p class="num">${rs(this.toPay)}</p><p class="mu">${x ? (s.due.all ? 'No fee for paying early' : `Due ${day(x.m + x.done, x.d)}`) : `Payment 1 of ${s.bag.n}. Nothing else is taken today`}</p></section>
        <section class="cd ways" role="radiogroup" aria-label="Pay with" data-in>${ways.map(([k, t, d]) => this.b('way', `<i></i><span><b>${t}</b><small>${d}</small></span>${k === 'upi' ? '<em>Your usual</em>' : ''}`, s.way === k ? 'on' : '', k, `role="radio" aria-checked="${s.way === k}"`)).join('')}</section>
        ${x ? '' : `<section class="cd" data-in>${this.sw('auto', 'Pay the rest automatically', 'Off unless you turn it on. Stop it any time', s.auto)}</section>`}`,
        this.b('pay', `Pay ${rs(this.toPay)}`, 'big'),
      );
    }
    sw(a, t, d, on) {
      return this.b(
        a,
        `<span><b>${t}</b><small>${d}</small></span><u></u>`,
        on ? 'sw on' : 'sw',
        '',
        `role="switch" aria-checked="${on}"`,
      );
    }
    p_done(s) {
      const x = s.plans[0];
      return this.page(
        `<section class="dn"><span class="ok"><svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" pathLength="1" stroke-dasharray="1"/></svg></span><h1>It’s yours</h1><p>${rs(part(x, 0))} paid. ${x.n - 1} payments to go.</p></section>
        <section class="cd br sm1" data-in>${this.thumb(x.p, 's')}<div><b>${P[x.p].t}</b><p>Arrives Tue, 24 Feb</p></div></section>
        <section class="cd nx1" data-in>${ring(1 / x.n, 58, `1/${x.n}`)}<span><small>Next payment</small><b>${rs(part(x, 1))} on ${day(1, 20)}</b></span></section>
        <section class="cd" data-in>${this.sw('nudge', 'Remind me 3 days before', 'A message, not a call', s.nudge)}</section>`,
        this.b('tab', 'See my month', 'big', 'repay') + this.b('go', 'Back to the shop', 'lk ce', 'shop'),
      );
    }
    // ---- after the order
    p_repay(s) {
      const now = this.month(0),
        tot = this.owed(0),
        left = sum(now.filter((y) => !y.paid).map((y) => y.amt)),
        was = 4700,
        up = Math.round((tot / was - 1) * 100),
        nx = this.next1,
        live = s.plans.filter((x) => x.done < x.n),
        days = nx && Math.round((at(nx.m, nx.x.d) - at(0, 20)) / 864e5),
        log = s.all ? s.log : s.log.slice(0, 3);
      return this.page(
        `${this.top(`<span class="dy">${icon('calendar', 20)}Fri, 20 Feb</span>`)}<section class="hero"><p>Left to pay this month</p><p class="num">${rs(left)}<small>/ ${rs(tot)}</small></p><div class="meter" role="img" aria-label="${rs(tot - left)} of ${rs(tot)} paid"><i style="width:${((tot - left) / tot) * 100}%"></i></div><p class="mu gw">${up > 0 ? icon('growth', 22) + up + '% more than last month' : 'The same as last month'}</p></section>
        ${
          nx
            ? `<section class="nd" data-in><p class="zone"><i></i>Payment status <b>On track</b></p><div class="ndc">${icon('rupee', 40)}<span><b>${P[nx.x.p].s}</b><small>${days < 31 ? `in ${days} days, ` : ''}${day(nx.m, nx.x.d)}</small></span><strong>${rs(part(nx.x, nx.x.done))}</strong></div>${this.b('due', 'Pay now', 'pn', nx.x.id)}</section>`
            : '<section class="nd" data-in><p class="cd all">Nothing to pay. Every plan is finished.</p></section>'
        }
        <section class="scr"><div class="hr"><h2>Payback score</h2>${this.b('sheet', 'How it works', 'lk', 'score')}</div><ol aria-label="Score ${s.score} of 100">${[-3, -2, -1, 0, 1, 2, 3].map((d) => `<li class="${d ? '' : 'on'}">${s.score + d}${icon(d < 0 ? 'score-paid' : d ? 'score-next' : 'score-now', d ? 32 : 38)}</li>`).join('')}</ol><p>No hidden charges<i></i>No fee for paying early</p></section>
        <section class="pl"><h2>Active plans</h2>${live
          .map((x) => {
            const gone = sum(Array.from({ length: x.done }, (_, k) => part(x, k)));
            return this.b(
              'plan',
              `<span class="up">${this.thumb(x.p)}<span><b>${P[x.p].t}</b><span class="rw"><strong>${rs(part(x, x.done))}<small>/m</small></strong><small>${rs(x.total - gone)} left</small></span><span class="pb"><i style="width:${(gone / x.total) * 100}%"></i></span></span>${icon('chevron', 24)}</span><span class="dn1"><span>Next: <b>${rs(part(x, x.done))}</b></span><span>due ${day(x.m + x.done, x.d)}</span></span>`,
              'pc',
              x.id,
            );
          })
          .join('')}</section>
        <section class="hs"><div class="hr"><h2>History</h2>${s.log.length > 3 ? this.b('all', s.all ? 'Show less' : 'View all', 'lk') : ''}</div><ul>${log.map(([p, t, a, d]) => `<li>${icon('rupee', 40)}<span><b>${P[p].s}</b><small>${t}</small></span><span><b>${rs(a)}</b><small>${d}</small></span></li>`).join('')}</ul></section>`,
      );
    }
    p_plan(s) {
      const x = s.plans.find((y) => y.id === s.plan),
        left = sum(Array.from({ length: x.n - x.done }, (_, i) => part(x, x.done + i))),
        over = x.done >= x.n;
      return this.page(
        `<header class="tp">${this.b('tab', icon('back', 24), 'sq', 'repay', 'aria-label="Back"')}<h1>Your plan</h1><i></i></header><section class="cd br" data-in>${this.thumb(x.p)}<div><b>${P[x.p].t}</b><p>${over ? 'All paid' : `${rs(left)} left of ${rs(x.total)}`}</p></div></section>
        <section class="cd" data-in><div class="nx1">${ring(x.done / x.n, 58, `${x.done}/${x.n}`)}<span><small>${over ? 'Finished' : 'Next payment'}</small><b>${over ? 'Thank you' : `${rs(part(x, x.done))} on ${day(x.m + x.done, x.d)}`}</b></span></div><ol class="dts">${this.parts(
          x,
        )
          .map(
            (y) =>
              `<li class="${y.k < x.done ? 'ok' : y.k === x.done ? 'on' : ''}"><i>${y.k < x.done ? line(TICK, 13, 4) : ''}</i><span>${y.on}</span><b>${rs(y.amt)}</b></li>`,
          )
          .join('')}</ol></section>
        ${over ? '' : `<div class="two">${this.b('due', 'Pay the next one', 'big', x.id)}${x.n - x.done > 1 ? this.b('due', `Pay all ${rs(left)}`, 'big q', x.id + ':all') : ''}</div><p class="mu sm ce">Paying early costs nothing.</p>`}`,
      );
    }
    p_calendar(s) {
      const m = s.mon,
        d0 = at(m),
        l = this.month(m),
        tot = this.owed(m),
        len = at(m + 1, 0).getDate(),
        pad = (d0.getDay() + 6) % 7;
      return this.page(
        `${this.top('Calendar')}<section class="cd" data-in><div class="mn">${this.b('mon', icon('back', 24), 'sq', -1, `aria-label="Month before" ${m ? '' : 'disabled'}`)}<h2>${LONG[d0.getMonth()]} ${d0.getFullYear()}</h2>${this.b('mon', icon('back', 24), 'sq fl', 1, `aria-label="Month after" ${m < this.last1 ? '' : 'disabled'}`)}</div><ol class="cal" aria-hidden="true">${[...'MTWTFSS'].map((c) => `<li class="h">${c}</li>`).join('')}${'<li></li>'.repeat(pad)}${Array.from(
          { length: len },
          (_, i) => {
            const y = l.find((z) => z.x.d === i + 1);
            return `<li class="${y ? (y.paid ? 'pd' : 'du') : ''} ${!m && i === 19 ? 'td' : ''}"><span>${i + 1}</span></li>`;
          },
        ).join('')}</ol></section>
        <section class="cd" data-in><p class="mt"><b>${rs(tot)}</b> of your ${rs(s.safe)}</p><div class="pb"><i style="width:${Math.min(100, (tot / s.safe) * 100)}%"></i></div>${
          l.length
            ? `<ul class="du1">${l.map((y) => `<li>${this.thumb(y.x.p, 's')}<span><b>${P[y.x.p].s}</b><small>${day(m, y.x.d)}, payment ${y.k + 1} of ${y.x.n}</small></span><span><b>${rs(y.amt)}</b><small class="${y.paid ? 'gr' : ''}">${y.paid ? 'Paid' : 'Due'}</small></span></li>`).join('')}</ul>`
            : '<p class="mu">Nothing due this month.</p>'
        }</section>`,
      );
    }
    p_you(s) {
      return this.page(
        `${this.top('You')}<section class="cd" data-in><h2>What feels comfortable?</h2><p class="mu">The most you’d like to pay back in one month. You set it, not FastCred.</p>${this.dial(s)}<p class="mu sm ce">${rs(this.owed(0))} is already due in February.</p></section>
        <section class="cd rows" data-in><p><span>Limit left</span><b>${rs(this.left)} of ${rs(LIMIT)}</b></p><p><span>Payback score</span><b>${s.score} of 100</b></p><p><span>Identity</span><b class="gr">Checked</b></p></section>
        ${this.b('sheet', icon('info', 20) + 'How does FastCred work?', 'hw', 'how')}`,
      );
    }
    screen(s) {
      return this['p_' + s.scr](s);
    }
  }
  customElements.define('fastcred-app', FastcredApp);
  if (!document.querySelector('.solo'))
    protoDialog(
      'fastcred-app',
      'FastCred prototype',
      '<div class="pside"><p class="pcue" aria-live="polite"></p></div>',
    );
})();
