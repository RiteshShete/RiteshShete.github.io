// Shared by the Lynx and Kestrel pages
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
function stepper(box, labels, show, start = 0) {
  box.innerHTML = labels.map((l) => `<button type="button">${l}</button>`).join('');
  const bs = [...box.children],
    go = (i) => {
      bs.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      show(i);
    };
  bs.forEach((b, i) => (b.onclick = () => go(i)));
  go(start);
  return go;
}
// People per group for a two-sided test of two proportions, 95% confidence, 80% power
function perGroup(a, b) {
  const m = (a + b) / 2;
  return Math.ceil(
    (1.96 * Math.sqrt(2 * m * (1 - m)) + 0.8416 * Math.sqrt(a * (1 - a) + b * (1 - b))) ** 2 / (a - b) ** 2,
  );
}
console.assert(perGroup(0.62, 0.72) === 346 && perGroup(0.3, 0.22) === 471, 'sample size formula');
function tests(ex) {
  $('#exps').innerHTML = ex
    .map(
      (e, i) =>
        `<article class="exp"><header><h3>Test ${i + 1}. ${e.t}</h3><span class="as">Not run yet</span><p><b>Hypothesis:</b> ${e.h}</p></header><div class="vs">${[e.a, e.b].map(([t, m]) => `<div class="vr"><b>${t}</b><div class="m">${m}</div></div>`).join('')}</div><dl>${[
          ['Method', e.how],
          ['Primary metric', e.m],
          ['Guardrail', e.g],
          ['Decision rule', e.r],
        ]
          .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`)
          .join(
            '',
          )}</dl><div class="plan">${e.plan.map(([a, b]) => `<div><span class="num">${a}</span>${b}</div>`).join('')}</div></article>`,
    )
    .join('');
}
function calculator(presets, perWeek, unit) {
  const [a, d, w] = $$('#calc input'),
    o = $$('#calc output'),
    out = () => {
      const A = +a.value,
        D = +d.value,
        B = A + D >= 99 ? A - D : A + D,
        n = perGroup(A / 100, B / 100),
        k = Math.ceil((2 * n) / w.value);
      o[0].textContent = A + '%';
      o[1].textContent = D + ' points';
      o[2].textContent = w.value;
      $('#cn').textContent = n.toLocaleString('en-IN');
      $('#cw').textContent =
        `${unit} in each group. About ${k} week${k > 1 ? 's' : ''}, to tell ${Math.min(A, B)}% from ${Math.max(A, B)}%.`;
    };
  w.value = perWeek;
  stepper(
    $('#calcB'),
    presets.map((p) => p[0]),
    (i) => {
      a.value = Math.min(...presets[i][1]);
      d.value = Math.abs(presets[i][1][1] - presets[i][1][0]);
      out();
    },
  );
  [a, d, w].forEach(
    (x) =>
      (x.oninput = () => {
        $$('#calcB button').forEach((b) => b.setAttribute('aria-pressed', false));
        out();
      }),
  );
}
// On a phone, wordy tables stack into labelled cards; tables of short values scroll sideways under a fixed first column
$$('.tw').forEach((w) => {
  const h = [...w.querySelectorAll('th')].map((t) => t.textContent),
    c = [...w.querySelectorAll('td')],
    short = h.length > 4;
  w.classList.add(short ? 'wide' : 'stack');
  c.forEach((d) => (d.dataset.l = h[d.cellIndex]));
  if (short) {
    w.tabIndex = 0;
    w.setAttribute('role', 'region');
    w.setAttribute('aria-label', `${h[0]} table, scrolls sideways`);
  }
});
const share = $('#share');
share.onclick = async () => {
  const u = new URL(share.dataset.url, location.href).href;
  try {
    await navigator.clipboard.writeText(u);
    share.textContent = 'Link copied';
  } catch {
    prompt('Copy this link', u);
  }
  setTimeout(() => (share.textContent = 'Copy prototype link'), 2000);
};
new IntersectionObserver(([e]) =>
  $('#dock').classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0),
).observe($('#use'));
const calmPage = matchMedia('(prefers-reduced-motion:reduce)').matches,
  gs = !calmPage && window.gsap;
// run once, the first time something is on screen
function seen(el, f, at = 0.3) {
  const io = new IntersectionObserver(
    (l) => {
      if (l.some((e) => e.isIntersecting)) {
        io.disconnect();
        f();
      }
    },
    { threshold: at },
  );
  io.observe(el);
}
if (gs)
  $$('[data-rise]').forEach((p) => {
    if (p.getBoundingClientRect().top < innerHeight) return;
    const k = [...p.children];
    gs.set(k, { y: 28, opacity: 0 });
    seen(
      p,
      () =>
        gs.to(k, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.07,
          clearProps: 'transform,opacity',
        }),
      0.12,
    );
  });
// position of the reader: index of the last section whose top has passed the bar, and how far through the page they are
function reader(secs, f) {
  let was = -1,
    tick = 0;
  const go = () => {
    tick = 0;
    let k = -1;
    secs.forEach((s, i) => {
      if (s.getBoundingClientRect().top < innerHeight * 0.45) k = i;
    });
    const s = secs[Math.max(k, 0)].getBoundingClientRect(),
      p = k < 0 ? 0 : Math.min(1, Math.max(0, (innerHeight * 0.45 - s.top) / s.height));
    f(k, p, k !== was);
    was = k;
  };
  addEventListener(
    'scroll',
    () => {
      if (!tick) tick = requestAnimationFrame(go);
    },
    { passive: true },
  );
  addEventListener('resize', go);
  go();
}
// every screen of the product as a small picture that opens the live one: [shot, name]
function screens(tag, list) {
  document.querySelector('#reports').innerHTML = list
    .map(
      ([k, t]) =>
        `<a href="prototype.html#${k}" data-proto data-shot="${k}"><${tag} wide shot="${k}" aria-hidden="true"></${tag}><span>${t}</span></a>`,
    )
    .join('');
}
