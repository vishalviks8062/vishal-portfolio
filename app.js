(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  $('#year').textContent = new Date().getFullYear();

  /* ---------- theme toggle (dark default, choice remembered) ---------- */
  const root = document.documentElement;
  const isLight = () => root.getAttribute('data-theme') === 'light';
  const themeBtn = $('#themeBtn'), themeMeta = $('meta[name="theme-color"]');
  const syncTheme = () => {
    const light = isLight();
    themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeBtn.setAttribute('aria-pressed', String(light));
    if (themeMeta) themeMeta.setAttribute('content', light ? '#f5f7fb' : '#05070d');
  };
  themeBtn.addEventListener('click', () => {
    if (isLight()) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', 'light');
    try { localStorage.setItem('theme', isLight() ? 'light' : 'dark'); } catch (e) {}
    syncTheme();
    if (typeof redrawMesh === 'function') redrawMesh();
  });
  syncTheme();
  let redrawMesh;

  /* ---------- nav: scrolled state, mobile menu, active link, progress ---------- */
  const nav = $('#nav'), toggle = $('#navToggle'), links = $('#navLinks'), bar = $('#progress');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  $$('a', links).forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
  }));
  const onScroll = () => {
    const h = document.documentElement;
    nav.classList.toggle('scrolled', h.scrollTop > 30);
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const sections = $$('main section[id]');
  const navMap = new Map($$('a[href^="#"]', links).map(a => [a.getAttribute('href').slice(1), a]));
  const io2 = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navMap.forEach(a => a.classList.remove('active'));
    const a = navMap.get(e.target.id); if (a && !a.classList.contains('nav__cta')) a.classList.add('active');
  }), { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => io2.observe(s));

  /* ---------- reveal on scroll + counters ---------- */
  const countUp = el => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0);
    const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = pre + end.toFixed(dec) + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const step = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + (end * e).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const siblings = $$('.reveal', el.parentElement);
    el.style.transitionDelay = Math.min(siblings.indexOf(el), 6) * 70 + 'ms';
    el.classList.add('in');
    $$('[data-count]', el).forEach(countUp);
    io.unobserve(el);
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- typed role ---------- */
  const words = ['AI agents', 'MCP servers', 'distributed systems', 'LLM platforms', 'tools that LLMs trust'];
  const typed = $('#typed');
  if (!reduce) {
    let wi = 0, ci = words[0].length, del = true;
    const tick = () => {
      const w = words[wi];
      if (del) { ci--; if (ci === 0) { del = false; wi = (wi + 1) % words.length; } }
      else { ci++; if (ci === words[wi].length) { del = true; typed.textContent = words[wi]; return setTimeout(tick, 1800); } }
      typed.textContent = words[wi].slice(0, ci) || '​';
      setTimeout(tick, del ? 35 : 70);
    };
    setTimeout(tick, 2200);
  }

  /* ---------- distributed-network canvas ---------- */
  const cv = $('#mesh'), ctx = cv.getContext('2d');
  let W, H, DPR, nodes = [], packets = [], mouse = { x: -999, y: -999 }, running = true;
  const PALETTE = {
    dark: { c: ['34,211,238', '167,139,250', '244,114,182'], line: .22, packet: 'rgba(255,255,255,.9)' },
    light: { c: ['8,145,178', '124,58,237', '219,39,119'], line: .3, packet: 'rgba(15,23,42,.75)' },
  };
  const pal = () => PALETTE[isLight() ? 'light' : 'dark'];
  const resize = () => {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.round(Math.min(90, Math.max(28, W * H / 16000)));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
      r: Math.random() * 1.6 + .8, ci: (Math.random() * 3) | 0, hub: Math.random() < .12
    }));
    packets = [];
  };
  const LINK = 150;
  const frame = () => {
    if (!running) return;
    const P = pal();
    ctx.clearRect(0, 0, W, H);
    for (const p of nodes) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120) { p.x += dx / d * .6; p.y += dy / d * .6; }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(${P.c[a.ci]},${(1 - d / LINK) * P.line})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if (packets.length < 26 && Math.random() < .0009) packets.push({ a, b, t: 0, s: .008 + Math.random() * .012 });
        }
      }
    }
    packets = packets.filter(k => {
      k.t += k.s; if (k.t >= 1) return false;
      const x = k.a.x + (k.b.x - k.a.x) * k.t, y = k.a.y + (k.b.y - k.a.y) * k.t;
      ctx.fillStyle = P.packet; ctx.shadowColor = `rgb(${P.c[k.a.ci]})`; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
      return true;
    });
    for (const p of nodes) {
      ctx.fillStyle = `rgba(${P.c[p.ci]},${p.hub ? .95 : .6})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.hub ? p.r + 1.6 : p.r, 0, Math.PI * 2); ctx.fill();
      if (p.hub) { ctx.strokeStyle = `rgba(${P.c[p.ci]},.25)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 6, 0, Math.PI * 2); ctx.stroke(); }
    }
    requestAnimationFrame(frame);
  };
  resize();
  window.addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 150); });
  cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  redrawMesh = () => { if (!running) { running = true; frame(); running = false; } };
  if (reduce) { running = false; requestAnimationFrame(() => { running = true; frame(); running = false; }); }
  else {
    new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting && !document.hidden; if (running && !was) frame(); }).observe(cv);
    document.addEventListener('visibilitychange', () => { const was = running; running = !document.hidden; if (running && !was) frame(); });
    frame();
  }

  /* ---------- cursor glow, card spotlight, tilt, magnetic buttons ---------- */
  const fine = window.matchMedia('(pointer: fine)').matches;
  const glow = $('#glow');
  if (fine && !reduce) {
    window.addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, { passive: true });
    $$('.card, .stat').forEach(c => c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
    const tilt = $('.tilt');
    const hero = $('.hero');
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      tilt.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    hero.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  } else glow.style.display = 'none';

  /* ---------- project filters ---------- */
  const cards = $$('#projectGrid .card');
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter').forEach(b => { b.classList.toggle('is-on', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
    const f = btn.dataset.f;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.cat.split(' ').includes(f);
      c.classList.toggle('hide', !show);
      if (show) c.classList.add('in');
    });
  }));

  /* ---------- agent trace replay ---------- */
  const trace = $('#trace');
  const script = [
    ['d', '# question from an SRE in the portal'],
    ['u', 'user  › What would it cost to make app "checkout-prod" zone resilient?'],
    ['', ''],
    ['a', 'agent › intent = cost_advisory  (routed by dispatcher)'],
    ['a', 'agent › calling tool get_app_resources(app="checkout-prod")'],
    ['t', '  tool ← ARG query: 14 resources · 6 VMs · 2 VMSS · 3 disks · 3 IPs'],
    ['a', 'agent › calling tool get_usage(resources, window="30d")'],
    ['t', '  tool ← Azure Monitor (OBO): avg 61% CPU, 2 VMSS at 1 instance'],
    ['a', 'agent › calling tool price_zone_upgrade(skus, region="centralindia")'],
    ['t', '  tool ← Retail Prices API: 9 SKUs priced'],
    ['t', '  tool ← computed in code, not by the model:'],
    ['r', '         +$412.80 / month  · 3 IPs → Standard zonal: $0.00 extra'],
    ['', ''],
    ['a', 'agent › Zone resilience for checkout-prod adds ≈ $413/month.'],
    ['a', '        3 public IP upgrades are free — start there.'],
    ['d', '# A2A response returned · 4 tool calls · 1.2s'],
  ];
  const cls = { u: 'u', a: 'a', t: 't', r: 'r', d: 'd' };
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  if (reduce) {
    trace.innerHTML = script.map(([k, s]) => k ? `<span class="${cls[k]}">${esc(s)}</span>` : '').join('\n');
  } else {
    let started = false;
    const play = async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      while (true) {
        let html = '';
        for (const [k, s] of script) {
          let line = '';
          const speed = k === 'u' ? 22 : k === 'a' ? 12 : 6;
          for (const ch of s) {
            line += ch;
            trace.innerHTML = html + (k ? `<span class="${cls[k]}">${esc(line)}</span>` : '') + '<span class="cur"></span>';
            await sleep(speed);
          }
          html += (k ? `<span class="${cls[k]}">${esc(s)}</span>` : '') + '\n';
          trace.innerHTML = html + '<span class="cur"></span>';
          await sleep(k === 't' ? 380 : k === 'a' ? 260 : 160);
        }
        await sleep(5200);
      }
    };
    new IntersectionObserver(([e], o) => { if (e.isIntersecting && !started) { started = true; o.disconnect(); play(); } }, { threshold: .3 }).observe(trace);
  }

  /* ---------- copy email ---------- */
  const toast = $('#toast');
  $('#copyEmail').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('vishal.k.official8062@gmail.com'); toast.textContent = 'Email copied ✓'; }
    catch { toast.textContent = 'vishal.k.official8062@gmail.com'; }
    toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 1800);
  });
})();
