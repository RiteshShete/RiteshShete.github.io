// Ibis page
const FIVE = [
    ['Farida', 'Farida Shaikh', 'Admin', '6 April'],
    ['Anand', 'Anand Kulkarni', 'Lead auditor', '27 April'],
    ['Neha', 'Neha Bhat', 'Auditor', '20 April'],
    ['Thomas', 'Thomas Varghese', 'Reviewer'],
    ['Sudha', 'Sudha Raman', 'Chief auditor'],
  ],
  photo = (n) => `<img src="images/person-${n.toLowerCase()}.webp" alt="" width="420" height="420" />`,
  still = (shot, label, wide = innerWidth > 760) =>
    `<ibis-app ${wide ? 'wide' : ''} shot="${shot}" ${label ? `aria-label="${label}"` : 'aria-hidden="true"'}></ibis-app>`;
// people sign in the order they were done with the file: the lead has it last before the review
$('#slip').innerHTML = [0, 2, 1, 3, 4]
  .map((k) => {
    const [n, f, r, d] = FIVE[k];
    return `<li class="${n === 'Thomas' ? 'now' : ''}"><div><b>${f}</b><small>${r}${d ? ', ' + d : ''}</small></div>${d ? `<span class="sg" aria-label="Signed">${n}</span>` : `<em>${n === 'Thomas' ? 'Has it now' : 'Signs last'}</em>`}</li>`;
  })
  .join('');

const how = [
  ['Score', 'risk', 'Five answers give each process a risk score. The score decides how often it’s audited.'],
  ['Pick', 'assign', 'Farida opens the audit and picks who leads it. From now on it always has an owner.'],
  ['Announce', 'announce', 'The announcement fills itself in from the program. One tap tells every department.'],
  ['Prove', 'question', 'Neha adds evidence to a checkpoint. Anand’s question lands right beside it.'],
  ['Review', 'review', 'Thomas reads the report with the proof behind it. He can approve it or send it back.'],
  ['Observe', 'observe', 'Neha writes down what has to change. It can’t be saved without a person to fix it.'],
  ['Sign', 'closed', 'Sudha signs, and the file closes. Its observation stays open in Follow-up until it’s fixed.'],
];
const goHow = stepper(
  $('#how'),
  how.map((h, i) => `${i + 1}<span>. ${h[0]}</span>`),
  (i) => {
    const t = document.createElement('template');
    t.innerHTML = still(how[i][1], `Ibis screen: ${how[i][0]}`);
    t.content.firstElementChild.id = 'howApp';
    $('#howApp').replaceWith(t.content);
    $('#howGo').dataset.shot = how[i][1];
    $('#howT').textContent = how[i][0];
    $('#howP').textContent = how[i][2];
    if (gs)
      gs.fromTo(
        [$('#howT'), $('#howP')],
        { x: 14, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.35, stagger: 0.05, overwrite: true },
      );
  },
);

// one question, asked in three places and then in one
$('#desk').innerHTML =
  `<div class="bit"><h4>Audit-tracker.xlsx</h4><table><tr><th>Audit</th><th>Status</th></tr><tr><td>Supplier onboarding</td><td><mark>In progress</mark></td></tr><tr><td>Travel claims</td><td>In progress</td></tr><tr><td>Scrap sales</td><td>Pending</td></tr></table></div><div class="bit"><h4>Re: Re: Bank detail checks</h4><ul><li><b>Neha</b> <mark>Sent it on Friday.</mark></li><li><b>Anand</b> Which one? There are two in the folder.</li><li><b>Farida</b> Adding Thomas to this mail.</li></ul></div><div class="bit"><h4>Shared folder</h4><ul><li>Call-log-<mark>final</mark>.xlsx</li><li>Call-log-<mark>final-2</mark>.xlsx</li><li>Checklist-new.xlsx</li><li>Old, do not use</li></ul></div><div class="allin"><strong>Waiting for Anand to check the evidence</strong><span>Step 3 of 6. Version 2 of the call log, with Neha’s note beside it.</span></div>`;
