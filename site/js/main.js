/* =========================================================
   MEU INSTITUTO · main.js
   ========================================================= */
(() => {
  'use strict';
  const S = window.SITE, SECOES = window.SECOES, ITENS = window.ITENS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const secById = Object.fromEntries(SECOES.map(s => [s.id, s]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const wa = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = (h) => h.replace(/<[^>]+>/g, '');

  /* Espaço reservado: mostra nome e tamanho do arquivo até a foto existir */
  const ph = (path, w, h, alt, lazy = true) => `
    <figure class="ph" style="aspect-ratio:${w}/${h}">
      <span class="ph-label"><b>${esc(alt)}</b>${path}<br>${w} × ${h}px</span>
      <img src="${path}" width="${w}" height="${h}" alt="${esc(alt)}" ${lazy ? 'loading="lazy" decoding="async"' : ''}
        onload="this.parentNode.classList.add('ok')" onerror="this.remove()">
    </figure>`;

  /* ---------- Conteúdo fixo ---------- */
  $$('.js-wa').forEach(a => a.href = wa(`Olá! Vim pelo site do ${S.marca} e gostaria de agendar um atendimento.`));
  $('#heroCity').textContent = S.cidade;
  $('#heroSub').textContent = S.hero.sub;
  $('#heroTitle').innerHTML = S.hero.linhas.map(l => `<span class="ln"><span class="ln-in">${l}</span></span>`).join('');
  $('#manifesto').innerHTML = S.manifesto.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ');
  $$('#statItens, .js-count-itens').forEach(el => { el.dataset.count = ITENS.length; el.textContent = ITENS.length; });
  $('#fEnd').innerHTML = `${esc(S.endereco)}<br>${esc(S.cep)}`;
  $('#fMapa').href = S.mapa;
  $('#fTel').textContent = S.telefone; $('#fTel').href = wa(`Olá! Vim pelo site do ${S.marca}.`); $('#fTel').target = '_blank';
  $('#fHorario').textContent = S.horario;
  $('#fClinicas').innerHTML = SECOES.map(s => `<li><a href="#sec-${s.id}">${esc(s.nome)}</a></li>`).join('');
  $('#fMarcas').textContent = `Clínicas do Instituto: ${SECOES.filter(s => s.marca).map(s => s.marca).join(', ')}.`;
  if (S.instagram) $('#fRedes').innerHTML = `<a class="link" href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener">@${esc(S.instagram)}</a>`;
  else $('#fRedesBox').innerHTML = `<h3>WhatsApp</h3><p>Fale com a recepção e tire suas dúvidas.</p>`;
  $('#mobileFoot').innerHTML = `${esc(S.endereco)} · ${esc(S.telefone)}`;
  $('#ano').textContent = new Date().getFullYear();
  $('#fResp').textContent = `Responsável técnica: ${S.responsavel}`;

  /* ---------- Vitrine ---------- */
  $('#clinicas').innerHTML = SECOES.map((s, i) => {
    const itens = ITENS.filter(it => it.secao === s.id);
    return `
    <section class="sec ${s.tom} ${i % 2 ? 'flip' : ''}" id="sec-${s.id}" data-sec="${s.id}" style="--c1:${s.cores[0]};--c2:${s.cores[1]}">
      <div class="sec-fx fx-${s.id}" aria-hidden="true"></div>
      <div class="sec-head">
        <div class="sec-cover">${ph(`assets/secoes/${s.id}.jpg`, 1600, 1200, `Capa ${s.nome}`)}</div>
        <div class="sec-copy">
          <p class="eyebrow">${esc(s.nome)}</p>
          <h2 class="sec-title">${s.titulo}</h2>
          <p class="lead">${esc(s.texto)}</p>
          ${s.marca ? `<p class="sec-marca">Atendido pela <b>${esc(s.marca)}</b>, clínica do Meu Instituto</p>` : ''}
          <p class="sec-num">${String(i + 1).padStart(2, '0')} / ${String(SECOES.length).padStart(2, '0')} · ${itens.length} serviços</p>
        </div>
      </div>
      <div class="grid">
        ${itens.map(it => `
          <button class="card" data-id="${it.id}" aria-label="Ver detalhes de ${esc(it.nome)}">
            <div class="card-media"><span class="halo"></span>${ph(`assets/itens/${it.id}.jpg`, 800, 640, it.nome)}</div>
            <div class="card-body">
              <span class="card-tag">${esc(s.curto)}</span>
              <span class="card-name">${esc(it.nome)}</span>
              <span class="card-desc">${esc(it.desc)}</span>
              <span class="card-foot"><span class="card-price">${esc(it.preco)}</span><span class="card-more">Ver detalhes →</span></span>
            </div>
            <span class="card-shine"></span>
          </button>`).join('')}
      </div>
    </section>`;
  }).join('');

  /* ---------- Barra de seções ---------- */
  const track = $('#secbarTrack'), pill = $('#secbarPill'), secbar = $('#secbar');
  track.insertAdjacentHTML('beforeend', SECOES.map(s => `<a href="#sec-${s.id}" data-sec="${s.id}">${esc(s.curto)}</a>`).join(''));
  const barLinks = $$('a', track);
  const movePill = (id) => {
    const a = barLinks.find(l => l.dataset.sec === id); if (!a) return;
    barLinks.forEach(l => l.classList.toggle('on', l === a));
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
    pill.style.background = secById[id].cores[1];
    a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };
  let activeSec = null;
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && e.target.dataset.sec !== activeSec) { activeSec = e.target.dataset.sec; movePill(activeSec); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.sec').forEach(s => secObs.observe(s));

  /* ---------- Header + barra visíveis conforme rolagem ---------- */
  const header = $('#header'), vit = $('#clinicas');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-solid', y > 40);
    header.classList.toggle('is-hidden', y > 500 && y > lastY && !document.body.classList.contains('menu-open'));
    lastY = y;
    const r = vit.getBoundingClientRect();
    secbar.classList.toggle('is-on', r.top < innerHeight * .4 && r.bottom > innerHeight * .4);
    revealManifesto();
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Manifesto palavra por palavra ---------- */
  const mWords = $$('#manifesto .w'), mBox = $('#manifesto');
  function revealManifesto() {
    const r = mBox.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
    const n = Math.round(p * mWords.length);
    mWords.forEach((w, i) => w.classList.toggle('on', i < n));
  }

  /* ---------- Menu do celular ---------- */
  const burger = $('#burger'), menu = $('#mobileMenu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('is-open', open); menu.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('menu-open', open); document.body.classList.toggle('is-locked', open);
    window.__lenis && (open ? window.__lenis.stop() : window.__lenis.start());
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Rolagem suave para âncoras ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href') === '#') return;
    const t = document.querySelector(a.getAttribute('href')); if (!t) return;
    e.preventDefault();
    const top = t.getBoundingClientRect().top + scrollY - (t.classList.contains('sec') ? 60 : 0);
    if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.4 });
    else window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Página de detalhe ---------- */
  const detail = $('#detail');
  let curIdx = -1, lastFocus = null, clickPt = null;
  const renderDetail = (it) => {
    const s = secById[it.secao];
    detail.style.setProperty('--c1', s.cores[0]); detail.style.setProperty('--c2', s.cores[1]);
    $('#detailMarquee').textContent = `${it.nome} · ${it.nome} · `;
    $('#detailSec').textContent = s.marca ? `${s.nome} · ${s.marca}` : s.nome;
    $('#detailName').innerHTML = [...it.nome].map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join('');
    $('#detailDesc').textContent = it.desc;
    $('#detailList').innerHTML = it.destaques.map(d => `<li>${esc(d)}</li>`).join('');
    $('#detailPrice').textContent = it.preco;
    $('#detailMedia').innerHTML = ph(`assets/itens/${it.id}.jpg`, 800, 640, it.nome, false);
    const cta = $('#detailCta');
    cta.href = wa(`Olá! Vim pelo site do ${S.marca} e gostaria de agendar: ${it.nome}.`);
    cta.textContent = it.secao === 'pesquisa' ? 'Quero participar' : 'Agendar pelo WhatsApp';
    $('#detailCount').textContent = `${curIdx + 1} / ${ITENS.length}`;
    document.title = `${it.nome} · ${S.marca}`;
  };
  const openDetail = (id) => {
    const i = ITENS.findIndex(x => x.id === id); if (i < 0) return closeDetail(true);
    const wasOpen = !detail.hidden;
    curIdx = i; renderDetail(ITENS[i]);
    if (!wasOpen) {
      lastFocus = document.activeElement;
      detail.hidden = false; document.body.classList.add('is-locked'); window.__lenis && window.__lenis.stop();
      window.__detailOpen && window.__detailOpen(detail, clickPt);
      $('#detailClose').focus({ preventScroll: true });
    } else {
      window.__detailSwap && window.__detailSwap(detail);
    }
    detail.scrollTop = 0;
  };
  const baseTitle = document.title;
  function closeDetail(fromHash) {
    if (detail.hidden) return;
    const done = () => {
      detail.hidden = true; document.body.classList.remove('is-locked'); document.title = baseTitle; window.__lenis && window.__lenis.start();
      lastFocus && lastFocus.focus({ preventScroll: true });
    };
    window.__detailClose ? window.__detailClose(detail, clickPt, done) : done();
    if (!fromHash && location.hash.startsWith('#item-')) history.back();
  }
  const go = (d) => { const n = (curIdx + d + ITENS.length) % ITENS.length; history.replaceState(null, '', '#item-' + ITENS[n].id); openDetail(ITENS[n].id); };
  $('#clinicas').addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return;
    clickPt = { x: e.clientX || innerWidth / 2, y: e.clientY || innerHeight / 2 };
    location.hash = 'item-' + c.dataset.id;
  });
  const route = () => {
    const h = location.hash;
    if (h.startsWith('#item-')) openDetail(h.slice(6)); else closeDetail(true);
  };
  addEventListener('hashchange', route);
  $('#detailClose').addEventListener('click', () => closeDetail(false));
  $('#detailPrev').addEventListener('click', () => go(-1));
  $('#detailNext').addEventListener('click', () => go(1));
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!detail.hidden) closeDetail(false); else if (menu.classList.contains('is-open')) setMenu(false); }
    if (!detail.hidden && e.key === 'ArrowRight') go(1);
    if (!detail.hidden && e.key === 'ArrowLeft') go(-1);
    if (!detail.hidden && e.key === 'Tab') { // mantém o foco dentro do overlay
      const f = $$('a[href],button', detail).filter(x => x.offsetParent !== null);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });
  let tx = 0, ty = 0; // swipe no celular
  detail.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  detail.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- Carrossel de depoimentos (arrastável) ---------- */
  const car = $('#carousel'), ctrack = $('#carouselTrack');
  ctrack.innerHTML = S.depoimentos.map(d => `
    <blockquote class="quote"><p>${esc(d.texto)}</p>
      <footer>${esc(d.nome)} ${d.exemplo ? '<span class="tag-ex">exemplo</span>' : ''}</footer></blockquote>`).join('');
  let cx = 0, start = 0, base = 0, drag = false, vel = 0, lastX = 0;
  const maxX = () => Math.min(0, car.clientWidth - ctrack.scrollWidth - parseFloat(getComputedStyle(car).paddingLeft) * 2);
  const setX = (x) => { cx = Math.max(maxX() - 40, Math.min(40, x)); ctrack.style.transform = `translate3d(${cx}px,0,0)`; };
  const settle = () => { const t = Math.max(maxX(), Math.min(0, cx + vel * 12)); ctrack.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)'; setX(t); };
  car.addEventListener('pointerdown', e => { drag = true; start = lastX = e.clientX; base = cx; vel = 0; ctrack.style.transition = 'none'; car.classList.add('is-drag'); car.setPointerCapture(e.pointerId); });
  car.addEventListener('pointermove', e => { if (!drag) return; vel = e.clientX - lastX; lastX = e.clientX; setX(base + e.clientX - start); });
  ['pointerup', 'pointercancel'].forEach(ev => car.addEventListener(ev, () => { if (!drag) return; drag = false; car.classList.remove('is-drag'); settle(); }));
  car.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { vel = 0; ctrack.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; setX(Math.max(maxX(), Math.min(0, cx + (e.key === 'ArrowRight' ? -440 : 440)))); } });

  /* ---------- Loader ---------- */
  const loader = $('#loader'), num = $('#loaderNum'), bar = $('#loaderBar');
  const startSite = () => {
    document.body.classList.remove('is-loading');
    window.__intro && window.__intro();
    route(); onScroll();
  };
  if (reduce) { loader.classList.add('is-gone'); startSite(); }
  else {
    let p = 0, ready = false;
    addEventListener('load', () => ready = true);
    setTimeout(() => ready = true, 2600);
    const t0 = performance.now();
    const tick = (t) => {
      const target = ready ? 100 : Math.min(90, (t - t0) / 18);
      p += (target - p) * .08 + (ready ? .6 : 0); p = Math.min(100, p);
      num.textContent = Math.floor(p); bar.style.transform = `scaleX(${p / 100})`;
      if (p < 100) requestAnimationFrame(tick);
      else {
        loader.classList.add('is-out');
        setTimeout(() => { loader.classList.add('is-gone'); startSite(); }, 850);
      }
    };
    requestAnimationFrame(tick);
  }

  window.__site = { fine, reduce, onScroll };
})();

