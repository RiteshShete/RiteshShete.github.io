// Approach page
const HOW = [
  ['home', 'Search first', 'Anyone can look for jobs before signing up. Priya picks the CV that fits this one.'],
  [
    'applied',
    'Land on both sides',
    'The moment she applies, she sees her Job Journey and Arjun sees her in his pipeline.',
  ],
  [
    'plan',
    'Offer a few times',
    'Arjun sends several interview times in one invite, instead of asking when she’s free.',
  ],
  ['invite', 'Answer in place', 'The invite sits on her timeline with the reply built in. No chat, no unknown number.'],
  ['yes', 'Both sides know', 'His pipeline updates as she taps. Nobody has to call to confirm.'],
];
const goHow = stepper(
  $('#how'),
  HOW.map((h, i) => `${i + 1}<span>. ${h[1]}</span>`),
  (i) => {
    $('#howGo').dataset.shot = HOW[i][0];
    const a = $('#howApp'),
      [k, t, p] = HOW[i];
    a.toggleAttribute('wide', innerWidth > 760);
    $('#howT').textContent = t;
    $('#howP').textContent = p;
    a.s = Object.assign(a.fresh(), a.shots[k]);
    a.view();
  },
);

// two sides of the table: a question crosses it, and either dies on the way or comes back answered on both sides
const ICO = {
    mail: 'M2 4h16v12H2zM2 5l8 6 8-6',
    chat: 'M4 16l1-3c-4-6 2-10 6-9 9 2 6 13-2 11z',
    xls: 'M3 3h14v14H3zM3 8h14M3 12h14M8 3v14',
    call: 'M4 3h3l2 4-2 2c1 2 2 3 4 4l2-2 4 2v3c-8 2-15-6-13-13z',
  },
  svg = (d, z = 22) =>
    `<svg width="${z}" height="${z}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const WAY = [
  ['mail', 'Email', 'No reply'],
  ['chat', 'WhatsApp', 'Buried'],
  ['xls', 'Excel', 'Not shared'],
  ['call', 'Phone', 'Unknown number'],
];
// side, question, where it dies, line on the record, answer, what each side sees, what I learned
const QA = [
  [
    'c',
    'Where does my application stand?',
    0,
    'Status',
    'Shortlisted today',
    '“Selected” on her Job Journey',
    'Her row, one step further',
    'Status after applying is what people want most and get least.',
  ],
  [
    'c',
    'When is my interview, and can I change it?',
    1,
    'Interview',
    'Thu 11:00, or suggest a time',
    'The invite, with Accept and Reschedule',
    'Her reply, without a call',
    'Interview details sent as messages are missed, or found too late.',
  ],
  [
    'c',
    'Did anyone open my resume?',
    0,
    'CV',
    'Front-end CV, opened today',
    'Which CV they are reading',
    'The CV that fits this role',
    'One resume doesn’t fit every role. People already keep several and email the right one by hand.',
  ],
  [
    'e',
    'Which round is this person in?',
    2,
    'Round',
    'Interview, 2 of 3',
    'What comes next',
    'The round, and who met her',
    'Rounds differ by company and by role, so a fixed pipeline fits nobody.',
  ],
  [
    'e',
    'Has my team already called them?',
    3,
    'Contact',
    'Called by Meera on Monday',
    'One call, not five',
    'Who called, and when',
    'Several recruiters on one account means the same person gets called twice.',
  ],
  [
    'e',
    'They accepted. Did they join?',
    2,
    'Joining',
    'Joined on 3 March',
    'A fair record of what happened',
    'Hired, or logged as a Flipflop',
    'People accept an offer and never join, and nothing records it.',
  ],
];
let on = 0,
  asked = new Set();
const MID = $('#mid'),
  SD = $$('#ask .qs');
SD.forEach(
  (q, k) =>
    (q.innerHTML = QA.map((a, i) =>
      a[0] === (k ? 'e' : 'c') ? `<button type="button" data-q="${i}">${a[1]}</button>` : '',
    ).join('')),
);
const mid = () => {
  MID.className = 'mid' + (on ? ' on' : '');
  MID.innerHTML = on
    ? `<div class="rec"><header><b>Priya’s application</b><span>One record</span></header><dl>${QA.map((a, i) => `<div data-r="${i}" class="${asked.has(i) ? 'in' : ''}"><dt>${a[3]}</dt><dd>${asked.has(i) ? a[4] : 'Not asked yet'}</dd></div>`).join('')}</dl></div>`
    : `<div class="ways">${WAY.map(([k, t, x], i) => `<div data-w="${i}" class="${[...asked].some((q) => QA[q][2] === i) ? 'dead' : ''}">${svg(ICO[k])}<b>${t}</b><span>${x}</span></div>`).join('')}</div>`;
};
const say2 = (i) => {
  const a = QA[i];
  $('#askR').textContent = on
    ? `Priya sees: ${a[5]}. Arjun sees: ${a[6]}.`
    : `Asked ${asked.size}, answered 0. This one ended in ${WAY[a[2]][1]}: ${WAY[a[2]][2].toLowerCase()}.`;
  $('#askF').textContent = 'What I learned: ' + a[7];
};
const cross = (i) => {
  asked.add(i);
  $$('#ask .qs button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.q === i));
  const b = $(`#ask [data-q="${i}"]`),
    T = $('#ask .table').getBoundingClientRect(),
    c = (e) => {
      const r = e.getBoundingClientRect();
      return { x: r.x + r.width / 2 - T.x - 14, y: r.y + r.height / 2 - T.y - 17 };
    },
    end = () => {
      mid();
      say2(i);
      b.classList.toggle('ans', !!on);
      b.classList.toggle('no', !on);
      const t = on ? $(`#mid [data-r="${i}"]`) : $(`#mid [data-w="${QA[i][2]}"]`);
      if (gs)
        on
          ? gs.fromTo(t, { backgroundColor: '#ffd9b0' }, { backgroundColor: '#fff3e6', duration: 1.1 })
          : gs.fromTo(t, { x: -7 }, { x: 0, duration: 0.55, ease: 'elastic.out(1.2,.25)' });
    };
  if (!gs) return end();
  const k = '#ask .tok',
    tl = gs.timeline();
  gs.killTweensOf(k);
  tl.set(k, { ...c(b), opacity: 1, scale: 1, rotation: 0 });
  if (on)
    tl.to(k, { ...c($(`#mid [data-r="${i}"]`)), duration: 0.6, ease: 'power2.inOut', onComplete: end }).to(k, {
      opacity: 0,
      scale: 0.5,
      duration: 0.2,
    });
  else {
    const w = $$('#mid [data-w]');
    [(QA[i][2] + 2) % 4, QA[i][2]].forEach((j, n) =>
      tl.to(k, { ...c(w[j]), duration: n ? 0.5 : 0.55, ease: 'power2.inOut' }),
    );
    tl.add(end).to(k, { y: '+=46', rotation: 24, opacity: 0, duration: 0.55, ease: 'power2.in' });
  }
};
$('#ask').addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]');
  if (q) cross(+q.dataset.q);
});
stepper($('#askB'), ['Before', 'With Approach'], (i) => {
  on = i;
  asked = new Set();
  $$('#ask .qs button').forEach((b) => {
    b.className = '';
    b.setAttribute('aria-pressed', false);
  });
  mid();
  $('#askR').textContent = i
    ? 'Now every question lands on the same record.'
    : 'Six fair questions, four places for them to get lost.';
  $('#askF').textContent = i ? 'Ask again and watch both sides get the answer.' : 'Tap any question to send it.';
  if (gs) gs.from(MID.firstChild, { y: 16, opacity: 0, duration: 0.45, ease: 'power3.out', clearProps: 'all' });
});

