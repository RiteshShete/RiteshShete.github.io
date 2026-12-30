// Scroll-driven parts shared by the three case studies. Pages call these only when motion is allowed.
function onScroll(go) {
  let t = 0;
  addEventListener(
    'scroll',
    () => {
      t ||= requestAnimationFrame(() => {
        t = 0;
        go();
      });
    },
    { passive: true },
  );
  addEventListener('resize', go);
  go();
}
const clamp01 = (x) => Math.min(1, Math.max(0, x));
// f(0..1) while the top of el travels from one height of the screen to another
function scrub(el, f, from = 0.85, to = 0.4) {
  onScroll(() => {
    const h = innerHeight;
    f(clamp01((from * h - el.getBoundingClientRect().top) / ((from - to) * h)));
  });
}
// a sentence that lights up word by word as it is read
function litUp(el) {
  const tw = document.createTreeWalker(el, 4),
    t = [];
  while (tw.nextNode()) t.push(tw.currentNode);
  t.forEach((n) =>
    n.replaceWith(
      ...n.data.split(/(\s+)/).map((w) => {
        if (!w.trim()) return w;
        const s = document.createElement('span');
        s.className = 'w';
        s.textContent = w;
        return s;
      }),
    ),
  );
  const w = [...el.querySelectorAll('.w')];
  scrub(
    el,
    (p) => w.forEach((s, i) => (s.style.opacity = 0.2 + 0.8 * clamp01((p * (w.length + 4) - i) / 4))),
    0.88,
    0.42,
  );
}
// a pinned scene: marks the current step and calls show(position 0..steps, step)
function drill(el, steps, show) {
  const n = steps.length;
  el.style.setProperty('--n', n);
  el.classList.add('go');
  let was = -1;
  onScroll(() => {
    const r = el.getBoundingClientRect(),
      h = innerHeight,
      span = r.height - h,
      p = span > 0 ? clamp01(-r.top / span) : 0,
      i = Math.min(n - 1, (p * n) | 0);
    el.style.setProperty('--p', p);
    el.style.setProperty('--k', clamp01(r.top / h));
    if (i !== was) {
      was = i;
      steps.forEach((s, j) => {
        s.classList.toggle('at', i === j);
        s.classList.toggle('past', j < i);
      });
    }
    show(p * n, i);
  });
}

