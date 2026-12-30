// The controller from DreamVault, in eight parts, and one helper. Shared by the playground pages and the DreamVault landing page
const PART = [
  ['M92 58q-46 6-62 92-12 78 24 88 26 4 46-44l14-26h86V58z', '#fff'],
  ['M308 58q46 6 62 92 12 78-24 88-26 4-46-44l-14-26h-86V58z', '#fff'],
  ['M140 58h120l-10 56H150z', '#2f6bff'],
  ['M84 100h18v18h18v18h-18v18H84v-18H66v-18h18z', '#111'],
  ['M150 150m-26 0a26 26 0 1052 0a26 26 0 10-52 0', '#111'],
  ['M250 150m-26 0a26 26 0 1052 0a26 26 0 10-52 0', '#111'],
  [
    'M306 92m-10 0a10 10 0 1020 0a10 10 0 10-20 0M306 146m-10 0a10 10 0 1020 0a10 10 0 10-20 0M279 119m-10 0a10 10 0 1020 0a10 10 0 10-20 0M333 119m-10 0a10 10 0 1020 0a10 10 0 10-20 0',
    '#ff5a3c',
  ],
  ['M190 178h20v8h-20zM74 48q20-14 52-8v12H74zM326 48q-20-14-52-8v12h52z', '#111'],
];
const pad = (on = 0, x = '') =>
  PART.map(
    (p, k) =>
      `<path d="${p[0]}" fill="${k < on ? p[1] : 'none'}" stroke="#111" stroke-width="2.500" ${k < on ? '' : 'stroke-dasharray="6 6" opacity=".45"'} ${x}/>`,
  ).join('');

// the Sellbook drawing: a character pushing an order along a track