// people: a small face and a full empathy map
const PP = [
  [
    'priya',
    'Priya Nair',
    '26, front-end developer, looking. Pune',
    'Just tell me what happens next. I’ll be ready.',
    [
      '“I applied to twelve jobs and heard back from two.”',
      '“Did anyone even open my resume?”',
      'Applies widely, keeps a CV per role, checks her phone for unknown numbers',
      'Ignored, and slightly out of control',
    ],
    ['No status after applying', 'Calls at odd times with no context', 'Interview details lost in chat'],
    'A Job Journey where every stage is visible and every invite can be answered on the spot.',
    'web-journey',
    'The Job Journey: selected, task, interview, hired',
    844,
  ],
  [
    'arjun',
    'Arjun Mehta',
    '32, recruiter, IT services. Mumbai',
    'I spend more time scheduling interviews than hiring people.',
    [
      '“Has anyone already called this candidate?”',
      '“Is this person actually going to join?”',
      'Screens hundreds of profiles a week, lines up panels, chases confirmations',
      'Busy, but not in control',
    ],
    [
      'Rounds spread across email and sheets',
      'Duplicate calls inside his own team',
      'People who drop out after the offer',
    ],
    'A three-phase pipeline with rounds set per job, and invites that offer several times at once.',
    'web-pipeline',
    'The pipeline: application, interview, decision',
    876,
  ],
  [
    'kavita',
    'Kavita Rao',
    '41, HR head and company admin. Mumbai',
    'Who spent our budget, and what did we get for it?',
    [
      '“I need to know who on my team can see which candidates.”',
      '“Are these boosts actually bringing us applicants?”',
      'Manages seats, subscriptions and job boosts',
      'Responsible, without the right tools',
    ],
    ['No control over who can open what', 'Spending that can’t be traced to a result'],
    'Access set by checkbox, limited per job, with a budget cap and spend tied to applicants.',
    'web-analytics',
    'Analytics: visits, applications and hires',
    877,
  ],
];
$('#ppl .tabs3').innerHTML = PP.map(
  ([k, n, m], i) =>
    `<button type="button" data-p="${i}"><img src="${SITE}case-studies/approach/images/person-${k}.webp" width="192" height="192" alt=""><span><b>${n}</b>${['Candidate', 'Recruiter', 'HR head'][i]}</span></button>`,
).join('');
const person = (i) => {
  const [, , m, q, map, fr, op, im, al, h] = PP[i];
  $$('#ppl [data-p]').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('#pp').innerHTML =
    `<div><p class="mt3">${m}</p><blockquote>“${q}”</blockquote><dl class="emp4">${['Says', 'Thinks', 'Does', 'Feels'].map((t, j) => `<div><dt>${t}</dt><dd>${map[j]}</dd></div>`).join('')}</dl></div><div><h4>Gets in the way</h4><ul>${fr.map((f) => `<li>${f}</li>`).join('')}</ul><h4>So I designed</h4><p>${op}</p><div class="win"><i class="tl3" aria-hidden="true"></i><img src="${SITE}case-studies/approach/images/${im}.webp" width="1500" height="${h}" alt="${al}"></div></div>`;
  if (gs)
    gs.from('#pp>div', { y: 14, opacity: 0, duration: 0.45, stagger: 0.08, ease: 'power3.out', clearProps: 'all' });
};
$('#ppl').addEventListener('click', (e) => {
  const b = e.target.closest('[data-p]');
  if (b) person(+b.dataset.p);
});
person(0);

