/* Shared effects for the Nepali typing site: synthesized sounds, confetti,
   and a Himalaya + prayer-flag backdrop. No files or libraries needed. */
window.FX = (() => {
  const store = {
    get(k, d) { try { const v = localStorage.getItem('fx-' + k); return v === null ? d : JSON.parse(v) } catch (e) { return d } },
    set(k, v) { try { localStorage.setItem('fx-' + k, JSON.stringify(v)) } catch (e) {} }
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- styles ----------
  const css = `
.fx-sky{pointer-events:none;overflow:hidden}
.fx-sky svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-r1{fill:color-mix(in srgb,var(--fx-ink) 15%,var(--fx-bg))}
.fx-r2{fill:color-mix(in srgb,var(--fx-ink) 9%,var(--fx-bg))}
.fx-r3{fill:color-mix(in srgb,var(--fx-ink) 5%,var(--fx-bg))}
.fx-star{fill:var(--fx-ink);opacity:calc(var(--fx-stars,1) * .5);animation:fx-tw 3s ease-in-out infinite}
.fx-string{fill:none;stroke:color-mix(in srgb,var(--fx-ink) 30%,var(--fx-bg));stroke-width:1}
.fx-flag{transform-box:fill-box;transform-origin:50% 0;animation:fx-sway 2.6s ease-in-out infinite;opacity:var(--fx-flag-op,.8)}
@keyframes fx-tw{50%{opacity:calc(var(--fx-stars,1) * .12)}}
@keyframes fx-sway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(6deg) skewX(-4deg)}}
@media (prefers-reduced-motion:reduce){.fx-star,.fx-flag{animation:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- sound ----------
  let on = store.get('sound', true), ctx = null, master = null, noise = null;
  function ac() {
    if (!on) return null;
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = .45; master.connect(ctx.destination);
      } catch (e) { return null }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(f, at, dur, type = 'sine', vol = .15, f2) {
    const c = ac(); if (!c) return;
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .03);
  }
  function click() {
    const c = ac(); if (!c) return;
    if (!noise) {
      noise = c.createBuffer(1, Math.floor(c.sampleRate * .04), c.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 4;
    }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noise; f.type = 'bandpass'; f.frequency.value = 1500 + Math.random() * 900; f.Q.value = 1.1; g.gain.value = .6;
    s.connect(f); f.connect(g); g.connect(master); s.start();
    tone(170 + Math.random() * 40, 0, .035, 'sine', .1);
  }
  // major pentatonic, so any run of notes sounds pleasant
  const P = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];
  const sound = {
    click,
    error() { tone(196, 0, .13, 'square', .045, 98) },
    word(n = 0) { const i = Math.min(n, P.length - 2); tone(P[i], 0, .1, 'triangle', .11); tone(P[i + 1], .05, .14, 'triangle', .09) },
    combo() { [0, 2, 4, 5].forEach((k, j) => tone(P[k], j * .065, .18, 'triangle', .12)) },
    fanfare() { [0, 2, 4, 5, 7].forEach((k, j) => tone(P[k], j * .09, .28, 'triangle', .13)); tone(P[9], .5, .7, 'sine', .1); tone(P[5], .5, .7, 'sine', .08) },
    soft() { tone(P[2], 0, .3, 'sine', .1); tone(P[4], .12, .4, 'sine', .08) }
  };

  // ---------- confetti ----------
  let cv = null, cx = null, parts = [], raf = 0;
  const FLAG = ['#DC143C', '#003893', '#ffffff', '#e2b714', '#2a9d4b', '#1e5bd8'];
  function confetti(o = {}) {
    if (reduce) return;
    if (!cv) {
      cv = document.createElement('canvas');
      Object.assign(cv.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 });
      document.body.appendChild(cv); cx = cv.getContext('2d');
    }
    const dpr = devicePixelRatio || 1;
    if (cv.width !== innerWidth * dpr) { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    let x = innerWidth / 2, y = innerHeight / 3;
    if (o.el) { const r = o.el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2 }
    const n = o.count || 120, spread = o.spread || 2.4, power = o.power || 13, cols = o.colors || FLAG;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - .5) * spread, v = power * (.45 + Math.random() * .7);
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6.3, vr: (Math.random() - .5) * .35,
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, c: cols[i % cols.length], life: 110 + Math.random() * 70, tri: Math.random() < .3 });
    }
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 40);
    for (const p of parts) {
      p.vx *= .985; p.vy = p.vy * .985 + .32; p.x += p.vx + Math.sin(p.life / 9) * .6; p.y += p.vy; p.r += p.vr; p.life--;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, Math.cos(p.life / 6));
      cx.globalAlpha = Math.min(1, p.life / 30); cx.fillStyle = p.c;
      if (p.tri) { cx.beginPath(); cx.moveTo(0, -p.h); cx.lineTo(p.w / 2, p.h); cx.lineTo(-p.w / 2, p.h); cx.fill() }
      else cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cx.restore();
    }
    raf = parts.length ? requestAnimationFrame(step) : 0;
    if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
  }

  // ---------- Himalaya backdrop ----------
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  function ridge(seed, base, amp, rough, depth = 7) {
    const R = rng(seed); let pts = [base + (R() - .5) * amp, base + (R() - .5) * amp], d = amp;
    for (let k = 0; k < depth; k++) {
      const nx = [];
      for (let i = 0; i < pts.length - 1; i++) nx.push(pts[i], (pts[i] + pts[i + 1]) / 2 + (R() - .5) * d);
      nx.push(pts[pts.length - 1]); pts = nx; d *= rough;
    }
    const step = 1200 / (pts.length - 1);
    return { pts, step, d: 'M0,320 ' + pts.map((y, i) => `L${(i * step).toFixed(1)},${y.toFixed(1)}`).join(' ') + ' L1200,320 Z' };
  }
  function flags(x1, y1, x2, y2, sag, size, offset = 0) {
    const n = Math.floor(Math.abs(x2 - x1) / (size * 1.7)), cols = ['#1e5bd8', '#f5f5f5', '#d7263d', '#2a9d4b', '#f2c230'];
    const cxp = (x1 + x2) / 2, cyp = Math.max(y1, y2) + sag;
    let out = `<path class="fx-string" d="M${x1},${y1} Q${cxp},${cyp} ${x2},${y2}"/>`;
    for (let i = 1; i < n; i++) {
      const t = i / n, x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cxp + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cyp + t * t * y2;
      out += `<rect class="fx-flag" x="${(x - size / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${size}" height="${(size * 1.25).toFixed(1)}" fill="${cols[(i + offset) % 5]}" style="animation-delay:${(-i * .23).toFixed(2)}s"/>`;
    }
    return out;
  }
  function mountains(el, o = {}) {
    const c = o.compact, B = c ? [205, 248, 286] : [115, 190, 258], A = c ? [80, 46, 22] : [130, 70, 34];
    const far = ridge(7, B[0], A[0], .58), mid = ridge(21, B[1], A[1], .55), near = ridge(42, B[2], A[2], .45);
    const R = rng(3);
    const stars = c ? '' : Array.from({ length: 46 }, (_, i) => `<circle class="fx-star" cx="${(R() * 1200).toFixed(0)}" cy="${(R() * 130).toFixed(0)}" r="${(.5 + R() * 1.3).toFixed(2)}" style="animation-delay:${(-R() * 3).toFixed(2)}s"/>`).join('');
    // string flags between two points of the middle ridge
    const at = x => mid.pts[Math.round(x / mid.step)];
    const fl = o.flags ? flags(140, at(140) - 6, 470, at(470) - 6, 22, c ? 9 : 11) + flags(760, at(760) - 6, 1080, at(1080) - 6, 18, c ? 9 : 11, 2) : '';
    el.innerHTML = `<svg viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="fx-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--fx-ink) 42%,var(--fx-bg))"/><stop offset=".32" style="stop-color:color-mix(in srgb,var(--fx-ink) 15%,var(--fx-bg))"/></linearGradient></defs>
${stars}<path d="${far.d}" style="fill:url(#fx-snow)"/><path class="fx-r2" d="${mid.d}"/>${fl}<path class="fx-r3" d="${near.d}"/></svg>`;
  }

  // ---------- helpers ----------
  function countUp(el, to, suffix = '', dur = 750) {
    if (reduce) { el.textContent = to + suffix; return }
    const t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3; el.textContent = Math.round(to * e) + suffix; if (k < 1) requestAnimationFrame(f) };
    requestAnimationFrame(f);
  }

  return {
    get soundOn() { return on },
    setSound(v) { on = v; store.set('sound', v); if (v) sound.soft() },
    ...sound, confetti, mountains, countUp, reduce
  };
})();
