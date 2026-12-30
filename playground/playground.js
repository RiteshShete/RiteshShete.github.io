// Seven toys and one story sheet. Every number inside a toy is sample data.
const rs = (n) => '₹' + Math.round(n).toLocaleString('en-IN'),
  press = (box, b) => [...box.children].forEach((x) => x.setAttribute('aria-pressed', x === b));
const opts = (box, l, f, start = 0) => {
  box.innerHTML = l.map((t) => `<button type="button">${t}</button>`).join('');
  [...box.children].forEach(
    (b, i) =>
      (b.onclick = () => {
        press(box, b);
        f(i);
      }),
  );
  box.children[start].click();
};

// filter
$('.flt').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  press($('.flt'), b);
  const f = b.dataset.f,
    t = $$('.tile'),
    on = t.filter((x) => !f || x.dataset.c === f);
  t.forEach((x) => (x.hidden = !on.includes(x)));
  $('#grid').classList.toggle('one', on.length === 1);
  if (gs) gs.from(on, { y: 26, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', clearProps: 'all' });
};

// DreamVault: eight parts, one for every ₹15,000
{
  const GOAL = 120000;
  $('#pad .ghost').innerHTML = PART.map((p) => `<path d="${p[0]}"/>`).join('');
  $('#pad .real').innerHTML = PART.map(
    (p) => `<path d="${p[0]}" fill="${p[1]}" stroke="#111" stroke-width="2.500" opacity="0"/>`,
  ).join('');
  const ps = $$('#pad .real path');
  let v = 0,
    shown = { n: 0 };
  const SAY = [
    [0, 'The outline is already there. It just needs building.'],
    [1, 'First part in. You’ve started.'],
    [3, 'It looks like something now.'],
    [5, 'More than halfway. No rush.'],
    [7, 'One part left.'],
    [8, 'Built, together. Tap to start another dream.'],
  ];
  const show = () => {
    const k = Math.min(8, Math.floor(v / 15000));
    ps.forEach((p, i) => {
      const on = i < k,
        was = p.getAttribute('opacity') === '1';
      p.setAttribute('opacity', on ? 1 : 0);
      if (on && !was && gs)
        gs.from(p, {
          y: -70 - i * 6,
          rotation: i % 2 ? 18 : -18,
          opacity: 0,
          transformOrigin: '50% 50%',
          duration: 0.7,
          delay: (i % 3) * 0.09,
          ease: 'back.out(1.6)',
        });
    });
    $('#dvM').textContent =
      v && !k ? 'Counted. A little more and the first part drops in.' : SAY.filter((s) => s[0] <= k).pop()[1];
    const put = () => ($('#dvA').textContent = rs(shown.n));
    if (gs) (gs.to(shown, { n: v, duration: 0.6, onUpdate: put }), gs.to('#dvP', { scaleX: v / GOAL, duration: 0.6 }));
    else {
      shown.n = v;
      put();
      $('#dvP').style.transform = `scaleX(${v / GOAL})`;
    }
  };
  $('#dvB').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    v = v >= GOAL ? 0 : Math.min(GOAL, v + +b.dataset.v);
    show();
  };
}

// FastCred: will this month still feel comfortable?
{
  const LIM = 8000,
    COM = 6500,
    M = [3, 6, 9, 12];
  let m = 3;
  const show = () => {
    const due = +$('#fcR').value,
      e = 4499 / m,
      t = due + e,
      k = t > LIM ? 'over' : t > COM ? 'near' : '';
    $('.fc').classList.remove('over', 'near');
    if (k) $('.fc').classList.add(k);
    $('#fcA').textContent = rs(e);
    $('#fcO').textContent = rs(due);
    $('#fcI').style.width = (due / LIM) * 100 + '%';
    $('#fcJ').style.width = (Math.min(e, LIM - due) / LIM) * 100 + '%';
    $('#fcM').textContent =
      k === 'over'
        ? `That’s ${rs(t - LIM)} past your ${rs(LIM)} limit. Try a longer plan, or wait a month.`
        : k === 'near'
          ? `It fits, with ${rs(LIM - t)} to spare. A longer plan would feel lighter.`
          : 'Within your comfort zone.';
  };
  $('#fcR').oninput = show;
  opts(
    $('#fcB'),
    M.map((x) => x + ' months'),
    (i) => {
      m = M[i];
      show();
    },
  );
}

