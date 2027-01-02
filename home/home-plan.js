// Who Ritesh is, cut into parts. The visitor walks Ritesh along a ruler to the minutes they have, and the page picks the parts.
// Every fact comes from about-ritesh-questionnaire.md or the live site. Answers still marked CHECK or ASK RITESH are left out.
// Client logos are one general list. Never place them in, or next to, a case study: they must not hint at who a project was for.
const ink = (x, vb = '-90 -132 180 138') => `<svg class="ink" viewBox="${vb}" aria-hidden="true">${x}</svg>`;
// The drawings come from mascot.js
const ART = {
  build: ink(MASCOT.build),
  gym: ink(MASCOT.gym),
  reel: ink(MASCOT.reel),
  trip: ink(MASCOT.trip),
  ask: ink(MASCOT.think),
  look: ink(MASCOT.look),
  wire: ink(MASCOT.code),
  face: ink(me('down', 'wave'), '-28 -88 70 90'),
};
const YEARS = [
  ['2020', 'I started a degree in Information Technology at Mumbai University. It gave me my technical base.'],
  ['2023', 'I started working as a designer, while I was still studying.'],
  [
    '2024',
    'I finished my degree. By now I was designing large enterprise products, and I learned that design isn’t about making screens look good.',
  ],
  ['2025', 'I received the Shining Star Award for my work, and began trying out product ideas of my own.'],
  [
    '2026',
    'I design and I build. Sellbook and Pal are mine, and AI helps me get from an idea to something that works.',
  ],
];
const LOGO = [
  'NTT DATA',
  'BKT',
  'BASF',
  'Maruti Suzuki',
  'RAI Tracker',
  'Tata Motors',
  'Motor Fuel Group',
  'Microverse Labs',
];
const REEL = ['MoSCoW prioritisation', 'The IKEA effect', 'Figma skills', 'Is AI replacing designers?'];
// picture name, title, author, words on the spine
const BOOK = [
  [
    'design-of-everyday-things',
    'The Design of Everyday Things',
    'Don Norman',
    '<b>The Design of Everyday Things</b><span>NORMAN</span>',
  ],
  [
    'almanack-of-naval-ravikant',
    'The Almanack of Naval Ravikant',
    'Eric Jorgenson',
    '<b>THE ALMANACK OF NAVAL RAVIKANT</b><span>JORGENSON</span>',
  ],
  ['100m-money-models', '$100M Money Models', 'Alex Hormozi', '<b>$100M MONEY MODELS</b><span>HORMOZI</span>'],
];
const TOOL = [
  ['figma', 'Figma'],
  ['framer', 'Framer'],
  ['claude', 'Claude'],
  ['openai', 'ChatGPT'],
  ['androidstudio', 'Android Studio'],
  ['visualstudiocode', 'VS Code'],
  ['supabase', 'Supabase'],
  ['github', 'GitHub'],
  ['adobeaftereffects', 'After Effects'],
  ['adobepremierepro', 'Premiere Pro'],
];
const QZ = [
  ['Writing the code', 1, 'I decide what it should do, and check it.'],
  ['Understanding the person who’ll use it', 0, 'AI can’t replace that.'],
  ['Exploring ten visual directions', 1, 'It’s quick, and most get thrown away.'],
  ['Deciding what to build', 0, 'That’s the job.'],
  ['Helping with research', 1, 'It helps me read faster. I draw the conclusions.'],
  ['Thinking critically', 0, 'Always.'],
];
const NEXT = {
  recruiter:
    'I’m looking for ambitious teams that build meaningful products. If that’s who you’re hiring for, tell me about the team.',
  lead: 'I’d like to work with people who care about the problem as much as the pixels. Tell me what your team is stuck on.',
  founder: 'I like working closely with founders. Tell me what you’re building, and which part you can’t work out yet.',
  investor: 'I’m building products around problems I can see up close. If one of them interests you, let’s talk.',
  peer: 'I like comparing notes. Tell me what you’re making, or what you’d have done differently here.',
  curious: 'I’m always happy to meet founders, product people and anyone who likes making things.',
};
const go5 = (u, t) => `<a class="lk1" href="${SITE}${u}">${t}</a>`,
  play = (t) => `<p class="play"><b>Try it</b><span>${t}</span></p>`;