const goGather = stepper($('#gB'), ['The sheet', 'The inbox', 'The folder', 'One file'], (i) => {
  $('#desk').classList.toggle('one', i === 3);
  $$('#desk .bit').forEach((b, j) => b.classList.toggle('at', i === j));
  $('#gT').innerHTML =
    '<b>Is this audit ready for review?</b> ' +
    [
      'The sheet says “In progress”. It says that about nearly every audit.',
      'The inbox says something was sent. It doesn’t say who has to act on it.',
      'The folder has two final versions. Neither one says it was approved.',
      'Not yet, and now you know who to ask. (The example is made up.)',
    ][i];
});

// one audit, counted: who has the file next, and what each “no” adds
const HAND = [
    ['Farida', 'picks a lead'],
    ['Anand', 'picks a writer'],
    ['Neha', 'writes the program'],
    ['Anand', 'checks it'],
    ['Thomas', 'approves it', 0, ['Neha', 'Anand', 'Thomas'], 'the program'],
    ['Anand', 'announces and assigns'],
    ['Neha', 'adds evidence'],
    ['Anand', 'checks it', 1, ['Neha', 'Anand'], 'the evidence'],
    ['Thomas', 'reviews the report', 2, ['Anand', 'Thomas'], 'the report'],
    ['Neha', 'adds observations'],
    ['Sudha', 'signs', 3, ['Anand', 'Thomas', 'Sudha'], 'the last signature'],
  ],
  no = [0, 0, 0, 0];
const drawHand = (hit) => {
  const l = HAND.flatMap(([n, t, k, x]) => [
    `<li>${photo(n)}<b>${n}</b><small>${t}</small></li>`,
    ...(x && no[k] ? x.map((m) => `<li class="ex" data-n="${k}">${photo(m)}<b>${m}</b><small>again</small></li>`) : []),
  ]);
  $('#hP').innerHTML = l.join('');
  const n = l.length - 1,
    c = no.filter(Boolean).length;
  $('#hN').innerHTML = `${n}<small> handovers</small>`;
  $('#hT').textContent = c
    ? `${c === 4 ? 'Four people said no once each, and the file moved' : c === 1 ? 'One “no”, and the file moves' : `${c} of them, and the file moves`} ${n - 10} more times. Every one is a place to stop if nobody knows whose turn it is.`
    : 'That’s one audit where everyone says yes the first time.';
  if (gs && hit !== undefined && no[hit])
    gs.from(`#hP [data-n="${hit}"]`, { scale: 0.5, opacity: 0, duration: 0.4, stagger: 0.07, ease: 'back.out(1.8)' });
};
$('#hB').innerHTML = HAND.filter((h) => h[3])
  .map((h) => `<button type="button" aria-pressed="false">Send back ${h[4]}</button>`)
  .join('');
$('#hB').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const k = [...$('#hB').children].indexOf(b);
  no[k] ^= 1;
  b.setAttribute('aria-pressed', !!no[k]);
  drawHand(k);
};
drawHand();
invite($('#hB').firstElementChild);

// the risk score, with the points and limits of the product
const RQ = [
    'If it stops, does the business stop?',
    'How much money goes through it?',
    'How many transactions a year?',
    'How much of it is done by hand?',
    'Can it break a law or a promise?',
  ],
  RL = ['Low', 'Medium', 'High', 'Critical'],
  PRE = [
    ['Pays suppliers', [2, 2, 2, 1, 2]],
    ['Runs by itself, but can break the law', [3, 3, 3, 0, 3]],
    ['The visitor book', [0, 0, 1, 1, 0]],
  ];
let ans = [...PRE[0][1]],
  lawUp = false;