// ---- tabs that turn while you scroll, sliders that move, and cues for the parts you can play with ----
const stillPage = matchMedia('(prefers-reduced-motion:reduce)').matches;
// bs: the buttons, go(i): shows one, pin: the block that stays on screen while its tabs turn.
// If the block is too tall to stay put, or pass is set, the tabs turn as it goes by, until someone clicks one.
function scrollTabs(bs, go, pin, { step = 0.3, pass = false, above = false } = {}) {
  if (stillPage || bs.length < 2) return;
  const n = bs.length,
    box = bs[0].parentNode;
  let at = Math.max(
      0,
      bs.findIndex((b) => b.getAttribute('aria-pressed') === 'true'),
    ),
    own = false,
    lock = 0,
    fit = false,
    W = 0,
    H = 0,
    top = 0,
    h = 0,
    wrap;
  const turn = (i) => {
    if (i === at) return;
    at = i;
    go(i);
    if (box.scrollWidth > box.clientWidth + 4) box.scrollLeft = bs[i].offsetLeft - box.offsetLeft - 60;
  };
  if (!pass) {
    wrap = document.createElement('div');
    wrap.className = 'sw';
    pin.before(wrap);
    wrap.append(pin);
    pin.classList.add('sp');
    const tip = document.createElement('p');
    tip.className = 'sh';
    tip.setAttribute('aria-hidden', 'true');
    tip.innerHTML = '<i></i>Keep scrolling, or tap one';
    above ? box.before(tip) : box.after(tip);
  }
  const size = (force) => {
    if (pass) return;
    if (!force && innerWidth === W && Math.abs(innerHeight - H) < 130) return;
    W = innerWidth;
    H = innerHeight;
    wrap.classList.add('fit');
    pin.style.minHeight = '';
    h = 0;
    const was = at;
    for (let i = 0; i < n; i++) {
      go(i);
      h = Math.max(h, pin.offsetHeight);
    }
    go(was);
    const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sb')) || 0,
      room = H - bar;
    fit = h <= room;
    wrap.classList.toggle('fit', fit);
    wrap.style.height = fit ? h + n * step * H + 'px' : '';
    pin.style.minHeight = fit ? h + 'px' : '';
    top = bar + (room - h) / 2;
    pin.style.top = fit ? top + 'px' : '';
  };
  const span = () => n * step * H;
  const read = () => {
    if (performance.now() < lock) return;
    if (fit) {
      const p = clamp01((top - wrap.getBoundingClientRect().top) / span()),
        i = Math.min(n - 1, (p * n) | 0);
      box.style.setProperty('--f', clamp01(p * n - i));
      turn(i);
    } else if (!own) {
      const r = pin.getBoundingClientRect(),
        v = innerHeight,
        p = clamp01((v * 0.5 - r.top) / Math.max(r.height - v * 0.2, v * 0.4));
      turn(Math.min(n - 1, (p * n) | 0));
    }
  };
  bs.forEach((b, i) =>
    b.addEventListener('click', () => {
      at = i;
      if (!fit) {
        own = true;
        return;
      }
      const y = wrap.getBoundingClientRect().top,
        on = y <= top + 1 && y >= top - span() - 1;
      if (!on) {
        lock = performance.now() + 900;
        setTimeout(read, 920);
      }
      scrollTo({ top: scrollY + y - top + ((i + 0.5) / n) * span(), behavior: on ? 'instant' : 'smooth' });
    }),
  );
  size(true);
  onScroll(() => {
    size();
    read();
  });
  document.fonts?.ready.then(() => {
    size(true);
    read();
  });
}
// a slider that moves by itself as it goes by, until someone takes hold of it
function sweep(input, el, from, to) {
  if (stillPage) return;
  let own = false;
  ['pointerdown', 'keydown'].forEach((e) => input.addEventListener(e, () => (own = true)));
  scrub(
    el,
    (p) => {
      if (own) return;
      const v = String(Math.round(from + (to - from) * p));
      if (input.value !== v) {
        input.value = v;
        input.oninput?.({ target: input });
      }
    },
    0.6,
    0.12,
  );
}
// .fresh pulses the thing to press until the block has been used once
function invite(...els) {
  els.forEach((el) => {
    el.classList.add('fresh');
    const done = () => el.classList.remove('fresh');
    ['click', 'input', 'keydown'].forEach((e) => el.addEventListener(e, done));
  });
}
// plays a small demo on el while it is on screen, until a pointer or a key arrives
function demo(el, f) {
  if (stillPage) return;
  let run = false,
    own = false,
    t0 = 0;
  const tick = (t) => {
    if (!run || own) return;
    t0 ||= t;
    f((t - t0) / 1000);
    requestAnimationFrame(tick);
  };
  ['pointermove', 'pointerdown', 'focusin'].forEach((e) => el.addEventListener(e, () => (own = true)));
  new IntersectionObserver(
    ([e]) => {
      const was = run;
      run = e.isIntersecting;
      if (run && !was && !own) requestAnimationFrame(tick);
    },
    { threshold: 0.35 },
  ).observe(el);
}
// moves els smoothly from where they are to where change() puts them
function flip(els, change) {
  const a = els.map((e) => e.getBoundingClientRect());
  change();
  if (stillPage) return;
  els.forEach((e, i) => {
    const b = e.getBoundingClientRect(),
      x = a[i].left - b.left,
      y = a[i].top - b.top;
    if (a[i].width && b.width && (x || y))
      e.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], {
        duration: 560,
        easing: 'cubic-bezier(.3,.8,.3,1)',
      });
  });
}
// the cover on a timed game: nothing starts until Start is pressed
const cover = (t, p) =>
  `<div class="gcov"><b>${t}</b><span>${p}</span><button type="button" class="btn k" data-start>Start the clock</button></div>`;
// the docked prototype button steps aside for the 60-second cards and the walkthrough, which has its own
// the three opening cards have their own heights. Each leaves the stack at the same moment, so their labels stay together
{
  const c = [...document.querySelectorAll('.bf-c')],
    set = () =>
      c.slice(0, -1).forEach((e, i) => {
        const x = (c.length - 1 - i) * c[0].firstElementChild.offsetHeight + c.at(-1).offsetHeight - e.offsetHeight;
        e.style.marginBottom = x + 'px';
        c[i + 1].style.marginTop = 28 - x + 'px';
      });
  if (c.length) {
    const o = new ResizeObserver(set);
    c.forEach((e) => o.observe(e));
  }
}
{
  const d = document.getElementById('dock');
  let n = new Set();
  if (d)
    document.querySelectorAll('.bf-d,#hw').forEach((el) =>
      new IntersectionObserver(([e]) => {
        e.isIntersecting ? n.add(el) : n.delete(el);
        d.classList.toggle('aside', n.size > 0);
      }).observe(el),
    );
}