const deep = (k) => ({
  m: 3.2,
  n: CASE[k].t,
  h: () =>
    `<div class="l4"><h2>${CASE[k].q}</h2><p>${CASE[k].d}</p>${go5('case-studies/' + k + '/index.html', 'Read ' + CASE[k].t)}</div><a class="l8 dpv" href="${SITE}case-studies/${k}/index.html" tabindex="-1" aria-hidden="true"><img src="${SITE}case-studies/${k}/images/${CASE[k].img}.webp" alt="" loading="lazy">${k === 'approach' ? '<img class="ph" src="' + SITE + 'case-studies/approach/images/mobile-home.webp" width="394" height="852" alt="" loading="lazy">' : ''}</a>`,
});
// m: minutes, an estimate. All of them add up to 30, so 30 minutes shows everything. n: how the part is named beside the ruler and in "Got another minute?"
const PART = {
  hello: {
    m: 0.3,
    n: 'Who I am',
    h: () =>
      '<h2 class="xl">I figure things <span class="nw">out <span class="inl" style="background-image:url(' +
      SITE +
      'playground/images/sellbook-track.webp);background-blend-mode:multiply;background-size:467%;background-position:29% 36%"></span></span> and I build <span class="nw">things <span class="inl" style="background-image:url(' +
      SITE +
      'playground/images/walletpay-home.webp);background-position:50% 40%"></span></span> that matter</h2><div class="l5"></div><p class="l7">I’m Ritesh. I like taking an idea and making it real, whether that’s a digital product, an experiment or a business. And I like working out how people deal with the world around them.</p>',
  },
  sell: {
    m: 0.3,
    n: 'What I build',
    h: () =>
      '<div class="l5"><img class="apl" src="' +
      SITE +
      'playground/sellbook/images/logo.webp" width="192" height="192" alt=""><h2>I watched my mother manage orders for her business. Then I started building</h2><p>Sellbook takes an order, packs it, bills it and marks it paid. I could have picked a trendier idea for a portfolio. I picked the problem I could see.</p>' +
      go5('playground/sellbook/prototype.html', 'Use the prototype') +
      go5('playground/index.html#sellbook', 'See Sellbook') +
      '</div><div class="l7 draw"><img src="' +
      SITE +
      'playground/images/sellbook-book.webp" width="1400" height="788" alt="Ritesh’s sketch of Sellbook: an order moves across an open book, gets a bill with a QR code, and goes out on WhatsApp"><img src="' +
      SITE +
      'playground/sellbook/images/phone-today.webp" width="494" height="1039" alt="Sellbook on a phone: what to prepare, what to deliver and what’s unpaid today"></div>',
  },
  think: {
    m: 0.4,
    n: 'How I think',
    h: () =>
      `<div class="l6"><h2>Sometimes the best design decision is removing something</h2><p>A beautiful screen can still be a bad product. This person only wants to know when their order arrives.</p>${play('Tap whatever is in their way.')}<div class="cnt" aria-live="polite"><b id="jn">6</b><span id="jt">things in the way</span></div></div><div class="l6 stg" id="stg"><div class="fon" id="fon"><div class="scr"><svg viewBox="0 0 274 586" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h274v586H0z" fill="#e3ebf6"/><path d="M186 0h88v120h-88zM0 250h70v110H0z" fill="#cfe6d3"/><g stroke="#fff" fill="none"><path stroke-width="20" d="M-10 200H290M90-10V600"/><path stroke-width="12" d="M-10 90H290M210-10V600M-10 330H290M30 200V600"/></g><path id="rt" d="M30 420V330H90V200H210V96" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="210" cy="96" r="13" fill="#111"/><circle cx="210" cy="96" r="5" fill="#fff"/><g><circle r="12" fill="var(--accent)" stroke="#fff" stroke-width="4"/>${stillPage ? '' : '<animateMotion dur="9s" repeatCount="indefinite" calcMode="linear" path="M30 420V330H90V200H210V96"/>'}</g></svg><div class="isl"></div><div class="ord"><b>Arriving by 6 pm</b><span>Your order is two stops away</span><div><i></i><i></i><i></i><i></i><i></i></div></div></div>${['<i></i>Spin to win!', '<i></i><i></i><i></i><span>New: Stories</span>', '<b>4</b>Your level', '<b>Enjoying the app? Rate us</b><i>★★★★★</i>', 'Invite friends, get ₹50', '<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M12 13v2M24 13v2M10 22q8 8 16 0"/></svg>'].map((t, i) => `<button type="button" class="jk j${i}" aria-label="Remove: ${['Spin to win', 'Stories', 'Your level', 'Rate us', 'Invite friends', 'Mood of the day'][i]}">${t}</button>`).join('')}</div></div>`,
  },
  journey: {
    m: 0.7,
    n: 'How I got here',
    h: () =>
      `<div class="f"><h2>From an IT degree to building my own products</h2></div><div class="yrw"><div class="wkr" aria-hidden="true">${ink(me(), '-34 -88 68 90')}</div><ol class="yrs">${YEARS.map(([y, t]) => `<li class="yr"><b>${y}</b>${t}</li>`).join('')}</ol></div>`,
  },
  work: {
    m: 0.5,
    n: 'My work so far',
    h: () =>
      `<div class="l7"><h2>Work across very different industries</h2><p>Enterprise tools, fintech, automotive, HR, e-commerce and productivity.</p></div><div class="nums">${[
        ['25+', 'projects'],
        ['3+', 'years'],
        ['5+', 'domains'],
        ['7', 'happy clients'],
        ['95%', 'client satisfaction'],
      ]
        .map(([n, t]) => `<div><b data-n>${n}</b>${t}</div>`)
        .join(
          '',
        )}</div><p class="f" style="margin-bottom:-14px">Some of the companies I’ve worked with</p><div class="lgs">${LOGO.map((n, i) => `<span><img src="${SITE}home/images/client-logo-${i + 1}.webp" alt="${n}" loading="lazy"></span>`).join('')}</div>`,
  },
  days: {
    m: 0.5,
    n: 'How I start',
    h: () =>
      `<div class="f"><h2>My first two days with a new brief</h2></div><div class="d3"><div>${ART.ask}<b>Understand</b>What’s the problem, what does the business want, and who uses this?</div><div>${ART.look}<b>Look around</b>What exists today, where are the gaps, and what have others tried?</div><div>${ART.wire}<b>Try</b>Map the main flows, then sketch wireframes and early prototypes.</div></div>`,
  },
  ai: {
    m: 0.8,
    n: 'How I use AI',
    h: () =>
      `<div class="l7"><h2>What do I give to AI, and what do I keep?</h2>${play('Drag each card to a side, or use the buttons.')}</div><div class="srt" id="srt"><div><h3>AI does it</h3><ul data-s="1"></ul></div><div class="mid"><div class="dck" id="dck"></div><div class="dkbt"><button type="button" data-g="1">AI</button><button type="button" data-g="0">Ritesh</button></div><p class="dkm" aria-live="polite"></p></div><div><h3>I keep it</h3><ul data-s="0"></ul></div></div>`,
  },
  pal: {
    m: 0.4,
    n: 'Pal, my assistant',
    h: () =>
      `<div class="l8"><img class="apl" src="${SITE}playground/pal/images/logo.svg" width="192" height="192" alt=""><h2>I’m building my own assistant. It’s called Pal</h2><p>I don’t want to live in an inbox. Pal is where my things come together, and it tells me what I need to know on my lock screen. It runs on Android, where its AI works on the phone itself, and there’s an iPhone version too.</p>${go5('playground/pal/prototype.html', 'Use the prototype')}${go5('#pal', 'Leave a note with Pal')}${play('Finish the task on the lock screen, and the widget ticks it too. Add your own with “Tap to speak”.')}</div><div class="f pst"><div><pal-today></pal-today><pal-mood></pal-mood></div><pal-lock></pal-lock><div><pal-workout></pal-workout><pal-capture></pal-capture></div></div>`,
  },
  off: {
    m: 0.6,
    n: 'Outside work',
    h: () =>
      `<div class="f"><h2>When nobody is asking me to work</h2></div><div class="off4"><div>${ART.build}<b>Building</b>My own products, and whatever I’m curious about that week.</div><div>${ART.gym}<b>Lifting</b>Strength training, slowly getting leaner and stronger.</div><div>${ART.reel}<b>Making reels</b>Short lessons on UX, product design and AI.</div><div>${ART.trip}<b>Planning road trips</b>Exploring places I haven’t been to yet.</div></div>`,
  },
  notme: {
    m: 0.3,
    n: 'What I’m not for',
    h: () =>
      `<div class="f"><h2>When I’m the wrong person</h2></div>${[
        ['I want screens. I can’t say what problem they solve.', 'I’ll keep asking until we both know.'],
        ['Let’s discuss it for another month.', 'I’d rather try something small this week.'],
      ]
        .map(
          ([a, b]) => `<div class="l6 tk"><p class="bub">${a}</p><div class="rep">${ART.face}<p>${b}</p></div></div>`,
        )
        .join('')}`,
  },
  smile: {
    m: 0.4,
    n: 'What annoys me',
    h: () =>
      `<div class="l5"><h2>Buttons that trick people annoy me</h2><p>So do confusing navigation and needless complexity. I smile when somebody has clearly thought about what I need.</p>${play('Cancel the plan. Then make it fair.')}<button type="button" class="sw1" id="dkF" aria-pressed="false"><i></i><span>Make it fair</span></button></div><div class="l7 win"><div class="dlg" id="dk"><b>Cancel your plan?</b><button type="button" class="a k1">Keep my plan</button><button type="button" class="a k2">no, I enjoy missing out</button><p aria-live="polite"></p></div></div>`,
  },
  reels: {
    m: 1,
    n: 'What I teach',
    h: () =>
      `<div class="l8"><h2>I share what I learn, one short reel at a time</h2><p>Complicated ideas, made easier to understand.</p></div><div class="fan">${REEL.map((t, i) => `<a href="https://www.instagram.com/riteshshete.design" target="_blank" rel="noopener" style="--n:${i - 1.5}"><img src="${SITE}home/images/reel-${i + 1}.webp" width="420" height="747" loading="lazy" alt="Reel: ${t}"></a>`).join('')}</div>`,
  },
  tools: {
    m: 0.3,
    n: 'My toolbox',
    h: () =>
      `<div class="l7"><h2>What’s in my toolbox, and the books behind it</h2><p>Hours go into these ten. The way I think about design starts with the yellow book, and I like the other two as well.</p>${play('Pick a book to bring it to the front.')}</div><div class="l5 bks"><div class="shf">${BOOK.map(([k, t, a, sp], i) => `<button type="button" class="bk b-${k}" data-at="${i}" aria-pressed="${!i}" aria-label="${t}, by ${a}"><span><i class="fl"></i><i class="tp"></i><i class="fe"></i><i class="sp">${sp}</i><i class="cv"><img src="${SITE}home/images/books/${k}.webp" width="420" height="${[634, 649, 656][i]}" alt="" loading="lazy"></i></span></button>`).join('')}</div><p aria-live="polite"><b>${BOOK[0][1]}</b><br>${BOOK[0][2]}</p></div><div class="dok">${TOOL.map(([i, t]) => `<span><i><img src="${SITE}home/images/tools/${i}.svg" width="30" height="30" alt="" loading="lazy"></i>${t}</span>`).join('')}</div>`,
  },
  said: {
    m: 0.2,
    n: 'What others say',
    h: () =>
      `<p class="qte">“Ritesh combines strong UX thinking, empathy, and research to uncover the real problem behind the brief. ${QUOTE}”</p><p class="f">${QBY}</p>`,
  },
  jobs: {
    m: 0.7,
    n: 'Where I’ve worked',
    h: () =>
      `<div class="f"><h2>Where I’ve worked</h2></div><div class="jbs"><div><span>September 2023 to now</span><div><b>UX Designer</b><br>Sankey Solutions</div><ul><li>Designed a production management portal that cut delivery time by 30%.</li><li>Led the design of a fleet and logistics platform. Revenue and fleet users grew by 15%.</li><li>Built a design system for more than five internal tools, which cut handoff time by 25%.</li></ul></div><div><span>March to September 2023</span><div><b>Lead Designer</b><br>FEW Technologies</div><ul><li>Led design work across engineering, product and business teams, and mentored other designers.</li><li>Ran user research, heuristic evaluations and usability tests.</li></ul></div><div><span>2020 to 2024</span><div><b>BE, Information Technology</b><br>Mumbai University</div></div></div>`,
  },
  cases: {
    m: 0.7,
    n: 'My case studies',
    h: () =>
      WALK.html(Object.fromEntries(cur.filter((k) => k.startsWith('d_')).map((k) => [k.slice(2), len(PART[k].m)]))),
  },
  proto: {
    m: 2.3,
    n: 'A prototype to try',
    h: () =>
      `<div class="l6"><h2>Use something I designed</h2><p>Fleetly is an assistant for people who manage many vehicles. This one works, so tap through it.</p>${play('Tap inside the phone.')}${go5('case-studies/fleetly/index.html', 'How I got there')}</div><div class="l6" style="display:grid"><fleetly-app class="liv" role="group" aria-label="Fleetly prototype"></fleetly-app></div>`,
  },
  play: {
    m: 3.3,
    n: 'The playground',
    h: () =>
      `<div class="l5"><h2>Here’s everything I try on the side</h2><p>Apps, landing pages, research and vibe coding, all on one table. Pick something up, play with it, then read the story behind it.</p>${go5('playground/index.html', 'Open the playground')}</div><div class="l7"><a class="shot" href="${SITE}playground/index.html" tabindex="-1" aria-hidden="true"><img src="${SITE}home/images/playground-table.webp" width="1400" height="875" alt="" loading="lazy"></a></div>`,
  },
  next: {
    m: 0.3,
    n: 'What I want next',
    h: (w) =>
      `<h2 class="xl" style="font-size:clamp(32px,4.600vw,max(68px,var(--pw)*0.047))">Next, I want to take more ownership of where a product goes, and grow my own into businesses that last</h2><div class="l5"></div><div class="l7"><p>${NEXT[w]}</p>${go5('#pal', 'Leave me a note')}</div>`,
  },
};
Object.keys(CASE).forEach((k) => (PART['d_' + k] = deep(k)));
const WHO = {
  curious: [
    'just curious',
    'off journey smile pal next reels ai notme work days tools said jobs d_fleetly play proto d_lynx d_kestrel d_ibis d_approach',
  ],
  recruiter: [
    'a recruiter',
    'work off journey jobs next said days ai notme tools pal smile reels d_fleetly proto play d_lynx d_kestrel d_ibis d_approach',
  ],
  lead: [
    'a design lead',
    'days ai notme off next journey work smile said pal jobs tools reels d_fleetly proto play d_lynx d_kestrel d_ibis d_approach',
  ],
  founder: [
    'a founder or client',
    'pal notme ai off next work days journey said smile jobs tools reels d_fleetly proto play d_lynx d_kestrel d_ibis d_approach',
  ],
  investor: [
    'an investor',
    'pal journey work off next ai notme said days smile jobs tools reels d_fleetly play proto d_lynx d_kestrel d_ibis d_approach',
  ],
  peer: [
    'a designer or researcher',
    'ai smile off tools next days pal journey notme reels work said jobs d_fleetly play proto d_lynx d_kestrel d_ibis d_approach',
  ],
};
// Everyone meets Ritesh and then the case studies, so that even one minute, with any visitor chosen, shows them: a recruiter must never miss them.
// hello and cases have to fit into 1 minute together. Then come what Ritesh builds, how Ritesh thinks and the list for this visitor, as far as the time goes.
// The list never skips ahead, so more minutes only ever add parts
const order = (w) => ['hello', 'cases', 'sell', 'think', ...WHO[w][1].split(' ')],
  pick = (w, t) => {
    const out = [];
    let a = 0;
    for (const k of order(w)) {
      if ((a += PART[k].m) > t + 0.01) break;
      out.push(k);
    }
    if (out.includes('next')) {
      out.splice(out.indexOf('next'), 1);
      out.push('next');
    }
    return out;
  };