$('#sQ').innerHTML = RQ.map(
  (q, i) =>
    `<div class="sq"><span id="sq${i}">${q}</span><div role="group" aria-labelledby="sq${i}">${RL.map((l, k) => `<button type="button" data-q="${i}" data-k="${k}">${l}</button>`).join('')}</div></div>`,
).join('');
$('#sB').innerHTML = PRE.map(([t]) => `<button type="button">${t}</button>`).join('');
const drawScore = () => {
  const t = ans.reduce((a, k) => a + 3 + 2 * k, 0),
    was = t > 40 ? 0 : t > 30 ? 1 : t > 20 ? 2 : 3,
    i = lawUp && ans[4] === 3 ? Math.max(0, was - 1) : was,
    y = i + 1;
  $$('#sQ button').forEach((b) => b.setAttribute('aria-pressed', ans[b.dataset.q] === +b.dataset.k));
  [...$('#sB').children].forEach((b, k) => b.setAttribute('aria-pressed', String(PRE[k][1]) === String(ans)));
  $('#sR').className = 'res r' + i;
  $('#sR').innerHTML =
    `<div class="num">${t}<small> of 45</small></div><h3>${RL[3 - i]}: audit it ${i ? `every ${y} years` : 'every year'}</h3><div class="yrs" role="img" aria-label="${Math.ceil(12 / y)} audits in the next 12 years">${Array.from({ length: 12 }, (_, k) => `<i class="${k % y ? '' : 'on'}"></i>`).join('')}</div><p class="small">${12 / y} audits in the next 12 years</p>${i !== was ? `<p class="nt">By points alone this is ${RL[3 - was]}. The law answer moves it up one level.</p>` : ans.includes(0) && t > 30 ? '<p class="nt">One “Low” is in there, so the points alone can’t make this Critical.</p>' : ''}`;
};
$('#sQ').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  ans[b.dataset.q] = +b.dataset.k;
  drawScore();
};
$('#sB').onclick = (e) => {
  const k = [...$('#sB').children].indexOf(e.target.closest('button'));
  if (k < 0) return;
  ans = [...PRE[k][1]];
  drawScore();
};
$('#sU').onclick = () => {
  lawUp = !lawUp;
  $('#sU').setAttribute('aria-pressed', lawUp);
  // the rule only shows on a process that can break the law
  if (lawUp && ans[4] !== 3) ans = [...PRE[1][1]];
  drawScore();
};
drawScore();

const role = [
  {
    s: 'dash',
    d: 'Opens each audit and picks who leads it',
    w: 'Every start and every check on progress was a round of messages.',
    b: 'One list of open audits. Each has a name, and how long it has waited.',
  },
  {
    s: 'checks',
    d: 'Picks the team, checks the program and the evidence, and submits the report',
    w: 'The program, the checklist and the mails had to be kept in step by hand.',
    b: 'An announcement that fills itself in from the program, and one button that assigns several checkpoints.',
  },
  {
    s: 'question',
    d: 'Writes the program, collects the evidence, and adds the observations',
    w: 'Evidence went out in one mail. The question about it came back in another.',
    b: 'The evidence and everything said about it, on one page.',
  },
  {
    s: 'review',
    d: 'Approves the program and the report, or sends them back',
    w: 'Nobody else could see how far a review had got, or why something came back.',
    b: 'Two buttons. Sending something back needs a reason, and everyone on the audit can read it.',
  },
  {
    s: 'sign',
    d: 'Signs it, and answers for the whole year',
    w: 'There was no live view. To know where things stood, they had to ask.',
    b: 'One signature that closes the file, and the right to send it back even at the last step.',
  },
];
$('#rB').innerHTML = FIVE.map(
  ([n, f, r]) =>
    `<button type="button"><span><b>${innerWidth > 1000 ? f : n}</b><small>${r}</small></span><span class="sg" aria-hidden="true">${n}</span></button>`,
).join('');
const rb = [...$('#rB').children],
  goRole = (i) => {
    rb.forEach((b, j) => {
      b.setAttribute('aria-pressed', i === j);
      b.classList.toggle('in', j <= i);
    });
    const [n, f, r] = FIVE[i],
      o = role[i];
    $('#rC').innerHTML =
      `<div class="who">${photo(n)}<div><h3>${o.d}</h3><p class="small" style="margin-top:4px">${f}, ${r.toLowerCase()}</p></div></div><dl><div><dt>In the way</dt><dd>${o.w}</dd></div><div><dt>What we designed</dt><dd>${o.b}</dd></div></dl>${still(o.s, `The screen ${n} works on`, true)}`;
    if (gs)
      gs.from('#rC .who,#rC dl>div,#rC ibis-app', {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
      });
  };
