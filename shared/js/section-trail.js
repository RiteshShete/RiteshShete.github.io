// Section trail for phones and tablets. Uses the page's own menu names if it has them, otherwise the section headings.
{
  const menu = [...document.querySelectorAll('nav[aria-label="Case study sections"] a')];
  const items = menu.length
    ? menu.map((a) => [a.hash.slice(1), a.textContent])
    : [...document.querySelectorAll('main section[id]')].map((s) => [
        s.id,
        s.querySelector('h2').textContent.split(/:|,| of /)[0],
      ]);
  if (document.getElementById('out')) items.push(['out', 'Results']);
  const secs = items.map(([id]) => document.getElementById(id)),
    nav = document.createElement('nav');
  nav.className = 'trail';
  nav.setAttribute('aria-label', 'Jump to a section');
  nav.style.setProperty('--g', items.length > 12 ? '6px' : '9px');
  nav.innerHTML = `<button type="button" class="trail-b" aria-expanded="false" aria-controls="trail-l"><span>${'<i></i>'.repeat(items.length)}</span></button><ul class="trail-l" id="trail-l"><li><a class="up" href="#top">Back to top</a></li>${items.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul>`;
  document.body.append(nav);
  const btn = nav.firstChild,
    list = nav.lastChild,
    ticks = [...btn.querySelectorAll('i')],
    links = [...list.querySelectorAll('a:not(.up)')];
  let now = -1,
    wait = 0;
  const open = (o) => {
    nav.classList.toggle('open', o);
    btn.setAttribute('aria-expanded', o);
    if (o) {
      const a = links[Math.max(now, 0)];
      list.scrollTop = a.offsetTop - list.clientHeight / 2;
    }
  };
  const read = () => {
    wait = 0;
    let k = -1;
    secs.forEach((s, i) => {
      if (s.getBoundingClientRect().top < innerHeight * 0.25) k = i;
    });
    nav.classList.toggle('on', k >= 0);
    if (k < 0) open(false);
    if (k === now) return;
    now = k;
    ticks.forEach((t, i) => t.classList.toggle('now', i === k));
    links.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    btn.setAttribute('aria-label', `Sections. You are in ${items[Math.max(k, 0)][1]}`);
  };
  btn.onclick = () => open(!nav.classList.contains('open'));
  list.onclick = (e) => {
    if (e.target.closest('a')) open(false);
  };
  document.addEventListener('pointerdown', (e) => {
    if (!nav.contains(e.target)) open(false);
  });
  nav.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !nav.contains(e.relatedTarget)) open(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      open(false);
      btn.focus();
    }
  });
  addEventListener(
    'scroll',
    () => {
      wait ||= requestAnimationFrame(read);
    },
    { passive: true },
  );
  addEventListener('resize', read);
  read();
}
