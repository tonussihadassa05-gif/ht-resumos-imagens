/* =========================================================
   MEU INSTITUTO · conteúdo do site
   Quase tudo que aparece no site está aqui. Para mudar um texto,
   um contato ou um serviço, edite este arquivo.
   Itens marcados com  ← CONFIRMAR  são sugestões que precisam
   ser conferidas com a equipe.
   ========================================================= */

window.SITE = {
  marca: 'Meu Instituto',
  slogan: 'Medicina especializada & saúde integrativa',
  cidade: 'Cruzeiro do Sul · Acre',
  whatsapp: '5568999933487',           // só números: 55 + DDD + número
  telefone: '(68) 99993-3487',
  endereco: 'R. Alfredo Téles, 182 · Centro',
  cep: 'Cruzeiro do Sul · AC · 69980-000',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Meu+Instituto+R.+Alfredo+T%C3%A9les+182+Cruzeiro+do+Sul+AC',
  // Link do perfil no Doctoralia (agendamento principal do site)
  doctoralia: 'https://sa.doct.to/3mzkf2vu',
  instagram: '',                        // ex.: 'meuinstituto' (sem @). Vazio = não aparece
  referencia: 'Próximo ao Caldeirão Cores e Tintas',
  horario: 'Segunda a sexta · 8h às 18h',
  responsavel: 'Dra. Joseane Tonussi, MD, PhD · CRM 1599 · RQE 681',

  // Números do Instituto. Troque pelos números reais (anos, atendimentos, nota no Google).
  numeros: [
    { valor: 7,  sufixo: '',  texto: 'áreas de cuidado no mesmo endereço' },
    { valor: 15, sufixo: '',  texto: 'consultas, exames e tratamentos' },
    { valor: 1,  sufixo: '',  texto: 'mensagem para agendar tudo' },
    { valor: 28, sufixo: '',  texto: 'avaliações 5 estrelas da Dra. Joseane no Doctoralia' }   // atualize quando mudar
  ],

  // Convênios aceitos. Deixe a lista vazia para mostrar só "consulte pelo WhatsApp".
  convenios: [],                        // ← PREENCHER  ex.: ['Unimed', 'Geap', 'Cassi']

  // Avaliações reais de pacientes (copie do Google ou do Doctoralia, com o primeiro nome).
  // Enquanto a lista estiver vazia, o site mostra a nota do Doctoralia e os botões para avaliar.
  // Exemplo de formato:  { texto: 'Fui muito bem atendida...', nome: 'Maria S.', fonte: 'Google' },
  avaliacoes: [],
  avaliacaoResumo: { nota: '5,0', total: 28, fonte: 'Doctoralia' },   // atualize quando mudar

  faq: [                                // ← CONFIRMAR as respostas com a secretária
    { p: 'Vocês fazem ecocardiograma todos os dias?',
      r: 'Sim. O ecocardiograma é feito todos os dias no Instituto. Mande uma mensagem e a secretária encontra o melhor horário para você.' },
    { p: 'Preciso de pedido médico para fazer exames?',
      r: 'Para a maioria dos exames, sim. Se você não tiver, pode agendar uma consulta aqui mesmo e sair com o pedido. A secretária te orienta pelo WhatsApp.' },
    { p: 'Consigo fazer consulta e exames no mesmo dia?',
      r: 'Sempre que possível, a secretária organiza tudo para você vir menos vezes. É só dizer na mensagem tudo o que você precisa.' },
    { p: 'Vocês atendem por convênio?',
      r: 'Atendemos particular e alguns convênios. Mande o nome do seu plano no WhatsApp e a secretária confirma na hora.' },
    { p: 'Como faço o preparo do exame?',
      r: 'Cada exame tem um preparo diferente (jejum, roupa, medicamentos). Ao agendar, você recebe as instruções certinhas por mensagem.' },
    { p: 'Como recebo o resultado?',
      r: 'Os resultados podem ser retirados no Instituto ou enviados de forma digital. O prazo depende do exame.' },
    { p: 'O Holter e a MAPA atrapalham a rotina?',
      r: 'Não. Você instala o aparelho, volta para a sua rotina normal e retorna no dia seguinte para retirar.' }
  ]
};

