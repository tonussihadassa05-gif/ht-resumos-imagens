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
  mapa: 'https://www.google.com/maps/search/?api=1&query=R.+Alfredo+T%C3%A9les%2C+182+Centro+Cruzeiro+do+Sul+AC',
  instagram: '',                        // ex.: 'meuinstituto' (sem @). Vazio = não aparece
  horario: 'Segunda a sexta · horário a confirmar',   // ← CONFIRMAR
  responsavel: 'Dra. Joseane Tonussi, MD, PhD · CRM 1599 · RQE 681',

  // Números do Instituto. Troque pelos números reais (anos, atendimentos, nota no Google).
  numeros: [
    { valor: 6,  sufixo: '',  texto: 'áreas de cuidado no mesmo endereço' },
    { valor: 21, sufixo: '',  texto: 'exames, consultas e tratamentos' },
    { valor: 1,  sufixo: '',  texto: 'mensagem para agendar tudo' }
  ],

  // Convênios aceitos. Deixe a lista vazia para mostrar só "consulte pelo WhatsApp".
  convenios: [],                        // ← PREENCHER  ex.: ['Unimed', 'Geap', 'Cassi']

  faq: [                                // ← CONFIRMAR as respostas com a secretária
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

/* Áreas de cuidado. marca = nome da clínica interna (aparece pequeno). */
window.AREAS = [
  { id: 'coracao', nome: 'Coração', marca: 'Clínica do Coração e Longevidade Saudável',
    frase: 'Cada batida, bem acompanhada.',
    texto: 'Exames do coração com laudo de cardiologista, feitos aqui, sem precisar sair da cidade.' },
  { id: 'sono', nome: 'Sono', marca: 'Sonhar · Clínica de Distúrbios do Sono',
    frase: 'Dormir bem é tratamento.',
    texto: 'Ronco, cansaço e insônia têm causa e têm cuidado. Aqui a gente investiga e trata o seu sono.' },
  { id: 'imagem', nome: 'Imagem', marca: '',
    frase: 'Ver por dentro, com delicadeza.',
    texto: 'Ultrassonografia sem radiação, com explicação clara do que está sendo visto.' },
  { id: 'laboratorio', nome: 'Laboratório', marca: 'Biomontes · Laboratório de Análises Clínicas',
    frase: 'Resultado rápido, coleta tranquila.',
    texto: 'Exames de sangue e de rotina dentro do Instituto, com coleta confortável.' },
  { id: 'bem-estar', nome: 'Bem-estar', marca: '',
    frase: 'Um respiro no meio da semana.',
    texto: 'Spa, estética e terapias injetáveis feitas por profissionais habilitados.' },
  { id: 'pesquisa', nome: 'Pesquisa', marca: '',
    frase: 'Ciência feita aqui, para gente daqui.',
    texto: 'Estudos clínicos que trazem novos tratamentos para a região, com ética e acompanhamento próximo.' }
];

/* Serviços. As listas são sugestões ← CONFIRMAR com a equipe. */
window.ITENS = [
  { id: 'eletrocardiograma', area: 'coracao', nome: 'Eletrocardiograma',
    desc: 'O registro da atividade elétrica do coração, rápido e sem dor.',
    destaques: ['Exame em poucos minutos', 'Laudo de cardiologista', 'Check-up e risco cirúrgico'] },
  { id: 'holter', area: 'coracao', nome: 'Holter 24h', viagem: true,
    desc: 'Um gravador pequeno acompanha cada batida do seu coração durante um dia inteiro.',
    destaques: ['24 horas de registro', 'Você segue a rotina normal', 'Investiga palpitações e arritmias'] },
  { id: 'mapa', area: 'coracao', nome: 'MAPA 24h', viagem: true,
    desc: 'Monitorização da pressão arterial ao longo do dia e da noite.',
    destaques: ['Medições automáticas', 'Mostra a pressão real do dia a dia', 'Ajuda a ajustar o tratamento'] },
  { id: 'consulta-cardiologica', area: 'coracao', nome: 'Consulta cardiológica',
    desc: 'Avaliação completa do coração com a especialista.',
    destaques: ['Escuta com calma', 'Pedido e leitura de exames', 'Plano de cuidado claro'] },

  { id: 'consulta-sono', area: 'sono', nome: 'Consulta do sono',
    desc: 'Entender por que você não descansa é o primeiro passo para dormir bem.',
    destaques: ['Insônia e sonolência', 'Orientação de higiene do sono', 'Plano de tratamento'] },
  { id: 'polissonografia', area: 'sono', nome: 'Polissonografia', viagem: true,
    desc: 'O exame do sono: registra respiração, oxigênio e o ritmo do seu descanso.',
    destaques: ['Diagnóstico de apneia', 'Ambiente preparado e silencioso', 'Laudo detalhado'] },
  { id: 'ronco-apneia', area: 'sono', nome: 'Ronco e apneia',
    desc: 'Cuidado para quem ronca, acorda cansado ou para de respirar dormindo.',
    destaques: ['Investigação completa', 'Opções de tratamento', 'Acompanhamento contínuo'] },

  { id: 'us-abdome', area: 'imagem', nome: 'Ultrassom de abdome',
    desc: 'Avalia fígado, vesícula, rins, pâncreas e outros órgãos.',
    destaques: ['Sem radiação', 'Preparo simples', 'Explicação na hora'] },
  { id: 'us-tireoide', area: 'imagem', nome: 'Ultrassom de tireoide',
    desc: 'Mostra o tamanho da tireoide e a presença de nódulos.',
    destaques: ['Exame rápido', 'Sem preparo', 'Acompanhamento de nódulos'] },
  { id: 'us-obstetrico', area: 'imagem', nome: 'Ultrassom obstétrico',
    desc: 'Acompanhe o crescimento do bebê em cada fase da gestação.',
    destaques: ['Momento em família', 'Medidas do bebê', 'Imagens para levar'] },
  { id: 'us-doppler', area: 'imagem', nome: 'Doppler vascular',
    desc: 'Estuda a circulação nas veias e artérias.',
    destaques: ['Varizes e trombose', 'Sem agulhas', 'Laudo detalhado'] },

  { id: 'check-up', area: 'laboratorio', nome: 'Check-up laboratorial',
    desc: 'O pacote de exames de sangue para saber como está a sua saúde.',
    destaques: ['Hemograma, glicose, colesterol', 'Coleta em minutos', 'Resultado digital'] },
  { id: 'hormonios', area: 'laboratorio', nome: 'Exames hormonais',
    desc: 'Tireoide, hormônios femininos e masculinos, vitaminas.',
    destaques: ['Orientação de preparo', 'Coleta confortável', 'Resultados organizados'] },
  { id: 'exames-rotina', area: 'laboratorio', nome: 'Exames de rotina',
    desc: 'Os exames do pedido do seu médico, feitos aqui mesmo.',
    destaques: ['Sangue, urina e fezes', 'Equipe treinada', 'Resultado digital'] },

  { id: 'massagem', area: 'bem-estar', nome: 'Massagem relaxante',
    desc: 'Uma pausa para o corpo e a mente.',
    destaques: ['Alivia a tensão', 'Ambiente calmo', 'Óleos e aromas'] },
  { id: 'drenagem', area: 'bem-estar', nome: 'Drenagem linfática',
    desc: 'Ajuda a reduzir o inchaço e a sensação de peso.',
    destaques: ['Técnica manual', 'Pós-operatório e gestantes', 'Pacotes de sessões'] },
  { id: 'soroterapia', area: 'bem-estar', nome: 'Soroterapia',
    desc: 'Vitaminas e minerais na veia, com prescrição e acompanhamento.',
    destaques: ['Avaliação antes da aplicação', 'Profissional habilitado', 'Poltrona confortável'] },
  { id: 'toxina', area: 'bem-estar', nome: 'Toxina botulínica',
    desc: 'Suaviza linhas de expressão com resultado natural.',
    destaques: ['Avaliação individual', 'Aplicação rápida', 'Retorno de revisão'] },
  { id: 'preenchimento', area: 'bem-estar', nome: 'Preenchimento',
    desc: 'Repõe volume e contorno com ácido hialurônico.',
    destaques: ['Planejamento do rosto', 'Resultado harmônico', 'Acompanhamento após'] },

  { id: 'estudos-clinicos', area: 'pesquisa', nome: 'Estudos clínicos',
    desc: 'Pesquisas que testam novos tratamentos com segurança e aprovação ética.',
    destaques: ['Aprovação em comitê de ética', 'Acompanhamento médico', 'Sem custo para o voluntário'] },
  { id: 'seja-voluntario', area: 'pesquisa', nome: 'Seja voluntário',
    desc: 'Deixe seu contato para saber quando houver um estudo para o seu perfil.',
    destaques: ['Você decide se participa', 'Pode sair quando quiser', 'Contribui com a ciência'] }
];
