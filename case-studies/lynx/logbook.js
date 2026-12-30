// The logbook on the Lynx page: six ideas that didn’t pass, each with a small demo
{
  const pages = $$('.lg'),
    at = (k) => $(`.lg[data-i="${k}"]`);
  // on wide screens the pages pile up like paper. One taller than the screen sticks by its bottom edge, so all of it can be read first
  if (!calmPage) {
    const set = () =>
      pages.forEach((p, i) => {
        p.style.position = innerWidth > 1000 ? 'sticky' : '';
        p.style.top =
          innerWidth > 1000
            ? Math.min($('.rail').offsetHeight + 18 + i * 7, innerHeight - p.offsetHeight - 18) + 'px'
            : '';
      });
    new ResizeObserver(set).observe($('.lgs'));
    addEventListener('resize', set);
    set();
  }

  if (gs)
    pages.forEach((p) => {
      const st = [...p.querySelectorAll('.stamp')],
        h = p.querySelector('h3 .hw');
      gs.set(st, { autoAlpha: 0 });
      gs.set(h, { clipPath: 'inset(-20% 100% -20% 0)' });
      p.style.setProperty('--s', '0%');
      seen(
        p,
        () =>
          gs
            .timeline()
            .to(p, { '--s': '100%', duration: 0.5, ease: 'power2.out' }, 0.25)
            .to(h, { clipPath: 'inset(-20% -4% -20% 0)', duration: 0.7, ease: 'power1.inOut' }, 0.6)
            .fromTo(
              st,
              { scale: 1.9, autoAlpha: 0 },
              { scale: 1, autoAlpha: 0.92, duration: 0.28, ease: 'power3.in' },
              1.15,
            ),
        0.35,
      );
    });

  // 1. A swipe that a glove can't be trusted with. The three outcomes repeat in order
  {
    const p = at('swipe'),
      box = p.querySelector('.swp'),
      row = box.querySelector('button'),
      tip = box.querySelector('.tip'),
      res = p.querySelector('.res'),
      pass = p.querySelector('.pas');
    let glove = true,
      n = 0,
      x0 = null,
      x = 0,
      lost = false,
      busy = false;
    const OUT = [
        [0.34, 'The screen lost your finger. Nothing happened.'],
        [0.62, 'It moved, then went back. Did that count?'],
        [0.8, 'That one counted. Could you tell?'],
      ],
      W = () => box.clientWidth;
    const put = (v) => {
        x = v;
        row.style.transform = `translateX(${v * 100}%)`;
      },
      home = () => {
        busy = true;
        row.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)';
        put(0);
        setTimeout(() => {
          row.style.transition = '';
          busy = false;
        }, 360);
      };
    const end = () => {
      if (glove) {
        res.textContent = OUT[n % 3][1];
        n++;
        home();
      } else if (x > 0.45) {
        put(1);
        box.classList.add('ok');
        res.textContent = 'Passed. At a desk, it feels great.';
        busy = true;
        setTimeout(() => {
          box.classList.remove('ok');
          put(0);
          busy = false;
        }, 1300);
      } else home();
    };
    const finger = (px, on = true) => {
      tip.style.opacity = on && glove ? 1 : 0;
      tip.style.left = px + 'px';
    };
    row.onpointerdown = (e) => {
      if (busy) return;
      x0 = e.clientX;
      lost = false;
      row.setPointerCapture(e.pointerId);
      finger(e.clientX - box.getBoundingClientRect().x);
    };
    row.onpointermove = (e) => {
      if (x0 === null) return;
      const r = box.getBoundingClientRect();
      finger(e.clientX - r.x);
      if (lost) return;
      const v = clamp01((e.clientX - x0) / W());
      if (glove && v >= OUT[n % 3][0]) {
        lost = true;
        put(v);
        end();
        return;
      }
      put(v);
    };
    row.onpointerup = row.onpointercancel = () => {
      if (x0 === null) return;
      const small = x < 0.04 && !lost;
      x0 = null;
      finger(0, false);
      if (lost) return;
      if (small) {
        put(0);
        res.textContent = 'Drag it to the right.';
      } else end();
    };
    row.onkeydown = (e) => {
      if (busy || !['Enter', ' ', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      x = 1;
      end();
    };
    const bs = [...p.querySelectorAll('.steps button')];
    bs.forEach(
      (b, i) =>
        (b.onclick = () => {
          glove = i === 1;
          n = 0;
          bs.forEach((c, j) => c.setAttribute('aria-pressed', i === j));
          put(0);
          res.textContent = glove
            ? 'Now with a glove on. Swipe a few times.'
            : 'Bare hand, sitting down. Swipe the row.';
        }),
    );
    const pb = pass.querySelector('button'),
      mk = [...p.querySelectorAll('.mkd [role=group]')].map((g) => [...g.children]),
      pick = (g) => g.find((b) => b.getAttribute('aria-pressed') === 'true');
    let ok = false;
    const show = () => {
      const [a, b] = mk.map(pick),
        bad = a && b;
      pass.classList.toggle('ok', ok);
      pass.classList.toggle('bad', !!bad);
      pass.firstElementChild.textContent = bad ? `${a.textContent}, ${b.textContent.toLowerCase()}` : 'Rear';
      pb.textContent = bad ? 'Clear' : ok ? 'Passed' : 'Pass section';
    };
    pb.onclick = () => {
      if (pass.classList.contains('bad')) mk.flat().forEach((b) => b.setAttribute('aria-pressed', false));
      else ok = !ok;
      show();
    };
    mk.forEach((g) =>
      g.forEach(
        (b) =>
          (b.onclick = () => {
            const on = pick(g) === b;
            g.forEach((c) => c.setAttribute('aria-pressed', c === b && !on));
            ok = false;
            show();
          }),
      ),
    );
    demo(box, (t) => {
      const c = t % 3.2,
        k = ((t / 3.2) | 0) % 2,
        m = [0.3, 0.55][k],
        v = c < 0.4 ? 0 : c < 1.3 ? ((c - 0.4) / 0.9) * m : c < 1.6 ? m : m * Math.max(0, 1 - (c - 1.6) / 0.3);
      put(v);
      finger(W() * (0.12 + Math.min(c < 0.4 ? 0 : ((c - 0.4) / 0.9) * m, 0.62)), c < 2.2);
    });
    ['pointerenter', 'focusin'].forEach((e) =>
      box.addEventListener(e, () => {
        if (x0 === null && !busy) {
          put(0);
          finger(0, false);
        }
      }),
    );
  }

  // 2. A drawing touches several parts; a tap names one
  {
    const p = at('draw'),
      box = p.querySelector('.drw'),
      res = p.querySelector('.res'),
      Z = [
        ['tailgate', 'M118 148H182V300H118z'],
        ['rear side panel', 'M182 142H322V190H182z'],
        ['rear wheel', 'M178 262a65 65 0 10130 0a65 65 0 10-130 0z'],
        ['rear door', 'M324 142H449V262H324z'],
        ['front door', 'M451 142H578V262H451z'],
        ['front wing', 'M580 166H704V192H580z'],
        ['bonnet', 'M582 134L700 140L782 164H582z'],
        ['headlamp', 'M706 158L798 168V190H706z'],
        ['front bumper', 'M744 192H806V304H744z'],
        ['front wheel', 'M610 262a65 65 0 10130 0a65 65 0 10-130 0z'],
        ['rear window', 'M232 74L322 66V138H232z'],
        ['front window', 'M328 64L440 66V138H328z'],
        ['windscreen side', 'M450 66L560 134L450 138z'],
        ['sill', 'M312 264H604V292H312z'],
      ];
    box.innerHTML = SUV.replace(/\b(s[BGKRES])\b/g, 'lg$1')
      .replace(/ (role|aria-label)="[^"]*"/g, '')
      .replace(
        '</svg>',
        `<g>${Z.map(([t, d]) => `<path class="zn" d="${d}" aria-label="${t}"/>`).join('')}</g><path class="ink"/></svg>`,
      );
    const svg = box.firstElementChild,
      ink = svg.querySelector('.ink'),
      zn = [...svg.querySelectorAll('.zn')];
    let pts = null,
      tap = false;
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    const pt = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()),
      line = (a) => ink.setAttribute('d', a.length ? 'M' + a.map((q) => `${q.x | 0} ${q.y | 0}`).join('L') : ''),
      read = (a) => {
        const hit = zn.filter((z) => {
          const h = a.some((q) => z.isPointInFill(q));
          z.classList.toggle('hit', h);
          return h;
        });
        return hit.map((z) => z.getAttribute('aria-label'));
      };
    const say = (t) => {
        if (res.textContent !== t) res.textContent = t;
      },
      tell = (h, w = 'Your') =>
        say(
          !h.length
            ? `${w} mark missed the car.`
            : h.length === 1
              ? `${w} mark is on the ${h[0]}. Is it a scratch, a gap or a dent? The next person would have to guess.`
              : `${w} mark touches ${h.length} parts: ${h.join(', ')}. Which one is wrong?`,
        );
    const pick = (z) => {
      zn.forEach((y) => y.classList.toggle('hit', y === z));
      res.textContent = `${cap(z.getAttribute('aria-label'))}${/door|wheel|window|wing|panel|headlamp|sill/.test(z.getAttribute('aria-label')) ? ', right side' : ''}. One tap, one name, and it can be counted.`;
    };
    box.onpointerdown = (e) => {
      if (tap) {
        const z = e.target.closest('.zn');
        if (z) pick(z);
        return;
      }
      pts = [pt(e)];
      zn.forEach((z) => z.classList.remove('hit'));
      line(pts);
      box.setPointerCapture(e.pointerId);
    };
    box.onpointermove = (e) => {
      if (tap || !pts) return;
      pts.push(pt(e));
      line(pts);
    };
    box.onpointerup = () => {
      if (!pts) return;
      const a = pts;
      pts = null;
      if (a.length < 3) {
        line([]);
        res.textContent = 'Press and draw, like on paper.';
      } else tell(read(a));
    };
    box.onpointercancel = () => {
      pts = null;
      line([]);
    };
    const bs = [...p.querySelectorAll('.steps button')];
    bs.forEach(
      (b, i) =>
        (b.onclick = () => {
          tap = i === 1;
          bs.forEach((c, j) => c.setAttribute('aria-pressed', i === j));
          box.classList.toggle('tap', tap);
          line([]);
          zn.forEach((z) => {
            z.classList.remove('hit');
            tap
              ? (z.setAttribute('tabindex', 0), z.setAttribute('role', 'button'))
              : (z.removeAttribute('tabindex'), z.removeAttribute('role'));
          });
          res.textContent = tap ? 'Tap the part that is wrong.' : 'Circle a defect, like on paper.';
        }),
    );
    box.onkeydown = (e) => {
      if (tap && (e.key === 'Enter' || e.key === ' ') && e.target.matches('.zn')) {
        e.preventDefault();
        pick(e.target);
      }
    };
    // what a paper mark looked like: a rough circle, then an arrow to it
    const S = [...Array(46)].map((_, i) => {
      const a = -1.2 + (i / 45) * 6.9;
      return new DOMPoint(338 + 58 * Math.cos(a) + i * 0.3, 222 + 46 * Math.sin(a));
    });
    let told = false;
    if (stillPage) {
      line(S);
      tell(read(S), 'This');
    } else
      demo(box, (t) => {
        const c = t % 6,
          k = Math.min(S.length, Math.ceil((c / 1.6) * S.length));
        line(S.slice(0, Math.max(k, 2)));
        if (c < 1.6) {
          if (told) zn.forEach((z) => z.classList.remove('hit'));
          told = false;
        } else if (!told) {
          told = true;
          tell(read(S), 'This');
        }
      });
    box.addEventListener('pointermove', (e) => {
      if (told && !pts && !tap) {
        told = false;
        line([]);
        zn.forEach((z) => z.classList.remove('hit'));
        res.textContent = 'Your turn. Circle a defect, like on paper.';
      }
    });
  }

  // 3. Two products fold into one
  {
    const m = at('rework').querySelector('.mrg');
    calmPage ? m.classList.add('done') : seen(m, () => setTimeout(() => m.classList.add('done'), 1000), 0.6);
  }

  // 4. The honest version of a prediction: count to three
  {
    const p = at('predict'),
      c = [...p.querySelectorAll('.rep span')],
      b = p.querySelector('.btn'),
      res = p.querySelector('.res');
    let n = 0;
    const names = ['Once', 'Twice', 'Third time'];
    b.onclick = () => {
      n = n === 3 ? 0 : n + 1;
      c.forEach((s, i) => {
        s.className = i < n ? 'on' + (i === 2 ? ' fl' : '') : '';
        s.textContent = i < n ? names[i] : '';
      });
      b.textContent = n === 3 ? 'Start again' : 'Raise the same defect';
      res.textContent =
        n === 3
          ? 'Flagged. The supervisor hears about it, with no model and no year of data.'
          : n
            ? 'Noted. Raise it again.'
            : 'No model needed. It only counts to three.';
    };
    p.querySelector('.rep').parentNode.classList.add('fresh');
    invite(p.querySelector('.lg-b'));
  }

  // 5. Cut the network and compare. Every second one entry leaves the inspector's kiosk on both lines
  {
    const p = at('live'),
      net = p.querySelector('.net'),
      [A, B] = net.querySelectorAll('.wire'),
      [ta, tb] = net.querySelectorAll('p'),
      btn = p.querySelector('.btn');
    let s,
      own = false,
      timer = 0;
    const reset = () => {
        s = { n: 0, a: 0, lost: 0, b: 0, q: 0, down: false };
        draw();
      },
      draw = () => {
        net.classList.toggle('down', s.down);
        ta.innerHTML = `Raised ${s.n}, arrived ${s.a}, <span class="${s.lost ? 'bad' : ''}">lost ${s.lost}</span>`;
        tb.innerHTML = `Raised ${s.n}, arrived ${s.b}, ${s.q ? `waiting ${s.q}, ` : ''}lost 0`;
        B.querySelector('u').innerHTML = '<i></i>'.repeat(Math.min(s.q, 8));
        btn.textContent = s.down ? 'Bring the network back' : 'Cut the network';
      };
    const fly = (w, fall, delay = 0) => {
      if (!gs) return;
      const d = document.createElement('i');
      w.append(d);
      const L = w.clientWidth - 122,
        t = gs.timeline({ delay, onComplete: () => d.remove() });
      gs.set(d, { autoAlpha: 0 });
      t.set(d, { autoAlpha: 1 });
      fall
        ? t
            .to(d, { x: L * 0.36, duration: 0.4, ease: 'none' })
            .to(d, { y: 44, rotation: 60, autoAlpha: 0, duration: 0.45, ease: 'power2.in' })
        : t.to(d, { x: L, duration: 0.8, ease: 'power1.inOut' }).to(d, { autoAlpha: 0, duration: 0.12 });
    };
    const tick = () => {
      if (!own) {
        const c = s.n % 13;
        if (s.n === 12) {
          reset();
          return;
        }
        if (c === 3) s.down = true;
        if (c === 7) s.down = false;
      }
      s.n++;
      if (s.down) {
        s.lost++;
        s.q++;
        fly(A, true);
      } else {
        s.a++;
        s.b += s.q + 1;
        fly(A);
        for (let i = 0; i <= Math.min(s.q, 5); i++) fly(B, false, i * 0.1);
        s.q = 0;
      }
      draw();
    };
    btn.onclick = () => {
      if (!own) {
        own = true;
        const d = !s.down;
        reset();
        s.down = false;
        for (let i = 0; i < 2; i++) {
          s.n++;
          s.a++;
          s.b++;
        }
        s.down = d || true;
      } else s.down = !s.down;
      if (stillPage) for (let i = 0; i < 3; i++) tick();
      draw();
    };
    reset();
    if (stillPage) {
      own = true;
      for (let i = 0; i < 9; i++) {
        s.down = i > 2 && i < 6;
        tick();
      }
    } else
      new IntersectionObserver(
        ([e]) => {
          clearInterval(timer);
          if (e.isIntersecting) timer = setInterval(tick, 1000);
        },
        { threshold: 0.5 },
      ).observe(net);
    invite(p.querySelector('.lg-b'));
  }

  // 6. Two ways to sign in: a typed ID and password in the first version, one tap at launch. Sandeep fixes, Ravi checks
  {
    const p = at('badge'),
      W = { m: 'Sandeep', i: 'Ravi' },
      cards = [...p.querySelectorAll('.ids button')],
      k = p.querySelector('.kx'),
      hd = k.querySelector('header span'),
      off = k.querySelector('header button'),
      li = [...k.querySelectorAll('li')],
      b = k.lastElementChild,
      res = p.querySelector('.res'),
      typ = p.querySelector('.typ'),
      ids = p.querySelector('.ids'),
      [tl, dots, keys] = typ.children,
      bs = [...p.querySelectorAll('.steps button')];
    let who = '',
      st = 0,
      typed = 0,
      typing = false,
      own = false;
    const by = ['Ravi', 'Sandeep', 'Ravi'],
      next = () => (st === 1 ? 'i' : 'm');
    keys.innerHTML = [1, 2, 3, 4, 5, 6].map((n) => `<button type="button">${n}</button>`).join('');
    const draw = () => {
      cards.forEach((c) => c.setAttribute('aria-pressed', c.dataset.w === who));
      k.classList.toggle('in', !!who);
      off.hidden = !who;
      hd.textContent = who ? `${W[who]} is signed in` : 'Nobody at this station';
      li.forEach((l, i) => {
        l.classList.toggle('y', i <= st);
        l.lastElementChild.textContent = i <= st ? by[i] : 'waiting';
      });
      tl.textContent = `${W[next()]} signs in`;
      dots.innerHTML = [...Array(8)].map((_, i) => `<i class="${i < typed ? 'on' : ''}"></i>`).join('');
      const go =
        st === 2
          ? 'Start again'
          : who === 'm' && st === 0
            ? 'Mark as fixed'
            : who === 'i' && st === 1
              ? 'Verify the fix'
              : '';
      b.disabled = !go;
      b.textContent =
        go || (!who ? 'Sign in first' : who === 'm' ? 'Waiting for an inspector to check' : 'Waiting for the fix');
    };
    const signIn = (w, how) => {
      who = w;
      draw();
      if (st < 2)
        res.textContent = `${W[w]} signed in with ${how}. Everything marked from here is saved under this name.`;
    };
    const key = () => {
      typed = typed > 7 ? 1 : typed + 1;
      if (typed === 8) signIn(next(), '8 taps');
      else {
        who = '';
        draw();
      }
    };
    keys.onclick = (e) => e.target.closest('button') && key();
    const mode = (t) => {
      typing = t;
      typed = 0;
      who = '';
      bs.forEach((c, i) => c.setAttribute('aria-pressed', (i === 0) === t));
      [
        [typ, t],
        [ids, !t],
      ].forEach(([e, on]) => {
        e.classList.toggle('off', !on);
        e.inert = !on;
      });
      if (st < 2) res.textContent = t ? 'Type the ID and the password on the keys.' : 'Tap an ID card.';
      draw();
    };
    bs.forEach((c, i) => (c.onclick = () => mode(i === 0)));
    cards.forEach((c) => (c.onclick = () => signIn(c.dataset.w, '1 tap')));
    off.onclick = () => {
      who = '';
      typed = 0;
      res.textContent = 'Logged out. The open defect stays on the station for whoever comes next.';
      draw();
    };
    b.onclick = () => {
      if (st === 2) {
        st = 0;
        mode(typing);
        return;
      }
      st++;
      typed = 0;
      res.textContent =
        st === 1
          ? `Saved as fixed by Sandeep. The kiosk never asked who did it. Now ${typing ? 'type' : 'tap'} Ravi in, to check it.`
          : 'Verified by Ravi. Two names on the record, and nobody picked one from a list.';
      draw();
    };
    draw();
    ['pointerdown', 'keydown'].forEach((e) => p.addEventListener(e, () => (own = true)));
    // once, on its own: eight taps, then one
    if (!calmPage)
      seen(
        k,
        () => {
          let n = 0;
          const run = () => {
            if (own) return;
            if (n === 0) mode(true);
            if (n < 8) key();
            else if (n === 8) {
              mode(false);
            } else {
              signIn('m', '1 tap');
              return;
            }
            n++;
            setTimeout(run, n === 8 ? 2200 : n === 9 ? 1100 : 190);
          };
          setTimeout(run, 1500);
        },
        0.8,
      );
  }
}