// Loop: AI writes, you decide
{
  const D = [
    [
      'Warm',
      '92% sure',
      'Hi Mark, I’m really sorry about the mix-up. I’ve set up a priority replacement so it reaches you before Friday, and I’ll share the tracking shortly.',
    ],
    ['Short', '90% sure', 'Hi Mark, sorry about that. Your replacement is on its way and will arrive before Friday.'],
    [
      'Why this?',
      '2 sources',
      'Returns policy: a wrong item gets a free replacement within 30 days. Order 45912 shows the right one in stock.',
    ],
  ];
  const write = (t) => {
    const p = $('#lpT');
    if (!gs) {
      p.textContent = t;
      return;
    }
    const w = t.split(' ');
    p.innerHTML = w.map((x) => `<span>${x}</span>`).join(' ');
    gs.from(p.children, { opacity: 0, duration: 0.2, stagger: 0.022 });
  };
  const set = (i) => {
    $('#lpC').textContent = D[i][1];
    write(D[i][2]);
  };
  opts(
    $('#lpB'),
    D.map((d) => d[0]),
    set,
  );
  const A = $('#lpA').innerHTML;
  $('#lpA').onclick = (e) => {
    const a = e.target.closest('button')?.dataset.a;
    if (!a) return;
    if (a === 're') {
      $('#lpA').innerHTML = A;
      $('#lpB').children[0].click();
      return;
    }
    $('#lpC').textContent = a === 'send' ? 'Sent by you' : 'With Meera now';
    write(
      a === 'send'
        ? 'Sent. Mark has his answer, and nothing went out without a person saying yes.'
        : 'Handed over, with the order, the policy and the draft attached. Mark won’t have to explain it twice.',
    );
    $('#lpA').innerHTML = '<button type="button" data-a="re">Next ticket</button>';
  };
}
if (gs) {
  const s = $('#lpS');
  let once = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      once.disconnect();
      const t = gs.to(s, { scrollTop: s.clientHeight * 1.6, duration: 4.5, delay: 0.6, ease: 'power1.inOut' });
      ['wheel', 'pointerdown', 'touchstart', 'keydown'].forEach((k) =>
        s.addEventListener(k, () => t.kill(), { once: true, passive: true }),
      );
    },
    { threshold: 0.6 },
  );
  once.observe(s);
}

// Wallet Pay: slide to send
{
  const r = $('#wpS input'),
    k = $('#wpS i'),
    l = $('#wpS span');
  let bal = 10000,
    pt = 120;
  const move = () => {
    k.style.transform = `translateX(${(r.value / 100) * ($('#wpS').clientWidth - 60)}px)`;
    l.style.opacity = 1 - r.value / 70;
  };
  const end = () => {
    if (r.value >= 92 && bal >= 100) {
      bal -= 100;
      pt = Math.min(500, pt + 10);
      $('#wpA').textContent = 'SAR ' + bal.toLocaleString('en-IN');
      $('#wpM').textContent = pt >= 500 ? '500 points. That’s a reward unlocked' : `Sent. Reward points: ${pt} of 500`;
      if (gs) gs.from('#wpA', { scale: 1.14, transformOrigin: '100% 50%', duration: 0.5, ease: 'back.out(3)' });
    }
    const o = { n: +r.value },
      put = () => {
        r.value = o.n;
        move();
      };
    if (gs) gs.to(o, { n: 0, duration: 0.45, ease: 'power3.out', onUpdate: put });
    else {
      o.n = 0;
      put();
    }
  };
  r.oninput = () => {
    move();
  };
  r.onchange = end;
  const v = $('#wpV');
  if (!still)
    new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.35,
    }).observe(v);
}