rb.forEach((b, i) => (b.onclick = () => goRole(i)));
goRole(0);

// findings: a tab, what we saw, what has to change, and the piece of the product that does it [shot, left, top]
const find = [
  [
    'In pieces',
    'One audit lived in several systems, and none of them had all of it.',
    'Program, evidence, comments and report belong to one file.',
    ['announce', 172, 58, 1000],
  ],
  [
    'Run by reminders',
    'Work moved when someone sent a message, not when the step before it was done.',
    'Finishing a step hands the file to the next person, by name.',
    ['field', 720, 236, 470],
  ],
  [
    'No live view',
    'Leaders learned about a stuck audit when they asked. By then it was late.',
    'The first screen counts what’s stuck before it lists what’s open.',
    ['dash', 180, 108, 820],
  ],
  [
    'Reviews go quiet',
    'A report went off to be reviewed and nobody could see what happened to it there.',
    'A review is a step like any other. It has a name and a state, and sending back needs a reason.',
    ['review', 172, 58, 1000],
  ],
  [
    'Hard to find again',
    'Last year’s audit is the best start for this year’s. It took a search through old folders.',
    'A signed file moves to Past audits, with its evidence, and can’t be changed.',
    ['past', 180, 68, 640],
  ],
];
$('#fB').className = 'dtabs';
const goFind = stepper(
  $('#fB'),
  find.map((f) => f[0]),
  (i) => {
    const [t, a, b, [s, x, y, w = 620]] = find[i];
    $('#fC').innerHTML =
      `<dl><div><dt>Finding ${i + 1}</dt><dd>${a}</dd></div><div><dt>Action</dt><dd>${b}</dd></div></dl><div class="crop" style="--x:${x};--y:${y};--w:${w}">${still(s, `Part of an Ibis screen: ${t}`, true)}</div>`;
    if (gs) gs.from('#fC>*', { y: 18, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'power3.out' });
  },
);

// decision 1: find the audit that needs you, with and without a name in the status
const AU = [
  ['Travel claims', 'Vikram', 'add evidence'],
  ['Scrap sales', 'Ritu', 'announce the audit'],
  ['Warranty claims', 'Thomas', 'review the report'],
  ['Tool store', 'Vikram', 'add evidence'],
  ['Canteen contracts', 'Neha', 'answer a question'],
];
let d1m = 0,
  tries = 0,
  mine = -1;
const best = [0, 0],
  d1Say = (t) => ($('#d1S').textContent = t),
  goD1 = stepper($('#d1B'), ['“In progress”', '“Waiting for”'], (i) => {
    d1m = i;
    tries = 0;
    const was = mine;
    while (mine === was) mine = 1 + ((Math.random() * 5) | 0);
    const l = [...AU];
    l.splice(mine, 0, ['Supplier onboarding', 'Anand', 'check the evidence']);
    $('#d1T').innerHTML =
      `<div class="uic">${l.map(([a, n, w], k) => `<button type="button" data-k="${k}"><b>${a}</b>${i ? `<span class="wait">${FIVE.some((f) => f[0] === n) ? photo(n) : ''}<span>Waiting for <b>${n}</b> to ${w}</span></span>` : '<span class="dotw">In progress</span>'}</button>`).join('')}</div>`;
    d1Say(i ? 'Same six audits. The status is a sentence now.' : 'Six audits, and every one of them is “In progress”.');
  });
