// The stories behind the six playground projects, from Ritesh's own project pages
const im = (f, alt, w, h, c = '') =>
    `<img src="${SITE}playground/images/${f}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy" class="${c}">`,
  sec = (t, b) => `<section><h3>${t}</h3><div>${b}</div></section>`;
// for the two apps: a way in, and three real screens
const tryApp = (k, logo, more) =>
  `<div class="tryit"><img src="${SITE}playground/${k}/images/${logo}" alt="" width="64" height="64"><button type="button" class="lk" data-proto="${k}">Use the prototype</button>${more}</div>`;
const phones = (k, l) =>
  `<figure class="phs">${l.map(([f, alt, t]) => `<div><img src="${SITE}playground/${k}/images/phone-${f}.webp" alt="${alt}" width="494" height="1039" loading="lazy"><p>${t}</p></div>`).join('')}</figure>`;
const tbl = (h, r) =>
  `<div class="tb"><table><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr>${r.map((l) => `<tr>${l.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const STORY = {
  dreamvault: {
    t: 'DreamVault',
    h: 'Saving, turned into something you can watch being built',
    p: 'People know they should save, and still don’t. Spending gives an instant reward. Saving gives a number you don’t feel. So in DreamVault, every rupee adds a visible part of the thing you’re saving for.',
    m: [
      ['Type', 'Research and app design'],
      ['Timeline', '3 days'],
      ['Domain', 'Fintech'],
      ['Role', 'Product designer'],
    ],
    b:
      `<figure>${im('dreamvault-hand', 'A hand holding a phone with a savings goal for a game console, 66% built', 1400, 985)}</figure>` +
      sec(
        'The reframe',
        '<p class="big">The brief described a knowledge gap. The real problem was a behaviour gap.</p><p>The assignment said people don’t know how much to save. They do know, roughly. The mind gives more weight to a reward today than to one next year. So the design had to make the future visible now, reward every deposit, and turn one good intention into a habit.</p>',
      ) +
      sec(
        'Two people, one screen',
        tbl(
          ['Who', 'Arrives feeling', 'Needs'],
          [
            [
              'The first-timer',
              'Hopeful, with doubt. Has only ever saved what’s left',
              'An early, easy win. Never a red “falling short”',
            ],
            [
              'The one who drifted',
              'Guilty. Added once, then stopped',
              'To see progress already made, and an easy way back',
            ],
          ],
        ) + '<p>That gave me one rule for every word, colour and nudge: <b>never punish, always pull forward.</b></p>',
      ) +
      `<figure class="duo">${im('dreamvault-two', 'Two phones: choosing an amount and date, and inviting friends to a vault', 1400, 1038)}${im('dreamvault-win', 'A phone showing Nice progress after a deposit', 1257, 1400)}</figure>` +
      sec(
        'The missing step',
        '<p>The brief went from choosing a goal straight to saving. It never asked if the goal was realistic. People set an impossible monthly target, hit it once, miss the second month and quit.</p><p>So as soon as there’s an amount and a date, the app answers in plain words: “₹17,500 a month feels comfortable for 3 people”, or “That’s aggressive. Want to push the date?”</p>',
      ) +
      sec(
        'The hardest call',
        '<p><b>Show what everyone gave, without making it a contest.</b> Trust needs exact amounts when it’s other people’s money. But bars of different lengths read as a leaderboard, and the person giving least is the one most likely to leave.</p><p>So amounts are shown, never ranked and never compared. The shared object comes first.</p>',
      ) +
      sec(
        'What already exists',
        tbl(
          ['App', 'Does well', 'The gap'],
          [
            ['Monzo Pots', 'Named goals, shared pots, photos', 'A bar and a still picture. Nothing builds'],
            ['Revolut Pockets', 'Pooling with friends', 'No picture of the goal, no story'],
            ['Qapital', 'Right psychology, no leaderboards on purpose', 'No single dream object'],
            ['Fortune City', 'A city that grows from your money', 'Tracks spending, not one goal'],
          ],
        ),
      ) +
      sec(
        'What I still need to prove',
        '<ul><li>Does building an object beat a plain progress bar? Compare deposits and 30-day return, with everything else the same.</li><li>Do shown amounts help or hurt the person giving less?</li><li>Is “that’s aggressive” useful, or does it put people off?</li></ul><p>If the object doesn’t win the first test, the whole idea needs rethinking.</p>',
      ) +
      '<p style="margin-top:44px"><a class="lk" href="' +
      SITE +
      'playground/landing-pages/dreamvault.html">Open the landing page</a></p>',
  },
  fastcred: {
    t: 'FastCred',
    h: 'Credit you can feel before you take it',
    p: 'Young shoppers don’t ask “Can I get credit?” They ask “Will next month still be okay?” FastCred answers that on the product page, before checkout.',
    m: [
      ['Type', 'Research, exploration'],
      ['Timeline', '3 days'],
      ['Domain', 'Fintech'],
      ['Role', 'Product designer'],
    ],
    b:
      `<figure>${im('fastcred-street', 'Two phones showing what is due this month, over a street photo', 1400, 788)}</figure>` +
      sec(
        'What I looked into',
        '<p>How young online shoppers think about credit, affordability and buying in instalments. I used user interviews, a competitor analysis and a look at real shopping behaviour.</p>',
      ) +
      sec(
        'The idea',
        '<p class="big">Put the monthly cost, and how comfortable it is, next to the price.</p><p>Each plan is checked against what’s already due this month. The product page says whether it’s “within your comfort zone”, so the answer comes before the commitment and not after it.</p>',
      ) +
      `<figure class="duo">${im('fastcred-shop', 'A product page with an instalment plan marked within your comfort zone', 1400, 1050)}${im('fastcred-plan', 'A payment schedule with three equal instalments', 1119, 1400)}</figure>` +
      sec(
        'After the purchase',
        '<p>The home screen starts with one number: what’s left to pay this month, against a limit. Below it are the next due date, a payback score that rewards paying on time, and every active plan. No hidden charges, and no penalty for paying early.</p>',
      ) +
      `<figure>${im('fastcred-home', 'A phone showing the amount due this month and a payback score', 1400, 1050)}</figure>` +
      '<p style="margin-top:44px"><a class="lk" href="' +
      SITE +
      'playground/landing-pages/fastcred.html">Open the landing page</a></p>',
  },
  loop: {
    t: 'Loop',
    h: 'Support that feels human, even when AI is helping',
    p: 'Loop is an AI assistant for support teams. I designed its marketing page and the inbox behind it, as one story: AI does the drafting, and a person always makes the decision.',
    m: [
      ['Type', 'Web design, landing page and portal'],
      ['Timeline', '2 days'],
      ['Domain', 'AI and SaaS'],
      ['Role', 'UX designer'],
    ],
    b:
      `<figure>${im('loop-hero', 'The Loop landing page on a monitor', 1400, 1050)}</figure>` +
      sec(
        'The idea',
        '<p class="big">AI that works with your team, not instead of it.</p><p>The hero doesn’t describe the product, it shows it. Under the headline sits a real ticket with a draft already written, so a visitor understands Loop before scrolling.</p>',
      ) +
      sec(
        'Three ideas in the inbox',
        '<ul><li><b>Nothing sends on its own.</b> Approve, edit or escalate. Those are the only ways out of a ticket.</li><li><b>Every draft shows its reasons.</b> A confidence score, the policy it used and similar tickets sit beside the reply.</li><li><b>Tone is visible.</b> A label says how the draft sounds, so an agent can change it before the customer hears it.</li></ul>',
      ) +
      `<figure>${im('loop-inbox', 'The Loop inbox with a ticket, an AI draft and order details', 1400, 1050)}</figure>`,
  },
  walletpay: {
    t: 'Wallet Pay',
    h: 'One simple place for everyday money',
    p: 'A redesign of a payment app for Saudi Arabia. People had wallets, transfers, bills and shopping spread over several services. They wanted one place that felt clear and safe.',
    m: [
      ['Type', 'App redesign'],
      ['Timeline', '15 days'],
      ['Domain', 'Fintech'],
      ['Role', 'Product designer'],
    ],
    b:
      `<figure>${im('walletpay-two', 'Two phones: the wallet balance and a loan offer', 1400, 788)}</figure>` +
      sec(
        'What I looked into',
        '<p>User needs, money habits, competitor patterns and everyday journeys, to find where people get stuck. I mapped the main uses: wallets, payments, transfers, bills, spending and shopping.</p>',
      ) +
      sec(
        'The key insight',
        '<p class="big">Wallet first. Everything else is one step away.</p><p>Balance, top up and send are the first things on screen. Scan sits in the centre of the menu, where the thumb already is. Bills, rewards and offers follow, and appear when they’re relevant.</p>',
      ) +
      `<figure class="duo">${im('walletpay-home', 'The home screen with transfers, bills and savings', 1400, 1043)}${im('walletpay-rewards', 'The rewards screen on blue fabric', 1120, 1400)}</figure><figure>${im('walletpay-hand', 'A person holding out a phone with the rewards screen', 1400, 1050)}</figure>` +
      '<p style="margin-top:44px"><a class="lk" href="' +
      SITE +
      'playground/landing-pages/walletpay.html">Open the landing page</a></p>',
  },
  sellbook: {
    t: 'Sellbook',
    h: 'A shop’s back office, vibe coded',
    p: 'Small shops run on WhatsApp chats and memory. Sellbook is one place where an order is taken, packed, billed and paid. I described what the shop needed, and Claude Code wrote, tested and secured the app.',
    m: [
      ['Type', 'Vibe coding'],
      ['Timeline', 'First version in 3 days, still growing'],
      ['Domain', 'Orders, bills and payments'],
      ['Role', 'Direction, rules and decisions'],
    ],
    b:
      tryApp(
        'sellbook',
        'logo.webp',
        '<a class="lk alt" href="https://riteshshete.github.io/sellbook/" target="_blank" rel="noopener">Open the live app</a>',
      ) +
      phones('sellbook', [
        [
          'order',
          'Adding an order for Mrs. Rao: two gift boxes, due tomorrow',
          '<b>Take the order.</b> Speak it in Marathi, Hindi or English, or type it.',
        ],
        [
          'bill',
          'The order with its bill and a payment code',
          '<b>Send the bill.</b> Its number and payment code are made on the phone.',
        ],
        [
          'money',
          'Unpaid orders, sorted by how many days they have waited',
          '<b>Chase the money.</b> Every unpaid order, by how long it has waited.',
        ],
      ]) +
      sec(
        'What it does',
        '<ul><li><b>Remembers customers.</b> Names, numbers and usual items fill in from past orders.</li><li><b>Moves the order along.</b> New, ready, delivered. Every step can be undone.</li><li><b>Bills on WhatsApp.</b> The phone draws the bill with your payment code and shares it.</li><li><b>Shows where you stand.</b> What to prepare today, what’s sold, what’s collected and what’s pending.</li><li><b>Opens a shop.</b> The same product list is also an online shop with its own link and a poster to print. Orders from there land in the same book.</li></ul>',
      ) +
      `<figure>${im('sellbook-book', 'Drawing: a small character pushing a box across an open book, from new to ready, then a bill to WhatsApp', 1400, 788, 'frame')}</figure>` +
      sec(
        'How it was built',
        '<p class="big">I steered the decisions. Claude did the typing.</p><p>I wrote a plan and set the rules, then let Claude Code build one milestone at a time. A change only counted as done once it passed type checks, linting, tests and a build. After that came a security audit of the code, which came back clean.</p>',
      ) +
      `<figure class="duo">${im('sellbook-track', 'Drawing: delivery and payment as two separate railway tracks', 1400, 788, 'frame')}${im('sellbook-undo', 'Drawing: every version of an order pinned to a line', 1400, 788, 'frame')}</figure>` +
      sec(
        'Proof it’s not a toy',
        '<ul><li>More than 700 automated tests</li><li>Row-level security on every table, and private file storage</li><li>A bin instead of delete, version history per order, and an activity log</li><li>Runs entirely on free tiers</li></ul><p>React, TypeScript, Tailwind and Supabase, hosted on GitHub Pages.</p><p><a class="lk" href="https://github.com/RiteshShete/sellbook" target="_blank" rel="noopener">Read the code on GitHub</a></p>',
      ) +
      `<figure class="duo">${im('sellbook-bill', 'Drawing: how a bill is numbered, drawn on the phone and stored', 1400, 788, 'frame')}${im('sellbook-safe', 'Drawing: the app files, the phone and the database', 1400, 788, 'frame')}</figure><p class="cap">The app is real. The shop, its customers and its amounts are samples.</p>`,
  },
  pal: {
    t: 'Pal',
    h: 'An assistant that keeps my day on my own phone',
    p: 'I want one place for my tasks, routines, reminders and everything I save, and I want it to help me decide, not only store things. Pal does this, and its AI runs on the phone itself.',
    m: [
      ['Type', 'My own product, vibe coded'],
      ['Status', 'Version 1.0, still growing'],
      ['Platform', 'Android, and an iPhone version in testing'],
      ['Role', 'Idea, design and decisions'],
    ],
    b:
      tryApp(
        'pal',
        'logo.svg',
        '<a class="lk alt" href="https://github.com/RiteshShete/mypal" target="_blank" rel="noopener">Read the code on GitHub</a>',
      ) +
      phones('pal', [
        [
          'today',
          'Today in Pal: a check-in, the three tasks that matter and what is next',
          '<b>Start the day.</b> How do I feel, and which three things matter?',
        ],
        [
          'ask',
          'A question about saved articles, with an answer and its source',
          '<b>Ask what I saved.</b> Every answer names where it came from.',
        ],
        [
          'lock',
          'A reminder on the lock screen with Complete and Snooze',
          '<b>Get told in time.</b> I can finish a task from the lock screen.',
        ],
      ]) +
      sec(
        'The rules it follows',
        '<p class="big">AI suggests. I decide.</p><ul><li><b>Save now, sort later.</b> Sharing something to Pal takes a second. Summing it up happens afterwards.</li><li><b>Private by default.</b> Tasks, moods and history stay on the phone.</li><li><b>Say why.</b> Each pick and each suggestion comes with its reason, and nothing changes until I accept it.</li></ul>',
      ) +
      sec(
        'What it does',
        '<ul><li><b>Today.</b> The top three tasks, what’s next, the day’s plan and a workout.</li><li><b>Learning.</b> Reading is only the first step. A saved article can be consumed, understood and applied.</li><li><b>Check-ins.</b> Mood and energy, morning and evening.</li><li><b>Weekly review.</b> What I planned against what I did. When there isn’t enough to go on, it says so.</li><li><b>Voice.</b> Say “add a task” or ask what to focus on. Nothing is saved until I confirm.</li></ul>',
      ) +
      '<figure class="wdg"><pal-today></pal-today><pal-mood></pal-mood><pal-workout></pal-workout><pal-capture></pal-capture></figure><p class="cap">Four widgets, so a lot gets done without opening the app. They work: add a task on the last one, and it lands on the first.</p>' +
      sec(
        'How it’s built',
        '<p>The Android app is Kotlin and Jetpack Compose. The iPhone version is React Native, with Swift for the reminders, sharing and widgets.</p><p>The AI is Gemma 3 1B, a small model that runs on the phone. It’s on Android first. It’s optional, and everything except summaries and Ask works without it.</p><ul><li>Almost 300 automated tests</li><li>Reminders survive a restart, a new time zone and a changed clock</li></ul><p class="cap">The Android app is out, and the iPhone version isn’t in the App Store yet. The iPhone screens on this page show the design, and the day, the articles and the answer in them are samples.</p>',
      ),
  },
  chowki: {
    t: 'Chowki',
    h: 'A watchman for the things you own',
    p: 'Someone in their fifties with several properties isn’t worried about mess. They’re worried about the problem they won’t hear of until a buyer’s lawyer finds it.',
    m: [
      ['Type', 'Research, exploration'],
      ['Timeline', '5 days'],
      ['Domain', 'Property and fintech'],
      ['Role', 'Product designer'],
    ],
    b:
      sec(
        'Why not a document locker?',
        '<p class="big">A locker only holds what you already thought to put in it.</p><p>It can’t answer “Is everything alright, and would I know if it wasn’t?” So Chowki changes the unit of the product from the document to the property.</p>',
      ) +
      sec(
        'How it works',
        '<ul><li>You claim what’s yours.</li><li>Chowki fetches the record from the source.</li><li>Every few days it checks again and compares.</li><li>If something moved, you get one sentence: what changed, and what it costs to fix now or later.</li></ul>',
      ) +
      `<figure>${im('chowki-board', 'A research board with user questions, flows and dead ends', 925, 915, 'frame')}</figure>` +
      sec(
        'The rule I designed around',
        '<p class="big">When we can’t see the record, we say so.</p><p>Silence that looks like safety is the one failure this product can’t afford. So “we couldn’t check” is its own state, with its own words. It never looks like “all good”.</p>',
      ) +
      `<figure>${im('chowki-wires', 'Wireframes for onboarding, property records and alerts', 1400, 787, 'frame')}</figure>` +
      '<p style="margin-top:44px"><a class="lk" href="' +
      SITE +
      'playground/chowki/index.html">Walk the full night round</a></p>',
  },
};
