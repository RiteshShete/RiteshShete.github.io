// Ibis, redrawn from the shipped screens as one audit that changes hands. People, suppliers, codes, dates and
// numbers are sample data. The status sentence, the even progress bar and the yellow strip are this version's own.
(() => {
  const P = {
    admin: { n: 'Farida', f: 'Farida Shaikh', r: 'Admin' },
    lead: { n: 'Anand', f: 'Anand Kulkarni', r: 'Lead auditor' },
    aud: { n: 'Neha', f: 'Neha Bhat', r: 'Auditor' },
    rev: { n: 'Thomas', f: 'Thomas Varghese', r: 'Reviewer' },
    cia: { n: 'Sudha', f: 'Sudha Raman', r: 'Chief auditor' },
  };
  const STEP = ['Program', 'Announce', 'Checkpoints', 'Report', 'Observations', 'Sign off'];
  // stage: who has the file, what for, and which of the six steps it is in
  const ST = {
    0: ['admin', 'pick a lead auditor', 0],
    1: ['lead', 'pick who writes the program', 0],
    1.2: ['aud', 'finish the program', 0],
    1.5: ['lead', 'check the program', 0],
    1.8: ['rev', 'approve the program', 0],
    2: ['lead', 'announce the audit', 1],
    3: ['lead', 'assign the checkpoints', 2],
    4: ['aud', 'add evidence', 2],
    4.5: ['aud', 'answer a question', 2],
    5: ['lead', 'check the evidence', 2],
    6: ['lead', 'submit the report', 3],
    7: ['rev', 'review the report', 3],
    7.5: ['aud', 'add the observations', 4],
    8: ['cia', 'sign it off', 5],
    9: ['', '', 6],
  };
  // where a piece of work goes when it is sent back: the stage, the people's reasons and the day
  const BACK = {
    1.5: [1.2, ['The fieldwork overlaps month end', 'The scope doesn’t say which suppliers'], 7],
    1.8: [1.2, ['Add last year’s two observations to the scope', 'The audit objective is missing'], 8],
    7: [6, ['Say how the sample was chosen', 'The summary leaves out the second phone'], 28],
    8: [6, ['Say what the gap could cost', 'The report and the observation don’t match'], 29],
  };
  const has = (s) => ST[s.n][0],
    step = (s) => ST[s.n][2],
    mine = (s) => s.me === has(s);
  // the change log: stage, who, what, day in April
  const LOG = [
    [0, 'admin', 'Opened the audit', 6],
    [1, 'admin', 'Assigned Anand as lead auditor', 6],
    [1.2, 'lead', 'Asked Neha to write the program', 6],
    [1.5, 'aud', 'Submitted the program document', 7],
    [1.8, 'lead', 'Checked the program and sent it to Thomas', 8],
    [2, 'rev', 'Approved the program document', 8],
    [3, 'lead', 'Sent the announcement to four people', 9],
    [4, 'lead', 'Assigned three checkpoints to Neha', 10],
    [4.2, 'aud', 'Added Call-log-April.pdf', 16],
    [4.4, 'lead', 'Asked: three suppliers have no call', 17],
    [4.8, 'aud', 'Added version 2. Version 1 is kept', 20],
    [6, 'lead', 'Approved checkpoint 02', 21],
    [7, 'lead', 'Submitted the final report', 27],
    [7.5, 'rev', 'Approved the report', 29],
    [8, 'aud', 'Added one observation, with an owner and a date', 29],
    [9, 'cia', 'Signed off. The file is closed', 30],
  ];
  const seed = (n, skip = []) => LOG.filter((l) => l[0] <= n && !skip.includes(l[0]));
  // the clock never runs backwards, also after something was sent back
  const note = (s, n, k, t, d) => {
    const l = LOG.find((x) => x[0] === n);
    if (l) [, k, t, d] = l;
    if (k) s.log = [...s.log, [n, k, t, Math.max(d, s.log[s.log.length - 1][3])]];
  };
  const CP = [
    ['Two quotes on file before a supplier is approved', 'v'],
    ['Bank details confirmed by a call back', 'n'],
    ['Tax number matches the public register', 'v'],
    ['Contract signed before the first order', 'n'],
    ['Duplicate suppliers merged', 'v'],
    ['Approval limits match the policy', 'n'],
  ];
  const DOC = [
    'Process owners',
    'Audit schedule',
    'Process documents',
    'Control objectives',
    'Risks and controls',
    'Key checkpoints',
    'Data source',
    'Past audit report',
  ];
  // risk: five questions, four answers. The total decides how often a process is audited
  const RISK = [
    ['Importance to the business', 'If it stops, does the business stop?'],
    ['Value at risk', 'How much money goes through it?'],
    ['Volume at risk', 'How many transactions a year?'],
    ['Maturity', 'How much of it is still done by hand?'],
    ['Rules, ethics and environment', 'Can it break a law or a promise?'],
  ];
  const LV = [
    ['Low', 3],
    ['Medium', 5],
    ['High', 7],
    ['Critical', 9],
  ];
  const sum = (a) => a.reduce((x, i) => x + LV[i][1], 0);
  const band = (t) =>
    t > 40
      ? ['Critical', 'every year', 'c4', 1]
      : t > 30
        ? ['High', 'every 2 years', 'c3', 2]
        : t > 20
          ? ['Medium', 'every 3 years', 'c2', 3]
          : ['Low', 'every 4 years', 'c1', 4];
  const rate = (t) => `<span class="rk ${band(t)[2]}">${band(t)[0]}</span>`;
  const ic = (p, z = 18) =>
    `<svg width="${z}" height="${z}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
  const I = {
    dash: 'M3 17V9M8 17V3M13 17v-6M18 17V6',
    file: 'M5 2h7l4 4v12H5zM12 2v4h4M8 10h5M8 13h5',
    past: 'M3 5h14v3H3zM4 8v9h12V8M8 11h4',
    back: 'M12 4l-6 6 6 6',
    ok: 'M4 10l4 4 8-9',
    down: 'M5 8l5 5 5-5',
    log: 'M10 5v5l3 2M3 10a7 7 0 107-7 7 7 0 00-6 3.500M3 3v4h4',
    clip: 'M14 6l-6 6a2 2 0 003 3l6-6a4 4 0 00-6-6L5 9a6 6 0 008 8l4-4',
    send: 'M3 10l14-7-5 14-3-5zM9 12l8-9',
    x: 'M5 5l10 10M15 5L5 15',
    add: 'M10 4v12M4 10h12',
    look: 'M8.500 3a5.500 5.500 0 100 11 5.500 5.500 0 000-11zM13 13l4 4',
    uni: 'M10 3v4M10 7H5v4M10 7h5v4M3 11h4v5H3zM13 11h4v5h-4zM8 1.500h4V5H8z',
    plan: 'M4 4h12v13H4zM4 8h12M7 2v3M13 2v3M7 12l2 2 4-4',
    post: 'M4 3v15M4 4h11l-2.500 3.500L15 11H4',
    go: 'M4 10h12M11 5l5 5-5 5',
    pen: 'M4 16l1-4 8-8 3 3-8 8z',
    sort: 'M7 8l3-4 3 4M7 12l3 4 3-4',
  };
  const face = (k, c = '') =>
    P[k]
      ? `<img class="fc ${c}" src="${SITE}case-studies/ibis/images/person-${P[k].n.toLowerCase()}.webp" alt="">`
      : `<i class="fc ${c}">V</i>`;
  const LOGO =
    '<svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true"><path d="M2 28C1 18 3 9 9 6a6.500 6.500 0 0110 2c7 1 12 8 13 20-4-9-8-13-14-14-1 3-4 4-6 3-3 3-3 7-3 11z" fill="currentColor"/><circle cx="13.500" cy="9.500" r="1.500" fill="#0b0b5c"/></svg>';
  // one status everywhere: a shape, a colour and a word
  const chip = (t, k) => `<span class="chip ${k}"><i></i>${t}</span>`;
  const status = (s, long) =>
    s.n === 9
      ? chip('Signed off', 'g')
      : `<span class="hold">${face(has(s))}<span>Waiting for <b>${P[has(s)].n}</b>${long ? ` to ${ST[s.n][1]}` : ''}</span></span>`;
  const cp = (s, i) => {
    if (s.n < 4) return CP[i][1] === 'v' || s.set.includes(i) ? chip('Yet to start', 'w') : chip('No auditor', 'o');
    if (s.n >= 6) return chip('Approved', 'g');
    if (i !== 1) return i % 2 ? chip('In progress', 'b') : chip('Approved', 'g');
    return { 4: chip('Needs evidence', 'w'), 4.5: chip('Question to answer', 'r'), 5: chip('To check', 'b') }[s.n];
  };

  const stepper = (s) => {
    const now = step(s),
      at = s.look ?? Math.min(now, 5);
    return `<div class="sp"><ol>${STEP.map((t, i) => `<li class="${i < now ? 'in' : i === now ? 'now' : ''}${i === at ? ' at' : ''}">${act('look', `<i>0${i + 1}</i>${t}`, '', i, i > now ? 'disabled' : '')}</li>`).join('')}</ol><div class="pc"><b>${pct(now)}%</b><span><i style="width:${pct(now)}%"></i></span></div></div>`;
  };
  const head = (s) =>
    `<div class="card pd"><div><small>Audit theme</small><b>Supplier onboarding</b></div><div><small>Sub-process</small><b>Bank detail checks</b></div><div><small>Quarter</small><b>Q1</b></div><div><small>Lead auditor</small><b>${s.n < 1 ? 'Not picked yet' : 'Anand Kulkarni'}</b></div><div class="wd"><small>Status</small>${status(s, 1)}</div></div>`;
  const pct = (n) => Math.round((n / 6) * 100);
  const bt = (a, t, v = '', x = '') => act(a, t, 'bt', v, x);

  // slanted tabs, like the dividers in a paper file
  const tabs = (s, l, at) =>
    `<div class="ft" role="group">${l.map(([t, i], k) => act('sub', ic(I[i], 16) + t, k === at ? 'on' : '', k, `aria-pressed="${k === at}"`)).join('')}</div>`;
  const th = (...l) =>
    `<div class="tr th">${l.map((t) => `<span class="${t[0] === '-' ? 'hp' : ''}">${t.replace('-', '')}${t ? ic(I.sort, 12) : ''}</span>`).join('')}</div>`;
  const rnd = (i) => `<i class="rd">${ic(I[i], 16)}</i>`;
  const person = (a, k, on) =>
    act(
      a,
      `${face(k)}<span><b>${P[k].f}</b><small>${k === 'lead' ? 'Free from 6 April' : 'Led this audit’s fieldwork in 2025'}</small></span>`,
      'pk' + (on ? ' on' : ''),
      1,
      `role="radio" aria-checked="${!!on}"`,
    );
  const sent = (s, lo) => (s.back || []).filter((b) => (lo ? b.at >= 6 : b.at < 6));
  // every version stays in the table, with the reason it was sent back
  const versions = (s, name, lo) => {
    const b = sent(s, lo),
      now =
        s.n === 1.2 || s.n === 6
          ? ''
          : s.n === 1.5
            ? chip('Anand to check', 'b')
            : s.n === 1.8 || s.n === 7
              ? chip('Thomas to review', 'b')
              : s.n === 8
                ? chip('Sudha to sign', 'b')
                : chip('Approved', 'g'),
      l = b.map((x, i) => [i + 1, x.why, chip('Sent back', 'r'), P[x.by].n]);
    if (now) l.push([b.length + 1, '', now, '']);
    return `${th('Document', 'Remark', 'Status')}${l
      .reverse()
      .map(
        ([v, w, c, by]) =>
          `<div class="tr"><span><b>${name}</b><small>Version ${v}</small></span><span class="rem">${w ? `${by}: ${w}` : 'None'}</span>${c}</div>`,
      )
      .join('')}`;
  };
  const yesno = (y) => act('no', 'Send it back', 'bt o') + bt('pass', y);

  const program = (s) => {
    const me = mine(s);
    if (s.n < 1.2) {
      const a = s.n === 0;
      return `<div class="card"><h3>${a ? 'Who leads this audit?' : 'Who writes the program?'}</h3><p>${a ? 'The lead auditor picks the team, checks the evidence and submits the report.' : 'The program says what will be checked, when, and with whom.'}</p>${
        me
          ? `<div class="pick" role="radiogroup" aria-label="${a ? 'Lead auditor' : 'Program owner'}">${person('pick', a ? 'lead' : 'aud', a ? s.pick : s.own0)}<span class="pk off"><i class="fc">R</i><span><b>Ritu D’Souza</b><small>On leave until 20 April</small></span></span></div><div class="end">${bt('pass', a ? 'Assign lead auditor' : 'Assign program owner', '', (a ? s.pick : s.own0) ? '' : 'disabled')}</div>`
          : ''
      }</div>`;
    }
    const at = s.sub === 1 ? 1 : 0,
      t = tabs(
        s,
        [
          ['Program document', 'file'],
          ['Meeting notes', 'log'],
        ],
        at,
      );
    if (at)
      return `${t}<div class="card tb jn mt">${th('Meeting', '-When', '-Who')}${[
        [
          'Kick-off with purchasing',
          'Agreed to look at every supplier added since January',
          '6 April, 45 min',
          'Anand, Neha, Kabir Sethi',
        ],
        [
          'Walk through the call back',
          'Finance showed how a bank detail is confirmed today',
          '7 April, 30 min',
          'Neha, Leena Paul',
        ],
      ]
        .map(
          ([a, b, c, d]) =>
            `<div class="tr"><span><b>${a}</b><small>${b}</small></span><span class="hp">${c}</span><span class="hp">${d}</span></div>`,
        )
        .join('')}</div>`;
    if (s.n === 1.2) {
      const ok = (i) => (i > 1 ? 1 : i ? s.sch : s.own),
        n = 6 + !!s.own + !!s.sch,
        b = sent(s)[sent(s).length - 1];
      return `${t}<div class="card jn">${b ? `<p class="bk"><b>${P[b.by].n} sent it back:</b> ${b.why}</p>` : ''}<div class="hd"><h3>Eight parts</h3>${n === 8 ? chip('Complete', 'g') : chip(`${8 - n} of 8 left`, 'w')}</div><ul class="secs">${DOC.map((d, i) => `<li class="${ok(i) ? 'in' : ''}"><i>${ok(i) ? ic(I.ok, 14) : ''}</i>${d}</li>`).join('')}</ul>${me ? `<div class="end">${bt('doc', 'Open the program document')}</div>` : ''}</div>`;
    }
    return `${t}<div class="card tb jn vs">${versions(s, 'Audit program, Q1')}${me ? `<div class="end"><span>${s.n === 1.5 ? 'Thomas Varghese reviews it next' : 'All eight parts are filled in'}</span>${yesno(s.n === 1.5 ? 'Approve and send to Thomas' : 'Approve the program')}</div>` : ''}</div>`;
  };
  const mails = (l) => l.map((x) => `<span class="ml">${x}</span>`).join('');
  const announce = (s) =>
    `<div class="card"><div class="hd"><h3>Announcement</h3>${s.n > 2 ? chip('Sent 9 April', 'g') : chip('Draft', 'w')}</div><dl class="an"><dt>To</dt><dd>${mails(['Kabir Sethi, purchasing', 'Leena Paul, finance'])}</dd><dt>Copy</dt><dd>${mails(['Thomas Varghese', 'Sudha Raman'])}</dd><dt>Attached</dt><dd>${mails([ic(I.clip, 14) + 'Program document', ic(I.clip, 14) + 'Last year’s report'])}</dd><dt>Message</dt><dd><p>We’ll look at how bank details are checked before a new supplier is paid. Fieldwork runs from ${s.sch === 2 ? '20 April to 1 May' : '13 to 24 April'}. Please keep the call logs for January to March ready.</p></dd></dl>${s.n === 2 && mine(s) ? `<div class="end"><span>Filled in from the program document</span>${bt('pass', ic(I.send) + 'Send announcement')}</div>` : ''}</div>`;
  const checks = (s) => {
    const ed = s.n === 3 && mine(s),
      left = [1, 3, 5].filter((i) => !s.set.includes(i));
    const at = s.sub || 0,
      t = tabs(
        s,
        [
          ['Checkpoints', 'plan'],
          ['Changes', 'log'],
          ['Query documents', 'file'],
        ],
        at,
      );
    if (at === 1)
      return `${t}<div class="card tb jn cl">${th('What changed', '-Before', 'After', '-Who')}${[
        ['Suppliers to check', '10', '20', 'Anand, 9 April'],
        ['Checkpoint 05', 'Merge duplicates', 'Duplicate suppliers merged', 'Vikram, 9 April'],
      ]
        .map(
          ([a, b, c, d]) =>
            `<div class="tr"><b>${a}</b><s class="hp">${b}</s><span>${c}</span><span class="hp mu">${d}</span></div>`,
        )
        .join('')}</div>`;
    if (at === 2)
      return `${t}<div class="card tb jn vs">${th('Document', 'Remark', 'Status')}${[
        ['Risk and control matrix', 'Version 2', 'None', 'Approved', 'g'],
        ['Risk and control matrix', 'Version 1', 'Anand: Control 4 has no owner', 'Sent back', 'r'],
        ['Query sheet', 'Version 1', 'None', 'Approved', 'g'],
      ]
        .map(
          ([a, v, r, c, k]) =>
            `<div class="tr"><span><b>${a}</b><small>${v}</small></span><span class="rem">${r}</span>${chip(c, k)}</div>`,
        )
        .join('')}</div>`;
    return `${t}<div class="card tb jn"><div class="hd"><h3>What we’ll check</h3>${ed && left.length ? bt('give', s.sel.length ? `Assign ${s.sel.length} to Neha` : 'Assign to Neha', '', s.sel.length ? '' : 'disabled') : `<span class="mu">${s.n >= 6 ? 'All 6 approved' : s.n > 3 ? '2 of 6 approved' : '6 checkpoints'}</span>`}</div><div class="tr th"><span></span><span>Checkpoint</span><span>Auditor</span><span>Status</span></div>${CP.map(
      ([t, a], i) => {
        const un = a === 'n' && s.n < 4 && !s.set.includes(i),
          go = i === 1 && s.n >= 4,
          row = `<span class="no">${ed && un ? `<i class="ck${s.sel.includes(i) ? ' on' : ''}">${s.sel.includes(i) ? ic(I.ok, 14) : ''}</i>` : '0' + (i + 1)}</span><b>${t}</b><span class="au">${un ? 'Nobody yet' : a === 'v' ? face('v') + 'Vikram' : face('aud') + 'Neha'}</span>${cp(s, i)}`;
        return ed && un
          ? act('sel', row, 'tr', i, `role="checkbox" aria-checked="${s.sel.includes(i)}"`)
          : go
            ? act('open', row, 'tr go' + (mine(s) && s.n < 6 ? ' hot' : ''))
            : `<div class="tr">${row}</div>`;
      },
    ).join(
      '',
    )}${s.n === 3 && mine(s) && !left.length ? `<div class="end"><span>Every checkpoint has an auditor</span>${bt('pass', 'Start the fieldwork')}</div>` : ''}</div>`;
  };
  const FIND = ['Call backs had no fixed log', 'Moderate', 'Kabir Sethi', '30 June'];
  const report = (s) => {
    const fin = s.fin || s.n > 6,
      at = s.sub ?? (fin ? 1 : 0),
      me = mine(s),
      t = tabs(
        s,
        [
          ['Drafts', 'pen'],
          ['Final report', 'file'],
        ],
        at,
      ),
      b = sent(s, 1)[sent(s, 1).length - 1];
    if (!at)
      return `${t}<div class="card tb jn dr">${th('Draft', '-Added by', 'Status')}${[
        ['Draft 2', 'Conclusion added', 'Anand, 24 April', fin ? chip('Final', 'g') : chip('Latest', 'b')],
        ['Draft 1', 'Built from the approved checkpoints', 'Neha, 22 April', chip('Replaced', 'o')],
      ]
        .map(
          ([a, x, w, c]) =>
            `<div class="tr"><span><b>${a}</b><small>${x}</small></span><span class="hp">${w}</span>${c}</div>`,
        )
        .join(
          '',
        )}${me && s.n === 6 && !fin ? `<div class="end"><span>Marking it final asks for a reviewer</span>${bt('final', 'Mark draft 2 as final')}</div>` : ''}</div>`;
    if (!fin)
      return `${t}<div class="card jn"><p class="mu">No final report yet. Mark a draft as final first.</p></div>`;
    return `${t}<div class="card jn">${s.n === 6 && b ? `<p class="bk"><b>${P[b.by].n} sent it back:</b> ${b.why}</p>` : ''}<div class="hd"><h3>Bank detail checks, version ${sent(s, 1).length + 1}</h3>${s.n === 6 ? chip('Ready to submit', 'w') : s.n === 7 ? chip('In review', 'b') : chip('Approved', 'g')}</div><div class="rp"><ul><li><b>6</b>checkpoints approved</li><li><b>${s.ev > 1 ? 10 : 9}</b>pieces of evidence</li><li><b>1</b>observation to add</li></ul><dl class="fd"><div class="wd2"><dt>Conclusion</dt><dd><b>The check works. Its record doesn’t.</b></dd></div><div class="wd2"><dt>What we saw</dt><dd>All 20 suppliers got a call, but three calls were only on a second phone.</dd></div></dl></div>${me && s.n === 6 ? `<div class="end"><span>Reviewer: Thomas Varghese</span>${bt('pass', 'Submit the report')}</div>` : ''}${me && s.n === 7 ? `<div class="end">${yesno('Approve the report')}</div>` : ''}</div>`;
  };
  const plan4 = () =>
    `<div><dt>Root cause</dt><dd>Two phones, two lists</dd></div><div><dt>Action</dt><dd>One shared log</dd></div><div><dt>Person responsible</dt><dd>${FIND[2]}</dd></div><div><dt>Fix by</dt><dd>${FIND[3]}</dd></div>`;
  // step 5: what has to change, by whom and by when
  const obs = (s) => {
    const me = mine(s) && s.n === 7.5,
      done = s.obs || s.n > 7.5;
    return `<div class="card"><div class="hd"><h3>Key observations</h3>${done ? chip(s.n > 7.5 ? 'Added' : 'Ready to send', s.n > 7.5 ? 'g' : 'w') : me ? bt('ob', ic(I.add) + 'Add observation') : chip('None yet', 'w')}</div>${done ? `<div class="obs"><div><b>${FIND[0]}</b><p><span class="rk c3">${FIND[1]}</span><span>A changed bank account could be missed, and a wrong payment sent.</span></p></div><dl class="fd">${plan4()}</dl></div>` : '<p class="mu pad">What did the audit find, and who will fix it?</p>'}${me && done ? `<div class="end"><span>Sudha Raman signs next</span>${bt('pass', 'Send for sign off')}</div>` : ''}</div>`;
  };
  const SIG =
    'M6 44C18 10 34 4 32 22S10 56 22 48 44 16 50 26 40 52 52 40 70 22 72 34 66 48 80 38 96 20 98 32 92 46 108 36 140 24 176 30';
  const sign = (s) =>
    `<div class="card so"><div><h3>${s.n === 9 ? 'Signed off. The file is closed' : 'Everything is in. It needs one signature'}</h3><p>${s.n === 9 ? 'Nothing in it can be changed now. Its one observation moves to Follow-up until it’s fixed.' : 'Signing confirms the observation and its action plan. The evidence and every change since 6 April are behind it.'}</p>${s.n === 8 && mine(s) ? `<div class="rw">${act('no', 'Send it back', 'bt o')}${bt('sign', 'Approve and sign off')}</div>` : ''}${s.n === 9 ? `<div class="rw">${act('log', 'Read the change log', 'bt o')}${bt('nav', 'Go to Follow-up', 'post')}</div>` : ''}</div><div class="sg"><svg viewBox="0 0 184 62" aria-hidden="true">${s.n === 9 ? `<path class="ink" d="${SIG}"/>` : ''}</svg><small>${s.n === 9 ? 'Sudha Raman, 30 April 2026' : 'Chief auditor'}</small></div></div>`;

  const audit = (s) => {
    const at = s.look ?? Math.min(step(s), 5);
    return `<div class="bc">${act('nav', ic(I.back, 16) + 'All audits', 'lk', 'list')}${act('log', ic(I.log, 16) + 'Change log', 'lk')}</div><h2 class="vh" tabindex="-1">Supplier onboarding</h2>${stepper(s)}${head(s)}${[program, announce, checks, report, obs, sign][at](s)}`;
  };
  const doc = (v, s) =>
    `<div class="dc${v === 1 && s.ev > 1 ? ' old' : ''}" data-d="${v}"><small>Walkthrough</small><b>Call log, April</b><small>Version ${v}, ${v > 1 ? '20 suppliers' : '17 suppliers'}</small><small>Neha, ${v > 1 ? '20 April' : '16 April'}</small>${v === 1 && s.ev > 1 ? '<em>Replaced, still here</em>' : ''}</div>`;
  const say = (k, t, d) => `<li class="${k}">${face(k)}<div><b>${P[k].n}</b><small>${d}</small><p>${t}</p></div></li>`;
  const line = (t) => `<li class="ln">${t}</li>`;
  const point = (s) => {
    const a = s.n < 6 && mine(s) && has(s),
      need = a === 'aud' && (s.n === 4 ? !s.ev : s.ev < 2);
    return `<div class="bc">${act('nav', ic(I.back, 16) + 'Checkpoints', 'lk', 'audit')}</div><div class="pt"><div><small>Checkpoint 02</small><h2 tabindex="-1">Bank details confirmed by a call back</h2></div>${cp(s, 1)}</div><div class="two"><div class="card"><h3>Evidence</h3><div class="dcs">${s.ev ? doc(1, s) : ''}${s.ev > 1 ? doc(2, s) : ''}${need ? act('add', ic(I.add, 22) + (s.ev ? 'Add a newer version' : 'Add the call log'), 'dc nw') : ''}${!s.ev && !need ? '<p class="mu">Nothing here yet.</p>' : ''}</div><ul class="ty">${[
      ['Sample method', '20 of 212 suppliers'],
      ['Meeting notes', '7 April'],
    ]
      .map(([a, b]) => `<li>${ic(I.file, 16)}<b>${a}</b><span>${b}</span></li>`)
      .join(
        '',
      )}</ul></div><div class="card cm"><h3>Comments</h3><ul data-k="cm">${s.ev ? say('aud', 'Call log for the 20 suppliers in the sample.', '16 April') + line('Neha sent it for review') : '<li class="ln">Comments and status changes land here, in order.</li>'}${s.q ? say('lead', 'Three of the 20 suppliers have no call. Is there a second log?', '17 April') + line('Anand sent it back with a question') : ''}${s.ev > 1 ? say('aud', 'Yes, on another phone. Version 2 has all 20.', '20 April') : ''}${s.n >= 6 ? line('Anand approved this checkpoint') : ''}</ul></div></div>${
      a === 'aud'
        ? `<div class="end">${bt('pass', 'Send for review', '', need ? 'disabled' : '')}</div>`
        : a === 'lead'
          ? `<div class="end">${s.q ? '' : act('ask', 'Ask about the missing calls', 'bt o')}${bt('okay', 'Approve the checkpoint')}</div>`
          : ''
    }`;
  };
  const OTHER = [
    ['Travel claims', 'Hotel limits', 2, 'Waiting for <b>Vikram</b>', '1 day'],
    ['Scrap sales', 'Weighbridge slips', 2, 'Waiting for <b>Ritu</b>', '9 days', 1],
    ['Warranty claims', 'Rejected parts', 3, 'Waiting for <b>Thomas</b>', '2 days'],
    ['Tool store', 'Stock counts', 1, 'Waiting for <b>Vikram</b>', 'Today'],
  ];
  const dots = (n) =>
    `<span class="ds" role="img" aria-label="Step ${Math.min(n + 1, 6)} of 6">${STEP.map((_, i) => `<i class="${i < n ? 'in' : i === n ? 'now' : ''}"></i>`).join('')}</span>`;
  const bars = (l, max, f) =>
    `<ul class="hb">${l.map(([t, n, c, x = '']) => `<li><span>${t}</span><u><i class="${c}" style="width:${(n / max) * 100}%"></i></u><b>${f ? f(n) : n}</b>${x}</li>`).join('')}</ul>`;
  const UNI = [
    ['Critical', 48, 'c4'],
    ['High', 142, 'c3'],
    ['Medium', 216, 'c2'],
    ['Low', 64, 'c1'],
  ];
  const dash = (s) => {
    const me = s.n < 9 && mine(s),
      Q = [
        ['Q1', 48, s.n === 9 ? 4 : 3],
        ['Q2', 58, 0],
        ['Q3', 61, 0],
        ['Q4', 40, 0],
      ];
    return `<div class="hd"><h2 tabindex="-1">Audit overview</h2><span class="yr">FY 2026 to 27</span></div><div class="kp">${[
      [me ? 1 : 0, 'waiting for you', me ? 'a' : ''],
      [1, 'stuck over a week', 'r'],
      [s.n === 9 ? 4 : 5, 'open now'],
      [s.n === 9 ? 4 : 3, 'signed off'],
      [207, 'planned this year'],
    ]
      .map(([n, t, c]) => `<div class="card ${c || ''}"><b>${n}</b>${t}</div>`)
      .join(
        '',
      )}</div><div class="dh"><div class="card tb ds0"><div class="hd"><h3>Who has what</h3>${act('only', `<i></i>Only mine`, 'tg' + (s.only ? ' on' : ''), '', `role="switch" aria-checked="${!!s.only}"`)}</div>${th('Audit', 'Now', 'Since')}${act('nav', `<span><b>Supplier onboarding</b>${dots(step(s))}</span>${status(s)}<span class="mu">${s.n === 9 ? '30 April' : 'Today'}</span>`, 'tr go' + (me ? ' hot' : ''), 'audit')}${s.only ? (me ? '' : '<p class="mu pad">Nothing else is waiting for you.</p>') : OTHER.map(([a, , n, w, d, late]) => `<div class="tr"><span><b>${a}</b>${dots(n)}</span><span class="hold"><span>${w}</span></span>${late ? chip(d, 'r') : `<span class="mu">${d}</span>`}</div>`).join('')}</div><div class="sd2"><div class="card"><h3>By quarter</h3><div class="qb">${Q.map(([q, n, d]) => `<div><b>${n}</b><u style="height:${n * 1.1}px"><i style="height:${(d / n) * 100}%"></i></u><span>${q}</span></div>`).join('')}</div><small class="lgd"><i></i>Signed off<i class="p"></i>Planned</small></div><div class="card"><h3>Processes by risk</h3>${bars(UNI, 216)}</div></div></div>`;
  };
  const ROW = [
    ['Supplier onboarding', 'Bank detail checks', 'Purchasing', 2025],
    ['Payroll', 'Overtime approval', 'People', 2024, [2, 2, 3, 2, 3]],
    ['Travel claims', 'Hotel limits', 'Finance', 2023, [1, 1, 2, 1, 1]],
    ['Scrap sales', 'Weighbridge slips', 'Production', 2024, [1, 2, 1, 3, 2]],
    ['Warranty claims', 'Rejected parts', 'Sales and service', 2024, [2, 3, 2, 1, 1]],
    ['User access', 'Leavers’ accounts', 'IT', 2025, [3, 2, 3, 3, 3]],
    ['Visitor passes', 'Gate register', 'People', 2022, [0, 0, 1, 1, 0]],
  ];
  const score = (s, i) => sum(i ? ROW[i][4] : s.risk);
  const crumb = (t) => `<h2 tabindex="-1">${t}</h2>`;
  const uni = (s) => {
    const at = s.sub ? 1 : 0,
      Y = ['2022', '2023', '2024', '2025'],
      C = [
        ['Purchasing', 20, 22, 24, 26],
        ['Finance', 24, 20, 19, 18],
        ['Production', 16, 18, 17, 15],
        ['Sales and service', 14, 13, 12, 13],
        ['IT', 18, 19, 20, 19],
        ['People', 8, 8, 8, 9],
      ];
    return `${crumb('470 processes, each with a risk')}<div class="rt">${UNI.map(([t, n, c], i) => `<div class="card ${c}"><small>${t}</small><b>${n}</b><span>audited ${['every year', 'every 2 years', 'every 3 years', 'every 4 years'][i]}</span></div>`).join('')}</div>${tabs(
      s,
      [
        ['Processes', 'uni'],
        ['Coverage', 'dash'],
      ],
      at,
    )}${
      at
        ? `<div class="card tb jn cv"><div class="tr th"><span>Share of audits</span>${Y.map((y) => `<span>${y}</span>`).join('')}</div>${C.map(([t, ...v]) => `<div class="tr"><b>${t}</b>${v.map((n) => `<span class="ht" style="--h:${n * 3}%">${n}%</span>`).join('')}</div>`).join('')}</div>`
        : `<div class="card tb jn un">${th('Process', '-Function', '-Last audit', 'Risk')}${ROW.map(([a, b, c, y], i) => `<div class="tr"><span><b>${a}</b><small>${b}</small></span><span class="hp">${c}</span><span class="hp">${y}</span>${rate(score(s, i))}</div>`).join('')}</div>`
    }`;
  };
  const plan = (s) => {
    const at = s.sub ? 1 : 0;
    return `<div class="hd">${crumb('Audit plan, 2026 to 27')}<span class="yr">Sorted by risk score</span></div>${tabs(
      s,
      [
        ['Active', 'plan'],
        ['Change log', 'log'],
      ],
      at,
    )}${
      at
        ? `<div class="card tb jn cl">${th('What changed', '-Before', 'After', '-Who')}${[...s.rlog]
            .reverse()
            .map(
              ([a, b, c, d]) =>
                `<div class="tr"><b>${a}</b><s class="hp">${b}</s><span>${c}</span><span class="hp mu">${d}</span></div>`,
            )
            .join('')}</div>`
        : `<div class="card tb jn pl">${th('Process', '-Last audit', '-Score', 'Risk', '-How often', '')}${ROW.map(
            (r, i) => [score(s, i), r, i],
          )
            .sort((a, b) => b[0] - a[0])
            .map(([t, [a, b, , y], i]) => {
              const c = `<span><b>${a}</b><small>${b}</small></span><span class="hp">${y}</span><b class="hp">${t}</b>${rate(t)}<span class="hp">${band(t)[1].replace('e', 'E')}</span>`;
              return i
                ? `<div class="tr">${c}<span class="hp"></span></div>`
                : act('risk', c + rnd('pen'), 'tr go hot', '', 'aria-label="Score Supplier onboarding"');
            })
            .join('')}</div>`
    }`;
  };
  const list = (s) => {
    const q = s.qt ?? 1,
      N = [207, 48, 58, 61, 40],
      now = [
        ['Supplier onboarding', 'Bank detail checks', step(s), status(s), 1],
        ...OTHER.map((o) => [o[0], o[1], o[2], `<span class="hold"><span>${o[3]}</span></span>`]),
      ],
      next = {
        2: [
          ['Payroll', 'Overtime approval'],
          ['User access', 'Leavers’ accounts'],
          ['Tool store', 'Return of tools'],
        ],
        3: [
          ['Freight bills', 'Rate checks'],
          ['Dealer credit', 'Limit changes'],
        ],
        4: [
          ['Canteen contracts', 'Meal counts'],
          ['Fixed assets', 'Yearly count'],
        ],
      },
      l = q === 1 ? now : q ? next[q] : [...now, ...next[2]];
    return `${crumb('Audits, 2026 to 27')}<div class="ft" role="group">${['All', 'Q1', 'Q2', 'Q3', 'Q4'].map((t, i) => act('qt', `${t}<em>${N[i]}</em>`, i === q ? 'on' : '', i, `aria-pressed="${i === q}"`)).join('')}</div><div class="card tb jn li">${th('Audit', '-Progress', 'Status', '')}${l
      .map(([a, b, n, w, mine1]) => {
        const c = `<span><b>${a}</b><small>${b}</small></span><span class="pb hp"><u><i style="width:${pct(n || 0)}%"></i></u>${pct(n || 0)}%</span>${w || chip('Yet to start', 'w')}`;
        return mine1
          ? act('nav', c + rnd('go'), 'tr go' + (mine(s) ? ' hot' : ''), 'audit')
          : `<div class="tr">${c}<span class="hp"></span></div>`;
      })
      .join('')}<p class="mu pad">${l.length} shown of ${N[q]}</p></div>`;
  };
  const post = (s) => {
    const d = s.n === 9,
      l = [
        ['Weighbridge slips not numbered', 'Scrap sales, 2024', 'Moderate', 'Dev Malhotra', '12 days late', 'r'],
        ['Two approvers used one login', 'User access, 2025', 'Major', 'Isha Menon', 'Due 15 May', 'w'],
        ['Hotel limit out of date', 'Travel claims, 2023', 'Minor', 'Leena Paul', 'Closed', 'g'],
      ];
    return `${crumb('Follow-up')}<p class="mu" style="margin:4px 0 14px">A signed report isn’t a fix. Each observation stays here until there’s proof.</p><div class="kp k3">${[
      [d && !s.fixed ? 3 : 2, 'open observations'],
      [1, 'past its date', 'r'],
      [s.fixed ? 2 : 1, 'closed'],
    ]
      .map(([n, t, c]) => `<div class="card ${c || ''}"><b>${n}</b>${t}</div>`)
      .join(
        '',
      )}</div><div class="card tb fu">${th('Observation', '-Rating', '-Owner', 'State')}${d ? act('fu', `<span><b>${FIND[0]}</b><small>Supplier onboarding, 2026</small></span><span class="hp">${FIND[1]}</span><span class="hp">${FIND[2]}</span>${s.fixed ? chip('Closed', 'g') : chip('Proof to check', 'b')}`, 'tr go' + (s.fixed ? '' : ' hot')) : ''}${l.map(([a, b, c, o, t, k]) => `<div class="tr"><span><b>${a}</b><small>${b}</small></span><span class="hp">${c}</span><span class="hp">${o}</span>${chip(t, k)}</div>`).join('')}</div>`;
  };
  const past = (s) => {
    const at = s.sub || 0,
      D = [
        [
          ...(s.n === 9 ? [['Supplier onboarding', 'Bank detail checks', '2026', '1 observation', 1]] : []),
          ['Supplier onboarding', 'Bank detail checks', '2025', '2 observations'],
          ['Vendor payments', 'Bank detail checks', '2024', '1 observation'],
          ['Travel claims', 'Hotel limits', '2023', '1 observation'],
          ['Scrap sales', 'Weighbridge slips', '2024', '1 observation'],
        ],
        [
          ['Bank details confirmed by a call back', 'Bank detail checks', '2025', 'Sent back once'],
          ['Two people approve a change', 'Bank detail checks', '2024', 'Approved'],
          ['Hotel bill matches the limit', 'Hotel limits', '2023', 'Approved'],
        ],
        [
          ['Old bank details left active', 'Bank detail checks', '2025', 'Closed in 40 days'],
          ['Call backs not recorded', 'Bank detail checks', '2025', 'Closed in 75 days'],
          ['Hotel limit out of date', 'Hotel limits', '2023', 'Closed in 21 days'],
        ],
      ],
      l = D[at].filter((x) => !s.find || x[1] === 'Bank detail checks');
    return `${crumb('Past audits')}<div class="fi">${ic(I.look)}<span>${s.find ? 'Bank detail checks' : 'Search every audit, checkpoint and observation'}</span>${act('find', s.find ? 'Clear' : 'Try “Bank detail checks”', 'lk')}</div>${tabs(
      s,
      [
        ['Audits', 'file'],
        ['Checkpoints', 'plan'],
        ['Observations', 'post'],
      ],
      at,
    )}<div class="card tb jn ps">${th(['Audit', 'Checkpoint', 'Observation'][at], 'Year', 'Result')}${l.map(([a, b, y, r, nw]) => `<div class="tr${nw ? ' nw' : ''}"><span><b>${a}</b><small>${b}</small></span><span>${y}</span><span>${r}</span></div>`).join('')}</div>`;
  };
  const shut = act('shut', ic(I.x), 'x', '', 'aria-label="Close"');
  const docBox = (s) => {
    const t = s.t ?? 0;
    return `<div class="scrim" data-a="shut"></div><div class="dlg" role="dialog" aria-label="Program document"><div class="hd"><h2 tabindex="-1">Program document</h2>${shut}</div><div class="dg"><div class="tl">${DOC.map((d, i) => act('sec', `<i>${i > 1 || (i ? s.sch : s.own) ? ic(I.ok, 14) : ''}</i>${d}`, (i > 1 || (i ? s.sch : s.own) ? 'in' : '') + (i === t ? ' on' : ''), i)).join('')}</div><div class="bd">${
      t === 0
        ? `<h3>Who runs this process?</h3><div class="pk on"><i class="fc">L</i><span><b>Leena Paul</b><small>Finance, from last year’s program</small></span></div>${s.own ? '<div class="pk on"><i class="fc">K</i><span><b>Kabir Sethi</b><small>Head of purchasing</small></span></div>' : act('own', ic(I.add) + 'Add Kabir Sethi, head of purchasing', 'pk ad')}`
        : t === 1
          ? `<h3>When is the fieldwork?</h3>${[
              ['13 to 24 April', 'Everyone is in the office'],
              ['20 April to 1 May', 'Month end for finance'],
            ]
              .map(([a, b], i) =>
                act(
                  'sch',
                  `<span><b>${a}</b><small>${b}</small></span>`,
                  'pk' + (s.sch === i + 1 ? ' on' : ''),
                  i + 1,
                  `role="radio" aria-checked="${s.sch === i + 1}"`,
                ),
              )
              .join('')}`
          : `<h3>${DOC[t]}</h3><p>Copied from last year’s program. Neha can change it here.</p><div class="pg"><i></i><i class="s"></i><i></i><i></i><i class="s"></i></div>`
    }</div></div><div class="end"><span>${s.own && s.sch ? 'All eight parts are filled in' : `${2 - !!s.own - !!s.sch} of 8 parts left`}</span>${bt('pass', 'Submit the program', '', s.own && s.sch ? '' : 'disabled')}</div></div>`;
  };
  const logBox = (s) =>
    `<div class="scrim" data-a="shut"></div><div class="dlg sd" role="dialog" aria-label="Change log"><div class="hd"><h2 tabindex="-1">Change log</h2>${shut}</div><ol class="lg" data-k="lg">${[
      ...s.log,
    ]
      .reverse()
      .map(([, k, t, d]) => `<li>${face(k)}<div><b>${P[k].n}</b><small>${d} April</small><p>${t}</p></div></li>`)
      .join('')}</ol></div>`;
  const meBox = (s) =>
    `<div class="scrim" data-a="shut"></div><div class="dlg rl" role="dialog" aria-label="See it as someone else"><div class="hd"><h2 tabindex="-1">See it as</h2>${shut}</div>${Object.entries(
      P,
    )
      .map(([k, p]) =>
        act(
          'me',
          `${face(k)}<span><b>${p.f}</b><small>${p.r}</small></span>${has(s) === k ? '<em>Has the file</em>' : ''}`,
          'pk' + (s.me === k ? ' on' : ''),
          k,
        ),
      )
      .join('')}</div>`;
  const riskBox = (s) => {
    const t = sum(s.risk),
      b = band(t);
    return `<div class="scrim" data-a="shut"></div><div class="dlg rs" role="dialog" aria-label="Risk score"><div class="hd"><h2 tabindex="-1">Supplier onboarding: risk score</h2>${shut}</div><div class="rg"><ul>${RISK.map(([a, q], i) => `<li><span><b>${a}</b><small>${q}</small></span><span class="sc" role="radiogroup" aria-label="${a}">${LV.map(([w, p], k) => act('lv', `${w}<small>${p}</small>`, s.risk[i] === k ? 'on' : '', i + '' + k, `role="radio" aria-checked="${s.risk[i] === k}"`)).join('')}</span></li>`).join('')}</ul><div class="tot ${b[2]}"><small>Total</small><b>${t}</b>${rate(t)}<p>Audit it ${b[1]}</p></div></div><div class="end"><span>Last audit: 2025</span>${bt('rate', 'Save the score')}</div></div>`;
  };
  const TYPE = ['Walkthrough', 'Analytics', 'Sample method', 'Meeting notes', 'Working paper'];
  const upBox = (s) =>
    `<div class="scrim" data-a="shut"></div><div class="dlg up" role="dialog" aria-label="Upload evidence"><div class="hd"><h2 tabindex="-1">Upload evidence</h2>${shut}</div><h3>What kind of evidence is it?</h3><div class="ch">${TYPE.map((t, i) => `<span class="${i ? '' : 'on'}">${t}</span>`).join('')}</div><div class="dz">${ic(I.file, 28)}<b>${s.ev ? 'Call-log-April-2.pdf' : 'Call-log-April.pdf'}</b><small>${s.ev ? '20' : '17'} calls, 240 KB</small></div><div class="end">${s.ev ? '<span>Version 1 is kept</span>' : ''}${bt('put', 'Upload')}</div></div>`;
  const obBox = (s) =>
    `<div class="scrim" data-a="shut"></div><div class="dlg ob" role="dialog" aria-label="Add observation"><div class="hd"><h2 tabindex="-1">Add observation</h2>${shut}</div><dl class="fd"><div class="wd2"><dt>Observation</dt><dd><b>${FIND[0]}</b></dd></div><div class="wd2"><dt>Risk</dt><dd>A changed bank account could be missed, and a wrong payment sent.</dd></div><div><dt>Root cause</dt><dd>Two phones, two lists</dd></div><div><dt>Category</dt><dd>${FIND[1]}</dd></div><div><dt>Action plan</dt><dd>One shared log for both phones</dd></div><div><dt>Fix by</dt><dd>${FIND[3]}</dd></div></dl><h3>Who will fix it?</h3>${act('resp', `<i class="fc">K</i><span><b>Kabir Sethi</b><small>Head of purchasing</small></span>`, 'pk' + (s.resp ? ' on' : ' ad'), 1, `aria-pressed="${!!s.resp}"`)}<div class="end"><span>${s.resp ? '' : 'It needs a person'}</span>${bt('keep', 'Save the observation', '', s.resp ? '' : 'disabled')}</div></div>`;
  const noBox = (s) => {
    const [to, why] = BACK[s.n] || BACK[8];
    return `<div class="scrim" data-a="shut"></div><div class="dlg nb" role="dialog" aria-label="Send it back"><div class="hd"><h2 tabindex="-1">Send it back</h2>${shut}</div><p>It goes to ${P[ST[to][0]].n}. Everyone on the audit can read the reason.</p>${why.map((t, i) => act('why', `<span><b>${t}</b></span>`, 'pk' + (s.why === i ? ' on' : ''), i, `role="radio" aria-checked="${s.why === i}"`)).join('')}<div class="end"><span>A reason is required</span>${bt('ret', `Send back to ${P[ST[to][0]].n}`, '', s.why === undefined ? 'disabled' : '')}</div></div>`;
  };
  const fuBox = (s) =>
    `<div class="scrim" data-a="shut"></div><div class="dlg fx" role="dialog" aria-label="Observation"><div class="hd"><h2 tabindex="-1">${FIND[0]}</h2>${shut}</div><dl class="fd">${plan4()}</dl><div class="px"><div class="dc"><small>Proof</small><b>Shared call log</b><small>Kabir Sethi, 12 June</small></div><ul class="cm"><li><i class="fc">K</i><div><b>Kabir</b><small>12 June</small><p>One log for both phones since 1 June.</p></div></li>${s.fixed ? '<li class="ln">Closed. The proof stays with it</li>' : ''}</ul></div><div class="end">${s.fixed ? chip('Closed', 'g') : bt('fix', 'Close the observation')}</div></div>`;
  // the guide strip belongs to the prototype, not to the product: five hands, and the file above the one holding it
  const strip = (s) => {
    const h = has(s),
      ks = Object.keys(P);
    return `<div class="strip"><div class="hands" style="--i:${h ? ks.indexOf(h) : 4}">${ks.map((k) => face(k, k === h ? 'on' : '')).join('')}<span class="fl${h ? '' : ' shut'}">${ic(I.file, 16)}</span></div><p>${
      !h
        ? s.fixed
          ? '<b>That’s the whole file.</b> Signed off, fixed, and ready for next year’s team.'
          : '<b>The file is closed.</b> One observation is still open, so the work isn’t over.'
        : mine(s)
          ? `<b>You’re ${P[h].n}, and you have the file.</b> Next: ${ST[s.n][1]}.`
          : `<b>${P[h].n} has the file now,</b> to ${ST[s.n][1]}.`
    }</p>${h && !mine(s) ? act('as', `Continue as ${P[h].n}`, 'bt m') : h && s.scr !== (s.n >= 4 && s.n < 6 ? 'point' : 'audit') ? act('there', 'Take me there', 'bt m') : !h && !s.fixed && s.scr !== 'post' ? act('nav', 'See what’s left to fix', 'bt m', 'post') : ''}</div>`;
  };
  const NAV = [
    ['dash', 'Dashboard', 'Home'],
    ['uni', 'Audit universe', 'Universe'],
    ['plan', 'Audit planning', 'Planning'],
    ['list', 'Audits', '', 'file'],
    ['post', 'Follow-up'],
    ['past', 'Past audits', 'Past'],
  ];
  const SCR = { dash, uni, plan, list, audit, point, post, past };
  const BOX = { doc: docBox, log: logBox, me: meBox, risk: riskBox, up: upBox, no: noBox, ob: obBox, fu: fuBox };
  const app = (s) => {
    const on = s.scr === 'point' || s.scr === 'audit' ? 'list' : s.scr;
    return `<nav class="sb"><span class="lo">${LOGO}<b>Ibis</b></span>${NAV.map(([k, t, n, i]) => act('nav', `<i>${ic(I[i || k], 15)}</i><span class="lw">${t}</span><span class="ln2">${n || t}</span>`, on === k ? 'on' : '', k, `aria-label="${t}"`)).join('')}</nav><header class="tp"><b>${NAV.find((n) => n[0] === on)[1]}</b><span class="co">Company: <b>Auto Manufacturing</b></span>${act('who', `${face(s.me)}<span>${P[s.me].n}<small>${P[s.me].r}</small></span>${ic(I.down, 16)}`, 'me')}</header><div class="mn" data-k="mn-${s.scr}">${SCR[s.scr](s)}</div>${strip(s)}${BOX[s.box]?.(s) || ''}`;
  };

  // where the work is for the person who has the file
  const home = (s) => {
    s.scr = s.n >= 4 && s.n < 6 ? 'point' : 'audit';
    s.look = s.box = s.sub = undefined;
  };
  const to = (s, n) => {
    s.n = n;
    note(s, n);
    s.look = s.box = s.sub = undefined;
    if (n >= 6) s.scr = 'audit';
  };
  // finishing a stage hands the file on
  const NEXT = { 0: 1, 1: 1.2, 1.2: 1.5, 1.5: 1.8, 1.8: 2, 2: 3, 3: 4, 4: 5, 4.5: 5, 6: 7, 7: 7.5, 7.5: 8, 8: 9 };
  const base = { set: [], sel: [], risk: [3, 3, 2, 2, 3] },
    done = { ...base, set: [1, 3, 5], own: 1, own0: 1, sch: 1, pick: 1 },
    asked = { ...done, ev: 2, q: 1, fin: 1 };
  customElements.define(
    'ibis-app',
    class extends AppBase {
      get css() {
        return SITE + 'case-studies/ibis/prototype.css';
      }
      get title() {
        return 'Ibis';
      }
      get names() {
        return {
          dash: 'dashboard',
          uni: 'audit universe',
          plan: 'audit planning',
          list: 'audits',
          audit: 'audit',
          point: 'checkpoint',
          post: 'follow-up',
          past: 'past audits',
        };
      }
      get order() {
        return ['dash', 'uni', 'plan', 'list', 'audit', 'point', 'post', 'past'];
      }
      get shots() {
        const at = (from, n, me, more = {}) => ({
            ...from,
            scr: 'audit',
            n,
            me,
            log: seed(n, from === asked ? [] : [4.4, 4.8]),
            ...(n > 7.5 && { obs: 1, resp: 1 }),
            ...more,
          }),
          pt = (from, n, me, more) => at(from, n, me, { scr: 'point', ...more });
        return {
          dash: { ...base },
          mine: at(done, 5, 'lead', { scr: 'dash', ev: 1, only: 1 }),
          uni: { ...base, scr: 'uni' },
          cover: { ...base, scr: 'uni', sub: 1 },
          plan: { ...base, scr: 'plan' },
          risk: { ...base, scr: 'plan', box: 'risk' },
          list: at(done, 5, 'lead', { scr: 'list', ev: 1 }),
          assign: { ...base, scr: 'audit', pick: 1 },
          lead: at(base, 1, 'lead', { pick: 1, own0: 1 }),
          program: at(base, 1.2, 'aud', { pick: 1, own0: 1, own: 1 }),
          doc: at(base, 1.2, 'aud', { pick: 1, own0: 1, own: 1, box: 'doc', t: 1 }),
          check: at(done, 1.8, 'rev', {
            set: [],
            back: [{ at: 1.5, by: 'lead', why: 'The fieldwork overlaps month end' }],
          }),
          announce: at(done, 2, 'lead', { set: [] }),
          checks: at(done, 3, 'lead', { set: [], sel: [1, 3] }),
          field: at(done, 4, 'aud'),
          empty: pt(done, 4, 'aud'),
          upload: pt(done, 4, 'aud', { box: 'up' }),
          evidence: pt(done, 5, 'lead', { ev: 1 }),
          question: pt(done, 4.5, 'aud', { ev: 1, q: 1, log: seed(4.4) }),
          answer: pt(asked, 4.5, 'aud', { log: seed(4.8) }),
          second: pt(asked, 5, 'lead'),
          report: at(asked, 6, 'lead'),
          review: at(asked, 7, 'rev'),
          observe: at(asked, 7.5, 'aud', { box: 'ob' }),
          obs: at(asked, 7.5, 'aud', { obs: 1, resp: 1 }),
          back: at(asked, 8, 'cia', { box: 'no', why: 0 }),
          sign: at(asked, 8, 'cia'),
          closed: at(asked, 9, 'cia'),
          log: at(asked, 9, 'cia', { box: 'log' }),
          follow: at(asked, 9, 'aud', { scr: 'post' }),
          fix: at(asked, 9, 'aud', { scr: 'post', box: 'fu' }),
          past: at(asked, 9, 'aud', { scr: 'past', find: 1 }),
          roles: at(asked, 7, 'rev', { box: 'me' }),
        };
      }
      fresh() {
        return {
          scr: 'dash',
          n: 0,
          me: 'admin',
          set: [],
          sel: [],
          risk: [3, 3, 2, 2, 3],
          log: seed(0),
          rlog: [
            ['Travel claims, value at risk', 'High 7', 'Medium 5', 'Farida, 2 April'],
            ['User access, maturity', 'High 7', 'Critical 9', 'Farida, 2 April'],
          ],
        };
      }
      get acts() {
        const set = (k, v) => (s, x) => (s[k] = v === undefined ? x : v);
        return {
          nav: (s, v) => {
            s.scr = v;
            s.look = s.sub = s.box = undefined;
          },
          look: (s, v) => {
            s.look = +v === step(s) ? undefined : +v;
            s.sub = undefined;
          },
          sub: (s, v) => (s.sub = +v),
          qt: (s, v) => (s.qt = +v),
          who: set('box', 'me'),
          log: set('box', 'log'),
          doc: set('box', 'doc'),
          shut: set('box', ''),
          me: (s, v) => {
            s.me = v;
            s.box = '';
          },
          as: (s) => {
            s.me = has(s);
            home(s);
          },
          there: home,
          only: (s) => (s.only = !s.only),
          find: (s) => (s.find = !s.find),
          pick: (s) => (s[s.n ? 'own0' : 'pick'] = 1),
          pass: (s) => {
            // a new check of the same document starts without a remark
            s.why = undefined;
            // the observation is already in the file when a report comes back a second time
            if (s.n === 7 && s.obs) {
              to(s, -1);
              s.n = 8;
              note(s, -1, 'rev', 'Approved the report', 29);
            } else to(s, NEXT[s.n]);
          },
          no: (s) => {
            s.why = undefined;
            s.box = 'no';
          },
          why: (s, v) => (s.why = +v),
          ret: (s) => {
            const [n, why, d] = BACK[s.n],
              by = has(s);
            s.back = [...(s.back || []), { at: s.n, by, why: why[s.why] }];
            note(s, -1, by, `Sent it back: ${why[s.why]}`, d);
            s.n = n;
            s.why = s.look = s.box = s.sub = undefined;
          },
          risk: set('box', 'risk'),
          lv: (s, v) => {
            s.was ??= sum(s.risk);
            s.risk = s.risk.map((x, i) => (i === +v[0] ? +v[1] : x));
          },
          rate: (s) => {
            const t = sum(s.risk);
            if (s.was !== undefined && s.was !== t)
              s.rlog = [
                ...s.rlog,
                [
                  'Supplier onboarding, total',
                  `${band(s.was)[0]} ${s.was}`,
                  `${band(t)[0]} ${t}, ${band(t)[1]}`,
                  `${P[s.me].n}, today`,
                ],
              ];
            s.was = undefined;
            s.box = '';
          },
          final: (s) => {
            s.fin = 1;
            s.sub = undefined;
          },
          ob: set('box', 'ob'),
          resp: set('resp', 1),
          keep: (s) => {
            s.obs = 1;
            s.box = '';
          },
          fu: set('box', 'fu'),
          fix: set('fixed', 1),
          sec: (s, v) => (s.t = +v),
          own: (s) => {
            s.own = 1;
            if (!s.sch) this.later(420, () => (s.t = 1));
          },
          sch: (s, v) => {
            s.sch = +v;
            if (!s.own) this.later(420, () => (s.t = 0));
          },
          sel: (s, v) => (s.sel = s.sel.includes(+v) ? s.sel.filter((x) => x !== +v) : [...s.sel, +v]),
          give: (s) => {
            s.set = [...s.set, ...s.sel];
            s.sel = [];
          },
          open: (s) => (s.scr = 'point'),
          add: set('box', 'up'),
          put: (s) => {
            s.ev = (s.ev || 0) + 1;
            s.box = '';
            note(s, s.ev > 1 ? 4.8 : 4.2);
          },
          ask: (s) => {
            s.q = 1;
            s.n = 4.5;
            note(s, 4.4);
          },
          okay: (s) => to(s, 6),
          sign: (s) => to(s, 9),
        };
      }
      screen(s) {
        return app(s);
      }
      motion(g, q, a) {
        const pop = (l) =>
          l.length && g.from(l, { scale: 0.86, opacity: 0, duration: 0.45, ease: 'back.out(1.8)', clearProps: 'all' });
        const s = this.s,
          i = Object.keys(P).indexOf(has(s)),
          was = this.hand ?? 0,
          pc = this.pct ?? 0;
        this.hand = i < 0 ? 4 : i;
        this.pct = pct(step(s));
        // the file slides from one hand to the next, and the bar catches up
        if (this.hand !== was) {
          const f = q('.fl');
          g.fromTo(
            f,
            { x: (was - this.hand) * 44, y: 0 },
            { x: 0, duration: 0.8, ease: 'power2.inOut', clearProps: 'transform' },
          );
          g.fromTo(
            f,
            { marginTop: 0 },
            { keyframes: { marginTop: [0, -10, 0] }, duration: 0.8, clearProps: 'marginTop' },
          );
        }
        if (this.pct !== pc && q('.pc i').length)
          g.from(q('.pc i'), { width: pc + '%', duration: 0.9, ease: 'power2.out' });
        if (a === 'put') pop(q(`[data-d="${s.ev}"]`));
        if (a === 'ask' || a === 'put')
          g.from(q('.cm li:last-child'), { y: 16, opacity: 0, duration: 0.45, ease: 'power3.out' });
        if (a === 'give') pop(q('.au .fc'));
        if (a === 'lv') pop(q('.tot b'));
        if (a === 'final') pop(q('.rp'));
        if (a === 'keep') pop(q('.obs'));
        if (a === 'sign') {
          const k = q('.ink')[0],
            L = k.getTotalLength();
          g.fromTo(
            k,
            { strokeDasharray: L, strokeDashoffset: L },
            { strokeDashoffset: 0, duration: 1.5, ease: 'power1.inOut', delay: 0.2 },
          );
        }
      }
      restart() {
        this.hand = this.pct = 0;
        super.restart();
      }
    },
  );
  protoDialog('ibis-app', 'Ibis prototype');
})();