const AG = $('[data-agenda]'),
  ALL = document.body.dataset.all,
  hero = $('#hero'),
  D = $('#wk'),
  hm = (d) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
  len = (m) => (m < 1 ? Math.round(m * 60) + ' sec' : Math.round(m) + ' min'),
  sum = (l) => l.reduce((a, k) => a + PART[k].m, 0),
  // the walk also counts the case studies that fit into the visitor's time
  mins = (k) => PART[k].m + (k === 'cases' ? sum(cur.filter((c) => c.startsWith('d_'))) : 0);
let who = 'curious',
  T = 5,
  cur = [],
  t0 = new Date(),
  L = [],
  subs = [],
  live;
// ---- scroll helpers that are thrown away when the plan is redrawn
const sc = (el, f, from = 0.85, to = 0.4) =>
  stillPage
    ? f(1)
    : subs.push(() => {
        const h = innerHeight;
        f(clamp01((from * h - el.getBoundingClientRect().top) / ((from - to) * h)));
      });
const words = (el) => {
  const tw = document.createTreeWalker(el, 4),
    t = [],
    o = [];
  while (tw.nextNode()) t.push(tw.currentNode);
  t.forEach((n) =>
    n.replaceWith(
      ...n.data.split(/(\s+)/).map((w) => {
        if (!w.trim()) return w;
        const a = document.createElement('span'),
          b = document.createElement('span');
        a.className = 'rw';
        b.textContent = w;
        a.append(b);
        o.push(b);
        return a;
      }),
    ),
  );
  return o;
};
const lit = (el) => {
  const w = words(el);
  sc(
    el,
    (p) => w.forEach((s, i) => (s.style.opacity = 0.16 + 0.84 * clamp01((p * (w.length + 5) - i) / 5))),
    0.86,
    0.36,
  );
};
// ---- what each part does once it is on the page
const SET = {
  hello(e) {
    const h = e.querySelector('.xl');
    lit(h);
    if (gs) {
      const im = e.querySelectorAll('.inl');
      sc(h, (p) => im.forEach((x, i) => (x.style.width = 1.9 * clamp01(p * 2.2 - i * 0.7) + 'em')), 0.8, 0.36);
    }
  },
  sell(e) {
    const i = e.querySelector('.draw img');
    sc(i, (p) => (i.style.clipPath = p >= 1 ? 'none' : `inset(0 ${(1 - p) * 100}% 0 0)`), 0.82, 0.22);
  },
  think(e) {
    const f = $('#fon'),
      n = $('#jn'),
      J = [...f.querySelectorAll('.jk')];
    J.forEach(
      (b, i) =>
        (b.onclick = () => {
          if (b.disabled) return;
          b.disabled = true;
          const left = J.filter((x) => !x.disabled);
          n.textContent = left.length;
          $('#jt').textContent =
            left.length === 1
              ? 'thing in the way'
              : left.length
                ? 'things in the way'
                : 'things in the way. That’s the design';
          left[0]?.focus({ preventScroll: true });
          if (!left.length) f.querySelector('.scr').classList.add('cln');
          if (!gs) return void b.remove();
          const r = b.getBoundingClientRect(),
            F = f.getBoundingClientRect(),
            s = i % 2 ? 1 : -1,
            room = innerWidth > 1099,
            y = F.bottom - r.bottom - (i > 3 ? 0 : Math.max(0, (i % 2) * 4));
          b.style.zIndex = 20 + i;
          gs.to(b, {
            x: s * (room ? F.width / 2 + 60 + i * 13 : F.width * 0.9) + (F.x + F.width / 2 - r.x - r.width / 2),
            duration: 0.9,
            ease: 'power2.out',
          });
          gs.to(b, { y, duration: 0.9, ease: 'bounce.out' });
          gs.to(b, { rotation: s * (8 + i * 3), duration: 0.9, ease: 'power2.out' });
          if (!room) gs.to(b, { opacity: 0, duration: 0.3, delay: 0.5, onComplete: () => b.remove() });
        }),
    );
  },
  journey(e) {
    const l = e.querySelectorAll('.yr'),
      w = e.querySelector('.wkr'),
      y = e.querySelector('.yrs');
    sc(
      y,
      (p) => {
        const x = p * (l.length - 1);
        l.forEach((a, i) => a.classList.toggle('on', x >= i - 0.04));
        w.style.transform = `translate(${p * (y.clientWidth * 0.8 + 4) + 22}px,${-Math.abs(Math.sin(x * 9)) * 4}px)`;
      },
      0.86,
      0.26,
    );
  },
  work(e) {
    if (gs)
      once(e.querySelector('.nums'), () =>
        e.querySelectorAll('[data-n]').forEach((b, i) => {
          const m = b.textContent.match(/(\d+)(.*)/),
            o = { v: 0 };
          gs.to(o, {
            v: +m[1],
            duration: 1.3,
            delay: i * 0.08,
            ease: 'power3.out',
            onUpdate: () => (b.textContent = Math.round(o.v) + m[2]),
          });
        }),
      );
  },
  ai(e) {
    const d = $('#dck'),
      msg = e.querySelector('.dkm');
    let i = 0;
    const show = () => {
      d.innerHTML = QZ.slice(i, i + 3)
        .map(
          (q, j) =>
            `<div class="crd" style="--i:${j}"><span>${i + j + 1} of ${QZ.length}</span><b>${q[0]}</b><span aria-hidden="true"><i>← AI</i><i>Ritesh →</i></span></div>`,
        )
        .reverse()
        .join('');
      if (i >= QZ.length) {
        d.innerHTML =
          '<div class="crd" style="--i:0;cursor:default"><span>All sorted</span><b>AI makes me faster. It doesn’t replace understanding people.</b><span></span></div>';
        e.querySelector('.dkbt').innerHTML = '<button type="button" data-g="r">Sort again</button>';
      } else hold(d.lastElementChild);
    };
    const sort = (g) => {
      const q = QZ[i],
        c = d.lastElementChild,
        right = g === q[1],
        s = q[1] ? -1 : 1;
      msg.textContent = (right ? 'Yes. ' : 'Not quite. ') + (q[1] ? 'AI does this one.' : 'I keep this one.');
      const put = () => {
        const li = document.createElement('li');
        li.innerHTML = `${q[0]}<small>${q[2]}</small>`;
        e.querySelector(`[data-s="${q[1]}"]`).append(li);
        if (gs) gs.from(li, { opacity: 0, x: -s * 40, duration: 0.4, ease: 'power3.out', clearProps: 'all' });
        i++;
        show();
      };
      if (!gs) return put();
      e.querySelectorAll('.dkbt button').forEach((b) => (b.disabled = true));
      c.classList.add('drag');
      gs.to(c, {
        keyframes: right
          ? [{ x: s * 420, rotation: s * 16, opacity: 0, duration: 0.36, ease: 'power2.in' }]
          : [
              { x: -s * 46, rotation: -s * 4, duration: 0.16 },
              { x: s * 420, rotation: s * 16, opacity: 0, duration: 0.42, ease: 'power2.in' },
            ],
        onComplete: () => {
          put();
          e.querySelectorAll('.dkbt button').forEach((b) => (b.disabled = false));
        },
      });
    };
    const hold = (c) => {
      let x0 = null,
        x = 0;
      c.onpointerdown = (v) => {
        x0 = v.clientX;
        c.setPointerCapture(v.pointerId);
        c.classList.add('drag');
      };
      c.onpointermove = (v) => {
        if (x0 === null) return;
        x = v.clientX - x0;
        c.style.transform = `translateX(${x}px) rotate(${x * 0.05}deg)`;
      };
      c.onpointerup = c.onpointercancel = () => {
        if (x0 === null) return;
        x0 = null;
        c.classList.remove('drag');
        if (Math.abs(x) > 80) {
          if (gs) gs.set(c, { x, rotation: x * 0.05 });
          sort(x < 0 ? 1 : 0);
        } else c.style.transform = '';
        x = 0;
      };
    };
    e.querySelector('.dkbt').onclick = (v) => {
      const g = v.target.closest('button')?.dataset.g;
      if (g === 'r') {
        i = 0;
        msg.textContent = '';
        e.querySelectorAll('[data-s]').forEach((u) => (u.innerHTML = ''));
        e.querySelector('.dkbt').innerHTML =
          '<button type="button" data-g="1">AI</button><button type="button" data-g="0">Ritesh</button>';
        show();
      } else if (g) sort(+g);
    };
    show();
  },
  pal(e) {
    if (gs)
      once(e.querySelector('.pst'), () =>
        gs.from(e.querySelectorAll('.pst > pal-lock,.pst > div > *'), {
          y: 46,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'all',
        }),
      );
  },
  notme(e) {
    if (gs)
      e.querySelectorAll('.tk').forEach((t, i) =>
        once(t, () =>
          gs.from(t.children, {
            y: 24,
            opacity: 0,
            duration: 0.6,
            stagger: 0.5,
            delay: i * 0.25,
            ease: 'power3.out',
            clearProps: 'all',
          }),
        ),
      );
  },
  smile(e) {
    const k = $('#dk'),
      p = k.querySelector('p'),
      b = $('#dkF'),
      k2 = k.querySelector('.k2');
    let dodged = 0;
    k2.onpointerenter = (v) => {
      if (v.pointerType !== 'mouse' || dodged > 1 || k.classList.contains('ok') || stillPage) return;
      dodged++;
      k2.style.transform = `translate(${dodged % 2 ? -70 : 60}px,${dodged % 2 ? 14 : -4}px)`;
    };
    b.onclick = () => {
      const f = k.classList.toggle('ok');
      b.setAttribute('aria-pressed', f);
      k2.style.transform = '';
      dodged = f ? 9 : 0;
      k.querySelector('.k1').textContent = f ? 'Keep plan' : 'Keep my plan';
      k2.textContent = f ? 'Cancel plan' : 'no, I enjoy missing out';
      p.textContent = f ? 'Two equal buttons that say what they do.' : '';
    };
    k.onclick = (v) => {
      const a = v.target.closest('.a');
      if (a)
        p.textContent = k.classList.contains('ok')
          ? a === k2
            ? 'Cancelled. That was easy.'
            : 'Kept. Your choice.'
          : a === k2
            ? 'You found it. Many people won’t.'
            : 'Is that what you came for?';
    };
  },
  reels(e) {
    const f = e.querySelector('.fan');
    sc(f, (p) => f.style.setProperty('--s', p), 0.9, 0.35);
  },
  tools(e) {
    const d = e.querySelector('.dok'),
      t = [...d.querySelectorAll('i')],
      s = e.querySelector('.shf'),
      bk = [...s.children];
    bk.forEach((b, i) => {
      b.onclick = () => {
        const front = bk.find((x) => x.dataset.at === '0');
        [front.dataset.at, b.dataset.at] = [b.dataset.at, '0'];
        bk.forEach((x) => x.setAttribute('aria-pressed', x === b));
        s.nextElementSibling.innerHTML = `<b>${BOOK[i][1]}</b><br>${BOOK[i][2]}`;
      };
    });
    // the front book turns with the mouse, from its spine to its pages
    s.onpointermove = (v) => {
      if (v.pointerType !== 'mouse' || stillPage) return;
      const b = s.getBoundingClientRect();
      s.style.setProperty('--turn', `${(0.5 - (v.clientX - b.x) / b.width) * 76}deg`);
    };
    s.onpointerleave = () => s.style.removeProperty('--turn');
    d.onpointermove = (v) => {
      if (v.pointerType !== 'mouse' || stillPage) return;
      t.forEach((i) => {
        const p = i.parentNode,
          x = p.getBoundingClientRect().x + p.offsetWidth / 2;
        i.style.setProperty('--m', Math.max(0, 1 - Math.abs(v.clientX - x) / 150) ** 1.5);
      });
    };
    d.onpointerleave = () => t.forEach((i) => i.style.setProperty('--m', 0));
  },
  said(e) {
    lit(e.querySelector('.qte'));
  },
  next(e) {
    lit(e.querySelector('.xl'));
  },
  cases: (e) => WALK.start(e),
  proto() {
    if (!live) {
      live = 1;
      const s = document.createElement('script');
      s.src = `${SITE}case-studies/fleetly/prototype.js`;
      document.head.append(s);
    }
  },
};
const once = (el, f) => {
  const o = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        o.disconnect();
        f();
      }
    },
    { threshold: 0.3 },
  );
  o.observe(el);
};
const view = new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)), {
  rootMargin: '0px 0px -8% 0px',
});
const ready = (el) => {
  view.observe(el);
  SET[el.dataset.k]?.(el);
  const h = el.querySelector('h2:not(.xl)');
  if (gs && h) {
    const w = words(h);
    gs.set(w, { yPercent: 110 });
    once(h, () => gs.to(w, { yPercent: 0, duration: 0.8, stagger: 0.028, ease: 'power4.out' }));
  }
};
const row = (k) => `<section class="pt" data-k="${k}" tabindex="-1">${PART[k].h(who)}</section>`;
AG.innerHTML = '<div class="wrap agw ag"></div>' + (ALL ? '' : '<div class="wrap agw more" id="more"></div>');
const ag = AG.querySelector('.ag');
const more = () => {
  // the walk already passes all five case studies
  const l = order(who).filter((k) => !cur.includes(k) && !(cur.includes('cases') && k.startsWith('d_')));
  $('#more').innerHTML = l.length
    ? `<h2>Got another minute?</h2><p style="margin-top:14px">These parts of me didn’t fit. Pick one and I’ll add it.</p><ul>${l.map((k) => `<li><button type="button" data-add="${k}">${PART[k].n}<span>${len(PART[k].m)}</span></button></li>`).join('')}</ul>`
    : '<h2>That’s all of me</h2><p style="margin-top:14px">You’ve met everything I know how to put on a page.</p>';
};
const draw = () => {
  t0 = new Date();
  subs = [];
  cur = ALL ? ALL.split(' ') : pick(who, T);
  WALK.tick = () => (WALK.k = 0);
  ag.innerHTML = cur
    .filter((k) => !(cur.includes('cases') && k.startsWith('d_')))
    .map(row)
    .join('');
  L = [...ag.children];
  L.forEach(ready);
  if (!ALL) more();
  tickAll();
};

