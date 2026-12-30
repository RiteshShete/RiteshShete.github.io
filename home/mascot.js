// Ritesh's mascot. Ritesh supplied the standing figure on 30 December 2026: black turtleneck, square glasses, white shoes.
// The head is traced from that picture. The body is drawn on its lines in separate parts, so it can walk, wave and hold things.
// Every number below is a pixel of the picture. FIG puts it on the page with the feet on 0,0 and 88 units tall.
const FIG = (x, s = 0.0892, cx = 617) =>
    `<g transform="scale(${s})translate(${-cx} -1148)" stroke="#111" stroke-width="18">${x}</g>`,
  KNIT = '#262626';
const HAIR =
  'M643 634c-6-1-8-1-17-4c-9-2-33-10-40-13c-6-2-10-4-16-6c-5-2-17-7-26-11c-2-1-4-1-4-1c0 0-4 0-9 0l-9 0l0-7c0-8 0-8-2-12c-1-4-2-5-4-6c-4-2-8-6-12-12c-2-4-2-4-6-4c-8-1-19-5-27-10c-7-4-10-7-19-16c-1-2-4-4-5-4c-12-9-21-25-23-43c-1-9 0-7-4-10c-4-3-11-10-14-14c-9-13-12-28-8-45c1-5 1-5-1-6c-14-8-21-19-22-35c-1-22 16-48 40-64c3-2 2-3-2-4c-4-2-8-1-15 2c-4 1-4-3 0-15c4-12 15-25 28-32c12-7 30-11 43-9c4 1 4 1 5-5c3-29 25-53 55-61c16-4 30-1 40 9c2 1 3 1 3 1c0 0 0 0 1 0c0 0 1-2 2-4c9-13 27-25 43-28c29-6 58-1 93 16c10 4 12 5 19 6c6 1 12 1 17-1c7-2 12 8 9 20c0 3 0 3 3 3c8-1 14-8 14-15c0-4 2-4 6-2c16 8 30 31 30 51c0 10-5 27-10 35c-2 3-2 3 2 3c11 0 21-11 21-22c0-9 17 3 23 17c13 27 3 62-23 79l-2 3l0 5c0 19-10 33-27 41l-3 1l0 10c0 6 0 10 0 10c0 0 3 0 6 1c12 0 16 4 16 15c0 7-1 9-4 11c-2 2-2 2-2 6c-1 2-1 6-1 9c0 3-1 8-1 12c-1 12-2 14-4 18c-3 6-7 10-13 12c-3 0-3 1-3 3c0 2-2 11-4 20c-1 4-2 8-6 25c-6 20-13 44-17 49c-5 8-16 14-37 20c-8 2-8 2-7 3c0 1 0 1-1 1c-13 3-23 4-29 4c-5 1-7 0-8 0c0 0-2 0-5 0c-7 1-25 1-27 0zM665 617c15-1 18-1 30-3c21-3 40-8 47-14c3-2 4-6 9-23c8-27 17-65 15-67c0 0-6 0-14 0l-13 0l-1 3c-1 8-6 13-16 15c-5 1-16 2-18 2c-5-2-6-9-1-11c1-1 2-1 6-1c11-1 14-2 16-6c2-3 2-3-6-19c-5-10-7-14-7-27c0-7 0-9-1-9c-3-4-16-2-17 2c0 1-1 6-2 14c-2 17-3 21-8 27c-3 5-8 8-15 9c-3 1-53 1-64 1c-11-1-15-2-20-7c-6-5-8-10-9-19c-1-8-3-20-3-26c0-6-1-6-7-6c-16 0-17 0-17 2c0 0 0 5 1 11c0 13 0 13-2 16c-3 2-9 3-13 1c-3-1-3-2-5-9c-4-11-14-22-25-27c-26-12-54 8-54 38c0 36 35 64 68 54c5-2 6-2 8-1c3 1 3 2 5 9c1 2 2 8 3 12c1 4 3 9 3 10c3 10 5 13 13 17c7 3 16 7 34 14c16 6 44 15 54 17c6 2 17 2 26 1zM693 564c0 0-3 0-5 0c-14-1-34-8-36-13c-1-2-1-6 2-8c2-2 4-1 10 1c11 5 20 7 33 7c9 0 9 0 18-2c10-2 13 9 3 12c-7 2-21 4-25 3zM495 529c-7-2-8-11-1-15c6-3 13 4 9 11c-1 2-4 4-6 4c0 0-1 0-2 0zM508 504c-2 0-3-2-4-5c-4-9-13-16-22-17c-8-1-8-11 1-11c13 0 28 12 32 26c1 5-2 9-7 7zM667 496c6-2 9-6 10-12c1-1 1-3 1-4c0 0 1-3 1-6c0-2 0-5 1-6c0-2 0-4 0-6c0-2 1-5 1-6c1-8 0-12-3-15c-3-2-1-2-44-2c-44 0-42 0-45 2c-3 2-3 5-2 18c0 3 0 8 1 11c1 20 3 25 13 26c4 1 63 1 66 0zM782 496c4-1 6-3 7-7c1-2 2-8 3-21c1-13 1-16 1-18c1-5 0-8-3-10c-2-1-56-1-59 0c-2 0-4 2-5 4c-1 2-1 8 0 24c1 12 1 14 5 20c4 9 4 9 31 9c17 0 19 0 20-1zM704 439l8 0l2-3c2-4 5-7 9-9c5-2 6-2 28-2c24 0 21 1 21-5c0-5 0-5-3-6c-6-1-15 1-31 5c-7 3-10 3-12 0c-4-4-3-11 2-13c4-2 13-5 19-7c8-2 14-3 19-2c5 1 5 1 5-2c0-6-3-26-5-36c-4-17-19-30-35-31c-5 0-5 0-7 3c-18 26-57 34-90 19c-3-2-5-3-5-3c-1 0-2 2-4 4c-10 9-25 14-45 15c-10 0-10 0-10 4c1 4 1 13 0 16c-3 9-7 16-17 27c-4 4-4 5-4 13c0 5 0 6 0 6c1 1 2 1 10 1l10 0l2-3c3-2 5-3 9-4c2-1 91-1 96 0c9 1 14 4 17 10c1 3 2 4 3 3c0 0 4 0 8 0zM665 421c-2-1-5-2-7-2c-14-4-31-6-40-5c-10 1-10 1-19 4c-8 2-9 2-11 0c-4-7 10-18 26-21c5-1 17-1 22-1c2 1 5 1 7 2c10 1 27 6 31 9c4 3 4 9 1 12c-2 2-5 3-10 2z';