$('#d1T').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b || $('#d1T .yes')) return;
  tries++;
  if (+b.dataset.k !== mine) {
    b.classList.add('no');
    return d1Say(
      d1m
        ? 'That one names someone else.'
        : `Not that one. ${tries === 1 ? 'The list couldn’t tell you.' : `That’s ${tries} opened for nothing.`}`,
    );
  }
  b.classList.add('yes');
  best[d1m] = tries;
  d1Say(
    best[0] && best[1]
      ? `“In progress” took you ${best[0]} ${best[0] > 1 ? 'tries' : 'try, by luck'}. A name took ${best[1]}.`
      : d1m
        ? 'Found it. The name did the work.'
        : `Found it in ${tries} ${tries > 1 ? 'tries' : 'try. That was luck'}. Now try the other list.`,
  );
};

// decision 2: the same page, for whoever has the file
const same = [
  ['assign', 'Farida sees step 1, and one button: assign a lead auditor.'],
  ['announce', 'Anand sees the same page at step 2. The button sends the announcement.'],
  ['field', 'Neha’s checkpoint is marked in the same list everyone else sees.'],
  ['review', 'Thomas gets step 4, with two ways to answer.'],
  ['sign', 'Sudha gets step 6: sign it, or send it back.'],
];
const goD2 = stepper(
  $('#d2B'),
  FIVE.map((f) => f[0]),
  (i) => ($('#d2A').innerHTML = `${still(same[i][0], `The audit page as ${FIVE[i][0]} sees it`)}<p>${same[i][1]}</p>`),
);

// decision 3: which file was approved?
const goD3 = stepper($('#d3B'), ['In the mail', 'In Ibis'], (i) => {
  const at = (t, k) => `<button type="button" class="att" data-k="${k}">${t}</button>`;
  $('#d3T').innerHTML = i
    ? `<div class="uic side"><div><b>Evidence</b>${at('Call log, version 2', 'y')}${at('Call log, version 1. Replaced, still here', 'n')}</div><div><p><b>Anand</b>Three of the 20 suppliers have no call. Is there a second log?</p><p><b>Neha</b>Yes, on another phone. Version 2 has all 20.</p><p class="ln">Anand approved version 2</p></div></div>`
    : `<div class="uic"><div class="mail"><b>Neha</b><small>Thursday</small><p>Here’s the call log for April.</p>${at('Call-log-April.xlsx', 0)}</div><div class="mail"><b>Neha</b><small>Friday</small><p>Sorry, use this one.</p>${at('Call-log-April-final.xlsx', 0)}</div><div class="mail"><b>Anand</b><small>Friday</small><p>Looks good now. Approved from my side.</p></div><div class="mail"><b>Neha</b><small>Friday</small><p>Two calls were missing. Added.</p>${at('Call-log-April-final-2.xlsx', 0)}</div></div>`;
  $('#d3S').textContent = i
    ? 'Same question, and the answer is written next to the file.'
    : 'Three files, and one “approved”.';
});
$('#d3T').onclick = (e) => {
  const b = e.target.closest('.att');
  if (!b) return;
  const k = b.dataset.k;
  $$('#d3T .att').forEach((a) => a.classList.remove('yes', 'no'));
  b.classList.add(k === 'y' ? 'yes' : 'no');
  $('#d3S').textContent =
    k === 'y'
      ? 'Yes. The approval names the version, and version 1 is still there for anyone who asks.'
      : k === 'n'
        ? 'That one was replaced. It’s kept, but it isn’t the approved one.'
        : 'Maybe. “Approved” doesn’t say which file, and a third one arrived after it. An auditor can’t accept “maybe”.';
};

