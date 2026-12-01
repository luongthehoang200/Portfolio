/*
 * Portfolio interactions:
 *  - "agents" intro: coloured cursors draw every [data-layer] element in turn,
 *    then keep drawing new layers as they scroll into view
 *  - path switch (Systems / AI), mobile menu, marquee, active nav link
 */
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Small UI bits ---------------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    })
  );

  const track = document.getElementById('marqueeTrack');
  if (track) {
    [...track.children].forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const sections = [...document.querySelectorAll('main section[id]')];
  const navAnchors = navLinks ? [...navLinks.querySelectorAll('a')] : [];
  const setActive = () => {
    const y = window.scrollY + 140;
    let current = '';
    sections.forEach((s) => { if (s.offsetTop <= y) current = s.id; });
    navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ---------------- Numbering that follows visual order ---------------- */
  const renumber = () => {
    const number = (items, sel) =>
      items
        .sort((a, b) => (+getComputedStyle(a).order) - (+getComputedStyle(b).order))
        .forEach((el, i) => { const n = el.querySelector(sel); if (n) n.textContent = String(i + 1).padStart(2, '0'); });
    number([...document.querySelectorAll('.skill')], '.skill-n');
    number([...document.querySelectorAll('.projects > li')], '.term-num');
  };

  /* ---------------- Path switch ---------------- */
  const modeButtons = document.querySelectorAll('[data-set-mode]');
  const syncModeButtons = () => {
    modeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setMode === root.dataset.mode)));
  };
  syncModeButtons();
  renumber();

  let engine = null;
  modeButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const mode = btn.dataset.setMode;
      if (mode === root.dataset.mode) return;
      root.dataset.mode = mode;
      try { localStorage.setItem('mode', mode); } catch (e) { /* private mode */ }
      syncModeButtons();
      renumber();
      engine?.redraw();
    })
  );

  /* ---------------- Agents engine ---------------- */
  const layers = () => document.querySelectorAll('[data-layer]');

  if (reduceMotion) {
    layers().forEach((el) => el.setAttribute('data-p', 'i'));
    root.classList.remove('intro');
    return;
  }

  const AGENTS = [
    { name: 'Layout', color: '#4f8cff' },
    { name: 'Copy', color: '#f472b6' },
    { name: 'Motion', color: '#34d399' },
    { name: 'Rust', color: '#fbbf24' },
    { name: 'Infra', color: '#a78bfa' },
  ];
  // Layers whose name starts with one of these are drawn first, in this order.
  const PRIORITY = ['Name', 'Portrait', 'PORTFOLIO', 'Greeting', 'Eyebrow', 'Role', 'Intro', 'CTA', 'Stat', 'Logo', 'Nav', 'Mode', 'Links', 'Menu'];
  const SLOW = { travel: 300, draw: 280, hold: 160 };
  const FAST = { travel: 150, draw: 150, hold: 60 };
  const INTRO_TIMEOUT = 15000;

  const rank = (name) => { const i = PRIORITY.findIndex((p) => name.startsWith(p)); return i < 0 ? PRIORITY.length : i; };
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const agentCount = window.innerWidth < 768 ? 3 : 5;

  /* --- overlay DOM --- */
  const overlay = document.createElement('div');
  overlay.className = 'agents';
  overlay.setAttribute('aria-hidden', 'true');

  const ruler = document.createElement('div');
  ruler.className = 'ruler';
  for (let i = 0; i < 14; i++) {
    const tick = document.createElement('div');
    tick.className = 'ruler-tick';
    tick.innerHTML = `<span>${i * 100}</span>`;
    ruler.appendChild(tick);
  }
  const rulerMark = document.createElement('div');
  rulerMark.className = 'ruler-mark';
  ruler.appendChild(rulerMark);
  const guide = document.createElement('div');
  guide.className = 'guide';
  overlay.append(ruler, guide);

  const agents = AGENTS.slice(0, agentCount).map((a) => {
    const box = document.createElement('div');
    box.className = 'agent-box';
    box.style.setProperty('--ac', a.color);
    box.innerHTML = '<span class="agent-box-label"></span><i></i><i></i><i></i><i></i>';
    const cursor = document.createElement('div');
    cursor.className = 'agent-cursor';
    cursor.style.setProperty('--ac', a.color);
    cursor.innerHTML =
      `<svg width="18" height="20" viewBox="0 0 18 20" fill="none"><path d="M1.5 1.5v14.2l3.9-3.5 2.9 6.3 2.4-1.1-2.9-6.2 5.3-.2L1.5 1.5Z" fill="${a.color}" stroke="#04060d" stroke-width="1.2" stroke-linejoin="round"/></svg><span>${a.name}</span>`;
    overlay.append(box, cursor);
    return {
      ...a, box, cursor, label: box.firstElementChild,
      task: null, readyAt: 0, t0: 0, idleAt: 0,
      started: false, labelled: false, revealed: false,
      fromX: 0, fromY: 0,
      x: window.innerWidth * (0.15 + 0.7 * Math.random()), y: window.innerHeight + 30,
    };
  });

  const bar = document.createElement('div');
  bar.className = 'agent-bar';
  bar.innerHTML =
    `<div class="agent-bar-inner">
       <span class="agent-dots">${agents.map((a) => `<b style="background:${a.color}"></b>`).join('')}</span>
       <span class="agent-count">${agents.length} agents</span>
       <span class="agent-sep"></span>
       <span>Designing <strong id="agDone">0</strong> / <span id="agTotal">–</span> layers</span>
       <button type="button" class="agent-skip">Skip</button>
     </div>`;
  overlay.appendChild(bar);
  document.body.appendChild(overlay);
  const doneEl = bar.querySelector('#agDone');
  const totalEl = bar.querySelector('#agTotal');

  /* --- state --- */
  let phase = 'intro';
  let timing = SLOW;
  let rafId = 0;
  let running = false;
  let lastBusy = 0;
  let done = 0;
  const queue = [];
  const queued = new Set();

  const updateTotal = () => {
    if (phase !== 'intro') return;
    totalEl.textContent = String(done + agents.filter((a) => a.task).length + queue.length);
  };

  // Reveal a layer: animated wipe ("a") or instant ("i").
  const mark = (el, animate) => {
    if (el.hasAttribute('data-p')) return;
    el.setAttribute('data-p', animate ? 'a' : 'i');
    queued.delete(el);
    if (phase === 'intro') { done += 1; doneEl.textContent = String(done); }
  };

  const maybeFinish = () => {
    if (!document.querySelector('[data-layer]:not([data-p])')) root.classList.remove('intro');
  };

  const goLive = () => {
    if (phase !== 'intro') return;
    phase = 'live';
    timing = FAST;
    clearTimeout(introTimer);
    root.style.overflow = '';
    overlay.classList.add('done');
  };

  const skip = () => {
    agents.forEach((a) => { if (a.task) mark(a.task.el, false); a.task = null; });
    queue.forEach((t) => mark(t.el, false));
    queue.length = 0;
    goLive();
    maybeFinish();
  };
  bar.querySelector('.agent-skip').addEventListener('click', skip);

  const enqueue = (els) => {
    const now = performance.now();
    const items = els
      .filter((el) => !el.hasAttribute('data-p') && !queued.has(el))
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { el, name: el.dataset.layer || '', top: r.top, left: r.left, enq: now };
      })
      .sort((a, b) => rank(a.name) - rank(b.name) || a.top - b.top || a.left - b.left);
    items.forEach((it) => { queued.add(it.el); queue.push(it); });
    if (items.length) { updateTotal(); start(); }
  };

  const io = new IntersectionObserver((entries) => {
    const visible = [];
    for (const e of entries) {
      if (e.isIntersecting) { io.unobserve(e.target); visible.push(e.target); }
      else if (e.boundingClientRect.bottom <= 0) { io.unobserve(e.target); mark(e.target, false); }
    }
    enqueue(visible);
  }, { rootMargin: '0px 0px -4% 0px' });

  const scan = () => {
    for (let i = queue.length - 1; i >= 0; i--) {
      if (!queue[i].el.isConnected) { queued.delete(queue[i].el); queue.splice(i, 1); }
    }
    const vh = window.innerHeight;
    const visible = [];
    layers().forEach((el) => {
      if (el.hasAttribute('data-p') || queued.has(el)) return;
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) { el.setAttribute('data-p', 'i'); return; } // hidden (other path / no photo)
      if (r.bottom <= 0) mark(el, false);
      else if (r.top < vh - 8) visible.push(el);
      else io.observe(el);
    });
    enqueue(visible);
    updateTotal();
    if (phase === 'intro' && !queue.length && !agents.some((a) => a.task)) { goLive(); maybeFinish(); }
  };

  const tick = (t) => {
    rafId = 0;
    const W = window.innerWidth;
    const H = window.innerHeight;

    // hand out work to idle agents
    for (const a of agents) {
      if (a.task || t < a.readyAt) continue;
      while (queue.length) {
        const it = queue.shift();
        const r = it.el.getBoundingClientRect();
        const stale = phase === 'live' && t - it.enq > 1000;
        if (!it.el.isConnected || r.bottom < 0 || r.top > H || stale) { mark(it.el, false); continue; }
        Object.assign(a, { task: it, t0: t, started: false, labelled: false, revealed: false });
        break;
      }
    }

    const { travel, draw, hold } = timing;
    let busy = queue.length > 0;

    agents.forEach((a) => {
      let cursorOpacity = 0;
      let boxOpacity = 0;
      const k = a.task;
      if (k) {
        busy = true;
        cursorOpacity = 1;
        const r = k.el.getBoundingClientRect();
        const L = clamp(r.left, 4, W - 4), T = clamp(r.top, 4, H - 4);
        const R = clamp(r.right, 4, W - 4), B = clamp(r.bottom, 4, H - 4);
        const dt = t - a.t0;
        if (!a.started) { a.started = true; a.fromX = a.x; a.fromY = a.y; }

        if (dt < travel) {
          const e = easeInOutCubic(dt / travel);
          a.x = a.fromX + (L - a.fromX) * e;
          a.y = a.fromY + (T - a.fromY) * e;
        } else {
          if (!a.labelled) { a.labelled = true; a.label.textContent = k.name; a.box.classList.toggle('label-below', T < 24); }
          if (dt < travel + draw) {
            const e = easeOutCubic((dt - travel) / draw);
            a.x = L + (R - L) * e;
            a.y = T + (B - T) * e;
            boxOpacity = 1;
          } else {
            if (!a.revealed) { a.revealed = true; mark(k.el, true); }
            a.x = R; a.y = B;
            const p = (dt - travel - draw) / hold;
            boxOpacity = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;
          }
          a.box.style.transform = `translate3d(${L - 3}px, ${T - 3}px, 0)`;
          a.box.style.width = `${Math.max(a.x - L, 0) + 6}px`;
          a.box.style.height = `${Math.max(a.y - T, 0) + 6}px`;
        }
        if (dt >= travel + draw + hold) { a.task = null; a.idleAt = t; lastBusy = t; updateTotal(); }
      } else if (a.idleAt > 0) {
        cursorOpacity = clamp(1 - (t - a.idleAt) / 350, 0, 1);
        if (cursorOpacity > 0) busy = true;
      }
      a.cursor.style.transform = `translate3d(${a.x}px, ${a.y}px, 0)`;
      a.cursor.style.opacity = String(cursorOpacity);
      a.box.style.opacity = String(Math.max(0, boxOpacity));
    });

    if (phase === 'intro' && !busy && t - lastBusy >= 250) goLive();
    if (busy || phase === 'intro') rafId = requestAnimationFrame(tick);
    else { running = false; maybeFinish(); }
  };

  function start() {
    if (!running) { running = true; rafId = requestAnimationFrame(tick); }
  }

  // Re-draw the content that changes when switching paths.
  const redraw = () => {
    agents.forEach((a) => { if (a.task && a.task.el.closest('[data-swap]')) { a.task.el.setAttribute('data-p', 'i'); a.task = null; } });
    document.querySelectorAll('[data-swap] [data-layer], [data-swap][data-layer]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || r.bottom < 0 || r.top > window.innerHeight) {
        el.setAttribute('data-p', 'i'); // off-screen or hidden: just show it
        return;
      }
      el.removeAttribute('data-p');
      queued.delete(el);
    });
    root.classList.add('intro');
    scan();
  };
  engine = { redraw };

  // ruler marker follows the pointer
  window.addEventListener('pointermove', (e) => { rulerMark.style.transform = `translate3d(0, ${e.clientY}px, 0)`; }, { passive: true });

  // keep picking up layers that appear later (photo loaded, resize, etc.)
  setInterval(() => {
    if (phase !== 'live') return;
    const H = window.innerHeight;
    const now = performance.now();
    for (let i = queue.length - 1; i >= 0; i--) {
      const it = queue[i];
      const r = it.el.getBoundingClientRect();
      if (!it.el.isConnected || r.bottom < 0 || r.top > H || now - it.enq > 3000) { mark(it.el, false); queue.splice(i, 1); }
    }
    scan();
    maybeFinish();
  }, 400);

  // kick off
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  root.style.overflow = 'hidden';
  window.scrollTo({ top: 0, behavior: 'instant' });
  const t0 = performance.now();
  agents.forEach((a, i) => { a.readyAt = t0 + 140 * i; });
  lastBusy = t0;
  const introTimer = setTimeout(skip, INTRO_TIMEOUT);
  scan();
})();
