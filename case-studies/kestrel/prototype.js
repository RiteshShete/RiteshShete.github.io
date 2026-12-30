// Kestrel, rebuilt from the product's own screens. Plant names, the country and every number are sample data.

// Edit mode: drag a card and the others make room, so it always fits into the nearest place.
// A finger has to hold the card first, so a swipe still scrolls. The arrow keys move the card in focus.
// done(keys) gets the new order. The logbook uses this too.
function sortCards(root, done) {
  const card = (e) => !e.target.closest('button') && e.target.closest('.ed [data-q]'),
    cards = (box) => [...box.querySelectorAll('[data-q]')],
    keys = (box) => cards(box).map((c) => c.dataset.q);
  let held = 0,
    end = 0;
  root.addEventListener('touchmove', (e) => held && e.preventDefault(), { passive: false });
  root.addEventListener('contextmenu', (e) => held && e.preventDefault());
  // letting go of a card isn’t a click
  root.addEventListener('click', (e) => performance.now() - end < 80 && e.stopImmediatePropagation(), true);
  root.addEventListener('keydown', (e) => {
    const w = card(e),
      d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (!w || !d) return;
    e.preventDefault();
    const k = keys(w.parentNode),
      i = k.indexOf(w.dataset.q);
    if (!k[i + d]) return;
    [k[i], k[i + d]] = [k[i + d], k[i]];
    done(k);
    root.querySelector(`[data-q="${w.dataset.q}"]`).focus();
  });
  root.addEventListener('pointerdown', (e) => {
    const w = card(e);
    if (!w || held || e.button || !e.isPrimary) return;
    const box = w.parentNode,
      z = w.getBoundingClientRect().width / w.offsetWidth,
      hole = document.createElement('i'),
      off = new AbortController(),
      on = (t, f) => root.addEventListener(t, f, { signal: off.signal });
    let { clientX: x, clientY: y } = e,
      at = e,
      view = box.parentElement;
    while (view && !(view.scrollHeight > view.clientHeight && /auto|scroll/.test(getComputedStyle(view).overflowY)))
      view = view.parentElement;
    const place = () => {
      const b = box.getBoundingClientRect(),
        list = cards(box),
        spot = (c) => [c.offsetLeft, c.offsetTop],
        far = (c) =>
          Math.hypot(
            (at.clientX - b.x) / z - c.offsetLeft - c.offsetWidth / 2,
            (at.clientY - b.y) / z - c.offsetTop - c.offsetHeight / 2,
          ),
        o = list.reduce((m, c) => (far(c) < far(m) ? c : m)),
        k = list.indexOf(w),
        n = list.indexOf(o);
      if (o !== w) {
        const was = list.map(spot);
        // the others move around the held card, because a browser lets go of an element that leaves the page
        if (n > k) w.before(...list.slice(k + 1, n + 1));
        else w.after(...list.slice(n, k));
        list.forEach((c, i) => {
          const [l, t] = spot(c);
          if (c === w) {
            x += (l - was[i][0]) * z;
            y += (t - was[i][1]) * z;
          } else if (l !== was[i][0] || t !== was[i][1])
            G()?.fromTo(
              c,
              { x: was[i][0] - l, y: was[i][1] - t },
              { x: 0, y: 0, duration: 0.3, ease: 'power3.out', overwrite: true, clearProps: 'transform' },
            );
        });
      }
      hole.style.cssText = `left:${w.offsetLeft}px;top:${w.offsetTop}px;width:${w.offsetWidth}px;height:${w.offsetHeight}px`;
      w.style.translate = `${(at.clientX - x) / z}px ${(at.clientY - y) / z}px`;
    };
    const drop = () => {
      clearTimeout(wait);
      off.abort();
      if (!held) return;
      cancelAnimationFrame(held);
      held = 0;
      end = performance.now();
      hole.remove();
      done(keys(box));
      w.classList.remove('held');
      w.style.translate = '';
    };
    // near the top or bottom edge the list scrolls along
    const roll = () => {
      if (!w.isConnected) return drop();
      held = requestAnimationFrame(roll);
      if (!view || at === e) return;
      const r = view.getBoundingClientRect(),
        was = view.scrollTop;
      view.scrollTop += at.clientY > r.bottom - 60 ? 7 : at.clientY < r.top + 60 ? -7 : 0;
      if (view.scrollTop === was) return;
      y -= (view.scrollTop - was) * z;
      place();
    };
    const lift = () => {
      held = requestAnimationFrame(roll);
      hole.className = 'hole';
      box.append(hole);
      w.classList.add('held');
      place();
    };
    const wait = setTimeout(lift, e.pointerType === 'mouse' ? 0 : 220);
    on('pointermove', (e) => {
      if (held) {
        at = e;
        place();
      } else if (e.pointerType !== 'mouse' && Math.hypot(e.clientX - x, e.clientY - y) > 8) drop();
    });
    on('pointerup', drop);
    on('pointercancel', drop);
    if (e.pointerType === 'mouse') w.setPointerCapture(e.pointerId);
  });
}