/* Equipe: os profissionais que FAZEM o atendimento (não técnicos nem enfermagem).
   Para adicionar alguém: copie uma linha, troque os dados e coloque a foto em
   assets/equipe/<id>.jpg (retrato vertical 900 × 1200).
   Depois, nos serviços lá embaixo, escreva  prof: ['<id>']  no serviço que a pessoa faz. */
window.EQUIPE = [
  { id: 'joseane', nome: 'Dra. Joseane Tonussi', funcao: 'Cardiologista · MD, PhD',
    registro: 'CRM 1599 · RQE 681' }
];

/* Áreas de cuidado. marca = nome da clínica interna (aparece pequeno). */
window.AREAS = [
  { id: 'consultas', nome: 'Consultas', marca: '',
    frase: 'Escuta com calma, cuidado inteiro.',
    texto: 'Consultas com médicos especialistas, com tempo para ouvir e explicar.' },
  { id: 'checkups', nome: 'Check-ups', marca: '',
    frase: 'Prevenir é o melhor cuidado.',
    texto: 'Pacotes de exames e consulta organizados para você fazer tudo em poucas vindas.' },
  { id: 'coracao', nome: 'Coração', marca: 'Clínica do Coração e Longevidade Saudável',
    frase: 'Cada batida, bem acompanhada.',
    texto: 'Exames do coração com laudo de cardiologista, feitos aqui, sem precisar sair da cidade.' },
  { id: 'sono', nome: 'Sono, cérebro e pulmão', marca: 'Sonhar · Clínica de Distúrbios do Sono',
    frase: 'Dormir e respirar bem é saúde.',
    texto: 'Exame do sono, do cérebro e do pulmão para investigar ronco, cansaço, crises e falta de ar.' },
  { id: 'imagem', nome: 'Ultrassonografia', marca: '',
    frase: 'Ver por dentro, com delicadeza.',
    texto: 'Ultrassom sem radiação, com explicação clara do que está sendo visto.' },
  { id: 'laboratorio', nome: 'Laboratório', marca: 'Biomontes · Laboratório de Análises Clínicas',
    frase: 'Coleta tranquila, resultado confiável.',
    texto: 'Exames de sangue e de rotina dentro do Instituto, com coleta confortável.' },
  { id: 'metabolismo', nome: 'Emagrecimento e menopausa', marca: '',
    frase: 'Seu corpo em cada fase da vida.',
    texto: 'Avaliação do corpo, protocolos de emagrecimento e cuidado na menopausa, com acompanhamento médico.' },
  { id: 'bem-estar', nome: 'Bem-estar', marca: '',
    frase: 'Um respiro no meio da semana.',
    texto: 'Spa e tratamentos injetáveis feitos por profissionais habilitados.' },
  { id: 'pesquisa', nome: 'Pesquisa', marca: 'LADEPEC · Laboratório de Delineamento de Estudos, Pesquisa e Escrita Científica em Saúde', artigo: 'o',
    frase: 'Ciência feita aqui, para gente daqui.',
    texto: 'Cafés científicos, delineamento de estudos, pesquisa e escrita científica em saúde, para médicos e acadêmicos de medicina.' }
];

