import { CourseModule } from '../../types/course';

export const MODULES_PART_2: CourseModule[] = [
  {
    id: 5,
    title: 'Roteiros que prendem: hooks e retenção',
    summary:
      'Domine aberturas de 3 segundos, arquitetura de vídeo curto, storytelling enxuto, CTAs naturais e geração de múltiplas variações no Muse.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm5-a1',
        globalNumber: 14,
        moduleId: 5,
        lessonNumber: 1,
        title: 'Hooks dos 3 primeiros segundos: como parar o scroll sem sensacionalismo',
        platform: 'Geral',
        skills: ['roteiro', 'muse'],
        durationMinutes: 16,
        objective:
          'Criar aberturas visuais e verbais que contextualizam o benefício do vídeo em até 3 segundos sem promessas falsas.',
        description:
          'Nos feeds verticais, ninguém espera 8 segundos de introdução para descobrir sobre o que você vai falar. Você vai aprender 5 arquiteturas de hook testadas e como instruir o Muse para gerar opções alinhadas à cena de abertura.',
        whatYouWillLearn: [
          'Por que o hook precisa unir frase falada, texto na tela e primeiro quadro visual',
          '5 fórmulas de abertura: Contraste, Erro Específico, Pergunta Direta, Demonstração Imediata e Quebra de Mito',
          'Como manter curiosidade honesta sem clickbait enganoso',
          'Como pedir ao Muse 5 ganchos distintos para o mesmo tema e escolher o melhor',
        ],
        stepByStep: [
          {
            title: 'Identifique o ponto central do vídeo',
            detail:
              'Resuma em uma única frase o que a pessoa aprende ou vê até o final do vídeo. Esse será o núcleo do seu hook.',
          },
          {
            title: 'Gere 5 ganchos com o Muse usando ângulos diferentes',
            detail:
              'Use o prompt desta aula para forçar o Muse a entregar um gancho de cada fórmula, sempre com limite de 11 palavras.',
          },
          {
            title: 'Combine cada fala com uma ação visual',
            detail:
              'Garanta que o espectador veja algo acontecendo no primeiro segundo — uma comparação, um objeto em foco ou um título curto legível.',
          },
        ],
        musePrompt: `Atue como especialista em retenção inicial de vídeos verticais.
Tema do vídeo: [SEU TEMA]
Resultado real que o vídeo entrega: [O QUE O VÍDEO ENSINA OU MOSTRA]

Crie 5 opções de hook para os primeiros 3 segundos (máximo de 11 palavras cada), sendo exatamente uma de cada tipo:
1) Erro específico que o público comete
2) Comparação visual direta
3) Quebra de mito comum
4) Pergunta situacional específica
5) Demonstração imediata do resultado

Para cada hook, sugira também: Texto curto na tela (máx. 5 palavras) e Ação visual do segundo zero. Não use promessas exageradas ou sensacionalismo.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Vídeo ensinando a limpar o moedor de café manual sem enferrujar as lâminas.',
          outputSnippet:
            'Hook #1 (Erro específico): "Nunca lave as lâminas do seu moedor com água." | Na tela: "NÃO USE ÁGUA AQUI" | Visual: Mão segurando pincel seco perto das lâminas.',
        },
        commonMistakes: [
          {
            mistake: 'Começar com "Oi gente, tudo bem? Hoje eu vou mostrar..."',
            howToAvoid:
              'Corte toda saudação inicial e entre direto na situação, pergunta ou demonstração.',
          },
          {
            mistake: 'Prometer no hook algo que o vídeo não entrega no final',
            howToAvoid:
              'Toda promessa do segundo 1 precisa ser respondida com clareza antes dos últimos 5 segundos.',
          },
        ],
        checklist: [
          'Escolher 1 tema do seu banco de pautas',
          'Gerar 5 hooks distintos no Muse com limite de 11 palavras',
          'Selecionar o hook mais visual e revisar se é 100% honesto ao conteúdo',
        ],
      },
      {
        id: 'm5-a2',
        globalNumber: 15,
        moduleId: 5,
        lessonNumber: 2,
        title: 'Estrutura de roteiro curto de alta retenção (15s a 60s)',
        platform: 'Geral',
        skills: ['roteiro', 'muse'],
        durationMinutes: 17,
        objective:
          'Aplicar a estrutura em 4 atos (Hook, Tensão/Contexto, Entrega em Passos e Fechamento) com cortes de ritmo a cada poucos segundos.',
        description:
          'Um ótimo gancho perde força se o meio do vídeo for lento ou repetitivo. Nesta aula configuramos o esqueleto exato que mantém a atenção do segundo 4 até a conclusão sem encher linguiça.',
        whatYouWillLearn: [
          'Como calcular a contagem de palavras por duração (média de 2,2 palavras por segundo)',
          'A estrutura Hook → Contexto Curto → Micro-entregas → Síntese',
          'Como inserir "reenganchos" (viradas de tópico) a cada 8 a 12 segundos',
          'Como evitar finais longos que fazem a retenção despencar no último trecho',
        ],
        stepByStep: [
          {
            title: 'Defina a meta de duração antes de escrever',
            detail:
              'Para um vídeo de 35 segundos, limite o roteiro falado a cerca de 75–85 palavras. Para 55 segundos, 120–135 palavras.',
          },
          {
            title: 'Divida o miolo em 2 ou 3 blocos objetivos',
            detail:
              'Em vez de um parágrafo único, quebre a explicação em micro-passos numerados ou contrastes ("Primeiro... Agora o detalhe que quase ninguém percebe...").',
          },
          {
            title: 'Escreva um final em menos de 4 segundos',
            detail:
              'Entregue a conclusão e faça uma transição imediata para a chamada final — evite avisar "então é isso pessoal, espero que tenham gostado".',
          },
        ],
        musePrompt: `Escreva um roteiro curto de até [35 segundos / ~80 palavras] sobre: [TEMA].
Hook escolhido: [COLE O HOOK DA AULA ANTERIOR].

Use obrigatoriamente a estrutura de 4 blocos:
- [0–3s] Hook aprovado + texto na tela
- [3–10s] Contexto rápido explicando por que esse detalhe importa na prática
- [10–29s] 3 micro-passos práticos com 1 frase curta por passo e mudança visual marcada
- [29–35s] Síntese objetiva sem despedida longa

Conte as palavras totais da fala ao final e garanta frases curtas fáceis de ler em voz alta.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Roteiro de 35 segundos sobre "Como ativar verificação em duas etapas por aplicativo".',
          outputSnippet:
            '3-10s: "SMS pode falhar quando você troca de chip ou viaja. Um app autenticador resolve sem depender de sinal." | Total: 78 palavras exatas.',
        },
        commonMistakes: [
          {
            mistake: 'Avisar "o vídeo já vai acabar" e gerar queda brusca antes do fim',
            howToAvoid:
              'Mantenha a informação principal ou último passo bem próximo do fechamento.',
          },
          {
            mistake: 'Escrever frases com 30 palavras cheias de vírgulas que cansam quem narra e quem assiste',
            howToAvoid:
              'Quebre frases longas em períodos de 8 a 14 palavras.',
          },
        ],
        checklist: [
          'Definir a duração alvo e teto de palavras do roteiro',
          'Gerar o roteiro em 4 blocos cronometrados no Muse',
          'Ler em voz alta com cronômetro validando o tempo real',
        ],
      },
      {
        id: 'm5-a3',
        globalNumber: 16,
        moduleId: 5,
        lessonNumber: 3,
        title: 'Storytelling prático para vídeos sem aparição ou com narração',
        platform: 'Geral',
        skills: ['roteiro', 'muse'],
        durationMinutes: 16,
        objective:
          'Transformar tutoriais secos e listas frias em pequenas histórias envolventes usando conflito, tentativa e descoberta.',
        description:
          'Mesmo conteúdos técnicos ou de utilidades domésticas ficam muito mais memoráveis quando seguem uma narrativa com situação real, obstáculo e virada prática. Aprenda a pedir storytelling enxuto ao Muse.',
        whatYouWillLearn: [
          'Os 3 elementos do micro-storytelling: Personagem/Situação → Atrito → Resolução',
          'Como usar histórias cotidianas sem inventar casos falsos ou exagerados',
          'Como criar transição fluida entre narrativa e explicação didática',
          'Como manter ritmo visual enquanto conta uma mini-história em 45 segundos',
        ],
        stepByStep: [
          {
            title: 'Escolha uma situação verossímil do dia a dia',
            detail:
              'Parta de um problema concreto que qualquer espectador do nicho já viveu (ex.: tentar gravar um vídeo com áudio estourado ou organizar armário estreito).',
          },
          {
            title: 'Peça ao Muse o arco Problema → Teste → Aprendizado',
            detail:
              'Instrua o Muse a estruturar o roteiro como relato prático em 3 cenas, evitando dramatização exagerada.',
          },
          {
            title: 'Corte detalhes irrelevantes da história',
            detail:
              'Em vídeo curto, cada frase da história precisa avançar para o aprendizado central.',
          },
        ],
        musePrompt: `Transforme o tema "[TEMA PRÁTICO]" em um roteiro de 45 segundos no formato micro-storytelling realista (sem inventar depoimentos nem exageros).
Estruture em:
1) Cena inicial (0-4s): uma situação cotidiana reconhecível ligada ao problema;
2) O atrito (4-16s): o que geralmente dá errado na tentativa comum;
3) A virada técnica (16-36s): o ajuste simples que resolve na prática, explicado em 2 pontos claros;
4) Conclusão (36-45s): lição objetiva que o espectador pode testar hoje.
Entregue fala + descrição visual cena a cena.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Explicando por que cabos embolados atrás da mesa estragam rápido e como organizar em 3 minutos.',
          outputSnippet:
            'Cena inicial: Cabo do carregador dobrado na ponta perto da tomada. Atrito: "Todo mundo só empurra os fios atrás da mesa até o conector quebrar..."',
        },
        commonMistakes: [
          {
            mistake: 'Inventar histórias milagrosas irreais para chamar atenção',
            howToAvoid:
              'Use situações cotidianas reais e verificáveis; credibilidade constrói retenção recorrente.',
          },
          {
            mistake: 'Demorar 30 segundos só contando o problema e correr nos últimos 5 segundos para dar a solução',
            howToAvoid:
              'Dedique pelo menos metade do vídeo à solução prática e demonstração.',
          },
        ],
        checklist: [
          'Escolher um tema didático para recontar como micro-história',
          'Gerar o roteiro em 4 cenas narrativas no Muse',
          'Confirmar que a solução ocupa metade ou mais do tempo total',
        ],
      },
      {
        id: 'm5-a4',
        globalNumber: 17,
        moduleId: 5,
        lessonNumber: 4,
        title: 'Chamadas para ação (CTAs) naturais e variações de roteiro no Muse',
        platform: 'Geral',
        skills: ['roteiro', 'muse'],
        durationMinutes: 14,
        objective:
          'Escrever CTAs específicos por objetivo (salvar, comentar, assistir parte 2, conferir link) e gerar 3 variações de um mesmo roteiro para testes.',
        description:
          'Pedir "curte, comenta, compartilha e me segue" tudo junto cansa o espectador e reduz a ação. Aqui você aprende a escolher 1 CTA alinhado ao formato e multiplicar bons roteiros em variações testáveis.',
        whatYouWillLearn: [
          'Regra do 1 CTA por peça: combinar objetivo do vídeo com o pedido final',
          'CTAs naturais para salvamento, comentário qualificado e direcionamento para bio/link',
          'Como gerar 3 variações de ângulo do mesmo roteiro para testar retenção',
          'Como evitar CTAs agressivos que parecem spam',
        ],
        stepByStep: [
          {
            title: 'Defina a única ação desejada da peça',
            detail:
              'Tutorial denso pede "Salve para consultar depois"; comparativo pede "Comente qual você prefere"; produto pede "O link está organizado na bio com aviso de afiliado".',
          },
          {
            title: 'Peça ao Muse 3 variações de fechamento',
            detail:
              'Teste qual fechamento soa mais integrado à última frase do roteiro sem quebra brusca.',
          },
          {
            title: 'Gere versões A/B do roteiro inteiro',
            detail:
              'Peça ao Muse para reescrever o mesmo conteúdo trocando apenas o hook e a ordem dos argumentos.',
          },
        ],
        musePrompt: `Abaixo está um roteiro já aprovado:
[COLE SEU ROTEIRO]

Objetivo principal desta postagem: [ex.: gerar salvamentos / estimular comentários úteis / direcionar para vídeo completo].

1) Crie 3 opções de CTA final com no máximo 10 palavras cada, integradas naturalmente à última frase (proibido pedir curtida+comentário+compartilhamento ao mesmo tempo);
2) Crie 1 variação B deste mesmo roteiro mantendo os fatos intactos, mas começando pelo resultado final antes dos passos.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Tutorial de backup de fotos escolhendo CTA de salvamento.',
          outputSnippet:
            'CTA selecionado: "Salve este vídeo para conferir o passo a passo quando trocar de aparelho."',
        },
        commonMistakes: [
          {
            mistake: 'Empilhar 4 pedidos diferentes no final de um vídeo de 30 segundos',
            howToAvoid:
              'Escolha exatamente 1 ação compatível com o valor entregue no vídeo.',
          },
          {
            mistake: 'Usar CTAs apelativos que violam políticas de engajamento artificial ("comente EU QUERO 10 vezes")',
            howToAvoid:
              'Estimule perguntas ou escolhas genuínas relacionadas ao conteúdo.',
          },
        ],
        checklist: [
          'Definir 1 único CTA para o seu próximo roteiro',
          'Gerar 3 opções de fechamento natural no Muse',
          'Criar 1 variação B do roteiro para futuro teste A/B',
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'Produção de conteúdo com o Muse',
    summary:
      'Execute o fluxo completo da ideia ao roteiro pronto para gravar ou montar, cobrindo vídeos curtos, carrosséis, reaproveitamento e controle de qualidade.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm6-a1',
        globalNumber: 18,
        moduleId: 6,
        lessonNumber: 1,
        title: 'Fluxo completo ponta a ponta: ideia → roteiro → pacote de produção',
        platform: 'Geral',
        skills: ['producao', 'muse'],
        durationMinutes: 18,
        objective:
          'Conectar todas as etapas dentro do Muse para sair de uma pauta bruta com roteiro, lista de cenas, áudio e texto pronto em uma única sessão.',
        description:
          'Hora de unir as peças. Você vai rodar uma esteira contínua em 4 prompts sequenciais dentro da mesma conversa para transformar uma única ideia em um kit de produção pronto para execução.',
        whatYouWillLearn: [
          'Como conduzir uma sessão completa de produção sem perder o fio da conversa',
          'Como gerar a lista exata de takes, capturas de tela ou imagens que você precisa separar',
          'Como montar a folha de produção ("shot list") gerada pelo Muse',
          'Como validar tempo total de gravação/montagem antes de abrir o editor',
        ],
        stepByStep: [
          {
            title: 'Abra uma conversa de produção semanal',
            detail:
              'No projeto do seu canal no Muse, crie uma conversa datada (ex.: "Lote Semana 01") com seu contexto de canal ativo.',
          },
          {
            title: 'Valide o ângulo antes da decupagem',
            detail:
              'Envie o tema e peça primeiro a promessa editorial em 2 linhas. Só avance após confirmar que o foco está claro.',
          },
          {
            title: 'Gere o Pacote de Produção completo',
            detail:
              'Rode o prompt abaixo para receber roteiro, lista de cenas/materiais (shot list), texto na tela e legenda.',
          },
          {
            title: 'Exporte para a pasta do episódio',
            detail:
              'Copie o resultado para um arquivo na subpasta "02-Roteiros" com o nome padronizado.',
          },
        ],
        musePrompt: `Vamos executar o fluxo completo de produção para o tema: "[TEMA APROVADO]".
Plataforma principal: [Instagram Reels / TikTok / YouTube Shorts].
Duração alvo: [40 segundos].

Entregue um Pacote de Produção organizado em:
1) Resumo editorial (qual dor/curiosidade resolve em 1 frase);
2) Roteiro decupado em tabela: Cena | Tempo | Texto falado | Texto na tela | O que mostrar (shot list objetiva);
3) Lista consolidada de materiais que preciso capturar ou gerar antes de editar;
4) Legenda pronta para publicação.`,
        practicalExample: {
          channelName: 'Cozinha de 10 Minutos',
          scenario:
            'Produzindo um episódio completo sobre "Como conservar folhas verdes frescas por mais dias".',
          outputSnippet:
            'Shot list gerada: Take 1 (pote com papel toalha), Take 2 (folhas secas vs. úmidas), Take 3 (fechamento hermético) — tudo pronto antes de ligar a câmera ou montar cenas.',
        },
        commonMistakes: [
          {
            mistake: 'Abrir o editor de vídeo sem saber quais imagens ou cenas precisa, travando no meio da montagem',
            howToAvoid:
              'Sempre gere a shot list no Muse e separe todas as mídias antes de começar a editar.',
          },
          {
            mistake: 'Mudar o tema no meio da conversa e misturar shot lists de vídeos diferentes',
            howToAvoid:
              'Conclua o pacote de 1 vídeo por bloco ou use cabeçalhos bem separados por episódio.',
          },
        ],
        checklist: [
          'Abrir conversa datada no projeto do canal no Muse',
          'Rodar o Pacote de Produção completo para 1 tema',
          'Salvar o arquivo de roteiro + shot list na pasta 02-Roteiros',
        ],
      },
      {
        id: 'm6-a2',
        globalNumber: 19,
        moduleId: 6,
        lessonNumber: 2,
        title: 'Produzindo vídeos curtos, carrosséis e posts estáticos com o Muse',
        platform: 'Geral',
        skills: ['producao', 'instagram'],
        durationMinutes: 16,
        objective:
          'Adaptar a entrega do Muse para criar não só roteiros de vídeo, mas também carrosséis didáticos e posts de imagem única.',
        description:
          'Canais sólidos combinam formatos dinâmicos (vídeo curto) com formatos salváveis (carrossel de slides). Aprenda a usar o Muse para escrever lâminas equilibradas com até 25 palavras por slide.',
        whatYouWillLearn: [
          'Diferença de densidade de texto entre roteiro falado e slide de carrossel',
          'Estrutura padrão de carrossel de 7 lâminas (Capa → Contexto → 4 Passos → Síntese/CTA)',
          'Como pedir ao Muse sugestões visuais e hierarquia de tamanho de texto por slide',
          'Como criar posts curtos de acompanhamento que geram discussão nos comentários',
        ],
        stepByStep: [
          {
            title: 'Escolha um tema com estrutura em lista ou passo a passo',
            detail:
              'Guias, comparações e checklists rendem excelentes carrosséis no Instagram e no TikTok (modo foto).',
          },
          {
            title: 'Peça ao Muse a divisão estrita por lâmina',
            detail:
              'Defina limite máximo de palavras por slide para evitar lâminas lotadas de texto ilegível no celular.',
          },
          {
            title: 'Revise a capa (Slide 1) e a transição do Slide 1 para o Slide 2',
            detail:
              'A capa precisa despertar interesse claro, e o slide 2 deve confirmar que vale deslizar até o final.',
          },
        ],
        musePrompt: `Crie um carrossel educativo de 7 slides sobre: "[TEMA]".
Regras rígidas de layout para leitura no celular:
- Slide 1 (Capa): Título principal com no máximo 7 palavras + subtítulo opcional de 4 palavras;
- Slides 2 a 6: Título curto (máx. 5 palavras) + corpo explicativo com no máximo 25 palavras por slide + indicação de ícone/imagem de apoio;
- Slide 7: Resumo em 1 frase + 1 CTA único para salvar ou comentar.

Inclua também a legenda do post para o Instagram.`,
        practicalExample: {
          channelName: 'Finanças sem Enrolação (Educacional)',
          scenario:
            'Carrossel "5 ajustes antes de fechar uma compra parcelada".',
          outputSnippet:
            'Slide 1: "5 checagens antes de parcelar qualquer compra" | Slide 2: "Confira o custo total: some todas as parcelas e compare com o valor à vista..." (19 palavras).',
        },
        commonMistakes: [
          {
            mistake: 'Colocar parágrafos de 80 palavras dentro de um único slide de carrossel',
            howToAvoid:
              'Respeite o teto de 20–25 palavras por lâmina; se precisar de mais texto, divida em mais um slide.',
          },
          {
            mistake: 'Deixar a última lâmina vazia só com "Obrigado por ler"',
            howToAvoid:
              'Use o último slide para sintetizar o aprendizado e dar um próximo passo claro.',
          },
        ],
        checklist: [
          'Gerar um roteiro de carrossel de 7 slides no Muse',
          'Conferir se cada slide respeita o limite de palavras para leitura móvel',
          'Revisar a transição entre a capa e o segundo slide',
        ],
      },
      {
        id: 'm6-a3',
        globalNumber: 20,
        moduleId: 6,
        lessonNumber: 3,
        title: 'Reaproveitamento multiplataforma inteligente (1 ideia → 4 peças)',
        platform: 'Geral',
        skills: ['producao', 'automacao'],
        durationMinutes: 15,
        objective:
          'Multiplicar uma única pesquisa no Muse em formatos específicos para Reels, TikTok, Shorts e Carrossel sem parecer repetição preguiçosa.',
        description:
          'Produzir do zero para cada rede consome energia demais. Aqui você aprende a partir de uma peça-mãe bem pesquisada e usar o Muse para adaptar ângulo, legenda, capa e duração para cada plataforma.',
        whatYouWillLearn: [
          'O conceito de "Átomo de Conteúdo" (1 ideia central → múltiplas expressões nativas)',
          'O que muda entre Reels, TikTok e YouTube Shorts na prática',
          'Como derivar um carrossel e um post de comunidade a partir do mesmo roteiro',
          'Por que evitar repostar vídeos com marca d’água de outra rede',
        ],
        stepByStep: [
          {
            title: 'Selecione 1 roteiro principal já validado',
            detail:
              'Pode ser o pacote de produção que você criou na aula 18.',
          },
          {
            title: 'Peça ao Muse a matriz de adaptação por plataforma',
            detail:
              'Solicite ajustes específicos: legenda buscável para TikTok, título curto de SEO para YouTube Shorts, legenda reflexiva para Instagram e resumo em slides.',
          },
          {
            title: 'Exporte a matriz de vídeo limpa antes das sobreposições nativas',
            detail:
              'Sempre salve uma versão sem adesivos ou marcas de aplicativo para adaptar corretamente em cada rede.',
          },
        ],
        musePrompt: `A partir deste roteiro base:
[COLE O ROTEIRO BASE]

Crie o kit de reaproveitamento multiplataforma respeitando a cultura de cada rede:
1) Instagram Reels: legenda de 2 parágrafos curtos + texto de capa (até 4 palavras);
2) TikTok: legenda curta orientada à busca interna + sugestão de pergunta para comentário fixado;
3) YouTube Shorts: título com até 55 caracteres focado em pesquisa + descrição curta de 3 linhas;
4) Carrossel resumido em 5 tópicos rápidos baseado no mesmo tema.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Derivando o roteiro de limpeza do moedor para as três redes + carrossel.',
          outputSnippet:
            'YouTube Shorts: "Como limpar moedor de café sem estragar as lâminas" (51 chars) | TikTok: "Você também lavava o moedor com água? Veja o jeito seguro..."',
        },
        commonMistakes: [
          {
            mistake: 'Baixar o vídeo com logo do TikTok e subir direto no Reels ou Shorts',
            howToAvoid:
              'Exporte a matriz limpa no editor e suba o arquivo original em cada plataforma.',
          },
          {
            mistake: 'Copiar a mesma legenda gigante cheia de hashtags do Instagram direto para o YouTube',
            howToAvoid:
              'Use o prompt de derivação para adequar título e descrição ao comportamento de busca de cada rede.',
          },
        ],
        checklist: [
          'Rodar o kit de reaproveitamento para 1 roteiro base no Muse',
          'Conferir limite de caracteres do título de Shorts (até 55–60 caracteres)',
          'Organizar as versões por plataforma na pasta do episódio',
        ],
      },
      {
        id: 'm6-a4',
        globalNumber: 21,
        moduleId: 6,
        lessonNumber: 4,
        title: 'Revisão editorial e controle de qualidade usando o Muse como auditor',
        platform: 'Geral',
        skills: ['producao', 'muse'],
        durationMinutes: 14,
        objective:
          'Usar um segundo prompt no Muse para auditar clareza, precisão factual, direitos autorais e aderência às políticas antes de gravar.',
        description:
          'Antes de gastar tempo gravando ou editando, passe o roteiro por um filtro crítico. Configuramos o Muse como revisor rigoroso para apontar furos lógicos, frases confusas e possíveis riscos às diretrizes das plataformas.',
        whatYouWillLearn: [
          'Como usar o Muse como "advogado do diabo" para encontrar pontos fracos no roteiro',
          'Checklist automático de conformidade: promessas irreais, spam, alegações médicas/financeiras sensíveis',
          'Como revisar direitos autorais de músicas, trechos e imagens de apoio',
          'Como aplicar correções rápidas sem perder a naturalidade do texto',
        ],
        stepByStep: [
          {
            title: 'Abra uma revisão limpa com o roteiro finalizado',
            detail:
              'Cole o roteiro, a legenda e o título que você pretende publicar.',
          },
          {
            title: 'Rode o prompt de Auditoria de Qualidade e Políticas',
            detail:
              'Peça para o Muse listar exatamente o que pode soar confuso, exagerado ou fora das boas práticas das plataformas.',
          },
          {
            title: 'Aplique o ajuste final e valide fatos externos',
            detail:
              'Verifique pessoalmente qualquer número, preço ou regra citada antes de marcar o roteiro como aprovado para produção.',
          },
        ],
        musePrompt: `Atue como auditor rigoroso de qualidade editorial e políticas de plataforma (Instagram, TikTok e YouTube).
Analise o material abaixo antes da produção:
[COLE TÍTULO + ROTEIRO + LEGENDA]

Responda objetivamente aos 4 pontos:
1) Clareza: existe alguma frase longa, ambígua ou difícil de entender em 1ª audição?
2) Ritmo: há algum trecho parado que possa ser encurtado em 20%?
3) Conformidade e ética: há alguma promessa exagerada, clickbait enganoso ou termo que possa gerar restrição?
4) Versão revisada: reescreva aplicando apenas as melhorias necessárias.`,
        practicalExample: {
          channelName: 'Finanças sem Enrolação (Educacional)',
          scenario:
            'Auditando um roteiro que tinha uma frase ambígua parecendo garantia de retorno financeiro.',
          outputSnippet:
            'Alerta do auditor: Trocar "isso garante que você vai economizar R$ 500" por "no exemplo simulado, revisar esses três gastos reduziu a fatura mensal".',
        },
        commonMistakes: [
          {
            mistake: 'Pular a etapa de revisão na pressa de publicar todos os dias',
            howToAvoid:
              'Dois minutos de auditoria evitam retrabalho de editar o vídeo errado ou sofrer queda de confiança.',
          },
          {
            mistake: 'Usar trechos longos de filmes, músicas protegidas ou fotos sem licença em vídeos monetizados',
            howToAvoid:
              'Prefira bibliotecas livres de direitos, áudios nativos autorizados ou gravações próprias.',
          },
        ],
        checklist: [
          'Submeter 1 roteiro completo ao prompt de auditoria no Muse',
          'Corrigir frases confusas ou exageradas apontadas',
          'Confirmar licenciamento seguro de trilhas e imagens que serão usadas',
        ],
      },
    ],
  },
  {
    id: 7,
    title: 'Voz, edição, legendas e capas',
    summary:
      'Transforme roteiros aprovados em vídeos agradáveis de assistir: narração limpa, ritmo de corte, legendas acessíveis e capas honestas que geram cliques.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm7-a1',
        globalNumber: 22,
        moduleId: 7,
        lessonNumber: 1,
        title: 'Preparando roteiros para narração natural (voz humana ou IA)',
        platform: 'Geral',
        skills: ['producao', 'roteiro'],
        durationMinutes: 15,
        objective:
          'Formatar o texto no Muse com pausas, pontuação e ênfases que deixam a locução fluida, seja gravando sua voz ou usando voz sintética.',
        description:
          'Um texto bom para leitura silenciosa muitas vezes trava na boca ou soa mecânico em voz sintética. Aprenda a pedir ao Muse a "versão de locução" com marcações de respiração e pronúncia.',
        whatYouWillLearn: [
          'Como adaptar siglas, números e termos em inglês para pronúncia correta em português',
          'Uso estratégico de vírgulas, pontos finais e quebras de linha para controlar velocidade',
          'Dicas de gravação limpa caso use sua própria voz no celular (ambiente, distância e corte)',
          'Critérios para escolher timbres naturais se optar por narração com IA',
        ],
        stepByStep: [
          {
            title: 'Pegue o roteiro aprovado da etapa anterior',
            detail:
              'Separe apenas a coluna de texto falado.',
          },
          {
            title: 'Peça ao Muse a adaptação fonética e rítmica',
            detail:
              'Use o prompt desta aula para converter números (ex.: "3x" → "três vezes"), ajustar pausas e marcar palavras que pedem ênfase.',
          },
          {
            title: 'Grave ou gere o áudio em bloco único e revise fones no ouvido',
            detail:
              'Ouça o áudio completo de olhos fechados para confirmar se o ritmo transmite clareza sem atropelo.',
          },
        ],
        musePrompt: `Converta o roteiro abaixo em um Texto de Locução pronto para narração em português brasileiro:
