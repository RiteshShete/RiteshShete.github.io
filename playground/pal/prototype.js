// Pal on an iPhone: one morning, from the check-in to a finished task. The day in it is made up.
(() => {
  const { MOOD, ENERGY, face, ring, svg, solid, TICK } = window.PAL;
  const I = {
    today: '<rect x="4" y="5" width="16" height="15" rx="4"/><path d="M4 10h16M8.5 3v3.5M15.5 3v3.5"/>',
    inbox: '<path d="M4 13.5 6.5 5h11L20 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 13.5h4.5l1.5 2.5h4l1.5-2.5H20"/>',
    tasks: '<path d="m4 7 1.5 1.5L8.5 5.5M4 16l1.5 1.5 3-3M12 7h8M12 16h8"/>',
    ask: '<path d="M12 4c4.7 0 8.5 3.2 8.5 7.3s-3.8 7.3-8.5 7.3c-1 0-2-.2-2.9-.5L4.5 20l1.3-3.6C4.3 15.1 3.5 13.3 3.5 11.3 3.5 7.2 7.3 4 12 4z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    go: '<path d="M9 6l6 6-6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    find: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    Article: '<path d="M6 3.5h8l4 4v13H6zM9.5 12h5M9.5 15.5h5"/>',
    Video: '<rect x="3.5" y="5" width="17" height="14" rx="4"/><path d="m10.5 9 4.5 3-4.5 3z"/>',
    Podcast: '<path d="M4.5 15v-2.5a7.5 7.5 0 0 1 15 0V15M4.5 14h3v5.5h-3zM16.5 14h3v5.5h-3z"/>',
    spark: '<path d="M12 4l1.9 5.6L19.5 11.5l-5.6 1.9L12 19l-1.9-5.6L4.5 11.5l5.6-1.9z"/>',
  };
  const SAVED = [
    {
      t: 'Empty states people can act on',
      k: 'Article',
      by: 'Interface Notes',
      on: 'Yesterday',
      s: 'An empty screen is the first thing a new user meets. Say what belongs here, why it’s empty, and give one button to start.',
      l: [
        'Say what belongs on the screen, not only that it’s empty.',
        'Give one clear first step.',
        'Never leave a blank screen after an error.',
      ],
      why: 'Matches the design notes you send at 11:00',
    },
    {
      t: 'Small models, big prompts',
      k: 'Video',
      by: 'Local AI Lab',
      on: 'Yesterday',
      s: 'Short prompts with one job each work better on small models than one long prompt.',
      l: ['One job per prompt.', 'Show an example of a good answer.', 'Check the answer before you show it.'],
      why: 'You started it and stopped halfway',
    },
    {
      t: 'How SQL indexes work, drawn by hand',
      k: 'Article',
      by: 'Backend Sketches',
      on: 'Monday',
      s: 'An index is a sorted copy of one column. It makes reading fast and writing a little slower.',
      l: ['Index the columns you search by.', 'Every index costs time when you write.', 'Measure before you add one.'],
      why: 'You saved three things about databases',
    },
    {
      t: 'Running your first 5K',
      k: 'Podcast',
      by: 'Slow Miles',
      on: 'Sunday',
      s: 'Run slowly enough to talk, and add distance once a week, not every day.',
      l: ['Go slower than you think.', 'Rest is part of the plan.', 'One longer run a week.'],
      why: '',
    },
  ];
  const TODO = [
      ['notes', 'Send the design notes', 'Today, 11:00', 1],
      ['login', 'Fix the login error', 'Today, 16:00'],
      ['bank', 'Call the bank', 'Today'],
      ['call', 'Call Aarav at five', 'Today, 17:00'],
      ['train', 'Book the train', 'Tomorrow'],
      ['domain', 'Renew the domain', 'Friday'],
      ['shoes', 'Order running shoes', 'No date'],
    ],
    DAY = [
      ['9:30', 'Send the design notes', '1 h 30 min', '#5254d1', 'notes'],
      ['13:00', 'Lunch and a walk', '45 min', '#8b8b94'],
      ['15:00', 'Fix the login error', '1 h 30 min', '#5254d1', 'login'],
      ['18:00', 'Strength training', '40 min', '#55b82e'],
      ['21:00', 'Read one saved article', '30 min', '#ff9b73'],
    ],
    STEPS = ['Consumed', 'Understood', 'Applied'],
    Q = 'What did I save about empty states?';
  // the line beside the phone. The key is the button it is asking for
  const SAY = {
    'face:3': 'Wednesday, a little past eight. Pal starts by asking how you feel. Tap Good.',
    'en:3': 'And your energy? Good as well.',
    'save:': 'That’s the whole check-in. Save it.',
    'open:0': 'Pal picks things worth your time and says why it picked each one. Open the first.',
    'plan:0': 'You saved this last night, and Pal has already summed it up. Plan to read it.',
    'tab:tasks': 'It’s on your learning plan now. Open Tasks.',
    'seg:learn': 'These are the to-dos. Learning has a list of its own.',
    'tab:ask': 'Reading is only step one. Tick the others as you go, or move on and ask Pal something.',
    'type:': 'Tap the box to ask about something you saved.',
    'send:': 'The AI runs on the phone and answers only from your own items. Send it.',
    'skip:': 'The answer names the article it came from. Now let the morning pass.',
    lock: 'The notes are due at eleven, so Pal speaks up. Finish the task from here.',
    'tab:today': 'The morning starts on Today. Go back there.',
    'free:lock': 'Finished without opening the app. Play the music, try the torch, or open Pal.',
    today: 'Ticked off, and the day moved on. That’s a morning with Pal. Look around, or restart.',
    inbox: 'Everything you’ve saved from other apps, already sorted.',
    item: 'One saved item, summed up on the phone.',
    tasks: 'Today’s to-dos, and what comes after them.',
    ask: 'Ask about anything you’ve saved.',
  };

  class PalApp extends PhoneApp {
    css = SITE + 'playground/pal/prototype.css';
    title = 'Pal';
    pics = {};
    order = ['lock', 'today', 'inbox', 'tasks', 'ask', 'item'];
    names = { today: 'Today', inbox: 'Inbox', item: 'Saved item', tasks: 'Tasks', ask: 'Ask', lock: 'Lock' };
    get shots() {
      const late = { mood: 3, energy: 3, plan: [0], learnt: true };
      return {
        today: {},
        ask: { ...late, scr: 'ask', asked: 2 },
        lock: { ...late, asked: 2, scr: 'lock' },
        end: { ...late, asked: 2, end: true, done: ['notes'] },
      };
    }
    fresh() {
      return {
        scr: 'today',
        sheet: '',
        m: null,
        e: null,
        mood: null,
        energy: null,
        seg: 'todo',
        item: 0,
        plan: [],
        steps: ['1:0'],
        done: [],
        extra: false,
        learnt: false,
        asked: 0,
        end: false,
        toast: '',
      };
    }
    acts = {
      tab(s, v) {
        s.scr = v;
        s.toast = '';
        if (v === 'tasks') s.seg = 'todo';
        if (v === 'ask' && s.asked === 1) s.asked = 0;
      },
      face(s, v) {
        [s.sheet, s.m, s.toast] = ['mood', +v, ''];
      },
      en(s, v) {
        s.e = +v;
      },
      shut(s) {
        [s.sheet, s.m, s.e] = ['', null, null];
      },
      save(s) {
        [s.mood, s.energy, s.sheet] = [s.m, s.e, ''];
        s.m = s.e = null;
        s.toast = 'Checked in';
      },
      open(s, v) {
        [s.scr, s.item, s.toast] = ['item', +v, ''];
      },
      plan(s, v) {
        const on = s.plan.includes(+v);
        s.plan = on ? s.plan.filter((x) => x !== +v) : [...s.plan, +v];
        s.toast = on ? 'Taken off your learning plan' : 'Added to your learning plan';
      },
      seg(s, v) {
        s.seg = v;
        s.toast = '';
        if (v === 'learn' && s.plan.length) s.learnt = true;
      },
      step(s, v) {
        s.steps = s.steps.includes(v) ? s.steps.filter((x) => x !== v) : [...s.steps, v];
      },
      tick(s, v) {
        s.done = s.done.includes(v) ? s.done.filter((x) => x !== v) : [...s.done, v];
        s.toast = '';
      },
      type(s) {
        s.asked = 1;
      },
      send(s) {
        s.asked = 1.5;
        this.later(this.still ? 0 : 1300, () => s.asked === 1.5 && (s.asked = 2));
      },
      wipe(s) {
        s.asked = 0;
      },
      skip(s) {
        s.scr = 'lock';
      },
      // the voice button, from any page
      mic(s) {
        [s.sheet, s.toast] = ['hear', ''];
        this.later(1700, () => s.sheet === 'hear' && (s.sheet = 'heard'));
      },
      keep(s) {
        [s.sheet, s.extra, s.toast] = ['', true, 'Added to today'];
      },
      wake(s) {
        s.scr = 'today';
      },
    };
    connectedCallback() {
      super.connectedCallback();
      this.r.addEventListener('pal', (e) => {
        const s = this.s;
        if (e.detail === 'snooze') return;
        s.end = e.detail === 'done';
        s.done = s.end ? [...new Set([...s.done, 'notes'])] : s.done.filter((x) => x !== 'notes');
        this.cue();
        this.l.querySelector('.wake').hidden = !s.end;
      });
    }
    view(a, v) {
      this.s.p = this.s.scr + this.want; // a new wish from the story brings its button into sight
      super.view(a, v);
    }
    // tabs change in place, a saved item slides in from the side, and the lock screen lifts off
    swap(g, back, from) {
      const lift = from === 'lock',
        side = from === 'item' || this.s.scr === 'item' ? 46 * back : 0;
      g.to(this.gh, {
        yPercent: lift ? -100 : 0,
        opacity: lift ? 1 : 0,
        duration: lift ? 0.5 : 0.2,
        ease: lift ? 'power3.in' : 'power1.in',
        onComplete: () => {
          this.gh.replaceChildren();
          g.set(this.gh, { clearProps: 'all' });
        },
      });
      if (!lift)
        g.from(this.s.scr === 'lock' ? this.l : this.l.querySelector('.tall'), {
          x: side,
          scale: this.s.scr === 'lock' ? 1.08 : 1,
          opacity: 0,
          duration: 0.45,
          ease: 'expo.out',
          clearProps: 'all',
        });
    }
    // the button the story wants next. If it is on another page, the way there
    get want() {
      const s = this.s,
        at = (scr, a) => (s.scr === scr ? a : 'tab:' + scr);
      if (s.scr === 'lock') return 'lock';
      if (s.end) return '';
      if (s.mood == null) return at('today', s.sheet !== 'mood' ? 'face:3' : s.e == null ? 'en:3' : 'save:');
      if (!s.plan.includes(0))
        return s.scr === 'item' && !s.item ? 'plan:0' : s.scr === 'inbox' ? 'open:0' : at('today', 'open:0');
      if (!s.learnt) return at('tasks', 'seg:learn');
      if (s.asked < 2) return at('ask', s.asked === 1 ? 'send:' : s.asked ? '' : 'type:');
      return at('ask', 'skip:');
    }
    get next() {
      const s = this.s;
      if (s.scr === 'lock') return [SAY[s.end ? 'free:lock' : 'lock'], ''];
      if (s.scr === 'ask' && s.asked === 1.5) return [SAY['send:'], ''];
      return [SAY[this.want] || SAY[s.scr], this.want];
    }
    cue() {
      const c = this.closest('.proto,.solo')?.querySelector('.pcue');
      if (c) c.textContent = this.next[0];
    }
    b(a, html, c = '', v = '', x = '') {
      return act(a, html, `${a}:${v}` === this.want && !this.still ? c + ' nx' : c, v, x);
    }
    // ---- pieces
    time() {
      return this.s.end ? '10:46' : '8:12';
    }
    bar() {
      return `<div class="sb" aria-hidden="true"><b>${this.time()}</b><span><svg width="18" height="12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg><svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M1.5 4.2a10 10 0 0 1 14 0M4.2 7.2a6 6 0 0 1 8.6 0"/><circle cx="8.5" cy="10.3" r=".8" fill="currentColor"/></svg><i class="bat"><u></u></i></span></div>`;
    }
    tabs() {
      const s = this.s,
        on = s.scr === 'item' ? 'inbox' : s.scr;
      return `<nav class="tb">${['today', 'inbox', 'tasks', 'ask']
        .map((k) =>
          this.b(
            'tab',
            svg(I[k], 25, on === k ? 2.2 : 1.8) + this.names[k],
            on === k ? 'on' : '',
            k,
            on === k ? 'aria-current="page"' : '',
          ),
        )
        .join('')}</nav>${this.b('mic', svg(I.mic, 25), 'mic', '', 'aria-label="Speak to Pal"')}<i class="hb"></i>`;
    }
    check(id, t, w, hot, more = '') {
      const ok = this.s.done.includes(id);
      return `<li>${this.b('tick', `<i class="ci">${ok ? svg(TICK, 17, 3) : ''}</i><span><b>${t}</b><small class="${hot && !ok ? 'hot' : ''}">${ok ? 'Done' : w}</small></span>${more}`, ok ? 'ck ok' : 'ck', id, `aria-pressed="${ok}"`)}</li>`;
    }
    row(i, sub) {
      const x = SAVED[i];
      return `<li>${this.b('open', `<i class="kd ${x.k}">${svg(I[x.k], 22)}</i><span><b>${x.t}</b><small>${sub}</small></span>${svg(I.go, 18)}`, 'rw', i)}</li>`;
    }
    page(head, body, foot = '') {
      const s = this.s;
      return `<div class="pg p-${s.scr}" ${s.sheet ? 'inert' : ''}><div class="sd" data-k="${s.scr + s.seg + s.item}"><div class="tall">${head}${body}</div></div>${this.bar()}<i class="isl"></i>${foot}${this.tabs()}${s.toast ? `<p class="toast" role="status">${s.toast}</p>` : ''}</div>${this.sheet()}`;
    }
    sheet() {
      const s = this.s;
      if (!s.sheet) return '';
      const faces = `<h3>How are you feeling?</h3><ul class="fc">${MOOD.map((m, i) => `<li>${this.b('face', face(i, 54) + m[0], s.m === i ? 'on' : '', i, `aria-pressed="${s.m === i}"`)}</li>`).join('')}</ul>`,
        en = `<h3>How is your energy?</h3><ul class="fc">${ENERGY.map((t, i) => `<li>${this.b('en', ring((i + 1) / 5, 46) + t, s.e === i ? 'on' : '', i, `aria-pressed="${s.e === i}"`)}</li>`).join('')}</ul>`;
      const [t, body] = {
        mood: [
          'Morning check-in',
          `${faces}${en}${this.b('save', 'Save', 'big', '', s.e == null ? 'disabled' : '')}<p class="nb">Stays on this phone.</p>`,
        ],
        hear: [
          'Listening',
          '<i class="wv">' + '<u></u>'.repeat(13) + '</i><p class="nb">Say a task, or ask what’s next.</p>',
        ],
        heard: [
          'Is this right?',
          `<p class="hd2">“Call Aarav at five”</p><p class="nb">A task for today, 17:00</p>${this.b('keep', 'Add to today', 'big')}`,
        ],
      }[s.sheet];
      return `<div class="scrim"></div><div class="sh" role="dialog" aria-label="${t}"><i class="grab"></i><header><h2>${t}</h2>${this.b('shut', svg('<path d="M7 7l10 10M17 7L7 17"/>', 20, 2.4), 'cx', '', 'aria-label="Close"')}</header>${body}<i class="hb"></i></div>`;
    }
    // ---- pages
    screen(s) {
      if (s.scr === 'lock')
        return `<pal-lock bare ${this.still ? '' : 'next'}></pal-lock>${act('wake', 'Open Pal', 'wake', '', s.end ? '' : 'hidden')}`;
      return this['p_' + s.scr](s);
    }
    todo(...w) {
      return TODO.filter((t) => (t[0] !== 'call' || this.s.extra) && w.some((x) => t[2].startsWith(x)));
    }
    p_today(s) {
      const left = this.todo('Today');
      const mood =
        s.mood == null
          ? `<h2>How are you feeling?</h2><ul class="fc">${MOOD.map((m, i) => `<li>${this.b('face', face(i, 54) + m[0], '', i)}</li>`).join('')}</ul>`
          : `<div class="ci1">${face(s.mood, 62)}<span><b>Morning check-in</b><small>Mood: ${MOOD[s.mood][0].toLowerCase()}. Energy: ${ENERGY[s.energy].toLowerCase()}</small></span>${this.b('face', 'Edit', 'tx', s.mood)}</div>`;
      return this.page(
        `<header class="hi"><div><small>Wednesday, 30 December</small><h1>Good morning, Ritesh</h1></div><i class="av" aria-hidden="true">R</i></header>`,
        `<ol class="wk" aria-hidden="true">${[...'MTWTFSS'].map((d, i) => `<li class="${i === 2 ? 'on' : ''}">${d}<b>${[28, 29, 30, 31, 1, 2, 3][i]}</b></li>`).join('')}</ol>
        <section class="cd" data-in>${mood}</section>
        <section data-in><div class="hr"><h2>What matters today</h2><span class="rg">${ring(s.done.filter((d) => left.some((t) => t[0] === d)).length / left.length, 26, 6)}</span></div><ul class="cd li">${left.map((t) => this.check(t[0], t[1], t[2], t[3])).join('')}</ul></section>
        <section data-in><h2>Worth your time</h2><ul class="cd li">${[0, 1, 2].map((i) => this.row(i, SAVED[i].why)).join('')}</ul></section>
        <section data-in><h2>Your day</h2><ol class="cd dy">${DAY.map(([a, t, l, c, id]) => `<li class="${s.done.includes(id) ? 'ok' : ''}" style="--c:${c}"><time>${a}</time><span><b>${t}</b><small>${l}</small></span></li>`).join('')}</ol></section>`,
      );
    }
    p_inbox() {
      return this.page(
        `<header class="hi"><h1>Inbox</h1></header>`,
        `<p class="fd" aria-hidden="true">${svg(I.find, 20)}Search what you saved</p><ul class="cd li big1" data-in>${SAVED.map((x, i) => this.row(i, `${x.k} from ${x.by}<br>${x.on}`)).join('')}</ul><p class="nb">Share anything to Pal. It sorts and sums it up later.</p>`,
      );
    }
    p_item(s) {
      const x = SAVED[s.item],
        on = s.plan.includes(s.item);
      return this.page(
        `<header class="nv">${this.b('tab', svg(I.back, 24, 2.3) + 'Inbox', 'tx', 'inbox')}</header>`,
        `<div class="it" data-in><i class="kd ${x.k}">${svg(I[x.k], 24)}</i><h1>${x.t}</h1><small>${x.k} from ${x.by}</small></div>${this.b('plan', on ? svg(TICK, 20, 2.6) + 'On your learning plan' : 'Plan to learn', on ? 'big q' : 'big', s.item, `aria-pressed="${on}"`)}<section class="cd sm1" data-in><small>${svg(I.spark, 18)}Summed up on this phone</small><p>${x.s}</p><ul>${x.l.map((l) => `<li>${l}</li>`).join('')}</ul></section>${x.why ? `<p class="nb">Why Pal picked it: ${x.why[0].toLowerCase() + x.why.slice(1)}.</p>` : ''}`,
      );
    }
    p_tasks(s) {
      const L = s.seg === 'learn',
        plan = [...new Set([...s.plan, 1])];
      return this.page(
        `<header class="hi"><h1>Tasks</h1></header>`,
        `<div class="sg">${this.b('seg', 'To-do', L ? '' : 'on', 'todo', `aria-pressed="${!L}"`)}${this.b('seg', 'Learning', L ? 'on' : '', 'learn', `aria-pressed="${L}"`)}</div>${
          L
            ? plan
                .map((i) => {
                  const n = STEPS.filter((_, k) => s.steps.includes(i + ':' + k)).length;
                  return `<section class="cd ln" data-in><div class="hr"><b>${SAVED[i].t}</b>${ring(n / 3, 30, 6)}</div><small>${n === 3 ? 'Learnt and used' : n ? STEPS[n - 1] + ' so far' : 'Planned for tonight, 21:00'}</small><div class="st3">${STEPS.map(
                    (t, k) =>
                      this.b(
                        'step',
                        (s.steps.includes(i + ':' + k) ? svg(TICK, 15, 3) : '') + t,
                        s.steps.includes(i + ':' + k) ? 'on' : '',
                        i + ':' + k,
                        `aria-pressed="${s.steps.includes(i + ':' + k)}"`,
                      ),
                  ).join('')}</div></section>`;
                })
                .join('')
            : [
                ['Today', ['Today']],
                ['Later', ['Tomorrow', 'Friday', 'No date']],
              ]
                .map(
                  ([h, w]) =>
                    `<section data-in><h2>${h}</h2><ul class="cd li">${this.todo(...w)
                      .map((t) => this.check(t[0], t[1], t[2], t[3]))
                      .join('')}</ul></section>`,
                )
                .join('')
        }`,
      );
    }
    p_ask(s) {
      const a = s.asked,
        keys = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
      return this.page(
        `<header class="hi"><h1>Ask</h1>${a === 2 ? this.b('wipe', 'Clear', 'tx') : ''}</header>`,
        `<p class="chip">${svg(I.spark, 16)}Runs on this phone</p>${
          a < 1.5
            ? `<div class="em">${svg(I.spark, 46, 1.5)}<h2>What did you save?</h2><p>Pal answers only from your own items.</p></div>`
            : `<p class="me">${Q}</p>${
                a === 2
                  ? `<div class="an" data-in><p>You saved one article on this. It says an empty screen should tell people what belongs there, why it’s empty, and what to do first. It also warns against a blank screen after an error.</p>${this.b('open', svg(I.Article, 18) + SAVED[0].t, 'src', 0)}</div>`
                  : '<p class="dots" role="status" aria-label="Pal is thinking"><u></u><u></u><u></u></p>'
              }`
        }`,
        a === 1
          ? `<div class="kb"><div class="inp"><span>${Q}</span>${this.b('send', svg(I.up, 20, 2.6), 'snd', '', 'aria-label="Send"')}</div><div class="ky" aria-hidden="true">${keys.map((r, i) => `<p>${i === 2 ? '<i class="w">⇧</i>' : ''}${[...r].map((k) => `<i>${k}</i>`).join('')}${i === 2 ? '<i class="w">⌫</i>' : ''}</p>`).join('')}<p><i class="w">123</i><i class="sp1">space</i><i class="w">return</i></p></div></div>`
          : `<div class="low">${a === 2 && !s.end && !this.still ? this.b('skip', 'Skip to 10:45', 'later') : ''}${this.b('type', 'Ask about anything you saved', 'inp ph')}</div>`,
      );
    }
  }
  customElements.define('pal-app', PalApp);
  if (!document.querySelector('.solo'))
    protoDialog('pal-app', 'Pal prototype', '<div class="pside"><p class="pcue" aria-live="polite"></p></div>');
})();
