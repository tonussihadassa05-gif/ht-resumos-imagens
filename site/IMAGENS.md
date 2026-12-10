# Fotos do site — Meu Instituto

Coloque cada foto na pasta `site/assets/fotos/` **com o nome exato** da lista.
Ela aparece sozinha no lugar do quadro verde-claro. Não precisa mexer no código.

**Direção das fotos:** luz natural e suave, tons quentes, ambiente limpo, plantas,
madeira clara e um verde mais escuro. Pessoas reais, com calma e acolhimento.
Evite banco de imagens com cara de "hospital", luz azul ou fundo branco estourado.
Nada de logos ou textos dentro das fotos.

| Arquivo | Tamanho | O que mostrar |
|---|---|---|
| **fundo-instituto.jpg** (provisória, feita da foto pequena da recepção) | 2400 × 1500 (horizontal) | **A foto de fundo do topo do site.** O melhor ambiente do Instituto (recepção ou sala), bem iluminado. O lado direito da foto é o que mais aparece. |
| exame-holter.jpg | 1400 × 1100 | Paciente colocando Holter ou fazendo exame |
| bem-estar.jpg | 700 × 700 | Spa / sala de bem-estar |
| sono.jpg | 600 × 600 | Quarto do exame do sono |
| espaco-1.jpg | 1200 × 900 | Ambiente do instituto (horizontal) |
| espaco-2.jpg | 800 × 1000 | Corredor ou sala (vertical) |
| espaco-3.jpg | 800 × 800 | Detalhe: planta, quadro, poltrona |
| espaco-4.jpg | 1000 × 700 | Sala de exames arrumada |
| fachada.jpg | 900 × 1100 | Fachada na R. Alfredo Téles (provisória: foto pequena, trocar pela original) |
| area-coracao.jpg | 900 × 1100 | Exame do coração (ECG, eco, teste de esforço) |
| area-sono.jpg | 900 × 1100 | Exame do sono, EEG, espirometria |
| area-imagem.jpg | 900 × 1100 | Ultrassom |
| area-laboratorio.jpg | 900 × 1100 | Laboratório / coleta |
| area-metabolismo.jpg | 900 × 1100 | Bioimpedância, emagrecimento, menopausa |
| area-bem-estar.jpg | 900 × 1100 | Spa e injetáveis |
| area-pesquisa.jpg | 900 × 1100 | Pesquisa / estudo clínico |

## Fotos da equipe — pasta `site/assets/equipe/`

Só os profissionais que **fazem** o atendimento (não técnicos nem enfermagem).
Retrato vertical 900 × 1200, fundo neutro, roupa de trabalho, olhando para a câmera.

| Arquivo | Pessoa |
|---|---|
| joseane.jpg | Dra. Joseane Tonussi |
| mona-lisa.jpg | Mona Lisa (ultrassonografia) |

Para colocar alguém novo: adicione a pessoa em `js/data.js` (lista EQUIPE),
coloque a foto aqui com o mesmo nome do `id` e marque `prof: ['id']` nos serviços que ela faz.

**Melhor opção:** fotos reais do instituto (celular bom, de dia, sem flash).

## Se quiser gerar com IA (enquanto não tem as fotos reais)

Use apenas para ambientes e detalhes. **Nunca** para a equipe ou para a fachada,
porque isso mostraria uma pessoa ou um lugar que não são reais.

Comece todo pedido com:
> Fotografia editorial, luz natural suave da manhã, tons quentes, paleta verde-esmeralda escuro e creme com toques dourados, ambiente de clínica boutique acolhedora, madeira clara e plantas, sem texto, sem logotipos, foco suave no fundo.

Depois acrescente, por exemplo:
- recepcao: "recepção de clínica com poltronas de linho, balcão de madeira, plantas, formato vertical"
- detalhe-cuidado: "mãos de médica segurando estetoscópio com delicadeza, close"
- exame-holter: "paciente sorrindo enquanto profissional ajusta um monitor Holter no peito, ambiente claro"
- sono: "quarto de exame do sono aconchegante, cama arrumada, luz baixa e quente"
- area-laboratorio: "bancada de laboratório limpa com tubos de coleta, luz natural"