// ---- the ruler. Ritesh carries the minutes along it, and the visitor drags Ritesh
const MIN = 1,
  MAX = 30,
  at = (window.rulerAt = { v: 5, l: 0, x: 0, f: 1 }),
  ink0 = { g: 1 };
let go = () => {},
  base = 0,
  X0 = 0,
  wx = 32, // the left edge of the page, --wx in site.css
  per = 1;
if (D) {
  D.innerHTML = `<svg viewBox="-60 -100 120 102" aria-hidden="true"><g id="wb"><g class="la">${LEG(-1)}</g><g class="lb">${LEG(1)}</g>${TORSO}<g class="ar">${arm(-1, 'up')}${arm(1, 'up')}</g><g class="ad">${arm(-1, 'down')}${arm(1, 'down')}</g>${HEAD}</g></svg><span class="tip" id="tip">Drag me</span>`;
  Object.entries({
    role: 'slider',
    tabindex: 0,
    'aria-label': 'Minutes you have',
    'aria-valuemin': MIN,
    'aria-valuemax': MAX,
  }).forEach(([k, v]) => D.setAttribute(k, v));
  const S = $('#who'),
    B = $('#big'),
    R = $('#rz'),
    wb = $('#wb'),
    la = D.querySelector('.la'),
    lb = D.querySelector('.lb');
  B.innerHTML =
    ('<span><span>' + [...'0123456789'].map((n) => `<i>${n}</i>`).join('') + '</span></span>')
      .repeat(2)
      .replace('<span>', '<span style="width:0">') + '<small>min</small>';
  const dg = [...B.querySelectorAll('span>span')];
  S.innerHTML = Object.entries(WHO)
    .map(([k, [t]]) => `<option value="${k}">${t}</option>`)
    .join('');
  const fit = () => (S.previousElementSibling.textContent = WHO[who][0]);
  fit();
  // one tick every 15 seconds, or every minute where there is no room. It runs past both ends of the 1 to 30 it measures
  let N = 0,
    sub = 4,
    tks = [],
    nums = [];
  const lay = () => {
    const W = innerWidth,
      h = innerHeight,
      r = $('#stage').getBoundingClientRect();
    wx = parseFloat(getComputedStyle($('#hin').firstElementChild).marginLeft);
    const edge = W > 860 ? wx + 140 : 54;
    if (W <= edge * 2) return; // a tab opened in the background has no real width until it is shown
    base = r.bottom - (h <= 500 && W >= 560 ? 62 : W > 860 ? (h < 760 ? 78 : 108) : 96);
    X0 = edge;
    per = (W - edge * 2) / (MAX - 1);
    sub = per > 30 ? 4 : 1;
    const len = Math.max(W, h) + 240,
      k = Math.ceil(edge / (per / sub)),
      n = Math.ceil(len / (per / sub)) + k;
    if (N !== n + sub / 10) {
      N = n + sub / 10;
      R.innerHTML =
        '<u></u><u></u>' +
        '<i></i>'.repeat(n) +
        [1, 5, 10, 15, 20, 25, 30].map((m) => `<b data-m="${m}">${m}</b>`).join('');
      tks = [...R.querySelectorAll('i')];
      nums = [...R.querySelectorAll('b')];
      R.k = k;
    }
    tks.forEach((t, i) => {
      t._x = X0 + ((i - k) * per) / sub;
      t.style.left = t._x - 0.75 + 'px';
      t._b = (i - k) % sub ? 0.2 : ((i - k) / sub + 1) % 5 ? 0.4 : 0.62;
    });
    nums.forEach((b) => (b.style.left = X0 + (b.dataset.m - 1) * per + 'px'));
    R.style.width = len + 'px';
    [...R.querySelectorAll('u')].forEach((u, i) => (u.style.background = i ? '#111' : '#b3bdce'));
  };
  // p: 0 on the hero, 1 once the ruler hangs beside the text and Ritesh stands in the corner
  go = (p, big) => {
    const W = innerWidth,
      h = innerHeight,
      r = $('#stage').getBoundingClientRect(),
      y = base + (p || hero.classList.contains('np') || stillPage ? r.bottom - R._b0 : 0),
      x = X0 + (at.v - 1) * per,
      ww = D.offsetWidth,
      u = ww / 120,
      sq = ((0.13 * (at.v - 1)) / 29) * (1 - p),
      wk = WALK.k,
      lean = wk ? WALK.l : at.l,
      amp = Math.min(1, Math.abs(lean) / 3),
      ph = (wk ? WALK.x : x) / (u * 9),
      bob = Math.abs(Math.sin(ph)) * amp * 4 * u,
      lp = (a, b, t = p) => a + (b - a) * t;
    const s = lp(lp(1, big ? Math.min(0.62, 1.054 / u) : 0.4 / (u / 1.33)), WALK.s / u, wk),
      cx = lp(lp(x, big ? wx + 20 : 34), WALK.gx, wk),
      cy =
        lp(lp(y - 1.5, big ? 104 : 56), WALK.gy, wk) - Math.sin(Math.PI * p) * h * 0.05 - Math.sin(Math.PI * wk) * 60;
    D.style.transform = `translate(${cx - ww / 2}px,${cy - D.offsetHeight}px) scale(${s})`;
    D.classList.toggle('dk', p > 0.03 && !(wk && WALK.up));
    D.classList.toggle('wlkn', wk > 0);
    const f = wk ? WALK.f : p > 0.03 ? 1 : at.f; // the mascot faces the way it is dragged
    D.style.setProperty('--fx', f);
    wb.setAttribute('transform', `translate(0 ${-bob / u}) rotate(${lean}) scale(${f * (1 + sq * 0.5)} ${1 - sq})`);
    la.setAttribute('transform', `translate(0 ${-Math.max(0, Math.sin(ph)) * amp * 6})`);
    lb.setAttribute('transform', `translate(0 ${-Math.max(0, -Math.sin(ph)) * amp * 6})`);
    if (p < 0.3) {
      const bw = B.offsetWidth,
        sm = B.lastElementChild.offsetWidth + 14,
        l = Math.max(big || W > 860 ? wx : 16, Math.min(W - (W > 860 ? 36 : 16) - bw, x - (bw - sm) / 2));
      B.style.transform = `translate(${l + at.l * 1.5}px,${y - u * 90 * (1 - sq) - bob - B.offsetHeight - 6}px) rotate(${at.l * 0.25}deg)`;
    }
    B.style.opacity = (1 - clamp01(p * 5)) * clamp01(ink0.g * 2);
    R.style.transform = big
      ? `translate(${lp(0, wx + 178, clamp01(p * 1.25))}px,${lp(y, 0, clamp01(p * 1.25))}px) rotate(${90 * clamp01(p * 1.25)}deg)`
      : `translateY(${y}px)`;
    R.style.opacity = p >= 0.98 || !big ? 1 - clamp01((big ? 1 : 2.2) * p) : 1;
    if (p < 1) {
      const q = clamp01(p * 1.5),
        rg = 62;
      tks.forEach((t) => {
        const near = Math.exp(-(((t._x - x) / rg) ** 2)),
          g = clamp01(ink0.g * 1.35 - (t._x / W) * 0.35);
        t.style.transform = `scaleY(${(t._b + (1 - q) * (0.98 - t._b) * near) * g})`;
        const of = t._x > x + 1;
        if (t._o !== of) {
          t._o = of;
          t.classList.toggle('of', of);
        }
      });
      const [u1, u2] = R.querySelectorAll('u');
      u1.style.transform = `scaleX(${ink0.g})`;
      u2.style.transform = `scaleX(${x / R.offsetWidth})`;
      u1.style.opacity = u2.style.opacity = 1 - q;
      nums.forEach((b) => {
        b.style.opacity = (1 - clamp01(p * 6)) * ink0.g;
        b.style.color = +b.dataset.m === T ? '#111' : '';
      });
    }
  };
  let wait = 0,
    used = false,
    on = false;
  const say = () => {
    const n = pick(who, T).length,
      all = n === order(who).length;
    [(T / 10) | 0, T % 10].forEach((d, i) => (dg[i].style.transform = `translateY(${-d * 10}%)`));
    dg[0].parentNode.style.width = T < 10 ? 0 : '';
    dg[0].style.opacity = T < 10 ? 0 : 1;
    $('#start').textContent = all ? 'Show me everything' : `Show me ${n} things about you`;
    D.setAttribute('aria-valuenow', T);
    D.setAttribute('aria-valuetext', `${T} ${T === 1 ? 'minute' : 'minutes'}, ${n} parts`);
  };
  const step = () => {
      const x = at.v * per,
        d = x - at.x;
      at.x = x;
      if (Math.abs(d) > 0.5) at.f = Math.sign(d);
      at.l += (Math.max(-9, Math.min(9, d * 0.9)) - at.l) * 0.3;
      tickHero();
    },
    rest = () => gs.to(at, { l: 0, duration: 0.35, ease: 'power2.out', onUpdate: tickHero });
  const setT = (t, drag) => {
    const c = Math.max(MIN, Math.min(MAX, t)),
      n = Math.round(c);
    if (n !== T) {
      T = n;
      say();
      clearTimeout(wait);
      wait = setTimeout(draw, 220);
    }
    const v = drag ? c : n;
    if (!gs) {
      at.v = v;
      return tickHero();
    }
    at.x = at.v * per;
    gs.to(at, {
      v,
      duration: drag ? 0.22 : Math.min(1.1, 0.3 + Math.abs(at.v - v) * 0.06),
      ease: drag ? 'power2.out' : 'power2.inOut',
      overwrite: true,
      onUpdate: step,
      onComplete: rest,
    });
  };
  const hint = () => {
      if (!used) {
        used = true;
        gs && gs.killTweensOf('#tip');
        $('#tip').style.opacity = 0;
      }
    },
    min = (e) => (e.clientX - X0) / per + 1;
  let off = 0,
    aim = 5;
  const hold = (e) => {
      if (e.button) return;
      const me = D.contains(e.target);
      on = true;
      hint();
      aim = T;
      off = me ? at.v - min(e) : 0;
      e.currentTarget.setPointerCapture(e.pointerId);
      if (!me) setT((aim = min(e)));
    },
    move = (e) => {
      if (on) setT((aim = min(e) + off), true);
    },
    drop = () => {
      if (on) {
        on = false;
        setT(aim);
      }
    };
  [D, $('#stage')].forEach((z) => {
    z.onpointerdown = hold;
    z.onpointermove = move;
    z.onpointerup = z.onpointercancel = drop;
  });
  D.onkeydown = (e) => {
    const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5, Home: -30, End: 30 }[
      e.key
    ];
    if (d) {
      e.preventDefault();
      hint();
      setT(T + d);
    }
  };
  S.onchange = () => {
    who = S.value;
    fit();
    say();
    draw();
  };
  $('#start').onclick = () => $('#sheet').scrollIntoView({ behavior: stillPage ? 'auto' : 'smooth' });
  $('#dkb').onclick = () => scrollTo({ top: 0, behavior: stillPage ? 'auto' : 'smooth' });
  $('#rul').innerHTML = '<i></i>'.repeat(Math.ceil(Math.max(screen.height, innerHeight, 1600) / 12) + 8);
  say();
  D.lay = () => {
    lay();
    R._b0 = $('#stage').getBoundingClientRect().bottom + (hero.classList.contains('np') || stillPage ? scrollY : 0);
  };
  if (gs) {
    at.v = 1;
    ink0.g = 0;
    const tl = gs.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero h1', { y: 44, opacity: 0, duration: 0.8, clearProps: 'all' }, 0.05)
      .from('.hero .lead,.hero .go', { y: 20, opacity: 0, duration: 0.7, stagger: 0.1, clearProps: 'all' }, 0.25)
      .to(ink0, { g: 1, duration: 1, ease: 'power2.inOut', onUpdate: tickHero }, 0.2)
      .to(at, { v: 5, duration: 1.2, ease: 'power1.inOut', onUpdate: step, onComplete: rest }, 0.7)
      .from(
        '#tip',
        { opacity: 0, scale: 0.6, transformOrigin: '0 100%', duration: 0.35, ease: 'back.out(2)', clearProps: 'all' },
        1.9,
      );
  }
}
const prog = () => {
  const h = innerHeight,
    q =
      stillPage || hero.classList.contains('np')
        ? $('#sheet').getBoundingClientRect().top < 20
          ? 1
          : 0
        : clamp01(scrollY / (h * 0.72));
  return q * q * (3 - 2 * q);
};
function tickHero() {
  go(prog(), innerWidth >= 1100);
}
// everything that follows the scroll: the ruler, Ritesh, the label and the parts
function tickAll() {
  const h = innerHeight,
    W = innerWidth;
  WALK.tick(h, W >= 1100);
  if (D) {
    const big = W >= 1100,
      p = prog(),
      np = stillPage || hero.classList.contains('np');
    go(p, big);
    const inn = $('#hin');
    if (!np) {
      inn.style.opacity = 1 - clamp01(p * 1.9);
      inn.style.visibility = p > 0.6 ? 'hidden' : '';
    }
    const k = $('#dkb');
    k.classList.toggle('on', p > 0.98);
    k.style.cssText = big
      ? `left:${wx - 8}px;top:36px;width:60px;height:70px`
      : 'left:10px;top:6px;width:50px;height:50px';
    // which part is being read, and how much time is left
    const line = h * 0.42;
    let i = -1,
      done = 0,
      tot = sum(cur);
    L.forEach((e, j) => {
      const b = e.getBoundingClientRect();
      if (b.top <= line) {
        i = j;
        done += mins(e.dataset.k) * clamp01((line - b.top) / b.height);
      }
    });
    const left = Math.max(0, tot - done),
      end = $('#pal').getBoundingClientRect().top < (big ? 230 : 62),
      away = WALK.k > 0.02,
      onn = p > 0.98 && i >= 0 && !end && !(big && away);
    D.style.opacity = end ? 0 : 1;
    k.style.visibility = end || away ? 'hidden' : '';
    const nw = $('#now');
    nw.classList.toggle('on', onn);
    nw.style.cssText = big ? `left:${wx}px;top:118px` : '';
    if (i >= 0) {
      $('#nn').textContent = (away && WALK.name) || PART[L[i].dataset.k].n;
      $('#nl').textContent =
        left < 0.04
          ? 'That’s your time'
          : left < 1
            ? Math.ceil((left * 60) / 5) * 5 + ' sec left'
            : Math.ceil(left) + ' min left';
    }
    if (big) {
      const R = $('#rul'),
        c = $('#clk'),
        o = onn && L[0].getBoundingClientRect().top < h * 0.5;
      R.classList.toggle('on', o);
      R.style.left = wx + 118 + 'px';
      // the ruler ends where the walk begins, so it never runs through the walk's title
      const top = ag.querySelector('.wlk')?.getBoundingClientRect().top;
      R.style.bottom = (top > 0 ? Math.max(0, h - top) : 0) + 'px';
      c.classList.toggle('on', o);
      c.style.left = wx + 'px';
      c.style.top = line - 11 + 'px';
      c.textContent = hm(new Date(+t0 + done * 6e4));
      if (o) {
        const off = scrollY % 60;
        [...R.children].forEach((t, j) => {
          const y = j * 12 - off;
          t.style.transform = `translateY(${y}px) scaleX(${(j % 5 ? 0.18 : 0.34) + 0.62 * Math.exp(-(((y - line) / 30) ** 2))})`;
          t.className = Math.abs(y - line) < 6.1 ? 'm' : '';
        });
      }
    }
  }
  subs.forEach((f) => f());
}
const size = () => {
  if (hero) {
    hero.classList.remove('np');
    hero.classList.toggle('np', $('#hin').offsetHeight > innerHeight + 2);
    D.lay();
  }
};
size();
draw();
addEventListener(
  'scroll',
  () => {
    tickAll._ ||= requestAnimationFrame(() => {
      tickAll._ = 0;
      tickAll();
    });
  },
  { passive: true },
);
addEventListener('resize', () => {
  size();
  tickAll();
});
document.fonts.ready.then(() => {
  size();
  tickAll();
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  const k = b.dataset.add;
  cur.push(k);
  ag.insertAdjacentHTML('beforeend', row(k));
  const n = ag.lastElementChild;
  L.push(n);
  ready(n);
  more();
  n.focus({ preventScroll: true });
  n.scrollIntoView({ behavior: stillPage ? 'auto' : 'smooth' });
});
// the drawings look at the pointer
if (!stillPage && matchMedia('(hover:hover)').matches)
  addEventListener(
    'pointermove',
    (e) => {
      const s = document.documentElement.style;
      s.setProperty('--ex', (e.clientX / innerWidth - 0.5) * 5 + 'px');
      s.setProperty('--ey', (e.clientY / innerHeight - 0.5) * 4 + 'px');
    },
    { passive: true },
  );