const HEAD_PX = `<path d="M535 560h180v76q-90 24-180-8z" fill="#fff" stroke="none"/><path d="M531 560v70" stroke-linecap="butt"/><path d="M515 674v-38q1-20 15-12 90 50 170 8 8-2 8 8v34q-22 28-90 28-60 0-103-28z" fill="${KNIT}"/><path d="M538 636v48M562 644v48M586 650v48M615 652v48M647 652v46M675 648v44" stroke-width="10" stroke-linecap="butt"/><path d="M548 420v-40l22-26 60-10 105-28 55 34 10 80-4 62-20 14-20 92-104 20-124-40-6-32q-84 4-82-66 2-56 60-56 30 4 40 40z" fill="#fff" stroke="none"/><path d="${HAIR}" fill="#111" stroke="none"/><g class="ey"><g transform="translate(700 465)scale(6)"><g class="pu"><g transform="scale(.1667)translate(-700 -465)" fill="#111" stroke="none"><ellipse cx="647" cy="465" rx="13" ry="16.500"/><ellipse cx="752" cy="465" rx="12" ry="16.500"/></g></g></g></g>`;
const BODY = `<path d="M494 880h239v60H494z" fill="#111" stroke="none"/><path d="M512 674q-34 8-32 60l9 140q1 28 18 28h217q17 0 18-28l6-140q0-52-36-60z" fill="${KNIT}"/>`,
  LEGS = {
    '-1': '<path d="M494 880l3 190h103l6-190z" fill="#111" stroke="none"/><path d="M472 1118c2-36 28-59 66-59 37 0 66 16 66 59v8q0 13-14 13H487q-15 0-15-15z" fill="#fff"/><path d="M476 1109h124" stroke-width="11"/>',
    1: '<path d="M621 880l3 190h103l6-190z" fill="#111" stroke="none"/><path d="M629 1118l4-38c22-16 47-21 67-21 38 0 62 26 63 59v8q0 13-15 13H645q-16 0-16-15z" fill="#fff"/><path d="M633 1109h127" stroke-width="11"/>',
  };
