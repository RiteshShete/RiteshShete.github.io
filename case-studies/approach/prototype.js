// Approach, redrawn as one application seen from two seats. People, companies and numbers are sample data.
(() => {
  const TIMES = ['Thu 11:00', 'Thu 16:00', 'Fri 10:30'],
    NEW = 'Fri 15:00',
    CV = { f: 'Front-end CV', s: 'Full stack CV' };
  const PH = ['Application', 'Interview', 'Decision'],
    phase = (n) => (n < 2 ? 0 : n < 6 ? 1 : 2);
  const ROWS = [
    [
      ['Rohan P.', 'Applied', 'Today'],
      ['Sneha K.', 'Reviewed', 'Yesterday'],
      ['Vikram D.', 'Applied', '2 days ago'],
    ],
    [
      ['Ananya I.', 'Group discussion', 'Tomorrow'],
      ['Karan J.', 'HR review', 'Fri 12:00'],
    ],
    [['Meher S.', 'Offer sent', 'Yesterday']],
  ];
  // who has the next move: c the candidate, e the employer
  const turn = (n) => (n < 0 || [2, 4, 6].includes(n) ? 'c' : n >= 8 ? '' : 'e');
  const LOG = {
    0: 'Priya applied',
    1: 'You shortlisted Priya',
    2: 'Task sent, due Friday',
    3: 'Priya submitted her task',
    4: 'Invite sent',
    4.5: 'Priya asked for another time',
    5: 'Priya accepted the interview',
    6: 'Offer sent',
    7: 'Priya accepted the offer',
    8: 'Priya joined',
    9: 'Logged as a Flipflop',
    10: 'Priya declined the offer',
  };
  const HS = {
    0: 'applied',
    1: 'shortlisted her',
    2: 'sent a task',
    3: 'submitted the task',
    4: 'invited her to an interview',
    4.5: 'asked for another time',
    5: 'confirmed the interview',
    6: 'sent an offer',
    7: 'accepted the offer',
    8: 'marked her as joined',
    9: 'logged a Flipflop',
    10: 'declined the offer',
  };
  const ic = (p, z = 20) =>
    `<svg width="${z}" height="${z}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
  const I = {
    pipe: 'M3 4h14M3 10h9M3 16h5',
    db: 'M4 5c0-3 12-3 12 0v10c0 3-12 3-12 0zM4 5c0 3 12 3 12 0M4 10c0 3 12 3 12 0',
    team: 'M7 9a3 3 0 100-6 3 3 0 000 6zM2 17c0-6 10-6 10 0M14 9a2.500 2.500 0 100-5M14 12c3 0 4 2 4 5',
    back: 'M12 4l-6 6 6 6',
    ok: 'M4 10l4 4 8-9',
    cal: 'M3 5h14v12H3zM3 9h14M7 3v4M13 3v4',
    bag: 'M3 7h14v10H3zM7 7V4h6v3M3 11h14',
    home: 'M3 9l7-6 7 6v8h-5v-5H8v5H3z',
    cap: 'M2 8l8-4 8 4-8 4zM5 10v4c3 3 7 3 10 0V10',
    grid: 'M4 4h4v4H4zM12 4h4v4h-4zM4 12h4v4H4zM12 12h4v4h-4z',
    comp: 'M10 2a8 8 0 100 16 8 8 0 000-16zM13 7l-2 4-4 2 2-4z',
    bell: 'M5 14V9c0-7 10-7 10 0v5l1 1H4zM8 17h4',
    chat: 'M4 16l1-3c-4-6 2-10 6-9 9 2 6 13-2 11z',
    burger: 'M2 5h16M2 10h12M2 15h8',
    look: 'M8.500 3a5.500 5.500 0 100 11 5.500 5.500 0 000-11zM13 13l4 4',
    pin: 'M10 2c-8 0-6 9 0 16 6-7 8-16 0-16zM10 7v2',
    down: 'M5 8l5 5 5-5',
    key: 'M7 9a3 3 0 100-6 3 3 0 000 6zM2 17c0-6 10-6 10 0M14 6l1.500 1.500L19 4',
  };
  const NAV = [
    ['pipe', 'Jobs', 'bag'],
    ['db', 'Candidates', 'db'],
    ['team', 'Access', 'key'],
  ];
  const face = (n, c = '') => `<img class="fc ${c}" src="${SITE}case-studies/approach/images/person-${n}.webp" alt="">`;
  const bar = (on) =>
    `<div class="tabbar" aria-hidden="true">${[
      ['home', 'Home'],
      ['bag', 'My Jobs'],
      ['cap', 'Courses'],
      ['grid', 'Manage'],
      ['comp', 'Explore'],
    ]
      .map(([i, t], k) => `<span class="${k === on ? 'on' : ''}">${ic(I[i], 21)}${t}</span>`)
      .join('')}</div>`;
  const job = (l, t, c, st, x = '') =>
    `<div class="jo"><div class="jt"><i class="l${l}">${l}</i><div><b>${t}</b><small>${c[0]} <span class="sr5">★</span> ${c[1]}</small></div></div><p>${ic(I.bag, 15)}${c[2]}<s></s>${ic(I.pin, 15)}${c[3]}</p>${st ? `<div class="jf"><small>${st}</small>${x}</div>` : ''}</div>`;
  const KS = ['Kiran Softworks', '4.1', '3-6 yrs', 'Hybrid, Pune'];
  const at = (n) => [n >= 0, n >= 1, n >= 2, n >= 4, n === 8],
    NM = ['Applied', 'Selected', 'Task', 'Interview', 'Hired'];
  // the same five stages, drawn on both sides
  const mini = (n) =>
    `<ol class="mini">${NM.map((t, i) => `<li class="${at(n)[i] ? 'in' : ''}">${t}</li>`).join('')}</ol>`;
  const card = (t, b, x = '') => `<div class="ask" data-in><b>${t}</b>${b}${x}</div>`;
  function journey(s) {
    const n = s.n,
      when = s.pick ?? 0,
      st = [
        ['Applied', `With your ${CV[s.cv || 'f']}`],
        ['Selected', n < 1 ? 'Kiran Softworks is reading it' : 'Shortlisted by Kiran Softworks'],
        [
          'Task',
          n < 2
            ? n === 1
              ? 'You may get a short task'
              : ''
            : n === 2
              ? card(
                  'Build a filter list',
                  '<p>Due Friday, 18:00. Submit a link.</p>',
                  act('submit', 'Submit my link', 'bt c'),
                )
              : s.skip
                ? 'Skipped for this job'
                : 'Submitted',
        ],
        [
          'Interview',
          n < 4
            ? ''
            : n === 4
              ? card(
                  'Video interview, 45 min',
                  '<p>Pick the time that suits you.</p>',
                  `<div class="tm">${s.slots.map((i) => act('slot', TIMES[i], i === when || (!s.slots.includes(when) && i === s.slots[0]) ? 'on' : '', i)).join('')}</div><div class="rw">${act('accept', 'Accept', 'bt c')}${act('resched', 'Other time', 'bt o')}</div>`,
                )
              : n === 4.5
                ? `You suggested ${NEW}`
                : n === 5
                  ? `<em>Confirmed, ${s.time}</em>`
                  : `Done, ${s.time}`,
        ],
        [
          'Hired',
          n < 6
            ? ''
            : n === 6
              ? card(
                  'You have an offer',
                  '<p>Front-end developer, Pune</p>',
                  `<div class="rw">${act('offer', 'Accept offer', 'bt c')}${act('decline', 'Decline', 'bt o')}</div>`,
                )
              : n === 7
                ? '<em>Offer accepted. Joining on 3 March</em>'
                : n === 8
                  ? '<em>Welcome to Kiran Softworks</em>'
                  : n === 9
                    ? 'Closed'
                    : n === 10
                      ? 'You declined this offer'
                      : '',
        ],
      ];
    return `<div class="cr">${ic(I.back, 18)}My Jobs / ${n < 1 ? 'Applied' : n < 8 ? 'Selected' : n === 8 ? 'Hired' : 'Closed'}</div>${job('K', 'Front-end developer', KS)}<h2 tabindex="-1">Job Journey</h2><ol class="tl">${st.map(([t, d], i) => `<li class="${at(n)[i] ? 'in' : ''}"><b>${t}</b>${d ? `<div>${d}</div>` : ''}</li>`).join('')}</ol>`;
  }
  function home(s) {
    return `<div class="hm"><span>${ic(I.burger)}</span><span class="sr">${ic(I.look, 17)}Search here</span><span>${ic(I.bell)}</span></div><div class="pfs"><div class="pf">${face('priya')}<div><b>Priya’s profile</b><small>6/8 steps completed</small><em>Complete now</em></div></div><div class="pf"><u>06</u><div><b>Recruiter</b><small>My Jobs</small></div></div></div><h2 tabindex="-1">Hiring near you</h2>${job('K', 'Front-end developer', KS, '2 days ago', act('apply', 'Apply', 'bt c'))}${job('L', 'UI engineer', ['Lakeside Labs', '4.3', '2-5 yrs', 'Remote'], 'Today', '<small>Save</small>')}${job('N', 'Web developer', ['Nimbus Retail', '3.9', '1-3 yrs', 'On site, Mumbai'], 'Yesterday', '<small>Save</small>')}`;
  }
  const sheet = (s) =>
    `<div class="scrim" data-a="shut"></div><div class="sh" role="dialog" aria-label="Choose a CV"><h2 tabindex="-1">Which CV fits this job?</h2>${Object.entries(
      CV,
    )
      .map(([k, t]) =>
        act(
          'cv',
          `<b>${t}</b><small>${k === 'f' ? '4 of 5 skills match' : '3 of 5 skills match'}</small>`,
          'cvb' + ((s.cv || 'f') === k ? ' on' : ''),
          k,
        ),
      )
      .join('')}${act('send', 'Apply with this CV', 'bt c')}</div>`;
  const phone = (s) =>
    `<section class="ph" aria-label="Priya's phone"><div class="st"><span>9:41</span><span></span><span class="sg"><i></i><i></i><i></i><b></b></span></div><div class="pb" data-k="ph">${s.n < 0 ? home(s) : journey(s)}</div>${bar(s.n < 0 ? 0 : 1)}${s.open && s.n < 0 ? sheet(s) : ''}</section>`;
  const wait = (t) => `<p class="wt"><i></i>${t}</p>`;
  function todo(s) {
    const n = s.n;
    if (n < 0) return '<p>Nothing from Priya yet. She applies from her phone.</p>';
    if (s.sched)
      return `<b>Offer her a few times</b><div class="tm">${TIMES.map((t, i) => act('time', t, s.slots.includes(i) ? 'on' : '', i)).join('')}</div>${act('invite', `Send invite with ${s.slots.length} time${s.slots.length > 1 ? 's' : ''}`, 'bt e')}`;
    return {
      0: `<p>New applicant. 4 of 5 skills match.</p>${act('short', 'Shortlist', 'bt e')}`,
      1: `<b>What’s the first round?</b><div class="rw">${act('task', 'Send a task', 'bt e')}${act('plan', 'Interview', 'bt o')}</div>`,
      2: wait('Waiting for Priya. Task due Friday'),
      3: `<p>Her task link is in.</p>${act('plan', 'Set up interview', 'bt e')}`,
      4: wait('Waiting for Priya to pick a time'),
      4.5: `<p>Priya can do <b>${NEW}</b> instead.</p>${act('okay', 'Accept the new time', 'bt e')}`,
      5: `<p><b>Confirmed, ${s.time}.</b> No phone call needed.</p>${act('done', 'Interview done, send offer', 'bt e')}`,
      6: wait('Waiting for Priya’s answer'),
      7: `<p>Offer accepted. It’s joining day.</p><div class="rw">${act('joined', 'She joined', 'bt e')}${act('flip', 'She didn’t come', 'bt o')}</div>`,
      8: `<p class="good">${ic(I.ok)}Hired. The whole story is on one record.</p>`,
      9: '<p><b>Logged as a Flipflop.</b> The next recruiter will see it before they call.</p>',
      10: '<p>Offer declined. The reason stays on the record.</p>',
    }[n];
  }
  // the shared history, newest first; the same lines whichever seat wrote them
  const hist = (s) => {
    const l = [0, 1, 2, 3, 4, 4.5, 5, 6, 7, 8, 9, 10].filter(
      (k) =>
        k <= s.n &&
        !(s.skip && (k === 2 || k === 3)) &&
        !(k === 4.5 && !s.re) &&
        !(k >= 8 && k !== s.n) &&
        !(s.n === 10 && k === 7),
    );
    return l.length
      ? `<div class="hs"><h3>One record, both sides</h3><ol>${l
          .reverse()
          .slice(0, 5)
          .map(
            (k) =>
              `<li class="${[0, 3, 4.5, 5, 7, 10].includes(k) && !(k === 5 && s.re) ? 'c' : 'e'}"><i></i>${[0, 3, 4.5, 5, 7, 10].includes(k) && !(k === 5 && s.re) ? 'Priya' : 'Arjun'}<span>${HS[k]}</span></li>`,
          )
          .join('')}</ol></div>`
      : '';
  };
  const DON = [
    ['#0b3a9b', 'Not screened', 12],
    ['#1f7ea1', 'Screened', 20],
    ['#9285ec', 'Shared', 6],
    ['#6f2050', 'In review', 2],
  ];
  function pipe(s) {
    const p = s.tab ?? phase(s.n),
      r = ROWS[p],
      me = s.n >= 0 && phase(s.n) === p;
    return `<div class="ph1"><h2 tabindex="-1">Front-end developer</h2><small>${ic(I.pin, 14)}Pune, Maharashtra</small></div><div class="tabs">${PH.map((t, i) => act('tab', `${t}<em>${ROWS[i].length + (s.n >= 0 && phase(s.n) === i ? 1 : 0)}</em>`, i === p ? 'on' : '', i)).join('')}</div><div class="dn" aria-hidden="true"><div class="ring"><b>40</b>people</div>${DON.map(([c, t, v]) => `<div><i style="background:${c}"></i>${t}<b>${v}</b></div>`).join('')}</div><div class="two"><div class="ls"><div class="th"><span>Candidate</span><span>Status</span></div>${me ? `<div class="ro me">${face('priya')}<b>Priya Nair</b><span>${LOG[s.n].replace(/^You /, '').replace(/^./, (c) => c.toUpperCase())}</span></div>` : ''}${r.map(([a, b]) => `<div class="ro"><i>${a[0]}</i><b>${a}</b><span>${b}</span></div>`).join('')}${hist(s)}</div><aside class="pn"><div class="hd">${face('priya')}<div><b>Priya Nair</b><small>${s.n < 0 ? 'In the talent pool' : CV[s.cv || 'f']}</small><em>Available</em></div></div>${mini(s.n)}<div class="td" aria-live="polite">${todo(s)}</div></aside></div>`;
  }
  function db(s) {
    return `<h2 tabindex="-1">Candidate database</h2><label class="sw">${act('hide', '<i></i>', 'tg' + (s.hide ? ' on' : ''), '', 'role="switch" aria-checked="' + !!s.hide + '" aria-label="Hide people we already contacted"')}Hide people we already contacted</label><div class="gd">${[
      ['Aditi R.', '5 years, Pune', 'React, TypeScript', '4 of 5'],
      ['Farhan Q.', '3 years, Mumbai', 'Vue, CSS', '3 of 5'],
      ['Nikhil B.', '6 years, remote', 'React, Node', '4 of 5', 'Called by Meera on Monday'],
    ]
      .filter((x) => !(s.hide && x[4]))
      .map(
        ([a, b, c, d, z], i) =>
          `<div class="pc"><div class="pv"><i>${a[0]}</i><div><b>${a}</b><small>${b}</small></div></div><p class="sk">${c
            .split(', ')
            .map((k) => `<span>${k}</span>`)
            .join(
              '',
            )}</p><p class="mt">${d} skills match</p>${z ? `<p class="wn">${z}</p>` : s.un[i] ? `<p class="un">+91 90000 0000${i + 1}</p>` : `<div class="mk"><span>90•••••</span>${act('unlock', 'View number', '', i)}</div>`}</div>`,
      )
      .join('')}</div><p class="nt">Enough to decide for free. Contact details unlock one person at a time.</p>`;
  }
  function team(s) {
    return `<h2 tabindex="-1">Who can see what</h2><div class="tbw" data-k="tm"><table><tr><th></th><th>See all jobs</th><th>Contact details</th><th>Spend budget</th></tr>${[
      ['Kavita', 'Company admin'],
      ['Arjun', 'Recruiter'],
      ['Meera', 'Interviewer'],
    ]
      .map(
        ([a, b], r) =>
          `<tr><td><b>${a}</b><small>${b}</small></td>${[0, 1, 2]
            .map((c) => {
              const k = `${r}${c}`,
                on = s.ac.includes(k);
              return `<td>${act('acc', on ? ic(I.ok, 16) : '', 'ck' + (on ? ' on' : ''), k, `${r === 0 ? 'disabled' : ''} role="checkbox" aria-checked="${on}" aria-label="${a}: ${['see all jobs', 'contact details', 'spend budget'][c]}"`)}</td>`;
            })
            .join('')}</tr>`,
      )
      .join(
        '',
      )}</table></div><p class="nt">${s.ac.includes('10') ? 'Arjun can open every job.' : 'Arjun now sees only the jobs he is assigned to.'} Nobody can grant more than they have.</p>`;
  }
  const desk = (s) =>
    `<section class="dk" aria-label="Arjun's portal"><header class="hb"><img src="${SITE}case-studies/approach/images/logo.webp" alt="Approach"><span>${ic(I.chat)}${ic(I.bell)}${face('arjun')}</span></header><nav class="sb"><span class="cn" aria-hidden="true">+ <b>Create new</b></span>${NAV.map(([k, t, i]) => act('nav', ic(I[i]) + t, s.por === k ? 'on' : '', k)).join('')}</nav><div class="db" data-k="dk">${{ pipe, db, team }[s.por](s)}</div></section>`;
  const who = (k, s) =>
    `<div class="wh ${k}${turn(s.n) === k ? ' go' : ''}">${face(k === 'c' ? 'priya' : 'arjun')}<b>${k === 'c' ? 'Priya' : 'Arjun'}</b>${k === 'c' ? 'on her phone' : 'at his desk'}${turn(s.n) === k ? '<em>Next move</em>' : ''}</div>`;
  customElements.define(
    'approach-app',
    class extends AppBase {
      get css() {
        return SITE + 'case-studies/approach/prototype.css';
      }
      get title() {
        return 'Approach';
      }
      get names() {
        return { cand: 'candidate phone', pipe: 'pipeline', db: 'database', team: 'access' };
      }
      get order() {
        return ['cand', 'pipe', 'db', 'team'];
      }
      get shots() {
        return {
          home: { n: -1 },
          cv: { n: -1, open: true },
          applied: { n: 0, scr: 'pipe' },
          selected: { n: 1 },
          review: { n: 3, scr: 'pipe' },
          plan: { n: 3, sched: true, scr: 'pipe' },
          invite: { n: 4 },
          yes: { n: 5, time: TIMES[0], scr: 'pipe' },
          yesc: { n: 5, time: TIMES[0] },
          offer: { n: 6, time: TIMES[0] },
          hired: { n: 8, time: TIMES[0] },
          flip: { n: 9, time: TIMES[0], scr: 'pipe' },
          db: { n: 4, por: 'db', scr: 'db' },
          team: { n: 4, por: 'team', scr: 'team' },
        };
      }
      fresh() {
        return { n: -1, scr: 'cand', por: 'pipe', slots: [0, 1], un: {}, ac: ['00', '01', '02', '10', '11'], cv: 'f' };
      }
      get acts() {
        const to = (n) => (s) => {
          s.n = n;
          s.sched = false;
          s.tab = undefined;
          s.por = 'pipe';
        };
        return {
          apply: (s) => {
            s.open = true;
          },
          shut: (s) => {
            s.open = false;
          },
          cv: (s, v) => {
            s.cv = v;
          },
          send: (s) => {
            s.open = false;
            to(0)(s);
          },
          short: to(1),
          task: to(2),
          submit: to(3),
          plan: (s) => {
            if (s.n === 1) s.skip = true;
            s.sched = true;
          },
          time: (s, v) => {
            const i = +v,
              x = s.slots.includes(i) ? s.slots.filter((j) => j !== i) : [...s.slots, i].sort();
            if (x.length) s.slots = x;
          },
          invite: (s) => {
            s.pick = s.slots[0];
            to(4)(s);
          },
          slot: (s, v) => {
            s.pick = +v;
          },
          accept: (s) => {
            s.time = TIMES[s.pick ?? 0];
            to(5)(s);
          },
          resched: (s) => {
            s.re = true;
            to(4.5)(s);
          },
          okay: (s) => {
            s.time = NEW;
            to(5)(s);
          },
          done: to(6),
          offer: to(7),
          decline: to(10),
          joined: to(8),
          flip: to(9),
          tab: (s, v) => {
            s.tab = +v;
          },
          nav: (s, v) => {
            s.por = v;
            if (this.n) s.scr = v;
          },
          seat: (s, v) => {
            s.scr = v === 'c' ? 'cand' : s.por;
          },
          unlock: (s, v) => {
            s.un[v] = 1;
          },
          hide: (s) => {
            s.hide = !s.hide;
          },
          acc: (s, v) => {
            s.ac = s.ac.includes(v) ? s.ac.filter((x) => x !== v) : [...s.ac, v];
          },
        };
      }
      // keep the card that needs an answer in sight on her phone
      view(a, v) {
        super.view(a, v);
        const k = this.l.querySelector('.ask'),
          p = k?.closest('.pb');
        if (p) p.scrollTop = k.parentNode.offsetTop + k.offsetTop + k.offsetHeight - p.offsetTop - p.clientHeight + 16;
      }
      screen(s) {
        if (!this.n)
          return `<div class="tb">${who('c', s)}${who('e', s)}${phone(s)}<div class="wire" aria-hidden="true"><i></i></div>${desk(s)}</div>`;
        const c = s.scr === 'cand',
          t = turn(s.n);
        return `<div class="tb m"><div class="seat" role="group" aria-label="Whose side">${act('seat', 'Priya’s phone' + (t === 'c' ? '<em></em>' : ''), c ? 'on' : '', 'c')}${act('seat', 'Arjun’s desk' + (t === 'e' ? '<em></em>' : ''), c ? '' : 'on', 'e')}</div>${c ? phone(s) : desk(s)}${t && (t === 'c') !== c ? `<div class="nudge">${t === 'c' ? 'Priya' : 'Arjun'} has the next move${act('seat', 'Switch seat', 'bt k', t)}</div>` : ''}</div>`;
      }
      // the application crosses the table each time someone acts on it
      motion(g, q, a) {
        if (!/^(send|short|task|submit|invite|accept|resched|okay|done|offer|decline|joined|flip)$/.test(a)) return;
        const w = q('.wire i')[0],
          c = /^(send|submit|accept|resched|offer|decline)$/.test(a);
        if (w)
          g.fromTo(
            w,
            { x: c ? -40 : 40, opacity: 1, scale: 0.6 },
            { x: c ? 40 : -40, scale: 1, opacity: 0, duration: 0.75, ease: 'power2.inOut' },
          );
        g.fromTo(
          q('.ro.me,.hs li:first-child'),
          { backgroundColor: '#ffd9b0' },
          { backgroundColor: '#ffd9b000', duration: 1.6, delay: 0.35, clearProps: 'backgroundColor' },
        );
        const k = q('.ask,.td>*');
        if (k.length)
          g.from(k, {
            y: 12,
            opacity: 0,
            duration: 0.45,
            stagger: 0.05,
            delay: 0.18,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
      }
    },
  );
  protoDialog('approach-app', 'Approach prototype');
})();
