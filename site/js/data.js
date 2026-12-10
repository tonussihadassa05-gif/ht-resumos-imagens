/* =========================================================
   MEU INSTITUTO · dados do site
   Tudo que é texto, contato e serviço fica aqui.
   Para mudar o site, quase sempre basta editar este arquivo.
   ========================================================= */

window.SITE = {
  marca: 'Meu Instituto',
  cidade: 'Cruzeiro do Sul · AC',
  slogan: 'Medicina especializada & saúde integrativa',
  responsavel: 'Dra. Joseane Tonussi, MD, PhD · CRM 1599 · RQE 681',
  whatsapp: '5568999933487',          // só números, com 55 + DDD
  telefone: '(68) 99993-3487',
  endereco: 'R. Alfredo Téles, 182 · Centro',
  cep: 'Cruzeiro do Sul · AC · 69980-000',
  mapa: 'https://www.google.com/maps/search/?api=1&query=R.+Alfredo+T%C3%A9les%2C+182+Centro+Cruzeiro+do+Sul+AC',
  instagram: '',                       // ex.: 'meuinstituto' (sem @). Vazio = não aparece
  horario: 'Seg. a sex. · horário a confirmar', // TROCAR pelo horário real

  hero: {
    linhas: ['Todo o seu', 'cuidado,', '<em>num só</em> lugar.'],
    sub: 'Coração, sono, imagem, laboratório, spa e pesquisa no mesmo endereço, no Centro de Cruzeiro do Sul.'
  },

  manifesto:
    'A gente acredita que cuidar da saúde não deveria ser uma maratona de endereços. Por isso juntamos coração, sono, imagem, laboratório e bem-estar sob o mesmo teto: para você ser atendido inteiro, com calma, perto de casa.',

  // Depoimentos: os marcados com exemplo:true aparecem com a etiqueta "exemplo".
  // Troque pelos depoimentos reais dos pacientes (com autorização) e apague exemplo:true.
  depoimentos: [
    { texto: 'Fiz o Holter e os exames de sangue no mesmo dia, sem precisar viajar. Atendimento atencioso do começo ao fim.', nome: 'Paciente da Clínica do Coração', exemplo: true },
    { texto: 'Descobri a apneia na Sonhar. Hoje acordo descansada pela primeira vez em anos.', nome: 'Paciente da Sonhar', exemplo: true },
    { texto: 'A coleta foi rápida e o resultado chegou no WhatsApp. Muito prático.', nome: 'Paciente da Biomontes', exemplo: true },
    { texto: 'O spa é um respiro no meio da semana. Ambiente limpo, calmo e equipe muito cuidadosa.', nome: 'Cliente do Spa', exemplo: true }
  ]
};

/* Seções (clínicas). cores: [clara, forte] */
window.SECOES = [
  { id: 'coracao',   nome: 'Clínica do Coração', etiqueta: 'e Longevidade Saudável', curto: 'Coração', logo: 'assets/logos/clinica-do-coracao.png',
    titulo: 'Cada batida, <em>bem</em> acompanhada.',
    texto: 'Exames do coração feitos aqui, com laudo de especialista, para você não precisar sair da cidade.',
    cores: ['#FCE4E2', '#C9302A'], tom: 'claro' },
  { id: 'sonhar',    nome: 'Sonhar', etiqueta: 'Clínica de Distúrbios do Sono', curto: 'Sonhar', logo: 'assets/logos/sonhar.png',
    titulo: 'Dormir bem <em>é</em> tratamento.',
    texto: 'Ronco, cansaço e insônia têm causa e têm cuidado. A Sonhar investiga e trata o seu sono.',
    cores: ['#D9EEF4', '#0B7F9C'], tom: 'escuro' },
  { id: 'ultrassom', nome: 'Ultrassonografia', curto: 'Ultrassom',
    titulo: 'Ver por dentro, <em>com</em> delicadeza.',
    texto: 'Exames de imagem sem radiação, com aparelho moderno e explicação clara do que está sendo visto.',
    cores: ['#E3E6F3', '#4A5A99'], tom: 'claro' },
  { id: 'biomontes', nome: 'Biomontes', etiqueta: 'Laboratório de Análises Clínicas', curto: 'Biomontes', logo: 'assets/logos/biomontes.png',
    titulo: 'Resultado <em>rápido</em>, coleta tranquila.',
    texto: 'Laboratório de análises clínicas dentro do Instituto: coleta confortável e resultado sem complicação.',
    cores: ['#ECEDEF', '#A3241F'], tom: 'escuro' },
  { id: 'spa',       nome: 'Spa & Injetáveis', curto: 'Spa',
    titulo: 'Um respiro <em>no meio</em> da semana.',
    texto: 'Relaxamento, cuidado com a pele e terapias injetáveis feitos por profissionais habilitados.',
    cores: ['#F4E9D9', '#A97F47'], tom: 'claro' },
  { id: 'pesquisa',  nome: 'Centro de Pesquisa', curto: 'Pesquisa',
    titulo: 'Ciência feita <em>aqui</em>, para gente daqui.',
    texto: 'Estudos clínicos que trazem novos tratamentos para a região, com ética e acompanhamento próximo.',
    cores: ['#DCE7E0', '#2F5A4D'], tom: 'escuro' }
];