// who gives, who gains
const AV = [...$('#trioA').children],
  PULL = [
    [
      'Priya taps Accept',
      0,
      1,
      'Arjun’s pipeline updates without a phone call. Her shortcut creates the information he needs.',
    ],
    ['Arjun boosts a job', 1, 2, 'Kavita’s spend report writes itself, with the applicants that boost brought in.'],
    [
      'Arjun adds a form field',
      1,
      0,
      'He learns more, and Priya does the work. So every extra field had to earn its place.',
    ],
    [
      'Kavita limits access',
      2,
      1,
      'She gets control and he gets fewer people in view. So access is set per job, not all or nothing.',
    ],
  ];
const goPull = stepper(
  $('#pullB'),
  PULL.map((p) => p[0]),
  (i) => {
    const [, f, t, x] = PULL[i];
    AV.forEach((a, j) => {
      a.className = j === f ? 'fr' : j === t ? 'to' : '';
    });
    $('#pullT').textContent = x;
  },
);

// chain: the brief had the first link only
const LK = [
  ['Applied', 'In the brief. By the candidate, for a job.'],
  ['Actioned', 'Missing. Shortlisted or scheduled by a named person.'],
  ['Responded', 'Missing. The candidate accepts, reschedules or declines.'],
  ['Closed', 'Missing. Hired, or recorded as a drop-off.'],
];
$('#links').innerHTML = LK.map(
  ([t, p], i) =>
    `<div class="${i ? 'miss' : ''}"><svg viewBox="0 0 260 110" aria-hidden="true">${i ? '<rect class="gh" x="-14" y="24" width="288" height="62" rx="31"/>' : ''}<rect class="ln" x="-14" y="24" width="288" height="62" rx="31"/></svg><h3>${t}</h3><p>${p}</p></div>`,
).join('');