/* Serviços (lista enviada pela equipe). Textos ← CONFIRMAR com a equipe. */
window.ITENS = [
  { id: 'consulta-cardiologica', area: 'consultas', nome: 'Consulta cardiológica', prof: ['joseane'],
    desc: 'Avaliação completa do coração com a cardiologista.',
    destaques: ['Escuta com calma', 'Pedido e leitura de exames', 'Plano de cuidado claro'] },
  { id: 'teleconsulta', area: 'consultas', nome: 'Teleconsulta', prof: ['joseane'],
    desc: 'Consulta por vídeo, de onde você estiver.',
    destaques: ['Sem sair de casa', 'Ideal para retornos e resultados', 'Agendamento pelo WhatsApp'] },
  { id: 'consulta-integrativa', area: 'consultas', nome: 'Consulta integrativa', prof: ['joseane'],
    desc: 'Um olhar para a saúde inteira: corpo, sono, alimentação e rotina.',
    destaques: ['Avaliação completa', 'Plano individual', 'Acompanhamento próximo'] },

  { id: 'checkup-coracao', area: 'checkups', nome: 'Check-up do coração', prof: ['joseane'], destaque: true,   // ← CONFIRMAR o que entra
    desc: 'Uma avaliação completa do coração, com a cardiologista, organizada para você vir o menor número de vezes.',
    destaques: ['Consulta cardiológica', 'Eletrocardiograma e ecocardiograma', 'Teste ergométrico', 'Exames de sangue (colesterol, glicose e outros)', 'Holter ou MAPA, se a médica indicar'] },
  { id: 'checkup-menopausa', area: 'checkups', nome: 'Check-up da mulher na menopausa', destaque: true,          // ← CONFIRMAR o que entra
    desc: 'Um olhar completo para a mulher nessa fase: hormônios, coração, peso, sono e bem-estar.',
    destaques: ['Consulta e plano individual', 'Exames de sangue e hormonais', 'Bioimpedância', 'Ultrassonografia', 'Avaliação do coração e do sono'] },

  { id: 'eletrocardiograma', area: 'coracao', nome: 'Eletrocardiograma',
    desc: 'O registro da atividade elétrica do coração, rápido e sem dor.',
    destaques: ['Exame em poucos minutos', 'Laudo de cardiologista', 'Check-up e risco cirúrgico'] },
  { id: 'ecocardiograma', area: 'coracao', nome: 'Ecocardiograma', viagem: true,
    desc: 'O ultrassom do coração: mostra o tamanho, a força e as válvulas. Feito todos os dias no Instituto, um dos poucos lugares da cidade que realizam o exame.',
    destaques: ['Todos os dias', 'Sem radiação e sem agulhas', 'Avaliação completa do coração'] },
  { id: 'teste-ergometrico', area: 'coracao', nome: 'Teste ergométrico',
    desc: 'O teste de esforço: avalia o coração enquanto você caminha na esteira.',
    destaques: ['Acompanhamento médico durante o exame', 'Avalia o coração no esforço', 'Indicado antes de atividade física'] },
  { id: 'holter', area: 'coracao', nome: 'Holter 24h', viagem: true,
    desc: 'Um gravador pequeno acompanha cada batida do seu coração durante um dia inteiro.',
    destaques: ['24 horas de registro', 'Você segue a rotina normal', 'Investiga palpitações e arritmias'] },
  { id: 'mapa', area: 'coracao', nome: 'MAPA 24h', viagem: true,
    desc: 'Monitorização da pressão arterial ao longo do dia e da noite.',
    destaques: ['Medições automáticas', 'Mostra a pressão real do dia a dia', 'Ajuda a ajustar o tratamento'] },

  { id: 'polissonografia', area: 'sono', nome: 'Polissonografia', viagem: true,
    desc: 'O exame do sono: registra respiração, oxigênio e o ritmo do seu descanso.',
    destaques: ['Diagnóstico de apneia', 'Ambiente preparado e silencioso', 'Laudo detalhado'] },
  { id: 'eletroencefalograma', area: 'sono', nome: 'Eletroencefalograma',
    desc: 'Registra a atividade elétrica do cérebro, sem dor.',
    destaques: ['Exame tranquilo', 'Investiga crises e desmaios', 'Laudo especializado'] },
  { id: 'espirometria', area: 'sono', nome: 'Espirometria',
    desc: 'O exame do sopro: mede como está funcionando o seu pulmão.',
    destaques: ['Rápido e sem dor', 'Asma, bronquite e falta de ar', 'Check-up do pulmão'] },

  { id: 'ultrassonografia', area: 'imagem', nome: 'Ultrassonografia',
    desc: 'Exames de ultrassom para ver órgãos e estruturas do corpo.',
    destaques: ['Sem radiação', 'Preparo simples', 'Explicação clara'] },

  { id: 'exames-laboratoriais', area: 'laboratorio', nome: 'Exames laboratoriais',
    desc: 'Os exames de sangue, urina e outros do seu pedido médico, feitos aqui mesmo.',
    destaques: ['Coleta confortável', 'Orientação de preparo', 'Resultado digital'] },

  { id: 'protocolos-emagrecimento', area: 'metabolismo', nome: 'Protocolos de emagrecimento',
    desc: 'Um plano para perder peso com saúde, com acompanhamento médico.',
    destaques: ['Avaliação individual', 'Plano para você', 'Acompanhamento de perto'] },
  { id: 'bioimpedancia', area: 'metabolismo', nome: 'Bioimpedância',
    desc: 'Mostra a composição do corpo: gordura, músculo e água.',
    destaques: ['Exame rápido e sem dor', 'Acompanha a sua evolução', 'Mais que o número da balança'] },
  { id: 'menopausa', area: 'metabolismo', nome: 'Tratamento da menopausa',
    desc: 'Cuidado para os calores, o sono, o humor e a saúde nessa fase.',
    destaques: ['Escuta com calma', 'Tratamento individual', 'Acompanhamento contínuo'] },

  { id: 'spa', area: 'bem-estar', nome: 'Spa',
    desc: 'Uma pausa para o corpo e a mente.',
    destaques: ['Ambiente calmo', 'Alivia a tensão', 'Momento só seu'] },
  { id: 'injetaveis', area: 'bem-estar', nome: 'Tratamentos injetáveis',
    desc: 'Tratamentos aplicados com prescrição e acompanhamento profissional.',
    destaques: ['Avaliação antes da aplicação', 'Profissional habilitado', 'Ambiente confortável'] },

  { id: 'cafe-cientifico', area: 'pesquisa', nome: 'Café científico',
    desc: 'Encontro aos sábados, às 8h, para médicos e acadêmicos de medicina conversarem sobre ciência e pesquisa.',
    destaques: ['Todo sábado, às 8h', 'Médicos e acadêmicos de medicina', 'Troca de experiências em pesquisa'] },
  { id: 'estudos-clinicos', area: 'pesquisa', nome: 'Pesquisa e publicações',
    desc: 'Estudos em saúde de vários tipos, do delineamento à escrita e publicação do artigo.',
    destaques: ['Delineamento do estudo', 'Escrita científica', 'Ética em pesquisa'] }
];