/* Serviços. preco: valor em texto ou 'Sob consulta'.
   As listas abaixo são sugestões: confirme com a equipe o que é oferecido. */
window.ITENS = [
  // Coração
  { id: 'eletrocardiograma', secao: 'coracao', nome: 'Eletrocardiograma', preco: 'Sob consulta',
    desc: 'O registro da atividade elétrica do coração, rápido e sem dor.',
    destaques: ['Exame em poucos minutos', 'Laudo de cardiologista', 'Ideal para check-up e risco cirúrgico'] },
  { id: 'holter', secao: 'coracao', nome: 'Holter 24h', preco: 'Sob consulta',
    desc: 'Um gravador pequeno acompanha cada batida do seu coração durante um dia inteiro.',
    destaques: ['24 horas de registro', 'Você segue a rotina normal', 'Investiga palpitações e arritmias'] },
  { id: 'mapa', secao: 'coracao', nome: 'MAPA 24h', preco: 'Sob consulta',
    desc: 'Monitorização da pressão arterial ao longo do dia e da noite.',
    destaques: ['Medições automáticas', 'Mostra a pressão real do dia a dia', 'Ajuda a ajustar o tratamento'] },
  { id: 'consulta-cardiologica', secao: 'coracao', nome: 'Consulta cardiológica', preco: 'Sob consulta',
    desc: 'Avaliação completa do coração com o especialista.',
    destaques: ['Escuta com calma', 'Pedido e leitura de exames', 'Plano de cuidado claro'] },

  // Sonhar
  { id: 'consulta-sono', secao: 'sonhar', nome: 'Consulta do sono', preco: 'Sob consulta',
    desc: 'Entender por que você não descansa é o primeiro passo para dormir bem.',
    destaques: ['Avaliação de insônia e sonolência', 'Orientação de higiene do sono', 'Encaminhamento certo'] },
  { id: 'polissonografia', secao: 'sonhar', nome: 'Polissonografia', preco: 'Sob consulta',
    desc: 'O exame do sono: registra respiração, oxigênio e o ritmo do seu descanso.',
    destaques: ['Diagnóstico de apneia', 'Ambiente preparado e silencioso', 'Laudo detalhado'] },
  { id: 'ronco-apneia', secao: 'sonhar', nome: 'Ronco e apneia', preco: 'Sob consulta',
    desc: 'Tratamento para quem ronca, acorda cansado ou para de respirar dormindo.',
    destaques: ['Investigação completa', 'Opções de tratamento', 'Acompanhamento contínuo'] },

  // Ultrassom
  { id: 'us-abdome', secao: 'ultrassom', nome: 'Ultrassom de abdome', preco: 'Sob consulta',
    desc: 'Avalia fígado, vesícula, rins, pâncreas e outros órgãos.',
    destaques: ['Sem radiação', 'Preparo simples', 'Resultado explicado na hora'] },
  { id: 'us-tireoide', secao: 'ultrassom', nome: 'Ultrassom de tireoide', preco: 'Sob consulta',
    desc: 'Mostra o tamanho da tireoide e a presença de nódulos.',
    destaques: ['Exame rápido', 'Sem preparo', 'Acompanhamento de nódulos'] },
  { id: 'us-obstetrico', secao: 'ultrassom', nome: 'Ultrassom obstétrico', preco: 'Sob consulta',
    desc: 'Acompanhe o crescimento do bebê em cada fase da gestação.',
    destaques: ['Momento especial em família', 'Medidas do bebê', 'Imagens para levar'] },
  { id: 'us-doppler', secao: 'ultrassom', nome: 'Doppler vascular', preco: 'Sob consulta',
    desc: 'Estuda a circulação nas veias e artérias.',
    destaques: ['Avalia varizes e trombose', 'Sem agulhas', 'Laudo detalhado'] },

  // Biomontes
  { id: 'check-up', secao: 'biomontes', nome: 'Check-up laboratorial', preco: 'Sob consulta',
    desc: 'O pacote de exames de sangue para saber como está a sua saúde.',
    destaques: ['Hemograma, glicose, colesterol', 'Coleta em minutos', 'Resultado digital'] },
  { id: 'hormonios', secao: 'biomontes', nome: 'Exames hormonais', preco: 'Sob consulta',
    desc: 'Tireoide, hormônios femininos e masculinos, vitaminas.',
    destaques: ['Orientação de preparo', 'Coleta confortável', 'Resultados organizados'] },
  { id: 'exames-rotina', secao: 'biomontes', nome: 'Exames de rotina', preco: 'Sob consulta',
    desc: 'Os exames do pedido do seu médico, feitos aqui mesmo.',
    destaques: ['Sangue, urina e fezes', 'Equipe treinada', 'Resultado pelo WhatsApp ou e-mail'] },

  // Spa & Injetáveis
  { id: 'massagem', secao: 'spa', nome: 'Massagem relaxante', preco: 'Sob consulta',
    desc: 'Uma pausa para o corpo e a mente.',
    destaques: ['Alivia tensão', 'Ambiente calmo', 'Óleos e aromas'] },
  { id: 'drenagem', secao: 'spa', nome: 'Drenagem linfática', preco: 'Sob consulta',
    desc: 'Ajuda a reduzir o inchaço e a sensação de peso.',
    destaques: ['Técnica manual', 'Pós-operatório e gestantes', 'Pacotes de sessões'] },
  { id: 'soroterapia', secao: 'spa', nome: 'Soroterapia', preco: 'Sob consulta',
    desc: 'Vitaminas e minerais na veia, com prescrição e acompanhamento.',
    destaques: ['Avaliação antes da aplicação', 'Profissional habilitado', 'Ambiente confortável'] },
  { id: 'toxina', secao: 'spa', nome: 'Toxina botulínica', preco: 'Sob consulta',
    desc: 'Suaviza linhas de expressão com resultado natural.',
    destaques: ['Avaliação individual', 'Aplicação rápida', 'Retorno de revisão'] },
  { id: 'preenchimento', secao: 'spa', nome: 'Preenchimento', preco: 'Sob consulta',
    desc: 'Repõe volume e contorno com ácido hialurônico.',
    destaques: ['Planejamento do rosto', 'Resultado harmônico', 'Acompanhamento após'] },

  // Pesquisa
  { id: 'estudos-clinicos', secao: 'pesquisa', nome: 'Estudos clínicos', preco: 'Gratuito para participantes',
    desc: 'Pesquisas que testam novos tratamentos com segurança e aprovação ética.',
    destaques: ['Aprovação em comitê de ética', 'Acompanhamento médico', 'Sem custo para o voluntário'] },
  { id: 'seja-voluntario', secao: 'pesquisa', nome: 'Seja voluntário', preco: 'Gratuito',
    desc: 'Cadastre-se para saber quando houver um estudo para o seu perfil.',
    destaques: ['Você decide se participa', 'Pode sair quando quiser', 'Contribui com a ciência'] }
];