// A hanging arm is part of the sweater, as in the picture: [hand, its fill, its lines].
const HANG = {
  '-1': [
    'cx="446" cy="908"',
    'M540 684l-28-10c-47 8-72 32-90 66-16 32-25 80-25 108q0 20 15 20l68 2q9 0 10-12l18-90 32 0z',
    'M512 674c-47 8-72 32-90 66-16 32-25 80-25 108q0 20 15 20l68 2q9 0 10-12l18-90',
  ],
  1: [
    'cx="778" cy="906"',
    'M690 684l22-10c45 10 68 32 88 71 15 35 22 75 22 103q0 19-16 20l-54 2q-10 0-11-15l-7-87-40 0z',
    'M712 674c45 10 68 32 88 71 15 35 22 75 22 103q0 19-16 20l-54 2q-10 0-11-15l-7-87',
  ],
};
// Any other arm is a sleeve along a line that starts inside the sweater: [line, hand or 0 when the drawing adds it, true when it crosses the chest].
const ARMS = {
  '-1': { up: ['M570 775C420 770 315 640 296 262', [292, 205]] },
  1: {
    up: ['M660 775C810 770 919 640 938 262', [942, 205]],
    wave: ['M660 778C800 800 905 760 948 640', [965, 588]],
    push: ['M660 778C760 800 850 812 960 806', [1014, 804]],
  },
};
const sleeve = ([d, hand, over], w = 84) =>
  `${hand ? `<circle cx="${hand[0]}" cy="${hand[1]}" r="47" fill="#fff"/>` : ''}<path d="${d}" fill="none" stroke-width="${w + 18}" stroke-linecap="butt"/>${over ? '' : `<path d="M516 690h196l22 60-6 130H500l-14-130z" fill="${KNIT}" stroke="none"/>`}<path d="${d}" pathLength="100" fill="none" stroke="${KNIT}" stroke-width="${w - 18}" stroke-dasharray="97 9" stroke-linecap="butt"/>`;
const armPx = (side, pose) =>
  typeof pose !== 'string'
    ? sleeve(pose)
    : pose === 'down'
      ? `<circle ${HANG[side][0]} r="48" fill="#fff"/><path d="${HANG[side][1]}" fill="${KNIT}" stroke="none"/><path d="${HANG[side][2]}" fill="none"/>`
      : sleeve(ARMS[side][pose]);
const arm = (side, pose) => FIG(armPx(side, pose)),
  LEG = (side) => FIG(LEGS[side]),
  TORSO = FIG(BODY),
  HEAD = FIG(HEAD_PX),
  me = (l = 'down', r = 'down') => LEG(-1) + LEG(1) + TORSO + arm(-1, l) + arm(1, r) + HEAD;
// The small drawings: the same figure with something to do. front: what it holds, drawn over the head.
const BLUE = 'var(--accent, #e85500)',
  SKY = '#ffd2b0',
  pose = ({ l = 'down', r = 'down', back = '', front = '', scan = '', s = 0.125, cx = 850 }) => {
    const top = HEAD_PX + front;
    return (
      FIG(back + LEGS[-1] + LEGS[1] + BODY, s, cx) +
      `<g${scan && ' class="scan"'}>${FIG(armPx(-1, l) + armPx(1, r) + top, s, cx)}</g>`
    );
  };