// Sellbook: forward, or back
{
  let n = 0;
  const X = [95, 280, 465],
    NXT = ['Pack it', 'Hand it over', 'Send the bill', 'Start again'],
    T = [
      'Two boxes of soap for Mrs. Rao',
      'Packed. Changed your mind? Undo it',
      'Delivered. Paid is a separate tick',
      'Bill sent on WhatsApp, with the QR',
    ],
    g = $('#guy');
  $('#sbG').innerHTML = me('down', 'push');
  g.setAttribute('transform', `translate(${X[0]} 0)`);
  let at = { x: X[0] };
  const go = (d) => {
    const was = n;
    n = n === 3 && d > 0 ? 0 : n + d;
    const x = X[Math.min(n, 2)];
    $('#sbN').textContent = NXT[n];
    $('#sbU').disabled = !n;
    $('#sbM').textContent = T[n];
    $('#und').setAttribute(
      'd',
      d < 0 && was < 3
        ? `M${X[Math.min(was, 2)] + 10} 140Q${(X[Math.min(was, 2)] + x) / 2} 60 ${x + 16} 138m1-12l-1 12 11-5`
        : '',
    );
    const put = () => g.setAttribute('transform', `translate(${at.x} ${gs ? Math.abs(Math.sin(at.x / 14)) * -4 : 0})`);
    if (gs) {
      gs.to(at, {
        x,
        duration: Math.abs(x - at.x) / 230,
        ease: 'power1.inOut',
        onUpdate: put,
        onComplete: () => g.setAttribute('transform', `translate(${x} 0)`),
      });
      gs.to('#bil', {
        attr: { transform: `translate(420 ${n === 3 ? 14 : -30})` },
        opacity: n === 3 ? 1 : 0,
        duration: 0.5,
        ease: 'back.out(1.6)',
      });
    } else {
      at.x = x;
      g.setAttribute('transform', `translate(${x} 0)`);
      $('#bil').setAttribute('opacity', n === 3 ? 1 : 0);
    }
  };
  $('#sbN').onclick = () => go(1);
  $('#sbU').onclick = () => go(-1);
}

// Pal: finish the task from the lock screen, or be asked again an hour later
$('#plN').addEventListener('pal', (e) => {
  $('#plM').textContent = {
    done: 'Ticked off, and the app never opened.',
    snooze: 'An hour later, Pal asks again.',
    again: 'The app stays closed. The reminder is enough.',
  }[e.detail];
});