// decision 1: find the time. Company on the left, Priya on the right; |1 marks Priya
const MSG = [
    'Hello Priya, thanks for applying!',
    'Please keep your documents ready.',
    'Sure, will do.|1',
    'Our office is near the metro.',
    'Which floor is it?|1',
    'Third. Security will guide you.',
    'Please fill this form before we meet.',
    'Done!|1',
    'Great. We may move the round, will confirm.',
    'Interview is Thursday 11:00, link will follow.',
    'Do you have a portfolio?',
    'Yes, sending it now.|1',
    'Received, thank you.',
    'Please also carry one ID.',
    'Is parking available?|1',
    'Yes, behind the building.',
  ],
  TM = (j) => `10:${String(12 + j * 3).padStart(2, '0')}`;
const thread = () => {
  let last = '';
  return MSG.map((m, j) => {
    const [x, me] = m.split('|'),
      w = me ? 'You' : 'Kiran Softworks',
      nw = w !== last;
    last = w;
    return `<li class="${me ? 'me' : 'co'}${nw ? ' nw' : ''}">${nw && !me ? '<i aria-hidden="true">K</i>' : ''}<div>${nw ? `<small>${w}</small>` : ''}<button type="button"${j === 9 ? ' data-t="a"' : ''}>${x}<time>${TM(j)}</time></button></div></li>`;
  }).join('');
};
const TOP = (t) =>
  `<div class="stt" aria-hidden="true"><span>9:41</span><span>●●●</span></div><header>${svg('M12 4l-6 6 6 6', 20)}${t}</header>`;
let t0 = 0;
const took = () => ((performance.now() - t0) / 1000).toFixed(1),
  times = {};
const say = () => {
  $('#cT').textContent =
    times.a && times.b
      ? `In chat: ${times.a} s. On the timeline: ${times.b} s.`
      : times.a
        ? `Found in ${times.a} s.`
        : times.b
          ? `Found in ${times.b} s.`
          : '';
};
const goFind = stepper($('#cB'), ['In chat', 'On the timeline'], (i) => {
  $('#cS').innerHTML = i
    ? `${TOP('<b>My Jobs / Selected</b>')}<div class="jj"><div class="jc"><i>K</i><p><b>Front-end developer</b>Kiran Softworks, Pune</p></div><ol><li class="in"><b>Applied</b>With your front-end CV</li><li class="in"><b>Selected</b>Shortlisted by Kiran Softworks</li><li class="in"><b>Interview</b><button type="button" data-t="b"><b>Thursday, 11:00</b>Video call, 45 minutes<span><em>Accept</em><em>Reschedule</em></span></button></li><li><b>Hired</b></li></ol></div>`
    : `${TOP('<i>K</i><p><b>Kiran Softworks</b>Front-end developer</p>')}<ul class="chat" tabindex="0" role="region" aria-label="Chat between Priya and Kiran Softworks, 16 messages"><li class="day">24 September</li>${thread()}</ul><div class="typ" aria-hidden="true">Message Kiran Softworks</div>`;
  $('#cS').insertAdjacentHTML(
    'beforeend',
    cover(i ? 'Now on the timeline' : 'First, in the chat', 'When is the interview? Find it and tap it.'),
  );
  t0 = 0;
  say();
  if (gs)
    gs.from('#cS>*', {
      x: i ? 26 : -26,
      opacity: 0,
      duration: 0.4,
      stagger: 0.04,
      ease: 'power3.out',
      clearProps: 'all',
    });
});
$('#cS').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if ('start' in b.dataset) {
    $('#cS .gcov').remove();
    t0 = performance.now();
    $('#cT').textContent = 'The clock is running.';
    return;
  }
  if (!t0) return;
  if (b.dataset.t) {
    const k = b.dataset.t;
    times[k] = took();
    t0 = 0;
    b.classList.add('hit');
    say();
    $('#cT').insertAdjacentHTML(
      'beforeend',
      `<button type="button" class="btn k" data-o="${k === 'a' ? 1 : 0}">Try ${k === 'a' ? 'the timeline' : 'the chat'}</button>`,
    );
  } else $('#cT').textContent = 'Not that one. Keep looking.';
};
$('#cT').onclick = (e) => {
  if (e.target.dataset.o) goFind(+e.target.dataset.o);
};

