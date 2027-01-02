// Shared by the home page versions
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  gs = !stillPage && window.gsap,
  esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// The order Ritesh chose, strongest first. The walk on Home and About follows this order, and the cards on Work and at the end of each case study match it
const CASE = {
  fleetly: {
    t: 'Fleetly',
    c: '#5b4be0',
    q: 'The dashboard that answers back',
    r: 'Product design lead',
    d: 'An AI mode that turns rows of vehicle data into one answer, before the owner goes looking.',
    img: 'fleet-yard',
    cls: 'nx-fl',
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
  kestrel: {
    t: 'Kestrel',
    c: '#2a1670',
    q: 'Where is it stuck?',
    r: 'Product design lead',
    d: 'One live picture of five plants. Any number opens into the vehicles behind it.',
    img: 'plant-overview',
    cls: 'nx-ke',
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
  approach: {
    t: 'Approach',
    c: '#0b6f61',
    q: 'What happens after Apply?',
    r: 'Freelance. Everything, start to finish',
    d: 'A hiring platform where the candidate and the recruiter look at the same application.',
    img: 'web-dashboard',
    cls: 'nx-ap',
  },
};
const nx = (k) =>
  `<a class="nx ${CASE[k].cls}" href="${SITE}case-studies/${k}/index.html"><b>${CASE[k].t}</b><span class="q">${CASE[k].q}</span></a>`;
const QUOTE = 'His ability to turn insights into clear, meaningful product experiences makes his work stand out.',
  QBY = 'Pankaj Solanki, Approach';
const LINKS =
  '<a class="lk1" href="https://www.linkedin.com/in/riteshshete/">LinkedIn</a><a class="lk1" href="https://github.com/RiteshShete">GitHub</a><a class="lk1" href="https://www.instagram.com/riteshshete.design">Instagram</a>';
// The note to Pal goes to a private Google Sheet through tools/notes-sheet.gs, which checks the same limits.
// This is the address ending in /exec. It is public and can only add notes: reading them needs a key, which never goes in this repo
const NOTES_URL =
  'https://script.google.com/macros/s/AKfycbxuA-HR_MMuMA40B7xwD7UUrB9b2JRDoH6FwJRpuJDTgHllwQkhf4iSxF8jZx_ETQCe/exec';
$$('[data-pal]').forEach((e) => {
  e.innerHTML = `<div class="pal"><div><h2>Skip the inbox.<br>Write to Pal</h2><p style="margin-top:18px;max-width:28em">Pal is the assistant I’m building for myself. Your note goes to Pal, and I read it there.</p><form><label>Your note<textarea name="message" maxlength="2000" required placeholder="We’re looking for someone who…"></textarea></label><label>Your name<input name="name" maxlength="100" required autocomplete="name"></label><label>How to reach you<input name="contact" maxlength="200" required placeholder="Email or phone" aria-describedby="pal-why"></label><input name="extra" style="display:none" tabindex="-1" autocomplete="off"><button class="btn1">Send note</button><p class="why" id="pal-why">I only use these details to reply to you.</p><p class="st" role="status"></p></form></div><pal-lock note></pal-lock></div>`;
  const f = e.querySelector('form'),
    { message, name, contact, extra } = f.elements,
    typed = [message, name, contact],
    btn = f.querySelector('button'),
    st = f.querySelector('.st'),
    lock = e.querySelector('pal-lock'),
    show = (land) => lock.note(name.value.trim(), message.value.trim(), land);
  let id, // the same when a note is tried again, so it can't be saved twice, and new when the words change
    sending = false;
  const busy = (on) => {
    sending = on;
    // not "disabled", which would take the keyboard focus away
    on ? btn.setAttribute('aria-disabled', 'true') : btn.removeAttribute('aria-disabled');
    typed.forEach((i) => (i.readOnly = on));
  };
  const post = (note) =>
    fetch(NOTES_URL, {
      method: 'POST',
      body: JSON.stringify(note), // sent as text: Apps Script can't answer the check a browser makes before JSON
      signal: AbortSignal.timeout(20000),
    })
      .then((r) => r.json())
      .catch(() => ({ ok: false }));
  if (!NOTES_URL) st.textContent = 'This form can’t send notes yet.';
  f.oninput = () => {
    id = null;
    show();
  };
  f.onsubmit = async (v) => {
    v.preventDefault();
    if (sending) return;
    typed.forEach((i) => (i.value = i.value.trim()));
    if (!f.reportValidity()) return; // only spaces
    if (!NOTES_URL)
      return (st.textContent = 'This form can’t send notes yet, so nothing was sent. What you wrote is still here.');
    id ??= [...crypto.getRandomValues(new Uint8Array(16))].map((n) => n.toString(16).padStart(2, '0')).join('');
    busy(true);
    st.textContent = 'Sending…';
    const note = { form_id: id, name: name.value, contact: contact.value, message: message.value, extra: extra.value };
    const answer = await post(note);
    busy(false);
    if (!answer.ok)
      return (st.textContent =
        answer.error === 'full'
          ? 'That didn’t send, because too many notes came in today. What you wrote is still here. Please try again tomorrow.'
          : 'That didn’t send. What you wrote is still here, so please try again in a moment.');
    show(true);
    st.textContent = 'Your note was sent. Thank you.';
    f.reset();
    id = null;
    // where the phone is under the form, show the answer with the phone below it
    if (innerWidth < 1100) st.scrollIntoView({ behavior: stillPage ? 'auto' : 'smooth' });
  };
});
$$('[data-links]').forEach((e) => (e.innerHTML = LINKS));
