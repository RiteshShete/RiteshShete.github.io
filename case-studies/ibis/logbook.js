// Logbook: the audit tool gets audited. Each finding is about a shipped screen, with the fix beside it.
{
  const F = [
    {
      t: 'A status only the team could read',
      r: 'High',
      s: 'On the program screen, the status said “L.A. Assign. Pending”.',
      w: 'It has two fair readings, and a person who opens Ibis twice a month has to guess.',
      a: 'Write the status as a sentence: a name, and what they have to do.',
      cue: 'What do you think it means? Pick one.',
    },
    {
      t: 'One step with two names',
      r: 'Medium',
      s: 'The first step was “Audit Program” in one place and “Audit Planning” in another.',
      w: 'People look for the word they were told. If a colleague says “planning”, nobody should have to translate it.',
      a: 'One word for each step, the same on every screen and in every mail.',
    },
    {
      t: 'Two steps done, and the bar says 20%',
      r: 'Medium',
      s: 'With the first two steps finished, progress still read 20%. Then checkpoints alone took it from 20 to 70.',
      w: 'A number that’s wrong once is a number nobody uses again. In an audit tool that’s expensive.',
      a: 'Every finished step adds the same share. The bar and the steps now come from the same count.',
      cue: 'Finish a step. The new bar moves with it.',
    },
    {
      t: 'Every tab looked the same',
      r: 'High',
      s: 'The program document was a row of equal tabs. An empty one looked exactly like a full one.',
      w: 'The only way to know it was complete was to open every tab, every time.',
      a: 'A list with a mark on each part, and a count of what’s left.',
      cue: 'One part is still empty. Tap until you find it.',
    },
    {
      t: 'A yellow you can’t read',
      r: 'Medium',
      s: '“Yet to start” was pale yellow on paler yellow, with a contrast of about 2 to 1. The minimum for text is 4.5.',
      w: 'It marks the work that nobody has touched. That’s the last thing that should fade out.',
      a: 'Dark text on white, and a shape that still works without colour.',
      cue: 'Move the slider from your desk to a projector in a bright room.',
    },
    {
      t: 'A bin beside every piece of evidence',
      r: 'High',
      s: 'Each uploaded document had a delete icon next to it.',
      w: 'Evidence that can disappear isn’t evidence. The first question about a finished audit would be what was in that empty row.',
      a: 'A newer version replaces the old one, and the old one stays. One part is still open: a file uploaded by mistake, or one with private data, needs a fair way out.',
      open: 1,
      cue: 'Remove the call log in both.',
    },
  ];
  const box = document.querySelector('#audit'),
    mark = (k, t) => `<span class="mk ${k}"><i></i>${t}</span>`;
  box.innerHTML = `<div class="doc"><header><div><small>Audit of</small><b>Ibis, the shipped screens</b></div><div><small>Lead auditor</small><b>Ritesh Shete</b></div><div><small>Findings</small><b>6</b></div><div><small>Closed</small><b>5</b></div><div><small>Open</small><b>1</b></div></header><div class="body"><div class="toc" id="aB"></div><div class="find" id="aC" aria-live="polite"></div></div></div>`;
  const two = (a, b) =>
    `<div class="ab"><div><small>As shipped</small>${a}</div><div><small>In this version</small>${b}</div></div>`;
  const demo = [
    (el) => {
      el.innerHTML = `<div class="paper"><small>Status</small><span class="amb">L.A. Assign. Pending</span></div><div class="steps"><button type="button">Nobody has picked a lead auditor yet</button><button type="button">The lead auditor has something to assign</button></div><p class="out" aria-live="polite"></p>`;
      el.onclick = (e) => {
        const b = e.target.closest('.steps button');
        if (!b) return;
        el.querySelectorAll('.steps button').forEach((x) => x.setAttribute('aria-pressed', x === b));
        el.querySelector('.out').innerHTML =
          `That’s a fair reading, and so is the other one. Now it says:<span class="wait"><img src="images/person-farida.webp" alt="" />Waiting for <b>Farida</b> to pick a lead auditor</span>`;
      };
    },
    (el) => {
      el.innerHTML = two(
        '<div class="paper"><ol class="st"><li>1. <mark>Audit Program</mark></li><li>2. Audit Announcement</li></ol></div><div class="paper"><b>Step 1: <mark>Audit Planning</mark></b></div>',
        '<div class="paper"><ol class="st"><li>1. <mark class="ok">Program</mark></li><li>2. Announce</li></ol></div><div class="paper"><b>Step 1: <mark class="ok">Program</mark></b></div>',
      );
    },
    (el) => {
      let n = 2;
      const S = ['Program', 'Announce', 'Checkpoints', 'Report', 'Observations', 'Sign off'],
        pc = () => Math.round((n / 6) * 100),
        go = () => {
          el.innerHTML = `<div class="five">${S.map((s, i) => `<span class="${i < n ? 'in' : ''}"><i></i>${s}</span>`).join('')}</div>${two(`<div class="paper bar"><b>20%</b><u style="--w:20%"></u></div><small>With two steps done</small>`, `<div class="paper bar ok"><b>${pc()}%</b><u style="--w:${pc()}%"></u></div>`)}<div class="steps"><button type="button" ${n > 5 ? 'disabled' : ''}>Finish “${S[Math.min(n, 5)]}”</button><button type="button" ${n < 3 ? 'disabled' : ''}>Start again</button></div>`;
        };
      el.onclick = (e) => {
        const b = e.target.closest('.steps button');
        if (!b) return;
        const again = b.nextElementSibling === null;
        n = again ? 2 : n + 1;
        go();
        (el.querySelector(`.steps button:nth-child(${again ? 1 : 2})`) || el).focus?.({ preventScroll: true });
      };
      go();
    },
    (el) => {
      const T = ['Owners', 'Schedule', 'Documents', 'Objectives', 'Risks', 'Checkpoints', 'Data source', 'Last year'],
        gap = 6;
      let n = 0,
        seen = [];
      const go = (k) => {
        const won = k === gap;
        el.innerHTML = `<div class="paper"><div class="tabs">${T.map((t, i) => `<button type="button" class="${i === k ? 'on' : ''}">${t}</button>`).join('')}</div><p class="pane">${k === undefined ? 'Every tab looks finished.' : won ? 'Empty. Nobody has filled this in.' : 'Filled in.'}</p></div><p class="out" aria-live="polite">${
          won
            ? `Found after ${n} ${n > 1 ? 'tabs' : 'tab, by luck'}. Here’s the same document now:</p><div class="paper"><ul class="ls">${T.map((t, i) => `<li class="${i === gap ? 'no' : ''}"><i></i>${t}</li>`).join('')}</ul></div>`
            : n
              ? `${n} opened, ${8 - n} to go.</p>`
              : '</p>'
        }`;
      };
      el.onclick = (e) => {
        const b = e.target.closest('.tabs button');
        if (!b || el.querySelector('.ls')) return;
        const k = [...b.parentNode.children].indexOf(b);
        if (!seen.includes(k)) {
          seen.push(k);
          n++;
        }
        go(k);
        el.querySelector('.tabs .on').focus({ preventScroll: true });
      };
      go();
    },
    (el) => {
      el.innerHTML = `${two('<div class="paper lit"><span class="yl">Yet to start</span></div>', `<div class="paper lit">${mark('w', 'Yet to start')}</div>`)}<label>Your desk<input type="range" min="0" max="100" value="0" aria-label="Brightness of the room" />A bright room</label>`;
      const r = el.querySelector('input');
      r.oninput = () =>
        el.querySelectorAll('.lit').forEach((l) => l.style.setProperty('--glare', (r.value / 100) * 0.72));
      sweep(r, el, 0, 100);
    },
    (el) => {
      const go = (gone) => {
        el.innerHTML = `${two(
          `<div class="paper ev">${gone ? '<p class="mute">No documents</p>' : '<b>Call-log-April</b><button type="button" class="bin" aria-label="Delete the call log"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 6h12M8 6V4h4v2M6 6l1 11h6l1-11M9 9v5M11 9v5"/></svg></button>'}</div>`,
          `<div class="paper ev">${gone ? '<b>Call log, version 2</b><small>Version 1 replaced on 20 April, still here</small>' : '<b>Call log, version 1</b><button type="button" class="btn">Replace</button>'}</div>`,
        )}<p class="out" aria-live="polite">${gone ? 'On the left, there’s nothing to show that a file was ever there. <button type="button" class="btn" data-again>Put it back</button>' : ''}</p>`;
      };
      el.onclick = (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        go(!('again' in b.dataset));
        el.querySelector('button')?.focus({ preventScroll: true });
      };
      go();
    },
  ];
  const go = stepper(
    document.querySelector('#aB'),
    F.map((f, i) => `<b>${i + 1}</b><span>${f.t}<small>${f.r}, ${f.open ? 'open' : 'closed'}</small></span>`),
    (i) => {
      const f = F[i],
        c = document.querySelector('#aC');
      c.innerHTML = `<div class="top3"><h3>${f.t}</h3>${f.open ? mark('w', 'Open') : mark('ok', 'Closed')}</div><div class="cols2"><dl><div><dt>What I saw</dt><dd>${f.s}</dd></div><div><dt>Why it matters</dt><dd>${f.w}</dd></div><div><dt>What changed</dt><dd>${f.a}</dd></div></dl><div class="dm">${f.cue ? `<p class="play"><b>Try it</b><span>${f.cue}</span></p>` : ''}<div class="demo"></div></div></div>`;
      demo[i](c.querySelector('.demo'));
      if (gs) gs.from('#aC .cols2>*', { y: 16, opacity: 0, duration: 0.4, stagger: 0.07, ease: 'power3.out' });
    },
  );
  scrollTabs([...document.querySelectorAll('#aB button')], go, document.querySelector('#audit'), {
    step: 0.34,
    above: true,
  });
}