// decision 4: every change writes a line, and so does undoing it
const FI = [
    ['Auditor', ['Neha', 'Vikram']],
    ['Due', ['24 April', '1 May']],
    ['Suppliers to check', ['20', '40']],
  ],
  val = [0, 0, 0],
  log = [
    ['10 April', 'Anand assigned this checkpoint to Neha'],
    ['8 April', 'Anand set it to 20 suppliers, due 24 April'],
    ['8 April', 'Copied from last year’s audit'],
  ];
let last = -1;
const d4 = () => {
  $('#d4C').innerHTML =
    `<h4>Bank details confirmed by a call back</h4><dl>${FI.map(([n, v], i) => `<div><dt>${n}</dt><dd>${v[val[i]]}</dd></div>`).join('')}</dl>`;
  $('#d4B').innerHTML =
    ['Change the auditor', 'Move the date', 'Check more'].map((t) => `<button type="button">${t}</button>`).join('') +
    `<button type="button" ${last < 0 ? 'disabled' : ''}>Undo</button>`;
  $('#d4L').innerHTML = log
    .slice(0, 4)
    .map(([a, b]) => `<li><time>${a}</time><span>${b}</span></li>`)
    .join('');
};
$('#d4B').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const k = [...$('#d4B').children].indexOf(b),
    i = k > 2 ? last : k,
    [n, v] = FI[i],
    was = v[val[i]];
  val[i] ^= 1;
  log.unshift([
    'Just now',
    `${k > 2 ? 'You undid a change.' : 'You changed it.'} ${n}: <s>${was}</s> ${v[val[i]]}${k > 2 ? '. That’s a line too' : ''}`,
  ]);
  last = k > 2 ? -1 : i;
  d4();
  $('#d4B').children[Math.min(k, 2)].focus({ preventScroll: true });
  if (gs) gs.from('#d4L li:first-child', { y: -18, opacity: 0, duration: 0.4, ease: 'power3.out' });
};
d4();

screens('ibis-app', [
  ['dash', 'Who has what'],
  ['cover', 'What’s been covered'],
  ['risk', 'Risk score'],
  ['list', 'Audits by quarter'],
  ['doc', 'Program document'],
  ['check', 'A program that was sent back'],
  ['announce', 'Announcement'],
  ['checks', 'Assign checkpoints'],
  ['question', 'Evidence and comments'],
  ['review', 'Report in review'],
  ['obs', 'Observations'],
  ['back', 'Send it back, with a reason'],
  ['past', 'Past audits'],
]);

