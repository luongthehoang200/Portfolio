/*
 * Portfolio runtime
 *  1. Track routing: ?track=swe|ai|security|quant. With no track the page is a landing
 *     (hero + "choose a track"); picking one renders sections 03+ for that role.
 *  2. Agents: coloured cursors "design" every [data-layer] element into view, on load,
 *     on scroll, and again whenever the content changes.
 */
(() => {
  const C = window.PORTFOLIO;
  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const TRACK_IDS = Object.keys(C.tracks);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (i) => String(i + 1).padStart(2, '0');
  const arrowIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';

  /* =============================== Agents engine =============================== */
  const engine = reduceMotion ? createStaticEngine() : createAgentEngine();

  function createStaticEngine() {
    const showAll = () => {
      document.querySelectorAll('[data-layer]:not([data-p])').forEach((el) => el.setAttribute('data-p', 'i'));
      root.classList.remove('intro');
    };
    return { start: showAll, refresh: showAll };
  }

  function createAgentEngine() {
    const AGENTS = [
      { name: 'Layout', color: '#4f8cff' },
      { name: 'Copy', color: '#f472b6' },
      { name: 'Motion', color: '#34d399' },
      { name: 'Backend', color: '#fbbf24' },
      { name: 'Rust', color: '#a78bfa' },
    ];
    const PRIORITY = ['Name', 'Portrait', 'PORTFOLIO', 'Greeting', 'Eyebrow', 'Role', 'Intro', 'CTA', 'Stat', 'Logo', 'Nav', 'Track', 'Links', 'Menu'];
    const SLOW = { travel: 300, draw: 280, hold: 160 };
    const FAST = { travel: 150, draw: 150, hold: 60 };

    const rank = (name) => { const i = PRIORITY.findIndex((p) => name.startsWith(p)); return i < 0 ? PRIORITY.length : i; };
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    /* overlay */
    const overlay = document.createElement('div');
    overlay.className = 'agents';
    overlay.setAttribute('aria-hidden', 'true');
    const ruler = document.createElement('div');
    ruler.className = 'ruler';
    ruler.innerHTML = Array.from({ length: 14 }, (_, i) => `<div class="ruler-tick"><span>${i * 100}</span></div>`).join('') + '<div class="ruler-mark"></div>';
    const rulerMark = ruler.lastElementChild;
    const guide = document.createElement('div');
    guide.className = 'guide';
    overlay.append(ruler, guide);

    const agents = AGENTS.slice(0, window.innerWidth < 768 ? 3 : 5).map((a) => {
      const box = document.createElement('div');
      box.className = 'agent-box';
      box.style.setProperty('--ac', a.color);
      box.innerHTML = '<span class="agent-box-label"></span><i></i><i></i><i></i><i></i>';
      const cursor = document.createElement('div');
      cursor.className = 'agent-cursor';
      cursor.style.setProperty('--ac', a.color);
      cursor.innerHTML = `<svg width="18" height="20" viewBox="0 0 18 20" fill="none"><path d="M1.5 1.5v14.2l3.9-3.5 2.9 6.3 2.4-1.1-2.9-6.2 5.3-.2L1.5 1.5Z" fill="${a.color}" stroke="#04060d" stroke-width="1.2" stroke-linejoin="round"/></svg><span>${a.name}</span>`;
      overlay.append(box, cursor);
      return {
        ...a, box, cursor, label: box.firstElementChild,
        task: null, readyAt: 0, t0: 0, idleAt: 0, started: false, labelled: false, revealed: false,
        fromX: 0, fromY: 0, x: window.innerWidth * (0.15 + 0.7 * Math.random()), y: window.innerHeight + 30,
      };
    });

    const bar = document.createElement('div');
    bar.className = 'agent-bar';
    bar.innerHTML = `<div class="agent-bar-inner">
        <span class="agent-dots">${agents.map((a) => `<b style="background:${a.color}"></b>`).join('')}</span>
        <span class="agent-count">${agents.length} agents</span><span class="agent-sep"></span>
        <span>Designing <strong class="ag-done">0</strong> / <span class="ag-total">–</span> layers</span>
        <button type="button" class="agent-skip">Skip</button></div>`;
    overlay.appendChild(bar);
    const doneEl = bar.querySelector('.ag-done');
    const totalEl = bar.querySelector('.ag-total');

    let phase = 'intro', timing = SLOW, running = false, lastBusy = 0, done = 0, introTimer = 0;
    const queue = [];
    const queued = new Set();

    const updateTotal = () => {
      if (phase === 'intro') totalEl.textContent = String(done + agents.filter((a) => a.task).length + queue.length);
    };
    const mark = (el, animate) => {
      if (el.hasAttribute('data-p')) return;
      el.setAttribute('data-p', animate ? 'a' : 'i');
      queued.delete(el);
      if (phase === 'intro') { done += 1; doneEl.textContent = String(done); }
    };
    const maybeFinish = () => { if (!document.querySelector('[data-layer]:not([data-p])')) root.classList.remove('intro'); };
    const goLive = () => {
      if (phase !== 'intro') return;
      phase = 'live'; timing = FAST;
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
        .map((el) => { const r = el.getBoundingClientRect(); return { el, name: el.dataset.layer || '', top: r.top, left: r.left, enq: now }; })
        .sort((a, b) => rank(a.name) - rank(b.name) || a.top - b.top || a.left - b.left);
      items.forEach((it) => { queued.add(it.el); queue.push(it); });
      if (items.length) { updateTotal(); kick(); }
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
      document.querySelectorAll('[data-layer]').forEach((el) => {
        if (el.hasAttribute('data-p') || queued.has(el)) return;
        const r = el.getBoundingClientRect();
        if (r.width < 8 || r.height < 8) { el.setAttribute('data-p', 'i'); return; } // hidden
        if (r.bottom <= 0) mark(el, false);
        else if (r.top < vh - 8) visible.push(el);
        else io.observe(el);
      });
      enqueue(visible);
      updateTotal();
      if (phase === 'intro' && !queue.length && !agents.some((a) => a.task)) { goLive(); maybeFinish(); }
    };

    const tick = (t) => {
      const W = window.innerWidth, H = window.innerHeight;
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
        let cursorOp = 0, boxOp = 0;
        if (a.task && !a.task.el.isConnected) { a.task = null; a.idleAt = t; }
        const k = a.task;
        if (k) {
          busy = true; cursorOp = 1;
          const r = k.el.getBoundingClientRect();
          const L = clamp(r.left, 4, W - 4), T = clamp(r.top, 4, H - 4);
          const R = clamp(r.right, 4, W - 4), B = clamp(r.bottom, 4, H - 4);
          const dt = t - a.t0;
          if (!a.started) { a.started = true; a.fromX = a.x; a.fromY = a.y; }
          if (dt < travel) {
            const e = easeInOut(dt / travel);
            a.x = a.fromX + (L - a.fromX) * e;
            a.y = a.fromY + (T - a.fromY) * e;
          } else {
            if (!a.labelled) { a.labelled = true; a.label.textContent = k.name; a.box.classList.toggle('label-below', T < 24); }
            if (dt < travel + draw) {
              const e = easeOut((dt - travel) / draw);
              a.x = L + (R - L) * e; a.y = T + (B - T) * e; boxOp = 1;
            } else {
              if (!a.revealed) { a.revealed = true; mark(k.el, true); }
              a.x = R; a.y = B;
              const p = (dt - travel - draw) / hold;
              boxOp = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;
            }
            a.box.style.transform = `translate3d(${L - 3}px, ${T - 3}px, 0)`;
            a.box.style.width = `${Math.max(a.x - L, 0) + 6}px`;
            a.box.style.height = `${Math.max(a.y - T, 0) + 6}px`;
          }
          if (dt >= travel + draw + hold) { a.task = null; a.idleAt = t; lastBusy = t; updateTotal(); }
        } else if (a.idleAt > 0) {
          cursorOp = clamp(1 - (t - a.idleAt) / 350, 0, 1);
          if (cursorOp > 0) busy = true;
        }
        a.cursor.style.transform = `translate3d(${a.x}px, ${a.y}px, 0)`;
        a.cursor.style.opacity = String(cursorOp);
        a.box.style.opacity = String(Math.max(0, boxOp));
      });

      if (phase === 'intro' && !busy && t - lastBusy >= 250) goLive();
      if (busy || phase === 'intro') requestAnimationFrame(tick);
      else { running = false; maybeFinish(); }
    };
    const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

    window.addEventListener('pointermove', (e) => { rulerMark.style.transform = `translate3d(0, ${e.clientY}px, 0)`; }, { passive: true });

    // pick up layers that appear later (photo load, resize, menu)
    setInterval(() => {
      if (phase !== 'live') return;
      const H = window.innerHeight, now = performance.now();
      for (let i = queue.length - 1; i >= 0; i--) {
        const it = queue[i], r = it.el.getBoundingClientRect();
        if (!it.el.isConnected || r.bottom < 0 || r.top > H || now - it.enq > 3000) { mark(it.el, false); queue.splice(i, 1); }
      }
      scan();
      maybeFinish();
    }, 400);

    return {
      start() {
        document.body.appendChild(overlay);
        if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
        root.style.overflow = 'hidden';
        window.scrollTo({ top: 0, behavior: 'instant' });
        const t0 = performance.now();
        agents.forEach((a, i) => { a.readyAt = t0 + 140 * i; });
        lastBusy = t0;
        introTimer = setTimeout(skip, 15000);
        scan();
      },
      // Call after replacing content: new elements (no data-p) get drawn.
      refresh() {
        root.classList.add('intro');
        scan();
      },
    };
  }

  /* =============================== Rendering =============================== */
  const sectionHead = (n, label, title) => `
    <div class="section-head">
      <p class="section-label" data-layer="${n} / ${label}">${n} / ${label}</p>
      <h2 data-layer="${n} / ${label} title">${title}</h2>
    </div>`;

  const termBar = (title, num = '') => `
    <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
      <span class="term-title">${title}</span>${num ? `<span class="term-num">${num}</span>` : ''}</div>`;

  const tags = (list) => `<ul class="tags">${list.map((t) => `<li>#${t.replace(/\s+/g, '')}</li>`).join('')}</ul>`;

  function renderAbout(tr) {
    return `<section class="section" id="about"><div class="container">
      ${sectionHead('03', 'About', tr.about.title)}
      <div class="about-grid">
        <div class="about-text">${tr.about.body.map((p, i) => `<p data-layer="About paragraph ${i + 1}">${p}</p>`).join('')}</div>
        <div class="code-panel" data-layer="Code panel">${termBar(tr.about.file)}<pre class="code-body">${C.code[tr.about.code]}</pre></div>
      </div></div></section>`;
  }

  function renderExperience() {
    const jobs = C.experience.map((j) => `
      <li class="job" data-layer="Experience · ${j.company.replace(/&amp;/g, '&')}">
        <div class="job-meta"><span class="job-date">${j.date}</span><span class="job-loc">${j.loc}</span></div>
        <article class="job-card${j.featured ? ' job-card--featured' : ''}">
          <h3>${j.company}</h3>
          <p class="job-role">// ${j.role}</p>
          <ul class="job-bullets">${j.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
          <p class="metric"><span>&gt;</span> ${j.metric}</p>
          ${tags(j.tags)}
        </article>
      </li>`).join('');
    const lead = C.leadership.map((l) => `
      <article class="lead-card" data-layer="Leadership · ${l.title.split(' · ')[0]}">
        <div class="lead-top"><span>${l.org}</span><span>${l.date}</span></div>
        <h3>${l.title}</h3>
        <p>${l.text}</p>
      </article>`).join('');
    return `<section class="section canvas-grid" id="experience"><div class="container">
      ${sectionHead('04', 'Experience', 'Where I\'ve shipped production code.')}
      <ol class="timeline">${jobs}</ol>
      <p class="sub-label" data-layer="Leadership label">// Leadership &amp; teaching</p>
      <div class="lead-grid">${lead}</div>
    </div></section>`;
  }

  function renderSkills(trackId, tr) {
    const cards = tr.skills.map((id, i) => {
      const s = C.skills[id];
      const text = typeof s.text === 'string' ? s.text : s.text[trackId];
      return `<article class="skill" data-layer="Skill · ${s.title.replace(/&amp;/g, '&')}">
        <div class="skill-top"><span>${pad(i)}</span><i></i></div>
        <p class="skill-big"><span>// </span>${s.big}</p>
        <h3>${s.title}</h3>
        <p>${text}</p>
        <ul class="chips">${s.chips.map((c) => `<li>${c}</li>`).join('')}</ul>
      </article>`;
    }).join('');
    return `<section class="section" id="skills"><div class="container">
      ${sectionHead('05', 'Skills', 'The stack I build and operate with.')}
      <div class="skills-grid">${cards}</div></div></section>`;
  }

  function renderProjects(tr) {
    const cards = tr.projects.map((id, i) => {
      const p = C.projects[id];
      return `<li data-layer="Project · ${p.title}">
        <article class="project${p.featured ? ' project--featured' : ''}">
          ${termBar(p.path, pad(i))}
          <div class="project-body">
            ${p.badge ? `<span class="badge${p.badgeTone === 'blue' ? ' badge--blue' : ''}">● ${p.badge}</span>` : ''}
            <h3>${p.title}</h3>
            <p class="project-sub">// ${p.sub}</p>
            <p class="project-desc">${p.desc}</p>
            <p class="metric"><span>&gt;</span> ${p.metric}</p>
            ${tags(p.tags)}
            ${p.link ? `<div class="project-actions"><a class="btn-pill" href="${p.link[1]}" target="_blank" rel="noopener noreferrer">${p.link[0]} ${arrowIcon}</a></div>` : ''}
          </div>
        </article></li>`;
    }).join('');
    return `<section class="section canvas-grid" id="projects"><div class="container">
      ${sectionHead('06', 'Projects', 'Products and projects I\'ve shipped.')}
      <ol class="projects">${cards}</ol></div></section>`;
  }

  function renderContact() {
    return `<section class="section" id="contact"><div class="container">
      ${sectionHead('07', 'Contact', 'Let\'s build something together.')}
      <div class="contact-grid">
        <div>
          <p class="contact-text" data-layer="Contact text">Looking for Summer 2027 software engineering internships: backend, iOS, web, AI &amp; data, and quant roles. My inbox is open.</p>
          <a class="cta" href="mailto:luongthehoang200@gmail.com" data-layer="Email CTA">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
            Email me</a>
        </div>
        <ul class="contact-links" data-layer="Contact details">
          <li><a href="mailto:luongthehoang200@gmail.com"><span>Email</span>luongthehoang200@gmail.com<b>↗</b></a></li>
          <li><a href="https://linkedin.com/in/hoangtheluong" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span>linkedin.com/in/hoangtheluong<b>↗</b></a></li>
          <li><a href="https://github.com/luongthehoang200" target="_blank" rel="noopener noreferrer"><span>GitHub</span>github.com/luongthehoang200<b>↗</b></a></li>
          <li><a href="tel:+17745287018"><span>Phone</span>(774) 528-7018<b>↗</b></a></li>
        </ul>
      </div></div></section>`;
  }

  function renderChoices(current) {
    $('chooseGrid').innerHTML = TRACK_IDS.map((id) => {
      const t = C.tracks[id];
      const on = id === current;
      return `<button type="button" class="choice" data-track="${id}" aria-pressed="${on}" style="--c:${t.color}" data-layer="Choice · ${t.label.replace(/&amp;/g, '&')}">
        <span class="choice-glow" aria-hidden="true"></span>
        <span class="choice-top">
          <span class="choice-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t.icon}</svg></span>
          <span class="choice-pill"><span class="when-on">✓ Viewing</span><span class="when-off">${t.short}</span></span>
        </span>
        <span class="choice-title">${t.label}</span>
        <span class="choice-text">${t.text}</span>
        <span class="choice-points">${t.points.map((p) => `<span>${p}</span>`).join('')}</span>
        <span class="choice-go">View this track <span aria-hidden="true">→</span></span>
      </button>`;
    }).join('');
  }

  function renderToggle(current) {
    $('trackToggle').innerHTML = TRACK_IDS.map((id) =>
      `<button type="button" data-track="${id}" aria-pressed="${id === current}"${id === current ? ` style="background:${C.tracks[id].color}"` : ''}>${C.tracks[id].short}</button>`
    ).join('');
  }

  function renderNav() {
    const nav = $('navLinks');
    if (nav.childElementCount) return;
    nav.innerHTML = [['about', 'About'], ['experience', 'Experience'], ['skills', 'Skills'], ['projects', 'Projects'], ['contact', 'Contact']]
      .map(([id, label]) => `<a href="#${id}" data-layer="Nav · ${label}">${label}</a>`).join('');
  }

  // Swap hero copy; changed elements lose data-p so the agents redraw them.
  function setHero(copy) {
    const swap = (el, html) => { if (el.innerHTML !== html) { el.innerHTML = html; el.removeAttribute('data-p'); } };
    swap($('heroEyebrow'), copy.eyebrow);
    swap($('heroRole'), copy.role);
    swap($('heroIntro'), copy.intro);
    const stats = copy.stats.map(([n, l]) => `<div class="stat" data-layer="Stat · ${n}"><p class="stat-num">${n}</p><p class="stat-label">${l}</p></div>`).join('')
      + '<p class="stats-note" data-layer="Stat · note">Numbers from systems I worked on directly.</p>';
    if ($('heroStats').innerHTML.replace(/\sdata-p="\w"/g, '') !== stats) $('heroStats').innerHTML = stats;
  }

  /* =============================== Track state =============================== */
  let track = null;

  function applyTrack(id, { scroll = false, initial = false } = {}) {
    const tr = C.tracks[id];
    if (!tr) return;
    const changed = id !== track;
    track = id;
    root.dataset.track = id;
    root.style.setProperty('--mode', tr.color);
    document.title = `Hoang Luong | ${tr.label.replace(/&amp;/g, '&')} · SWE Intern`;

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('track', id);
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* file:// in some browsers */ }

    renderNav();
    renderToggle(id);
    renderChoices(id);
    setHero(tr.hero);
    $('chooseHint').innerHTML = 'Switch tracks any time, here or in the top bar.';
    if (changed) {
      $('gated').innerHTML = renderAbout(tr) + renderExperience() + renderSkills(id, tr) + renderProjects(tr) + renderContact();
    }
    if (!initial) engine.refresh();
    if (scroll) setTimeout(() => $('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    setActive();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-track]');
    if (!btn) return;
    const id = btn.dataset.track;
    const fromToggle = !!btn.closest('#trackToggle');
    if (id === track) { if (!fromToggle) $('about')?.scrollIntoView({ behavior: 'smooth' }); return; }
    const wasChosen = !!track;
    applyTrack(id, { scroll: !fromToggle || !wasChosen });
  });

  /* =============================== Small UI =============================== */
  const navLinks = $('navLinks');
  const menuToggle = $('menuToggle');
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) { navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }
  });

  const marquee = $('marqueeTrack');
  [...marquee.children].forEach((item) => { const c = item.cloneNode(true); c.setAttribute('aria-hidden', 'true'); marquee.appendChild(c); });

  $('year').textContent = String(new Date().getFullYear());

  function setActive() {
    const y = window.scrollY + 140;
    let current = '';
    document.querySelectorAll('main section[id]').forEach((s) => { if (s.offsetTop <= y) current = s.id; });
    navLinks.querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  }
  window.addEventListener('scroll', setActive, { passive: true });

  /* =============================== Boot =============================== */
  const initialTrack = new URLSearchParams(window.location.search).get('track');
  if (initialTrack && C.tracks[initialTrack]) applyTrack(initialTrack, { initial: true });
  else { renderToggle(null); renderChoices(null); setHero(C.landing); }
  engine.start();
})();
