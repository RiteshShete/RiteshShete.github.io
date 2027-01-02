// Helpers for the playground, and the sheet that opens a story
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  still = matchMedia('(prefers-reduced-motion:reduce)').matches,
  gs = !still && window.gsap;
// stories: one sheet, opened by a button or by a link such as playground/index.html#dreamvault
{
  const d = $('#st'),
    K = Object.keys(STORY);
  let from;
  const show = (k) => {
    const s = STORY[k],
      nx = K[(K.indexOf(k) + 1) % K.length];
    d.innerHTML = `<div class="story"><div class="story-t"><b>${s.t}</b><div><button type="button" data-n="${nx}">Next: ${STORY[nx].t}</button><button type="button" data-x aria-label="Close the story">Close</button></div></div><h2 id="stH">${s.h}</h2><p class="sub">${s.p}</p><div class="meta">${s.m.map(([a, b]) => `<div><span>${a}</span>${b}</div>`).join('')}</div>${s.b}</div>`;
    d.scrollTop = 0;
    history.replaceState(null, '', '#' + k);
    if (gs)
      gs.from(d.querySelectorAll('.story>*:not(.story-t)'), {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'all',
      });
  };
  const open = (k) => {
    show(k);
    if (!d.open) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
      if (gs) gs.from(d, { y: innerHeight * 0.5, duration: 0.55, ease: 'expo.out', clearProps: 'transform' });
    }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-s]');
    if (b) {
      from = b;
      open(b.dataset.s);
    }
  });
  d.onclick = (e) => {
    const n = e.target.closest('[data-n]');
    if (n) {
      show(n.dataset.n);
      d.querySelector('[data-n]').focus({ preventScroll: true });
    }
    if (e.target.closest('[data-x]') || e.target === d) d.close();
  };
  d.onclose = () => {
    document.documentElement.style.overflow = '';
    history.replaceState(null, '', location.pathname + location.search);
    from?.focus({ preventScroll: true });
  };
  const h = () => {
    const k = location.hash.slice(1);
    if (STORY[k]) open(k);
    // a link to a piece without a story goes to its card
    else if (k) document.getElementById('t-' + k)?.scrollIntoView();
  };
  addEventListener('hashchange', h);
  h();
}
