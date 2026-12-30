// The table: tap an object to go to it, or drag it out of the way. Positions are in the HTML, in table units (see table.css).
{
  const table = $('#table'),
    things = $$('.ob'),
    units = () => table.offsetWidth / (innerWidth > 760 ? 1440 : 390);
  let top = 10,
    dragged = false;
  $('.ob .pad').innerHTML = pad(8);

  things.forEach((el) => {
    let from = null,
      at = { x: 0, y: 0 };
    const put = (x, y) => {
      at = { x, y };
      el.style.setProperty('--dx', x);
      el.style.setProperty('--dy', y);
    };
    el.reset = () => put(0, 0);
    el.addEventListener('dragstart', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => {
      dragged = false;
      if (!e.button) from = { x: e.clientX, y: e.clientY, at };
    });
    addEventListener('pointermove', (e) => {
      if (!from) return;
      const dx = e.clientX - from.x,
        dy = e.clientY - from.y;
      if (!dragged && Math.hypot(dx, dy) < 7) return;
      if (!dragged) {
        dragged = true;
        el.classList.add('up');
        el.style.zIndex = ++top;
      }
      put(from.at.x + dx / units(), from.at.y + dy / units());
    });
    const drop = () => {
      if (!from) return;
      from = null;
      el.classList.remove('up');
      // forget the drag once its click has passed, so the next key press counts
      setTimeout(() => (dragged = false));
      // nothing can fall off the table
      const t = table.getBoundingClientRect(),
        r = el.getBoundingClientRect(),
        u = units(),
        keep = 60;
      const x = Math.max(t.left + keep - r.right, 0) + Math.min(t.right - keep - r.left, 0);
      const y = Math.max(t.top + keep - r.bottom, 0) + Math.min(t.bottom - keep - r.top, 0);
      if (x || y) put(at.x + x / u, at.y + y / u);
    };
    addEventListener('pointerup', drop);
    addEventListener('pointercancel', drop);
    el.addEventListener('click', (e) => {
      if (dragged) return e.preventDefault();
      // the filter may have hidden the toy this leads to
      if (el.hash && $(el.hash)?.hidden) $('.flt button').click();
    });
  });

  $('#tidy').onclick = (e) => {
    const tidy = table.classList.toggle('tidy');
    e.target.textContent = tidy ? 'Mess it up' : 'Tidy up';
    things.forEach((el) => el.reset());
  };
  addEventListener('resize', () => things.forEach((el) => el.reset()));
  if (gs && !location.hash)
    gs.from(things, {
      y: -innerHeight * 0.5,
      opacity: 0,
      duration: 0.7,
      stagger: 0.05,
      ease: 'back.out(1.1)',
      clearProps: 'transform,opacity',
    });
}
