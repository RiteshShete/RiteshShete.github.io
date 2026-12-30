// Lynx kiosk, rebuilt from the shipped screens. Every name, number, part list and station here is a sample.
(() => {
  const IMG = SITE + 'case-studies/lynx/images/';
  // name, x% and y% on the picture, where on the car. The first seven are on the underbody, the rest on the body.
  const PARTS = [
    ['Brake line', 39.5, 49.5, 'front left'],
    ['Brake oil pipe', 15, 22, 'front left'],
    ['Coolant hose', 50, 53, 'middle right'],
    ['Rear sub-frame', 80.7, 48, 'rear'],
    ['Harness tape', 55, 31, 'middle left'],
    ['Reinforcement bolt', 64.6, 24, 'rear left'],
    ['Reinforcement washer', 64.6, 74, 'rear right'],
    ['Tailgate', 11, 58, 'rear'],
    ['Rear bumper', 12, 78, 'rear'],
    ['Rear lamp', 13, 46, 'rear left'],
    ['Door', 55, 58, 'front right'],
    ['Side panel', 40, 60, 'rear right'],
    ['Charge flap', 24, 45, 'rear right'],
  ];
  const UB = 7;
  const CON = ['Not parked in clamp', 'Loose', 'Leaking', 'Missing', 'Damaged', 'Other'],
    CONB = ['Uneven gap', 'Loose', 'Scratched', 'Missing', 'Damaged', 'Other'];
  const why = (d) => (d.part < UB ? CON : CONB)[d.con];
  const SEV = [
    ['Red', '#d92d20', 'serious, rework area', 50],
    ['Amber', '#e07b00', 'rework area', 20],
    ['Yellow', '#e6bd00', 'small, fixed here', 10],
  ];
  const FIX = ['Seated in the clamp', 'Tightened to torque', 'Part replaced', 'Cleaned and sealed'];
  const GATES = ['Incoming', 'Body', 'Paint', 'Trim', 'Underbody', 'Fluids', 'Electrical', 'Final'];
  const STAGE = ['Raised', 'Seen', 'Fixed', 'Verified'];
  // the checklist: what to check, and the part a defect is pinned to
  const SECTION = [
    ['Underbody', 0, 4],
    ['Rear', 4, 7],
    ['Body', 7, 10],
  ];
  const ROWS = [
    ['Brake line parked in its clamp', 0],
    ['Coolant hose clear of the body', 2],
    ['Rear sub-frame bolts tight', 3],
    ['Harness tape closed, no loose wire', 4],
    ['Tailgate opens and locks', 7],
    ['Rear bumper gaps even', 8],
    ['Rear lamps clean, no cracks', 9],
    ['Doors close flush', 10],
    ['Panels free of dents', 11],
    ['Charge flap opens and closes', 12],
  ];
  const STATIONS = [
    ['Incoming inspection', 'M8 30h26l-3-8-6-7H14l-4 8zM14 30v5M29 30v5M34 12a6 6 0 100 .1M38 17l4 4'],
    ['Underbody inspection', 'M13 10v28M35 10v28M8 14h10M30 14h10M8 34h10M30 34h10M13 24h22M20 19h8v10h-8z'],
    ['Decking', 'M9 20h30l-5-8H14zM24 26v11M18 31l6 6 6-6'],
    ['Connection', 'M6 24h10M32 24h10M16 17h16v14H16zM22 17v14M27 17v14'],
    ['HV battery guard', 'M8 16h32v19H8zM15 12v4M33 12v4M26 19l-5 7h6l-5 7'],
    ['Frunk fitment', 'M6 31h36M10 31c0-10 7-15 16-15l11 8 2 7M26 16v8h11'],
    ['Filling', 'M13 37V13h16v24zM29 20h7v13M17 19h8M21 25v7'],
    ['Underbody gate', 'M24 8l14 5v11c0 8-6 13-14 16-8-3-14-8-14-16V13zM17 24l5 5 9-10'],
  ];
  const AREAS = [
    ['Underbody', STATIONS[1][1]],
    ['Rear motor unit', 'M12 15h24v18H12zM36 21h6v6h-6M18 15v-4M30 15v-4M18 33v4M30 33v4M20 24h8'],
    ['Charging cable', 'M14 40c0-10 20-6 20-16V14M29 14h10v-6M29 8v6M34 24a5 5 0 005-5v-5'],
    ['Motor earthing', 'M24 8v14M12 22h24M16 28h16M20 34h8'],
    ['Motor to battery', 'M7 17h13v14H7zM28 17h13v14H28zM20 24h8M11 24h5M34 21v6M31 24h6'],
    ['Fast charging', 'M12 38V10h15v28zM27 18h6v14a3 3 0 006 0V20l-5-6M21 15l-4 8h5l-3 8'],
    ['Slow charging', 'M12 38V10h15v28zM27 18h6v14a3 3 0 006 0V20l-5-6M16 16h7'],
    ['3-in-1 unit', 'M10 10h12v12H10zM26 10h12v12H26zM18 27h12v12H18z'],
    ['LV harness', 'M8 14c12 0 8 20 20 20h12M8 24c10 0 10 10 20 10M8 34h20M36 30l5 4-5 4'],
    ['Front motor unit', 'M12 15h24v18H12zM6 21h6v6H6M18 15v-4M30 15v-4M18 33v4M30 33v4M20 24h8'],
  ];
  const MACHINES = [
    ['M-14', 'Battery pack to body', 12, ['B01', 'B02', 'B03', 'B04']],
    ['M-15', 'Rear axle mounting', 6, ['A01', 'A02', 'A03', 'A04']],
  ];
  // every station the car has passed, for the last screen before it leaves
  const LINES = [
    ['Body line', ['Body 01', 'Body 02', 'Body 03', 'Body gate']],
    ['Paint line', ['Primer', 'Top coat', 'Drying', 'Paint gate']],
    ['Trim line', ['Trim 01', 'Trim 02', 'Trim 03', 'Trim 04', 'Trim 05', 'Trim gate']],
    ['Underbody line', ['Battery fit', 'Transfer', 'UB 01', 'UB 02', 'UB 03', 'Gate 5']],
    ['End of line', ['Fluids', 'Electrical', 'Wheel alignment', 'Fast charging', 'Road test', 'Final gate']],
  ];
  const LABELS = [
    ['Barcode', 'SV-000486-B'],
    ['Engraving number', 'EN-70486'],
    ['Plate number', 'PL-0486'],
  ];
  const SCANS = [
    [
      ['Brake booster', 'BB-2041', 'Booster assembly', 1],
      ['Coolant pump', 'CP-1187', 'Pump, front', 1],
      ['Wiring harness', 'WH-3302', 'Main harness', 1],
      ['Mounting bracket', 'MB-0915', 'Bracket, left and right', 2],
    ],
    [
      ['Battery pack', 'BP-7710', 'Pack serial number', 1],
      ['Drive motor', 'DM-4408', 'Motor serial number', 1],
    ],
  ];
  const SKIP = ['Duplicate', 'Mismatched', 'Blank', 'Damaged barcode'];
  const WHO = {
    i: ['Ravi D.', 'Gate inspector', 'A shift', '17:20'],
    v: ['Kiran T.', 'Gate inspector', 'B shift', '18:06'],
    m: ['Sandeep P.', 'Maker', 'A shift', '17:41'],
    s: ['Meera K.', 'Quality supervisor', 'A shift', '17:23'],
    e: ['Farah S.', 'Gate inspector', 'B shift', '20:10'],
    a: ['Joseph M.', 'Operator', 'A shift', '09:32'],
  };
  const D = { part: 0, con: 0, sev: 0, st: 0, typ: null, fix: null };

  const open = (s) => s.ds.filter((d) => d.st < 3).length;
  const left = (s) => s.ck.filter((c) => !c).length;
  const no = (s, i = 0) => `00${486 + s.n + i}`;
  const cur = (s) => (s.cur == null ? null : s.ds[s.cur]);
  // who is signed in right now. An empty answer means nobody is.
  const at = (s) => {
    if (s.scr === 'console') return 's';
    if (s.scr === 'roll' || s.scr === 'out') return 'e';
    if (s.scr === 'drop' || s.scr === 'parts') return 'a';
    if (s.scr === 'rework' && (cur(s) || s.ds.find((d) => d.st < 2))?.st < 2) return 'm';
    return s.v ? 'v' : s.ds.some((d) => d.st === 2) ? '' : 'i';
  };
  const place = (s) => {
    if (s.scr === 'drop') return ['Line 1', 'Label printing'];
    if (s.scr === 'parts') return ['Line 1', 'Part scanning'];
    if (s.scr === 'roll' || s.scr === 'out') return ['End of line', 'Vehicle roll out'];
    const d = cur(s) || s.ds.find((x) => x.st < 2);
    return at(s) === 'm' && d.sev < 2 ? ['End of line', 'Repair bay'] : ['Underbody line', 'Gate 5'];
  };

  const svg = (d, w = 20, x = '') =>
    `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}><path d="${d}"/></svg>`;
  const I = {
    eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5z',
    man: 'M12 4a4 4 0 100 8 4 4 0 000-8zM5 20c0-4 3-6 7-6s7 2 7 6',
    clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
    day: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    exit: 'M14 4H5v16h9M10 12h11M17 8l4 4-4 4',
    down: 'M6 9l6 6 6-6',
    back: 'M12 3a9 9 0 100 18 9 9 0 000-18zM13 8l-4 4 4 4M9 12h7',
    bin: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
    info: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8v.1',
    code: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 8v8M12 8v8M16 8v8',
    home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
    x: 'M5 5l14 14M19 5L5 19',
  };
  const tile = (d) =>
    `<svg class="ti" width="46" height="46" viewBox="0 0 48 48" fill="#bfe0f5" stroke="#00324f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  // a status is always a colour, a shape and a word: a diamond is fine, a ring is waiting, a square is wrong
  const SHAPE = {
    c: '<path d="M6 0l6 6-6 6-6-6z"/>',
    p: '<circle cx="6" cy="6" r="4.2" fill="none" stroke="currentColor" stroke-width="2.6"/>',
    r: '<path d="M1 1h10v10H1z"/>',
    n: '<circle cx="6" cy="6" r="5"/>',
  };
  const TONE = {
    c: ['Approved', 'Clear', 'Completed', 'Verified'],
    p: ['Pending', 'Seen', 'Fixed', 'In rework'],
    r: ['Raised', 'Failed', 'On hold'],
    n: ['Now', 'At your station'],
  };
  const mark = (k, w = 10) =>
    `<svg class="mk" width="${w}" height="${w}" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">${SHAPE[k]}</svg>`;
  const chip = (t) => {
    const k = Object.keys(TONE).find((x) => TONE[x].includes(t));
    return `<i class="ch c-${k || 'k'}">${mark(k || 'p')}${t}</i>`;
  };
  const good = (t) => `<b class="g">${mark('c', 12)}${t}</b>`,
    wrong = (t) => `<b class="r">${mark('r', 12)}${t}</b>`;
  const F = (t, v, c = '') => `<div class="fd ${c}"><dt>${t}</dt><dd>${v}</dd></div>`;
  const table = (c, h, rows) =>
    `<table class="t ${c}"><thead><tr>${h.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const td = (h, v, c = '') => `<td data-h="${h}" class="${c}">${v}</td>`;
  const pop = (tone, title, body, foot = '', c = '') =>
    `<button type="button" class="scrim" data-a="shut" data-v="" tabindex="-1" aria-label="Close"></button><div class="md ${c}" role="dialog" aria-label="${title}"><header class="${tone}">${title}${act('shut', svg(I.x, 18), 'cls', '', 'aria-label="Close"')}</header><div class="mb">${body}</div>${foot ? `<div class="fx">${foot}</div>` : ''}</div>`;
  const chips = (a, list, on, c = '') =>
    `<div class="cs ${c}">${list.map((t, i) => act(a, t, on === i ? 'on' : '', i, `aria-pressed="${on === i}"`)).join('')}</div>`;

  const LOGO = `<div class="lg"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 1l12 7v14l-12 7-12-7V8z" fill="#33454f"/><circle cx="15" cy="15" r="6" fill="#fff"/></svg><span>Auto<br>Manufacturing</span></div>`;
  const head = (s, car = 1) => {
    const [l, t] = place(s),
      asm = s.scr === 'drop' || s.scr === 'parts',
      desk = s.scr === 'console';
    return `<header class="hd ${asm ? 'as' : ''}">${LOGO}<b class="nm"><img src="${IMG}logo.svg" width="30" height="30" alt="">${asm ? 'Assembly' : 'Lynx'}</b>${
      desk
        ? `<span class="grow"></span><div class="st"><span class="ln"><small>Line</small>Underbody line</span><span><small>Station</small>Supervisor’s desk</span></div>`
        : `${
            asm
              ? `<dl class="hf sq">${F('Sequence no.', 1204 + s.seq)}${F('Body no.', no(s), 'v')}</dl>${act('info', svg(I.info, 20), 'ib if', '', 'aria-label="How to scan"')}`
              : car
                ? `<dl class="hf">${F('Serial no.', no(s))}${F('VIN / body no.', `SAMPLEVIN0${no(s)}`, 'v')}${F('Model', 'E-01', 'w')}${F('Colour', ['Blue', 'White', 'Grey'][s.n % 3], 'w')}</dl>`
                : '<span class="grow"></span>'
          }${act('menu', `<span class="ln"><small>Line</small>${l}</span><span><small>Station</small>${t}</span>${svg(I.down, 16)}`, 'st', '', `aria-expanded="${!!s.menu}"`)}${act('home', svg(I.home, 22) + '<span>Home</span>', 'hm')}`
    }</header>`;
  };
  const foot = (s) => {
    const w = s.scr === 'tap' ? 0 : WHO[at(s)],
      // nobody is signed in: the clock carries on from whoever was here last
      [, , shift, time] = w || (at(s) === '' ? ['', '', 'A shift', '17:58'] : s.last || ['', '', 'A shift', '17:15']);
    return `<footer class="ft"><span>${svg(I.man, 14)}${w ? `${w[0]}, ${w[1].toLowerCase()}` : 'Nobody is signed in'}</span><span class="o">${svg(I.clock, 14)}${shift}</span><span class="o">${svg(I.day, 14)}18-03-2026 ${time}</span>${w ? act('out', svg(I.exit, 14) + 'Log out', 'lo') : ''}</footer>`;
  };
  const TABS = [
    ['check', 'Checklist'],
    ['visual', 'Visual inspection'],
    ['card', 'History card'],
    ['rework', 'Rework'],
    ['instr', 'Instructions'],
  ];
  const group = { area: 'visual', under: 'visual', done: 'card' };
  // only an inspector can ask for a hold. Everyone sees it once it is there
  const ctl = (s) =>
    (s.hold || 'iv'.includes(at(s) || '-')
      ? act(
          'hold',
          ['Hold', 'Hold requested', 'On hold'][s.hold],
          'h' + (s.hold ? ' res' : ''),
          '',
          s.hold ? 'disabled' : '',
        )
      : '') +
    act(
      'move',
      open(s)
        ? `${open(s)} defect${open(s) > 1 ? 's' : ''} open`
        : left(s)
          ? `${left(s)} checks left`
          : 'Move to next line',
      'mv',
      '',
      open(s) || left(s) ? 'disabled' : '',
    );
  const tabs = (s) =>
    `<div class="tb" data-k="tabs">${TABS.map(([k, t]) =>
      act(
        'to',
        `<span>${t}${k === 'rework' && open(s) ? `<em>${open(s)}</em>` : ''}</span>`,
        (group[s.scr] || s.scr) === k ? 'on' : '',
        k,
      ),
    ).join('')}${s.scr === 'done' ? '' : `<span class="ac">${ctl(s)}</span>`}</div>`;
  // one side menu for every tab: [action, value, text, badge, is a sub item]
  const nav = (s, list, on) =>
    `<nav class="sd" data-k="side" aria-label="In this tab">${list.map(([a, v, t, n, sub]) => (a ? act(a, t + (n ? `<em>${n}</em>` : ''), `${sub ? 'sub' : ''} ${v === on ? 'on' : ''}`, v) : `<span class="${sub ? 'sub' : ''}">${t}${sub ? '' : svg(I.down, 13)}</span>`)).join('')}</nav>`;
  const side = (s) => {
    const g = group[s.scr] || s.scr;
    if (g === 'check')
      return nav(
        s,
        [
          ['sub', 'ck', 'Checker', left(s)],
          ['sub', 'mk', 'Maker'],
          ['sub', 'mc', 'Machine data'],
          ['sub', 'nok', 'All stations NOK', open(s)],
          ['sub', 'ecm', 'ECM trial'],
        ],
        s.sub,
      );
    if (g === 'visual')
      return nav(
        s,
        STATIONS.flatMap(([t], i) =>
          i === 1
            ? [
                ['to', 'area', t],
                ...(s.scr === 'visual'
                  ? []
                  : AREAS.map(([x], k) => (k ? [0, '', x, 0, 1] : ['to', 'under', x, open(s), 1]))),
              ]
            : [[0, '', t]],
        ),
        s.scr,
      );
    if (g === 'rework')
      return nav(
        s,
        [
          ['list', '', 'Open defects', open(s)],
          [0, '', 'Closed today'],
        ],
        '',
      );
    return nav(
      s,
      [['to', g, g === 'card' ? 'This car' : 'This station'], ...(g === 'card' ? [[0, '', 'Cars today']] : [])],
      g,
    );
  };
  const extra = (s) =>
    (s.menu ? menu(s) : '') +
    (s.toast ? `<div class="toast" role="status">${s.toast}</div>` : '') +
    (Array.isArray(s.pop) ? msg(...s.pop) : s.pop ? POP[s.pop](s) : '');
  const wrap = (s, h) =>
    `<div class="scr ${s.hold ? 'held' : ''}">${head(s)}${tabs(s)}${
      s.hold
        ? `<div class="hb ${s.hold < 2 ? 'w' : ''}" role="status">${
            s.hold < 2
              ? `<p>${mark('p', 12)}<b>Hold requested.</b> It is on Meera’s screen now.</p>${act('to', 'Open Meera’s screen', 'pr', 'console')}`
              : `<p>${mark('r', 12)}<b>This car is on hold.</b> Asked by Ravi, confirmed by Meera. It goes to the rework area, and the line keeps moving.</p>`
          }</div>`
        : ''
    }<div class="mn">${side(s)}<main data-k="main">${h}</main></div>${s.scr === 'done' ? '' : `<div class="nb">${ctl(s)}</div>`}${foot(s)}${extra(s)}</div>`;
  const menu = (s) =>
    `<button type="button" class="scrim clear" data-a="menu" data-v="" tabindex="-1" aria-label="Close"></button><div class="stm" role="dialog" aria-label="Stations"><h3>Go to a station</h3>${[
      ['drop', 'Label printing', 'Line 1'],
      ['parts', 'Part scanning', 'Line 1'],
      ['card', 'Gate 5', 'Underbody line'],
      ['rework', 'Repair bay', 'End of line'],
      ['roll', 'Vehicle roll out', 'End of line'],
    ]
      .map(([k, t, l]) => act('go', `<b>${t}</b><small>${l}</small>`, place(s)[1] === t ? 'on' : '', k))
      .join('')}</div>`;

  const pinned = (s) => s.ds.map((d, i) => ({ ...d, i }));
  const picture = (s, live, only) => {
    const list = pinned(s).filter((d) => (only == null ? d.part < UB : d.i === only)),
      body = list.length && list[0].part >= UB;
    return `<div class="ub ${body ? 'side' : ''}">${body ? SUV : `<img src="${IMG}underbody.webp" alt="Underbody of the car, seen from below">`}${list
      .map(
        (d) =>
          `<span class="box ${d.st > 2 ? 'ok' : ''}" style="left:${PARTS[d.part][1]}%;top:${PARTS[d.part][2]}%"><b>${d.st > 2 ? 'Verified' : PARTS[d.part][0]}</b></span>`,
      )
      .join('')}${
      live
        ? PARTS.slice(0, UB)
            .map(([t, x, y], i) =>
              s.ds.some((d) => d.part === i)
                ? ''
                : act(
                    'part',
                    `<i></i><span class="sr">${t}</span>`,
                    'pin' + (s.gp === i ? ' on' : ''),
                    i,
                    `style="left:${x}%;top:${y}%"`,
                  ),
            )
            .join('')
        : ''
    }</div>`;
  };
  const logCard = (d, i) =>
    `<article class="df" style="--c:${SEV[d.sev][1]}"><header>${PARTS[d.part][0]}<span>${SEV[d.sev][0]}, ${SEV[d.sev][3]}</span></header><dl>${F('Concern', why(d))}${F('Side', `${d.part < UB ? 'Underbody' : 'Body'}, ${PARTS[d.part][3]}`)}${F('Marked by', 'Ravi D., 17:20')}${F('Status', chip(STAGE[d.st]))}</dl><div class="fx">${d.st ? '' : act('del', svg(I.bin, 18), 'ib', i, `aria-label="Delete ${PARTS[d.part][0]}"`)}${act('open', d.st > 2 ? 'Open the record' : 'Follow it to rework', 'pr', i)}</div></article>`;
  const chain = (d) =>
    `<ol class="chain">${STAGE.map((t, i) => `<li class="${d.st >= i ? 'y' : ''}"><i>${mark(d.st >= i ? 'c' : 'p', 18)}</i>${t}<small>${d.st >= i ? ['Ravi, 17:20', 'Sandeep, 17:28', 'Sandeep, 17:41', 'Kiran, 18:06'][i] : 'waiting'}</small></li>`).join('')}</ol>`;

  const IDC = `<svg viewBox="0 0 420 250" role="img" aria-label="An ID card held to the reader on the kiosk"><rect x="250" y="25" width="130" height="200" rx="18" fill="#00263a"/><rect x="268" y="46" width="94" height="60" rx="6" fill="#004a7c"/><path d="M296 150a28 28 0 0138 0M286 138a43 43 0 0158 0M306 162a13 13 0 0118 0" fill="none" stroke="#7cc4f2" stroke-width="6" stroke-linecap="round"/><circle cx="315" cy="190" r="7" fill="#45c904"/><g class="idc"><rect x="30" y="58" width="196" height="128" rx="12" fill="#fff" stroke="#9fb9cb" stroke-width="3"/><rect x="108" y="68" width="40" height="8" rx="4" fill="#c3d6e3"/><rect x="48" y="92" width="58" height="72" rx="6" fill="#d9ebf8"/><circle cx="77" cy="118" r="13" fill="#006db4"/><path d="M53 164c0-18 11-27 24-27s24 9 24 27z" fill="#006db4"/><path d="M122 104h82M122 124h60M122 144h72" stroke="#7a909f" stroke-width="8" stroke-linecap="round"/></g></svg>`;
  const PLAN = ['At your station', 'Coming', 'Coming', 'In rework', 'On hold', 'Clear', 'Clear'];

  const CHECK = {
    ck: (s) =>
      table(
        'ckt',
        ['No.', 'Check', 'Operator', 'Maker', 'Status', 'Your result'],
        SECTION.flatMap(([t, a, b], k) => {
          const wait = s.ck.slice(a, b).filter((c) => !c).length;
          return [
            `<tr class="grp"><th colspan="6" scope="rowgroup"><span>${t}</span>${wait ? act('pass', wait < b - a ? 'OK for the rest' : 'Pass section', 'okb', k) : chip('Approved')}</th></tr>`,
            ...ROWS.slice(a, b).map(([x, p], j) => {
              const i = a + j,
                c = s.ck[i],
                d = s.ds.find((q) => q.part === p);
              return `<tr class="${c === 2 && d?.st < 3 ? 'bad' : ''}">${td('No.', String(i + 1).padStart(2, '0'))}${td('Check', x, 'q')}${td('Operator', ['Sandeep P.', 'Anil K.', 'Joseph M.'][k])}${td('Maker', i === 6 ? '<span class="mut">Skipped</span>' : `<span class="mut">${mark('c')}OK</span>`)}${td('Status', chip(c ? (d && d.st < 3 ? 'Failed' : 'Approved') : 'Pending'))}${td('Your result', c === 0 ? act('ok', 'OK', 'okb', i, `aria-label="OK: ${x}"`) + act('nok', 'NOK', 'nob', i, `aria-label="Not OK: ${x}"`) : c === 1 ? good('OK') : d?.st > 2 ? good('Fixed') : wrong('NOK'), 'do')}</tr>`;
            }),
          ];
        }),
      ),
    mk: () =>
      table(
        'mkt',
        ['No.', 'Check', 'Operator', 'Submitted', 'Result'],
        ROWS.map(
          ([x], i) =>
            `<tr>${td('No.', String(i + 1).padStart(2, '0'))}${td('Check', x, 'q')}${td('Operator', ['Sandeep P.', 'Anil K.', 'Joseph M.'][i < 4 ? 0 : i < 7 ? 1 : 2])}${td('Submitted', `17:${String(i + 2).padStart(2, '0')}`)}${td('Result', i === 6 ? chip('Skipped') : good('OK'), 'do')}</tr>`,
        ),
      ),
    mc: () =>
      table(
        'mct',
        ['Machine', 'Name', 'Attempts', 'OK joints', 'NOK joints', 'Pending', 'Bolts'],
        MACHINES.map(
          ([id, t, n], i) =>
            `<tr>${td('Machine', id)}${td('Name', t, 'q')}${td('Attempts', i ? 1 : 2)}${td('OK joints', `<span class="g">${n}/${n}</span>`)}${td('NOK joints', `<span class="r">0/${n}</span>`)}${td('Pending', `<span class="o2">0/${n}</span>`)}${td('Bolts', act('mach', svg(I.eye, 20), 'ib', i, `aria-label="See the bolts of ${t}"`), 'do')}</tr>`,
        ),
      ),
    nok: (s) =>
      table(
        'nkt',
        ['Station', 'Defect', 'Reason', 'Marked by', 'Status', 'Record'],
        [
          ...pinned(s).map(
            (d) =>
              `<tr class="${d.st < 3 ? 'bad' : ''}">${td('Station', 'Gate 5')}${td('Defect', PARTS[d.part][0], 'q')}${td('Reason', why(d))}${td('Marked by', 'Ravi D.')}${td('Status', chip(STAGE[d.st]))}${td('Record', act('open', svg(I.eye, 20), 'ib', d.i, `aria-label="Open ${PARTS[d.part][0]}"`), 'do')}</tr>`,
          ),
          ...[
            ['Body gate', 'Door', 'Uneven gap', 'Anil K.'],
            ['Paint gate', 'Side panel', 'Scratched', 'Farah S.'],
            ['Trim gate', 'Harness tape', 'Missing', 'Joseph M.'],
          ].map(
            (r) =>
              `<tr>${td('Station', r[0])}${td('Defect', r[1], 'q')}${td('Reason', r[2])}${td('Marked by', r[3])}${td('Status', chip('Verified'))}${td('Record', good('Fixed'), 'do')}</tr>`,
          ),
        ],
      ),
    ecm: () =>
      `<div class="pan"><dl class="fs">${F('Trial', 'Wider clamp for the brake line')}${F('Batch', 'Trial 3, 20 cars')}${F('What to look at', 'The line sits fully in the clamp, and nothing touches the body.', 'full')}</dl><h3>Trial pictures</h3><div class="tri">${['38% 50%', '62% 30%', '78% 52%'].map((p) => `<i style="background-image:url(${IMG}underbody.webp);background-position:${p}"></i>`).join('')}</div></div>`,
  };

  // the one answer about a car: the same bar, car and buttons at every station. tone: r not clear, c clear, n in work
  const answer = (tone, title, text, btns) =>
    `<section class="pan cl is-${tone}" data-in><header>${mark(tone, 20)}<h2 tabindex="-1">${title}</h2></header><div class="stage"><div class="cr">${SUV}</div></div><p>${text}</p><div class="bt">${btns}</div></section>`;
  const gates = (s, all) =>
    `<section class="pan gt" data-in><h3>What happened to this car</h3><ol>${GATES.map((g, i) => {
      const t = all || i < 4 ? 'Approved' : i > 4 ? 'Pending' : open(s) ? 'Failed' : left(s) ? 'Now' : 'Approved',
        by = ['Anil K., 09:12', 'Farah S., 10:40', 'Joseph M., 13:05', 'Ravi D., 15:31'],
        late = ['Farah S., 18:40', 'Farah S., 19:25', 'Farah S., 20:10'];
      const who =
        i < 4
          ? by[i]
          : i > 4
            ? all
              ? late[i - 5]
              : ''
            : s.ds.length
              ? `${PARTS[s.ds[0].part][0]}, ${STAGE[s.ds[0].st].toLowerCase()}`
              : WHO[at(s) === 'v' ? 'v' : 'i'].filter((x, j) => !j || (j === 3 && t === 'Approved')).join(', ');
      return `<li><b>${g}</b><span>${who}</span>${chip(t)}</li>`;
    }).join('')}</ol></section>`;
  const rollTabs = (s, on, end = '') =>
    `<div class="tb" data-k="tabs">${act('to', '<span>Checklist</span>', on ? '' : 'on', 'roll')}${act('to', '<span>History card</span>', on ? 'on' : '', on ? 'out' : 'card')}${end}</div>`;

  // the supervisor's list: this car's open defects first, then the rest of the line
  const lineDefects = (s) => [
    ...s.ds
      .filter((d) => d.st < 3)
      .map((d) => [PARTS[d.part][0], no(s), 'Underbody', STAGE[d.st], d.part ? '' : '3rd time']),
    ['Coolant hose', no(s, -3), 'Underbody', 'Raised'],
    ['Rear sub-frame', no(s, -4), 'Underbody', 'Seen'],
    ['Harness tape', no(s, -6), 'Trim', 'Fixed'],
    ['Charge flap', no(s, -8), 'Electrical', 'Fixed'],
    ['Side panel', no(s, -9), 'Paint', 'Raised'],
  ];

  const SC = {
    tap: (s) =>
      `<div class="scr">${head(s, 0)}<div class="pan wel"><div class="fr">${IDC}</div><div><h2 tabindex="-1">Tap your ID to start</h2><p>Every station has a reader. Everything you mark or close is saved under your name.</p>${act('tap', s.beam ? 'Reading your ID' : 'Tap the ID card', 'pr big')}</div></div>${foot(s)}${extra(s)}</div>`,
    scan: (s) =>
      `<div class="scr">${head(s, 0)}<div class="home"><section class="pan lst"><div class="tt"><h2 tabindex="-1">Your plan for this station</h2><span>7 of 38 cars</span></div>${table(
        'plt',
        ['Serial no.', 'VIN', 'Model', 'Drive', 'Colour', 'Status'],
        PLAN.map((t, i) => {
          const n = i < 3 ? i : i - 7;
          return `<tr class="${i ? '' : 'now'}">${td('Serial no.', no(s, n))}${td('VIN', `SAMPLEVIN0${no(s, n)}`, 'q')}${td('Model', 'E-01')}${td('Drive', i % 3 ? '4 × 2' : '4 × 4')}${td('Colour', ['Blue', 'White', 'Grey'][(((s.n + n) % 3) + 3) % 3])}${td('Status', i ? chip(t) : `<i class="ch c-n">${t}</i>`, 'do')}</tr>`;
        }),
      )}<div class="scb"><div class="cam">${SUV}<i class="beam"></i></div><p>The next car is here. Scan it, and its record opens.</p>${act('scan', svg(I.code, 22) + (s.beam ? 'Reading the VIN' : 'Scan'), 'pr big')}</div></section><aside><section class="pan"><h3>Top five issues</h3><ul class="bl"><li>Brake line, not in clamp</li><li>Uneven door gaps</li><li>Scratches on painted panels</li><li>Loose or missing bolts</li><li>Harness tape open</li></ul></section><section class="pan"><h3>Critical notifications</h3><ul class="bl nt"><li><b>Repeat defect</b>Brake line, twice at gate 5 this week</li><li><b>On hold</b>Car ${no(s, -3)} is in the rework area</li></ul></section></aside></div>${foot(s)}${extra(s)}</div>`,
    card: (s) => {
      const k = open(s),
        rest = left(s);
      return wrap(
        s,
        `<div class="cd">${
          k
            ? answer(
                'r',
                'Not clear to move',
                `${k > 1 ? `${k} defects are` : 'One defect is'} open against this car.`,
                act('to', 'See the open defect', 'pr', 'rework'),
              )
            : rest
              ? answer(
                  'n',
                  'Gate 5 is waiting for you',
                  'Four gates passed. Nothing is open from earlier stations.',
                  act('to', 'Start the checklist', 'pr', 'check'),
                )
              : answer(
                  'c',
                  'Clear to move',
                  'Every check is done, and nothing is open.',
                  act('move', 'Move to next line', 'pr'),
                )
        }${gates(s)}</div>`,
      );
    },
    check: (s) => wrap(s, CHECK[s.sub](s)),
    visual: (s) =>
      wrap(
        s,
        `<div class="vs"><div class="pan stage" data-in>${SUV}</div>${STATIONS.map(([t, d], i) =>
          i === 1
            ? act(
                'to',
                tile(d) + t + (open(s) ? `<em>${open(s)}</em>` : ''),
                'tl on' + (open(s) ? ' bad' : ''),
                'area',
                'data-in',
              )
            : `<div class="tl" data-in>${tile(d)}${t}</div>`,
        ).join('')}${'<div class="tl e"><i></i></div>'.repeat(14)}</div>`,
      ),
    area: (s) =>
      wrap(
        s,
        `<div class="vs"><div class="pan pho" data-in style="background-image:url(${IMG}underbody.webp)"></div>${AREAS.map(
          ([t, d], i) =>
            i
              ? `<div class="tl" data-in>${tile(d)}${t}</div>`
              : act(
                  'to',
                  tile(d) + t + (open(s) ? `<em>${open(s)}</em>` : ''),
                  'tl on' + (open(s) ? ' bad' : ''),
                  'under',
                  'data-in',
                ),
        ).join('')}${'<div class="tl e"><i></i></div>'.repeat(12)}</div>`,
      ),
    under: (s) =>
      wrap(
        s,
        `<div class="un"><div class="pan im">${picture(s, 1)}<p>${s.ds.some((d) => d.part < UB) ? 'Pinned to the spot. The Maker sees the same picture.' : 'Tap the part that is wrong.'}</p></div><aside><div class="sw">${act('log', 'Parts', s.log ? '' : 'on', 0)}${act('log', `Defect log${s.ds.length ? ` (${s.ds.length})` : ''}`, s.log ? 'on' : '', 1)}</div><div class="ls" data-k="parts">${
          s.log
            ? s.ds.map(logCard).join('') || '<p class="non">Nothing marked yet.</p>'
            : PARTS.slice(0, UB)
                .map(
                  ([t], i) =>
                    act(
                      'part',
                      t + svg(I.down, 16),
                      'pt' + (s.gp === i ? ' on' : ''),
                      i,
                      `aria-expanded="${s.gp === i}"`,
                    ) +
                    (s.gp === i
                      ? s.ds.some((d) => d.part === i)
                        ? '<p class="non">Already in the defect log.</p>'
                        : `<div class="cc">${CON.map((c, k) => act('con', c, '', k)).join('')}</div>`
                      : ''),
                )
                .join('')
        }</div></aside></div>`,
      ),
    rework: (s) => {
      const d = cur(s),
        w = at(s);
      if (!s.ds.length)
        return wrap(
          s,
          `<div class="pan em"><h2 tabindex="-1">Nothing to rework</h2><p>Defects marked at the gate land here, pinned to the spot.</p>${act('to', 'Go to visual inspection', 'pr', 'under')}</div>`,
        );
      if (!d)
        return wrap(
          s,
          table(
            'rwt',
            ['No.', 'Line', 'Station', 'Defect', 'Reason', 'Type', 'Status', 'Open'],
            pinned(s).map(
              (x) =>
                `<tr>${td('No.', String(x.i + 1).padStart(2, '0'))}${td('Line', 'Underbody')}${td('Station', 'Gate 5')}${td('Defect', PARTS[x.part][0], 'q')}${td('Reason', why(x))}${td('Type', x.typ == null ? '--' : ['Major', 'Minor'][x.typ])}${td('Status', chip(STAGE[x.st]))}${td('Open', act('open', svg(I.eye, 20), 'ib', x.i, `aria-label="Open ${PARTS[x.part][0]}"`), 'do')}</tr>`,
            ),
          ),
        );
      const main =
        d.st === 0
          ? act('see', 'I see it', 'pr')
          : d.st === 1
            ? act('fix', 'Fix', 'pr', '', d.typ == null ? 'disabled' : '')
            : d.st === 2
              ? w
                ? act('valid', 'Verify the fix', 'pr')
                : act('kiran', 'Tap in as Kiran', 'pr')
              : open(s)
                ? ''
                : left(s)
                  ? act('to', 'Finish the checklist', 'pr', 'check')
                  : act('move', 'Move to next line', 'pr');
      return wrap(
        s,
        `<div class="rw"><div class="tt">${act('list', svg(I.back, 20) + 'Back', 'bk')}<p class="who">${w === 'm' ? `Sandeep is signed in at ${d.sev === 2 ? 'the station' : 'the repair bay'}.` : w === '' ? 'Fixed. Now an inspector has to check it.' : `${WHO[w][0].split(' ')[0]} is signed in at gate 5.`}</p></div><div class="pan"><div class="rh"><h2 tabindex="-1">${PARTS[d.part][0]}</h2>${chip(STAGE[d.st])}<span class="grow"></span>${main}</div><div class="rb"><div class="im">${picture(s, 0, s.cur)}</div><div><dl class="fs">${F('Reason', why(d))}${F('Severity', `<i class="dot" style="background:${SEV[d.sev][1]}"></i>${SEV[d.sev][0]}, ${SEV[d.sev][3]}`)}${F('Marked by', 'Ravi D., 17:20')}${F('Side', cap(PARTS[d.part][3]))}${d.fix == null ? '' : F('What was done', FIX[d.fix]) + F('Fixed by', 'Sandeep P., 17:41')}</dl><h3>Type of defect</h3><div class="rd">${['Major', 'Minor'].map((t, i) => act('typ', `<i></i>${t}`, d.typ === i ? 'on' : '', i, `aria-pressed="${d.typ === i}" ${d.st === 1 ? '' : 'disabled'}`)).join('')}</div></div></div>${chain(d)}</div></div>`,
      );
    },
    instr: (s) =>
      wrap(
        s,
        `<div class="pan ins"><h2 tabindex="-1">Underbody inspection, gate 5</h2><div><ol>${[
          'Wait until the lift has stopped and the light is green.',
          'Follow the brake line from front to rear. Every clamp must be closed.',
          'Check the coolant hose. It must not touch the body.',
          'Mark what is wrong on the picture. Pass the section if nothing is.',
        ]
          .map((t) => `<li data-in>${t}</li>`)
          .join('')}</ol><div class="im">${picture({ ds: [] }, 0)}</div></div></div>`,
      ),
    done: (s) =>
      wrap(
        s,
        `<div class="cd">${answer(
          'c',
          'Clear to move',
          `${s.ds.length ? `${s.ds.length > 1 ? `${s.ds.length} defects` : 'One defect'} raised, seen, fixed and verified.` : 'Every section passed.'} Every step has a name on it, and nobody wrote a word.`,
          act('go', 'Follow it to roll out', 'pr', 'roll') +
            act('to', 'Supervisor’s screen', 'sc', 'console') +
            act('again', 'Scan the next car', 'sc'),
        )}${gates(s)}</div>`,
      ),
    roll: (s) => {
      const gate = open(s) ? 'x' : left(s) ? 'n' : '',
        block = gate || !s.wa;
      return `<div class="scr">${head(s)}${rollTabs(s, 0, `<span class="ac">${act('rollout', 'Roll out', 'mv', '', block ? 'disabled' : '')}</span>`)}<div class="mn">${nav(
        s,
        [
          ['to', 'roll', 'Lines overview', (gate ? 1 : 0) + (s.wa ? 0 : 1)],
          ...LINES.map(([t]) => [0, '', t, 0, 1]),
          [0, '', 'Visual inspection'],
        ],
        'roll',
      )}<main data-k="main"><h2 tabindex="-1" class="rt">${block ? 'Roll out stays shut until every station is approved' : 'Every station is approved'}</h2>${LINES.map(
        ([t, st]) =>
          `<section class="li" data-in><h3>${t}</h3><div>${st
            .map((x) =>
              x === 'Gate 5' && gate
                ? act('go', mark(gate === 'x' ? 'r' : 'n') + x, gate, 'card')
                : x === 'Wheel alignment' && !s.wa
                  ? act('wheel', mark('r') + x, 'x')
                  : `<span>${mark('c')}${x}</span>`,
            )
            .join('')}</div></section>`,
      ).join(
        '',
      )}</main></div><div class="nb">${act('rollout', 'Roll out', 'mv', '', block ? 'disabled' : '')}</div>${foot(s)}${extra(s)}</div>`;
    },
    out: (s) =>
      `<div class="scr">${head(s)}${rollTabs(s, 1)}<div class="mn">${nav(
        s,
        [
          ['to', 'out', 'This car'],
          [0, '', 'Cars today'],
        ],
        'out',
      )}<main data-k="main"><div class="cd">${answer(
        'c',
        'Rolled out',
        '26 stations, all approved. The car leaves the plant with its whole history.',
        act('again', 'Scan the next car', 'pr') + act('go', 'See where it started', 'sc', 'drop'),
      )}${gates(s, 1)}</div></main></div>${foot(s)}${extra(s)}</div>`,
    drop: (s) =>
      assembly(
        s,
        table(
          'lbt',
          ['Label', 'Number', 'Status', 'Action'],
          LABELS.map(
            ([t, n], i) =>
              `<tr class="${['', 'okr', 'nor'][s.lb[i]]}">${td('Label', t, 'q')}${td('Number', s.lb[i] === 1 ? n : '--')}${td('Status', chip(['Pending', 'Completed', 'Failed'][s.lb[i]]))}${td('Action', s.lb[i] === 1 ? act('print', 'Print', 'sc', i) : act('gen', s.lb[i] ? 'Try again' : 'Generate', 'sc', i), 'do')}</tr>`,
          ),
        ),
        act('go', 'Next', 'pr big', 'parts', s.lb.every((x) => x === 1) ? '' : 'disabled'),
      ),
    parts: (s) => {
      if (!s.ps)
        return `<div class="scr">${head(s)}<div class="home sn"><section class="pan"><span class="cod">${svg(I.code, 40)}</span><h2 tabindex="-1">Scan the serial number</h2><p>Hold the scanner to the barcode on the frame.</p>${act('serial', 'Scan', 'pr big')}</section><aside class="pan"><h3>Previous cars</h3><ul class="pv">${[1, 2, 3, 4, 5].map((i) => `<li><b>SAMPLEVIN0${no(s, -i)}</b><span>Passed ${['09:21', '09:10', '08:58', '08:47', '08:35'][i - 1]}</span></li>`).join('')}</ul></aside></div>${foot(s)}${extra(s)}</div>`;
      const k = s.pt,
        all = k > 1 || SCANS[k].every((_, i) => s.sn[k + '-' + i] % 2);
      return assembly(
        s,
        `<div class="sw">${['Parts', 'Attributes', 'Process'].map((t, i) => act('ptab', t, k === i ? 'on' : '', i)).join('')}</div>${
          k > 1
            ? CHECK.mc()
            : table(
                'sct',
                ['Part family', 'Part no.', 'Description', 'Quantity', 'Action'],
                SCANS[k].map((r, i) => {
                  const st = s.sn[k + '-' + i] || 0; // 0 waiting, 1 scanned, 2 wrong part, 3 skipped
                  return `<tr class="${['', 'okr', 'nor', ''][st]}">${td('Part family', r[0], 'q')}${td('Part no.', r[1])}${td('Description', r[2])}${td('Quantity', r[3])}${td('Action', st === 3 ? chip('Skipped') : (st === 1 ? good('Scanned') : '') + act('sc', st ? 'Rescan' : 'Scan', 'sc', i) + (st === 1 ? '' : act('skip', 'Skip', 'sc rd2', i)), 'do')}</tr>`;
                }),
              )
        }`,
        k < 2
          ? act('ptab', 'Next', 'pr big', k + 1, all ? '' : 'disabled')
          : act('proceed', 'Verify and proceed', 'pr big'),
      );
    },
    console: (s) =>
      `<div class="scr con">${head(s)}<div class="mn">${nav(
        s,
        [
          ['to', 'console', 'Line status'],
          [0, '', 'Vehicles'],
          [0, '', 'Defects'],
          [0, '', 'Checklists'],
          [0, '', 'Reports'],
        ],
        'console',
      )}<main data-k="main"><div class="tt"><h2 tabindex="-1">Underbody line, right now</h2>${s.hold > 1 ? act('to', 'Back to gate 5', 'sc', 'under') : s.hold ? '' : act('again', 'Back to the gate', 'sc')}</div>${
        s.hold
          ? `<section class="rq ${s.hold > 1 ? 'ok' : ''}" role="status"><div><b>${s.hold > 1 ? `Car ${no(s)} is on hold` : `Ravi asks to hold car ${no(s)}`}</b><br>${s.hold > 1 ? 'It goes to the rework area. The line keeps moving.' : `${PARTS[s.ds[0].part][0]}, ${why(s.ds[0]).toLowerCase()}. Gate 5, ${SEV[s.ds[0].sev][0].toLowerCase()}.`}</div>${s.hold > 1 ? '' : act('confirm', 'Confirm the hold', 'pr')}</section>`
          : ''
      }<div class="ks">${[
        ['Cars on the line', '38'],
        ['Open defects', lineDefects(s).length],
        ['Waiting to be verified', lineDefects(s).filter((d) => d[3] === 'Fixed').length],
        ['Logged as “Other”', '7%'],
      ]
        .map(([a, b]) => `<div class="pan" data-in><small>${a}</small><b>${b}</b></div>`)
        .join('')}</div><div class="c2"><section class="pan" data-in><h3>Open defects by station</h3>${[
        'Underbody',
        'Trim',
        'Electrical',
        'Paint',
        'Fluids',
      ]
        .map((a) => [a, lineDefects(s).filter((d) => d[2] === a).length])
        .map(([a, n]) => `<div class="br"><span>${a}</span><i style="width:${n * 20}%"></i><b>${n}</b></div>`)
        .join('')}</section><section class="pan" data-in><h3>Open defects</h3>${table(
        '',
        ['Defect', 'Car', 'Station', 'Status'],
        lineDefects(s).map(
          ([part, car, station, st, note]) =>
            `<tr>${td('Defect', part + (note ? `<em>${note}</em>` : ''), 'q')}${td('Car', car)}${td('Station', station)}${td('Status', chip(st))}</tr>`,
        ),
      )}</section></div></main></div>${foot(s)}${extra(s)}</div>`,
  };
  const assembly = (s, h, next) =>
    `<div class="scr asm">${head(s)}<div class="vb"><div class="stage">${SUV}</div><div class="pan"><b>SAMPLEVIN0${no(s)}</b><dl class="hf">${F('Model', 'E-01')}${F('Description', 'Electric SUV, 4 × 4, blue')}</dl></div></div><main data-k="main">${h}</main><div class="pn2"><span><small>Previous sequence</small>${1203 + s.seq}</span>${next}</div>${foot(s)}${extra(s)}</div>`;

  const entry = (s) => {
    const d = s.new,
      list = d.part < UB ? CON : CONB;
    return pop(
      'red',
      'Visual defect entry',
      `<dl class="fs">${F('Part', PARTS[d.part][0])}${F('Side', cap(PARTS[d.part][3]))}${d.ask ? '' : F('Concern', list[d.con])}</dl>${d.ask ? `<h4>What is wrong?</h4>${chips('ncon', list, d.con)}` : ''}<h4>How bad is it?</h4>${chips(
        'nsev',
        SEV.map(([t, c, w]) => `<i style="background:${c}"></i>${t}<small>${w}</small>`),
        d.sev,
        'sv3',
      )}<p class="auto"><b>Filled in for you:</b> gate 5, manufacturing, ${d.sev == null ? 'demerit points' : SEV[d.sev][3] + ' demerit points'}, ${WHO[at(s) || 'v'][0]}</p>`,
      act('shut', 'Cancel', 'sc') + act('submit', 'Submit', 'pr', '', d.con == null || d.sev == null ? 'disabled' : ''),
    );
  };
  const fixPop = (s) =>
    pop(
      'blue',
      'What did you do?',
      chips('nfix', FIX, s.nf),
      act('shut', 'Cancel', 'sc') + act('fixed', 'Mark as fixed', 'pr', '', s.nf == null ? 'disabled' : ''),
    );
  const boltPop = (s) => {
    const m = MACHINES[s.mac];
    return pop(
      'blue',
      m[1],
      table(
        'blt',
        ['Bolt', 'Attempt', 'Torque', 'Angle', 'Time', 'Result'],
        [
          ...(s.mac
            ? []
            : [
                `<tr>${td('Bolt', 'B02')}${td('Attempt', 1)}${td('Torque', '58 Nm')}${td('Angle', '41°')}${td('Time', '16:48')}${td('Result', wrong('NOK'), 'do')}</tr>`,
              ]),
          ...m[3].map(
            (b, i) =>
              `<tr>${td('Bolt', b)}${td('Attempt', !s.mac && i === 1 ? 2 : 1)}${td('Torque', `${[84, 85, 84, 86][i]} Nm`)}${td('Angle', `${[62, 64, 63, 61][i]}°`)}${td('Time', `16:${49 + i}`)}${td('Result', good('OK'), 'do')}</tr>`,
          ),
        ],
      ),
      '',
      'wd',
    );
  };
  const wheelPop = () =>
    pop(
      'blue',
      'Wheel alignment',
      `<dl class="fs">${F('Defect', 'Front left toe out of range')}${F('Status', chip('Fixed'))}${F('Fixed by', 'Sandeep P., 19:52')}${F('What was done', 'Adjusted and measured again')}</dl>`,
      act('shut', 'Cancel', 'sc') + act('wheelok', 'Verify the fix', 'pr'),
    );
  const skipPop = (s) =>
    pop(
      'red',
      'Skip part scanning',
      `<dl class="fs">${F('Part family', SCANS[s.pt][s.sk][0])}${F('Part no.', SCANS[s.pt][s.sk][1])}</dl><h4>Why can’t it be scanned?</h4>${chips('nskip', SKIP, s.nk)}`,
      act('shut', 'Cancel', 'sc') + act('skipped', 'Submit', 'pr', '', s.nk == null ? 'disabled' : ''),
    );
  const infoPop = () =>
    pop(
      'blue',
      'How to scan',
      '<ul class="bl"><li>Wipe the label and keep it flat.</li><li>Hold the scanner about 15 cm away.</li><li>Wait for the diamond before you go on.</li></ul>',
      act('shut', 'Got it', 'pr'),
    );
  const msg = (ok, t, small) =>
    `<div class="scrim"></div><div class="ms${ok ? '' : ' wrong'}" role="dialog" aria-label="${t}"><span>${mark(ok ? 'c' : 'r', 24)}</span><b>${t}</b><small>${small}</small></div>`;

  const POP = { entry, fix: fixPop, bolts: boltPop, wheel: wheelPop, skip: skipPop, info: infoPop };

  class Kiosk extends AppBase {
    get css() {
      return SITE + 'case-studies/lynx/prototype.css';
    }
    get title() {
      return 'Lynx';
    }
    get order() {
      return [
        'drop',
        'parts',
        'tap',
        'scan',
        'card',
        'check',
        'visual',
        'area',
        'under',
        'rework',
        'instr',
        'done',
        'roll',
        'out',
        'console',
      ];
    }
    get names() {
      return {
        drop: 'label printing',
        parts: 'part scanning',
        tap: 'ID tap-in',
        scan: 'car list',
        card: 'history card',
        check: 'checklist',
        visual: 'visual inspection',
        area: 'underbody areas',
        under: 'underbody',
        rework: 'rework',
        instr: 'instructions',
        done: 'clear to move',
        roll: 'vehicle roll out',
        out: 'rolled out',
        console: 'supervisor console',
      };
    }
    get shots() {
      const ck = [2, 0, 0, 0, 1, 1, 1, 1, 1, 1],
        ok = [2, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        one = { ds: [D], ck, log: 1 };
      return {
        tap: {},
        scan: { scr: 'scan' },
        card: { scr: 'card' },
        cardx: { scr: 'card', ...one },
        check: { scr: 'check' },
        machine: { scr: 'check', sub: 'mc' },
        bolts: { scr: 'check', sub: 'mc', mac: 0, pop: 'bolts' },
        visual: { scr: 'visual' },
        area: { scr: 'area' },
        part: { scr: 'under', gp: 0 },
        entry: { scr: 'under', gp: 0, new: { part: 0, con: 0, sev: 0 }, pop: 'entry' },
        under: { scr: 'under', ...one },
        list: {
          scr: 'rework',
          ds: [D, { ...D, part: 10, con: 0, sev: 2, st: 1, typ: 1 }],
          ck: [2, 0, 0, 0, 1, 1, 1, 2, 1, 1],
        },
        rework: { scr: 'rework', ...one, ds: [{ ...D, st: 1, typ: 0 }], cur: 0 },
        verify: { scr: 'rework', ds: [{ ...D, st: 2, typ: 0, fix: 0 }], ck: ok, cur: 0, v: 1 },
        hold: { scr: 'under', ...one, hold: 2 },
        done: { scr: 'done', ds: [{ ...D, st: 3, typ: 0, fix: 0 }], ck: ok, v: 1 },
        roll: { scr: 'roll', ck: ok },
        drop: { scr: 'drop', lb: [1, 2, 0] },
        parts: { scr: 'parts', ps: 1, sn: { '0-0': 1, '0-1': 2 } },
        console: { scr: 'console', ...one },
      };
    }
    fresh() {
      return {
        scr: 'tap',
        n: 0, // how many cars have been done
        ds: [], // defects on this car
        ck: [0, 0, 0, 0, 1, 1, 1, 1, 1, 1], // checklist: 0 waiting, 1 OK, 2 NOK
        cur: null, // the defect open in rework
        sub: 'ck',
        gp: null,
        log: 0,
        new: null,
        pop: null,
        nf: null,
        mac: 0,
        hold: 0,
        v: 0,
        back: '',
        last: null, // who logged out
        beam: 0,
        toast: '',
        menu: 0,
        wa: 0, // wheel alignment checked
        seq: 0,
        lb: [0, 0, 0],
        ps: 0,
        pt: 0,
        sn: {},
        sk: 0,
        nk: null,
      };
    }
    screen(s) {
      return SC[s.scr](s);
    }
    say(t) {
      const s = this.s;
      s.toast = t;
      this.later(2200, () => {
        if (s.toast === t) s.toast = '';
      });
    }
    // a message that closes itself
    flash(p) {
      const s = this.s;
      s.pop = p;
      this.later(1500, () => {
        if (s.pop === p) s.pop = null;
      });
    }
    get acts() {
      return {
        tap(s) {
          if (s.beam) return;
          s.beam = 1;
          this.later(1000, () => {
            s.beam = 0;
            s.scr = s.back || 'scan';
            if (s.back) this.say('Signed in. Everything is where you left it');
            s.back = '';
          });
        },
        out(s) {
          s.last = WHO[at(s)];
          s.back = ['done', 'out', 'scan'].includes(s.scr) ? '' : s.scr;
          s.scr = 'tap';
          s.pop = null;
          s.toast = '';
        },
        home(s) {
          if (s.scr === 'tap') return this.say('Tap your ID first');
          s.scr = 'scan';
        },
        menu(s) {
          s.menu = s.menu ? 0 : 1;
        },
        go(s, v) {
          s.menu = 0;
          this.acts.to.call(this, s, v);
        },
        kiran(s) {
          s.v = 1;
          this.say('Kiran is signed in, and the fix is waiting to be checked');
        },
        confirm(s) {
          s.hold = 2;
        },
        scan(s) {
          if (s.beam) return;
          s.beam = 1;
          this.later(1100, () => {
            s.beam = 0;
            s.scr = 'card';
          });
        },
        to(s, v) {
          s.toast = '';
          // the fix is waiting and Ravi has gone, so whoever goes on has tapped in first
          if (at(s) === '' && v !== 'rework' && v !== 'roll' && v !== 'drop' && v !== 'parts') {
            s.v = 1;
            this.say('Kiran has tapped in for the B shift');
          }
          if (v === 'rework') s.cur = s.ds.length === 1 ? 0 : null;
          if (v === 'check') s.sub = 'ck';
          if (v === 'under') s.log = s.ds.some((d) => d.part < UB) ? 1 : 0;
          s.scr = v;
        },
        sub(s, v) {
          s.sub = v;
        },
        pass(s, v) {
          const [t, a, b] = SECTION[v];
          s.ck = s.ck.map((c, i) => (i >= a && i < b && !c ? 1 : c));
          this.say(`${t} passed, saved under ${WHO[at(s) || 'v'][0].split(' ')[0]}’s name`);
        },
        ok(s, v) {
          s.ck[v] = 1;
        },
        nok(s, v) {
          s.new = { part: ROWS[v][1], con: null, sev: null, ask: 1 };
          s.pop = 'entry';
        },
        mach(s, v) {
          s.mac = +v;
          s.pop = 'bolts';
        },
        shut(s) {
          s.pop = null;
          s.nf = s.nk = null;
        },
        log(s, v) {
          s.log = +v;
        },
        part(s, v) {
          s.log = 0;
          s.gp = s.gp === +v ? null : +v;
        },
        con(s, v) {
          s.new = { part: s.gp, con: +v, sev: null };
          s.pop = 'entry';
        },
        ncon(s, v) {
          s.new.con = +v;
        },
        nsev(s, v) {
          s.new.sev = +v;
        },
        submit(s) {
          const { part, con, sev } = s.new,
            row = ROWS.findIndex((r) => r[1] === part);
          s.ds.push({ ...D, part, con, sev });
          if (row >= 0) s.ck[row] = 2;
          s.pop = null;
          s.log = 1;
          if (s.scr === 'check') this.say(`${PARTS[part][0]} is in the defect log`);
        },
        del(s, v) {
          const [d] = s.ds.splice(+v, 1),
            row = ROWS.findIndex((r) => r[1] === d.part);
          if (row >= 0) s.ck[row] = 0;
          if (!s.ds.length) s.hold = 0;
          this.say(`${PARTS[d.part][0]} deleted`);
        },
        hold(s) {
          if (!open(s)) return this.say('Mark the defect first, so the hold has a reason');
          s.hold = 1;
        },
        open(s, v) {
          s.cur = +v;
          s.scr = 'rework';
        },
        list(s) {
          s.cur = null;
        },
        see(s) {
          cur(s).st = 1;
          this.say('Gate 5 can see that Sandeep has it');
        },
        typ(s, v) {
          cur(s).typ = +v;
        },
        fix(s) {
          s.pop = 'fix';
        },
        nfix(s, v) {
          s.nf = +v;
        },
        fixed(s) {
          Object.assign(cur(s), { st: 2, fix: s.nf });
          s.pop = s.nf = null;
          s.v = 0;
        },
        valid(s) {
          cur(s).st = 3;
          if (!open(s) && s.hold) {
            s.hold = 0;
            this.say('Verified. The hold is lifted');
          } else this.say('Verified, saved under Kiran’s name');
        },
        move(s) {
          s.scr = 'done';
          s.hold = 0;
        },
        wheel(s) {
          s.pop = 'wheel';
        },
        wheelok(s) {
          s.wa = 1;
          s.pop = null;
        },
        rollout(s) {
          s.scr = 'out';
        },
        gen(s, v) {
          // the engraving number fails once, so the way back is part of the demo
          const bad = v === '1' && s.lb[1] === 0;
          s.lb[v] = bad ? 2 : 1;
          this.flash([
            !bad,
            bad ? 'The number wasn’t engraved' : `${LABELS[v][0]} ready`,
            bad ? 'Closing in 3 seconds' : 'Printing starts in 3 seconds',
          ]);
        },
        print(s, v) {
          this.say(`${LABELS[v][0]} sent to the printer`);
        },
        serial(s) {
          s.ps = 1;
        },
        ptab(s, v) {
          s.pt = +v;
        },
        sc(s, v) {
          // the coolant pump is the wrong one the first time
          const k = s.pt + '-' + v,
            bad = k === '0-1' && !s.sn[k];
          s.sn[k] = bad ? 2 : 1;
          this.flash([!bad, bad ? 'Wrong part' : 'Scanned', SCANS[s.pt][v].slice(0, 2).join(', ')]);
        },
        skip(s, v) {
          s.sk = +v;
          s.pop = 'skip';
        },
        nskip(s, v) {
          s.nk = +v;
        },
        skipped(s) {
          s.sn[s.pt + '-' + s.sk] = 3;
          s.pop = s.nk = null;
        },
        info(s) {
          s.pop = 'info';
        },
        proceed(s) {
          Object.assign(s, { ps: 0, pt: 0, sn: {}, lb: [0, 0, 0], seq: s.seq + 1 });
          this.say(`Sequence ${1203 + s.seq} is complete`);
        },
        again() {
          this.s = { ...this.fresh(), scr: 'scan', n: this.s.n + 1 };
        },
      };
    }
    motion(g, $$, a) {
      const drop = (e) =>
        g.from(e, { scale: 1.7, opacity: 0, duration: 0.45, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
      if (a === 'tap' && this.s.beam)
        g.to($$('.idc'), { x: 66, duration: 0.45, ease: 'power2.inOut', yoyo: true, repeat: 1, repeatDelay: 0.1 });
      if (a === 'scan' && this.s.beam)
        g.fromTo($$('.beam'), { left: '0%', opacity: 1 }, { left: '100%', duration: 1, ease: 'power1.inOut' });
      if (a === 'submit') {
        const b = $$('.box').at(-1);
        if (b) drop(b);
        g.from($$('.df:last-child'), { y: 20, opacity: 0, duration: 0.45, clearProps: 'all' });
      }
      if (['see', 'fixed', 'valid'].includes(a))
        g.from($$('.chain .y:nth-last-child(1 of .y) i'), {
          scale: 0,
          duration: 0.5,
          ease: 'back.out(3)',
          clearProps: 'scale',
        });
      if (a === 'pass') g.from($$('.ckt .g'), { x: 14, opacity: 0, duration: 0.35, stagger: 0.04, clearProps: 'all' });
      if (a === 'part')
        g.from($$('.cc button'), { y: -8, opacity: 0, duration: 0.25, stagger: 0.03, clearProps: 'all' });
      if (a === 'hold' && this.s.hold)
        g.from($$('.hb'), { height: 0, paddingBlock: 0, opacity: 0, duration: 0.35, clearProps: 'all' });
      if (a === 'move' || a === 'rollout')
        g.from($$('.cr'), { x: -260, duration: 1.1, ease: 'power3.out', delay: 0.1, clearProps: 'transform' });
    }
  }
  customElements.define('lynx-app', Kiosk);
  protoDialog('lynx-app', 'Lynx prototype');
})();