[COLE A FALA DO ROTEIRO]

Regras:
1) Escreva números e símbolos por extenso quando melhorar a leitura ("R$ 50" -> "cinquenta reais", "2x" -> "duas vezes");
2) Use quebras de linha para indicar pausas curtas de respiração;
3) Sublinhe em MAIÚSCULAS apenas 1 palavra-chave por frase onde a voz deve dar ênfase natural;
4) Adapte termos estrangeiros difíceis caso necessário sem perder o sentido.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Preparando roteiro com termos como "Wi-Fi 6" e "2FA" para locução fluida.',
          outputSnippet:
            '"Ative a verificação em DUAS etapas hoje mesmo. / Sem ela, apenas a sua senha protege a conta..."',
        },
        commonMistakes: [
          {
            mistake: 'Deixar abreviações como "etc.", "aprox." ou "ex." no texto enviado para locução',
            howToAvoid:
              'Converta todas as abreviações antes de gravar ou sintetizar o áudio.',
          },
          {
            mistake: 'Falar em tom monótono sem variar ritmo entre o hook e a explicação',
            howToAvoid:
              'Marque as palavras de ênfase no texto e faça pausas breves nas viradas de ideia.',
          },
        ],
        checklist: [
          'Converter 1 roteiro em Texto de Locução no Muse',
          'Substituir abreviações e números para leitura natural',
          'Gravar ou gerar o áudio e ouvir de ponta a ponta antes de editar',
        ],
      },
      {
        id: 'm7-a2',
        globalNumber: 23,
        moduleId: 7,
        lessonNumber: 2,
        title: 'Edição e ritmo visual: cortes, respiros e sincronia com áudio',
        platform: 'Geral',
        skills: ['producao'],
        durationMinutes: 17,
        objective:
          'Aplicar regras simples de montagem e nivelamento de som para manter o espectador engajado sem poluição visual.',
        description:
          'Você não precisa de efeitos complexos de cinema para editar bem. O segredo da boa edição para redes sociais é eliminar silêncios mortos, trocar o estímulo visual no tempo certo e manter a voz sempre nítida acima da trilha.',
        whatYouWillLearn: [
          'Corte seco (jump cut) e eliminação de pausas vazias no áudio',
          'Regra da variação visual a cada 2,5 a 4 segundos em vídeos curtos',
          'Nivelamento seguro de áudio (voz em destaque, trilha instrumental discreta)',
          'Como usar o Muse para gerar um roteiro de marcação de cortes e B-rolls',
        ],
        stepByStep: [
          {
            title: 'Limpe a faixa de voz primeiro',
            detail:
              'Importe o áudio, corte respirações longas e espaços silenciosos no início e no fim das frases antes de encaixar imagens.',
          },
          {
            title: 'Insira os planos principais e B-rolls nos pontos marcados',
            detail:
              'Alterne entre enquadramentos próximos, capturas de tela ou imagens de apoio exatamente quando muda o argumento da frase.',
          },
          {
            title: 'Equilibre trilha e efeitos sonoros com moderação',
            detail:
              'Mantenha a música de fundo bem baixa (apenas preenchendo o ambiente) para nunca competir com a compreensão da fala.',
          },
        ],
        musePrompt: `Atue como assistente de edição de vídeo.
Vou editar um vídeo curto com a locução abaixo (duração estimada de 35–45 segundos):
[COLE O TEXTO DE LOCUÇÃO]

Gere um Mapa de Edição detalhando:
1) Em quais palavras exatas devo aplicar troca de cena ou zoom sutil (a cada 3–4 segundos);
2) Onde inserir B-roll explicativo ou texto grande de apoio;
3) Qual clima de trilha instrumental combina melhor (ex.: batida lo-fi leve, pulso eletrônico suave) e onde baixar o volume para dar destaque a uma pausa dramática.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Editando demonstração de organizador modular em 38 segundos.',
          outputSnippet:
            '00:00–00:03 Plano aberto da gaveta bagunçada | 00:03,5 Corte para close encaixando a primeira divisória (zoom leve 105%) | Trilha baixa -22dB.',
        },
        commonMistakes: [
          {
            mistake: 'Deixar a música tão alta que abafa a narração no alto-falante do celular',
            howToAvoid:
              'Teste sempre o vídeo exportado no alto-falante comum do telefone, não só com fones de estúdio.',
          },
          {
            mistake: 'Encher toda troca de cena com transições giratórias e sons altos cansativos',
            howToAvoid:
              'Use corte seco na maioria das trocas e reserve efeitos sonoros sutis apenas para viradas de tópico.',
          },
        ],
        checklist: [
          'Gerar o Mapa de Edição no Muse para um áudio pronto',
          'Eliminar silêncios mortos na linha do tempo',
          'Testar a nitidez da voz no alto-falante do celular',
        ],
      },
      {
        id: 'm7-a3',
        globalNumber: 24,
        moduleId: 7,
        lessonNumber: 3,
        title: 'Legendas legíveis, acessibilidade e áreas seguras das redes',
        platform: 'Geral',
        skills: ['producao', 'instagram', 'tiktok', 'youtube'],
        durationMinutes: 14,
        objective:
          'Configurar legendas nítidas, revisadas em português e posicionadas fora dos botões de interface do Instagram, TikTok e Shorts.',
        description:
          'Grande parte do público assiste inicialmente sem som ou depende de legendas por acessibilidade. Um bloco bem desenhado retém atenção; um bloco escondido atrás da barra de descrição destrói a experiência.',
        whatYouWillLearn: [
          'Por que legendas de 2 a 4 palavras por bloco aumentam a velocidade de leitura',
          'Mapeamento das áreas seguras (onde ficam botões laterais, foto de perfil e legenda do post)',
          'Como usar o Muse para corrigir transcrições automáticas com erros de acentuação',
          'Contraste tipográfico correto (texto claro com contorno/fundo escuro discreto)',
        ],
        stepByStep: [
          {
            title: 'Gere a legenda automática no editor e revise 100%',
            detail:
              'Nunca publique transcrição automática sem revisar nomes próprios, termos técnicos e concordância.',
          },
          {
            title: 'Padronize fonte sem serifa, tamanho e contraste',
            detail:
              'Use fonte legível em negrito, cor branca ou amarelo suave com sombra ou caixa semitransparente para não sumir sobre fundos claros.',
          },
          {
            title: 'Posicione na zona central-inferior segura',
            detail:
              'Mantenha textos acima dos últimos 25% da tela vertical e longe dos 15% da borda direita (onde ficam curtida, comentário e salvar).',
          },
        ],
        musePrompt: `Corrija e quebre em blocos de legenda dinâmica o texto transcrito abaixo (há possíveis erros de transcrição automática):
[COLE A TRANSCRIÇÃO BRUTA]

Regras:
1) Corrija ortografia, acentuação e termos técnicos;
2) Quebre em linhas curtas de 2 a 4 palavras por bloco para exibição dinâmica na tela sem tampar o vídeo;
3) Marque entre asteriscos *a palavra* que merece cor de destaque em cada bloco importante.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Corrigindo transcrição automática que escreveu "moedor de fé" em vez de "moedor de café".',
          outputSnippet:
            'Bloco 1: "Nunca lave" | Bloco 2: "as *lâminas*" | Bloco 3: "com água corrente."',
        },
        commonMistakes: [
          {
            mistake: 'Colocar a legenda no rodapé da tela bem atrás da descrição do TikTok/Reels',
            howToAvoid:
              'Use um gabarito de área segura no editor antes de exportar qualquer vídeo vertical.',
          },
          {
            mistake: 'Publicar legenda automática com erros grotescos de português que tiram credibilidade',
            howToAvoid:
              'Passe o texto rápido pelo Muse ou revise linha a linha em 60 segundos.',
          },
        ],
        checklist: [
          'Quebrar um roteiro em blocos curtos de legenda com o Muse',
          'Verificar contraste de leitura em fundos claros e escuros',
          'Conferir posição dentro da área segura 9:16',
        ],
      },
      {
        id: 'm7-a4',
        globalNumber: 25,
        moduleId: 7,
        lessonNumber: 4,
        title: 'Capas, thumbnails e títulos clicáveis sem clickbait enganoso',
        platform: 'Geral',
        skills: ['producao', 'youtube', 'instagram'],
        durationMinutes: 15,
        objective:
          'Criar combinações de imagem de capa e título curto que despertam curiosidade legítima e facilitam a navegação no perfil.',
        description:
          'Quando alguém entra no seu perfil ou vê seu vídeo na busca, a capa e o título decidem o clique. Aprenda a usar o Muse para gerar variações de título de capa com 3 a 5 palavras e conceito visual limpo.',
        whatYouWillLearn: [
          'A regra da complementaridade: a capa mostra o impacto visual, o título completa a promessa',
          'Por que menos texto na capa gera mais leitura no feed miniatura',
          'Diferença entre curiosidade legítima e clickbait que derruba retenção',
          'Como manter identidade visual padronizada na grade do perfil',
        ],
        stepByStep: [
          {
            title: 'Defina o foco visual único da capa',
            detail:
              'Escolha 1 elemento principal (objeto, expressão ou comparação Antes/Depois) sobre fundo contrastante e limpo.',
          },
          {
            title: 'Peça ao Muse 5 títulos curtos de capa + 5 títulos de vídeo',
            detail:
              'Limite o texto da imagem a 2–4 palavras em fonte grande legível mesmo em miniatura.',
          },
          {
            title: 'Faça o teste da miniatura em 15%',
            detail:
              'Afaste ou reduza a imagem na tela até ficar do tamanho de um ícone de celular; se não der para ler na hora, simplifique.',
          },
        ],
        musePrompt: `Para o vídeo sobre "[TEMA DO VÍDEO]", crie:
1) 5 opções de texto curto para CAPA/THUMBNAIL (máximo de 4 palavras, alto impacto visual, sem mentiras ou exageros);
2) 5 opções de TÍTULO complementar para YouTube/busca (45 a 60 caracteres) que não repitam exatamente o mesmo texto da capa;
3) Descrição da composição visual ideal da capa (sujeito, fundo, cor de destaque e enquadramento).`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Capa e título para vídeo sobre economia de bateria em smartphones.',
          outputSnippet:
            'Texto na capa: "3 ajustes de bateria" | Título complementar: "O que realmente consome bateria em segundo plano no celular" | Visual: Ícone de bateria em 18% ao lado de 3 chaves de ajuste.',
        },
        commonMistakes: [
          {
            mistake: 'Encher a thumbnail com 15 palavras em fonte fina que ninguém lê no celular',
            howToAvoid:
              'Use no máximo 4 palavras na capa e deixe os detalhes para o título.',
          },
          {
            mistake: 'Colocar setas vermelhas falsas ou afirmações impossíveis para forçar cliques',
            howToAvoid:
              'Cliques enganosos geram saída nos primeiros 5 segundos e prejudicam a entrega do canal.',
          },
        ],
        checklist: [
          'Gerar 5 pares de capa + título no Muse para um episódio',
          'Validar que o texto da capa tem no máximo 4 palavras',
          'Testar legibilidade visual reduzindo a capa no tamanho do feed',
        ],
      },
    ],
  },
  {
    id: 8,
    title: 'Instagram automatizado com o Muse',
    summary:
      'Estruture seu Instagram com bio estratégica, Reels de alcance, carrosséis e Stories com apoio do Muse — mantendo rotina semanal consistente e ética.',
    platformFocus: 'Instagram',
    lessons: [
      {
        id: 'm8-a1',
        globalNumber: 26,
        moduleId: 8,
        lessonNumber: 1,
        title: 'Perfil, nome buscável, bio e destaques estruturados com o Muse',
        platform: 'Instagram',
        skills: ['instagram', 'muse'],
        durationMinutes: 14,
        objective:
          'Otimizar todos os campos do perfil no Instagram para transformar visitantes ocasionais em seguidores alinhados ao tema.',
        description:
          'Antes de impulsionar sua rotina de Reels e carrosséis, sua vitrine precisa comunicar em 3 segundos o que você publica, para quem e onde encontrar seus melhores materiais ou links.',
        whatYouWillLearn: [
          'Como usar o campo "Nome" do Instagram com palavra-chave de busca do nicho',
          'Fórmula de bio em 3 linhas: Promessa editorial + Frequência/Prova real + Chamada de link transparente',
          'Como organizar os 3 ou 4 destaques essenciais para quem chega agora',
          'Boas práticas para links na bio (incluindo aviso claro quando houver links de afiliado)',
        ],
        stepByStep: [
          {
            title: 'Defina a palavra-chave principal do seu campo Nome',
            detail:
              'Além do nome do canal, inclua um termo claro que as pessoas digitam na lupa (ex.: "Radar Casa | Organização & Achadinhos").',
          },
          {
            title: 'Gere 3 variações de bio no Muse (máx. 150 caracteres)',
            detail:
              'Garanta que nenhuma promessa financeira garantida apareça na bio e que o foco esteja no valor prático entregue.',
          },
          {
            title: 'Monte a sequência de 3 destaques iniciais',
            detail:
              'Sugestão: "Comece aqui", "Melhores guias" e "Links úteis" (deixando claro quando algum link for comissionado).',
          },
        ],
        musePrompt: `Atue como consultor de posicionamento para Instagram.
Canal: [NOME DO CANAL]
Nicho: [NICHO]
Público: [PÚBLICO]
O que publico: [Reels e carrosséis sobre...]
Possui links de afiliado na bio? [Sim / Não]

Crie:
1) 3 opções de campo "Nome" otimizadas para a busca do Instagram (até 30 caracteres);
2) 3 opções de Bio em até 145 caracteres cada, com 3 linhas limpas e CTA transparente (sem promessas de renda garantida);
3) Roteiro de 3 telas para o destaque "Comece aqui".`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Estruturando perfil novo no Instagram antes das primeiras postagens.',
          outputSnippet:
            'Nome: Radar Casa | Dicas & Organização | Bio: "Soluções simples para apartamentos pequenos / Reels e guias práticos toda semana / Achadinhos testados e links comissionados abaixo:"',
        },
        commonMistakes: [
          {
            mistake: 'Deixar a bio vaga com frases genéricas tipo "Compartilhando um pouco de tudo"',
            howToAvoid:
              'Seja específico sobre o tema principal e o tipo de conteúdo que quem seguir vai receber.',
          },
          {
            mistake: 'Encher o perfil com 12 destaques desatualizados sem capa organizada',
            howToAvoid:
              'Mantenha de 3 a 5 destaques ativos e bem nomeados.',
          },
        ],
        checklist: [
          'Gerar opções de Nome e Bio no Muse respeitando 145 caracteres',
          'Aplicar a bio e o campo Nome no perfil do Instagram',
          'Planejar os 3 destaques introdutórios com roteiro definido',
        ],
      },
      {
        id: 'm8-a2',
        globalNumber: 27,
        moduleId: 8,
        lessonNumber: 2,
        title: 'Reels automatizados com o Muse: roteiros de descoberta e legenda SEO',
        platform: 'Instagram',
        skills: ['instagram', 'roteiro', 'muse'],
        durationMinutes: 16,
        objective:
          'Produzir Reels desenhados especificamente para o comportamento de compartilhamento e busca do Instagram.',
        description:
          'No Instagram, envios por direct (compartilhamentos) e salvamentos têm peso enorme na distribuição orgânica. Aprenda a configurar o Muse para criar Reels pensados para serem enviados para um amigo ou salvos.',
        whatYouWillLearn: [
          'Temas que incentivam compartilhamento natural por mensagem direta',
          'Duração recomendada por tipo de Reels (15–30s dinâmico vs. 40–60s explicativo)',
          'Como escrever legendas buscáveis no Instagram sem depender de 30 hashtags',
          'Como configurar capa de Reels para manter a grade harmônica',
        ],
        stepByStep: [
          {
            title: 'Escolha um ângulo de identificação ou utilidade imediata',
            detail:
              'Antes de roteirizar, pergunte: "Para quem alguém mandaria este Reels no direct?"',
          },
          {
            title: 'Gere o Reels no Muse com capa e legenda SEO',
            detail:
              'Use o prompt desta aula para receber roteiro, texto de capa centralizado na área 4:5 do grid e legenda com termos-chave naturais.',
          },
          {
            title: 'Revise Alt Text e tags de tópico antes de publicar',
            detail:
              'Preencha as configurações avançadas do Reels com texto alternativo claro e 3 a 5 hashtags estritamente ligadas ao tema.',
          },
        ],
        musePrompt: `Crie um pacote específico para Instagram Reels sobre: "[TEMA]".
Objetivo do Reels: [ser salvo como guia / ser enviado para alguém próximo].

Entregue:
1) Roteiro de 30–40s com hook nos 3s iniciais e foco em utilidade visual;
2) Texto curto centralizado para a capa do Reels (pensado para o recorte quadrado/4:5 do grid);
3) Legenda de 2 parágrafos usando palavras-chave pesquisáveis no Instagram + 4 hashtags específicas do nicho (sem hashtags genéricas como #viral ou #fyp);
4) Texto alternativo (Alt Text) objetivo de 1 frase descrevendo o conteúdo.`,
        practicalExample: {
          channelName: 'Cozinha de 10 Minutos',
          scenario:
            'Reels de marmita congelada sem perder textura.',
          outputSnippet:
            'Capa 4:5: "Marmita sem aguada" | Hashtags: #marmitafit #organizacaocozinha #cozinhapratica #dicasdecozinha',
        },
        commonMistakes: [
          {
            mistake: 'Usar blocos de 25 hashtags irrelevantes esperando alcance mágico',
            howToAvoid:
              'Prefira de 3 a 5 hashtags precisas e escreva palavras-chave claras dentro da própria legenda.',
          },
          {
            mistake: 'Colocar texto da capa muito perto das bordas e ele ficar cortado na grade do perfil',
            howToAvoid:
              'Centralize o título da capa dentro do quadrado central da tela vertical.',
          },
        ],
        checklist: [
          'Gerar 1 pacote completo de Reels (roteiro + capa + legenda + Alt Text) no Muse',
          'Validar que o título da capa cabe no recorte da grade do perfil',
          'Selecionar apenas 3 a 5 hashtags realmente ligadas ao assunto',
        ],
      },
      {
        id: 'm8-a3',
        globalNumber: 28,
        moduleId: 8,
        lessonNumber: 3,
        title: 'Carrosséis salváveis e sequências de Stories com apoio do Muse',
        platform: 'Instagram',
        skills: ['instagram', 'producao', 'muse'],
        durationMinutes: 17,
        objective:
          'Combinar carrosséis educativos de alto salvamento com sequências simples de Stories que fortalecem proximidade sem depender de exposição pessoal constante.',
        description:
          'Enquanto o Reels alcança pessoas novas, o carrossel e os Stories aprofundam o vínculo com quem já segue você. Veja como o Muse escreve carrosséis limpos e roteiros de 3 a 5 Stories com enquete ou caixa de perguntas.',
        whatYouWillLearn: [
          'Como escolher temas que rendem melhor em carrossel do que em vídeo rápido',
          'Sequência de 4 Stories sem aparecer: Contexto → Enquete simples → Bastidor/Dica → Link ou direcionamento',
          'Como usar figurinhas interativas com propósito real, sem poluição',
          'Como evitar spam de Stories excessivos que derrubam retenção',
        ],
        stepByStep: [
          {
            title: 'Produza o carrossel em lote com o Muse',
            detail:
              'Peça 7 a 8 lâminas focadas em checklist, comparativo ou passo a passo.',
          },
          {
            title: 'Crie uma mini-sequência de 4 Stories para acompanhar o post',
            detail:
              'Em vez de apenas clicar em "compartilhar no Story", poste uma pergunta sobre o tema antes e depois mostre o carrossel como resposta.',
          },
          {
            title: 'Mantenha ritmo visual limpo nos Stories',
            detail:
              'Use fundos escuros ou neutros com 1 bloco curto de texto e no máximo 1 figurinha interativa por tela.',
          },
        ],
        musePrompt: `Quero combinar 1 carrossel e 1 sequência de Stories no Instagram sobre: "[TEMA]".
1) Escreva o texto de 7 slides de carrossel (máx. 22 palavras por slide) em formato de guia prático;
2) Crie uma sequência de 4 telas de Stories sem precisar mostrar meu rosto (usando fotos de apoio, fundo neutro ou captura de tela):
   - Story 1: Pergunta com enquete de 2 opções sobre uma dúvida comum do tema;
   - Story 2: Explicação rápida em 2 frases;
   - Story 3: Dica extra ou erro comum;
   - Story 4: Convite para ver o carrossel recém-publicado ou abrir link (se houver, avisando claramente).`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Carrossel de organização de banheiro pequeno + sequência de Stories no mesmo dia.',
          outputSnippet:
            'Story 1 (Enquete): "Sua bancada do banheiro vive lotada de frascos? [Sim, todo dia / Consigo manter vazia]" -> Story 4 convida para o guia completo no feed.',
        },
        commonMistakes: [
          {
            mistake: 'Apenas repostar a capa do post no Story sem contexto nenhum',
            howToAvoid:
              'Use 1 ou 2 Stories de contexto/enquete para gerar curiosidade antes de apontar para o post.',
          },
          {
            mistake: 'Postar 20 Stories seguidos de texto minúsculo impossível de ler antes do tempo passar',
            howToAvoid:
              'Faça sequências curtas de 3 a 5 Stories com texto direto e legível.',
          },
        ],
        checklist: [
          'Gerar texto de carrossel + sequência de 4 Stories no Muse',
          'Incluir uma enquete genuína no Story 1',
          'Garantir que cada Story tenha no máximo 2 frases curtas',
        ],
      },
      {
        id: 'm8-a4',
        globalNumber: 29,
        moduleId: 8,
        lessonNumber: 4,
        title: 'Rotina semanal de publicação e boas práticas no Instagram',
        platform: 'Instagram',
        skills: ['instagram', 'automacao'],
        durationMinutes: 13,
        objective:
          'Definir uma cadência semanal sustentável no Instagram, usar agendamento oficial com segurança e respeitar todas as diretrizes da plataforma.',
        description:
          'Publicar 3 vezes por dia durante uma semana e sumir por um mês prejudica mais do que postar 3 ou 4 vezes toda semana com qualidade. Fechamos o módulo com uma rotina realista e limpa.',
        whatYouWillLearn: [
          'Cadências sustentáveis para quem trabalha solo (3x/semana vs. 5x/semana)',
          'Como alternar Reels, Carrosséis e Stories na grade semanal',
          'Agendamento oficial pelo Meta Business Suite / aplicativo nativo',
          'Regras contra spam, automação abusiva de comentários/DMs e direitos autorais no áudio',
        ],
        stepByStep: [
          {
            title: 'Escolha sua cadência realista de 4 semanas',
            detail:
              'Exemplo equilibrado: Segunda (Reels), Quarta (Carrossel), Sexta (Reels) + Stories em 3 dias da semana.',
          },
          {
            title: 'Peça ao Muse o cronograma fixo com distribuição de pilares',
            detail:
              'Garanta que não saiam três conteúdos idênticos na mesma semana.',
          },
          {
            title: 'Agende pelas ferramentas oficiais do Instagram/Meta',
            detail:
              'Evite ferramentas terceiras não autorizadas que pedem sua senha e podem violar os termos de uso.',
          },
        ],
        musePrompt: `Monte uma rotina semanal realista para o meu Instagram considerando que tenho [X horas por semana] disponíveis para produzir.
Defina:
1) Quantos Reels, Carrosséis e sequências de Stories publicar por semana (entre 3 e 5 publicações no feed);
2) Como distribuir os pilares do canal nos dias da semana;
3) Um bloco de horário semanal para criar tudo em lote no Muse + agendar pelo Meta Business Suite;
4) Lembrete de 4 boas práticas para evitar spam ou restrições na conta.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Criador com 4 horas livres no fim de semana estruturando semana de 3 posts no feed.',
          outputSnippet:
            'Sábado (2h): Muse + edição dos 2 Reels e 1 Carrossel | Domingo (30m): Agendamento oficial no Meta Business Suite para Seg, Qua e Sex às 18h30.',
        },
        commonMistakes: [
          {
            mistake: 'Conectar a conta em robôs não oficiais de curtidas, seguidores ou DMs em massa',
            howToAvoid:
              'Use apenas agendamento oficial e ferramentas aprovadas dentro das políticas da Meta.',
          },
          {
            mistake: 'Mudar a meta toda semana quando falta tempo',
            howToAvoid:
              'Comece com uma meta conservadora que você consiga cumprir mesmo em semanas corridas.',
          },
        ],
        checklist: [
          'Definir sua cadência semanal realista para o Instagram',
          'Gerar o cronograma de distribuição de formatos no Muse',
          'Configurar acesso ao Meta Business Suite ou agendamento nativo',
        ],
      },
    ],
  },
];
