// Chowki: Ritesh's 45 wireframes redrawn in one phone size, as one app that works. Black and white on purpose, because it is still a wireframe.
// <chowki-app shot="e1"> is a still. <chowki-app guide> shows where to tap. All names, numbers and records are samples.
(() => {
  const I = {
    chk: '<path d="M3 8.6l3.300 3.300L13 5"/>',
    arr: '<path d="M2.500 8h11M9.200 3.700L13.500 8l-4.300 4.300"/>',
    clk: '<circle cx="8" cy="8" r="6.200"/><path d="M8 4.800V8l2.200 1.500"/>',
    dsh: '<path d="M3 8h10"/>',
    dot: '<circle cx="8" cy="8" r="3.800" fill="currentColor"/>',
    bk: '<path d="M10 3L5 8l5 5"/>',
    dn: '<path d="M3.500 6L8 10.500 12.500 6"/>',
    up: '<path d="M3.500 10L8 5.500 12.500 10"/>',
    pls: '<path d="M8 2.500v11M2.500 8h11"/>',
    doc: '<path d="M3.500 1.800h6l3 3v9.400h-9zM9.500 1.800v3h3M5.800 8h4.400M5.800 10.800h4.400"/>',
    hom: '<path d="M2 7.500L8 2.500l6 5M3.700 6.300v7.200h8.600V6.300M6.700 13.500V9.700h2.600v3.800"/>',
  };
  const ic = (k, z = 16) =>
    `<svg width="${z}" height="${z}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
  const MO = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const DAY = [
      [2, 12],
      [8, 1],
      [8, 3],
      [8, 4],
      [8, 15],
      [8, 17],
    ],
    on = (d, p = 0) => {
      const [m, n] = DAY[Math.min(d, 5)];
      return new Date(2026, m, n + Math.max(0, d - 5) * 7 + p);
    },
    dm = (t) => `${t.getDate()} ${MO[t.getMonth()]}`,
    full = (t) => `${WD[t.getDay()]}, ${dm(t)}`,
    cnt = (s) => Math.floor((on(s.d) - on(0)) / 2592e5); // one check every three days since 12 March
  const P = {
    kon: { n: 'Kondapur flat', m: 2015, q: 'Survey No. 124/2, Kondapur' },
    whi: { n: 'Whitefield apartment', m: 2016 },
    war: { n: 'Warangal land', m: 2019 },
    hom: { n: 'Hometown land', s: 'September 2026' },
    gac: { n: 'Gachibowli plot', m: 2026, q: 'Survey No. 88, Gachibowli' },
    miy: { n: 'Miyapur shop', m: 2018, s: 'September 2026' },
    man: { n: 'Your property' },
  };
  const since = (s, k) => s.sn?.[k] || P[k].s || 'March 2026';
  const nm = (s, k) => (k === 'man' && s.q ? s.q : P[k].n);
  // what can go wrong: the change, what to do about it, the papers for it, and how it reads once it is settled
  const X = {
    tax: {
      c: 'Annual property tax is due for filing.',
      g: 'This is routine. It happens every year around this time.',
      p: ['Last year’s tax receipt', 'Property ID'],
      d: 'the property tax was filed',
      o: 'We checked again and your property tax shows as paid.',
      r: 'municipal',
    },
    arr: {
      c: 'A property tax arrear of ₹18,400 has built up over 2 years. This wasn’t visible before because the account was never linked to your name in municipal records.',
      g: 'Unpaid tax can block a future sale or attract a penalty if it goes further. Pay directly at the municipal office or portal, using the linked account number below.',
      p: ['Account statement', 'Prior receipts', 'Ownership proof'],
      d: 'the tax arrear was paid',
      o: 'We checked again and the tax arrear is cleared from the record.',
      r: 'municipal',
    },
    fraud: {
      c: 'A new sale deed was registered against this survey number, dated last week. You did not initiate this.',
      g: 'This may be a fraudulent registration. This needs a lawyer, not a form. We recommend acting quickly. Here’s what a property lawyer will need from you.',
      p: ['Registered sale deed', 'Encumbrance certificate', 'Mutation record', 'New deed as filed'],
      d: 'the false claim was settled',
      o: 'We checked again and the false registration is gone from the record.',
      r: 'state',
      w: 'a lawyer is handling this',
    },
    mut: {
      c: 'The mutation for this property was never completed. It’s still in a previous owner’s name.',
      g: 'Until your name is on the revenue record, this can block a sale or a loan. Apply for mutation at the local revenue office with the papers below.',
      p: ['Registered sale deed', 'Encumbrance certificate', 'Latest property tax receipt'],
      d: 'the mutation was done',
      o: 'We checked again and the property is now in your name.',
      r: 'state',
      w: 'the mutation is under way',
    },
  };
  const B = {
    clear: ['chk', 'Clear'],
    needs: ['dot', 'Needs you'],
    prog: ['arr', 'In progress'],
    conf: ['clk', 'Confirming'],
    cant: ['dsh', 'Can’t check'],
  };
  const bd = (k, c = '') => (B[k] ? `<span class="bd ${k} ${c}">${ic(B[k][0], c ? 18 : 14)}${B[k][1]}</span>` : '');
  const lab = (t) => `<p class="lb">${t}</p>`,
    row = (a, b) => `<li><span>${a}</span><span class="m">${b}</span></li>`;
  const btn = (a, t, c = 'p', v = '', g = 1) => act(a, t, 'b ' + c, v, g ? 'data-g' : '');
  const bar = (...b) => `<div class="bar">${b.join('')}</div>`;
  const nav = (t) => `<div class="nav">${act('back', ic('bk', 18) + t, 'bk')}</div>`;
  const facts = (s, k) => {
    const i = s.is[k],
      n = s.st[k] !== 'clear',
      no = (n && { arr: [5], tax: [5], fraud: [0, 1], mut: [0, 4] }[i]) || [];
    return [
      'Ownership still in your name',
      'No new sale deed registered against this survey number',
      'No mortgage or lien on the record',
      'No pending court case',
      `Mutation complete, ${P[k].m || 2026}`,
      'Property tax paid to 2026',
    ].filter((_, j) => !no.includes(j));
  };
  const ul = (a, c = '') => `<ul class="ft ${c}">${a.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  const rest = (s, k) => `<hr><h4>Everything else on this property is clear.</h4>${ul(facts(s, k))}`;
  const steps = (s) =>
    `<ol class="stp">${['Reaching the state portal', 'Matching the survey number', 'Reading the record'].map((t, i) => `<li class="${i < s.step ? 'y' : i === s.step ? 'now' : ''}"><i>${i < s.step ? ic('chk', 14) : ''}</i>${t}</li>`).join('')}</ol>`;
  const today = (s) => s.d === 0,
    late = (s) => s.d > 3;
  const last = (s, k) =>
    s.st[k] === 'cant' ? (late(s) ? 'Last checked 1 September' : 'Last checked Tuesday') : 'Last checked today';
  const card = (s, k, g) => {
    const t = s.st[k],
      m =
        t === 'check'
          ? 'Checking for the first time. We’ll notify you.'
          : t === 'conf'
            ? 'Next check in about 2 days'
            : t === 'nokh'
              ? 'No Khata issued yet'
              : t === 'man'
                ? 'Added by you, not verified yet'
                : last(s, k);
    return act(
      'open',
      `<span class="r"><b>${nm(s, k)}</b>${t === 'check' ? '<i class="spin"></i>' : bd(t)}</span><span class="m">${m}</span>`,
      'pc ' + t,
      k,
      g ? 'data-g' : '',
    );
  };
  const sort = (s) => [...s.ps].sort((a, b) => (s.st[b] === 'needs') - (s.st[a] === 'needs'));
  const cards = (s) => {
    const o = sort(s);
    return `<div class="cards">${o.map((k, i) => card(s, k, !i)).join('')}</div>`;
  };
  // ---- the property page: one header, three tabs ----
  const head = (s, k) => {
    const t = s.st[k],
      sn = today(s) || k === s.nw ? 'today' : since(s, k);
    return `<div class="hd ${t}"><b>${nm(s, k)}</b>${bd(t, 'lg')}${t === 'cant' ? `<p>Last known: clear, as of ${late(s) ? '1 September' : 'Tuesday'}</p>` : ''}<p class="r m"><span>${{ check: 'First check running', conf: 'Next check in about 2 days', nokh: 'No Khata issued yet', man: 'Not verified yet' }[t] || last(s, k)}</span><span>Watched since ${sn}</span></p></div>`;
  };
  const status = (s, k) => {
    const t = s.st[k],
      x = X[s.is[k]],
      dt = on(s.d);
    return {
      clear: () =>
        `<h3>Checked against the state record today.</h3>${ul(facts(s, k))}<p class="m">Next check in about 3 days.</p>`,
      needs: () =>
        `<h3>What changed</h3><p>${x.c}</p><p class="m">${today(s) ? 'Found today, during the first check.' : 'Noticed today, during the regular check.'}</p>${rest(s, k)}`,
      prog: () =>
        `<h3>What changed</h3><p>${x.c}</p><p class="m">Noticed ${dm(s.at || dt)}, during the regular check.</p><hr><h3>Where this stands</h3><p>You told us on ${dm(s.at || dt)} that ${x.w}.</p><p>We’re still checking this property every day. If anything else moves on the record, you’ll hear from us.</p>`,
      conf: () =>
        `<h3>You marked this resolved</h3><p>You told us on ${dm(dt)} that ${x.d}.</p><p>We’ll check the ${x.r} record on ${dm(on(s.d, 2))} and confirm it there. Until we’ve seen it ourselves, we won’t call this clear.</p>${rest(s, k)}`,
      cant: () =>
        late(s)
          ? `<h3>Still can’t check this property. It’s been 2 weeks.</h3><p>This usually means a longer outage at the state portal, or something about this property needs manual verification.</p><p>We can’t fix this automatically, so here’s what you can do.</p>`
          : `<h3>As of Tuesday, this property was clear. We haven’t been able to see the record since.</h3><p>The Telangana land records portal has been down since Tuesday. This is on their end, not yours. We’re retrying automatically, so there’s nothing for you to do.</p><p class="m">Next retry in about 6 hours</p><hr>${lab('What we saw on Tuesday, 1 September')}${ul(facts(s, k), 'old')}`,
      check: () =>
        `<h3>Checking the record for this property.</h3><p>This usually takes a moment.</p>${steps(s)}<p class="m">We’ll notify you when it’s done.</p>`,
      nokh: () =>
        `<div class="abt">${ic('hom', 22)}${lab('About this property')}<h3>No Khata has been issued for this property yet.</h3></div><p>That’s common for inherited land that hasn’t gone through mutation. This isn’t something we can fetch. It needs to be created first.</p><p>We’re still watching this survey number for anything else: a new registration, a court case, an encumbrance.</p>`,
      man: () =>
        `<div class="abt">${ic('hom', 22)}${lab('About this property')}<h3>We haven’t matched this to a record yet.</h3></div><p>You added it by hand, so there’s nothing to check it against. Add a document that shows its survey number and we’ll try again.</p>`,
    }[t]();
  };
  const it = (t, b, src, l) =>
      `<li><b>${t}</b>${b ? `<p>${b}</p>` : ''}<p class="m">${src}${l ? ` <u>${l}</u>` : ''}</p></li>`,
    SR = 'From the state record.',
    CH = 'By Chowki.',
    quiet = '<li class="q"><p class="m">57 checks between March and August. Nothing changed.</p></li>';
  const time = (s, k) => {
    const y = (a, l) => (l ? `<h4 class="yr">${a}</h4><ol class="tl">${l}</ol>` : ''),
      cut = '<p class="cut"><span>Before we started watching</span></p>',
      t = s.st[k],
      nw = today(s) || k === s.nw,
      w = it(since(s, k) + ' · Watched since', 'We started checking this property against the state record.', CH),
      q = s.d && since(s, k)[0] === 'M' ? quiet : '';
    if (t === 'check' || t === 'man')
      return (
        y(
          '2026',
          it(
            'Today · Added by you',
            `You claimed this property${t === 'man' ? ' by hand' : ' with ' + P[k].q}.`,
            'By you.',
          ),
        ) + `<p class="m">The rest of this property’s history fills in as soon as the first check finishes.</p>`
      );
    const first =
      it(
        'Today · First check complete',
        t === 'needs' ? 'One thing on the record needs you.' : 'Nothing on the record needs you.',
        CH,
      ) + it('Today · Watched since', '', CH);
    if (k === 'gac')
      return (
        y(
          '2026',
          nw
            ? first
            : (t === 'clear'
                ? it('This year · Mutated to your name', 'Revenue records updated from the previous owner.', SR)
                : '') + w,
        ) +
        cut +
        y('2021', it('July 2021 · Registered', 'Sale deed executed and registered at Serilingampally SRO.', SR)) +
        '<p class="m">This is everything on the record so far. It fills in as we keep checking.</p>'
      );
    if (k === 'whi')
      return (
        y(
          '2026',
          (s.is.whi === 'fraud'
            ? (t === 'prog'
                ? it(
                    '4 September · Marked as in progress',
                    'You told us a lawyer is handling the registration filed against this survey number.',
                    'By you.',
                  )
                : '') +
              it(
                '4 September · New sale deed registered',
                'Dated 28 August, against this survey number. Not initiated by you.',
                SR,
                'New deed as filed',
              )
            : '') +
            (s.pd ? it('3 September · Tax arrear cleared', 'Confirmed against the municipal record.', CH) : '') +
            it('1 September · Tax arrear found', '₹18,400 built up over 2 years.', CH) +
            q +
            w,
        ) +
        cut +
        y('2016', it('August 2016 · Mutated to your name', '', SR)) +
        y(
          '2011',
          it('March 2011 · Registered', 'Sale deed executed and registered at Marathahalli SRO.', SR, 'Sale deed'),
        )
      );
    if (k === 'kon')
      return (
        y(
          '2026',
          (s.kp ? it('17 September · Property tax paid', '₹12,300 for 2026–27.', SR) : '') + (nw ? first : q + w),
        ) +
        cut +
        y('2015', it('June 2015 · Mutated to your name', 'Revenue records updated from the previous owner.', SR)) +
        y(
          '2014',
          it('November 2014 · Registered', 'Sale deed executed and registered at Kondapur SRO.', SR, 'Sale deed') +
            it('November 2014 · Khata issued', '', SR),
        )
      );
    return (
      y('2026', q + w) +
      cut +
      (P[k].m
        ? y(P[k].m, it(`${P[k].m} · Mutated to your name`, 'Revenue records updated from the previous owner.', SR))
        : `<p class="m">Nothing on the record before this.${t === 'nokh' ? ' No Khata has been issued yet.' : ''}</p>`)
    );
  };
  const MISS = [
    ['Builder allotment letter', 'Issued privately'],
    ['Society share certificate', 'Held by the society'],
    ['Private sale agreement', 'Issued privately'],
  ];
  const docs = (s, k) => {
    const none = ['check', 'man', 'nokh'].includes(s.st[k]);
    return (
      lab('Fetched by Chowki') +
      (none
        ? '<p>Nothing yet. Documents appear here as we find them on the record.</p>'
        : act(
            'ex',
            `<span>12 documents, all current</span><span class="lk">${s.ex ? 'Hide' : 'Show'}${ic(s.ex ? 'up' : 'dn', 14)}</span>`,
            'rw',
            '',
            `data-g aria-expanded="${!!s.ex}"`,
          ) +
          (s.ex
            ? `<ul class="ls">${row('Encumbrance certificate', 'fetched today') + row('Property tax receipt 2026', 'fetched today') + row('Mutation record', 'fetched March 2026') + row('Sale deed', 'fetched March 2026') + row('8 earlier tax receipts', '2018 to 2025')}</ul>`
            : '')) +
      (s.ad.length
        ? lab('Added by you') +
          `<ul class="ls">${s.ad.map((i) => row(MISS[i][0], today(s) ? 'added today' : 'added March 2026')).join('')}</ul>`
        : '') +
      `<div class="bx"><h3>Add anything we can’t fetch.</h3><p>Private agreements, builder letters, family documents. Keep them here alongside what we’re watching.</p>${btn('miss', 'Add a document', 'o')}</div>`
    );
  };
  const propBar = (s, k) => {
    const t = s.st[k];
    if (s.tab) return '';
    return (
      {
        needs: () => bar(btn('todo', 'See what to do')),
        prog: () => bar(btn('pack', 'Get document package'), btn('ask', 'Something changed, update us', 't', '', 0)),
        cant: () =>
          late(s)
            ? bar(btn('docs', 'Add a document instead'), btn('call', 'Contact the local office', 'o', '', 0))
            : '',
        nokh: () =>
          bar(btn('todo', 'See what mutation involves'), btn('pack', 'Get the document package for it', 'o', '', 0)),
        man: () => bar(btn('docs', 'Add a document')),
      }[t]?.() || ''
    );
  };
  // ---- sheets ----
  const SHEET = {
    ok: (s) =>
      `<div class="big">${ic('chk', 30)}</div><h3 class="c">All clear</h3><p class="c">Checked ${cnt(s)} times since March.</p>${btn('shut', 'Done')}`,
    att: (s) =>
      `<div class="big o">${ic('dot', 30)}</div><h3 class="c">This needs attention</h3><p class="c">Checked ${cnt(s)} times since March.</p>${btn('see', 'See what changed')}`,
    law: (s) =>
      `<div class="pc in">${card(s, s.cur).replace(/<\/?button[^>]*>/g, '')}</div><h3>Have you been in touch with a lawyer about this?</h3><p>If yes, this property moves to <b>In progress</b> until it’s resolved.</p>${btn('yes', 'Yes, in progress')}${btn('shut', 'Not yet', 'o', '', 0)}`,
    pack: (s) =>
      s.pk
        ? `<div class="big">${ic('chk', 30)}</div><h3 class="c">${s.pk === 'sent' ? 'On its way' : 'Saved to this phone'}</h3><p class="c">${s.pk === 'sent' ? 'Printed copies reach you or your representative by courier.' : `${X[s.is[s.cur]].p.length} documents, ready to show or print.`}</p>${btn('shut', 'Done')}`
        : `<h3>Your document package</h3><ul class="ls">${X[s.is[s.cur]].p.map((t) => `<li><span class="dc">${ic('doc', 18)}${t}</span></li>`).join('')}</ul>${btn('save', 'Save to this phone')}${btn('send', 'Have it delivered instead', 't', '', 0)}`,
    fix: () =>
      `<h3>Is this resolved?</h3><p>If yes, we’ll check the record ourselves before we call it clear.</p>${btn('mark', 'Yes, it’s resolved')}${btn('shut', 'Not yet', 'o', '', 0)}`,
  };
  const NOTE = {
    arr: () => 'Your Whitefield apartment needs you. Tap to see what changed.',
    fraud: () => 'Your Whitefield apartment needs you. Tap to see what changed.',
    tax: () => 'A routine reminder for your Kondapur flat.',
    ok: (s) => `We checked again. Your ${P[s.cur].n} is all clear.`,
  };
  const chrome = (b, c = '') =>
    `<div class="scr ${c}"><div class="sb" aria-hidden="true"><b>9:41</b><svg width="68" height="14" viewBox="0 0 68 14" fill="currentColor"><path d="M0 9h3v4H0zM5 6.500h3V13H5zM10 3.500h3V13h-3zM15 .5h3V13h-3z"/><path d="M30.500 3C27.500 3 25 4.100 23 5.900l1.600 1.700a8.500 8.500 0 0111.800 0L38 5.900C36 4.100 33.500 3 30.500 3zm0 4a5.600 5.600 0 00-4 1.700l1.600 1.700a3.300 3.300 0 014.800 0l1.600-1.700a5.600 5.600 0 00-4-1.700zm0 4a1.700 1.700 0 00-1.200.5l1.200 1.400 1.200-1.400a1.700 1.700 0 00-1.200-.5z"/><rect x="44.500" y="1" width="19" height="11.500" rx="3.200" fill="none" stroke="currentColor" stroke-width="1.200"/><rect x="46.300" y="2.800" width="15.400" height="7.900" rx="1.800"/><path d="M65 5v3.500c1-.2 1.600-.9 1.600-1.750S66 5.200 65 5z"/></svg></div>${b}<div class="hi" aria-hidden="true"><i></i></div></div>`;
  const sd = (h, k) => `<main class="sd" data-k="${k}">${h}</main>`,
    mid = (h) => `<main class="sd mid">${h}</main>`;
  const add = () => act('add', ic('pls', 18) + 'Add a property', 'add');
  const field = (s) =>
    `<label class="fl"><span class="sr">Survey number or address</span><input data-k="q" value="${s.q.replace(/"/g, '&quot;').replace(/</g, '&lt;')}" placeholder="Survey number or address" autocomplete="off" enterkeyhint="go" ${s.er ? 'aria-invalid="true"' : ''}></label>`;
  const SC = {
    empty: () =>
      chrome(
        mid(
          `<div class="mk">${ic('hom', 30)}</div><h2>We watch your properties so you don’t have to.</h2><p>Add a property and we’ll check it against the government record, then tell you the moment anything changes.</p><p class="m">Nothing added yet.</p>`,
        ) + bar(btn('add', 'Add your first property')),
      ),
    add: (s) => {
      const e = s.ps.includes('kon') ? P.gac.q : P.kon.q;
      return chrome(
        nav('Back') +
          sd(
            `<h2 tabindex="-1">What are you adding?</h2><p>A survey number or an address is enough. We’ll take it from there.</p>${field(s)}${s.er ? '<p class="er">Type a survey number or an address first.</p>' : ''}<p class="m eg">For example ${act('eg', e, 'lk', e)}</p>`,
            'add',
          ) +
          bar(btn('go', 'Continue')),
      );
    },
    proof: (s) =>
      chrome(
        nav('Back') +
          sd(
            `<h2 tabindex="-1">Have a document handy? You can skip this.</h2><p>Adding one helps us confirm faster, but it’s not required. We can start watching either way.</p>${s.fi ? `<div class="dz on"><span>${ic('doc', 34)}</span><b>Sale deed.pdf</b><p class="m">Attached</p></div>` : '<div class="dz"><p class="m">Your document shows here</p></div>'}`,
            'proof',
          ) +
          (s.fi
            ? bar(btn('skip', 'Continue'), btn('unat', 'Remove it', 't', '', 0))
            : `<div class="bar two">${btn('attach', 'Attach', 'o')}${btn('skip', 'Skip', 'o')}</div>`),
      ),
    fetch: (s) =>
      chrome(
        mid(
          `<h2>Checking the record for this property.</h2><div class="pb"><i style="width:${[14, 48, 82][Math.min(2, s.step)]}%"></i></div><p>This usually takes a moment.</p>${steps(s)}`,
        ),
      ),
    none: (s) =>
      chrome(
        nav('Back') +
          sd(
            `<h2 tabindex="-1">We couldn’t find a match for that.</h2><p>Double check the survey number or address, or try adding it a different way. This is common with newer or informally described plots.</p>${field(s)}<p class="m eg">Did you mean ${act('eg', P[s.ps.includes('kon') ? 'gac' : 'kon'].q, 'lk', P[s.ps.includes('kon') ? 'gac' : 'kon'].q)}</p>`,
            'none',
          ) +
          bar(btn('try', 'Try again'), btn('hand', 'Add it manually instead', 't', '', 0)),
      ),
    set: () =>
      chrome(
        mid(
          `<div class="big xl">${ic('chk', 44)}</div><h2>You’re set. We’re watching this property now.</h2><p>We’ll check it against the government record on a regular cycle and tell you the moment anything changes.</p>`,
        ) + bar(btn('home', 'Go to your properties')),
      ),
    home: (s) => chrome(sd(`<h2 class="hm" tabindex="-1">Your properties</h2>${cards(s)}${add()}`, 'home')),
    digest: (s) => {
      const w = s.ps.filter((k) => s.st[k] === 'needs');
      return chrome(
        sd(
          `<h2 class="hm" tabindex="-1">While you were away</h2><p>We checked your ${s.ps.length} properties ${cnt(s)} times. ${w.length ? `Everything stayed clear, except your ${P[w[0]].n}.` : 'Everything stayed clear.'}</p>${cards(s)}`,
          'digest',
        ) + bar(btn('home', 'Go to your properties', 'o', '', 0)),
      );
    },
    prop: (s) =>
      chrome(
        nav('Your properties') +
          sd(
            `${head(s, s.cur)}<div class="tabs" role="tablist">${['Status', 'Timeline', 'Documents'].map((t, i) => act('tab', t, s.tab === i ? 'on' : '', i, `role="tab" aria-selected="${s.tab === i}"`)).join('')}</div><section class="pn">${[status, time, docs][s.tab](s, s.cur)}</section>`,
            'prop' + s.cur + s.tab,
          ) +
          propBar(s, s.cur),
      ),
    change: (s) =>
      chrome(
        nav(nm(s, s.cur)) +
          sd(
            `${bd('needs', 'lg')}<h2 class="bl" tabindex="-1">What changed</h2><p class="l">${X[s.is[s.cur]].c}</p><p class="m">Noticed today, during the regular check.</p>`,
            'change',
          ) +
          bar(btn('todo', 'See what to do')),
      ),
    todo: (s) => {
      const x = X[s.is[s.cur]],
        f = s.is[s.cur] === 'fraud';
      return chrome(
        nav(s.via === 'prop' ? nm(s, s.cur) : 'What changed') +
          sd(
            `<h2 tabindex="-1">What to do</h2>${lab('Guidance')}<p class="l">${x.g}</p>${s.is[s.cur] === 'arr' ? `<div class="ac"><span><span class="m">Linked account number</span><b>PTIN 1011 0000 4231</b></span>${act('copy', s.cp ? 'Copied' : 'Copy', 'lk')}</div>` : ''}${lab('Document package')}<ul class="ls">${x.p.map((t) => `<li><span class="dc">${ic('doc', 18)}${t}</span></li>`).join('')}</ul>`,
            'todo',
          ) +
          (f
            ? bar(btn('lawyer', 'Find a property lawyer'), btn('pack', 'Get document package', 'o'))
            : bar(btn('pack', 'Get document package'), btn('mark', 'Mark as resolved', 't'))),
      );
    },
    done: (s) =>
      chrome(
        mid(
          `<div class="big o xl">${ic('clk', 44)}</div><h2 class="c">Marked as resolved</h2><p class="c">We’ll confirm this at the next check.</p>${card(s, s.cur)}`,
        ) + bar(btn('home', 'Go to your properties')),
      ),
    clear: (s) =>
      chrome(
        mid(
          `<div class="big xl">${ic('chk', 44)}</div><h2 class="c">Confirmed. All clear now.</h2><p class="c">${X[s.was || 'arr'].o}</p>${card(s, s.cur)}`,
        ) + bar(btn('home', 'Go to your properties')),
      ),
    missing: (s) =>
      chrome(
        nav(nm(s, s.cur)) +
          sd(
            `<h2 tabindex="-1">You’ll need to add these.</h2><ul class="ls ms">${MISS.map((m, i) => `<li><span><b>${m[0]}</b><span class="m">${m[1]}</span></span>${s.ad.includes(i) ? `<span class="ok">${ic('chk', 16)}Added</span>` : act('doc', 'Add', 'sm', i, `data-g aria-label="Add ${m[0]}"`)}</li>`).join('')}</ul>`,
            'missing',
          ) +
          bar(btn('docs', 'Done', 'o', '', 0)),
      ),
    lock: (s) =>
      chrome(
        `<main class="lk0"><p class="dt">${full(on(s.d))}</p><p class="tm">9:41</p>${s.nt && !s.ro ? act('note', `<span class="ap">${ic('hom', 22)}</span><span><span class="r"><b>Chowki</b><span>now</span></span>${NOTE[s.nt](s)}</span>`, 'nt', '', 'data-g') : ''}</main>${act('unlock', ic('up', 18) + 'Open Chowki', 'un')}`,
        'dark',
      ),
  };
  // ---- what each day brings while the phone is away ----
  const EV = (s) => {
    s.d++;
    s.nt = '';
    s.sheet = '';
    s.nw = '';
    s.at = s.at || null;
    const c = s.st;
    Object.keys(c).forEach((k) => {
      if ((k !== 'man' && c[k] === 'check') || (c[k] === 'conf' && k === 'gac')) {
        c[k] = 'clear';
        delete s.is[k];
      }
    });
    if (s.d === 1) {
      for (const k of ['kon', 'whi', 'war']) if (!s.ps.includes(k)) s.ps.push(k);
      Object.assign(c, { kon: 'clear', whi: 'needs', war: 'clear' });
      s.is.whi = 'arr';
      s.nt = 'arr';
      s.cur = 'whi';
    } else if (s.d === 2) {
      c.war = 'cant';
      s.cur = 'whi';
      if (c.whi === 'conf') {
        c.whi = 'clear';
        s.was = s.is.whi;
        delete s.is.whi;
        s.pd = 1;
        s.nt = 'ok';
      } else s.nt = 'arr';
    } else if (s.d === 3) {
      c.whi = 'needs';
      s.is.whi = 'fraud';
      s.nt = 'fraud';
      s.cur = 'whi';
    } else if (s.d === 4) {
      for (const k of ['hom', 'miy']) if (!s.ps.includes(k)) s.ps.push(k);
      Object.assign(c, { hom: 'nokh', miy: 'clear', kon: 'needs' });
      s.is.hom = 'mut';
      s.is.kon = 'tax';
      s.nt = 'tax';
      s.cur = 'kon';
    } else {
      const k = ['kon', 'whi', 'hom'].find((k) => c[k] === 'conf');
      if (k) {
        c[k] = 'clear';
        s.was = s.is[k];
        delete s.is[k];
        if (k === 'kon') s.kp = 1;
        s.nt = 'ok';
        s.cur = k;
      }
    }
  };
  // ---- every screen, by id: [group, name, state]. Ids follow the numbering in Figma ----
  const Z = { ps: ['kon', 'whi', 'war'], st: { kon: 'clear', whi: 'clear', war: 'clear' } },
    six = ['kon', 'whi', 'war', 'hom', 'gac', 'miy'],
    q = P.kon.q + ', Hyderabad';
  const W = (whi, is, x = {}) => ({
    ...Z,
    cur: 'whi',
    st: { kon: 'clear', whi, war: (x.d || 1) > 1 ? 'cant' : 'clear' },
    is: { whi: is },
    d: 1,
    ...x,
  });
  const K = (x) => ({ ...Z, cur: 'kon', d: 1, ...x }),
    N = (k, st, x = {}) => ({ d: 0, ps: [k], cur: k, st: { [k]: st }, ...x });
  const L = ['First night', 'A quick look', 'Something changed', 'One property', 'Can’t check'],
    SH = {
      a1: [0, 'Empty home', { scr: 'empty' }],
      a2: [0, 'Claim a property', { scr: 'add' }],
      a2b: [9, 'Claim a property, typed', { scr: 'add', q }],
      a3: [0, 'Optional proof', { scr: 'proof', q }],
      a3b: [0, 'Proof attached', { scr: 'proof', q, fi: 1 }],
      a4: [0, 'Fetching', { scr: 'fetch', q, step: 2 }],
      a4b: [0, 'No match found', { scr: 'none', q: 'Survey No. 124-2 Kondapur' }],
      a5: [0, 'Claimed', { scr: 'set', q }],
      a6: [0, 'Home, during the first check', N('kon', 'check', { scr: 'home' })],
      e8: [0, 'First check: status', N('gac', 'check', { scr: 'prop', step: 2 })],
      e8b: [0, 'First check: timeline', N('gac', 'check', { scr: 'prop', tab: 1 })],
      a7a: [0, 'First result: clear', N('kon', 'clear', { scr: 'prop' })],
      a7b: [0, 'First result: needs you', N('gac', 'needs', { scr: 'prop', is: { gac: 'mut' } })],
      e11: [0, 'A thin timeline', N('gac', 'clear', { scr: 'prop', tab: 1 })],
      b1: [1, 'Home', W('needs', 'fraud', { scr: 'home', d: 3 })],
      b1s: [
        1,
        'Home with six properties',
        {
          scr: 'home',
          d: 4,
          ps: six,
          cur: 'whi',
          st: { kon: 'clear', whi: 'needs', war: 'cant', hom: 'prog', gac: 'conf', miy: 'clear' },
          is: { whi: 'fraud', hom: 'mut', gac: 'mut' },
        },
      ],
      b3a: [1, 'Summary: all clear', K({ scr: 'home', sheet: 'ok' })],
      b3b: [1, 'Summary: needs attention', W('needs', 'arr', { scr: 'home', sheet: 'att' })],
      b4: [1, 'Back after a long gap', W('needs', 'arr', { scr: 'digest' })],
      c1u: [2, 'Notification: urgent', W('needs', 'fraud', { scr: 'lock', d: 3, nt: 'fraud' })],
      c1r: [
        2,
        'Notification: routine',
        {
          ...Z,
          scr: 'lock',
          d: 4,
          nt: 'tax',
          cur: 'kon',
          st: { kon: 'needs', whi: 'clear', war: 'cant' },
          is: { kon: 'tax' },
        },
      ],
      c2a: [2, 'What changed: tax arrear', W('needs', 'arr', { scr: 'change' })],
      c2f: [2, 'What changed: a false claim', W('needs', 'fraud', { scr: 'change', d: 3 })],
      c2r: [
        2,
        'What changed: routine tax',
        { ...Z, scr: 'change', d: 4, cur: 'kon', st: { kon: 'needs', whi: 'clear', war: 'cant' }, is: { kon: 'tax' } },
      ],
      c3a: [2, 'What to do: tax arrear', W('needs', 'arr', { scr: 'todo' })],
      c3f: [2, 'What to do: a false claim', W('needs', 'fraud', { scr: 'todo', d: 3 })],
      c3r: [
        2,
        'What to do: routine tax',
        { ...Z, scr: 'todo', d: 4, cur: 'kon', st: { kon: 'needs', whi: 'clear', war: 'cant' }, is: { kon: 'tax' } },
      ],
      mut: [2, 'What to do: mutation', N('gac', 'needs', { scr: 'todo', via: 'prop', is: { gac: 'mut' } })],
      c3l: [2, 'After “Find a property lawyer”', W('needs', 'fraud', { scr: 'todo', d: 3, sheet: 'law' })],
      pack: [2, 'Document package', W('needs', 'fraud', { scr: 'todo', d: 3, sheet: 'pack' })],
      c4a: [2, 'Marked as resolved', W('conf', 'arr', { scr: 'done' })],
      c4b: [2, 'Confirmed at the next check', W('clear', '', { scr: 'clear', d: 2, was: 'arr', pd: 1 })],
      e4: [2, 'Needs you', W('needs', 'arr', { scr: 'prop' })],
      e6: [2, 'Confirming', W('conf', 'arr', { scr: 'prop' })],
      e5: [2, 'In progress, with a lawyer', W('prog', 'fraud', { scr: 'prop', d: 3, pd: 1 })],
      e10: [2, 'Timeline with changes in it', W('prog', 'fraud', { scr: 'prop', d: 3, pd: 1, tab: 1 })],
      e1: [3, 'Clear: status', K({ scr: 'prop' })],
      e2: [3, 'Clear: timeline', K({ scr: 'prop', d: 5, kp: 1, tab: 1 })],
      e3: [3, 'Clear: documents', K({ scr: 'prop', tab: 2, ad: [0] })],
      e3b: [3, 'Clear: documents, opened', K({ scr: 'prop', tab: 2, ad: [0], ex: 1 })],
      a9: [3, 'What we can’t fetch', K({ scr: 'missing', ad: [] })],
      e7: [4, 'Can’t check, for now', W('clear', '', { scr: 'prop', cur: 'war', d: 3 })],
      e7b: [4, 'Can’t check, needs you', W('clear', '', { scr: 'prop', cur: 'war', d: 4 })],
      e9: [
        4,
        'The record was never issued',
        {
          scr: 'prop',
          d: 4,
          ps: six,
          cur: 'hom',
          st: { kon: 'clear', whi: 'clear', war: 'cant', hom: 'nokh', gac: 'clear', miy: 'clear' },
          is: { hom: 'mut' },
        },
      ],
      r4a: [
        9,
        'Routine tax, marked as resolved',
        { ...Z, scr: 'done', d: 4, cur: 'kon', st: { kon: 'conf', whi: 'clear', war: 'cant' }, is: { kon: 'tax' } },
      ],
      r4b: [
        9,
        'Routine tax, confirmed',
        { ...Z, scr: 'clear', d: 5, cur: 'kon', was: 'tax', kp: 1, st: { kon: 'clear', whi: 'clear', war: 'cant' } },
      ],
    };
  // Ritesh's own notes from the board
  const MY = {
    a4b: 'The box keeps what the owner typed. “Add it manually” starts the property as unverified. It never shows as a failure.',
    a6: 'The same card shape as the normal home. No status yet, because a status only shows once a check has finished.',
    a7b: '“See what to do” opens the resolution card.',
    e3: 'It sits in the documents of every property. Always there, never a gate.',
    a9: 'A plain list with no warning signs. Each line says where the document lives, not what the owner failed to do.',
  };
  const CUE = (s) => {
    if (s.ro) return 'Time passes, and Chowki keeps checking.';
    if (s.sid) return MY[s.sid] ? 'My note: ' + MY[s.sid] : SH[s.sid][1];
    if (!s.ps.length)
      return s.scr === 'empty'
        ? 'You’re the owner. Add your first property.'
        : s.scr === 'none'
          ? 'Nothing matched. Try the example, or add it by hand.'
          : 'Type a survey number, or tap the example.';
    if (s.scr === 'lock')
      return s.nt
        ? [
            '',
            'Almost six months later. By now you watch three properties.',
            'Two days later. Chowki has checked again.',
            'The next day. Something is wrong.',
            'Two weeks later. You watch more properties now.',
          ][s.d] || 'A week later.'
        : 'A quiet week. Nothing to report, so Chowki says nothing.';
    if (s.ps.some((k) => s.st[k] === 'check')) return 'The first check is running. Open the card to follow it.';
    if (s.ps.some((k) => s.st[k] === 'needs')) return 'One property needs you. Open it and see it through.';
    return 'Nothing needs you now. Put the phone away and see what happens.';
  };
  class ChowkiApp extends AppBase {
    css = SITE + 'playground/chowki/prototype.css';
    title = 'Chowki';
    shots = Object.fromEntries(Object.entries(SH).map(([k, v]) => [k, { ...v[2], sid: k }]));
    order = [
      'lock',
      'empty',
      'digest',
      'home',
      'add',
      'proof',
      'fetch',
      'none',
      'set',
      'prop',
      'missing',
      'change',
      'todo',
      'done',
      'clear',
    ];
    names = {
      lock: 'lock',
      empty: 'first',
      add: 'add a property',
      proof: 'optional proof',
      fetch: 'checking',
      none: 'no match',
      set: 'claimed',
      home: 'your properties',
      digest: 'while you were away',
      prop: 'property',
      change: 'what changed',
      todo: 'what to do',
      done: 'marked as resolved',
      clear: 'confirmed',
      missing: 'missing documents',
    };
    fresh() {
      return {
        scr: 'empty',
        d: 0,
        ps: [],
        st: {},
        is: {},
        ad: [],
        q: '',
        cur: 'kon',
        tab: 0,
        step: 0,
        sheet: '',
        via: 'change',
      };
    }
    connectedCallback() {
      super.connectedCallback();
      if (this.watch) return;
      this.watch = 1;
      const tall = () => {
        const w = this.clientWidth,
          h = this.clientHeight;
        if (w && h) this.d.style.setProperty('--h', Math.max(500, (h * 390) / w) + 'px');
      };
      new ResizeObserver(tall).observe(this);
      tall();
      if (this.still) return;
      this.l.addEventListener('input', (e) => {
        this.s.q = e.target.value;
      });
      this.l.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.matches('input')) {
          e.preventDefault();
          this.do(this.s.scr === 'none' ? 'try' : 'go');
        }
        if (e.key === 'Escape' && this.s.sheet) {
          e.stopPropagation();
          e.preventDefault();
          this.do('shut');
        }
      });
    }
    screen(s) {
      const h = SC[s.scr](s);
      return (
        (s.sheet
          ? `<div class="un0" inert>${h}</div>${act('shut', '<span class="sr">Close</span>', 'scrim')}<div class="sheet" role="dialog" aria-modal="true"><i class="hdl"></i>${SHEET[s.sheet](s)}</div>`
          : h) + (s.to ? `<p class="toast" role="status">${s.to}</p>` : '')
      );
    }
    // jumps to one of the screens above
    go(id) {
      if (!SH[id]) return;
      this.run = (this.run || 0) + 1;
      this.s = Object.assign(this.fresh(), structuredClone(this.shots[id]));
      if (this.was) this.was = '~';
      if (id === 'a4' && !calm.matches) {
        this.s.step = 0;
        [800, 1600].forEach((t, i) =>
          this.later(t, () => {
            this.s.step = i + 1;
          }),
        );
      }
      this.view();
    }
    fetching() {
      const s = this.s;
      s.scr = 'fetch';
      s.step = 0;
      [850, 1700].forEach((t, i) =>
        this.later(t, () => {
          if (s.scr === 'fetch') s.step = i + 1;
        }),
      );
      this.later(2700, () => {
        if (s.scr !== 'fetch') return;
        const k =
          /124\s*\/\s*2/.test(s.q) && !s.ps.includes('kon')
            ? 'kon'
            : /\b88\b/.test(s.q) && !s.ps.includes('gac')
              ? 'gac'
              : '';
        if (k) {
          s.cur = k;
          s.scr = 'set';
        } else s.scr = 'none';
      });
    }
    begin() {
      const s = this.s,
        k = s.cur;
      if (s.ps.includes(k)) return;
      s.ps.push(k);
      s.nw = k;
      (s.sn ??= {})[k] = MO[on(s.d).getMonth()] + ' 2026';
      s.st[k] = 'check';
      s.step = 0;
      s.q = '';
      [1500, 3000].forEach((t, i) =>
        this.later(t, () => {
          if (s.st[k] === 'check') s.step = i + 1;
        }),
      );
      this.later(4600, () => {
        if (s.st[k] !== 'check') return;
        s.st[k] = k === 'gac' ? 'needs' : 'clear';
        if (k === 'gac') s.is.gac = 'mut';
      });
    }
    acts = {
      add(s) {
        s.scr = 'add';
        s.q = '';
        s.er = 0;
        s.fi = 0;
      },
      eg(s, v) {
        s.q = v;
        s.er = 0;
      },
      go(s) {
        if (!s.q.trim()) {
          s.er = 1;
          return;
        }
        s.er = 0;
        s.scr = 'proof';
      },
      attach(s) {
        s.fi = 1;
      },
      unat(s) {
        s.fi = 0;
      },
      skip() {
        this.fetching();
      },
      try(s) {
        if (s.q.trim()) this.fetching();
      },
      hand(s) {
        if (!s.ps.includes('man')) s.ps.push('man');
        P.man.n = s.q.trim() || 'Your property';
        s.q = '';
        s.st.man = 'man';
        s.nw = 'man';
        s.cur = 'man';
        s.scr = 'prop';
        s.tab = 0;
      },
      home(s) {
        if (s.scr === 'set') this.begin();
        s.scr = 'home';
        s.tab = 0;
      },
      open(s, v) {
        if (v) s.cur = v;
        s.scr = 'prop';
        s.tab = 0;
        s.ex = 0;
      },
      tab(s, v) {
        s.tab = +v;
      },
      ex(s) {
        s.ex = !s.ex;
      },
      docs(s) {
        s.scr = 'prop';
        s.tab = 2;
      },
      miss(s) {
        s.scr = 'missing';
      },
      doc(s, v) {
        s.ad.push(+v);
      },
      todo(s) {
        s.via = s.scr;
        s.scr = 'todo';
        s.cp = 0;
      },
      see(s) {
        s.sheet = '';
        s.cur = sort(s)[0];
        s.scr = 'change';
      },
      back(s) {
        s.scr = {
          add: s.ps.length ? 'home' : 'empty',
          proof: 'add',
          none: 'add',
          prop: 'home',
          missing: 'prop',
          change: 'prop',
          todo: s.via === 'prop' ? 'prop' : 'change',
        }[s.scr];
        if (s.scr === 'home' && !s.ps.length) s.scr = 'empty';
      },
      mark(s) {
        s.st[s.cur] = 'conf';
        s.sheet = '';
        s.scr = 'done';
      },
      pack(s) {
        s.pk = '';
        s.sheet = 'pack';
      },
      save(s) {
        s.pk = 'saved';
      },
      send(s) {
        s.pk = 'sent';
      },
      lawyer(s) {
        s.sheet = 'law';
      },
      ask(s) {
        s.sheet = 'fix';
      },
      yes(s) {
        s.st[s.cur] = 'prog';
        s.at = on(s.d);
        s.sheet = '';
        s.scr = 'prop';
        s.tab = 0;
      },
      shut(s) {
        s.sheet = '';
      },
      copy(s) {
        navigator.clipboard?.writeText('PTIN 1011 0000 4231').catch(() => {});
        s.cp = 1;
      },
      call(s) {
        s.to = 'In the real app, this calls the local office.';
        this.later(2600, () => (s.to = ''));
      },
      note(s) {
        const k = s.nt;
        s.nt = '';
        s.scr = k === 'ok' ? 'clear' : 'change';
      },
      unlock(s) {
        const n = s.nt;
        s.nt = '';
        if (!s.ps.length) {
          s.scr = 'empty';
          return;
        }
        s.scr = n === 'arr' && s.d === 1 ? 'digest' : 'home';
        if (s.scr === 'home' && !s.ps.some((k) => s.st[k] === 'check')) {
          const w = s.ps.some((k) => s.st[k] === 'needs');
          s.sheet = w ? 'att' : s.ps.every((k) => s.st[k] === 'clear') ? 'ok' : '';
        }
      },
      away(s) {
        const a = +on(s.d);
        this.run = (this.run || 0) + 1;
        EV(s);
        s.scr = 'lock';
        if (!calm.matches) {
          s.ro = 1;
          const b = +on(s.d),
            n = this.run,
            t0 = performance.now(),
            D = 1500,
            tick = (t) => {
              if (n !== this.run) return;
              const p = Math.min(1, (t - t0) / D),
                e = this.l.querySelector('.dt');
              if (e) e.textContent = full(new Date(a + (b - a) * (1 - (1 - p) ** 2)));
              if (p < 1) requestAnimationFrame(tick);
              else {
                s.ro = 0;
                this.view();
              }
            };
          requestAnimationFrame(tick);
        }
      },
    };
    do(a, v) {
      if (this.dispatchEvent(new CustomEvent('tap', { detail: a, cancelable: true }))) {
        this.s.sid = '';
        super.do(a, v);
      }
    }
    view(a, v) {
      const f = this.r.activeElement,
        ty = f?.matches('input') && [this.was, f.selectionStart];
      super.view(a, v);
      if (this.still) return;
      const s = this.s,
        at = this.l,
        d = at.querySelector('[role=dialog]');
      if (ty && ty[0] === s.scr) {
        const i = at.querySelector('input');
        i?.focus({ preventScroll: true });
        i?.setSelectionRange(ty[1], ty[1]);
      } else if (f && d && !d.contains(this.r.activeElement)) d.querySelector('button').focus({ preventScroll: true });
      const box = this.parentNode,
        b = box?.querySelector?.('[data-c=away]'),
        c = box?.querySelector?.('.pcue');
      if (c) c.textContent = CUE(s);
      if (b) {
        b.disabled = !!s.ro || !s.ps.length;
        b.classList.toggle(
          'fresh',
          !s.sheet && !s.ps.some((k) => ['needs', 'check'].includes(s.st[k])) && s.ps.length > 0 && !s.nt,
        );
      }
      // inside a story the page scrolls, not the phone, so a long screen shows its end by itself
      if (this.hasAttribute('walk') && G()) {
        const e = at.querySelector('.sheet') ? null : at.querySelector('.sd'),
          m = e && e.scrollHeight - e.clientHeight;
        G().killTweensOf(this.pan || {});
        if (m > 8) {
          this.pan = e;
          G().to(e, {
            scrollTop: m,
            duration: Math.max(1.6, m / 90),
            delay: 1.3,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: 1,
            repeatDelay: 1.4,
          });
        }
      }
    }
    // screens move like a phone: going deeper pushes in from the right, going back slides off, and results and the lock screen fade
    swap(g, back, from) {
      const l = this.l,
        o = this.gh,
        done = () => {
          o.replaceChildren();
          g.set([l, o], { clearProps: 'all' });
        },
        F = ['lock', 'fetch', 'set', 'done', 'clear', 'digest'],
        fade = F.includes(this.s.scr) || F.includes(from);
      g.killTweensOf([l, o]);
      g.set([l, o], { clearProps: 'all' });
      if (fade) {
        g.set(l, { zIndex: 1 });
        g.fromTo(l, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.inOut', onComplete: done });
        g.from(l.querySelectorAll('.mid>*,.lk0>:not(.nt)'), {
          y: 14,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.04,
          clearProps: 'transform',
        });
        return;
      }
      const top = back < 0 ? o : l,
        t = { duration: 0.42, ease: 'power3.out' };
      g.set(top, { zIndex: 1, boxShadow: '0 0 40px rgba(0,0,0,.18)' });
      if (back < 0) {
        g.fromTo(o, { xPercent: 0 }, { xPercent: 102, ...t, onComplete: done });
        g.fromTo(l, { xPercent: -28 }, { xPercent: 0, ...t });
      } else {
        g.fromTo(l, { xPercent: 102 }, { xPercent: 0, ...t, onComplete: done });
        g.fromTo(o, { xPercent: 0 }, { xPercent: -28, ...t });
      }
    }
    motion(g, q, a, v) {
      if (a === 'tab') g.from(q('.pn'), { opacity: 0, y: 10, duration: 0.3, ease: 'power2.out', clearProps: 'all' });
      if (a === 'ex') g.from(q('.rw+.ls li'), { opacity: 0, y: -8, duration: 0.3, stagger: 0.03, clearProps: 'all' });
      if (a === 'attach')
        g.from(q('.dz.on>*'), {
          opacity: 0,
          y: 14,
          duration: 0.4,
          stagger: 0.06,
          ease: 'back.out(2)',
          clearProps: 'all',
        });
      if (a === 'doc')
        g.from(q('.ok'), { scale: 0.8, opacity: 0, duration: 0.35, ease: 'back.out(3)', clearProps: 'all' });
      const p = q('.pb i')[0];
      if (p) {
        g.from(p, { width: this.bar || '0%', duration: 0.7, ease: 'power2.out' });
        this.bar = p.style.width;
      } else this.bar = '';
      if (this.s.scr === 'lock' && !this.s.ro)
        g.from(q('.nt'), { y: -46, opacity: 0, scale: 0.94, duration: 0.6, ease: 'back.out(1.6)', clearProps: 'all' });
    }
  }
  window.CHOWKI = { groups: L, shots: SH, notes: MY };
  customElements.define('chowki-app', ChowkiApp);
})();