(() => {
  const IMG = SITE + 'case-studies/kestrel/images/';
  const ic = (k, w = 22) =>
    `<svg class="ic" width="${w}" height="${k === 'dots' ? w * 3 : w}" viewBox="${KESTREL_ICONS[k][0]}" fill="none" aria-hidden="true">${KESTREL_ICONS[k][1]}</svg>`;
  const range = (n) => [...Array(n).keys()];
  // a coloured bar carries white or navy text, whichever reads better on it
  const ink = (c) => {
    const [r, g, b] = [1, 3, 5].map((i) => (parseInt(c.slice(i, i + 2), 16) / 255) ** 2.2);
    return `background:${c};color:${0.2126 * r + 0.7152 * g + 0.0722 * b > 0.22 ? '#17134a' : '#fff'}`;
  };

  // ---------- sample data ----------
  const PLANTS = [
    ['North', 'NTH', 300, 190],
    ['Central', 'CEN', 470, 360],
    ['West', 'WST', 205, 460],
    ['East', 'EST', 690, 270],
    ['South', 'STH', 500, 600],
  ];
  const CODE = PLANTS.map((p) => p[1]);
  const LATE = [
    ['VC 1042', 'Tipper 28T', '09:10', '12:15', 'Material Shortage', 'Stores'],
    ['VC 1047', 'Hauler 42T', '09:25', '11:50', 'Material Shortage', 'Stores'],
    ['VC 1051', 'Tipper 28T', '09:40', '11:20', 'Priority Change', 'Planning'],
    ['VC 1053', 'Bus 12 m', '09:55', '12:40', 'Material Shortage', 'Stores'],
    ['VC 1058', 'Hauler 42T', '10:10', '11:35', 'Material Quality Issue', 'Paint quality'],
    ['VC 1060', 'Tipper 28T', '10:25', '12:30', 'Material Shortage', 'Stores'],
    ['VC 1064', 'Cargo 16T', '10:40', '11:55', 'Priority Change', 'Planning'],
  ];
  const MODEL = ['Hauler 42T', 'Cargo 16T', 'Tipper 28T', 'Bus 12 m'];
  // 18 planned, 11 in sequence, 7 late: 11 of 18 is 61%
  const FINE = range(11).map((i) => {
    const t = `${String(6 + ((i / 4) | 0)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}`;
    return [`VC ${1016 + i * 2}`, MODEL[i % 4], t, t, 'In sequence', ''];
  });
  const REASON = [
      'Material Shortage',
      'Priority Change',
      'Material Quality Issue',
      'Aggregate Shortage',
      'Aggregate Quality Issue',
    ],
    REASON_C = ['#ffae4c', '#a5a1ff', '#ff7ae0', '#05dcfc', '#6fd195'],
    AGENCY = ['Stores', 'Planning', 'Paint quality'],
    AGENCY_C = ['#ffae4c', '#a5a1ff', '#ff7ae0'];
  const LINE_C = ['#326f13', '#a4490f', '#a83459', '#2e6194', '#4a3bc0'],
    LINE_D = ['7 4', '14 6', '2 5', '10 4 2 4', ''];
  const HOURS = ['06:00', '07:00', '08:00', '09:00'];
  // one hour per row, one plant per number; the totals are the numbers on the four cards
  const PVA = {
    Plan: [
      [6, 5, 5, 5, 5],
      [5, 4, 6, 5, 6],
      [5, 5, 4, 6, 4],
      [6, 4, 4, 5, 5],
    ],
    Dropped: [
      [4, 4, 3, 3, 3],
      [3, 3, 4, 3, 4],
      [3, 3, 2, 4, 2],
      [4, 1, 3, 3, 3],
    ],
    Roll: [
      [2, 1, 2, 1, 2],
      [2, 1, 2, 1, 2],
      [1, 1, 2, 2, 1],
      [2, 1, 1, 2, 1],
    ],
    SFLT: [
      [0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
    ],
  };
  const PVA_C = { Dropped: '#05b8d4', Roll: '#e39a1f', SFLT: '#d9536f' };
  const total = (k) => PVA[k].flat().reduce((a, b) => a + b);
  const DAYS = ['W 24', 'T 25', 'F 26', 'S 27', 'S 28', 'M 29', 'T 30', 'W 31', 'T 1'];
  const PARTS = [
    ['7731-0042', 'Clear-coat, 5 l', 'Paint', '1042, 1047, 1053, 1060', '4 6 5', '-4 18 12 9 6 2 -3 -12 -20'],
    ['4402-1108', 'Cab wiring set', 'Cab', '1051, 1066, 1070', '3 4 4', '6 -12 -18 -4 0 8 6 2 0'],
    ['0119-3301', 'Tyre flap', 'Wheels', '1044, 1058', '8 8 6', '52 38 24 18 18 6 -36 -52 -60'],
    ['2204-0913', 'Reinforcement plate', 'Frame', '1047, 1068', '6 9 7', '35 52 35 20 20 12 0 -22 -58'],
    ['5180-4471', 'Connector holder', 'Electrics', '1042, 1064', '5 5 4', '42 80 64 48 48 35 22 14 6'],
    ['5538-1705', 'Air processing unit', 'Brakes', '1053, 1060', '3 3 2', '30 24 18 12 12 6 -8 -14 -20'],
    ['2194-0119', 'Tracking unit', 'Electrics', '1051', '6 5 6', '16 10 4 -5 -5 -10 -18 -24 -42'],
    ['0428-2350', 'Side support, left', 'Fuel tank', '1044, 1058', '4 4 6', '36 30 26 20 20 11 5 -2 -9'],
    ['3122-6260', 'Horn, low tone', 'Electrics', '1064, 1070', '2 3 2', '52 48 44 40 40 36 32 28 24'],
    ['3228-1026', 'Counter shaft', 'Gearbox', '1047, 1066', '3 4 3', '35 32 29 26 26 20 15 9 3'],
    ['3522-8104', 'Bearing housing', 'Axle', '1042, 1068', '7 6 7', '35 21 7 -7 -7 -21 -35 -49 -63'],
  ];
  // what a chain says: frame, engine, rear axle, front axle, cab, misc
  const CHAIN = ['F', 'E', 'RA', 'FA', 'C', 'M'],
    CHAIN_N = ['Frame', 'Engine', 'Rear axle', 'Front axle', 'Cab', 'Misc'],
    STATE = { RO: 'Rolled out', D: 'Dropped', RD: 'Ready for drop', LO: 'Lined out', P: 'Pending', DS: 'Dispatched' };
  const ASN = [
    ['0855', 'Hauler 42T', '08:23', 'RO', 'RO RO RO RO RO RO'],
    ['0856', 'Tipper 28T', '08:31', 'RO', 'RO RO RO RO RO RO'],
    ['0857', 'Cargo 16T', '08:40', 'RO', 'RO RO RO D RO RO'],
    ['0858', 'Tipper 28T', '08:52', 'D', 'RO RO RO D RO RO'],
    ['0859', 'Bus 12 m', '09:03', 'D', 'RO RO P D RO D'],
    ['0860', 'Tipper 28T', '09:10', 'D', 'RO RO RO D LO RO'],
    ['0861', 'Hauler 42T', '09:25', 'D', 'RO D RO D LO D'],
    ['0862', 'Tipper 28T', '09:40', 'D', 'D D RO P P D'],
  ];
  // the late vehicles stop at two stations; everything else has already rolled out
  const here = (v) => (v[4] === 'Material Shortage' ? 12 : v[5] ? 14 : 22);
  // how many parts run short within so many days
  const shortIn = (days) =>
    PARTS.filter((p) =>
      p[5]
        .split(' ')
        .slice(0, days)
        .some((x) => x < 0),
    ).length;
  // which stations scan. Every coverage and adoption number is counted from these: plants down, shops across
  const SHOPS = ['Chassis', 'Cab', 'F-Axle', 'R-Axle', 'BIW', 'Paint', 'Engine', 'Gearbox', 'Frame'],
    ALL = [6, 6, 2, 3, 5, 3, 7, 4, 2],
    LIVE = [
      [5, 6, 2, 3, 4, 3, 6, 3, 1],
      [4, 4, 1, 1, 3, 1, 5, 2, 1],
      [4, 4, 2, 2, 4, 2, 5, 3, 1],
      [3, 3, 1, 1, 2, 1, 4, 1, 1],
      [1, 2, 1, 1, 1, 1, 1, 1, 0],
    ],
    USED = [
      [5, 5, 2, 3, 4, 3, 5, 3, 1],
      [4, 3, 1, 1, 2, 0, 5, 2, 1],
      [4, 4, 1, 2, 3, 2, 5, 2, 1],
      [2, 3, 1, 1, 2, 1, 3, 1, 1],
      [1, 1, 1, 0, 1, 0, 1, 0, 0],
    ];
  const sum = (a) => a.reduce((x, y) => x + y, 0),
    part = (a, b) => Math.round((a / b) * 100);
  // vendors and parts per plant, in use and live
  const VEND = {
      Outstation: [
        [14, 10, 9, 13, 7],
        [22, 27, 14, 20, 19],
      ],
      Local: [
        [24, 21, 17, 24, 15],
        [30, 31, 20, 26, 21],
      ],
    },
    VENDORS = range(3).map((k) =>
      k === 2 ? [78, 96, 62, 70, 66] : PLANTS.map((_, i) => VEND.Outstation[k][i] + VEND.Local[k][i]),
    ),
    MOVED = {
      'Warehouse to supermarket': [
        [312, 268, 244, 198, 92],
        [330, 327, 280, 240, 190],
      ],
      'Supermarket to line side': [
        [287, 241, 209, 176, 71],
        [318, 302, 262, 236, 164],
      ],
    };
  // one full day: shifts A, B, C and G down, lines 1 to 4 across
  const SHIFT = {
      'Ready for drop': [
        [6, 5, 4, 3],
        [5, 5, 3, 3],
        [4, 4, 2, 2],
        [4, 3, 3, 2],
      ],
      Dropped: [
        [6, 4, 4, 3],
        [5, 4, 3, 3],
        [4, 3, 2, 2],
        [4, 3, 2, 2],
      ],
      Rolled: [
        [5, 4, 4, 3],
        [5, 4, 3, 2],
        [4, 3, 2, 2],
        [3, 3, 2, 2],
      ],
      SFLT: [
        [5, 4, 4, 2],
        [5, 4, 3, 2],
        [4, 3, 1, 2],
        [3, 3, 2, 2],
      ],
    },
    SHIFT_C = {
      A: ['#f34004', '#ff7105', '#ff9505', '#ffc971'],
      B: ['#004b23', '#007200', '#38b000', '#b8eec6'],
      C: ['#023e8a', '#055fa9', '#0096c7', '#90e0ef'],
      G: ['#3c096c', '#661bac', '#9b60ce', '#e0aaff'],
    };
  // vehicles in the plant by how long they have been there, 15 to 24 July
  const TAT =
      '42 23 14 15 6|33 23 10 18 3|40 25 12 17 5|32 20 11 14 4|45 28 15 20 4|39 22 13 9 6|38 25 22 12 5|20 15 19 20 9|40 19 25 13 7|32 27 14 10 6'
        .split('|')
        .map((d) => d.split(' ').map(Number)),
    TAT_N = ['Under 4 hrs', '4 to 8 hrs', '8 to 12 hrs', '12 to 24 hrs', 'Over 24 hrs'],
    TAT_C = ['#b0adff', '#ffae4c', '#6fd195', '#b05eff', '#3dcaff'],
    perDay = (i) => Math.round(sum(TAT.map((d) => (i < 0 ? sum(d) : d[i]))) / TAT.length);
  const STOCK = {
    Overstock: [
      ['0119-3301', 'Tyre flap', 'V 7553', 'Rack A4', '180', '₹ 23,000'],
      ['5180-4471', 'Connector holder', 'V 7553', 'Rack A5', '340', '₹ 36,000'],
      ['3122-6260', 'Horn, low tone', 'V 6041', 'Rack A4', '128', '₹ 20,000'],
      ['3228-1026', 'Counter shaft', 'V 7553', 'Rack C2', '1,648', '₹ 47,000'],
      ['0428-2350', 'Side support, left', 'V 6471', 'Rack B2', '109', '₹ 18,000'],
    ],
    Understock: [
      ['7731-0042', 'Clear-coat, 5 l', 'V 2210', 'Yard, bay 3', '0', '₹ 0'],
      ['4402-1108', 'Cab wiring set', 'V 3308', 'Rack D1', '6', '₹ 9,000'],
      ['2194-0119', 'Tracking unit', 'V 5120', 'Rack D3', '16', '₹ 14,000'],
      ['5538-1705', 'Air processing unit', 'V 6471', 'Rack B4', '30', '₹ 21,000'],
      ['3522-8104', 'Bearing housing', 'V 7553', 'Rack C1', '35', '₹ 12,000'],
    ],
  };
  // labels on the plant drawing, in its own coordinates: x, y, size, kind, text
  const stock = (x, y, a, b) =>
    `${x} ${y} 13 m Stock state|${x} ${y + 30} 24 b ${a}|${x} ${y + 50} 13 m Line side|${x} ${y + 80} 24 b ${b}|${x} ${y + 99} 13 m Supermarket`;
  const LABELS = [
    '630 129 15 t ON WHEELS|606 154 28 b 30|650 156 14 m trucks|400 348 16 t MATERIAL TRUCK PARKING|254 343 34 b 24|254 364 14 m trucks',
    '700 293 16 t WAREHOUSE|761 397 44 b 1000|761 440 22 l tickets|333 446 16 t BIW|290 520 14 c DOCK|374 520 14 c KITTING|278 581 38 b 60|278 622 22 l WIP|372 637 14 c SUPERMARKET',
    '246 771 16 t PAINT SHOP|264 813 14 c DOCK|264 849 14 c KITTING|281 919 38 b 200|263 957 24 l WIP|444 940 29 b 50|448 965 14 m FG stock',
    '588 527 16 t CAB|547 566 13 c SUPERMARKET|524 606 24 b 6000|524 629 13 m tickets|592 606 24 b 1430|592 629 13 m stock|669 595 28 b 50|673 621 13 m FG stock|548 690 36 b 14|548 716 20 l WIP|670 694 13 c KITTING|754 676 13 c DOCK',
    '1115 310 16 t GEARBOX|977 354 36 b 11|977 384 20 l WIP|1039 353 28 b 46|1043 378 13 m FG stock|1104 368 13 c DOCK|970 436 28 b 38|969 460 13 c KITTING|1066 436 28 b 41|1070 460 13 m rep. tickets',
    '1321 261 16 t FRAME|1444 300 13 c DOCK|1336 333 28 b 52|1339 355 13 m rep. tickets|1424 335 28 b 47|1420 356 13 c KITTING|1376 392 36 b 9|1376 418 20 l WIP|1438 389 28 b 40|1438 412 13 m FG stock',
    '1711 266 16 t REAR AXLE|1606 311 13 c DOCK|1662 352 28 b 45|1662 373 13 c KITTING|1756 352 28 b 39|1760 373 13 m rep. tickets|1660 407 36 b 12|1660 438 20 l WIP|1758 412 28 b 50|1762 438 13 m FG stock',
    '1711 490 16 t FRONT AXLE|1660 529 36 b 13|1660 560 20 l WIP|1755 534 28 b 44|1759 559 13 m FG stock|1660 599 28 b 36|1660 620 13 c KITTING|1755 599 28 b 42|1757 620 13 m rep. tickets|1608 654 13 c DOCK',
    '1240 545 16 t ENGINE|1110 580 36 b 10|1110 608 20 l WIP|1186 584 28 b 48|1190 609 13 m FG stock|1112 652 28 b 37|1112 674 13 c KITTING|1192 652 28 b 45|1194 674 13 m rep. tickets|1278 636 13 c DOCK',
    '906 805 16 t CHASSIS|920 846 13 c DOCK|961 921 34 b 12|961 952 24 l WIP|1056 921 34 b 4|1056 952 24 l Roll|1159 921 34 b 8|1159 952 24 l SFLT|1206 843 13 c KITTING|1206 870 28 b 60|1335 890 28 b 1000|1335 914 14 m tickets|1335 943 13 c SUPERMARKET',
    '1761 725 16 t PARKING YARD|1800 822 28 b 5000|1800 846 14 m parked|1800 878 28 b 1000|1800 902 14 m empty spaces|1800 934 28 b 300|1800 958 14 m older than 30 days',
    [
      stock(1168, 368, 28, 1390),
      stock(1514, 338, 31, 1410),
      stock(1874, 325, 30, 1400),
      stock(1876, 558, 26, 1380),
      stock(1342, 584, 29, 1420),
      stock(802, 856, 33, 1440),
    ].join('|'),
    '347 735 16 g 60 vehicles|549 903 16 g 50 vehicles|739 495 16 g 50 dispatched|943 560 16 g 50 dispatched|1209 749 16 g 50 dispatched|1470 490 16 g 50 dispatched|855 674 16 g 50 dispatched|1500 868 16 g 50 dispatched|1500 911 16 g 50 dispatched',
  ].flatMap((l) => l.split('|'));
  // the short version, for a phone and for the wall: name, number, unit
  const BIG = [
    [400, 350, 'Truck parking', 0, 0, ''],
    [706, 326, 'Warehouse', 772, 412, '1000'],
    [333, 440, 'BIW', 306, 600, '60'],
    [588, 520, 'Cab', 548, 706, '14'],
    [1140, 312, 'Gearbox', 1010, 382, '11'],
    [1400, 268, 'Frame', 1440, 414, '9'],
    [1711, 262, 'Rear axle', 1711, 441, '12'],
    [1711, 492, 'Front axle', 1711, 563, '13'],
    [1250, 540, 'Engine', 1142, 606, '10'],
    [945, 926, 'Chassis line', 1120, 936, '12'],
    [1761, 726, 'Yard', 1800, 900, '5000'],
  ];
  // every shop is a door; the calm ones say so
  const DOORS = [
    ['Truck parking', 212, 254, 302, 124],
    ['Warehouse', 548, 266, 316, 200],
    ['BIW', 211, 462, 220, 198],
    ['Cab', 477, 543, 322, 189],
    ['Gearbox', 902, 330, 308, 152],
    ['Frame', 1255, 286, 298, 168],
    ['Rear axle', 1582, 276, 335, 180],
    ['Front axle', 1584, 504, 335, 185],
    ['Engine', 1028, 552, 354, 150],
    ['Chassis line', 753, 819, 670, 169],
    ['Yard', 1639, 743, 255, 257],
  ];

  // ---------- pieces ----------
  // a control the product has and this prototype doesn’t: it says so when pressed
  const na = (html, what, c = '', name = '') => act('na', html, c, what, name && `aria-label="${name}"`);
  const tag = (c, t) => `<span class="tg ${c}"><i></i>${t}</span>`;
  const pick = (t, o = '', what = 'Filters stay as they are') =>
    o === 'off' ? `<span class="pk off">${t}${ic('dn', 13)}</span>` : na(t + ic('dn', 13), what, 'pk ' + o);
  const MENU = [
    ['dash', 'Plant Dashboard', 'plant'],
    [
      'plan',
      'Planning',
      [
        ['Plan vs Actual', 'pva'],
        ['Sequence Adherence', 'seq'],
        ['All Plants Sequence', 'seqs'],
        ['Shift-wise Report', 'shift'],
        ['ASN Report', 'asn'],
        ['Vehicle TAT', 'tat'],
      ],
    ],
    ['asm', 'Assembly', [['Part Genealogy', 'gen']]],
    [
      'sup',
      'Supplier',
      [
        ['Part Shortage', 'parts'],
        ['Part Shortage Summary', 'short'],
        ['Material Overview', 'mat'],
        ['Material Forecasting', 'fcst'],
        ['Coverage Report', 'cov'],
        ['All Plants Coverage', 'covs'],
        ['Coverage and Adoption', 'ado'],
        ['Adoption Report', 'adop'],
      ],
    ],
    ['auto', 'Auto Replenishment', []],
  ];
  const groupOf = (scr) =>
    MENU.find((m) => Array.isArray(m[2]) && m[2].some((x) => x[1] === scr))?.[1] || 'Plant Dashboard';
  const WHERE = Object.fromEntries(['net', 'pva', 'cov', 'seqs', 'covs', 'adop'].map((k) => [k, 'All Plants']));
  // one badge: Live right after a refresh, and then how old the numbers are
  const age = (s) => `<span>${s.age ? `<span class="lg0">Updated </span>${s.age} min ago` : 'Live'}</span>`;

  const menu = (s) =>
    `<button type="button" class="scrim m" data-a="menu" data-v="" tabindex="-1" aria-label="Close the menu"></button><div class="menu" role="dialog" aria-label="Menu"><div class="mh">${act('menu', ic('x', 16), 'sq', '', 'aria-label="Close the menu"')}</div>${MENU.map(
      ([k, t, v]) => {
        if (typeof v === 'string') return act('to', ic(k, 28) + t, 'g0' + (s.scr === v ? ' on' : ''), v);
        const open = s.grp === t;
        return `${act('grp', `${ic(k, 28)}<span>${t}</span>${ic('dn', 13)}`, 'g0' + (open ? ' op' : '') + (groupOf(s.scr) === t ? ' on' : ''), t, `aria-expanded="${open}"`)}${open ? `<div class="sub">${v.map(([n, id]) => act('to', n, s.scr === id ? 'on' : '', id)).join('') || '<span>Mapped only. Not designed in detail.</span>'}</div>` : ''}`;
      },
    ).join('')}</div>`;

  const top = (s, n) =>
    `<header class="top">${n ? act('menu', ic('burger', 24), 'bare', '', 'aria-label="Menu"') : ''}<b>Kestrel</b><span class="tr"><span class="pw">${act('pop', (WHERE[s.scr] || 'Central') + ic('dn', 14), 'plantp', 'plant', `aria-expanded="${s.pop === 'plant'}"`)}${s.pop === 'plant' ? `<div class="pop">${['All Plants', ...PLANTS.map((p) => p[0])].map((p) => act('plantp', p, (WHERE[s.scr] || 'Central') === p ? 'on' : '', p)).join('')}</div>` : ''}</span><span class="pw">${act('pop', ic('bell', 30) + '<em>2</em>', 'bare bell', 'bell', 'aria-label="Two alerts"')}${s.pop === 'bell' ? `<div class="pop al"><h3>Plant alerts: 2</h3>${act('to', '<b>Central, Paint shop</b><span>Sequence adherence is 61%</span>', '', 'seq')}${act('to', '<b>Central, clear-coat</b><span>Runs short today</span>', '', 'parts')}</div>` : ''}</span>${na(ic('user', 34), 'The profile isn’t part of this prototype', 'bare', 'Profile')}${n ? '' : na(ic('sun', 24), 'Dark mode isn’t part of this prototype', 'sunb', 'Dark mode')}</span></header>`;

  const rail = (s) =>
    `<nav class="rl" aria-label="Modules">${act('menu', ic('rt', 12), 'exp', '', 'aria-label="Open the menu"')}${MENU.map(
      ([k, t, v]) => {
        const on = s.scr === 'plant' ? k === 'dash' : groupOf(s.scr) === t && k !== 'dash';
        return typeof v === 'string'
          ? act('to', ic(k, 28), on ? 'on' : '', v, `aria-label="${t}"`)
          : act('menug', ic(k, 28), on ? 'on' : '', t, `aria-label="${t}"`);
      },
    ).join('')}</nav>`;

  const tools = (list, s) =>
    `<span class="tl">${list
      .split(' ')
      .map((k) =>
        k === 'refresh'
          ? act('fresh', ic('refresh', 24), 'sq', '', 'aria-label="Refresh"')
          : k === 'edit'
            ? act(
                'edit',
                ic('edit', 22),
                'sq' + (s.edit ? ' on' : ''),
                '',
                `aria-pressed="${!!s.edit}" aria-label="Edit the dashboard"`,
              )
            : k === 'full'
              ? act(
                  'full',
                  ic('full', 24),
                  'sq',
                  '',
                  `aria-label="${s.scr === 'plant' ? 'Show on the wall' : 'Full screen'}"`,
                )
              : na(
                  ic(k === 'pen' ? 'edit' : k, k === 'pen' ? 22 : 24),
                  {
                    share: 'Sharing isn’t part of this prototype',
                    pen: 'Editing a report isn’t part of this prototype',
                    compare: 'Comparing isn’t part of this prototype',
                    crop: 'Taking a snapshot isn’t part of this prototype',
                    gear: 'Settings aren’t part of this prototype',
                  }[k],
                  'sq',
                  { share: 'Share', pen: 'Edit', compare: 'Compare', crop: 'Snapshot', gear: 'Settings' }[k],
                ),
      )
      .join('')}</span>`;
  // a report and its all-plants version share one card on the dashboard
  const cardOf = (scr) => ({ seqs: 'seq', mat: 'inv', covs: 'cov', adop: 'ado' })[scr] || scr;
  const saved = (s) => s.kpis.includes(cardOf(s.scr)) && (s.scr !== 'gen' || s.kvc === s.vc);
  const mark = (s) =>
    act(
      'save',
      ic('mark', 20),
      'mk' + (saved(s) ? ' on' : ''),
      '',
      `aria-pressed="${saved(s)}" aria-label="Save this report to the dashboard as a KPI"`,
    );
  const date = (t = '24/07/2024 - 24/07/2024') => `<span class="pk dt">${ic('cal', 19)}${t}</span>`;
  const load = (n) => act('load', ic('load', 18) + 'Download', 'dl', n);
  const page = (s, n, title, right, body, c = '') =>
    `<div class="scr ${c}${s.full ? ' full' : ''}">${top(s, n)}<div class="lo">${n ? '' : rail(s)}<main data-k="main-${s.scr}"><div class="hd">${act('back', ic('back', 18), 'bare', '', 'aria-label="Back"')}<h2 tabindex="-1">${title}</h2><span class="lv">${ic('live', 16)}${age(s)}</span><span class="rt">${right}</span></div>${body}</main></div>${over(s, n)}</div>`;
  const over = (s) => (s.menu ? menu(s) : '') + (s.toast ? `<div class="toast" role="status">${s.toast}</div>` : '');

  const wid = (k, t, v, sub, to, o = '', a = 'to') => {
    const h = `<span class="wh">${k ? `<i class="wi">${ic(k, 26)}</i>` : ''}<span>${t}</span>${ic('dots', 5)}</span>${v}${sub ? `<span class="wf">${sub}</span>` : ''}`;
    return to ? act(a, h, 'w ' + o, to, 'data-in') : `<div class="w ${o}" data-in>${h}</div>`;
  };
  const big = (v, u = '') => `<strong>${v}<small>${u}</small></strong>`;
  const trend = (up, t, good) =>
    `<span class="td ${good ? 'ok' : 'bad'}"><svg width="20" height="12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${up ? 'M1 10l5-5 4 3 8-7M13 1h5v5' : 'M1 2l5 5 4-3 8 7M13 11h5V6'}"/></svg>${t}</span>`;
  const gauge = (p, mid, a, b, c = '#7fd43c') => {
    const L = Math.PI * 1.25 * 62;
    return `<svg class="gg" viewBox="0 0 160 124" aria-hidden="true"><g fill="none" stroke-width="7" stroke-linecap="round" transform="rotate(157.500 80 72)"><path d="M142 72a62 62 0 11-18.200-43.800" stroke="#dbdff1" stroke-dasharray="${L} 999"/><path class="ga" d="M142 72a62 62 0 11-18.200-43.800" stroke="${c}" stroke-dasharray="${(L * p) / 100} 999"/></g><text x="80" y="84" text-anchor="middle" class="gn">${mid}</text><text x="22" y="120" text-anchor="middle">${a}</text><text x="138" y="120" text-anchor="middle">${b}</text></svg>`;
  };
  // lines with real axes. sets: [name, colour, dash, values]
  const lines = (sets, x, { max = 100, step = 25, yn = 'Quantity', xn = 'Time', h = 250 } = {}) => {
    const W = 640,
      L = 54,
      B = h - 46,
      px = (i) => L + 16 + (i * (W - L - 44)) / (x.length - 1),
      py = (v) => 10 + ((max - v) * (B - 10)) / max;
    return `<svg class="ln" viewBox="0 0 ${W} ${h}" aria-hidden="true">${range(max / step + 1)
      .map(
        (i) =>
          `<path d="M${L} ${py(i * step)}H${W}" stroke="#ebe8f6"/><text x="${L - 8}" y="${py(i * step) + 5}" text-anchor="end">${i * step}</text>`,
      )
      .join(
        '',
      )}${x.map((t, i) => (i % Math.ceil(x.length / 7) ? '' : `<text x="${px(i)}" y="${B + 22}" text-anchor="middle">${t}</text>`)).join('')}<text x="${(W + L) / 2}" y="${h - 3}" text-anchor="middle">${xn}</text><text transform="translate(12 ${B / 2}) rotate(-90)" text-anchor="middle">${yn}</text>${sets
      .map(
        ([, c, d, v]) =>
          `<path class="l" d="M${v.map((q, i) => `${px(i)} ${py(q)}`).join('L')}" stroke="${c}" stroke-dasharray="${d}"/>`,
      )
      .join('')}</svg>`;
  };
  const lkey = (sets) =>
    `<span class="ky">${sets.map(([n, c, d]) => `<span><svg width="26" height="4" aria-hidden="true"><path d="M0 2h26" stroke="${c}" stroke-width="3" stroke-dasharray="${d}"/></svg>${n}</span>`).join('')}</span>`;
  const key = (n, c) =>
    `<span class="ky">${n.map((x, i) => `<span><i style="background:${c[i]}"></i>${x}</span>`).join('')}</span>`;
  const seg = (a, list, on) =>
    `<span class="sg">${list.map((t, i) => act(a, t, on === i ? 'on' : '', i, `aria-pressed="${on === i}"`)).join('')}</span>`;
  // a table: columns as [title, width], rows as arrays of cells; `go` makes the whole row a door
  const table = (cols, rows, go, c = '') => {
    const g = `style="grid-template-columns:${cols.map((x) => x[1]).join(' ')}"`;
    return `<div class="tb ${c}" data-k="tb" data-in><div class="tw"><div class="r h" ${g}>${cols.map((x) => `<span>${x[0]}${x[2] === 0 ? '' : ic('fil', 14)}</span>`).join('')}</div>${rows
      .map((r) => {
        const h = r.map((d) => `<span>${d}</span>`).join(''),
          [a, v] = go ? go(r) : [];
        return a ? act(a, h, 'r', v, g) : `<div class="r" ${g}>${h}</div>`;
      })
      .join('')}</div></div>`;
  };
  const under = (t, right) => `<div class="un"><h3>${t}</h3><span class="rt">${right}</span></div>`;
  const pies = (v, c) => {
    const sum = v.reduce((a, b) => a + b),
      mx = Math.max(...v);
    let a = -2.2;
    return `<svg class="pi" viewBox="0 0 300 230" aria-hidden="true">${v
      .map((x, i) => {
        if (!x) return '';
        const w = (x / sum) * Math.PI * 2,
          r = 52 + (x / mx) * 48,
          p = (t, q = r) => `${(150 + Math.cos(t) * q).toFixed(1)} ${(115 + Math.sin(t) * q).toFixed(1)}`,
          m = a + w / 2,
          d = `<g class="sl" style="transform-origin:150px 115px"><path d="M150 115L${p(a)}A${r} ${r} 0 ${w > Math.PI ? 1 : 0} 1 ${p(a + w)}Z" fill="${c[i]}"/></g><path d="M${p(m, r + 2)}L${p(m, r + 20)}" stroke="${c[i]}" stroke-width="1.5"/><text x="${150 + Math.cos(m) * (r + 32)}" y="${120 + Math.sin(m) * (r + 32)}" text-anchor="middle">${x}</text>`;
        a += w;
        return d;
      })
      .join('')}</svg>`;
  };

  const P5 = ['#5b9bd3', '#8b5fd6', '#fbc974', '#7fcbc1', '#f571b0'];
  const arcs = (v) =>
    `<svg viewBox="0 0 220 118" class="ar" aria-hidden="true">${v
      .map((x, i) => {
        const r = 100 - i * 17,
          l = Math.PI * r;
        return `<path d="M${110 - r} 110a${r} ${r} 0 01${2 * r} 0" stroke="#eeecf4"/><path class="a" d="M${110 - r} 110a${r} ${r} 0 01${2 * r} 0" stroke="${P5[i]}" stroke-dasharray="${(l * x) / 100} 999"/>`;
      })
      .join('')}</svg>`;
  // groups of bars side by side, with an axis up to `max`
  const bars = (groups, C, max) =>
    `<div class="bs sm3"><div class="ax">${[max, max / 2, 0].map((x) => `<span>${x}</span>`).join('')}</div>${groups.map(([t, v]) => `<div class="bg"><div>${v.map((x, i) => `<span style="height:${(x / max) * 92}%"><u style="height:100%;${ink(C[i])}">${x}</u></span>`).join('')}</div><em>${t}</em></div>`).join('')}</div>`;
  // a table whose columns come in groups: one heading over several numbers
  const wide = (lead, heads, subs, rows, c = '') => {
    const g = `style="grid-template-columns:${lead.map((x) => x[1]).join(' ')} repeat(${heads.length},minmax(0,1fr));--s:${subs.length}"`;
    return `<div class="tb gt ${c}" data-k="tb" data-in><div class="tw"><div class="r h" ${g}>${lead.map((x) => `<span>${x[0]}</span>`).join('')}${heads.map((h) => `<span class="fd"><b>${h}</b>${subs.map((x) => `<i>${x}</i>`).join('')}</span>`).join('')}</div>${rows
      .map(([first, cells, a, v, name]) => {
        const h =
          first.map((x) => `<span>${x}</span>`).join('') + cells.map((x) => `<span class="fd">${x}</span>`).join('');
        return a ? act(a, h, 'r', v, `${g} aria-label="${name}"`) : `<div class="r" ${g}>${h}</div>`;
      })
      .join('')}</div></div>`;
  };

  // Every report can be saved with its bookmark. It then sits on the dashboard as one number:
  // icon, title, the report it opens for all plants and for one plant, and (one plant?, state) => value, line below, class
  const line = (t, b, c) => `<span>${t}: <b>${b}</b></span>${c ? '' : '<span>Central</span>'}`;
  const KPI = {
    pva: [
      'kpva',
      'Plan vs Actual Production',
      'pva',
      'pva',
      (c) => [c ? gauge(61, '11', '0', '18') : gauge(62, '62%', '0%', '100%')],
    ],
    seq: [
      'kseq',
      'Sequence Adherence',
      'seqs',
      'seq',
      (c) => [big(c ? 61 : 85, '%'), line('Threshold', '90%', 1) + trend(0, c ? '24%' : '5%'), 'red'],
    ],
    ven: [
      'kven',
      'Vendor OTD',
      'parts',
      'parts',
      () => [big(88, '%'), line('Threshold', '85%', 1) + trend(1, '0.1%', 1)],
    ],
    inv: [
      'kinv',
      'Inventory Value',
      'mat',
      'mat',
      (c) => [big(c ? '₹125' : '₹649', ' Cr'), line('Last week', c ? '₹139 Cr' : '₹721 Cr', 1) + trend(0, '10%', 1)],
    ],
    asn: ['plan', 'ASN Report', 'asn', 'asn', (c) => [big(40, ' today'), line('Dispatched', 6, c)]],
    shift: ['plan', 'Shift-wise Report', 'shift', 'shift', (c) => [big(54, ' dropped'), line('Ready', 58, c)]],
    tat: ['plan', 'Vehicle TAT', 'tat', 'tat', (c) => [big(perDay(-1), ' a day'), line('Under 4 hrs', perDay(0), c)]],
    gen: [
      'asm',
      'Part Genealogy',
      'gen',
      'gen',
      (c, s) => {
        const v = [...LATE, ...FINE].find((v) => v[0] === s.kvc) || LATE[0];
        return [
          big('ST ' + here(v)),
          `<span>${v[0]}</span>${here(v) === 12 ? '<b class="td bad">1 scan missing</b>' : ''}`,
        ];
      },
    ],
    parts: [
      'sup',
      'Part Shortage',
      'parts',
      'parts',
      (c) => [big(shortIn(1), ' today'), line('Next 9 days', shortIn(9), c), 'red'],
    ],
    short: [
      'sup',
      'Part Shortage Summary',
      'short',
      'short',
      (c) => [big(18, ' VCs'), line('Planned today', 62, c), 'red'],
    ],
    fcst: [
      'sup',
      'Material Forecasting',
      'fcst',
      'fcst',
      (c) => [big(shortIn(8), ' parts'), line('Will run short', 'in 8 days', c)],
    ],
    cov: [
      'sup',
      'Coverage',
      'covs',
      'cov',
      (c) => {
        const a = c ? sum(LIVE[1]) : sum(LIVE.flat()),
          b = sum(ALL) * (c ? 1 : 5);
        return [big(part(a, b), '%'), line('Stations live', `${a} of ${b}`, 1)];
      },
    ],
    ado: [
      'sup',
      'Adoption',
      'adop',
      'ado',
      (c) => {
        const a = c ? sum(USED[1]) : sum(USED.flat()),
          b = c ? sum(LIVE[1]) : sum(LIVE.flat());
        return [big(part(a, b), '%'), line('In use', `${a} of ${b}`, 1)];
      },
    ],
  };
  const HOME = ['pva', 'seq', 'ven', 'inv'];
  // the numbers on both dashboards. While editing they are cards to move or delete, not doors
  const cards = (s, c, n) =>
    `${s.edit ? `<div class="edh"><p><b>Editing the dashboard.</b> ${n ? 'Hold a card, then drag it.' : 'Drag a card anywhere.'} The others make room.</p>${act('reset', 'Reset', 'sc')}${act('edit', 'Done', 'dl')}</div>` : ''}<div class="ws${s.edit ? ' ed' : ''}">${s.kpis
      .map((k, i) => {
        const [icon, t, all, one, f] = KPI[k],
          [v, sub, o = ''] = f(c, s);
        if (!s.edit)
          return wid(
            icon,
            t,
            v,
            sub,
            k === 'gen' ? s.kvc : c ? one : all,
            o + (s.nw === k ? ' nu' : ''),
            k === 'gen' ? 'vc' : 'to',
          );
        return `<div class="w ${o}" data-q="${k}" tabindex="0" role="group" aria-label="${t}, ${i + 1} of ${s.kpis.length}. The arrow keys move it"><span class="wh"><i class="wi">${ic(icon, 26)}</i><span>${t}</span></span>${v}${sub ? `<span class="wf">${sub}</span>` : ''}${act('del', ic('x', 12), 'ex', k, `aria-label="Delete ${t}"`)}</div>`;
      })
      .join(
        '',
      )}${s.edit ? act('menu', `<b>Add a KPI</b><span>Open any report and press its ${ic('mark', 15)} bookmark</span>`, 'w add') : ''}</div>`;

  // the plant, drawn as it stands: the product's own drawing with live labels over it
  const twin = (short) => {
    const text = (l) => {
      const [x, y, z, k, ...t] = l.split(' ');
      return `<text class="${k}" x="${x}" y="${+y + z * 0.36}" font-size="${z}">${t.join(' ')}</text>`;
    };
    const door = (a, v, label, x, y, w, h, c = '') =>
      `<g data-a="${a}" data-v="${v}" role="button" tabindex="0" aria-label="${label}" class="dr ${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></g>`;
    return `<div class="twin ${short ? 'sh' : ''}"><img src="${IMG}plant-map.svg" alt="" /><svg viewBox="142 120 1822 923" role="group" aria-label="Plant map">${DOORS.map(([n, ...b]) => (n === 'Warehouse' ? door('to', 'mat', 'Warehouse. Open the material overview', ...b) : door('calm', n, `${n}, nothing late`, ...b))).join('')}<rect class="hotr" x="210" y="795" width="293" height="192" rx="4"/>${short ? BIG.map(([x, y, n, a, b, v]) => `<text class="t" x="${x}" y="${y}" font-size="30">${n}</text>${v ? `<text class="b" x="${a}" y="${b}" font-size="58">${v}</text>` : ''}`).join('') + '<text class="t hot" x="272" y="776" font-size="32">Paint shop</text><text class="b hot" x="262" y="936" font-size="84">7</text><text class="b hot" x="262" y="972" font-size="28">late</text>' : LABELS.map(text).join('')}<g class="warn"${short ? ' transform="translate(42 0)"' : ''}><path d="M348 748l19 33h-38z"/><path d="M348 759v10M348 773.500v2.500" stroke="#fff" stroke-width="3.500"/>${short ? '' : '<rect x="374" y="752" width="126" height="32" rx="16"/><text x="437" y="774.500" font-size="19">7 vehicles late</text>'}</g>${door('shop', '', 'Paint shop, seven vehicles late. Open', 210, 744, 293, 244, 'pt')}</svg></div>`;
  };

  const eff = (s, names, seed, title = 'Production Efficiency') => {
    const base = [
        [28, 21, 28, 34, 40, 44, 42, 49, 58, 65, 57, 45],
        [36, 34, 28, 20, 31, 36, 27, 39, 36, 32, 41, 36],
        [58, 57, 52, 44, 51, 59, 64, 86, 74, 57, 79, 77],
        [34, 28, 35, 49, 57, 49, 51, 58, 79, 65, 58, 58],
        [66, 60, 71, 67, 85, 61, 74, 81, 92, 72, 97, 94],
      ],
      shift = [0, 5, 9][s.per],
      x = [
        range(12).map((i) => `${10 + i}:00`),
        ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        range(12).map((i) => `W${i + 1}`),
      ][s.per];
    const sets = names.map((n, i) => [
      n,
      LINE_C[i],
      LINE_D[i],
      x.map((_, j) => base[(i + seed) % 5][(j + shift) % 12]),
    ]);
    return `<section class="c" data-in><div class="ch"><h3>${title}</h3>${seg('per', ['Daily', 'Weekly', 'Monthly'], s.per)}</div>${lkey(sets)}${lines(sets, x, { xn: ['Time', 'Day', 'Week'][s.per] })}</section>`;
  };

  // ---------- screens ----------
  const SC = {
    net: (s, n) => {
      const names = PLANTS.map((p) => p[0]);
      const list = `<section class="ps" data-in><h3>Plant status</h3>${[...names]
        .sort()
        .map((p) => {
          const bad = p === 'Central',
            h = `<i class="${bad ? 'bad' : 'ok'}">${bad ? '!' : '✓'}</i><b>${p}</b>${bad ? '<span>Attention</span>' : n ? '<span>No alert</span>' : ''}`;
          return bad ? act('plant', h, 'bad', p) : `<div>${h}</div>`;
        })
        .join('')}</section>`;
      return `<div class="scr nt${s.full ? ' full' : ''}${s.up ? ' up' : ''}">${top(s, n)}<main data-k="main-net" class="net"><h2 tabindex="-1" class="vh">All plants</h2><div class="mp" data-in><div class="ld" style="scale:${s.z}"><img src="${IMG}country-map.svg" alt="" />${PLANTS.map(
        ([p, , x, y]) => {
          const bad = p === 'Central',
            at = `style="left:${x / 9}%;top:${y / 7.8}%"`;
          return bad
            ? act('plant', `<b>${p}</b><i>!</i>`, 'pn bad', p, `${at} aria-label="Central plant needs attention. Open"`)
            : `<div class="pn" ${at}><b>${p}</b><i>✓</i></div>`;
        },
      ).join(
        '',
      )}</div><span class="lv big">${ic('live', 18)}${age(s)}</span><span class="tl">${n ? '' : act('zoom', ic('zin', 24), 'sq', 1, 'aria-label="Zoom in"') + act('zoom', ic('zout', 24), 'sq', -1, 'aria-label="Zoom out"')}</span>${tools(n ? 'refresh share compare full edit' : 'refresh full share compare gear edit', s)}</div>${list}<div class="kk" data-k="kk"><button type="button" class="hn" data-a="up" data-v="" aria-label="${s.up ? 'Lower' : 'Raise'} the numbers">${ic('up', 20)}</button>${n && s.up && !s.edit ? act('edit', ic('edit', 18) + 'Edit', 'sc ed1') : ''}${cards(s, 0, n)}${eff(s, names, 0)}</div></main>${over(s, n)}</div>`;
    },
    plant: (s, n) => {
      if (s.full && !n) return wall(s);
      const kpis = `${cards(s, 1, n)}${eff(s, ['Shop 1', 'Shop 2', 'Shop 3', 'Shop 4', 'Shop 5'], 1)}`;
      return page(
        s,
        n,
        n ? 'Plant flow diagram' : 'Central Dashboard',
        tools('refresh share compare gear full edit', s),
        `${n ? '<p class="nb">Scroll the diagram sideways for the full flow.</p>' : ''}<div class="tz" data-k="tz" data-in>${twin(n)}</div>${
          n
            ? `<div class="kk">${kpis}</div><section class="c fs"><h3>Plant flow summary</h3>${[
                ['Truck parking', '24 trucks'],
                ['Warehouse', '1,000 tickets'],
                ['BIW', '60 WIP'],
                ['Paint shop', '200 WIP, 7 late', 1],
                ['Cab', '14 WIP'],
                ['Gearbox', '11 WIP'],
                ['Frame', '9 WIP'],
                ['Rear axle', '12 WIP'],
                ['Front axle', '13 WIP'],
                ['Engine', '10 WIP'],
                ['Chassis line', '12 WIP'],
                ['Yard', '5,000 parked'],
              ]
                .map(([a, b, h]) => `<div${h ? ' class="hot"' : ''}><span>${a}</span><b>${b}</b></div>`)
                .join('')}</section>`
            : `${act('side', ic('rt', 18), 'sd' + (s.side ? ' op' : ''), '', `aria-expanded="${!!s.side}" aria-label="${s.side ? 'Hide' : 'Show'} the plant numbers"`)}${s.side ? `<aside class="dw" data-k="dw" aria-label="Plant numbers">${kpis}</aside>` : ''}`
        }`,
        'pl',
      );
    },
    seq: (s, n) => {
      const late = s.f || s.c,
        r = (late ? LATE : [...LATE, ...FINE]).filter((v) => !s.c || v[4 + s.ag] === s.c),
        L = s.ag ? AGENCY : REASON,
        C = s.ag ? AGENCY_C : REASON_C,
        cnt = L.map((x) => LATE.filter((v) => v[4 + s.ag] === x).length);
      const sets = [
        ['L1', '#6fd195', '', [96, 95, 96, 95, 96, 96, 95]],
        ['L2', '#f59a2c', '', [92, 90, 84, 74, 66, 61, 61]],
        ['L3', '#ff7ae0', '', [93, 92, 92, 93, 91, 92, 92]],
        ['L4', '#8f8aff', '', [98, 98, 97, 98, 98, 97, 98]],
      ];
      const card = (t, v, u, c, k) =>
        k
          ? act(
              'late',
              `<span>${t}</span>${big(v, u)}<em>${s.f ? 'Showing 7 vehicles' : 'See 7 vehicles'}</em>`,
              `kc ${c}${s.f ? ' on' : ''}`,
              '',
              `aria-pressed="${!!s.f}"`,
            )
          : `<div class="kc ${c}"><span>${t}</span>${big(v, u)}</div>`;
      const body = n
        ? `<div class="vcs">${r.map((v, i) => act('vc', `<b>${i + 1}. ${v[0]}</b><small>${v[5] ? v[2] + ' → ' + v[3] : v[2]}</small><span>${v[1]}</span><em class="${v[5] ? '' : 'ok'}">${v[4]}</em>`, 'vcc', v[0])).join('')}</div>`
        : table(
            [
              ['Sr.', '60px', 0],
              ['VC No.', '1fr'],
              ['VC Description', '1.2fr'],
              ['Planned', '.8fr'],
              ['Expected', '.8fr'],
              ['Reason', '1.6fr'],
              ['Agency', '1fr'],
            ],
            r.map((v, i) => [
              String(i + 1).padStart(2, '0'),
              `<b>${v[0]}</b>`,
              v[1],
              v[2],
              v[3],
              v[5]
                ? `<i class="dot" style="background:${REASON_C[REASON.indexOf(v[4])]}"></i>${v[4]}`
                : `<i class="tick">✓</i>${v[4]}`,
              v[5],
            ]),
            (r) => ['vc', r[1].replace(/<\/?b>/g, '')],
            'seqt',
          );
      return page(
        s,
        n,
        'Sequence Adherence',
        `${tools('refresh share compare full', s)}${date()}${pick('Chassis')}${pick('Paint')}${pick('All lines', 'off')}${mark(s)}`,
        `<div class="g3"><div class="k4">${card('Adherence', 61, '%', 'red', 1)}${card('Planned', 18)}${card('In sequence', 11)}${card('Out of sequence', 7)}</div><section class="c" data-in><div class="ch"><h3>Non-Seq. Adherence Contributors</h3>${seg('ag', ['Reason', 'Agency'], s.ag)}</div><div class="pw2">${pies(cnt, C)}<div class="lg">${L.map((x, i) => (cnt[i] ? act('cause', `<i style="background:${C[i]}"></i>${x}<b>${cnt[i]}</b>`, s.c === x ? 'on' : '', x, `aria-pressed="${s.c === x}"`) : `<span><i style="background:${C[i]}"></i>${x}<b>0</b></span>`)).join('')}</div></div></section><section class="c" data-in><div class="ch"><h3>Sequence Adherence</h3>${key(
          ['L1', 'L2', 'L3', 'L4'],
          sets.map((x) => x[1]),
        )}</div>${lines(
          sets,
          ['06', '07', '08', '09', '10', '11', '12'].map((x) => x + ':00'),
          { yn: 'Percent', h: n ? 330 : 420 },
        )}</section></div>${under(late ? `VC Summary: ${r.length} ${r.length > 1 ? 'vehicles' : 'vehicle'} out of sequence${s.c ? `, ${s.c}` : ''}` : 'VC Summary: all 18 planned', load(r.length + ' vehicles'))}${body}`,
      );
    },
    gen: (s, n) => {
      const v = [...LATE, ...FINE].find((v) => v[0] === s.vc),
        gap = v[4] === 'Material Shortage',
        now = here(v),
        // the clock on every screen is 10:42, so anything later hasn’t happened yet
        at = (m) => {
          const t = v[2].slice(0, 2) * 60 + +v[2].slice(3) + m;
          return t > 642
            ? 'Waiting'
            : `24 Jul, ${String((t / 60) | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
        },
        st = s.st || (gap ? 9 : 6);
      const info = [
        ['VIN', 'KST0' + v[0].slice(3) + 'S2B0'],
        ['VC No', v[0]],
        ['VC Description', v[1]],
        ['ASN', 'L2-02-08' + (LATE.includes(v) ? 60 + LATE.indexOf(v) : 43 + (v[0].slice(3) - 1016) / 2)],
        ['Drop', at(0)],
        ['Roll', at(230)],
        ['Take in', at(14)],
        ['Take out', at(182)],
      ];
      const node = (i) => {
        const c = gap && i === 11 ? 'no' : i < now ? 'dn' : i === now ? 'nw' : '';
        return `<li>${act('st', `<i></i><span>${i}</span>`, c + (st === i ? ' on' : ''), i, `aria-pressed="${st === i}" aria-label="Station ${i}, ${c === 'no' ? 'no scan' : c === 'dn' ? 'scanned' : c === 'nw' ? 'the vehicle is here' : 'to come'}"${c ? '' : ' disabled'}`)}</li>`;
      };
      const rows =
        gap && st === 11
          ? [
              ['7731-0042', 'Clear-coat, 5 l', 'Paint', '1', 'Batch 7731', '<em class="bad">! No scan</em>'],
              ['7731-0050', 'Hardener, 1 l', 'Paint', '1', 'Batch 7731', '<em class="bad">! No scan</em>'],
              ['0980-2217', 'Masking kit', 'Paint', '2', '0980221704', '<em class="ok">✓ Scanned</em>'],
            ]
          : [
              ['1108-0061', 'Long member, left', 'Frame', '1', `4329${600 + st}01`, '<em class="ok">✓ Scanned</em>'],
              ['1108-0062', 'Long member, right', 'Frame', '1', `4329${600 + st}02`, '<em class="ok">✓ Scanned</em>'],
              ['2260-0914', 'Brake sensor wire', 'Brakes', '2', `4329${600 + st}03`, '<em class="ok">✓ Scanned</em>'],
              ['3301-7720', 'Drive head', 'Axle', '1', `4329${600 + st}04`, '<em class="ok">✓ Scanned</em>'],
              ['4410-0036', 'Cab mount', 'Cab', '4', `4329${600 + st}05`, '<em class="ok">✓ Scanned</em>'],
            ];
      return page(
        s,
        n,
        'Part Genealogy',
        `${tools('refresh crop share compare full', s)}${pick(v[0], '', 'Pick a vehicle from Sequence Adherence')}${pick('Chassis')}${mark(s)}`,
        `<section class="c ge" data-in><dl>${(n ? [info[1], info[2], info[4], info[5]] : info).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="gl"><img src="${IMG}truck.svg" alt="" />${act('strip', ic('rt', 14), 'sp', -1, 'aria-label="Earlier stations"')}<div class="rs" data-k="rs"><div class="bk"><span>ST 01<b>ST 05</b></span><span>ST 06<b>ST 10</b></span><span>ST 11<b>ST 18</b></span><span>ST 19<b>ST 25</b></span></div><ol>${range(
          25,
        )
          .map((i) => node(i + 1))
          .join(
            '',
          )}</ol></div>${act('strip', ic('rt', 14), 'sp', 1, 'aria-label="Later stations"')}</div><p class="lgd"><i class="dn"></i>Scanned<i class="no"></i>No scan<i class="nw"></i>Here now<i></i>To come</p></section>${under(`Station report: ST ${String(st).padStart(2, '0')}`, `${gap && st === 11 ? act('to', 'See the shortage', 'sc', 'parts') : ''}${load('the station report')}`)}${gap && st === 11 ? '<p class="nt2" data-in><b>The scan was skipped, so nobody saw that the part was missing.</b> Batch 7731 is still in the vendor yard, bay 3. Three more vehicles are waiting for it.</p>' : gap ? '<p class="nt2 q" data-in>Every filled dot is a scan. Tap the hollow one to see what is missing.</p>' : ''}${table(
          [
            ['Part No', '1fr'],
            ['Part Description', '1.5fr'],
            ['Part Family', '1fr'],
            ['Quantity', '.8fr'],
            ['Barcode Number', '1.2fr'],
            ['Status', '1fr'],
          ],
          rows,
        )}`,
      );
    },
    pva: (s, n) => {
      const m = s.met,
        D = PVA[m];
      const card = (k) => {
        const h = `<span class="wh"><i class="wi">${ic('lorry', 24)}</i><span>${k}</span></span><strong>${total(k)}</strong>`;
        return k === 'Plan'
          ? `<div class="kc">${h}</div>`
          : act('met', h, 'kc' + (m === k ? ' on' : ''), k, `aria-pressed="${m === k}"`);
      };
      // one row per plant, adding up to the four cards; the biggest gap comes first
      const rows = PLANTS.map(([p], i) => [p, ...Object.values(PVA).map((d) => d.reduce((a, h) => a + h[i], 0))]).sort(
        (a, b) => b[1] - b[2] - (a[1] - a[2]),
      );
      return page(
        s,
        n,
        'Plan vs Actual',
        `${tools('refresh crop share compare full', s)}${date()}${mark(s)}`,
        `<div class="g2"><div class="k4">${Object.keys(PVA).map(card).join('')}</div><section class="c" data-in><div class="ch"><h3>Plan \\ ${m}</h3>${key(['Plan', m], ['#7168ff', PVA_C[m]])}</div><div class="bs" data-k="bs"><div class="ax">${[8, 6, 4, 2, 0].map((x) => `<span>${x}</span>`).join('')}</div>${HOURS.map((t, h) => `<div class="bg"><div>${PVA.Plan[h].map((p, i) => `<span class="${i === 1 ? 'hot' : ''}" style="height:${p * 11.5}%"><small>${CODE[i]}<br>${p}</small><u style="height:${(D[h][i] / p) * 100}%;${ink(PVA_C[m])}">${D[h][i] || ''}</u></span>`).join('')}</div><em>${t}</em></div>`).join('')}</div></section></div>${under('Summary by plant', load('the plan by plant'))}${table(
          [
            ['Sr.', '60px', 0],
            ['Plant', '1.4fr'],
            ['Plan', '1fr'],
            ['Dropped', '1fr'],
            ['Roll', '1fr'],
            ['SFLT', '1fr'],
            ['Not dropped yet', '1.2fr'],
          ],
          rows.map((r, i) => [String(i + 1).padStart(2, '0'), `<b>${r[0]}</b>`, ...r.slice(1), r[1] - r[2]]),
          (r) => (/Central/.test(r[1]) ? ['plant', 'Central'] : []),
          'sml',
        )}`,
      );
    },
    short: (s, n) => {
      const d = [
          ['Today', 62, 44],
          ['Yesterday', 58, 46],
          ['22 Jul', 64, 52],
          ['21 Jul', 62, 49],
        ],
        C = ['#a5a1ff', '#6fd195', '#ffae4c'];
      const card = (t, v, c = '') => `<div class="kc ${c}"><span>${t}</span><strong>${v}</strong></div>`;
      const rows = LATE.map((v, i) => [
        String(i + 1).padStart(2, '0'),
        `<b>${v[0]}</b>`,
        v[1],
        '24/07/2024',
        `L2-02-08${60 + i}`,
        'Dropped',
        tag(v[4] === 'Material Shortage' ? 'bad' : 'ok', v[4] === 'Material Shortage' ? 'Not cleared' : 'Cleared'),
      ]);
      return page(
        s,
        n,
        'Part Shortage Summary',
        `${tools('refresh full', s)}${date('21/07/2024 - 24/07/2024')}${pick('Chassis')}${pick('L2')}${mark(s)}`,
        `<div class="g2"><div class="k4">${card('Total plan, four days', 246)}${card('VCs planned today', 62)}${card('VCs cleared', 44)}${card('VCs with material shortage', 18, 'red')}</div><section class="c" data-in><div class="ch"><h3>VC status</h3>${key(['Planned', 'Cleared', 'Material shortage'], C)}</div><div class="bs wf2" data-k="bs"><div class="ax">${[80, 60, 40, 20, 0].map((x) => `<span>${x}</span>`).join('')}</div>${d.map(([t, p, c]) => `<div class="bg"><div><span style="height:${p * 1.15}%"><u style="height:100%;${ink(C[0])}">${p}</u></span><span style="height:${p * 1.15}%"><u style="height:${(c / p) * 100}%;top:0;${ink(C[1])}">${c}</u></span><span style="height:${p * 1.15}%"><u style="height:${((p - c) / p) * 100}%;${ink(C[2])}">${p - c}</u></span></div><em>${t}</em></div>`).join('')}</div></section></div>${under('VC Details', load('the VC details'))}${table(
          [
            ['Sr.', '60px', 0],
            ['VC No.', '1fr'],
            ['VC Description', '1.2fr'],
            ['Planned', '1fr'],
            ['ASN No.', '1fr'],
            ['Actual Status', '1.1fr'],
            ['Material Status', '1.1fr'],
          ],
          rows,
          (r) => (/Not/.test(r[6]) ? ['to', 'parts'] : []),
        )}`,
      );
    },
    parts: (s, n) =>
      page(
        s,
        n,
        'Part Shortage',
        `${pick('All VCs')}${pick('Paint and Cab')}${date('24/07/2024 - 01/08/2024')}${load('the shortage list')}${mark(s)}`,
        `<div class="tb hm" data-k="tb" data-in><div class="tw"><div class="r h"><span>Part No${ic('fil', 14)}</span><span>Part Description${ic('fil', 14)}</span><span>Part Family${ic('fil', 14)}</span><span>VCs</span><span>L1</span><span>L2</span><span>L3</span>${DAYS.map(
          (d, i) =>
            `<span class="dy${i ? '' : ' on'}">${d
              .split(' ')
              .map((x) => `<b>${x}</b>`)
              .join('')}</span>`,
        ).join('')}</div>${PARTS.map((p, i) => {
          const h = `<span>${p[0]}</span><span><b>${p[1]}</b></span><span>${p[2]}</span><span>${p[3]}</span>${p[4]
            .split(' ')
            .map((x) => `<span>${x}</span>`)
            .join('')}${p[5]
            .split(' ')
            .map((x) => `<span class="cl ${x >= 0 ? 'ok' : x > -20 ? 'warn' : 'bad'}">${x.replace('-', '−')}</span>`)
            .join('')}`;
          return i
            ? `<div class="r">${h}</div>`
            : act(
                'vc',
                h,
                'r',
                'VC 1042',
                'aria-label="Clear-coat is four short today. Open the first vehicle waiting for it"',
              );
        }).join(
          '',
        )}</div></div><p class="lgd"><i class="cl ok"></i>Enough<i class="cl warn"></i>Up to 19 short<i class="cl bad"></i>20 or more short</p>`,
        'ht',
      ),
    asn: (s, n) => {
      const card = (t, v) =>
        `<div class="kc"><span class="wh"><i class="wi">${ic('lorry', 24)}</i><span>${t}</span></span><strong>${v}</strong></div>`;
      return page(
        s,
        n,
        'ASN Report',
        `${tools('refresh full', s)}${date()}${pick('Roll')}${pick('L2')}${mark(s)}`,
        `<div class="k6" data-in>${[
          ['ASN count', 40],
          ['Ready for drop', 12],
          ['Dropped', 8],
          ['Rolled out', 12],
          ['Dispatched', 6],
          ['Lined out', 2],
        ]
          .map((x) => card(...x))
          .join(
            '',
          )}</div>${under('VC Summary', `<span class="cd">${['P', 'RD', 'LO', 'D', 'RO', 'DS'].map((k) => `<span><b>${k}</b> ${STATE[k]}</span>`).join('')}</span>${load('the ASN list')}`)}${table(
          [
            ['Sr.', '60px', 0],
            ['ASN No', '.7fr'],
            ['Description', '1fr'],
            ['Shift', '.6fr'],
            ['Drop Time', '.8fr'],
            ['Chassis', '1.1fr'],
            ['Aggregates', '390px'],
          ],
          ASN.map((r, i) => [
            String(i + 1).padStart(2, '0'),
            `<b>${r[0]}</b>`,
            r[1],
            'A',
            r[2],
            `<i class="dot ${r[3]}"></i>${STATE[r[3]]}`,
            chain(r[4].split(' ')),
          ]),
          (r) => (/086/.test(r[1]) ? ['vc', LATE[+r[1].slice(5, 7) % 60][0]] : []),
          'cht',
        )}`,
      );
    },
    mat: (s, n) => {
      const T = ['Overstock', 'Understock'],
        t = T[s.tab];
      const lvl = (k, p, q) =>
        `<div class="w" data-in><span class="wh"><span>${k}</span>${ic('dots', 5)}</span>${big(p, '%')}<span class="br"><i style="width:${p}%"></i></span><span class="wf"><span>Total parts: <b>${q}</b></span></span></div>`;
      const plan = [17.5, 18, 15.5, 16.4, 14.2, 15.4, 16, 15.8, 15, 14.2, 16.8, 18.2, 14.6],
        cov = [11.5, 15, 14.4, 11, 9.2, 10.6, 11.2, 12.8, 12.4, 10.8, 11.4, 13.6, 14.4];
      const area = (v, c, id) => {
        const p = v.map((y, i) => `${46 + i * 32} ${150 - y * 7}`);
        return `<path d="M${p.join('L')}V150H46Z" fill="url(#${id})"/><path class="l" d="M${p.join('L')}" stroke="${c}"/>`;
      };
      return page(
        s,
        n,
        'Material Overview',
        `${tools('refresh crop share compare full', s)}${date('24/07/2024')}${pick('Part Family')}${mark(s)}`,
        `<div class="mo"><section class="c" data-in><h3>Planned vs Actual Inventory</h3>${big('90', '%')}<p>Planned inventory: <b>16,000</b></p>${key(['Plan', 'Coverage'], ['#8f8aff', '#e5a50f'])}<svg class="ln" viewBox="0 0 440 176" aria-hidden="true"><defs><linearGradient id="ga" x2="0" y2="1"><stop stop-color="#a5a1ff"/><stop offset="1" stop-color="#a5a1ff22"/></linearGradient><linearGradient id="gb" x2="0" y2="1"><stop stop-color="#fbd34d"/><stop offset="1" stop-color="#fff6d5"/></linearGradient></defs>${[
          ['20k', 14],
          ['10k', 84],
          ['0', 154],
        ]
          .map(([a, y]) => `<text x="36" y="${y}" text-anchor="end">${a}</text>`)
          .join(
            '',
          )}${area(plan, '#8f8aff', 'ga')}${area(cov, '#e5a50f', 'gb')}${['4 Jul', '10 Jul', '16 Jul', '22 Jul'].map((x, i) => `<text x="${80 + i * 104}" y="172" text-anchor="middle">${x}</text>`).join('')}</svg></section><div class="ws">${wid('', 'Goods in transit', big('120'), '')}${lvl('Warehouse', 28, '4,200')}${lvl('Line side', 29, '4,400')}${wid('', 'In-plant transit', big('40'), '')}${lvl('Supermarket', 32, '4,800')}${lvl('Kitting', 11, '1,600')}</div></div><div class="un"><span class="tabs">${T.map((x, i) => act('tab', `${x}<b>${[23, 12][i]}</b>`, s.tab === i ? 'on' : '', i, `aria-pressed="${s.tab === i}"`)).join('')}</span><span class="rt">${load('the stock list')}</span></div>${table(
          [
            ['Part No', '1fr'],
            ['Part Description', '1.4fr'],
            ['Vendor ID', '.9fr'],
            ['Storage Name', '1fr'],
            ['Quantity', '.8fr'],
            ['Inventory Value', '1fr'],
          ],
          STOCK[t].map((r) => [...r]),
          (r) => (r[0] === '7731-0042' ? ['to', 'parts'] : []),
        )}`,
      );
    },
    cov: (s, n) => {
      const C9 = ['#7b50f3', '#ffad49', '#259ee0', '#1d966f', '#d100a3', '#83a511', '#006fd6', '#00509d', '#8f5b4a'];
      const two = (v, c) =>
        `<div class="bs sm"><div class="bg"><div>${v.map(([a, b], i) => `<span style="height:${b}%;background:${c}38"><u style="height:${(a / b) * 100}%;${ink(c)}">${a}</u><small class="z">${CODE[i]}</small></span>`).join('')}</div></div></div>`;
      return page(
        s,
        n,
        'Coverage Report',
        `${tools('refresh crop share compare full', s)}${date()}${pick('Chassis')}${pick('All shops')}${pick('All lines', 'off')}${mark(s)}`,
        `<div class="cv"><section class="c" data-in><h3>Vendors live</h3>${two(
          VENDORS[1].map((x, i) => [x, VENDORS[2][i]]),
          '#7b50f3',
        )}</section><section class="c arcs" data-in><div><h3>Warehouse to supermarket</h3>${arcs([86, 58, 74, 80, 66])}</div><div><h3>Supermarket to line side</h3>${arcs([90, 52, 70, 76, 62])}</div>${key(
          PLANTS.map((p) => p[0]),
          P5,
        )}</section><section class="c" data-in><h3>Parts scanned</h3>${two(
          [
            [72, 94],
            [58, 90],
            [66, 88],
            [44, 58],
            [54, 70],
          ],
          '#e39a1f',
        )}</section></div><section class="c rd" data-in><div class="ch"><h3>Plant-wise shop readiness</h3>${key(SHOPS, C9)}</div><div class="bs" data-k="bs"><div class="ax">${[8, 6, 4, 2, 0].map((x) => `<span>${x}</span>`).join('')}</div>${PLANTS.map(
          (p, k) =>
            `<div class="bg"><div>${LIVE[k]
              .map(
                (l, i) =>
                  `<span style="height:${ALL[i] * 11.5}%;background:${C9[i]}33"><u style="height:${(l / ALL[i]) * 100}%;${ink(C9[i])}">${l || ''}</u></span>`,
              )
              .join('')}</div><em class="${k === 1 ? 'hot' : ''}">${p[0]}</em></div>`,
        ).join('')}</div></section>`,
      );
    },
    ado: (s, n) => {
      const sh = SHOPS.map((t, i) => [t, LIVE[1][i], ALL[i] - LIVE[1][i]]),
        C = ['#4a90e4', '#ffc562', '#857dff'],
        L = ['In use', 'Live', 'Total'];
      const ring = (t, a, b, p) =>
        `<section class="c rg" data-in><div><h3>${t}</h3>${big(a)}<p>Total: ${b} stores</p></div><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" stroke="#f0f0f4"/><circle class="a" cx="60" cy="60" r="50" stroke="#02a9c4" stroke-dasharray="${p * 3.1416} 999" transform="rotate(-90 60 60)"/><text x="60" y="69" text-anchor="middle">${p}%</text></svg></section>`;
      const graph = `<div class="cv ad"><section class="c" data-in><div class="ch"><h3>Vendors count</h3>${key(L, C)}</div>${bars([['Vendors', VENDORS.map((v) => v[1])]], C, 100)}</section><div class="st">${ring('Warehouse to supermarket', 5, 8, 63)}${ring('Supermarket to line side', 4, 7, 57)}</div><section class="c" data-in><div class="ch"><h3>Parts count</h3>${key(L, C)}</div>${bars(
        [
          ['To supermarket', [268, 327, 449]],
          ['To line side', [241, 302, 418]],
        ],
        C,
        500,
      )}</section></div><section class="c rd" data-in><div class="ch"><h3>Shop readiness, Central</h3>${key(['Live', 'Not live yet'], ['#0596ae', '#66c0cf'])}</div><div class="bs one" data-k="bs"><div class="ax">${[8, 6, 4, 2, 0].map((x) => `<span>${x}</span>`).join('')}</div>${sh.map(([t, a, b]) => `<div class="bg"><div><span style="height:${(a + b) * 11.5}%;background:#66c0cf"><small class="in">${b}</small><u style="height:${(a / (a + b)) * 100}%;${ink('#0596ae')}">${a}</u></span></div><em>${t}</em></div>`).join('')}</div></section>`;
      return page(
        s,
        n,
        'Coverage and Adoption',
        `${seg('tv', ['Graphical', 'Tabular'], s.tv)}${tools('refresh full', s)}${mark(s)}`,
        s.tv
          ? table(
              [
                ['Shop', '1.2fr'],
                ['Live', '1fr'],
                ['Not live yet', '1fr'],
                ['Total', '1fr'],
                ['Ready', '1fr'],
              ],
              sh.map(([t, a, b]) => [`<b>${t}</b>`, a, b, a + b, Math.round((a / (a + b)) * 100) + '%']),
            )
          : graph,
      );
    },
    seqs: (s, n) => {
      const P = [
        [92, 1],
        [61, -24],
        [91, -1],
        [91, 1],
        [90, -2],
      ];
      return page(
        s,
        n,
        'Sequence Adherence',
        `${tools('refresh full', s)}${date()}${mark(s)}`,
        `<div class="g5">${PLANTS.map(([p], i) => {
          const [v, t] = P[i],
            h = `<h3>${p}</h3>${gauge(v, v + '%', '0%', '100%', P5[i])}<span class="wf"><span>Threshold: <b>90%</b></span>${trend(t > 0, Math.abs(t) + '%', t > 0)}</span>`;
          return p === 'Central'
            ? act('to', h, 'c gz red', 'seq', 'data-in aria-label="Central, 61%, under the threshold. Open its report"')
            : `<section class="c gz" data-in>${h}</section>`;
        }).join('')}</div>`,
      );
    },
    covs: (s, n) =>
      page(
        s,
        n,
        'All Plants Coverage',
        `${tools('refresh full', s)}${mark(s)}`,
        `<div class="g5">${PLANTS.map(([p], i) => {
          const v = part(sum(LIVE[i]), sum(ALL));
          return act(
            'to',
            `<i class="cg" style="--c:${['#8676ff', '#a53860', '#fa9500', '#15616d', '#134074'][i]};--p:${v}%"><b>${v}%</b></i><h3>${p} readiness</h3>`,
            'c gz',
            'cov',
            `data-in aria-label="${p} is ${v}% ready. Open the Coverage Report"`,
          );
        }).join('')}</div>`,
      ),
    adop: (s, n) => {
      const names = PLANTS.map((p) => p[0]),
        tint = (p) => (p < 30 ? '#ffe699' : p < 70 ? '#b4c6e7' : p < 90 ? '#a9d08e' : '#70ad47'),
        cells = ([use, live]) =>
          live.map((l, i) => {
            const p = l ? part(use[i], l) : 0;
            return `<i>${use[i]}</i><i>${l}</i>${l ? `<i class="pc" style="background:${tint(p)}">${p}%</i>` : '<i>None</i>'}`;
          });
      const group = (t, o) => Object.entries(o).map(([k, v], i) => [[i ? '' : `<b>${t}</b>`, k], cells(v)]);
      const col = (a, i) => a.map((r) => r[i]);
      return page(
        s,
        n,
        'Adoption Report',
        `${tools('refresh full pen', s)}${date()}${load('the adoption report')}${mark(s)}`,
        `<div class="cv ap"><section class="c" data-in><div class="ch"><h3>Vendors count</h3>${key(['In use', 'Live'], ['#7d54f0', '#e1d6fd'])}</div>${bars(
          names.map((p, i) => [p, [VENDORS[0][i], VENDORS[1][i]]]),
          ['#7d54f0', '#e1d6fd'],
          80,
        )}</section><section class="c arcs one1" data-in><h3>Live stations in use</h3>${arcs(names.map((_, i) => part(sum(USED[i]), sum(LIVE[i]))))}${key(
          names.map((p, i) => `${p} ${part(sum(USED[i]), sum(LIVE[i]))}%`),
          P5,
        )}</section><section class="c" data-in><div class="ch"><h3>Average replenishment parts</h3>${key(['To supermarket', 'To line side'], ['#7d54f0', '#fbc974'])}</div>${bars(
          names.map((p, i) => [p, Object.values(MOVED).map((v) => v[0][i])]),
          ['#7d54f0', '#fbc974'],
          400,
        )}</section></div>${under(
          'Every area, by plant',
          `<span class="ky">${[
            ['Under 30%', 0],
            ['30 to 69%', 30],
            ['70 to 89%', 70],
            ['90% and over', 90],
          ]
            .map(([t, p]) => `<span><i style="background:${tint(p)}"></i>${t}</span>`)
            .join('')}</span>`,
        )}${wide(
          [
            ['Area', '112px'],
            ['Criteria', '216px'],
          ],
          names,
          ['In use', 'Live', 'Share'],
          [
            ...group('Vendors', VEND),
            ...group('Parts moved', MOVED),
            ...group('Shops', Object.fromEntries(SHOPS.map((t, i) => [t, [col(USED, i), col(LIVE, i)]]))),
          ],
        )}`,
      );
    },
    fcst: (s, n) =>
      page(
        s,
        n,
        'Material Forecasting',
        `${tools('refresh full pen', s)}${date('24/07/2024 - 31/07/2024')}${pick('Part Family')}${load('the forecast')}${mark(s)}`,
        `${wide(
          [
            ['Part No', '88px'],
            ['Part Description', '154px'],
          ],
          DAYS.slice(0, 8),
          ['Avl', 'Fcst'],
          PARTS.map((p, k) => {
            const need = sum(p[4].split(' ').map(Number));
            // the forecast moves a little every day. What is available follows from the balance on the Part Shortage report
            const cells = p[5]
              .split(' ')
              .slice(0, 8)
              .map((b, d) => {
                const f = need + [0, 1, -1, 2, 0, -2, 1, 0][d],
                  a = Math.max(0, f + +b);
                return `<i class="cl ${a < f ? 'bad' : 'ok'}">${a}</i><i class="fc">${f}</i>`;
              });
            return [
              [p[0], `<b>${p[1]}</b>`],
              cells,
              ...(k ? [] : ['to', 'parts', 'Clear-coat runs short today. Open the Part Shortage report']),
            ];
          }),
          'fo',
        )}<p class="lgd"><i class="cl ok"></i>Covers the forecast<i class="cl bad"></i>Will run short<i class="fc"></i>Forecast need</p>`,
        'ht',
      ),
    shift: (s, n) => {
      const L = ['L1', 'L2', 'L3', 'L4'],
        K = Object.keys(SHIFT_C),
        R = 62,
        ring = 2 * Math.PI * R;
      const donut = ([t, v]) => {
        const all = sum(v.flat());
        let a = 0;
        const out = v.map((row, i) => {
          const from = a,
            seg = row
              .map((x, j) => {
                const l = (x / all) * ring,
                  d = `<circle class="a" cx="130" cy="106" r="${R}" stroke="${SHIFT_C[K[i]][j]}" stroke-dasharray="${l - 1.5} 999" stroke-dashoffset="${-a}"/>`;
                a += l;
                return d;
              })
              .join(''),
            m = ((from + a) / 2 / ring) * Math.PI * 2 - Math.PI / 2;
          return [
            seg,
            `<text x="${130 + Math.cos(m) * 98}" y="${111 + Math.sin(m) * 92}" text-anchor="middle">${K[i]}: ${sum(row)}</text>`,
          ];
        });
        return `<div><h3>${t}</h3><svg class="do" viewBox="0 0 260 212" role="img" aria-label="${t}: ${all}. ${v.map((r, i) => `Shift ${K[i]} ${sum(r)}`).join(', ')}"><g transform="rotate(-90 130 106)">${out.map((o) => o[0]).join('')}</g>${out.map((o) => o[1]).join('')}<text x="130" y="98" text-anchor="middle">Total</text><text x="130" y="126" text-anchor="middle" class="gn">${all}</text></svg></div>`;
      };
      const row = (first, f) => [
        [first],
        Object.values(SHIFT).map((v) => {
          const c = v.map(f);
          return [...c, `<b>${sum(c)}</b>`].map((x) => `<i>${x}</i>`).join('');
        }),
      ];
      return page(
        s,
        n,
        'Shift-wise Report',
        `${tools('refresh full', s)}${date('23/07/2024 - 23/07/2024')}${pick('Chassis')}${load('the shift report')}${mark(s)}`,
        `<section class="c sh4" data-in><div class="ch"><h3>Drops by shift and line</h3><span class="ky">${K.map((k) => `<span>Shift ${k}${SHIFT_C[k].map((c, i) => `<i style="background:${c}" title="${L[i]}"></i>`).join('')}</span>`).join('')}<span>Darkest is L1, lightest is L4</span></span></div><div class="d4">${Object.entries(SHIFT).map(donut).join('')}</div></section>${under('Line Summary', '')}${wide(
          [['Line', '110px']],
          Object.keys(SHIFT),
          [...K, 'Total'],
          [...L.map((l, j) => row(`<b>${l}</b>`, (r) => r[j])), row('<b>Grand total</b>', sum)],
        )}`,
      );
    },
    tat: (s, n) => {
      const H = 92 / 120, // the axis ends at 120, at 92% of the height
        u = (v, from, c) => `<u style="bottom:${from * H}%;height:${v * H}%;${ink(c)}">${v >= 8 ? v : ''}</u>`,
        ax = `<div class="ax">${[120, 90, 60, 30, 0].map((x) => `<span>${x}</span>`).join('')}</div>`,
        before = (d, i) => sum(d.slice(0, i));
      const card = (t, v) =>
        `<div class="kc"><span class="wh"><i class="wi">${ic('lorry', 24)}</i><span>${t}</span></span><strong>${v}</strong></div>`;
      const day = (i) => 15 + i + ' Jul';
      return page(
        s,
        n,
        'Vehicle TAT',
        `${tools('refresh full', s)}${date('15/07/2024 - 24/07/2024')}${mark(s)}`,
        `<div class="g2"><div class="k4">${card('Vehicles a day, on average', perDay(-1))}${range(3)
          .map((i) => card(TAT_N[i], perDay(i)))
          .join(
            '',
          )}</div><section class="c" data-in><div class="ch"><h3>Vehicles in plant</h3>${key(['Total', ...TAT_N], ['#5f5bd5', ...TAT_C])}</div><div class="bs tw2" data-k="bs">${ax}${[
          ['Today', TAT[9]],
          ['Yesterday', TAT[8]],
        ]
          .map(
            ([t, d]) =>
              `<div class="bg"><div><span>${u(sum(d), 0, '#5f5bd5')}</span>${d.map((v, i) => `<span>${u(v, before(d, i), TAT_C[i])}</span>`).join('')}</div><em>${t}</em></div>`,
          )
          .join(
            '',
          )}</div></section></div>${under('Vehicle count', seg('tv', ['Graphical', 'Tabular'], s.tv) + load('the vehicle count'))}${
          s.tv
            ? table(
                [['Date', '1fr'], ['Total', '1fr'], ...TAT_N.map((t) => [t, '1fr'])],
                TAT.map((d, i) => [`<b>${day(i)}</b>`, sum(d), ...d]).reverse(),
              )
            : `<section class="c" data-in><div class="bs tw2 t10" data-k="bs2">${ax}${TAT.map((d, k) => `<div class="bg"><div><span>${d.map((v, i) => u(v, before(d, i), TAT_C[i])).join('')}</span></div><em>${day(k)}</em></div>`).join('')}</div></section>`
        }`,
      );
    },
  };

  const chain = (st) =>
    `<span class="cn">${st.map((x, i) => `<i class="${x}" title="${CHAIN_N[i]}: ${STATE[x]}"><b>${CHAIN[i]}</b>${x}</i>`).join('')}</span>`;

  // the same plant for a screen on the wall: no menu, no filters, no tables, and type three times the size
  const wall = (s) =>
    `<div class="scr wl"><header><b>Central plant</b><span>Shift A</span><span class="lv big">${ic('live', 24)}${age(s)}</span><time>10:42</time>${act('full', ic('x', 18), 'sq', '', 'aria-label="Leave the wall view"')}</header><div class="wb"><div class="tz">${twin(1)}</div><div class="wk">${[
      ['Sequence adherence', '61', '%', 'red', 'Threshold 90%'],
      ['Trucks built', '11', '', '', 'of 18 planned so far'],
      ['Vendor OTD', '88', '%', '', 'Threshold 85%'],
    ]
      .map(
        ([t, v, u, c, f]) =>
          `<div class="${c}"><span>${t}</span><strong>${v}<small>${u}</small></strong><em>${f}</em></div>`,
      )
      .join(
        '',
      )}</div></div>${act('shop', '<svg width="44" height="40" viewBox="0 0 44 40" aria-hidden="true"><path fill="#fff" d="M22 1l21 38H1z"/><path d="M22 14v12M22 30.500v4" stroke="#b01e2e" stroke-width="4"/></svg><b>Paint shop</b><span>7 vehicles late</span><span>Oldest: 3 h 05 min</span>', 'wa')}${over(s)}</div>`;

  class Kestrel extends AppBase {
    get css() {
      return SITE + 'case-studies/kestrel/prototype.css';
    }
    get title() {
      return 'Kestrel';
    }
    get base() {
      return 1440;
    }
    get order() {
      return [
        'net',
        'plant',
        'covs',
        'cov',
        'adop',
        'ado',
        'pva',
        'seqs',
        'shift',
        'tat',
        'mat',
        'fcst',
        'asn',
        'short',
        'seq',
        'parts',
        'gen',
      ];
    }
    get names() {
      return {
        net: 'all plants',
        plant: 'plant map',
        seq: 'Sequence Adherence',
        gen: 'Part Genealogy',
        pva: 'Plan vs Actual',
        short: 'Part Shortage Summary',
        parts: 'Part Shortage',
        asn: 'ASN Report',
        mat: 'Material Overview',
        cov: 'Coverage Report',
        ado: 'Coverage and Adoption',
        seqs: 'Sequence Adherence, all plants',
        covs: 'All Plants Coverage',
        adop: 'Adoption Report',
        fcst: 'Material Forecasting',
        shift: 'Shift-wise Report',
        tat: 'Vehicle TAT',
      };
    }
    get shots() {
      return {
        net: {},
        up: { up: 1 },
        plant: { scr: 'plant' },
        side: { scr: 'plant', side: 1 },
        wall: { scr: 'plant', full: 1 },
        shop: { scr: 'seq' },
        open: { scr: 'seq', f: 1 },
        cause: { scr: 'seq', f: 1, c: 'Material Shortage' },
        gen: { scr: 'gen' },
        gap: { scr: 'gen', st: 11 },
        save: { scr: 'parts', kpis: [...HOME, 'parts'], toast: 'Saved. It’s a KPI on the dashboard now' },
        home: { up: 1, kpis: [...HOME, 'parts'], nw: 'parts' },
        edit: { up: 1, edit: 1, kpis: [...HOME, 'parts'] },
        menu: { scr: 'pva', menu: 1, grp: 'Planning' },
        ...Object.fromEntries(
          ['pva', 'short', 'parts', 'asn', 'mat', 'cov', 'ado', 'seqs', 'covs', 'adop', 'fcst', 'shift', 'tat'].map(
            (k) => [k, { scr: k }],
          ),
        ),
      };
    }
    fresh() {
      return {
        scr: 'net',
        past: [],
        f: 0,
        c: '',
        ag: 0,
        vc: 'VC 1042',
        st: 0,
        kpis: [...HOME],
        edit: 0,
        nw: '',
        kvc: '',
        toast: '',
        age: 2,
        menu: 0,
        grp: '',
        pop: '',
        full: 0,
        up: 0,
        side: 0,
        per: 0,
        met: 'Dropped',
        tab: 0,
        tv: 0,
        z: 1,
      };
    }
    screen(s) {
      return SC[s.scr](s, this.n);
    }
    connectedCallback() {
      super.connectedCallback();
      if (this.still) return;
      this.l.addEventListener('keydown', (e) => {
        const g = e.target.closest('g[data-a]');
        if (g && /^(Enter| )$/.test(e.key)) {
          e.preventDefault();
          this.do(g.dataset.a, g.dataset.v);
        } else if (e.key === 'Escape' && (this.s.menu || this.s.pop)) {
          e.preventDefault();
          e.stopPropagation();
          this.s.menu = 0;
          this.s.pop = '';
          this.view();
        }
      });
      sortCards(this.l, (keys) => {
        this.s.kpis = keys;
        this.view('drop');
      });
      this.l.addEventListener('scroll', (e) => e.target.matches('.rs') && this.ends(e.target), true);
      // the real product refreshes every 5 minutes, even when nobody touches it. Here a minute lasts six seconds
      setInterval(() => {
        this.s.age = (this.s.age + 1) % 5;
        const lv = this.l.querySelectorAll('.lv>span');
        lv.forEach((e) => (e.outerHTML = age(this.s)));
        if (!this.s.age && lv[0]) G()?.from(this.l.querySelectorAll('.lv'), { opacity: 0.2, duration: 0.5 });
      }, 6000);
    }
    say(s, t) {
      s.toast = t;
      this.later(2800, () => {
        if (s.toast === t) s.toast = '';
      });
    }
    open(s, scr) {
      if (scr !== s.scr) s.past.push(s.scr);
      if (s.scr === 'net' || s.scr === 'plant') s.nw = '';
      Object.assign(s, { scr, toast: '', menu: 0, pop: '', full: 0, side: 0, up: 0, edit: 0, tv: 0 });
    }
    view(a, v) {
      const g = !this.still && G(),
        moved = /^(del|reset|drop)$/.test(a) && g,
        q = () => [...this.l.querySelectorAll('[data-q]')],
        was = moved && new Map(q().map((e) => [e.dataset.q, e.getBoundingClientRect()]));
      super.view(a, v);
      // cards slide to their new places
      if (moved)
        q().forEach((e) => {
          const o = was.get(e.dataset.q),
            n = e.getBoundingClientRect(),
            z = n.width / e.offsetWidth;
          g.from(e, {
            ...(o ? { x: (o.x - n.x) / z, y: (o.y - n.y) / z } : { opacity: 0 }),
            duration: 0.4,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        });
      if (a === 'edit' && this.s.edit) this.l.querySelector('.edh').scrollIntoView({ block: 'nearest' });
      // the station strip is longer than its window, so it opens on the station that matters and follows the one you pick
      const r = this.l.querySelector('.rs');
      if (!r) return;
      const on = (a !== 'st' && r.querySelector('.no')) || r.querySelector('.on'),
        mid = on.parentNode.offsetLeft + on.offsetWidth / 2 - r.clientWidth / 2;
      if (a === 'strip' || a === 'st')
        r.scrollTo({
          left: a === 'st' ? mid : r.scrollLeft + v * r.clientWidth * 0.8,
          behavior: g ? 'smooth' : 'auto',
        });
      else if (!r.scrollLeft) r.scrollLeft = mid;
      this.ends(r);
    }
    ends(r) {
      const [a, b] = this.l.querySelectorAll('.sp');
      a.disabled = r.scrollLeft < 2;
      b.disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 2;
    }
    get acts() {
      return {
        to(s, v) {
          this.open(s, v);
          if (v === 'seq') s.c = '';
          if (v === 'gen') s.st = 0;
        },
        back(s) {
          const to = s.past.pop() || 'net';
          this.open(s, to);
          s.past.pop();
        },
        plant(s) {
          this.open(s, 'plant');
        },
        plantp(s, v) {
          if (v === 'All Plants') this.open(s, 'net');
          else if (v === 'Central') this.open(s, 'plant');
          else {
            s.pop = '';
            this.say(s, `${v} is healthy. Only Central has detail in this prototype`);
          }
        },
        shop(s) {
          this.open(s, 'seq');
          s.f = 0;
          s.c = '';
        },
        calm(s, v) {
          this.say(s, `Nothing is late at ${v}. Paint is holding the line`);
        },
        late(s) {
          s.f = s.f ? 0 : 1;
          s.c = '';
        },
        ag(s, v) {
          s.ag = +v;
          s.c = '';
        },
        cause(s, v) {
          s.c = s.c === v ? '' : v;
        },
        vc(s, v) {
          this.open(s, 'gen');
          s.vc = v;
          s.st = 0;
        },
        st(s, v) {
          s.st = +v;
        },
        met(s, v) {
          s.met = v;
        },
        per(s, v) {
          s.per = +v;
        },
        tab(s, v) {
          s.tab = +v;
        },
        tv(s, v) {
          s.tv = +v;
        },
        up(s) {
          s.up = s.up ? 0 : 1;
        },
        side(s) {
          s.side = s.side ? 0 : 1;
          s.edit = 0;
        },
        zoom(s, v) {
          s.z = Math.min(1.5, Math.max(1, s.z + v * 0.25));
        },
        full(s) {
          s.full = s.full ? 0 : 1;
          s.toast = '';
          if (this.n) this.say(s, 'The wall view is for bigger screens');
        },
        menu(s) {
          s.menu = s.menu ? 0 : 1;
          s.grp ||= groupOf(s.scr);
        },
        menug(s, v) {
          s.menu = 1;
          s.grp = v;
        },
        grp(s, v) {
          s.grp = s.grp === v ? '' : v;
        },
        pop(s, v) {
          s.pop = s.pop === v ? '' : v;
        },
        fresh(s) {
          s.age = 0;
          this.say(s, 'Refreshed. The next one is in 5 minutes');
        },
        // the bookmark on every report: the report becomes a number on the dashboard
        save(s) {
          const k = cardOf(s.scr),
            off = saved(s);
          s.kpis = s.kpis.filter((x) => x !== k);
          if (!off) s.kpis.push(k);
          if (k === 'gen') s.kvc = s.vc;
          s.nw = off ? '' : k;
          this.say(s, off ? 'Removed from the dashboard' : 'Saved. It’s a KPI on the dashboard now');
        },
        edit(s) {
          s.edit = s.edit ? 0 : 1;
          s.nw = '';
          if (s.edit) s.up = s.side = 1;
        },
        del(s, v) {
          s.kpis = s.kpis.filter((x) => x !== v);
        },
        reset(s) {
          s.kpis = [...HOME];
        },
        strip() {},
        load(s, v) {
          this.say(s, `Exported ${v} as a spreadsheet`);
        },
        na(s, v) {
          this.say(s, v);
        },
      };
    }
    motion(g, $$, a, v, go) {
      const s = this.s;
      const grow = (q, o) =>
        g.from($$(q), {
          scaleY: 0,
          transformOrigin: '50% 100%',
          duration: 0.6,
          stagger: { amount: 0.35 },
          ease: 'power3.out',
          clearProps: 'transform',
          ...o,
        });
      const draw = (q) =>
        $$(q).forEach((p, i) => {
          const d = p.getAttribute('stroke-dasharray'),
            L = p.getTotalLength();
          // dashed lines keep their dashes, so they fade in; solid ones are drawn
          if (d) g.from(p, { opacity: 0, duration: 0.6, delay: 0.15 + i * 0.06 });
          else
            g.fromTo(
              p,
              { strokeDasharray: L, strokeDashoffset: L },
              {
                strokeDashoffset: 0,
                duration: 1,
                delay: 0.15,
                ease: 'power2.inOut',
                onComplete: () => p.removeAttribute('style'),
              },
            );
        });
      const deep = go || a === 'per' || a === 'tv';
      if (deep) draw('.ln .l');
      if (go || a === 'met' || a === 'tv') grow('.bs u', { delay: go ? 0.15 : 0 });
      if (go)
        g.from($$('.ar .a,.rg .a,.ga,.do .a'), {
          strokeDasharray: '0 999',
          duration: 1,
          delay: 0.15,
          ease: 'power2.out',
        });
      if (go || a === 'ag')
        g.from($$('.sl'), { scale: 0, duration: 0.6, stagger: 0.08, ease: 'back.out(1.6)', delay: go ? 0.2 : 0 });
      if (go && s.scr === 'plant')
        g.from($$('.twin text'), {
          opacity: 0,
          duration: 0.4,
          stagger: { amount: 0.5 },
          delay: 0.1,
          clearProps: 'opacity',
        });
      if (go && s.scr === 'gen')
        g.from($$('.gl li i'), {
          scale: 0,
          duration: 0.35,
          stagger: 0.02,
          delay: 0.2,
          ease: 'back.out(2)',
          clearProps: 'transform',
        });
      if (go && (s.scr === 'parts' || s.scr === 'fcst'))
        g.from($$('.tb .cl,.tb .fc'), {
          opacity: 0,
          duration: 0.3,
          stagger: { amount: 0.6, from: 'start' },
          delay: 0.15,
          clearProps: 'opacity',
        });
      if (go && s.scr === 'asn')
        g.from($$('.cn i'), {
          scale: 0.4,
          opacity: 0,
          duration: 0.35,
          stagger: { amount: 0.5 },
          delay: 0.15,
          clearProps: 'all',
        });
      if (a === 'late' || a === 'cause' || a === 'st' || a === 'tab')
        g.from($$('.tb .r:not(.h),.vcc,.nt2'), {
          y: 12,
          opacity: 0,
          duration: 0.35,
          stagger: 0.03,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      if ((a === 'side' && s.side) || (a === 'edit' && s.edit))
        g.from($$('.dw'), { x: 60, opacity: 0, duration: 0.45, ease: 'expo.out', clearProps: 'all' });
      if (a === 'up' && s.up) g.from($$('.kk'), { y: 260, duration: 0.5, ease: 'expo.out', clearProps: 'transform' });
      if (a === 'pop' && s.pop) g.from($$('.pop'), { y: -8, opacity: 0, duration: 0.2, clearProps: 'all' });
      if (a === 'full' && s.full && s.scr === 'plant')
        g.from($$('.wl>*'), {
          opacity: 0,
          y: 16,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      if (s.toast && a !== 'zoom') g.from($$('.toast'), { y: 16, opacity: 0, duration: 0.3, clearProps: 'all' });
      if (a === 'fresh') g.from($$('.lv'), { opacity: 0.2, duration: 0.5 });
    }
  }
  customElements.define('kestrel-app', Kestrel);
  protoDialog('kestrel-app', 'Kestrel prototype');
  // the decision chapter on the page draws the same chain
  window.kestrelChain = chain;
})();
