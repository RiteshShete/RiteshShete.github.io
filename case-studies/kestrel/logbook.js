// The logbook on the Kestrel page: ideas that were argued over, each with a small demo
{
  const at = (k) => $(`.rq-c[data-i="${k}"]`),
    cards = $$('.rq-c,.sml li'),
    ln = $$('.rq-l a');
  // the register marks the record being read
  reader(cards, (k, p, ch) => {
    if (ch) ln.forEach((a, i) => a.classList.toggle('on', i === k));
  });

  // 1. Every shop arranges its own numbers, then one shared layout, then a builder for a few roles
  {
    const p = at('build'),
      box = p.querySelector('.bds'),
      res = p.querySelector('.res'),
      M = { a: 'Adherence', w: 'Queue', s: 'Short parts', c: 'Scans', d: 'Drops', g: 'Ageing' },
      ALL = 'awscdg';
    const S = [
      ['Frame', '88% 42 3 98% 1 2d', 'wdcasg', 'Night shift'],
      ['Paint', '61% 57 7 96% 4 3d', 'gcswda', 'Waiting on parts'],
      ['Trim', '93% 38 2 99% 0 1d', 'swcgd', 'Line 2 only'],
      ['Chassis', '90% 44 3 97% 1 2d', 'dasgcw', 'Morning check'],
    ];
    box.innerHTML = S.map(
      ([n, v], i) =>
        `<button type="button" class="${i === 1 ? 'low' : ''}"><h4>${n}</h4><small></small><span class="ts">${[...ALL].map((k, j) => `<span data-k="${k}">${M[k]}<b>${v.split(' ')[j]}</b></span>`).join('')}</span></button>`,
    ).join('');
    const bd = [...box.children],
      ts = [...box.querySelectorAll('[data-k]')];
    // today: a bookmark turns a report into a KPI, and Edit lets you move or delete it
    box.insertAdjacentHTML(
      'beforeend',
      `<div class="own"><div class="own-h"><h4>The plant head’s dashboard</h4><button type="button" class="edt" aria-pressed="false">Edit</button></div><div class="ov"></div><p>Bookmark a report to put it on the dashboard:</p><div class="pk" role="group" aria-label="Bookmark a report">${[...ALL].map((k) => `<button type="button" data-p="${k}"><svg width="12" height="16" viewBox="0 0 12 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M1.500 1.500h9v13L6 11l-4.500 3.500z"/></svg>${M[k]}</button>`).join('')}</div></div>`,
    );
    const ov = box.querySelector('.ov'),
      edt = box.querySelector('.edt'),
      tile = {};
    let mine = ['d', 'g'];
    // the shop that is worst on a number: the lowest for adherence and scans, the highest for the rest
    const worst = (k) => {
      const v = S.map((s) => s[1].split(' ')[ALL.indexOf(k)]),
        n = v.map(parseFloat),
        low = 'ac'.includes(k),
        w = n.indexOf(Math[low ? 'min' : 'max'](...n));
      return [v[w], S[w][0], low ? 'Lowest' : 'Highest'];
    };
    [...ALL].forEach((k) => {
      const [v, shop, how] = worst(k),
        d = (tile[k] = document.createElement('div'));
      d.innerHTML = `<span>${M[k]}</span><b>${v}</b><em>${how}: ${shop}</em><button type="button" aria-label="Delete ${M[k]}">×</button>`;
      d.dataset.q = k;
      d.role = 'group';
      d.ariaLabel = `${M[k]}. The arrow keys move it while you edit`;
      d.querySelector('button').onclick = () => {
        mine = mine.filter((q) => q !== k);
        put();
        edt.focus();
        res.textContent = `${M[k]} is off the dashboard. The report itself is still there.`;
      };
    });
    const put = () => {
      flip(
        mine.map((k) => tile[k]).filter((e) => e.isConnected),
        () => {
          ov.replaceChildren(...mine.map((k) => tile[k]));
          mine.forEach((k) => (tile[k].style.translate = ''));
        },
      );
      box.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', mine.includes(b.dataset.p)));
    };
    box.querySelectorAll('[data-p]').forEach(
      (b) =>
        (b.onclick = () => {
          const k = b.dataset.p,
            [v, shop, how] = worst(k);
          if (mine.includes(k)) return (tile[k].querySelector('button').onclick(), b.focus());
          mine.push(k);
          put();
          res.textContent = `${M[k]} is a KPI on the dashboard now. ${shop} is the ${how.toLowerCase()}, at ${v}.`;
        }),
    );
    sortCards(ov, (keys) => {
      mine = keys;
      put();
      res.textContent = `${mine.map((k) => M[k]).join(', ')}. That is the order now.`;
    });
    edt.onclick = () => {
      const on = ov.classList.toggle('ed');
      Object.values(tile).forEach((d) => (d.tabIndex = on ? 0 : -1));
      edt.setAttribute('aria-pressed', on);
      edt.textContent = on ? 'Done' : 'Edit';
      res.textContent = on
        ? `${matchMedia('(pointer: coarse)').matches ? 'Hold a card, then drag it' : 'Drag a card anywhere'}. The others make room, and the cross deletes it.`
        : 'Done. Everyone else still sees the shared layout.';
    };
    put();
    const go = stepper(p.querySelector('.steps'), ['The ask', 'Version one', 'Today'], (i) => {
      flip(ts, () => {
        box.classList.toggle('mine', i === 2);
        box.classList.toggle('one', i === 1);
        bd.forEach((b, j) => {
          b.classList.remove('hit');
          b.querySelector('small').textContent = i ? `Saved: ${S[j][3]}` : 'Own layout';
          b.querySelectorAll('[data-k]').forEach((t) => {
            const o = (i ? ALL : S[j][2]).indexOf(t.dataset.k);
            t.classList.toggle('off', o < 0);
            t.style.order = o;
          });
        });
      });
      res.textContent = [
        'Which shop is furthest behind on adherence? Tap it.',
        'Same corner, every time: Paint is at 61%. Each shop opened on its own saved filter.',
        'You are the plant head now. Bookmark the Adherence report to put it on your dashboard.',
      ][i];
    });
    const tabs = [...p.querySelectorAll('.steps button')];
    bd.forEach(
      (b, i) =>
        (b.onclick = () => {
          if (box.classList.contains('one')) {
            res.textContent =
              i === 1
                ? 'Yes, and this time you only had to look in one corner.'
                : 'Look in the top left corner. Paint is the lowest.';
            return;
          }
          tabs[0].click();
          b.classList.add('hit');
          res.textContent =
            i === 1
              ? 'Yes, Paint. But you read four different screens to find it, and Trim had left the number out.'
              : i === 2
                ? 'Trim left adherence off its dashboard, so nobody can say. It isn’t the answer.'
                : 'Not that one. Every shop put the number somewhere else, so keep looking.';
        }),
    );
    scrollTabs(tabs, go, p.querySelector('.bch'), { pass: true });
  }

  // 2. Notes in people's own words, then the same nine trucks with a cause from a list
  {
    const p = at('notes'),
      box = p.querySelector('.nts'),
      res = p.querySelector('.res'),
      gs2 = p.querySelector('.gss');
    const C = ['Short of a part', 'Sent for rework', 'Machine down'],
      N = [
        ['Not recd from vendor', 0],
        ['Door gap, sent back', 1],
        ['Pending since morning', 0],
        ['No clips', 0],
        ['Booth 2 not working', 2],
        ['Told stores twice', 0],
        ['Same as yesterday', 0],
        ['Paint run, redo', 1],
        ['Part short, vendor informed', 0],
      ];
    box.innerHTML = C.map((c, i) => `<div><h4><b>${N.filter((n) => n[1] === i).length}</b>${c}</h4></div>`).join('');
    const cols = [...box.children],
      el = N.map(([t]) => {
        const s = document.createElement('span');
        s.textContent = t;
        return s;
      });
    let sum = false;
    const put = (i) => {
      if (!sum && i) box.style.setProperty('--h', box.offsetHeight + 'px');
      sum = i === 1;
      flip(el, () => {
        box.classList.toggle('sum', sum);
        el.forEach((s, j) => {
          s.textContent = sum ? C[N[j][1]] : N[j][0];
          (sum ? cols[N[j][1]] : box).append(s);
        });
      });
      res.textContent = sum
        ? 'Count again. This time there is nothing to read.'
        : 'Read the nine notes, then pick a number.';
    };
    const go = stepper(p.querySelector('.steps'), ['In their own words', 'With a fixed list, as shipped'], put),
      tabs = [...p.querySelectorAll('.steps button')];
    gs2.querySelectorAll('button').forEach(
      (b) =>
        (b.onclick = () => {
          if (sum) {
            res.textContent =
              b.textContent === '6'
                ? 'Six. No guessing, and the next shift would count the same.'
                : 'Look at the tallest column.';
            return;
          }
          tabs[0].click();
          res.textContent =
            (b.textContent === '6'
              ? 'It is six, and you had to guess at two of them. '
              : `You counted ${b.textContent}. It is six. `) +
            '“Pending since morning” and “Same as yesterday” never say what for.';
        }),
    );
    scrollTabs(tabs, go, p.querySelector('.bch'), { pass: true });
  }

  // 3. How wide a forecast is when there is no history. An illustration, not real data
  {
    const p = at('predict'),
      box = p.querySelector('.fan'),
      inp = box.querySelector('input'),
      out = box.querySelector('output'),
      res = p.querySelector('.res'),
      small = innerWidth < 760,
      X = (d) => 50 + d * (small ? 22 : 46),
      MID = 9;
    if (small) box.querySelector('svg').setAttribute('viewBox', '0 0 390 236');
    box.querySelector('svg').innerHTML =
      `<path class="bn" fill="#cbbdf8"/><path d="M${X(0)} 40L${X(MID)} 190" stroke="#6d4aff" stroke-width="4" stroke-linecap="round"/><path d="M50 20V190H${X(14) + 12}" fill="none" stroke="#1b1436" stroke-width="2"/><path class="wd" stroke="#d92d20" stroke-width="10" stroke-linecap="round"/><g font-size="17" fill="#4c4568" font-family="Lexend"><text x="62" y="34">Parts in stock</text>${(small ? [0, 6, 12] : [0, 3, 6, 9, 12]).map((d) => `<text x="${X(d)}" y="220" text-anchor="middle">${d ? 'Day ' + d : 'Today'}</text>`).join('')}</g>`;
    const bn = box.querySelector('.bn'),
      wd = box.querySelector('.wd'),
      sg = p.querySelector('.sug');
    inp.oninput = () => {
      const m = +inp.value,
        s = 8 * Math.pow(1 - m / 12, 1.4) + 0.6,
        a = Math.max(1, MID - s),
        z = MID + s,
        lost = z > 14;
      const e = Math.min(z, 14),
        y = z > 14 ? 190 - (150 * (z - 14)) / z : 190;
      bn.setAttribute('d', `M${X(0)} 40L${X(a)} 190H${X(e)}V${y}Z`);
      wd.setAttribute('d', `M${X(a)} 190H${X(e)}`);
      out.textContent = m + (m === 1 ? ' month' : ' months');
      const A = Math.round(a),
        Z = Math.round(z);
      const ok = !lost && Z - A <= 3;
      sg.classList.toggle('on', ok);
      sg.firstElementChild.textContent = ok ? 'Kestrel suggests' : 'No suggestion yet';
      sg.lastElementChild.textContent = ok
        ? `Front axles run short between day ${A} and day ${Z}. Move 40 from the central store before day ${A}.`
        : 'Not enough history to say anything useful.';
      res.textContent = lost
        ? `You run out some time after day ${A}, or maybe not at all. Nobody can plan a shift on that.`
        : Z - A > 3
          ? `You run out between day ${A} and day ${Z}. Closer, and still a guess.`
          : `You run out between day ${A} and day ${Z}. Now a shop could act on it.`;
    };
    inp.oninput();
    sweep(inp, p.querySelector('.bch'), 0, 12);
  }

  // 4. The same number on two screens while the plant moves on
  {
    const p = at('push'),
      bt = p.querySelector('.btn'),
      n = [...p.querySelectorAll('.age .num')],
      bg = p.querySelector('.age .sta'),
      em = p.querySelectorAll('.age em'),
      res = p.querySelector('.res'),
      V = [92, 92, 91, 90, 88, 87, 84, 82, 79, 76, 72, 69, 66, 63, 61];
    let m = 0,
      t = 0,
      cut = false;
    const draw = () => {
      n[0].textContent = V[m] + '%';
      n[0].classList.toggle('bad', V[m] < 80);
      [n[1], n[2]].forEach((x) => (x.textContent = (cut ? 92 : V[m]) + '%'));
      n[1].classList.toggle('bad', !cut && V[m] < 80);
      n[2].classList.toggle('bad', !cut && V[m] < 80);
      n[2].classList.toggle('old', cut && m > 0);
      bg.classList.toggle('y', cut && m > 5);
      bg.textContent = cut && m ? `Updated ${m} min ago` : 'Live';
      em[2].textContent = cut && m > 5 ? 'Missed a refresh. Don’t act on it yet' : 'Refreshes every 5 minutes';
    };
    const end = () => {
      clearInterval(t);
      res.textContent =
        'Both screens still say 92%, and Paint is really at 61%. Only one of them admits its number is 14 minutes old.';
      bt.textContent = 'Bring it back';
    };
    const run = () => {
      clearInterval(t);
      cut = true;
      m = 0;
      draw();
      bt.textContent = 'Bring it back';
      res.textContent = 'The connection is gone. Watch what each screen tells you.';
      if (stillPage) {
        m = 14;
        draw();
        return end();
      }
      t = setInterval(() => {
        m++;
        draw();
        if (m === 14) end();
      }, 330);
    };
    const back = () => {
      clearInterval(t);
      cut = false;
      draw();
      bt.textContent = 'Drop the connection';
      res.textContent = m
        ? `Back online. Both screens say ${V[m]}%.`
        : 'Both screens agree with the floor. Now drop the connection.';
    };
    let used = false;
    bt.onclick = () => {
      used = true;
      if (cut) back();
      else {
        if (m === 14) m = 0;
        run();
      }
    };
    m = 0;
    back();
    seen(
      p.querySelector('.age'),
      () =>
        setTimeout(() => {
          if (!used) run();
        }, 900),
      0.8,
    );
    invite(p.querySelector('.bch'));
  }
}