// Chowki: a night with nobody watching sounds the same as a safe one. Then the watchman arrives, and says what it saw.
{
  const HOME = '<path d="M9 42V8h28v34zM5 42h36M20 42v-9h6v9M16 15h4M26 15h4M16 23h4M26 23h4"/>',
    PLOT = '<path d="M3 40l9-20h22l9 20zM8 38V28M18 38V28M28 38V28M38 38V28M6 32h34M30 20V6l9 3-9 4"/>',
    SHOP = '<path d="M7 20v22h32V20M4 20l4-12h30l4 12zM14 42V27h18v15M14 32h18M14 37h18"/>',
    P = [
      ['Flat in Baner', HOME, 'ok', 'Same as yesterday'],
      ['Plot near Nashik', PLOT, 'ch', 'The owner’s name changed last night'],
      ['Shop in Thane', SHOP, 'no', 'Couldn’t see this record. Trying again tomorrow'],
    ],
    STEP = [
      ['You own three places, far apart. Nobody is watching them.', 'Let a night pass'],
      ['Still no news. Are they safe, or did nobody look?', 'Put a watchman on it'],
      ['One needs you today. One couldn’t be seen, and Chowki says so.', 'Fix the name today'],
      ['Caught in one night, it takes one form. Found after a sale starts, it takes a lawyer.', 'Start again'],
    ],
    U = $('#ckU'),
    B = $('#ckB'),
    M = $('#ckM'),
    L = $('.ckL'),
    pic = $('.ckS img');
  let n = 0;
  const row = (i, c, t) => {
    U.children[i].className = c;
    U.children[i].lastElementChild.textContent = t;
  };
  const quiet = () => P.forEach((p, i) => row(i, '', 'No news'));
  const show = (k) => {
    n = k;
    [M.textContent, B.textContent] = STEP[k];
    B.disabled = false;
  };
  U.innerHTML = P.map(
    (p) => `<li><svg viewBox="0 0 46 46" aria-hidden="true">${p[1]}</svg><b>${p[0]}</b><p></p></li>`,
  ).join('');
  quiet();
  show(0);
  // on phones the picture ends where the three places start, however long the words above are
  new ResizeObserver(() => {
    const S = L.parentNode;
    S.style.setProperty('--d', U.getBoundingClientRect().top - S.getBoundingClientRect().top - 487 + 'px');
  }).observe(B.parentNode);
  // light from the screen in the picture to each place
  const beams = () => {
    const r = pic.getBoundingClientRect(),
      o = L.getBoundingClientRect(),
      s = Math.max(r.width / 2208, r.height / 1242),
      px = parseFloat(getComputedStyle(pic).objectPosition) / 100,
      x = 1165 * s + (r.width - 2208 * s) * px,
      y = 740 * s + (r.height - 1242 * s) / 2 + r.top - o.top;
    L.innerHTML =
      '<linearGradient id="ckG" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="' +
      y +
      '" y2="' +
      (U.getBoundingClientRect().top - o.top) +
      '"><stop stop-color="#b9ffcb" stop-opacity=".9"/><stop offset="1" stop-color="#b9ffcb" stop-opacity=".12"/></linearGradient>' +
      [...U.children]
        .map((l) => {
          const c = l.getBoundingClientRect(),
            t = c.top - o.top + 4;
          return `<polygon fill="url(#ckG)" points="${x - 9},${y} ${x + 9},${y} ${c.right - o.left - 14},${t} ${c.left - o.left + 14},${t}"/>`;
        })
        .join('');
    return [...L.querySelectorAll('polygon')];
  };
  const clock = (m) => {
    const h = Math.floor(m / 60) % 24;
    $('#ckT').textContent = `${h % 12 || 12}:${String(Math.floor(m) % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  };
  // one night, from 7 in the evening to 6 in the morning
  const night = (watched, then) => {
    B.disabled = true;
    B.textContent = 'It’s night…';
    const seen = () => P.forEach((p, i) => row(i, p[2], p[3]));
    if (!gs) {
      if (watched) {
        $('.ckE').style.opacity = 0;
        seen();
      }
      clock(360);
      then();
      return;
    }
    const li = [...U.children],
      m = { t: 1140 },
      long = watched ? 5.4 : 3,
      tl = gs.timeline({ onComplete: then });
    tl.to(m, { t: 1800, duration: long, ease: 'none', onUpdate: () => clock(m.t) }, 0)
      .to('.ckN', { opacity: 1, duration: 0.9, ease: 'power1.inOut' }, 0)
      .fromTo('.ckN i', { x: 30, y: 24 }, { x: -30, y: -10, duration: long, ease: 'none' }, 0)
      .call(() => li.forEach((l) => l.classList.add('dim')), null, 0.3);
    if (watched) {
      M.textContent = 'The watchman asks for each record, one by one.';
      tl.to('.ckE', { opacity: 0, duration: 0.9 }, 0).to('.ckN', { opacity: 0.66, duration: 0.6 }, 1);
      const beam = beams();
      P.forEach((p, i) => {
        const at = 1.3 + i * 1.05;
        tl.to(beam[i], { opacity: 0.75, duration: 0.3 }, at)
          .call(() => row(i, p[2], p[3]), null, at + 0.35)
          .fromTo(li[i], { y: 0 }, { y: -8, duration: 0.22, yoyo: true, repeat: 1, clearProps: 'transform' }, at + 0.35)
          .to(beam[i], { opacity: 0, duration: 0.35 }, at + 0.8);
      });
    } else M.textContent = 'Nobody calls. Nobody writes.';
    tl.to('.ckN', { opacity: 0, duration: 0.9, ease: 'power1.inOut' }, long - 0.9).call(
      () => li.forEach((l) => l.classList.remove('dim')),
      null,
      long - 0.6,
    );
  };
  const act = [
    () => night(false, () => show(1)),
    () => night(true, () => show(2)),
    () => {
      row(1, 'ok', 'Fixed with one form');
      show(3);
    },
    () => {
      quiet();
      clock(1140);
      if (gs) gs.to('.ckE', { opacity: 1, duration: 0.6 });
      else $('.ckE').style.opacity = 1;
      show(0);
    },
  ];
  B.onclick = () => act[n]();
}
