// Shared by the Lynx and Kestrel prototypes: a clickable screen that also works as a still mock.
// <lynx-app shot="under"> is a still. <lynx-app> is live. Narrow hosts get the phone layout unless they ask for "wide".
const calm = matchMedia('(prefers-reduced-motion:reduce)'),
  G = () => !calm.matches && window.gsap;
const act = (a, html, c = '', v = '', x = '') =>
  `<button type="button" data-a="${a}" data-v="${v}" class="${c}" ${x}>${html}</button>`;
class AppBase extends HTMLElement {
  // how wide the screen is drawn before it is scaled to fit
  get base() {
    return 1200;
  }
  // the same for the phone layout
  get slim() {
    return 390;
  }
  connectedCallback() {
    if (this.r) return;
    this.still = this.hasAttribute('shot');
    this.r = this.attachShadow({ mode: 'open' });
    this.r.innerHTML = `<link rel="stylesheet" href="${this.css}"><div class="dev" style="visibility:hidden"><div class="app"><div class="live"></div><div class="gh" inert aria-hidden="true"></div></div></div>`;
    [this.d, this.l, this.gh] = ['.dev', '.live', '.gh'].map((q) => this.r.querySelector(q));
    const fit = () => {
      const w = this.clientWidth;
      if (!w) return;
      const n = !this.hasAttribute('wide') && w < 620,
        ch = n !== this.n;
      this.n = n;
      this.classList.toggle('narrow', n);
      this.d.classList.toggle('n', n);
      this.d.style.transform = `scale(${w / (n ? this.slim : this.base)})`;
      if (ch && this.s) this.view();
    };
    this.r.querySelector('link').onload = () => {
      this.d.style.visibility = '';
      if (this.still) this.view(); // now the open tab can be scrolled into sight
    };
    this.s = this.fresh();
    new ResizeObserver(fit).observe(this);
    fit();
    if (this.still) {
      this.inert = true;
      this.setAttribute('role', 'img');
      Object.assign(this.s, this.shots[this.getAttribute('shot')]);
      return this.view();
    }
    this.l.onclick = (e) => {
      const b = e.target.closest('[data-a]');
      this.l.classList.remove('hint');
      if (b) {
        if (!b.disabled) this.do(b.dataset.a, b.dataset.v);
      } else {
        void this.l.offsetWidth;
        this.l.classList.add('hint');
        setTimeout(() => this.l.classList.remove('hint'), 800);
      }
    };
    this.l.onpointerdown = (e) => {
      const b = e.target.closest('button[data-a]:not([disabled])');
      if (b && G())
        G().fromTo(b, { scale: 0.96 }, { scale: 1, duration: 0.35, ease: 'back.out(3)', clearProps: 'scale' });
    };
    const id = location.hash.slice(1);
    if (this.hasAttribute('start') && this.shots[id]) Object.assign(this.s, structuredClone(this.shots[id]));
    this.view();
  }
  restart() {
    this.run = (this.run || 0) + 1;
    this.s = this.fresh();
    this.view();
  }
  // timers belong to one run, so a restart cancels whatever is still waiting
  later(ms, f) {
    const n = this.run;
    setTimeout(() => {
      if (n === this.run) {
        f();
        this.view();
      }
    }, ms);
  }
  do(a, v) {
    this.acts[a].call(this, this.s, v);
    this.view(a, v);
  }
  view(a, v) {
    const s = this.s,
      l = this.l,
      from = this.was,
      go = from && from !== s.scr,
      g = !this.still && G(),
      f = this.r.activeElement,
      key = f && [f.dataset.a, f.dataset.v],
      top = {};
    l.querySelectorAll('[data-k]').forEach((e) => (top[e.dataset.k] = [e.scrollTop, e.scrollLeft]));
    const had = !!l.querySelector('[role=dialog]');
    if (g && go) {
      g.killTweensOf([l, this.gh]);
      this.gh.replaceChildren(...l.childNodes);
      this.gh.querySelectorAll('[data-k]').forEach((e) => ([e.scrollTop, e.scrollLeft] = top[e.dataset.k]));
    }
    l.innerHTML = this.screen(s);
    if (!go)
      l.querySelectorAll('[data-k]').forEach((e) => {
        const p = top[e.dataset.k];
        if (p) [e.scrollTop, e.scrollLeft] = p;
      });
    const tb = l.querySelector('[data-k=tabs]'),
      on = tb?.querySelector('.on');
    if (on) tb.scrollLeft = Math.max(0, on.offsetLeft - tb.offsetLeft - 70);
    if (key) {
      const t =
        [...l.querySelectorAll('[data-a]')].find((e) => e.dataset.a === key[0] && e.dataset.v === key[1]) ||
        l.querySelector('[role=dialog] button,h2[tabindex]');
      t?.focus({ preventScroll: true });
    }
    if (!this.still) this.setAttribute('aria-label', `${this.title} prototype, ${this.names[s.scr] || s.scr} screen`);
    this.was = s.scr;
    if (!g || (!from && !a)) return;
    const o = this.order,
      back = o.indexOf(s.scr) < o.indexOf(from) ? -1 : 1;
    if (go && this.swap) this.swap(g, back, from);
    else if (go) {
      g.fromTo(
        this.gh,
        { x: 0, opacity: 1 },
        {
          x: -24 * back,
          opacity: 0,
          duration: 0.22,
          ease: 'power1.in',
          onComplete: () => {
            this.gh.replaceChildren();
            g.set(this.gh, { clearProps: 'all' });
          },
        },
      );
      g.fromTo(
        l,
        { x: 36 * back, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, ease: 'expo.out', clearProps: 'all' },
      );
      const k = l.querySelectorAll('[data-in]');
      if (k.length)
        g.from(k, {
          y: 18,
          opacity: 0,
          duration: 0.5,
          ease: 'power3.out',
          stagger: { amount: 0.3 },
          delay: 0.06,
          clearProps: 'transform,opacity',
        });
    }
    const d = l.querySelector('[role=dialog]');
    if (d && !had)
      (g.from(d, {
        y: this.n ? 300 : 26,
        opacity: 0,
        duration: 0.45,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      }),
        g.from(l.querySelector('.scrim'), { opacity: 0, duration: 0.25 }));
    this.motion?.(g, (q) => [...l.querySelectorAll(q)], a, v, go);
  }
}
// Opens the live app over the page, growing out of whatever was clicked. Any element with data-proto opens it.
function protoDialog(tag, label, more = '') {
  const dlg = document.createElement('dialog');
  dlg.className = 'proto';
  dlg.setAttribute('aria-label', label);
  dlg.innerHTML = `<${tag} role="group"></${tag}>${more}<div class="proto-c"><button type="button" class="btn" data-c="re">Restart</button><button type="button" class="btn" data-c="x" aria-label="Close the prototype"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div>`;
  let from;
  const app = dlg.firstChild;
  const grow = (back) =>
    new Promise((done) => {
      const o = app.getBoundingClientRect(),
        f = from?.getBoundingClientRect(),
        g = G();
      if (!g || !f?.width) return done();
      g.killTweensOf(app);
      const small = {
          x: f.x + f.width / 2 - o.x - o.width / 2,
          y: f.y + f.height / 2 - o.y - o.height / 2,
          scale: Math.min(1, f.width / o.width),
          opacity: 0,
        },
        big = { x: 0, y: 0, scale: 1, opacity: 1 };
      g.fromTo(app, back ? big : small, {
        ...(back ? small : big),
        duration: back ? 0.28 : 0.7,
        ease: back ? 'power3.in' : 'expo.out',
        onComplete: () => {
          g.set(app, { clearProps: 'all' });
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
    // a story may still be open underneath
    if (!document.querySelector('dialog[open]')) document.documentElement.style.overflow = '';
    from?.focus({ preventScroll: true });
  };
  dlg.oncancel = (e) => {
    e.preventDefault();
    shut();
  };
  dlg.onclick = (e) => {
    const c = e.target.closest('[data-c]')?.dataset.c;
    if (c === 're') app.restart();
    else if (c === 'x' || e.target === dlg) shut();
    else if (c) app.do(c);
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-proto]');
    // two prototypes on one page: data-proto="sellbook" opens only sellbook-app
    if (!b || (b.dataset.proto && b.dataset.proto + '-app' !== tag)) return;
    e.preventDefault();
    if (!dlg.isConnected) document.body.append(dlg);
    const sh = app.shots[b.dataset.shot];
    if (sh) {
      app.restart();
      Object.assign(app.s, structuredClone(sh));
      app.view();
    }
    from = b;
    dlg.showModal();
    document.documentElement.style.overflow = 'hidden';
    grow();
  });
}

// On a prototype's own page, the buttons beside it carry the same names as the ones in the dialog.
{
  const app = document.querySelector('.solo>[start]');
  if (app)
    document.addEventListener('click', (e) => {
      const c = e.target.closest('button[data-c]')?.dataset.c;
      if (c === 're') app.restart();
      else if (c) app.do(c);
    });
}