const pill = (t, o) => `<span class="pill ${o ? 'o' : ''}">${t}</span>`;
tests([
  {
    t: 'Does a name move the file?',
    h: 'Because work waited for reminders, we believe naming the next person will make them act sooner.',
    a: ['A: the step', pill('Checkpoints: in progress')],
    b: ['B: the person', pill('Waiting for Neha to add evidence', 1)],
    how: 'A/B test, split by audit so a team never sees both.',
    m: 'Handovers picked up within two working days',
    g: 'Files sent on without anything added',
    r: 'Ship B if it wins. If people pass files on just to clear their name, the wording has to change.',
    plan: [
      ['45%', 'assumed baseline'],
      ['60%', 'target'],
      [perGroup(0.45, 0.6), 'handovers in each group'],
      [Math.ceil((2 * perGroup(0.45, 0.6)) / 60) + ' weeks', 'at 60 handovers a week'],
    ],
  },
  {
    t: 'Tabs, or a list of what’s left?',
    h: 'Because equal tabs hide what’s empty, we believe a list with marks gets more programs finished in one go.',
    a: [
      'A: tabs',
      '<div class="tb8"><span>Owners</span><span>Schedule</span><span>Documents</span><span>Objectives</span><span>Risks</span><span>Checkpoints</span><span>Data</span><span>Last year</span></div>',
    ],
    b: [
      'B: a list with marks',
      pill('Process owners: done') + pill('Schedule: still empty', 1) + pill('Checkpoints: done'),
    ],
    how: 'Usability test with lead auditors. Everyone fills in one program with each.',
    m: 'Programs complete at the first submit',
    g: 'Time to fill one in',
    r: 'B has to win on completeness without being slower.',
    plan: [
      ['50%', 'assumed baseline'],
      ['80%', 'target'],
      [perGroup(0.5, 0.8), 'programs in each group'],
      ['1', 'part left empty on purpose'],
    ],
  },
  {
    t: 'Do comments belong beside the evidence?',
    h: 'Because approvals and files drifted apart, we believe one page will cut the rounds a checkpoint needs.',
    a: ['A: comments on their own tab', pill('Evidence') + pill('Comments, 3 new')],
    b: ['B: side by side', pill('Call log, version 2') + pill('Anand: three have no call', 1)],
    how: 'A/B test, split by audit.',
    m: 'Checkpoints approved at the first or second look',
    g: 'Checkpoints approved in under a minute',
    r: 'Ship B if it wins and quick approvals don’t rise.',
    plan: [
      ['65%', 'assumed baseline'],
      ['78%', 'target'],
      [perGroup(0.65, 0.78), 'checkpoints in each group'],
      ['2 quarters', 'of audits to reach that'],
    ],
  },
  {
    t: 'How often should it remind you?',
    h: 'Because reminders were the old way of working, we believe one summary a day gets more done than a mail for every event.',
    a: ['A: a mail for every event', pill('Neha added a file') + pill('Vikram commented') + pill('Neha added a file')],
    b: ['B: one mail at nine', pill('Two audits are waiting for you', 1)],
    how: 'A/B test, split by person, over six weeks.',
    m: 'Mails that lead to an action the same day',
    g: 'Audits that wait more than a week',
    r: 'B wins ties, because it sends fewer mails. Anything urgent stays a separate mail.',
    plan: [
      ['20%', 'assumed baseline'],
      ['35%', 'target'],
      [perGroup(0.2, 0.35), 'mails in each group'],
      ['6 weeks', 'so the novelty wears off'],
    ],
  },
]);
calculator(
  [
    ['A name', [45, 60]],
    ['Side by side', [65, 78]],
    ['One mail', [20, 35]],
  ],
  60,
  'needed',
);

// the string runs along the steps of the audit
const li = $$('.line li'),
  secs = li.map((l) => $(l.firstElementChild.hash));
li[0].classList.add('on');
reader(secs, (k, p, ch) => {
  const q = Math.min(1, Math.max(0, k + p) / 8),
    w = $('.tape').clientWidth;
  $('.tape i').style.transform = `scaleX(${q})`;
  $('.tape b').style.transform = `translateX(${q * (w - 52)}px)`;
  $('.tape b').textContent = Math.round(q * 100) + '%';
  if (!ch) return;
  li.forEach((l, j) => {
    l.classList.toggle('on', j === Math.max(k, 0));
    l.firstElementChild.classList.toggle('on', j === k);
  });
});

// the relay: faces on the desk line, and a file that gets thicker as it goes
const X = [10, 30, 50, 70, 90],
  AT = [0, 2, 1, 2, 3, 2, 4],
  relay = $('#relay');
relay.innerHTML =
  FIVE.map(([n], i) => `<span style="left:${X[i]}%">${photo(n)}${n}</span>`).join('') +
  `<div class="fly" style="left:10%">${'<i></i>'.repeat(6)}<u></u><svg viewBox="32 12 86 40"><path class="string" d="M44 32C44 8 106 56 106 32S44 56 44 32" /><circle cx="44" cy="32" r="8" /><circle cx="106" cy="32" r="8" /></svg></div>`;