/* Os números de áreas e serviços se atualizam sozinhos. */
window.SITE.numeros[0].valor = window.AREAS.length;
window.SITE.numeros[1].valor = window.ITENS.filter(i => i.area !== 'pesquisa').length;

/* LADEPEC · encontros e publicações.
   ENCONTROS: copie uma linha para cada encontro. data no formato ANO-MÊS-DIA.
   Encontros com data que já passou somem sozinhos do site.
   Exemplo:
   { data: '2027-02-15', hora: '19h', titulo: 'Como ler um artigo científico', formato: 'Online', link: '' },
   CAFÉ: o encontro fixo de todo sábado.
   PUBLICAÇÕES: por enquanto, os artigos encontrados no PubMed (dez/2026). Acrescente os de outras revistas,
   livros e congressos copiando uma linha (doi pode ficar vazio e usar link: 'https://...'). */
window.LADEPEC = {
  pubmed: 'https://pubmed.ncbi.nlm.nih.gov/?term=Tonussi+Mendes+JE%5BAuthor%5D+OR+Mendes+JET%5BAuthor%5D&sort=date',
  cafe: { titulo: 'Café científico', quando: 'Todo sábado, às 8h', publico: 'Para médicos e acadêmicos de medicina' },
  encontros: [],
  publicacoes: [
    { ano: 2024, revista: 'Epidemiologia (MDPI)', resumo: 'Como a COVID-19 se espalhou no Acre entre 2020 e 2022',
      titulo: 'Analyzing the COVID-19 Transmission Dynamics in Acre, Brazil: An Ecological Study', doi: '10.3390/epidemiologia5020013' },
    { ano: 2020, revista: 'Case Reports in Infectious Diseases', resumo: 'Doença de Chagas transmitida por alimento em um bebê de 11 meses, na Amazônia',
      titulo: 'Oral Trypanosoma cruzi Transmission Resulting in Advanced Chagasic Cardiomyopathy in an 11-Month-Old Male', doi: '10.1155/2020/8828950' },
    { ano: 2020, revista: 'Healthcare (MDPI)', resumo: 'O quanto estudantes da saúde aprendem numa aula de suporte básico de vida',
      titulo: 'Learning Assessment from a Lecture about Fundamentals on Basic Life Support among Undergraduate Students of Health Sciences', doi: '10.3390/healthcare8040379' },
    { ano: 2018, revista: 'Indian Pacing and Electrophysiology Journal', resumo: 'Revisão atualizada sobre um tipo de alteração no eletrocardiograma',
      titulo: 'Left posterior fascicular block, state-of-the-art review: A 2018 update', doi: '10.1016/j.ipej.2018.10.001' }
  ]
};