// decision 2: the real card, and what it does to the person on it
const CALLS = [
  [['Mitra & Co', 'Unlocked your profile for an accountant role. Free to talk?']],
  [
    ['Unknown number', 'Missed call'],
    ['Unknown number', 'Missed call'],
    ['A company you never applied to', '“Are you looking for a change?”'],
    ['The same company, someone else', '“Did we speak earlier?”'],
    ['Unknown number', 'Missed call, 3 times'],
  ],
];
const goMask = stepper($('#mB'), ['Masked until unlocked', 'Open to everyone'], (i) => {
  $('#mV').classList.toggle('all', !!i);
  $('#mN').textContent = i ? 'The candidate’s phone, by lunch' : 'The candidate’s phone, one relevant message';
  $('#mL').innerHTML = CALLS[i].map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');
  if (gs)
    gs.from('#mL li', { y: -18, opacity: 0, duration: 0.4, stagger: 0.13, ease: 'power3.out', clearProps: 'all' });
});

// decision 3: rings over the two real screens. Boxes are left, top, width, height in percent
const PARTS = [
  [
    'Getting around',
    [
      [
        [5.5, 2, 89, 11.5],
        [94, 25.5, 6, 40],
      ],
      'A light top bar, and a small rail for the four things people come back for.',
    ],
    [[[0, 7.5, 15.5, 92.5]], 'A sidebar that stays put through hours of switching.'],
  ],
  [
    'How much at once',
    [[[17.5, 50, 65, 11.5]], 'One search box, and room around it.'],
    [[[17.5, 20, 80, 80]], 'Stats, shortcuts and live jobs in a single view.'],
  ],
  [
    'What they share',
    [
      [
        [9, 5, 11, 5.5],
        [71, 52.5, 9, 6.5],
        [5.5, 87, 44, 13],
      ],
      'The same logo, button and job card.',
    ],
    [
      [
        [1.5, 1, 11.5, 5.5],
        [88, 64.5, 9.5, 5],
        [18, 70.5, 25.5, 29.5],
      ],
      'The same logo, button and job card.',
    ],
  ],
];
const goNav = stepper(
  $('#nB'),
  PARTS.map((p) => p[0]),
  (i) => {
    $$('#nS figure').forEach((f, k) => {
      const [bx, t] = PARTS[i][k + 1],
        w = f.querySelector('.win');
      w.querySelectorAll('.rg').forEach((x) => x.remove());
      w.insertAdjacentHTML(
        'beforeend',
        bx
          .map(
            (b) =>
              `<span class="rg" style="left:${b[0]}%;top:calc(26px + (100% - 26px)*${b[1] / 100});width:${b[2]}%;height:calc((100% - 26px)*${b[3] / 100})"></span>`,
          )
          .join(''),
      );
      f.querySelector('figcaption span').textContent = t;
    });
    if (gs)
      gs.from('#nS .rg', {
        scale: 1.12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'back.out(2)',
        clearProps: 'transform,opacity',
      });
  },
);

