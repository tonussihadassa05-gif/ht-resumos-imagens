/* =========================================================
   MEU INSTITUTO · atendimento automático do site (menu numerado)
   Funciona só com respostas prontas: não guarda nada e não responde
   dúvidas de saúde. Para mudar um texto, edite as opções abaixo.
   ========================================================= */
(() => {
  'use strict';
  const S = window.SITE, ITENS = window.ITENS || [];
  if (!S) return;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wa = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
  const doc = S.doctoralia || wa(`Olá! Vim pelo site do ${S.marca} e gostaria de agendar.`);
  const waze = `https://waze.com/ul?q=${encodeURIComponent(S.endereco.replace(' · ', ', ') + ', Cruzeiro do Sul, AC')}&navigate=yes`;
  const checkups = ITENS.filter(i => i.destaque);

  /* ações: link externo, ir para uma parte do site, abrir um serviço, ou outro menu */
  const link = (rotulo, href) => ({ rotulo, href });
  const ir = (rotulo, alvo) => ({ rotulo, ir: alvo });
  const abrir = (rotulo, id) => ({ rotulo, abrir: id });

  const MENU = [
    { n: 1, rotulo: 'Agendar uma consulta',
      fala: 'Ótimo! Você escolhe o dia e o horário direto no Doctoralia, em poucos cliques.',
      acoes: [link('Abrir a agenda no Doctoralia', doc)] },
    { n: 2, rotulo: 'Agendar um exame',
      fala: 'Você pode agendar exames direto no Doctoralia, escolhendo dia e horário. Se preferir, a secretária marca pelo WhatsApp e te passa o preparo.',
      acoes: [link('Agendar exame no Doctoralia', doc), link('Falar com a secretária no WhatsApp', wa(`Olá! Vim pelo site do ${S.marca} e gostaria de agendar um exame.`))] },
    { n: 3, rotulo: 'Fazer um orçamento',
      fala: 'Marque os exames que você precisa e a mensagem vai pronta para a secretária, que responde com os valores.',
      acoes: [ir('Montar meu orçamento', '#orcamento')] },
    { n: 4, rotulo: 'Teleconsulta (moro em outra cidade)',
      fala: 'Atendemos por vídeo, de onde você estiver. No Doctoralia, escolha a opção "Teleconsulta" e o horário.',
      acoes: [link('Agendar teleconsulta', doc), ir('Como funciona', '#teleconsulta')] },
    { n: 5, rotulo: 'Check-ups',
      fala: 'Temos estes check-ups. Toque para ver o que inclui:',
      acoes: checkups.map(c => abrir(c.nome, c.id)) },
    { n: 6, rotulo: 'Endereço e horário',
      fala: `${S.endereco}, ${S.cep}.${S.referencia ? ` ${S.referencia}.` : ''}\nAtendemos de ${S.horario.charAt(0).toLowerCase() + S.horario.slice(1).replace(' · ', ', das ')}.`,
      acoes: [link('Abrir no Google Maps', S.mapa), link('Abrir no Waze', waze)] },
    { n: 7, rotulo: 'Convênios e valores',
      fala: 'Atendemos particular e convênios. Para saber se o seu plano é aceito e quanto custa, a secretária confirma na hora.',
      acoes: [link('Perguntar à secretária', wa(`Olá! Vim pelo site do ${S.marca}. Gostaria de saber se vocês atendem o meu convênio: `))] },
    { n: 8, rotulo: 'Falar com a secretária',
      fala: 'Claro! É só tocar abaixo para abrir o WhatsApp do Instituto.',
      acoes: [link('Abrir o WhatsApp', wa(`Olá! Vim pelo site do ${S.marca}.`))] }
  ];

  /* ---------- montagem ---------- */
  const wrap = document.createElement('div');
  wrap.className = 'chat';
  wrap.innerHTML = `
    <button class="chat-launch" id="chatLaunch" type="button" aria-expanded="false" aria-controls="chatPanel">
      <span class="chat-launch-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.3 21l3.8-1.9c1.2.4 2.5.6 3.9.6 5.5 0 10-3.9 10-8.7S17.5 3 12 3Z"/></svg></span>
      <span class="chat-launch-txt">Posso ajudar?</span>
    </button>
    <section class="chat-panel" id="chatPanel" role="dialog" aria-modal="false" aria-labelledby="chatTitle" hidden data-lenis-prevent>
      <header class="chat-head">
        <img src="assets/logos/emblema-dourado.png" alt="" width="34" height="32">
        <div><strong id="chatTitle">Meu Instituto</strong><small>Atendimento automático · ${esc(S.horario)}</small></div>
        <button class="chat-close" id="chatClose" type="button" aria-label="Fechar atendimento">×</button>
      </header>
      <div class="chat-log" id="chatLog" aria-live="polite"></div>
      <form class="chat-form" id="chatForm" autocomplete="off">
        <label class="sr" for="chatInput">Digite o número da opção</label>
        <input id="chatInput" type="text" inputmode="numeric" maxlength="40" placeholder="Digite o número da opção">
        <button type="submit" aria-label="Enviar">→</button>
      </form>
    </section>`;
  document.body.append(wrap);

  const panel = $('#chatPanel'), log = $('#chatLog'), launch = $('#chatLaunch'), input = $('#chatInput');

  const bolha = (html, quem = 'bot') => {
    const d = document.createElement('div');
    d.className = `msg msg-${quem}`;
    d.innerHTML = html;
    log.append(d);
    log.scrollTop = log.scrollHeight;
    return d;
  };
  const menu = (intro) => {
    bolha(`<p>${esc(intro)}</p><ol class="chat-opts">${MENU.map(o =>
      `<li><button type="button" data-opt="${o.n}"><b>${o.n}</b>${esc(o.rotulo)}</button></li>`).join('')}</ol>`);
  };
  const acaoHTML = (a) => a.href
    ? `<a class="chat-act" href="${esc(a.href)}" target="_blank" rel="noopener">${esc(a.rotulo)} <span aria-hidden="true">↗</span></a>`
    : `<button class="chat-act" type="button" ${a.ir ? `data-ir="${a.ir}"` : `data-abrir="${a.abrir}"`}>${esc(a.rotulo)} <span aria-hidden="true">→</span></button>`;
  const escolher = (n) => {
    const o = MENU.find(x => x.n === n);
    if (!o) return bolha('<p>Não encontrei essa opção 😊 Digite só o número, de 1 a 8, ou 0 para ver o menu.</p>');
    bolha(`<p>${o.n}. ${esc(o.rotulo)}</p>`, 'eu');
    bolha(`<p>${esc(o.fala).replace(/\n/g, '<br>')}</p><div class="chat-acts">${o.acoes.map(acaoHTML).join('')}</div>
      <button class="chat-back" type="button" data-opt="0">0 · Voltar ao menu</button>`);
  };

  /* ---------- abrir e fechar ---------- */
  let iniciado = false;
  const setOpen = (open) => {
    panel.hidden = !open;
    wrap.classList.toggle('is-open', open);
    launch.setAttribute('aria-expanded', open);
    if (open) {
      if (!iniciado) { iniciado = true; menu('Olá! 💚 Sou o atendimento automático do Meu Instituto. Toque numa opção ou digite o número:'); }
      setTimeout(() => input.focus({ preventScroll: true }), 50);
    } else launch.focus({ preventScroll: true });
  };
  launch.addEventListener('click', () => setOpen(panel.hidden));
  $('#chatClose').addEventListener('click', () => setOpen(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) setOpen(false); });

  log.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.opt === '0') { bolha('<p>0. Menu</p>', 'eu'); return menu('Como posso ajudar? Toque ou digite o número:'); }
    if (b.dataset.opt) return escolher(+b.dataset.opt);
    if (b.dataset.ir) {
      setOpen(false);
      const t = document.querySelector(b.dataset.ir); if (!t) return;
      const top = t.getBoundingClientRect().top + scrollY - 70;
      window.__lenis ? window.__lenis.scrollTo(top, { duration: 1.2 }) : scrollTo({ top, behavior: 'smooth' });
    }
    if (b.dataset.abrir) { setOpen(false); location.hash = 'item-' + b.dataset.abrir; }
  });
  $('#chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim(); input.value = '';
    if (!v) return;
    const n = v.match(/^\d+$/) ? +v : NaN;
    if (n === 0) { bolha('<p>0</p>', 'eu'); return menu('Como posso ajudar? Toque ou digite o número:'); }
    if (!isNaN(n)) return escolher(n);
    bolha(`<p>${esc(v)}</p>`, 'eu');
    bolha(`<p>Por aqui eu só consigo te encaminhar 😊 Para dúvidas, a nossa equipe responde pelo WhatsApp.</p>
      <div class="chat-acts">${acaoHTML(link('Falar com a secretária', wa(`Olá! Vim pelo site do ${S.marca}. ${v}`)))}</div>
      <button class="chat-back" type="button" data-opt="0">0 · Ver o menu</button>`);
  });

  /* esconde o botão enquanto o resumo do orçamento ocupa o rodapé da tela */
  const orc = document.getElementById('orcamento');
  if (orc && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(([en]) => wrap.classList.toggle('is-away', en.isIntersecting && panel.hidden), { rootMargin: '-20% 0px -20% 0px' });
    obs.observe(orc);
  }
})();
