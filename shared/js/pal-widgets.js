// Pal on an iPhone, live: <pal-lock> is the lock screen, and <pal-today>, <pal-mood>, <pal-workout> and <pal-capture> are widgets.
// They share one sample day, so a task ticked on the lock screen is ticked in the widget too.
// <pal-lock bare> fills its parent (the prototype), <pal-lock card> is only the clock and the reminder, <pal-lock note> shows a visitor's note.
(() => {
  const DIR = SITE + 'playground/pal/images/',
    quiet = matchMedia('(prefers-reduced-motion:reduce)'),
    NOTES = 'Send the design notes',
    SPARE = ['Book the train', 'Order running shoes', 'Renew the domain'],
    day = {
      tasks: [[NOTES], ['Fix the login error'], ['Call the bank'], ['Water the plants', true]].map(([t, done]) => ({
        t,
        done: !!done,
      })),
    },
    tell = () => document.dispatchEvent(new Event('pal-day')),
    add = (t) => (day.tasks.unshift({ t, done: false }), tell()),
    svg = (d, s = 22, w = 1.9) =>
      `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,
    solid = (d, s) =>
      `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor" aria-hidden="true">${d}</svg>`,
    TICK = '<path d="M6 12.5l4 4 8-9"/>',
    CROSS = '<path d="M7 7l10 10M17 7L7 17"/>',
    ring = (q, s = 46, w = 5) =>
      `<svg class="ring" viewBox="0 0 46 46" width="${s}" height="${s}" fill="none" stroke-width="${w}" aria-hidden="true"><circle cx="23" cy="23" r="20" stroke="#e3e3e8"/><circle class="v" cx="23" cy="23" r="20" stroke="#55b82e" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - q * 100}" transform="rotate(-90 23 23)"/></svg>`,
    MOOD = [
      ['Very low', '#ff9b73', 'M-7 4q7-9 14 0'],
      ['Low', '#b9a2ef', 'M-7 3q7-5 14 0'],
      ['Okay', '#7aaeff', 'M-7 1h14'],
      ['Good', '#ffcb47', 'M-7-1q7 6 14 0'],
      ['Great', '#74e096', 'M-7-2q7 11 14 0'],
    ],
    ENERGY = ['Drained', 'Low', 'Steady', 'Good', 'High'],
    face = (i, s = 46) =>
      `<svg class="face" viewBox="-23 -23 46 46" width="${s}" height="${s}" aria-hidden="true"><circle r="19" fill="${MOOD[i][1]}" style="filter:blur(3px)"/><path d="${MOOD[i][2]}" fill="none" stroke="#1b1b1f" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    b = (a, html, c = '', v = '', x = '') =>
      `<button type="button" data-a="${a}" data-v="${v}" class="${c}" ${x}>${html}</button>`;

  class Piece extends HTMLElement {
    size = [364, 170];
    connectedCallback() {
      document.addEventListener('pal-day', (this.on ??= () => this.draw?.()));
      if (this.w) return this.draw?.();
      this.attachShadow({ mode: 'open' }).innerHTML =
        `<link rel="stylesheet" href="${SITE}shared/css/pal-widgets.css"><style>:host(:not([bare])){aspect-ratio:${this.size.join('/')}}</style><div class="w ${this.localName.slice(4)}" style="visibility:hidden"></div>`;
      this.w = this.shadowRoot.lastElementChild;
      this.w.style.width = this.size[0] + 'px';
      this.w.style.height = this.hasAttribute('bare') ? '100%' : this.size[1] + 'px';
      this.shadowRoot.firstElementChild.onload = () => (this.w.style.visibility = '');
      this.w.innerHTML = this.html();
      this.w.onclick = (e) => {
        const t = e.target.closest('[data-a]');
        if (t) this[t.dataset.a](t.dataset.v, t);
      };
      new ResizeObserver(() => (this.w.style.transform = `scale(${this.clientWidth / this.size[0]})`)).observe(this);
      this.draw?.();
    }
    disconnectedCallback() {
      document.removeEventListener('pal-day', this.on);
      clearInterval(this.beat);
    }
    q(s) {
      return this.w.querySelector(s);
    }
    move(s, frames, o) {
      const e = this.q(s);
      if (e && !quiet.matches) return e.animate(frames, { duration: 450, easing: 'cubic-bezier(.2,.9,.3,1.2)', ...o });
    }
    // swaps the content and keeps the keyboard where it was
    put(html, s = '.w') {
      const had = this.shadowRoot.activeElement,
        box = s === '.w' ? this.w : this.q(s);
      box.innerHTML = html;
      if (had) box.querySelector('input,[data-a]')?.focus({ preventScroll: true });
    }
  }

  const TRACK = [
      ['Slow morning', 'Focus mix', 200, '#ffb36b,#d9576b 55%,#40245c'],
      ['Rain on the window', 'Focus mix', 184, '#9fd3e6,#4a7fa8 50%,#152c46'],
      ['The long way home', 'Evening mix', 231, '#ffd98a,#7e9a5b 50%,#20382f'],
    ],
    mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`,
    FIRST = 10 * 60 + 45;
  class Lock extends Piece {
    at = FIRST;
    song = 0;
    sec = 0;
    connectedCallback() {
      this.own = this.hasAttribute('bare') || this.hasAttribute('note');
      this.size = this.hasAttribute('card') ? [390, 330] : [390, 844];
      super.connectedCallback();
    }
    html() {
      return `<p class="dt">Wednesday, December 30</p><b class="ck"></b><div class="stk"><div class="gl ply"><i class="art"></i><div class="nm"><b></b><span></span></div><i class="eq" aria-hidden="true"><u></u><u></u><u></u><u></u></i><div class="bar"><span></span><i><u></u></i><span></span></div><div class="ctl">${b('skip', solid('<path d="M11.5 5.5v13L2 12zM22 5.5v13L12.5 12z"/>', 32), '', -1, 'aria-label="Previous song"')}${b('play', '', 'pp')}${b('skip', solid('<path d="M12.5 5.5v13L22 12zM2 5.5v13L11.5 12z"/>', 32), '', 1, 'aria-label="Next song"')}</div></div><div class="nch"><b>Notification Center</b>${b('clear', '', 'x')}</div><div class="gl ntf" aria-live="polite"></div></div>${b('torch', solid('<path d="M7 2h10v3H7zM7 6.5h10l-2.5 4V21a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V10.5zM12 12a1.2 1.2 0 1 0 0 2.4A1.2 1.2 0 0 0 12 12" fill-rule="evenodd"/>', 24), 'tor', '', 'aria-label="Torch" aria-pressed="false"')}${b('snap', solid('<path fill-rule="evenodd" d="M8.5 4h7l1.5 2.5H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h3zM12 8.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4m0 1.8a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8"/>', 24), 'cam', '', 'aria-label="Camera"')}<i class="beam"></i><i class="flash"></i><i class="hb"></i><i class="isl"></i>`;
    }
    get done() {
      return this.own ? !!this.fin : !!day.tasks.find((t) => t.t === NOTES)?.done;
    }
    draw() {
      const live = this.hasAttribute('note'),
        [t, by, len, art] = TRACK[this.song];
      if (live) this.time();
      else this.q('.ck').textContent = this.clock(this.at);
      this.q('.art').style.background = `radial-gradient(circle at 50% 78%,${art})`;
      this.q('.nm b').textContent = t;
      this.q('.nm span').textContent = by;
      this.q('.pp').innerHTML = this.playing
        ? solid('<path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/>', 38)
        : solid('<path d="M6 3.5v17a.8.8 0 0 0 1.2.7l13.6-8.5a.8.8 0 0 0 0-1.4L7.2 2.8a.8.8 0 0 0-1.2.7"/>', 38);
      this.q('.pp').setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
      this.q('.ply').classList.toggle('on', !!this.playing);
      const [a, z] = this.w.querySelectorAll('.bar span');
      a.textContent = mmss(this.sec);
      z.textContent = '-' + mmss(len - this.sec);
      this.q('.bar u').style.width = (this.sec / len) * 100 + '%';
      const c = this.q('.x');
      c.innerHTML = this.gone ? 'Show again' : svg(CROSS, 18, 2.4);
      c.setAttribute('aria-label', this.gone ? 'Show the notification again' : 'Clear the notification');
      this.q('.stk').classList.toggle('gone', !!this.gone);
      const n = this.gone ? '' : live ? this.said() : this.card();
      if (n !== this.was) this.q('.ntf').innerHTML = this.was = n;
    }
    clock(m) {
      return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
    }
    card() {
      const due = this.at === FIRST ? 'Due today at 11:00' : 'Was due at 11:00',
        nx = this.hasAttribute('next') ? ' nx' : '';
      return `<img src="${DIR}logo.svg" width="38" height="38" alt="Pal"><div><header><b class="${this.done ? 'cut' : ''}">${NOTES}</b><span>now</span></header><p>${this.done ? 'Done. The app never opened.' : due}</p></div><div class="do">${
        this.done
          ? b('again', 'Start again', 'k')
          : b('finish', svg(TICK, 18, 2.6) + 'Complete', 'k' + nx) +
            (this.at + 60 < 24 * 60 ? b('snooze', 'Snooze 1 hour') : '')
      }</div>`;
    }
    // what the reminder did, for the page around it
    say(d) {
      this.dispatchEvent(new CustomEvent('pal', { bubbles: true, composed: true, detail: d }));
    }
    finish(v, t, on = true) {
      this.fin = on;
      const n = day.tasks.find((x) => x.t === NOTES);
      if (n && !this.own) n.done = on;
      this.own ? this.draw() : tell();
      this.move('.ntf', [{ transform: 'scale(.96)' }, { transform: 'none' }]);
      this.q('.ntf [data-a]')?.focus({ preventScroll: true });
      this.say(on ? 'done' : 'again');
    }
    again() {
      this.at = FIRST;
      this.finish('', null, false);
    }
    snooze() {
      const from = this.at,
        t0 = performance.now();
      this.at += 60;
      this.draw();
      this.q('.ntf [data-a]')?.focus({ preventScroll: true });
      this.say('snooze');
      if (quiet.matches) return;
      const roll = (t) => {
        const k = Math.min(1, (t - t0) / 800);
        this.q('.ck').textContent = this.clock(
          k < 1 ? Math.round(from + (this.at - from) * k * k * (3 - 2 * k)) : this.at,
        );
        if (k < 1) requestAnimationFrame(roll);
      };
      requestAnimationFrame(roll);
      this.move(
        '.ntf',
        [
          { transform: 'translateY(-60px)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        {
          delay: 700,
          fill: 'backwards',
        },
      );
    }
    clear() {
      this.gone = !this.gone;
      this.draw();
    }
    play() {
      this.playing = !this.playing;
      clearInterval(this.beat);
      if (this.playing)
        this.beat = setInterval(() => (++this.sec >= TRACK[this.song][2] ? this.skip('', 0) : this.draw()), 1000);
      this.draw();
    }
    skip(v) {
      this.song = (this.song + (v === '-1' ? 2 : 1)) % 3;
      this.sec = 0;
      this.draw();
    }
    torch(v, t) {
      t.setAttribute('aria-pressed', this.w.classList.toggle('lit'));
    }
    snap() {
      this.move('.flash', [{ opacity: 0.95 }, { opacity: 0 }], { easing: 'ease-out' });
    }
    // the visitor's note, on Ritesh's own time
    time() {
      const d = new Date(),
        z = { timeZone: 'Asia/Kolkata' };
      this.q('.ck').textContent = d.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', ...z });
      this.q('.dt').textContent = d.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        ...z,
      });
      this.tick ??= setInterval(() => this.isConnected && this.time(), 5000);
    }
    said() {
      const e = document.createElement('i'),
        safe = (t) => ((e.textContent = t), e.innerHTML);
      return `<img src="${DIR}logo.svg" width="38" height="38" alt="Pal"><div><header><b>${safe(this.by || 'Pal')}</b><span>now</span></header><p>${safe(this.words || 'Your note will show up here.')}</p></div>`;
    }
    note(by, words, land) {
      [this.by, this.words, this.gone] = [by, words, false];
      this.draw();
      if (!land) return;
      this.move(
        '.ntf',
        [
          { transform: 'translateY(-360px) scale(.9)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        {
          duration: 800,
        },
      );
    }
  }

  class Today extends Piece {
    html() {
      return `<div class="lf"><b>Good morning</b><span>Wed 30 Dec</span><div class="bt"><span class="pr"></span>${b('more', svg('<path d="M12 5v14M5 12h14"/>', 24, 2.2), 'ad', '', 'aria-label="Add a sample task"')}</div></div><ul class="pn"></ul>`;
    }
    draw() {
      const n = day.tasks.length,
        d = day.tasks.filter((t) => t.done).length,
        v = this.q('.v');
      if (v) {
        v.setAttribute('stroke-dashoffset', 100 - (d / n) * 100);
        this.q('.pr b').textContent = `${d}/${n}`;
      } else this.q('.pr').innerHTML = `${ring(d / n)}<b>${d}/${n}</b>`;
      const f = this.shadowRoot.activeElement?.dataset.v,
        e = document.createElement('i');
      this.q('.pn').innerHTML = day.tasks
        .slice(0, 3)
        .map((t, i) => {
          e.textContent = t.t;
          return `<li>${b('tick', `<i>${t.done ? svg(TICK, 16, 3) : ''}</i><span>${e.innerHTML}</span>`, t.done ? 'ok' : '', i, `aria-pressed="${t.done}"`)}</li>`;
        })
        .join('');
      if (f) this.q(`.pn [data-v="${f}"]`)?.focus({ preventScroll: true });
      this.q('.ad').disabled = !SPARE.length;
    }
    tick(i) {
      day.tasks[i].done = !day.tasks[i].done;
      tell();
      this.move(`.pn li:nth-child(${+i + 1}) i`, [{ transform: 'scale(.6)' }, { transform: 'none' }]);
    }
    more() {
      add(SPARE.shift());
      this.move('.pn li', [
        { transform: 'translateY(-30px)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ]);
    }
  }

  class Mood extends Piece {
    html() {
      return this.view();
    }
    view() {
      const row = (n, l, f) =>
        `<ul class="fc">${l.map((t, i) => `<li>${b(n, `${f(i)}<span>${t}</span>`, '', i)}</li>`).join('')}</ul>`;
      if (this.e != null)
        return `<div class="sv">${face(this.m, 86)}<div><b>Mood: ${MOOD[this.m][0].toLowerCase()}</b><p class="en">${ring((+this.e + 1) / 5, 22, 7)} Energy: ${ENERGY[this.e].toLowerCase()}</p><p class="sm">Saved on this phone, nowhere else.</p></div>${b('redo', 'Change', 'pill')}</div>`;
      return this.m != null
        ? `<header><b>And your energy?</b><span>2 of 2</span></header>${row('energy', ENERGY, (i) => ring((i + 1) / 5, 42))}`
        : `<header><b>How are you feeling?</b><span>Not checked in</span></header>${row(
            'mood',
            MOOD.map((m) => m[0]),
            (i) => face(i, 50),
          )}`;
    }
    next() {
      this.put(this.view());
      this.w.style.background = this.m == null ? '' : `linear-gradient(160deg,${MOOD[this.m][1]}66,#fff 62%),#fff`;
      this.move('.fc,.sv', [
        { transform: 'translateX(26px)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ]);
    }
    mood(i) {
      this.m = i;
      this.next();
    }
    energy(i) {
      this.e = i;
      this.next();
    }
    redo() {
      this.m = this.e = null;
      this.next();
    }
  }

  class Workout extends Piece {
    st = 0; // 0 planned, 1 running, 2 done
    html() {
      const s = this.st,
        t = ['Today, 6:00 PM', 'Set 1 of 4', 'Done for today'][s];
      return `<div class="lf"><b>Workout</b><span>${t}</span><strong class="tm">${s === 1 ? '0:00' : s ? '' : '<small>Usually 40 min</small>'}</strong>${b('go', [solid('<path d="M7 4.5v15l12-7.5z"/>', 18) + 'Start', 'Finish', 'Undo'][s], 'pill' + (s > 1 ? ' q' : ''))}</div><div class="pn wk"><ul>${[
        ...'MTWTFSS',
      ]
        .map((d, i) => {
          const ok = !i || (i === 2 && s > 1);
          return `<li class="${ok ? 'ok' : i === 2 ? 'now' : i === 4 ? 'pl' : ''}"><span>${d}</span><i>${ok ? svg(TICK, 15, 3) : [28, 29, 30, 31, 1, 2, 3][i]}</i></li>`;
        })
        .join('')}</ul><p>${s > 1 ? 2 : 1} of 3 planned days done</p></div>`;
    }
    go() {
      this.st = (this.st + 1) % 3;
      clearInterval(this.beat);
      this.put(this.html());
      let n = 0;
      if (this.st === 1) this.beat = setInterval(() => (this.q('.tm').textContent = mmss(++n)), 1000);
      if (this.st === 2) this.move('li:nth-child(3) i', [{ transform: 'scale(.3)' }, { transform: 'none' }]);
    }
  }

  class Capture extends Piece {
    size = [364, 84];
    html() {
      return `${b('hear', 'Tap to speak<i class="wv"><u></u><u></u><u></u><u></u><u></u></i>', 'mic')}${b('type', svg('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'), 'rd', '', 'aria-label="Add a task"')}${b('link', svg('<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 1 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 1 0 11 18.7l1-1"/>'), 'rd', '', 'aria-label="Save the link I copied"')}${b('ask', svg('<path d="M4 5h16v11H9l-5 4z"/>'), 'rd', '', 'aria-label="Ask what’s next"')}`;
    }
    show(h) {
      clearTimeout(this.wait);
      this.put(h);
      this.w.firstElementChild?.animate(quiet.matches ? [] : [{ opacity: 0 }, { opacity: 1 }], 250);
    }
    hear() {
      this.show(
        `<p class="ls" role="status"><i class="wv go"><u></u><u></u><u></u><u></u><u></u></i>Listening…</p>${b('home', svg(CROSS), 'rd', '', 'aria-label="Stop"')}`,
      );
      this.wait = setTimeout(() => this.isConnected && this.check('Call Aarav at five'), 1700);
    }
    check(t) {
      this.heard = t;
      this.show(
        `<p class="ls" role="status"><span><small>I heard</small>${t}</span></p>${b('keep', 'Add', 'pill')}${b('home', svg(CROSS), 'rd', '', 'aria-label="Don’t add it"')}`,
      );
    }
    keep() {
      add(this.heard);
      this.tellMe('Added to today');
    }
    type() {
      this.show(
        `<form><input maxlength="28" required placeholder="A task for today" aria-label="A task for today"><button class="pill">Add</button></form>${b('home', svg(CROSS), 'rd', '', 'aria-label="Cancel"')}`,
      );
      this.q('form').onsubmit = (e) => {
        e.preventDefault();
        const t = this.q('input').value.trim();
        if (!t) return;
        add(t);
        this.tellMe('Added to today');
      };
    }
    link() {
      this.tellMe('Link saved. Pal sums it up later');
    }
    ask() {
      const n = day.tasks.find((t) => !t.done);
      const e = document.createElement('i');
      e.textContent = n ? 'Next: ' + n.t : 'Nothing left for today';
      this.tellMe(e.innerHTML);
    }
    tellMe(t) {
      this.show(
        `<p class="ls" role="status"><i class="ti">${svg(TICK, 18, 3)}</i>${t}</p>${b('home', 'OK', 'pill q')}`,
      );
    }
    home() {
      this.show(this.html());
    }
  }
  Object.entries({ lock: Lock, today: Today, mood: Mood, workout: Workout, capture: Capture }).forEach(([k, c]) =>
    customElements.define('pal-' + k, c),
  );
  window.PAL = { MOOD, ENERGY, face, ring, svg, solid, TICK, CROSS };
})();