// the shipped web screens
const TOUR = [
  ['Dashboard', 'web-dashboard', 'The four things recruiters open most, one click away.', 844],
  ['Pipeline', 'web-pipeline', 'Any mix of rounds, set per job, with the whole team looking at the same list.', 876],
  ['Candidate review', 'web-candidates', 'Everything needed to decide, with the next action beside the name.', 877],
  ['Schedule', 'web-schedule', 'Suggest several times, add the panel, send once.', 1041],
  ['Database', 'web-database', 'Search, filter and match for free. Contact details unlock one person at a time.', 872],
  ['Analytics', 'web-analytics', 'Visits, applications and hires, by month and by sector.', 877],
  ['Job Journey', 'web-journey', 'Every stage visible, and the task sits right under it.', 844],
  ['My CV', 'web-resume', 'One person, several resumes, picked when applying.', 895],
];
const goTour = stepper(
  $('#tour .pick'),
  TOUR.map((t) => t[0]),
  (i) => {
    const [t, f, c, h] = TOUR[i],
      m = $('#tI');
    m.src = `${SITE}case-studies/approach/images/${f}.webp`;
    m.height = h;
    m.alt = `${t}: ${c}`;
    $('#tC').innerHTML = `<b>${t}</b>${c}`;
    if (gs)
      gs.fromTo(
        m,
        { opacity: 0, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out', clearProps: 'all' },
      );
  },
);

// tests: group sizes come from the shared formula, so they always match the rates shown
const T = (from, to, wk, unit) => {
  const n = perGroup(from / 100, to / 100);
  return [
    [from + '%', 'assumed today'],
    [to + '%', 'worth shipping at'],
    [n.toLocaleString('en-IN'), unit + ' in each group'],
    [Math.max(2, Math.ceil((2 * n) / wk)) + ' weeks', 'at ' + wk + ' a week, two at least'],
  ];
};
tests([
  {
    t: 'Reply on the timeline, or in chat?',
    h: 'If the invite sits on the Job Journey, more people will answer within a day, because the question and the reply are in one place.',
    a: [
      'A. Invite as a chat message',
      '<span class="bub"><small>Kiran Softworks</small>Are you free on Thursday at 11?</span><span class="bub">Also, please share your documents.</span>',
    ],
    b: [
      'B. Invite on the timeline',
      '<span class="big2">Video interview</span><span class="chp"><i>Thu 11:00</i><i>Thu 16:00</i></span><span class="chp"><i class="k">Accept</i><i>Other time</i></span>',
    ],
    how: 'Split by employer account, so one team never sees both',
    m: 'Invites answered within 24 hours',
    g: 'Candidate messages asking “any update?”',
    r: 'Ship B if it wins and the guardrail doesn’t rise',
    plan: T(45, 60, 150, 'invites'),
  },
  {
    t: 'One time, or several?',
    h: 'If a recruiter must offer at least two times, more interviews will be agreed in one exchange.',
    a: ['A. One time', '<span class="big2">Pick a time</span><span class="chp"><i>Thu 11:00</i></span>'],
    b: [
      'B. Two or more',
      '<span class="big2">Pick a time</span><span class="chp"><i>Thu 11:00</i><i>Thu 16:00</i><i>Fri 10:30</i></span>',
    ],
    how: 'Split by job',
    m: 'Interviews confirmed in one exchange',
    g: 'Time a recruiter spends on each invite',
    r: 'Ship B if recruiters lose under 20 seconds an invite',
    plan: T(40, 55, 150, 'invites'),
  },
  {
    t: 'What should the locked profile lead with?',
    h: 'If the match is shown above the locked number, more unlocks will turn into interviews.',
    a: [
      'A. Number first',
      '<span class="big2">Number hidden</span><span class="chp"><i class="k">View number</i></span>',
    ],
    b: [
      'B. Match first',
      '<span class="big2" style="color:var(--c)">4 of 5 skills match</span><span class="chp"><i class="k">View number</i></span>',
    ],
    how: 'Split by recruiter',
    m: 'Unlocked profiles that reach an interview',
    g: 'Unlocks per search',
    r: 'Ship B even if unlocks fall, as long as interviews rise',
    plan: T(20, 30, 200, 'unlocks'),
  },
  {
    t: 'Is Flipflop fair?',
    h: 'If the candidate can add their side before it’s final, more records will be accepted by both.',
    a: ['A. Logged by the recruiter', '<span class="bub"><small>Arjun, recruiter</small>Didn’t join.</span>'],
    b: [
      'B. Both sides heard',
      '<span class="bub"><small>Arjun, recruiter</small>Didn’t join.</span><span class="bub me"><small>Priya, candidate</small>The start date moved by a month.</span>',
    ],
    how: 'Split by employer account',
    m: 'Records neither side disputes',
    g: 'Share of drop-offs that get logged at all',
    r: 'Ship B unless logging falls by more than a tenth',
    plan: T(60, 75, 40, 'records'),
  },
]);
calculator(
  [
    ['Timeline reply', [45, 60]],
    ['Several times', [40, 55]],
    ['Match first', [20, 30]],
  ],
  150,
  'applications',
);

// the application moves along the bar, in the lane of whoever holds it
const secs = ['post', 'screen', 'people', 'silence', 'talks', 'offer', 'log', 'joining'].map((i) => $('#' + i)),
  li = $$('.line li'),
  mv = $('.lanes i'),
  SIDE = [1, 1, 0, 0, 1, 0, 1, 0, 0];
reader([...secs, $('#out')], (k, p, ch) => {
  const i = Math.max(0, Math.min(k, 7)),
    w = mv.parentNode.clientWidth;
  mv.style.transform = `translate(${Math.min(w - 28, Math.max(0, ((i + (k > 7 ? 1 : k < 0 ? 0 : p)) / 8) * (w - 28)))}px,${SIDE[Math.max(k, 0)] ? 16 : 0}px)`;
  if (ch) li.forEach((l, j) => l.classList.toggle('on', j === i));
});

if (gs) {
  // hero: the application fills in, one side at a time
  const f = $$('#file li');
  f.slice(1).forEach((l) => l.classList.remove('in'));
  gs.from('.seats .hand', { x: -60, opacity: 0, duration: 1.2, ease: 'power3.out', clearProps: 'all' });
  gs.from('.seats .desk', { x: 70, opacity: 0, duration: 1.2, ease: 'power3.out', clearProps: 'all' });
  gs.from('.seats .who', { y: 18, opacity: 0, duration: 0.6, stagger: 0.35, delay: 0.5, ease: 'power3.out' });
  gs.from('#file', { y: 60, opacity: 0, duration: 0.9, delay: 0.35, ease: 'power3.out', clearProps: 'y,opacity' });
  f.slice(1).forEach((l, i) => gs.delayedCall(1.7 + i * 0.75, () => l.classList.add('in')));
  $$('.big').forEach(litUp);
  // chain: the missing links draw themselves in as you read
  const ln = $$('#links .miss .ln');
  gs.set(ln, { strokeDasharray: 660, strokeDashoffset: 660 });
  ln.forEach((l, i) =>
    scrub($('#links'), (p) => gs.set(l, { strokeDashoffset: 660 * (1 - clamp01(p * 3 - i)) }), 0.62, 0.22),
  );
  // one application, seven steps, both seats
  const st = $('#drill .stage'),
    sh = ['home', 'cv', 'selected', 'review', 'plan', 'invite', 'hired'],
    al = [
      'Priya finds a job',
      'Priya picks a CV',
      'Her Job Journey shows she is shortlisted',
      'Arjun reviews her task',
      'Arjun offers interview times',
      'Priya picks a time',
      'Priya is hired',
    ];
  st.innerHTML = sh.map((s, i) => `<approach-app shot="${s}" aria-label="${al[i]}"></approach-app>`).join('');
  const ap = [...st.children];
  drill($('#drill'), $$('#drill .loop li'), (q, i) => ap.forEach((a, j) => a.classList.toggle('at', i === j)));
}

// tabs turn as you scroll; the parts you can play with say so
scrollTabs($$('#how button'), goHow, $('#hw'));
scrollTabs($$('#ppl [data-p]'), person, $('#ppl'), { above: true });
scrollTabs($$('#tour .pick button'), goTour, $('#tour'), { step: 0.2 });
scrollTabs($$('#pullB button'), goPull, $('#pullW'), { pass: true });
scrollTabs($$('#mB button'), goMask, $('#mW'), { pass: true });
scrollTabs($$('#nB button'), goNav, $('#nW'), { pass: true });
{
  const a = $('#ask');
  SD[0].firstElementChild.classList.add('nudge');
  invite(a);
}
