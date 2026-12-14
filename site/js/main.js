/* =========================================================
   MEU INSTITUTO · main.js
   Parte 1: conteúdo e funcionamento (funciona mesmo sem as bibliotecas)
   Parte 2: movimento (GSAP + ScrollTrigger + Lenis)
   ========================================================= */
(() => {
  'use strict';
  const S = window.SITE, AREAS = window.AREAS, ITENS = window.ITENS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const areaById = Object.fromEntries(AREAS.map(a => [a.id, a]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches && innerWidth > 820;
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wa = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;

  /* Espaço reservado para foto: mostra nome e tamanho até a foto existir na pasta */
  const fillPh = (fig) => {
    const { src, w, h, alt } = fig.dataset;
    fig.style.aspectRatio = fig.style.aspectRatio || '';
    fig.innerHTML = `<span class="ph-label"><b>${esc(alt)}</b>${src}<br>${w} × ${h}px</span>
      <img src="${src}" width="${w}" height="${h}" alt="${esc(alt)}" ${'eager' in fig.dataset ? '' : 'loading="lazy" decoding="async"'}>`;
    const img = $('img', fig);
    img.addEventListener('load', () => fig.classList.add('ok'));
    img.addEventListener('error', () => img.remove());
  };
  const phHTML = (src, w, h, alt) => `<figure class="ph" data-src="${src}" data-w="${w}" data-h="${h}" data-alt="${esc(alt)}"></figure>`;
  const areaImg = (id) => `assets/fotos/area-${id}.jpg`;
  const EQ = window.EQUIPE || [];
  const profById = Object.fromEntries(EQ.map(p => [p.id, p]));
  const profImg = (id) => `assets/equipe/${id}.jpg`;
  const profLine = (p) => [p.funcao, p.registro].filter(Boolean).join(' · ');
  const profsOf = (it) => (it.prof || []).map(id => profById[id]).filter(Boolean);

  /* ---------- equipe (todos menos a fundadora, que tem bloco próprio) ---------- */
  const team = EQ.filter(p => p.id !== 'joseane');
  $('#teamList').innerHTML = team.map(p => {
    const faz = ITENS.filter(i => (i.prof || []).includes(p.id)).map(i => i.nome).join(' · ');
    return `<li class="team-card">${phHTML(profImg(p.id), 900, 1200, p.nome)}
      <div><strong>${esc(p.nome)}</strong><small>${esc(profLine(p))}</small>${faz ? `<em>${esc(faz)}</em>` : ''}</div></li>`;
  }).join('');
  $$('#teamList .ph').forEach(f => f.classList.add('arch'));
  if (!team.length) $('#equipe').hidden = true;

  /* ---------- check-ups em destaque ---------- */
  $('#checksGrid').innerHTML = ITENS.filter(i => i.destaque).map((i, n) => `
    <button class="check ${n % 2 ? 'check-b' : 'check-a'}" type="button" data-id="${i.id}">
      <span class="check-tag">Check-up</span>
      <strong>${esc(i.nome.replace(/^Check-up /, ''))}</strong>
      <span class="check-desc">${esc(i.desc)}</span>
      <ul>${i.destaques.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      <span class="check-more">Ver e agendar <span aria-hidden="true">→</span></span>
    </button>`).join('');

  /* ---------- avaliações ---------- */
  const AV = S.avaliacoes || [], AR = S.avaliacaoResumo;
  if (AR) $('#reviewsScore').innerHTML = `<span class="stars" aria-hidden="true">★★★★★</span> <b>${esc(AR.nota)}</b> · ${esc(AR.total)} avaliações no ${esc(AR.fonte)}`;
  $('#reviewsTrack').innerHTML = AV.map(a => `<figure class="review"><blockquote>“${esc(a.texto)}”</blockquote><figcaption><b>${esc(a.nome)}</b>${a.fonte ? ` · via ${esc(a.fonte)}` : ''}</figcaption></figure>`).join('');
  if (!AV.length) $('#reviewsTrack').hidden = true;
  if (AV.length > 2) {
    $('#reviewsNav').hidden = false;
    const tr = $('#reviewsTrack'), step = (d) => tr.scrollBy({ left: d * (tr.querySelector('.review').offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' });
    $('#revPrev').addEventListener('click', () => step(-1)); $('#revNext').addEventListener('click', () => step(1));
    tr.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  }
  $('#revGoogle').href = S.avaliarGoogle || S.mapa;

  /* ---------- faça seu orçamento ---------- */
  const orcIds = new Set();
  const orcItens = ITENS.filter(i => i.area !== 'pesquisa');
  $('#orcItens').innerHTML = AREAS.filter(a => orcItens.some(i => i.area === a.id)).map(a => `
    <div class="orc-group"><p class="orc-area">${esc(a.nome)}</p><div class="orc-chips">
      ${orcItens.filter(i => i.area === a.id).map(i => `<label class="chip"><input type="checkbox" value="${i.id}"><span>${esc(i.nome)}</span></label>`).join('')}
    </div></div>`).join('');
  const orcSync = () => {
    $$('#orcItens input').forEach(c => { c.checked = orcIds.has(c.value); });
    const list = orcItens.filter(i => orcIds.has(i.id));
    $('#orcPicked').innerHTML = list.map(i => `<li>${esc(i.nome)}<button type="button" data-unpick="${i.id}" aria-label="Tirar ${esc(i.nome)}">×</button></li>`).join('');
    $('#orcCount').textContent = list.length ? `${list.length} ${list.length > 1 ? 'serviços marcados' : 'serviço marcado'}` : 'Nenhum serviço marcado';
    orcLink();
    $('#orcClear').hidden = !list.length;
    const dOrc = $('#detailOrc');
    if (dOrc && cur >= 0) { const on = orcIds.has(ITENS[cur].id); dOrc.textContent = on ? 'No orçamento ✓' : 'Adicionar ao orçamento'; dOrc.classList.toggle('on', on); }
  };
  $('#orcItens').addEventListener('change', e => { const c = e.target; if (c.type !== 'checkbox') return; c.checked ? orcIds.add(c.value) : orcIds.delete(c.value); orcSync(); });
  $('#orcPicked').addEventListener('click', e => { const b = e.target.closest('[data-unpick]'); if (b) { orcIds.delete(b.dataset.unpick); orcSync(); } });
  $('#orcClear').addEventListener('click', () => { orcIds.clear(); orcSync(); });
  $$('input[name="pag"]').forEach(r => r.addEventListener('change', () => { $('#orcPlanoWrap').hidden = $('input[name="pag"]:checked').value !== 'Convênio'; orcLink(); }));
  function orcLink() {
    const list = orcItens.filter(i => orcIds.has(i.id)), a = $('#orcSend');
    a.setAttribute('aria-disabled', String(!list.length));
    if (!list.length) { a.href = '#orcamento'; return; }
    const pag = $('input[name="pag"]:checked').value, plano = $('#orcPlano').value.trim(), nome = $('#orcNome').value.trim();
    const linhas = [`Olá! Vim pelo site do ${S.marca} e gostaria de um orçamento.`, ''];
    if (nome) linhas.push(`Nome: ${nome}`);
    linhas.push(`Atendimento: ${pag}${pag === 'Convênio' && plano ? ` (${plano})` : ''}`, '', 'Serviços:', ...list.map(i => `• ${i.nome}`));
    a.href = wa(linhas.join('\n'));
  }
  $('#orcForm').addEventListener('submit', e => e.preventDefault());
  $('#orcForm').addEventListener('input', orcLink);
  $('#orcSend').addEventListener('click', e => { if (!orcIds.size) e.preventDefault(); });

  /* ---------- textos fixos ---------- */
  /* Agendamento: o Doctoralia é o caminho principal; sem link, cai no WhatsApp */
  const agendarUrl = S.doctoralia || wa(`Olá! Vim pelo site do ${S.marca} e gostaria de agendar.`);
  $$('.js-agendar').forEach(a => { a.href = agendarUrl; });
  $$('.js-wa').forEach(a => a.href = wa(`Olá! Vim pelo site do ${S.marca} e gostaria de agendar.`));
  $$('.js-wa-tele').forEach(a => a.href = wa(`Olá! Vim pelo site do ${S.marca} e gostaria de agendar uma teleconsulta. Sou da cidade de: `));
  $('#heroLabel').textContent = S.cidade;
  $('#heroSlogan').textContent = S.slogan;
  $('#howAddr').textContent = `Tudo acontece na ${S.endereco}, em Cruzeiro do Sul. Uma recepção, uma equipe.`;
  $('#fEnd').innerHTML = `${esc(S.endereco)}<br>${esc(S.cep)}`;
  $('#fMapa').href = S.mapa; $('#googleLink').href = S.mapa;
  $('#fTel').textContent = S.telefone; $('#fTel').href = wa(`Olá! Vim pelo site do ${S.marca}.`);
  $('#fHorario').textContent = S.horario;
  $('#chEnd').textContent = S.endereco; $('#chCep').textContent = S.cep;
  $('#chHora').textContent = S.horario; $('#chTel').innerHTML = `<a href="${wa(`Olá! Vim pelo site do ${S.marca}.`)}" target="_blank" rel="noopener">${esc(S.telefone)}</a>`;
  if (S.referencia) { $('#chRef').textContent = S.referencia; $('#chRef').hidden = false; }
  $('#chMaps').href = S.mapa;
  $('#chWaze').href = `https://waze.com/ul?q=${encodeURIComponent(S.endereco.replace(' · ', ', ') + ', Cruzeiro do Sul, AC')}&navigate=yes`;
  $('#fAreas').innerHTML = AREAS.map(a => `<li><a href="#areas" data-open="${a.id}">${esc(a.nome)}</a></li>`).join('');
  $('#fMarcas').textContent = AREAS.filter(a => a.marca).map(a => a.marca).join(' · ');
  $('#fResp').textContent = `Responsável técnica: ${S.responsavel}`;
  $('#ano').textContent = new Date().getFullYear();
  $('#mobileFoot').textContent = `${S.endereco} · ${S.telefone}`;

  /* ---------- 02 lista de áreas ---------- */
  $('#areaList').innerHTML = AREAS.map((a, i) => {
    const its = ITENS.filter(it => it.area === a.id);
    return `<li class="area" data-area="${a.id}">
      <button class="area-btn" aria-expanded="false" aria-controls="body-${a.id}">
        <span class="area-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="area-name">${esc(a.nome)}</span>
        <span class="area-meta">${its.slice(0, 3).map(x => esc(x.nome)).join(' · ')}${a.marca ? `<small>${esc(a.marca.split(' · ')[0])}</small>` : ''}</span>
        <span class="area-plus" aria-hidden="true"></span>
      </button>
      <div class="area-body" id="body-${a.id}"><div><div class="area-inner">
        <p class="area-frase">${esc(a.frase)}</p>
        <p>${esc(a.texto)}${a.marca ? ` <em>${a.artigo === 'o' ? 'Com o' : 'Atendido pela'} ${esc(a.marca.split(' · ')[0])}.</em>` : ''}</p>
        <div class="area-services">${its.map(x => `<button class="svc" data-id="${x.id}">${esc(x.nome)}</button>`).join('')}</div>
      </div></div></div>
    </li>`;
  }).join('');
  const toggleArea = (li, force) => {
    const open = force ?? !li.classList.contains('open');
    li.classList.toggle('open', open);
    $('.area-btn', li).setAttribute('aria-expanded', open);
    setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 650);
  };
  $$('.area-btn').forEach(b => b.addEventListener('click', () => toggleArea(b.closest('.area'))));
  $$('[data-open]').forEach(a => a.addEventListener('click', () => toggleArea($(`.area[data-area="${a.dataset.open}"]`), true)));

  /* ---------- 04 exames sem viajar ---------- */
  $('#travelList').innerHTML = ITENS.filter(i => i.viagem).map(i =>
    `<li><button class="svc-row" data-id="${i.id}"><strong>${esc(i.nome)}</strong><span>${esc(i.desc)}</span></button></li>`).join('');

  /* ---------- 05 texto palavra por palavra ---------- */
  const integra = $('#integraText');
  integra.innerHTML = integra.textContent.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ');

  /* ---------- 08 números ---------- */
  $('#numbersRow').innerHTML = S.numeros.map(n => `<div class="num"><strong data-count="${n.valor}">${n.valor}${n.sufixo}</strong><span>${esc(n.texto)}</span></div>`).join('');

  /* ---------- 09 convênios + dúvidas ---------- */
  $('#convenios').innerHTML = `<h3>Convênios</h3>${S.convenios.length ? `<ul>${S.convenios.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
    <p>Atendemos particular${S.convenios.length ? ' e os convênios acima' : ' e convênios'}. Mande o nome do seu plano no WhatsApp e a secretária confirma na hora.</p>`;
  $('#faqList').innerHTML = S.faq.map((q, i) => `<div class="q"><button aria-expanded="false" aria-controls="qa${i}">${esc(q.p)}<i aria-hidden="true"></i></button>
    <div class="q-a" id="qa${i}"><div><p>${esc(q.r)}</p></div></div></div>`).join('');
  $$('.q button').forEach(b => b.addEventListener('click', () => {
    const q = b.parentNode, o = !q.classList.contains('open');
    q.classList.toggle('open', o); b.setAttribute('aria-expanded', o);
  }));

  /* preenche todos os espaços de foto */
  $$('figure.ph[data-src]').forEach(fillPh);

  /* ---------- LADEPEC: encontros e publicações ---------- */
  (function () {
    const L = window.LADEPEC; const ev = $('#labEvents'), pubs = $('#labPubs');
    if (!L || !ev || !pubs) return;
    const join = $('#labJoin'); if (join) join.href = wa(`Olá! Vim pelo site do ${S.marca} e gostaria de participar do café científico do LADEPEC.`);
    const pm = $('#labPubmed'); if (pm) { if (L.pubmed) pm.href = L.pubmed; else pm.hidden = true; }
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const futuros = (L.encontros || []).map(e => ({ ...e, d: new Date(e.data + 'T12:00:00') }))
      .filter(e => !isNaN(e.d) && e.d >= hoje).sort((a, b) => a.d - b.d);
    const cafe = $('#labCafe');
    if (cafe && L.cafe) {
      cafe.innerHTML = `<span class="lab-cafe-ico" aria-hidden="true">☕</span><span class="lab-ev-txt"><strong>${esc(L.cafe.titulo)}</strong><b class="lab-cafe-when">${esc(L.cafe.quando)}</b><small>${esc(L.cafe.publico)}</small></span>`;
      cafe.hidden = false;
    }
    ev.hidden = !futuros.length && !!(L.cafe);
    ev.innerHTML = futuros.length ? futuros.map(e => `<li class="lab-event">
        <span class="lab-date"><b>${e.d.getDate()}</b>${meses[e.d.getMonth()]}</span>
        <span class="lab-ev-txt"><strong>${esc(e.titulo)}</strong><small>${esc([e.formato, e.hora].filter(Boolean).join(' · '))}</small></span>
        ${e.link ? `<a class="btn btn-text" href="${esc(e.link)}" target="_blank" rel="noopener">Inscrever-se <span aria-hidden="true">→</span></a>` : ''}
      </li>`).join('')
      : `<li class="lab-empty">As datas dos próximos encontros serão divulgadas aqui. Quer ser avisado? Toque em <strong>Quero participar dos encontros</strong>.</li>`;
    pubs.innerHTML = (L.publicacoes || []).map(p => `<li><a class="lab-pub" href="${esc(p.doi ? 'https://doi.org/' + p.doi : (p.link || '#'))}" target="_blank" rel="noopener">
        <span class="lab-pub-meta">${esc(p.ano)} · ${esc(p.revista)}</span>
        <strong>${esc(p.resumo)}</strong>
        <span class="lab-pub-orig" lang="en">${esc(p.titulo)}</span>
      </a></li>`).join('');
  })();

  /* ---------- header / menu ---------- */
  const header = $('#header');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-solid', y > 40);
    header.classList.toggle('is-hidden', y > 600 && y > lastY && !document.body.classList.contains('menu-open'));
    lastY = y;
    revealIntegra();
  };
  addEventListener('scroll', onScroll, { passive: true });
  const iw = $$('.w', integra);
  function revealIntegra() {
    const r = integra.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .3)));
    const n = Math.round(p * iw.length);
    iw.forEach((w, i) => w.classList.toggle('on', i < n));
  }
  const burger = $('#burger'), menu = $('#mobileMenu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('is-open', open); menu.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('menu-open', open); document.body.classList.toggle('is-locked', open);
    window.__lenis && (open ? window.__lenis.stop() : window.__lenis.start());
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href') === '#') return;
    const t = document.querySelector(a.getAttribute('href')); if (!t) return;
    e.preventDefault();
    const top = t.getBoundingClientRect().top + scrollY - 70;
    if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1.4 });
    else scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- detalhe do serviço (#item-id) ---------- */
  const detail = $('#detail');
  let cur = -1, lastFocus = null, clickPt = null;
  const baseTitle = document.title;
  const render = (it) => {
    const a = areaById[it.area];
    $('#detailArea').textContent = a.nome;
    $('#detailName').innerHTML = [...it.nome].map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join('');
    $('#detailDesc').textContent = it.desc;
    $('#detailList').innerHTML = it.destaques.map(d => `<li>${esc(d)}</li>`).join('');
    $('#detailBrand').textContent = a.marca ? `${a.artigo === 'o' ? 'Com o' : 'Atendido pela'} ${a.marca.split(' · ')[0]}, no Meu Instituto.` : 'No Meu Instituto, no Centro de Cruzeiro do Sul.';
    const ps = profsOf(it);
    $('#detailMedia').innerHTML = ps.length ? phHTML(profImg(ps[0].id), 900, 1200, ps[0].nome) : phHTML(areaImg(a.id), 900, 1100, `Foto da área ${a.nome}`);
    $('#detailProf').innerHTML = ps.map(p => `<div class="prof"><span class="label">Quem atende</span><strong>${esc(p.nome)}</strong><small>${esc(profLine(p))}</small></div>`).join('');
    fillPh($('#detailMedia figure'));
    const cta = $('#detailCta');
    const waItem = wa(`Olá! Vim pelo site do ${S.marca} e gostaria de ${it.area === 'pesquisa' ? 'saber mais sobre' : 'agendar'}: ${it.nome}.`);
    const viaDoc = it.area !== 'pesquisa' && S.doctoralia;
    cta.href = viaDoc ? S.doctoralia : waItem;
    cta.textContent = it.area === 'pesquisa' ? 'Quero participar' : viaDoc ? 'Agendar pelo Doctoralia' : 'Agendar pelo WhatsApp';
    $('#detailWa').href = waItem; $('#detailWa').hidden = !viaDoc;
    orcSync && orcSync();
    $('#detailCount').textContent = `${cur + 1} / ${ITENS.length}`;
    document.title = `${it.nome} · ${S.marca}`;
  };
  const open = (id) => {
    const i = ITENS.findIndex(x => x.id === id); if (i < 0) return close(true);
    const was = !detail.hidden; cur = i; render(ITENS[i]);
    if (!was) {
      lastFocus = document.activeElement;
      detail.hidden = false; document.body.classList.add('is-locked'); window.__lenis && window.__lenis.stop();
      window.__detailOpen && window.__detailOpen(clickPt);
      $('#detailClose').focus({ preventScroll: true });
    } else window.__detailSwap && window.__detailSwap();
    detail.scrollTop = 0;
  };
  function close(fromHash) {
    if (detail.hidden) return;
    const done = () => {
      detail.hidden = true; document.body.classList.remove('is-locked'); document.title = baseTitle;
      window.__lenis && window.__lenis.start(); lastFocus && lastFocus.focus({ preventScroll: true });
    };
    window.__detailClose ? window.__detailClose(clickPt, done) : done();
    if (!fromHash && location.hash.startsWith('#item-')) history.back();
  }
  const go = (d) => { const n = (cur + d + ITENS.length) % ITENS.length; history.replaceState(null, '', '#item-' + ITENS[n].id); open(ITENS[n].id); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-id]'); if (!b) return;
    clickPt = { x: e.clientX || innerWidth / 2, y: e.clientY || innerHeight / 2 };
    location.hash = 'item-' + b.dataset.id;
  });
  const route = () => { const h = location.hash; if (h.startsWith('#item-')) open(h.slice(6)); else close(true); };
  addEventListener('hashchange', route);
  $('#detailClose').addEventListener('click', () => close(false));
  $('#detailOrc').addEventListener('click', () => { const id = ITENS[cur].id; orcIds.has(id) ? orcIds.delete(id) : orcIds.add(id); orcSync(); });
  $('#detailPrev').addEventListener('click', () => go(-1));
  $('#detailNext').addEventListener('click', () => go(1));
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!detail.hidden) close(false); else if (menu.classList.contains('is-open')) setMenu(false); }
    if (detail.hidden) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'Tab') {
      const f = $$('a[href],button', detail).filter(x => x.offsetParent !== null);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });
  let tx = 0, ty = 0;
  detail.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  detail.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- foto que acompanha o mouse na lista de áreas (computador) ---------- */
  const fl = $('#floatImg');
  if (fine && !reduce) {
    let fx = 0, fy = 0, tx2 = 0, ty2 = 0, raf = 0, curArea = '';
    const loop = () => { fx += (tx2 - fx) * .14; fy += (ty2 - fy) * .14; fl.style.transform = `translate(${fx - 140}px,${fy - 170}px) rotate(${(tx2 - fx) * .03}deg)`; raf = requestAnimationFrame(loop); };
    $$('.area-btn').forEach(b => {
      b.addEventListener('pointerenter', e => {
        const id = b.closest('.area').dataset.area;
        if (b.closest('.area').classList.contains('open')) return;
        if (id !== curArea) { curArea = id; fl.innerHTML = phHTML(areaImg(id), 900, 1100, areaById[id].nome); fillPh($('figure', fl)); }
        if (!fl.classList.contains('on')) { fx = tx2 = e.clientX; fy = ty2 = e.clientY; }
        fl.classList.add('on'); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
      });
      b.addEventListener('pointermove', e => { tx2 = e.clientX; ty2 = e.clientY; });
      b.addEventListener('click', () => fl.classList.remove('on'));
      b.addEventListener('pointerleave', () => { fl.classList.remove('on'); setTimeout(() => { if (!fl.classList.contains('on')) cancelAnimationFrame(raf); }, 400); });
    });
  }

  /* ---------- loader ---------- */
  const loader = $('#loader'), num = $('#loaderNum'), bar = $('#loaderBar');
  const start = () => { document.body.classList.remove('is-loading'); window.__intro && window.__intro(); route(); onScroll(); };
  if (reduce) { loader.classList.add('is-gone'); start(); }
  else {
    let p = 0, ready = false;
    addEventListener('load', () => ready = true); setTimeout(() => ready = true, 2600);
    const t0 = performance.now();
    const tick = (t) => {
      const target = ready ? 100 : Math.min(90, (t - t0) / 18);
      p = Math.min(100, p + (target - p) * .08 + (ready ? .6 : 0));
      num.textContent = Math.floor(p); bar.style.transform = `scaleX(${p / 100})`;
      if (p < 100) requestAnimationFrame(tick);
      else { loader.classList.add('is-out'); setTimeout(() => { loader.classList.add('is-gone'); start(); }, 850); }
    };
    requestAnimationFrame(tick);
  }

  window.__site = { fine, reduce };
})();

/* =========================================================
   MOVIMENTO · sutil, rápido e com intenção
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const { fine, reduce } = window.__site;
  if (!window.gsap || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  /* rolagem suave */
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: .1 });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add('lenis');
  }

  /* cursor e botões magnéticos (só computador) */
  if (fine) {
    const c = $('.cursor'); document.documentElement.classList.add('has-cursor');
    const q = (el, p, d) => gsap.quickTo(el, p, { duration: d, ease: 'power3' });
    const dx = q('.cursor-dot', 'x', .1), dy = q('.cursor-dot', 'y', .1), rx = q('.cursor-ring', 'x', .4), ry = q('.cursor-ring', 'y', .4);
    addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); c.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', () => c.classList.remove('on'));
    document.addEventListener('pointerover', e => {
      const v = !!e.target.closest('.svc,.svc-row');
      c.classList.toggle('is-view', v);
      c.classList.toggle('is-link', !v && !!e.target.closest('a,button'));
    });
    $$('.magnetic').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .25); y((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'power3.out' }));
    });
  }

  /* quebra títulos em palavras */
  const words = (el) => {
    const walk = (n) => [...n.childNodes].forEach(k => {
      if (k.nodeType === 3) {
        const f = document.createDocumentFragment();
        k.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return; if (/^\s+$/.test(p)) return f.append(' ');
          const o = document.createElement('span'); o.className = 'wm';
          const i = document.createElement('span'); i.className = 'wi'; i.textContent = p; o.append(i); f.append(o);
        });
        k.replaceWith(f);
      } else if (k.nodeType === 1) walk(k);
    });
    walk(el); return $$('.wi', el);
  };

  /* entrada da abertura */
  gsap.set('.hero-title .ln-in', { yPercent: 110 });
  gsap.set(['.hero-copy .label', '.hero-sub', '.hero-ctas', '.hero-foot'], { autoAlpha: 0, y: 20 });
  gsap.set('.hero-bg img', { scale: 1.18 });
  gsap.set('.hero-note', { autoAlpha: 0, y: 40 });
  gsap.set('.header', { yPercent: -120 });
  window.__intro = () => {
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .to('.hero-title .ln-in', { yPercent: 0, duration: 1.2, stagger: .1 }, .05)
      .to('.hero-bg img', { scale: 1.04, duration: 2.4 }, 0)
      .to('.hero-copy .label', { autoAlpha: 1, y: 0, duration: .8 }, .4)
      .to(['.hero-sub', '.hero-ctas'], { autoAlpha: 1, y: 0, duration: .9, stagger: .08 }, .6)
      .to('.hero-note', { autoAlpha: 1, y: 0, duration: 1 }, 1.05)
      .to('.hero-foot', { autoAlpha: 1, y: 0, duration: .8 }, 1.1)
      .to('.header', { yPercent: 0, duration: .9, clearProps: 'transform' }, 1.1);
  };
  /* parallax leve */
  gsap.to('.hero-bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-note', { yPercent: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* títulos revelados por palavra */
  $$('.title, .final-title').forEach(t => {
    gsap.from(words(t), { yPercent: 110, duration: 1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: t, start: 'top 86%' } });
  });
  $$('.label, .areas-lead, .founder-quote, .founder-name, .founder-role, .convenios').forEach(el => {
    if (el.closest('.hero')) return;
    gsap.from(el, { autoAlpha: 0, y: 18, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });


  /* linhas das listas entram em sequência */
  ScrollTrigger.batch('.area, .travel-list li, .q, .how-steps li, .num, .orc-group, .chegar-info, .lab-pubs li, .lab-event', {
    start: 'top 92%', once: true,
    onEnter: b => gsap.from(b, { autoAlpha: 0, y: 40, duration: .9, ease: 'expo.out', stagger: .07 })
  });

  /* fotos revelam por recorte e assentam (clip-path + scale) */
  $$('.travel-img, .space-grid .ph, .founder-img').forEach(f => {
    gsap.fromTo(f, { clipPath: 'inset(18% 0% 18% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 88%' } });
    gsap.fromTo(f.querySelectorAll('img, .ph-label'), { scale: 1.18 }, { scale: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 88%' } });
  });
  gsap.fromTo('.integra-a', { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.integra', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.integra-b', { yPercent: -20 }, { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.integra', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* números contando */
  ScrollTrigger.create({ trigger: '.numbers', start: 'top 85%', once: true, onEnter: () => {
    $$('[data-count]').forEach(el => { const o = { v: 0 }, end = +el.dataset.count; gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) }); });
  } });

  /* detalhe: círculo que cresce do ponto clicado */
  const burst = $('.detail-burst');
  const pt = p => p || { x: innerWidth / 2, y: innerHeight / 2 };
  const R = p => Math.hypot(Math.max(p.x, innerWidth - p.x), Math.max(p.y, innerHeight - p.y));
  const animIn = () => {
    gsap.fromTo('#detailName .ch', { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .8, stagger: .022, ease: 'expo.out' });
    gsap.fromTo('#detailList li', { x: 30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .7, stagger: .07, ease: 'expo.out', delay: .2 });
    gsap.fromTo(['#detailArea', '#detailDesc', '#detailProf', '#detailBrand', '.detail-ctas'], { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, stagger: .05, ease: 'power3.out', delay: .1 });
    gsap.fromTo('#detailMedia', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out' });
  };
  const parts = ['.detail-bg', '.detail-inner', '.detail-nav', '.detail-close'];
  window.__detailOpen = (p) => {
    p = pt(p); const r = R(p);
    gsap.set(burst, { width: r * 2, height: r * 2, left: p.x - r, top: p.y - r, scale: 0, autoAlpha: 1 });
    gsap.set(parts, { autoAlpha: 0 });
    gsap.timeline().to(burst, { scale: 1, duration: .75, ease: 'expo.inOut' })
      .to(parts, { autoAlpha: 1, duration: .35 }, .45).add(animIn, .45);
  };
  window.__detailSwap = animIn;
  window.__detailClose = (p, done) => {
    p = pt(p); const r = R(p);
    gsap.set(burst, { width: r * 2, height: r * 2, left: p.x - r, top: p.y - r });
    gsap.timeline({ onComplete: () => { gsap.set(burst, { autoAlpha: 0 }); done(); } })
      .to(parts, { autoAlpha: 0, duration: .3, ease: 'power2.in' })
      .to(burst, { scale: 0, duration: .65, ease: 'expo.inOut' }, .15);
  };

  addEventListener('load', () => ScrollTrigger.refresh());
})();
