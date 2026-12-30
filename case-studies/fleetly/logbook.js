// The logbook on the Fleetly page: five doubts, each with something to try
{
  const at = (k) => $(`.tn[data-i="${k}"]`),
    part = (p) => (s) => p.querySelector(s);
  // the bubbles arrive when a doubt scrolls into view
  if (!stillPage)
    $$('.tn').forEach((p) => {
      if (p.getBoundingClientRect().top < innerHeight) return;
      p.classList.add('wait');
      const io = new IntersectionObserver(
        (l) => {
          if (l.some((e) => e.isIntersecting)) {
            io.disconnect();
            p.classList.remove('wait');
          }
        },
        { rootMargin: '0px 0px -22% 0px' },
      );
      io.observe(p);
    });

  // 1. The same question, written or tapped. Any key writes the next letter, so the count is always fair
  {
    const q = part(at('type')),
      Q = 'How much fuel did GJ08AU0000 use in December?',
      msg = q('.msg'),
      kb = q('.kb'),
      one = q('.ask1'),
      res = q('.res');
    let n = 0,
      done = false;
    kb.innerHTML =
      ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
        .map((r) => `<div>${[...r].map((k) => `<button type="button">${k}</button>`).join('')}</div>`)
        .join('') + '<div><button type="button" class="sp" aria-label="Space">space</button></div>';
    const ks = [...kb.querySelectorAll('button')],
      draw = () => {
        msg.innerHTML = n ? `<b>${Q.slice(0, n)}</b>${Q.slice(n)}` : Q;
      },
      say = (t) => {
        res.textContent = t;
      };
    const start = () => {
      n = 0;
      done = false;
      draw();
      say(`This one takes ${Q.length} taps to write.`);
    };
    ks.forEach(
      (k) =>
        (k.onclick = () => {
          if (done) start();
          n++;
          draw();
          if (n >= Q.length) {
            done = true;
            say(`Sent, after ${n} taps. Now imagine that in a yard, in the sun.`);
          } else say(`${n} ${n === 1 ? 'tap' : 'taps'}, ${Q.length - n} to go.`);
        }),
    );
    one.onclick = () => {
      const was = n;
      done = true;
      n = 0;
      draw();
      say(
        was && was < Q.length
          ? `846 litres. One tap, and you had already spent ${was} on the keyboard.`
          : `846 litres, in one tap. Writing it takes ${Q.length}.`,
      );
    };
    start();
    invite(at('type').querySelector('.at'));
    demo(kb, (t) => {
      const i = Math.min(18, (t * 5) | 0);
      if (i !== n && i <= 18) {
        n = i;
        draw();
        ks.forEach((k) => k.classList.toggle('hit', n > 0 && k.textContent === Q[n - 1]?.toLowerCase()));
        say(`${n} taps so far, ${Q.length - n} to go.`);
      }
    });
    ['pointerenter', 'focusin', 'pointerdown'].forEach((e) =>
      kb.addEventListener(e, () => ks.forEach((k) => k.classList.remove('hit'))),
    );
  }

  // 2. A wrong answer sounds exactly like a right one until the rows are open
  {
    const p = at('true'),
      q = part(p),
      box = q('.two'),
      res = q('.res'),
      A = [
        ['GJ08AU0000 used 212 litres last week.', [60, 72, 80], 212],
        ['GJ11BK0000 used 198 litres last week.', [51, 49, 68], 198],
      ];
    box.innerHTML = A.map(([t, r, s]) => {
      const sum = r.reduce((a, b) => a + b);
      return `<button type="button" class="${sum === s ? 'good' : 'bad'}">${t}<span class="src"><span><span>${['Mon', 'Wed', 'Fri'].map((d, i) => `<span>${d} ${r[i]} L</span>`).join('')}<u>= ${sum} L</u></span></span></span></button>`;
    }).join('');
    const bs = [...box.children],
      open = (i) => {
        box.classList.add('open');
        bs.forEach((b, j) => b.classList.toggle('sel', i === j));
        res.textContent =
          i === 1
            ? 'Right, but it was a guess until the rows opened. They add up to 168, not 198.'
            : i === 0
              ? 'That one is true. The other one’s rows add up to 168, not 198. Without the rows, you couldn’t have known.'
              : 'With the rows open, it is easy. The second answer’s rows add up to 168, not 198.';
      };
    res.textContent = 'Both sound sure. Which one is wrong?';
    bs.forEach((b, i) => (b.onclick = () => open(i)));
    if (stillPage) open(-1);
  }

  // 3. One second to look at a chart, and one second to read a line
  {
    const p = at('glance'),
      q = part(p),
      box = q('.glc'),
      pk = q('.pk'),
      res = q('.res'),
      [c, l] = p.querySelectorAll('.steps button'),
      K = [
        ['GJ02', 41],
        ['GJ05', 38],
        ['GJ08', 44],
        ['GJ11', 25],
        ['GJ14', 40],
        ['GJ17', 35],
        ['GJ21', 43],
        ['GJ23', 37],
      ],
      O = ['GJ05', 'GJ08', 'GJ11', 'GJ17'];
    let was = '',
      t = 0,
      right = {};
    const CH = `<svg viewBox="0 0 440 158" role="img" aria-label="Bar chart of fuel economy for eight trucks">${K.map(([n, v], i) => `<rect x="${16 + i * 53}" y="${128 - v * 2.5}" width="32" height="${v * 2.5}" fill="#8f7bf7"/><text x="${32 + i * 53}" y="148" font-size="15" text-anchor="middle" fill="#444">${n}</text>`).join('')}</svg>`,
      LN = '<strong>GJ11 is 34% below the fleet average this week.</strong>';
    pk.innerHTML = O.map((o) => `<button type="button" disabled>${o}</button>`).join('');
    const bs = [...pk.children],
      idle = (t) => {
        box.textContent = t;
      };
    const show = (k) => {
      clearTimeout(t);
      was = k;
      [c, l].forEach((b) => b.setAttribute('aria-pressed', (b === c) === (k === 'chart')));
      bs.forEach((b) => {
        b.disabled = true;
        b.className = '';
      });
      box.innerHTML = k === 'chart' ? CH : LN;
      res.textContent = 'Look.';
      t = setTimeout(() => {
        idle('Time’s up. Which truck needs help?');
        bs.forEach((b) => (b.disabled = false));
        res.textContent = 'Pick one.';
      }, 1000);
    };
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          const ok = b.textContent === 'GJ11';
          right[was] = ok;
          b.className = ok ? 'ok' : 'no';
          bs.forEach((x) => (x.disabled = true));
          box.innerHTML = was === 'chart' ? CH : LN;
          res.textContent =
            was === 'chart'
              ? ok
                ? 'Right, it was GJ11. You had to search for it. Now try the line.'
                : 'It was GJ11. One second isn’t long to compare eight bars. Now try the line.'
              : ok
                ? right.chart === false
                  ? 'Right this time. Same second, same truck, one sentence.'
                  : 'Right. Nothing to compare, just a name.'
                : 'It was GJ11. The line said so, so have another look.';
        }),
    );
    c.onclick = () => show('chart');
    l.onclick = () => show('line');
    idle('Ready when you are.');
    res.textContent = 'Start with the chart, then try the line.';
    if (stillPage) {
      box.innerHTML = LN;
    }
    invite(p.querySelector('.at'));
  }

  // 4. One wrong word costs two taps, not a new question
  {
    const p = at('fix'),
      q = part(p),
      box = q('.cv'),
      res = q('.res'),
      F = { GJ08AU0000: 846, GJ11BK0000: 792, GJ14CX0000: 704 };
    let v = 'GJ08AU0000',
      taps = 0;
    box.innerHTML =
      '<p class="q">How much fuel did <button type="button" class="nudge" aria-expanded="false"></button> use in December?</p><div class="op" role="group" aria-label="Choose a vehicle" hidden></div><p class="a" aria-live="polite"></p>';
    const w = box.querySelector('.q button'),
      op = box.querySelector('.op'),
      a = box.querySelector('.a'),
      open = (o) => {
        op.hidden = !o;
        w.setAttribute('aria-expanded', o);
      };
    const draw = () => {
      w.textContent = v;
      a.innerHTML = `<b>${v}</b> used ${F[v]} litres.`;
      a.classList.toggle('ok', v === 'GJ11BK0000');
      op.innerHTML = Object.keys(F)
        .map((k) => `<button type="button">${k}</button>`)
        .join('');
      [...op.children].forEach(
        (b) =>
          (b.onclick = () => {
            taps++;
            v = b.textContent;
            open(false);
            draw();
            w.focus({ preventScroll: true });
            res.textContent =
              v === 'GJ11BK0000'
                ? `Fixed in ${taps} taps. The rest of the question stayed as you wrote it.`
                : v === 'GJ08AU0000'
                  ? 'Still the wrong truck. You meant GJ11.'
                  : 'Not that one either. You meant GJ11.';
            if (v === 'GJ11BK0000') taps = 0;
          }),
      );
    };
    w.onclick = () => {
      taps++;
      open(op.hidden);
    };
    draw();
    res.textContent = 'The answer is right, but it’s about the wrong truck.';
    invite(p.querySelector('.at'));
  }

  // 5. What the feed can say with one, two or three areas picked
  {
    const p = at('three'),
      q = part(p),
      fa = q('.fa'),
      fd = q('.fd'),
      res = q('.res'),
      A = [
        ['Vehicle health', '7 vehicles turned critical'],
        ['Fuel', 'GJ11 is down 34%'],
        ['Safety', '11 services overdue'],
        ['Driving', '2 harsh-braking events'],
        ['Utilisation', 'Idling is up 12%'],
        ['Location', '5 geofence exits'],
      ];
    fa.innerHTML = A.map(([t]) => `<button type="button" aria-pressed="false">${t}</button>`).join('');
    const bs = [...fa.children];
    const draw = () => {
      const k = A.filter((_, i) => bs[i].getAttribute('aria-pressed') === 'true'),
        n = k.length;
      k.forEach(([, c]) => {
        if (![...fd.children].some((s) => s.textContent === c)) {
          const s = document.createElement('span');
          s.textContent = c;
          fd.append(s);
        }
      });
      [...fd.children].forEach((s) => {
        if (!k.some((x) => x[1] === s.textContent)) s.remove();
      });
      res.textContent =
        [
          'No areas picked, so the feed has nothing to say.',
          'One card. That is a thin morning briefing, but you got it after one tap.',
          'Two cards. As shipped, you still couldn’t open the feed.',
          'Three cards, and the feed opens. Were three taps too many before seeing anything?',
        ][Math.min(n, 3)] + (n > 3 ? ` You picked ${n}, so maybe not.` : '');
    };
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
          draw();
        }),
    );
    draw();
    if (stillPage) bs.slice(0, 3).forEach((b) => b.click());
    else
      demo(p.querySelector('.at'), (t) => {
        const n = Math.min(3, (t / 1.3) | 0);
        bs.slice(0, 3).forEach((b, i) => {
          if ((b.getAttribute('aria-pressed') === 'true') !== i < n) b.click();
        });
      });
  }
}