/* =========================================================
   EFEITOS E ANIMAÇÕES (GSAP + ScrollTrigger + Lenis)
   Se as bibliotecas não carregarem, o site continua funcionando sem efeitos.
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches && innerWidth > 820;

  /* ---------- Efeitos de fundo de cada clínica (CSS puro) ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const fx = {
    coracao: () => `<svg class="fx-ecg" viewBox="0 0 1200 200" preserveAspectRatio="none">${[0, 600].map(x => `<path transform="translate(${x} 0)" d="M0 120 H180 l18-60 22 120 22-90 14 30 H420 C470 120 490 80 520 80 S570 130 600 120"/>`).join('')}</svg>`,
    sonhar: () => Array.from({ length: 34 }, () => `<i class="star" style="left:${rnd(0, 100)}%;top:${rnd(0, 70)}%;animation-delay:${rnd(0, 4)}s;animation-duration:${rnd(2.5, 5)}s"></i>`).join('') +
      `<svg class="fx-wave" viewBox="0 0 1200 200" preserveAspectRatio="none"><path d="M0 100 C150 40 300 160 450 100 S750 40 900 100 S1050 160 1200 100 V200 H0Z"/></svg>`,
    ultrassom: () => [0, 1, 2, 3].map(i => `<i class="ring" style="animation-delay:${i * 1.6}s"></i>`).join(''),
    biomontes: () => Array.from({ length: 18 }, () => { const s = rnd(6, 22); return `<i class="bubble" style="left:${rnd(0, 100)}%;width:${s}px;height:${s}px;animation-delay:${rnd(0, 9)}s;animation-duration:${rnd(9, 16)}s"></i>`; }).join(''),
    spa: () => [0, 1, 2].map(i => `<i class="mist m${i}"></i>`).join('') + Array.from({ length: 12 }, () => `<i class="drop" style="left:${rnd(5, 95)}%;animation-delay:${rnd(0, 8)}s;animation-duration:${rnd(7, 12)}s"></i>`).join(''),
    pesquisa: () => {
      const pts = Array.from({ length: 16 }, () => [rnd(0, 1200), rnd(0, 700)]);
      const lines = [];
      pts.forEach((a, i) => pts.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 300) lines.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`); }));
      return `<svg class="fx-net" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">${lines.join('')}${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3" style="animation-delay:${(i % 6) * .5}s"/>`).join('')}</svg>`;
    }
  };
  $$('.sec-fx').forEach(el => { const id = el.closest('.sec').dataset.sec; if (fx[id]) el.innerHTML = fx[id](); });
  // pausa as animações de fundo fora da tela
  const fxObs = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('fx-on', e.isIntersecting)), { rootMargin: '100px' });
  $$('.sec-fx, .hero, .cta').forEach(el => fxObs.observe(el));

  /* ---------- Cards: inclinação 3D, brilho e halo (só computador) ---------- */
  if (fine && !reduce) {
    $$('.card').forEach(card => {
      let raf = 0;
      card.addEventListener('pointermove', e => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          card.style.transform = `perspective(900px) rotateX(${(.5 - py) * 9}deg) rotateY(${(px - .5) * 11}deg) translateY(-6px)`;
          card.style.setProperty('--mx', px * 100 + '%'); card.style.setProperty('--my', py * 100 + '%');
        });
      });
      card.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); card.style.transform = ''; });
    });
  }

  /* ---------- Cursor personalizado e botões magnéticos ---------- */
  const cursor = $('.cursor');
  if (fine && !reduce && window.gsap) {
    document.documentElement.classList.add('has-cursor');
    const dot = $('.cursor-dot'), ring = $('.cursor-ring');
    const dx = gsap.quickTo(dot, 'x', { duration: .12, ease: 'power3' }), dy = gsap.quickTo(dot, 'y', { duration: .12, ease: 'power3' });
    const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
    addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); cursor.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', () => cursor.classList.remove('on'));
    document.addEventListener('pointerover', e => {
      cursor.classList.toggle('is-card', !!e.target.closest('.card'));
      cursor.classList.toggle('is-link', !e.target.closest('.card') && !!e.target.closest('a,button,.carousel'));
    });
    $$('.magnetic').forEach(b => {
      const xTo = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), yTo = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .3); yTo((e.clientY - r.top - r.height / 2) * .4); });
      b.addEventListener('pointerleave', () => { gsap.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' }); });
    });
  }

  if (!window.gsap || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Rolagem suave (Lenis) ---------- */
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: .1, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add('lenis');
  }

  /* ---------- Quebra de texto em letras / palavras ---------- */
  const splitChars = (root) => {
    const walk = (node) => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'wd';
          [...part].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; w.append(s); });
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(root);
    return $$('.ch', root);
  };
  const splitWords = (el) => {
    const walk = (node) => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const o = document.createElement('span'); o.className = 'wm';
          const i = document.createElement('span'); i.className = 'wi'; i.textContent = part; o.append(i); frag.append(o);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
    return $$('.wi', el);
  };

  /* ---------- Entrada do hero (depois do loader) ---------- */
  const heroChars = splitChars($('#heroTitle'));
  gsap.set(heroChars, { yPercent: 110 });
  gsap.set('.hero-emblem', { y: 120, scale: .75, autoAlpha: 0 });
  gsap.set(['.hero-frame', '.hero-eyebrow', '.hero-sub', '.hero-ctas', '.hero-strip'], { autoAlpha: 0, y: 24 });
  gsap.set('.header', { yPercent: -120 });
  gsap.set('.hero-bg', { scale: 1.18 });

  window.__intro = () => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.hero-bg', { scale: 1, duration: 2.6, ease: 'power2.out' }, 0)
      .to(heroChars, { yPercent: 0, duration: 1.1, stagger: .022 }, .1)
      .to('.hero-emblem', { y: 0, scale: 1, autoAlpha: 1, duration: 1.6 }, .45)
      .to('.hero-eyebrow', { autoAlpha: 1, y: 0, duration: .9 }, .5)
      .to('.hero-sub', { autoAlpha: 1, y: 0, duration: .9 }, .75)
      .to('.hero-ctas', { autoAlpha: 1, y: 0, duration: .9 }, .85)
      .to('.hero-frame', { autoAlpha: 1, y: 0, duration: 1.2 }, 1)
      .to('.hero-strip', { autoAlpha: 1, y: 0, duration: 1 }, 1.1)
      .to('.header', { yPercent: 0, duration: 1, clearProps: 'transform' }, 1.2)
      .add(() => countUp($$('.hero-strip [data-count]')), 1.1);
    // linha do emblema se desenhando
    const line = $('.em-line'), len = line.getTotalLength();
    gsap.fromTo(line, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', delay: .8 });
  };

  /* ---------- Parallax do hero na rolagem ---------- */
  gsap.to('.hero-inner', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-emblem', { yPercent: 22, rotate: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  if (fine) { // parallax leve do mouse no emblema (só computador)
    const ex = gsap.quickTo('.hero-emblem svg', 'x', { duration: 1, ease: 'power3' }), ey = gsap.quickTo('.hero-emblem svg', 'y', { duration: 1, ease: 'power3' });
    $('.hero').addEventListener('pointermove', e => { ex((e.clientX / innerWidth - .5) * 30); ey((e.clientY / innerHeight - .5) * 30); });
  }

  /* ---------- Títulos revelados por palavra ---------- */
  $$('.sec-title, .cta-title, .como-title').forEach(t => {
    const w = splitWords(t);
    gsap.from(w, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: t, start: 'top 85%' } });
  });
  $$('.sec-copy .lead, .sec-copy .eyebrow, .sec-marca, .sec-num, .social-head .eyebrow, .step').forEach(el =>
    gsap.from(el, { autoAlpha: 0, y: 24, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  $$('.sec-cover').forEach(c => {
    gsap.from(c, { scale: .88, autoAlpha: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 85%' } });
    gsap.fromTo($('.ph', c), { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- Cards entrando em lote ---------- */
  gsap.set('.card', { autoAlpha: 0, y: 70 });
  ScrollTrigger.batch('.card', {
    start: 'top 92%',
    onEnter: b => gsap.to(b, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .09, overwrite: true, clearProps: 'transform' })
  });

  /* ---------- Números animados ---------- */
  function countUp(els) {
    els.forEach(el => {
      const end = +el.dataset.count, o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) });
    });
  }
  ScrollTrigger.create({ trigger: '.numbers', start: 'top 85%', once: true, onEnter: () => countUp($$('.numbers [data-count]')) });
  gsap.from('.quote', { autoAlpha: 0, x: 80, duration: 1.1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.carousel', start: 'top 85%' } });

  /* ---------- Pulso da chamada final ---------- */
  const cp = $('.cta-pulse path'), cl = cp.getTotalLength();
  gsap.fromTo(cp, { strokeDasharray: cl, strokeDashoffset: cl }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top 80%', end: 'center 40%', scrub: true } });
  gsap.from('.footer-giant', { yPercent: 40, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top 80%', end: 'bottom bottom', scrub: true } });

  /* ---------- Página de detalhe: círculo que cresce do clique ---------- */
  const burst = $('.detail-burst');
  const radius = (p) => Math.hypot(Math.max(p.x, innerWidth - p.x), Math.max(p.y, innerHeight - p.y));
  const pt = (p) => p || { x: innerWidth / 2, y: innerHeight / 2 };
  const animIn = (d) => {
    const chars = $$('#detailName .ch', d), lis = $$('#detailList li', d);
    gsap.fromTo(chars, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .8, stagger: .025, ease: 'expo.out', delay: .05 });
    gsap.fromTo(lis, { x: 40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .7, stagger: .08, ease: 'expo.out', delay: .25 });
    gsap.fromTo(['#detailSec', '#detailDesc', '#detailPrice', '#detailCta'], { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, stagger: .06, ease: 'power3.out', delay: .15 });
    gsap.fromTo('#detailMedia', { scale: .9, autoAlpha: 0, rotate: -2 }, { scale: 1, autoAlpha: 1, rotate: 0, duration: 1, ease: 'expo.out' });
  };
  window.__detailOpen = (d, p) => {
    p = pt(p); const r = radius(p);
    gsap.set(burst, { width: r * 2, height: r * 2, left: p.x - r, top: p.y - r, scale: 0, autoAlpha: 1 });
    gsap.set(['.detail-bg', '.detail-marquee', '.detail-inner', '.detail-nav', '.detail-close'], { autoAlpha: 0 });
    const tl = gsap.timeline();
    tl.to(burst, { scale: 1, duration: .8, ease: 'expo.inOut' })
      .to(['.detail-bg', '.detail-close', '.detail-nav'], { autoAlpha: 1, duration: .4 }, .5)
      .to('.detail-marquee', { autoAlpha: .08, duration: .8 }, .5)
      .set('.detail-inner', { autoAlpha: 1 }, .5)
      .add(() => animIn(d), .5);
  };
  window.__detailSwap = (d) => animIn(d);
  window.__detailClose = (d, p, done) => {
    p = pt(p); const r = radius(p);
    gsap.set(burst, { width: r * 2, height: r * 2, left: p.x - r, top: p.y - r });
    gsap.timeline({ onComplete: () => { gsap.set(burst, { autoAlpha: 0 }); done(); } })
      .to(['.detail-inner', '.detail-nav', '.detail-close', '.detail-marquee'], { autoAlpha: 0, y: 10, duration: .3, ease: 'power2.in' })
      .to('.detail-bg', { autoAlpha: 0, duration: .3 }, .1)
      .to(burst, { scale: 0, duration: .7, ease: 'expo.inOut' }, .2)
      .set(['.detail-inner', '.detail-nav', '.detail-close', '.detail-marquee'], { y: 0 });
  };

  addEventListener('load', () => ScrollTrigger.refresh());
})();
