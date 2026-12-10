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
  if (S.instagram) $('#fRedes').innerHTML = `<a class="link" href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener">@${esc(S.instagram)}</a>`;
  else $('#fRedesBox').innerHTML = `<h3>WhatsApp</h3><p>Fale com a recepção e tire suas dúvidas.</p>`;
  $('#mobileFoot').innerHTML = `${esc(S.endereco)} · ${esc(S.telefone)}`;
  $('#ano').textContent = new Date().getFullYear();

  /* ---------- Vitrine ---------- */
  $('#clinicas').innerHTML = SECOES.map((s, i) => {
    const itens = ITENS.filter(it => it.secao === s.id);
    return `
    <section class="sec ${s.tom} ${i % 2 ? 'flip' : ''}" id="sec-${s.id}" data-sec="${s.id}" style="--c1:${s.cores[0]};--c2:${s.cores[1]}">
      <div class="sec-fx fx-${s.id}" aria-hidden="true"></div>
      <div class="sec-head">
        <div class="sec-cover">${ph(`assets/secoes/${s.id}.jpg`, 1600, 1200, `Capa ${s.nome}`)}</div>
        <div class="sec-copy">
          <p class="eyebrow">${esc(s.etiqueta ? `${s.nome} · ${s.etiqueta}` : s.nome)}</p>
          <h2 class="sec-title">${s.titulo}</h2>
          <p class="lead">${esc(s.texto)}</p>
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
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Rolagem suave para âncoras ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href') === '#') return;
    const t = document.querySelector(a.getAttribute('href')); if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - (t.classList.contains('sec') ? 60 : 0), behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Página de detalhe ---------- */
  const detail = $('#detail');
  let curIdx = -1, lastFocus = null, clickPt = null;
  const renderDetail = (it) => {
    const s = secById[it.secao];
    detail.style.setProperty('--c1', s.cores[0]); detail.style.setProperty('--c2', s.cores[1]);
    $('#detailMarquee').textContent = `${it.nome} · ${it.nome} · `;
    $('#detailSec').textContent = s.etiqueta ? `${s.nome} · ${s.etiqueta}` : s.nome;
    $('#detailName').innerHTML = [...it.nome].map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join('');
    $('#detailDesc').textContent = it.desc;
    $('#detailList').innerHTML = it.destaques.map(d => `<li>${esc(d)}</li>`).join('');
    $('#detailPrice').textContent = it.preco;
    $('#detailMedia').innerHTML = ph(`assets/itens/${it.id}.jpg`, 800, 640, it.nome, false);
    const cta = $('#detailCta');
    cta.href = wa(`Olá! Vim pelo site do ${S.marca} e gostaria de agendar: ${it.nome} (${s.nome}).`);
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
      detail.hidden = false; document.body.classList.add('is-locked');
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
      detail.hidden = true; document.body.classList.remove('is-locked'); document.title = baseTitle;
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