const MASCOT = {
  think:
    pose({
      r: ['M660 790C760 950 900 880 800 706', [776, 660]],
      front: '<circle cx="776" cy="652" r="47" fill="#fff"/>',
    }) +
    `<g fill="${BLUE}" stroke="none"><circle class="pop" cx="12" cy="-94" r="2.600"/><circle class="pop" cx="22" cy="-105" r="4.200"/><circle class="pop" cx="36" cy="-117" r="6.500"/></g>`,
  look: pose({
    scan: true,
    l: ['M530 735C440 830 480 700 590 590', 0, true],
    r: ['M660 800C900 930 960 720 905 590', 0],
    front: `<rect x="640" y="424" width="250" height="60" rx="20" fill="#111"/><circle cx="690" cy="478" r="70" fill="#111"/><circle cx="850" cy="478" r="70" fill="#111"/><g fill="${SKY}" stroke="#fff" stroke-width="9"><circle cx="690" cy="478" r="46"/><circle cx="850" cy="478" r="46"/></g><path d="M668 470q6-16 20-18M828 470q6-16 20-18" stroke="#fff" stroke-width="9"/><circle cx="612" cy="548" r="46" fill="#fff"/><circle cx="908" cy="548" r="46" fill="#fff"/>`,
  }),
  code: pose({
    r: ['M660 790C760 850 800 850 840 846', [890, 846]],
    l: ['M520 742C420 770 420 862 590 838', 0, true],
    front: `<circle cx="628" cy="836" r="44" fill="#fff"/><path d="M700 884l52-216q4-14 18-14h316q18 0 14 16l-52 214z" fill="#111"/><path d="M856 726l-40 46 24 42M984 726l24 42-40 46M934 716l-34 108" stroke="#fff" stroke-width="15"/><path d="M330 892h850" stroke-width="24"/><path d="M400 892v247M1110 892v247"/>`,
  }),
  build: pose({
    r: ['M660 785C780 850 900 850 985 770', 0],
    front: `<path d="M1000 800h170v170h-170z" fill="${SKY}"/><path d="M910 970h175v169H910z" fill="#fff"/><path d="M1085 970h175v169h-175z" fill="${BLUE}"/><circle cx="1022" cy="752" r="47" fill="#fff"/>`,
  }),
  gym: pose({
    l: 'up',
    r: 'up',
    s: 0.112,
    cx: 700,
    front: `<path d="M120 205h1000" stroke-width="24"/><g fill="${BLUE}"><rect x="150" y="100" width="52" height="210" rx="18"/><rect x="1032" y="100" width="52" height="210" rx="18"/></g><g fill="${SKY}"><rect x="108" y="140" width="42" height="130" rx="16"/><rect x="1084" y="140" width="42" height="130" rx="16"/></g><circle cx="292" cy="205" r="47" fill="#fff"/><circle cx="942" cy="205" r="47" fill="#fff"/>`,
  }),
  reel:
    pose({
      r: 'wave',
      front: `<path d="M1190 860l-70 279M1190 860l70 279M1190 850v289"/><rect x="1120" y="600" width="140" height="250" rx="26" fill="#111"/><rect x="1140" y="622" width="50" height="92" rx="20" fill="#fff" stroke="none"/><circle cx="1165" cy="647" r="12" fill="#111" stroke="none"/><circle cx="1165" cy="689" r="12" fill="#111" stroke="none"/>`,
    }) +
    `<g class="flt">${FIG(`<path d="M1200 500q-150-10-150-130 0-130 160-130t160 130q0 130-160 130l-60 50z" fill="#fff"/><path d="M1172 312v116l100-58z" fill="${BLUE}" stroke="${BLUE}"/>`, 0.125, 850)}</g>`,
  trip:
    pose({
      r: ['M660 785C760 860 850 860 905 800', [940, 768]],
      back: `<path d="M960 1139l150-260 90 130 60-70 150 200" fill="none"/><path d="M1110 879V770l70 26-70 28" fill="${SKY}"/><path d="M940 640v499" stroke-width="22"/><path d="M350 740h200v230H384q-50 0-46-50z" fill="${BLUE}"/><path d="M344 780q-6-136 100-136h106v136z" fill="${SKY}"/><path d="M400 780v44" stroke="${SKY}" stroke-width="20"/>`,
      front: `<path d="M560 712l-14 120M668 712l14 120" stroke="${SKY}" stroke-width="22"/>`,
    }) +
    `<g class="drift">${FIG(`<path d="M1130 560q-44 0-44-40 0-36 40-40 10-54 66-54 48 0 62 44 60-4 60 46 0 44-48 44z" fill="${BLUE}"/>`, 0.125, 850)}</g>`,
};