const faces = [...relay.querySelectorAll('span')],
  fly = $('.fly'),
  pages = [...fly.querySelectorAll('i')],
  put = (i) => {
    faces.forEach((f, j) => f.classList.toggle('at', j === AT[i]));
    pages.forEach((p, j) => (p.style.transform = `translateY(${j < i ? -4 - j * 5 : 6}px)`));
    fly.classList.toggle('tied', i === 6);
  };
put(0);

if (gs) {
  $$('.big').forEach(litUp);
  // hero: the signatures are written, then the file lands on Thomas
  gs.timeline({ defaults: { ease: 'power2.out' } })
    .from('.folder', { y: 70, opacity: 0, duration: 0.9 })
    .from('.slip', { y: -40, rotation: 5, opacity: 0, duration: 0.7 }, 0.45)
    .from(
      '.slip .sg',
      { clipPath: 'inset(-20px 100% -20px 0)', duration: 0.7, stagger: 0.45, ease: 'power1.inOut' },
      0.9,
    )
    .from('.slip .now', { backgroundColor: '#f0d9a600', boxShadow: 'inset 0 0 0 #a3283a', duration: 0.5 }, 2.4)
    .from('.slip em', { opacity: 0, x: -8, duration: 0.4, stagger: 0.12 }, 2.5);
  const ink = $('.ink'),
    L = ink.getTotalLength();
  gs.set(ink, { strokeDasharray: L, strokeDashoffset: L });
  scrub($('.why'), (p) => (ink.style.strokeDashoffset = L * (1 - p)), 0.75, 0.25);

  const scr = $('#scene'),
    sh = [
      ['assign', 'Pick a lead auditor'],
      ['doc', 'The program document, with one part left'],
      ['announce', 'The announcement, ready to send'],
      ['answer', 'A checkpoint with two versions of its evidence'],
      ['review', 'The report, waiting for its review'],
      ['obs', 'One observation, with its action plan'],
      ['closed', 'The signed file'],
    ];
  scr.innerHTML = sh.map(([s, t]) => still(s, t)).join('');
  const ap = [...scr.children];
  let at = -1;
  drill($('#drill'), $$('#drill .loop li'), (q, i) => {
    // each step holds, then the file travels during the last third
    const j = Math.min(6, i + 1),
      t = clamp01((q - i - 0.66) / 0.34),
      e = t * t * (3 - 2 * t),
      x = X[AT[i]] + (X[AT[j]] - X[AT[i]]) * e;
    fly.style.transform = `translate(${((x - 10) / 100) * relay.clientWidth}px,${AT[i] === AT[j] ? 0 : -Math.sin(Math.PI * e) * 10}px)`;
    if (i === at) return;
    at = i;
    put(i);
    ap.forEach((a, k) => a.classList.toggle('at', i === k));
  });

  const st = $('#bye .string'),
    SL = st.getTotalLength();
  gs.set(st, { strokeDasharray: SL, strokeDashoffset: SL });
  gs.set('#bye em', { scale: 1.8, opacity: 0 });
  seen(
    $('#bye'),
    () =>
      gs
        .timeline()
        .from('#bye .pap i', { y: -190, duration: 0.6, stagger: 0.13, ease: 'power3.in' })
        .from('#bye .lip', { y: 210, duration: 0.7, ease: 'power3.out' })
        .to(st, { strokeDashoffset: 0, duration: 1.3, ease: 'power1.inOut' })
        .to('#bye em', { scale: 1, opacity: 1, duration: 0.28, ease: 'power4.in' }),
    0.6,
  );
}

scrollTabs($$('#how button'), goHow, $('#hw'));
scrollTabs($$('#gB button'), goGather, $('#gather'), { step: 0.26 });
scrollTabs(rb, goRole, $('#roles'), { above: true });
scrollTabs($$('#fB button'), goFind, $('#finds'), { step: 0.24, above: true });
scrollTabs($$('#d2B button'), goD2, $('#d2'), { pass: true });
