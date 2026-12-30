// The logbook on the Approach page: five jobs around design, each with something to try
{
  const at = (k) => $(`.jp[data-i="${k}"]`),
    tag = (t, x, c = '') => `<${t}${c ? ` class="${c}"` : ''}>${x}</${t}>`;
  at('ux').classList.add('op-j');

  // 1. Three calendars to open, or three times to offer
  {
    const p = at('pm'),
      box = p.querySelector('.pan'),
      res = p.querySelector('.res'),
      P = [
        ['Arjun', 'Recruiter', 'Connected', 1],
        ['Hiring manager', 'Uses another calendar', 'Not supported yet'],
        ['Guest interviewer', 'Works at another company', 'Needs their IT’s approval'],
      ];
    const go = stepper(p.querySelector('.steps'), ['Read their calendars', 'Suggest three times, as shipped'], (i) => {
      if (!i) {
        box.innerHTML = P.map(
          ([a, b]) => `<div><span>${a}<small>${b}</small></span><button type="button">Connect</button></div>`,
        ).join('');
        let n = 0;
        [...box.querySelectorAll('button')].forEach(
          (b, j) =>
            (b.onclick = () => {
              n++;
              b.disabled = true;
              b.textContent = P[j][2];
              if (P[j][3]) b.className = 'y';
              res.textContent =
                n < 3
                  ? 'Keep going. The whole panel has to be free.'
                  : 'One of three connected, and still no time for the interview.';
            }),
        );
        res.textContent = 'Connect all three calendars.';
      } else {
        box.innerHTML = `<div class="inv"><p>Arjun suggested three times for your interview.</p><div>${['Thu 11:00', 'Thu 16:00', 'Fri 10:30'].map((t) => `<button type="button">${t.replace(' ', '<br>')}</button>`).join('')}</div></div>`;
        [...box.querySelectorAll('button')].forEach(
          (b) =>
            (b.onclick = () => {
              box.querySelectorAll('button').forEach((x) => x.classList.toggle('y', x === b));
              res.textContent = `Booked for ${b.innerHTML.replace('<br>', ' at ')}. One invite, one tap.`;
            }),
        );
        res.textContent = 'Now you are the candidate. Pick a time.';
      }
    });
    scrollTabs([...p.querySelectorAll('.steps button')], go, p.querySelector('.jd'), { pass: true });
  }

  // 2. What it takes to host the files, against a link
  {
    const p = at('be'),
      bs = p.querySelector('.hnd'),
      ul = p.querySelector('.cst ul'),
      res = p.querySelector('.res'),
      K = [
        ['Design file', 'A viewer for design files'],
        ['Code', 'A code viewer'],
        ['Video', 'A player, and space for big files'],
        ['Slides', 'A slide viewer'],
      ];
    bs.innerHTML = K.map(([t]) => `<button type="button" aria-pressed="false">${t}</button>`).join('');
    const B = [...bs.children];
    const draw = () => {
      const on = K.filter((_, i) => B[i].getAttribute('aria-pressed') === 'true').map((k) => k[1]),
        want = on.length ? ['File storage', 'Versions', ...on] : [];
      [...ul.children].forEach((l) => {
        if (!want.includes(l.textContent)) l.remove();
      });
      want.forEach((t) => {
        if (![...ul.children].some((l) => l.textContent === t)) {
          const l = document.createElement('li');
          l.textContent = t;
          ul.append(l);
        }
      });
      res.textContent = on.length
        ? `${want.length} things to build on the left. Still two on the right.`
        : 'Nothing to build yet. What will Priya hand in?';
    };
    B.forEach(
      (b) =>
        (b.onclick = () => {
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
          draw();
        }),
    );
    draw();
    if (stillPage) B.forEach((b) => b.click());
    else
      demo(p.querySelector('.jd'), (t) => {
        const n = Math.min(4, (t / 1.1) | 0);
        B.forEach((b, i) => {
          if ((b.getAttribute('aria-pressed') === 'true') !== i < n) b.click();
        });
      });
  }

  // 3. How far a hiring product goes into courses
  {
    const p = at('biz'),
      box = p.querySelector('.far'),
      own = p.querySelector('.own'),
      res = p.querySelector('.res'),
      K = [
        ['Find it', ['A list of courses', 'A link to the partner']],
        ['Pay for it', ['Payments', 'Refunds', 'Invoices']],
        ['Take it', ['A video player', 'Progress tracking']],
        ['Pass it', ['Exams', 'Certificates']],
      ],
      T = [
        'As shipped. Learning sits next to hiring, and Approach stays a hiring product.',
        'Now somebody has to answer the emails about refunds.',
        'Now it is a learning platform with a job board attached.',
        'Now it is a different company.',
      ];
    box.innerHTML = K.map(([t]) => `<button type="button">${t}</button>`).join('');
    const B = [...box.children];
    const go = (i) => {
      box.classList.toggle('s0', !i);
      B.forEach((b, j) => {
        b.classList.toggle('in', j <= i);
        b.setAttribute('aria-pressed', i === j);
      });
      own.innerHTML = K.slice(0, i + 1)
        .flatMap(([, l], j) => l.map((x) => tag('li', x, j ? '' : 'fine')))
        .join('');
      res.textContent = T[i];
    };
    B.forEach((b, i) => (b.onclick = () => go(i)));
    go(0);
    demo(p.querySelector('.jd'), (t) => {
      const i = [1, 2, 3, 0][Math.min(3, (t / 1.5) | 0)],
        k = t < 1 ? 0 : i;
      if (B[k].getAttribute('aria-pressed') !== 'true') go(k);
    });
  }

  // 4. Two lists, or one day
  {
    const p = at('ia'),
      box = p.querySelector('.day'),
      res = p.querySelector('.res'),
      A = [
        ['10:30', 'Interview, Priya'],
        ['14:00', 'Panel call'],
        ['16:00', 'Interview, Rohan'],
      ],
      R = [
        ['12:00', 'Send task link'],
        ['15:00', 'Call the finance head'],
        ['17:30', 'Close the design job'],
      ],
      mk = (a, c) =>
        a.map(([t, x]) => {
          const s = document.createElement('span');
          s.className = c;
          s.innerHTML = `<b>${t}</b>${x}`;
          s.dataset.t = t;
          return s;
        });
    box.innerHTML = '<div><h4></h4></div><div><h4>Reminders</h4></div>';
    const [l, r] = box.children,
      a = mk(A, ''),
      b = mk(R, 'rm'),
      all = [...a, ...b];
    const go = stepper(p.querySelector('.steps'), ['Two tools', 'One day, as shipped'], (i) => {
      flip(all, () => {
        box.classList.toggle('one', i === 1);
        l.firstChild.textContent = i ? 'Schedule' : 'Appointments';
        if (i) [...all].sort((x, y) => (x.dataset.t < y.dataset.t ? -1 : 1)).forEach((s) => l.append(s));
        else {
          a.forEach((s) => l.append(s));
          b.forEach((s) => r.append(s));
        }
        b[1].classList.toggle('now', i === 1);
      });
      res.textContent = i
        ? 'Call the finance head. It sits right between the panel call and the interview.'
        : 'Look at both lists. The answer is in only one of them.';
    });
    scrollTabs([...p.querySelectorAll('.steps button')], go, p.querySelector('.jd'), { pass: true });
  }

  // 5. What each decision is standing on
  {
    const p = at('ux'),
      box = p.querySelector('.bas'),
      res = p.querySelector('.res'),
      K = [
        [
          'Several times in one invite',
          'A published study of an interview scheduler',
          'A real source, but it is someone else’s product.',
        ],
        [
          'Pay to unlock one contact',
          'Sessions with the Approach team',
          'People who know the business. Not the people who get the calls.',
        ],
        [
          'Reply from the status itself',
          'A look at five hiring platforms',
          'It shows a gap in the market. It doesn’t show that people want it filled.',
        ],
        [
          'The employer portal',
          'Tried by the client’s own recruiters',
          'The people who would really use it. This is the firmest ground on the list.',
        ],
        ['The applicant app', 'No candidate tried it before launch', 'This is the one I would check first.'],
      ];
    box.innerHTML = `<div>${K.map((k) => tag('button', k[0]).replace('<button', '<button type="button"')).join('')}</div><div>${K.map((k, i) => tag('span', k[1], i === 4 ? 'none' : '')).join('')}</div><svg aria-hidden="true"><path/></svg>`;
    const B = [...box.querySelectorAll('button')],
      S = [...box.querySelectorAll('span')],
      ph = box.querySelector('path');
    let cur = 0;
    const line = () => {
      const r = box.getBoundingClientRect(),
        a = B[cur].getBoundingClientRect(),
        b = S[cur].getBoundingClientRect();
      ph.setAttribute('d', `M${a.right - r.left + 4} ${a.top + a.height / 2 - r.top}H${b.left - r.left - 4}`);
      ph.style.strokeDasharray = cur === 4 ? '2 8' : '';
    };
    const go = (i) => {
      cur = i;
      B.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      S.forEach((s, j) => s.classList.toggle('on', i === j));
      res.textContent = K[i][2];
      line();
    };
    B.forEach((b, i) => (b.onclick = () => go(i)));
    go(0);
    new ResizeObserver(line).observe(box);
    demo(p.querySelector('.jd'), (t) => {
      const i = Math.min(4, (t / 1.9) | 0);
      if (i !== cur) go(i);
    });
  }
}
