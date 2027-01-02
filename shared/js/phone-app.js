// Shared by the Sellbook and Pal prototypes: pictures of the real app on a phone, with a button wherever the app has one.
// A picture is { pg: page, h: height of the header that stays put, s: buttons on the page, b: buttons on the bottom bar }.
// Optional: f and bar when it shares another picture's file, c and d for the strip and background colours, x for a button outside the app.
// A button is [x, y, width, height, action, words for a screen reader], measured on a 390 px wide screen.
class PhoneApp extends AppBase {
  css = SITE + 'shared/css/phone-app.css';
  get base() {
    return this.slim;
  }
  get shots() {
    return Object.fromEntries(Object.keys(this.pics).map((p) => [p, { p, scr: this.pics[p].pg }]));
  }
  acts = {
    go(s, v) {
      this.go(s, v);
      s.scr = this.pics[s.p].pg;
    },
  };
  // the button the story wants next, and the line that goes with it
  get next() {
    const s = this.s;
    return this.story[s.sheet || s.p] || this.story[s.scr] || [''];
  }
  spots(l, next) {
    return (l || [])
      .map(([x, y, w, h, a, t]) =>
        act(
          'go',
          '',
          a === next ? 'sp nx' : 'sp',
          a,
          `style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" aria-label="${t}"`,
        ),
      )
      .join('');
  }
  screen(s) {
    const p = this.pics[s.p],
      d = this.dir,
      [say, nx] = this.next,
      sh = s.sheet && this.sheets[s.sheet],
      top = (p.s || []).filter((b) => b[1] < p.h),
      rest = (p.s || []).filter((b) => b[1] >= p.h),
      pic = (n, c, alt = '') => `<img class="${c}" src="${d}${n}.webp" alt="${alt}" decoding="sync" draggable="false">`;
    return `<div class="pg" style="background:${p.d || this.top}" ${sh ? 'inert' : ''}><i class="st" style="background:${p.c || this.top}"></i><div class="sd" data-k="${p.pg}"><div class="tall">${pic(p.f || s.p, '', this.names[p.pg])}${this.spots(rest, nx)}</div></div><div class="hd" style="height:${p.h}px;background-image:url('${d}${p.f || s.p}.webp')">${this.spots(top, nx)}</div>${
      p.b
        ? `<div class="ba"><img src="${d}${p.bar || p.f || s.p}-b.webp" alt="" decoding="sync" draggable="false">${this.spots(p.b, nx)}</div>`
        : ''
    }${s.msg ? `<div class="ms">${pic(s.msg, '')}${this.spots(this.msgs?.[s.msg], '')}</div>` : ''}${s.toast ? `<p class="toast" role="status">${s.toast}</p>` : ''}${p.x ? act('go', p.x[0], p.x[1] === nx ? 'bk nx' : 'bk', p.x[1]) : ''}</div>${
      sh
        ? `<div class="scrim"></div><div class="sh" role="dialog" aria-label="${sh.t}">${pic(s.sheet, '')}${this.spots(sh.s, nx)}</div>`
        : ''
    }`;
  }
  view(a, v) {
    const w = this.clientWidth,
      ht = this.clientHeight,
      changed = this.last !== this.s.p;
    if (w && ht) this.d.style.setProperty('--h', Math.max(560, (ht * this.slim) / w) + 'px');
    super.view(a, v);
    this.last = this.s.p;
    if (this.still) return;
    // the pictures one tap away, so nothing flickers
    const p = this.pics[this.s.p];
    [...(p?.s || []), ...(p?.b || [])].forEach(([, , , , t]) => {
      const n = { ...this.s };
      this.go(n, t);
      new Image().src = `${this.dir}${this.pics[n.p].f || n.p}.webp`;
    });
    const cue = this.closest('.proto,.solo')?.querySelector('.pcue');
    if (cue) cue.textContent = this.next[0];
    // bring the next button into sight, as a thumb would
    const sd = this.l.querySelector('.sd'),
      nx = sd?.querySelector('.nx');
    if (nx && changed) {
      const y = nx.offsetTop,
        see = sd.clientHeight - 130;
      if (y < sd.scrollTop + 70 || y + nx.offsetHeight > sd.scrollTop + see)
        this.later2 = setTimeout(
          () => sd.isConnected && sd.scrollTo({ top: y - see / 2, behavior: calm.matches ? 'auto' : 'smooth' }),
          a ? 450 : 0,
        );
    }
  }
}
