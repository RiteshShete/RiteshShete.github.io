// Shared by the home page versions
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  gs = !stillPage && window.gsap,
  esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const CASE = {
  approach: {
    t: 'Approach',
    c: '#0b6f61',
    q: 'What happens after Apply?',
    r: 'Freelance. Everything, start to finish',
    d: 'A hiring platform where the candidate and the recruiter look at the same application.',
    img: 'web-dashboard',
    cls: 'nx-ap',
  },
  fleetly: {
    t: 'Fleetly',
    c: '#5b4be0',
    q: 'The dashboard that answers back',
    r: 'Product design lead',
    d: 'An AI mode that turns rows of vehicle data into one answer, before the owner goes looking.',
    img: 'fleet-yard',
    cls: 'nx-fl',
  },
  kestrel: {
    t: 'Kestrel',
    c: '#2a1670',
    q: 'Where is it stuck?',
    r: 'Product design lead',
    d: 'One live picture of five plants. Any number opens into the vehicles behind it.',
    img: 'plant-overview',
    cls: 'nx-ke',
  },
  lynx: {
    t: 'Lynx',
    c: '#3a4448',
    q: 'Is this car clear to move?',
    r: 'Product design lead',
    d: 'The last check before an electric car leaves, on a kiosk that can say no.',
    img: 'assembly-line',
    cls: 'nx-lynx',
  },
  ibis: {
    t: 'Ibis',
    c: '#0b0b5c',
    q: 'Who has the file?',
    r: 'Lead designer',
    d: 'Five people share every audit. Ibis always shows which one it’s waiting for.',
    img: 'dashboard',
    cls: 'nx-ib',
  },
};
const nx = (k) =>
  `<a class="nx ${CASE[k].cls}" href="${SITE}case-studies/${k}/index.html"><b>${CASE[k].t}</b><span class="q">${CASE[k].q}</span></a>`;
const QUOTE = 'His ability to turn insights into clear, meaningful product experiences makes his work stand out.',
  QBY = 'Pankaj Solanki, Approach';
const LINKS =
  '<a class="lk1" href="https://www.linkedin.com/in/riteshshete/">LinkedIn</a><a class="lk1" href="https://github.com/RiteshShete">GitHub</a><a class="lk1" href="https://www.instagram.com/riteshshete.design">Instagram</a>';
// the note to Pal. shortcut: Pal can't receive notes from the web yet, so the note is copied and goes by LinkedIn
$$('[data-pal]').forEach((e) => {
  e.innerHTML = `<div class="pal"><div><h2>Skip the inbox. Reach my lock screen</h2><p style="margin-top:18px;max-width:28em">Pal is the assistant I’m building for myself. Write a note and watch it land on my phone. Then send it to me on LinkedIn.</p><form><label>Your note<textarea maxlength="240" required placeholder="We’re looking for someone who…"></textarea></label><label>Your name, and how to reach you<input maxlength="80" required autocomplete="name"></label><button class="btn1">See it land</button><p class="st" role="status"></p></form></div><pal-lock note></pal-lock></div>`;
  const f = e.querySelector('form'),
    t = f.querySelector('textarea'),
    n = f.querySelector('input'),
    lock = e.querySelector('pal-lock'),
    show = (land) => lock.note(n.value.trim(), t.value.trim(), land);
  t.oninput = n.oninput = () => show();
  f.onsubmit = async (v) => {
    v.preventDefault();
    show(true);
    const copied = await navigator.clipboard?.writeText(`${t.value.trim()}\n${n.value.trim()}`).then(
      () => 1,
      () => 0,
    );
    e.querySelector('.st').innerHTML =
      `That’s how it looks on my phone. Pal can’t receive notes from this page yet, so nothing was sent. ${copied ? 'Your note is copied: ' : 'Please '}<a href="https://www.linkedin.com/in/riteshshete/" target="_blank" rel="noopener">${copied ? 'paste it to me on LinkedIn' : 'send it to me on LinkedIn'}</a>.`;
    if (innerWidth < 861) lock.scrollIntoView({ behavior: stillPage ? 'auto' : 'smooth', block: 'center' });
  };
});
$$('[data-links]').forEach((e) => (e.innerHTML = LINKS));
