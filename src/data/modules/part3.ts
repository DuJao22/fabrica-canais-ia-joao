import { CourseModule } from '../../types/course';

export const MODULES_PART_3: CourseModule[] = [
  {
    id: 9,
    title: 'TikTok automatizado com o Muse',
    summary:
      'Configure seu perfil de TikTok, explore formatos nativos com o Muse e estabeleça uma rotina disciplinada de testes e séries.',
    platformFocus: 'TikTok',
    lessons: [
      {
        id: 'm9-a1',
        globalNumber: 30,
        moduleId: 9,
        lessonNumber: 1,
        title: 'Perfil, posicionamento e playlists organizadas no TikTok',
        platform: 'TikTok',
        skills: ['tiktok', 'muse'],
        durationMinutes: 13,
        objective:
          'Estruturar a bio, foto, nome de exibição e playlists do TikTok para receber tráfego do feed Para Você com clareza.',
        description:
          'No TikTok, a descoberta acontece vídeo por vídeo, mas quem gosta de um vídeo visita seu perfil para ver outros parecidos. Organizamos a vitrine, bio enxuta e séries numeradas em playlists.',
        whatYouWillLearn: [
          'Diferença entre conta pessoal e comercial no TikTok (e escolha de biblioteca de áudio)',
          'Bio de até 80 caracteres focada em clareza imediata',
          'Como organizar playlists por pilar editorial para aumentar visualizações em sequência',
          'Regras básicas para links externos na bio conforme requisitos vigentes da conta',
        ],
        stepByStep: [
          {
            title: 'Revise nome, @usuario e foto nítida',
            detail:
              'Use o mesmo nome visual do seu projeto nas outras redes para construir reconhecimento cruzado.',
          },
          {
            title: 'Gere uma bio objetiva dentro do limite curto de 80 caracteres',
            detail:
              'Diferente do Instagram, o espaço do TikTok é bem reduzido; cada palavra precisa trabalhar.',
          },
          {
            title: 'Planeje 2 ou 3 playlists temáticas no Muse',
            detail:
              'Exemplos: "Testes Práticos", "Comparativos" e "Guias de 30s". Assim novos visitantes maratonam seus episódios.',
          },
        ],
        musePrompt: `Atue como especialista em posicionamento de TikTok.
Canal: [NOME DO CANAL]
Tema central: [NICHO]

Crie:
1) 4 opções de Bio para o TikTok respeitando rigorosamente o limite máximo de 80 caracteres (contando espaços);
2) 3 nomes curtos de Playlists temáticas para agrupar meus vídeos em séries;
3) 3 recomendações de comportamento inicial na conta para manter foco editorial no meu nicho.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Configurando perfil enxuto no TikTok com foco em tutoriais rápidos.',
          outputSnippet:
            'Bio (71 chars): "Dicas simples de celular e apps sem complicação. Novos testes toda semana." | Playlists: "Bateria & Memória", "Funções Escondidas".',
        },
        commonMistakes: [
          {
            mistake: 'Postar vídeos de assuntos totalmente aleatórios no mesmo perfil esperando um deles estourar',
            howToAvoid:
              'Mantenha consistência temática para que o sistema e o público saibam o que esperar de você.',
          },
          {
            mistake: 'Usar conta comercial e depois tentar usar áudios licenciados restritos sem checar direitos',
            howToAvoid:
              'Entenda os limites da conta comercial vs. pessoal e utilize áudios liberados na biblioteca da plataforma.',
          },
        ],
        checklist: [
          'Gerar opções de bio de até 80 caracteres no Muse',
          'Definir 2 a 3 nomes de playlists para suas séries',
          'Conferir tipo de conta e regras de áudio antes de subir os primeiros vídeos',
        ],
      },
      {
        id: 'm9-a2',
        globalNumber: 31,
        moduleId: 9,
        lessonNumber: 2,
        title: 'Formatos nativos, séries e adaptação de tendências com o Muse',
        platform: 'TikTok',
        skills: ['tiktok', 'roteiro', 'muse'],
        durationMinutes: 16,
        objective:
          'Criar roteiros em formato de série (Parte 1, Episódio #04) e adaptar formatos em alta para o seu nicho sem perder autenticidade.',
        description:
          'O TikTok favorece formatos reconhecíveis: séries numeradas, modo foto (carrossel nativo), telas divididas explicativas e respostas diretas a comentários em vídeo. Veja como o Muse estrutura todos eles.',
        whatYouWillLearn: [
          'Por que séries numeradas criam hábito de retorno no TikTok',
          'Como adaptar uma tendência de formato sem copiar conteúdo ou perder identidade',
          'Uso do formato "Responder comentário com vídeo" para gerar novas pautas reais',
          'Como estruturar modo foto (carrossel do TikTok) com textos ainda mais curtos',
        ],
        stepByStep: [
          {
            title: 'Defina 1 série recorrente carro-chefe',
            detail:
              'Ex.: "Testando 1 função por dia" ou "Comparando opções baratas vs. caras".',
          },
          {
            title: 'Peça ao Muse 3 episódios seguidos da mesma série',
            detail:
              'Cada episódio precisa fazer sentido sozinho para quem cai de paraquedas, mas convidar naturalmente para o próximo da série.',
          },
          {
            title: 'Transforme dúvidas dos comentários em novos vídeos',
            detail:
              'Cole comentários reais no Muse para criar roteiros curtos de resposta direta.',
          },
        ],
        musePrompt: `Quero criar uma série recorrente no TikTok dentro do nicho [SEU NICHO].
Formato da série: [ex.: "Mito ou Fato em 30s" / "Análise honesta #01"].

Crie o planejamento dos 3 primeiros episódios da série, entregando para cada um:
1) Título curto para exibir no topo do vídeo (ex.: "Episódio 1: ...");
2) Hook de abertura que funciona mesmo para quem não viu outros vídeos;
3) Roteiro de até 35 segundos em ritmo ágil;
4) Pergunta específica para estimular comentários que possam virar o próximo vídeo resposta.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Série "Ajustes de 1 minuto no apartamento" rodando em 3 episódios sequenciais.',
          outputSnippet:
            'Ep. 1: "Fita antiderrapante no tapete da sala" -> Pergunta final: "Qual cantinho da sua casa dá mais trabalho para manter arrumado? Comenta que eu testo no Ep. 2."',
        },
        commonMistakes: [
          {
            mistake: 'Fazer "Parte 2" deixando o primeiro vídeo sem conclusão nenhuma apenas para prender o público',
            howToAvoid:
              'Entregue valor completo em cada vídeo; a série deve expandir o tema, nunca deixar o vídeo atual incompleto por má-fé.',
          },
          {
            mistake: 'Entrar em trends de humor ou dança que não têm nenhuma ligação com o seu canal',
            howToAvoid:
              'Adapte apenas formatos que façam sentido para quem acompanha seu tema principal.',
          },
        ],
        checklist: [
          'Definir o nome da sua série recorrente no TikTok',
          'Gerar os roteiros dos 3 primeiros episódios no Muse',
          'Incluir uma pergunta genuína nos roteiros para gerar pautas de comentário',
        ],
      },
      {
        id: 'm9-a3',
        globalNumber: 32,
        moduleId: 9,
        lessonNumber: 3,
        title: 'Rotina, busca interna (SEO) e testes de publicação no TikTok',
        platform: 'TikTok',
        skills: ['tiktok', 'automacao'],
        durationMinutes: 14,
        objective:
          'Otimizar descrições e capas para o buscador do TikTok, agendar pelo TikTok Studio e conduzir testes controlados sem spam.',
        description:
          'O TikTok funciona cada vez mais como motor de pesquisa visual. Fechamos o módulo ajustando texto falado, texto na tela e descrição para buscas, além de organizar publicações pelo TikTok Studio Web.',
        whatYouWillLearn: [
          'Os 4 lugares onde o TikTok lê palavras-chave (fala, texto na tela, legenda e capa)',
          'Como usar o TikTok Studio para subir e agendar vídeos pelo computador com qualidade máxima',
          'Por que evitar apagar e repostar vídeos compulsivamente',
          'Como testar horários e estilos em janelas de 2 semanas',
        ],
        stepByStep: [
          {
            title: 'Alinhe a palavra-chave principal nos 4 pontos',
            detail:
              'Diga o termo no início da fala, escreva na legenda na tela, coloque na descrição e na capa do perfil.',
          },
          {
            title: 'Gere descrições buscáveis com o Muse',
            detail:
              'Escreva de 1 a 2 frases respondendo exatamente como alguém pesquisaria no campo de busca.',
          },
          {
            title: 'Agende pelo TikTok Studio Web sem sobrecarga',
            detail:
              'Mantenha ritmo constante (ex.: 3 a 5 vezes por semana), evitando subir 5 vídeos em sequência de uma vez.',
          },
        ],
        musePrompt: `Otimize a publicação no TikTok para este vídeo:
Tema e roteiro resumido: [COLE AQUI]

Entregue:
1) Palavra-chave principal de busca (como um usuário digitaria na lupa do TikTok);
2) Descrição de publicação com 150 a 250 caracteres contendo a palavra-chave de forma natural;
3) 4 hashtags relevantes (2 amplas do nicho + 2 específicas do vídeo);
4) Título curto de até 4 palavras para colocar na capa do perfil do TikTok.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Otimizando vídeo de receita de café gelado cremoso para busca interna.',
          outputSnippet:
            'Palavra-chave: "café gelado cremoso em casa" | Descrição: "Como preparar café gelado cremoso em casa sem liquidificador usando apenas 3 ingredientes simples."',
        },
        commonMistakes: [
          {
            mistake: 'Apagar vídeos que tiveram poucas visualizações nas primeiras horas e repostar igual logo em seguida',
            howToAvoid:
              'Mantenha os vídeos no ar (a busca pode entregá-los semanas depois) e use os aprendizados no próximo episódio.',
          },
          {
            mistake: 'Subir vários vídeos idênticos em sequência ou usar descrições só com emojis sem contexto',
            howToAvoid:
              'Escreva sempre uma frase descritiva clara que ajude o algoritmo e o leitor a entenderem o conteúdo.',
          },
        ],
        checklist: [
          'Otimizar descrição, hashtags e título de capa no Muse para 1 vídeo',
          'Conferir se a palavra-chave aparece tanto na fala quanto no texto de tela',
          'Testar o fluxo de upload/agendamento pelo TikTok Studio Web',
        ],
      },
    ],
  },
  {
    id: 10,
    title: 'YouTube com o Muse: Shorts e vídeos longos',
    summary:
      'Construa um canal completo no YouTube integrando Shorts para descoberta e vídeos horizontais por capítulos com roteiro, títulos e SEO claro.',
    platformFocus: 'YouTube',
    lessons: [
      {
        id: 'm10-a1',
        globalNumber: 33,
        moduleId: 10,
        lessonNumber: 1,
        title: 'Arquitetura do canal no YouTube: identidade, seções e propósito',
        platform: 'YouTube',
        skills: ['youtube', 'muse'],
        durationMinutes: 14,
        objective:
          'Configurar descrição do canal, palavras-chave, seções da página inicial e integração inteligente entre Shorts e vídeos longos.',
        description:
          'No YouTube, o conteúdo tem vida longa: um vídeo bem estruturado continua trazendo visualizações por meses ou anos via busca e recomendação. Preparamos o canal para receber tanto Shorts quanto vídeos 16:9 sem confusão.',
        whatYouWillLearn: [
          'Como organizar a página inicial do YouTube (vídeo destaque, vídeos longos, playlists e Shorts)',
          'Como escrever a aba "Sobre" (descrição do canal) com termos pesquisáveis',
          'Como vincular um Short diretamente a um vídeo longo relacionado',
          'Padrões de envio no YouTube Studio para economizar tempo em toda publicação',
        ],
        stepByStep: [
          {
            title: 'Configure a aba Sobre e palavras-chave do canal',
            detail:
              'No YouTube Studio, escreva uma descrição clara explicando o tema, o público e a frequência sem promessas exageradas.',
          },
          {
            title: 'Separe playlists por temas práticos',
            detail:
              'Crie 3 playlists iniciais para organizar vídeos futuros e aumentar o tempo de sessão.',
          },
          {
            title: 'Defina seu modelo híbrido realista',
            detail:
              'Por exemplo: 2 Shorts por semana + 1 vídeo horizontal de 6 a 8 minutos a cada 7 ou 14 dias.',
          },
        ],
        musePrompt: `Atue como estrategista de canais no YouTube.
Canal: [NOME]
Nicho: [NICHO]
Formatos: Shorts (9:16) e Vídeos Longos (16:9).

Gere:
1) Texto da aba "Sobre" do canal (2 parágrafos claros com palavras-chave naturais do nicho);
2) Lista de 8 palavras-chave principais para configurar nas tags do canal no YouTube Studio;
3) Estrutura de 3 playlists iniciais e 1 texto padrão de rodapé para colocar nas descrições de todos os vídeos (incluindo aviso transparente se houver links de afiliado).`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Configurando padrões do YouTube Studio antes de subir os primeiros vídeos.',
          outputSnippet:
            'Playlists: "Tutoriais de Celular", "Segurança Digital Básica", "Guias Rápidos (Shorts)". Rodapé padrão salvo com aviso de links comissionados.',
        },
        commonMistakes: [
          {
            mistake: 'Deixar a página inicial do canal vazia ou misturando assuntos sem playlists',
            howToAvoid:
              'Organize seções separadas para vídeos em alta, envios recentes e playlists temáticas.',
          },
          {
            mistake: 'Ignorar os padrões de envio do YouTube Studio e redigitar rodapé em todo upload',
            howToAvoid:
              'Deixe seu bloco padrão salvo nas configurações do canal.',
          },
        ],
        checklist: [
          'Gerar texto da aba Sobre, tags do canal e rodapé padrão no Muse',
          'Configurar as seções e playlists no YouTube Studio',
          'Definir sua cadência inicial entre Shorts e vídeos longos',
        ],
      },
      {
        id: 'm10-a2',
        globalNumber: 34,
        moduleId: 10,
        lessonNumber: 2,
        title: 'YouTube Shorts com o Muse: retenção, loop e ponte para vídeos longos',
        platform: 'YouTube',
        skills: ['youtube', 'roteiro', 'muse'],
        durationMinutes: 15,
        objective:
          'Criar roteiros de YouTube Shorts até 58 segundos com ritmo fechado e conexão natural com vídeos principais do canal.',
        description:
          'Embora o YouTube Shorts use tela vertical, o público do YouTube valoriza explicações diretas e títulos que esclarecem o tema já no feed. Veja como adaptar seus roteiros no Muse para o ecossistema Shorts.',
        whatYouWillLearn: [
          'Limite seguro de duração (até 58s para evitar cortes inesperados)',
          'Como usar o recurso oficial "Vídeo relacionado" do Shorts',
          'Diferença entre título de Shorts (mais claro/buscável) e gancho falado',
          'Como criar um fechamento que convida ao vídeo longo sem quebrar a entrega do Short',
        ],
        stepByStep: [
          {
            title: 'Recorte 1 micro-pergunta de um tema maior',
            detail:
              'O Short responde uma dúvida específica com clareza; o vídeo longo explora o guia completo com mais exemplos.',
          },
          {
            title: 'Rode o roteiro no Muse com teto de 55 segundos',
            detail:
              'Deixe uma margem de segurança antes dos 60 segundos.',
          },
          {
            title: 'Conecte o Short ao vídeo relacionado no YouTube Studio',
            detail:
              'Ao publicar o Short, selecione o vídeo horizontal correspondente no campo de vídeo relacionado (quando aplicável).',
          },
        ],
        musePrompt: `Crie um roteiro de YouTube Shorts com duração máxima de 50 segundos sobre: "[MICRO-TEMA]".
Contexto opcional: tenho um vídeo longo no canal sobre "[TEMA AMPLO]" (caso queira conectar ao final).

Entregue:
1) Título otimizado para o YouTube Shorts (máximo de 55 caracteres);
2) Roteiro cronometrado (0-3s Hook | 3-42s Explicação prática | 42-50s Conclusão + ponte sutil para o vídeo relacionado);
3) Descrição curta de 2 linhas para indexação na busca.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Short de 45s explicando proporção básica de café para água, conectado ao guia longo de métodos.',
          outputSnippet:
            'Título: "Proporção fácil de café e água sem balança" (45 chars) | Ponte final: "No vídeo relacionado aqui embaixo mostro a comparação entre 3 coadores diferentes."',
        },
        commonMistakes: [
          {
            mistake: 'Subir vídeos de 60,5 segundos que acabam sendo classificados como vídeo normal vertical em vez de Shorts',
            howToAvoid:
              'Sempre mantenha seus Shorts abaixo de 58 segundos na exportação.',
          },
          {
            mistake: 'Fazer um Short que não entrega nada sozinho só dizendo "assista ao vídeo completo"',
            howToAvoid:
              'Entregue uma resposta completa e útil no próprio Short; o vídeo longo é um aprofundamento opcional.',
          },
        ],
        checklist: [
          'Gerar 1 roteiro de YouTube Shorts abaixo de 55 segundos no Muse',
          'Validar título com no máximo 55–60 caracteres',
          'Planejar qual vídeo longo futuro se conectará a este Short',
        ],
      },
      {
        id: 'm10-a3',
        globalNumber: 35,
        moduleId: 10,
        lessonNumber: 3,
        title: 'Vídeos longos (16:9) com o Muse: escaleta e roteiro por capítulos',
        platform: 'YouTube',
        skills: ['youtube', 'roteiro', 'producao'],
        durationMinutes: 20,
        objective:
          'Planejar e escrever vídeos longos de 6 a 12 minutos divididos em capítulos claros, sem enrolação nem perda de ritmo.',
        description:
          'Pedir um roteiro longo de uma só vez gera textos superficiais e curtos demais. O segredo profissional no Muse é trabalhar em duas etapas: primeiro aprovar a Escaleta em Capítulos, depois expandir cada capítulo em profundidade.',
        whatYouWillLearn: [
          'O método em 2 passos no Muse: Escaleta por capítulos → Expansão bloco a bloco',
          'Como estruturar os primeiros 30 segundos de um vídeo longo (Hook + Promessa + Mapa do vídeo)',
          'Como criar transições entre capítulos ("loops abertos") que mantêm a retenção média alta',
          'Como gerar sugestões de gráficos, capturas e B-rolls para não deixar a tela parada',
        ],
        stepByStep: [
          {
            title: 'Gere a Escaleta primeiro (Etapa 1)',
            detail:
              'Defina o tema e peça ao Muse apenas o esqueleto em 5 capítulos com tempo estimado de cada um.',
          },
          {
            title: 'Revise e reordene os capítulos antes de escrever',
            detail:
              'Corte redundâncias e garanta uma progressão lógica do básico ao avançado.',
          },
          {
            title: 'Expanda 1 ou 2 capítulos por vez no mesmo chat (Etapa 2)',
            detail:
              'Peça ao Muse para redigir o Capítulo 1 e 2 completos com indicações visuais; depois peça os Capítulos 3, 4 e 5 mantendo o mesmo fio condutor.',
          },
        ],
        musePrompt: `Vamos construir um vídeo longo de YouTube (16:9) de 8 minutos em DUAS etapas.
Tema: "[TEMA DO VÍDEO LONGO]"

ETAPA 1 (faça apenas isso agora):
Crie a Escaleta detalhada dividida em:
- [00:00–00:35] Abertura (Hook de contexto + o que o espectador vai dominar até o fim);
- Capítulo 1 ao Capítulo 4 (título do capítulo, ideia principal, exemplo prático e frase de transição para o capítulo seguinte);
- [07:20–08:00] Síntese final e próximo passo recomendado dentro do canal.

Aguarde minha aprovação antes de redigir as falas completas.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Planejando vídeo longo "Guia completo de backup automático de fotos e arquivos".',
          outputSnippet:
            'Escaleta aprovada: Cap 1 (Onde as pessoas perdem fotos) -> Cap 2 (Nuvem gratuita vs. HD externo) -> Cap 3 (Configuração passo a passo) -> Cap 4 (Teste de restauração).',
        },
        commonMistakes: [
          {
            mistake: 'Pedir "escreva um roteiro de 10 minutos agora" e receber um texto de apenas 400 palavras que dura 2 minutos',
            howToAvoid:
              'Sempre divida em Escaleta primeiro e expanda capítulo por capítulo.',
          },
          {
            mistake: 'Fazer vinheta animada de 15 segundos no começo do vídeo antes de explicar o tema',
            howToAvoid:
              'Comece direto no assunto nos primeiros segundos; se usar vinheta, mantenha abaixo de 2 segundos após o gancho.',
          },
        ],
        checklist: [
          'Gerar a Escaleta em capítulos para 1 tema de vídeo longo no Muse',
          'Aprovar e ajustar a ordem lógica dos capítulos',
          'Expandir ao menos os 2 primeiros capítulos no chat mantendo indicações visuais',
        ],
      },
      {
        id: 'm10-a4',
        globalNumber: 36,
        moduleId: 10,
        lessonNumber: 4,
        title: 'Títulos, descrições, timestamps e SEO básico de YouTube',
        platform: 'YouTube',
        skills: ['youtube', 'muse'],
        durationMinutes: 14,
        objective:
          'Usar o Muse para estruturar metadados de busca e recomendação: título claro, primeiras 2 linhas da descrição, capítulos clicáveis e tags.',
        description:
          'Um bom vídeo precisa ser encontrado por quem procura a solução no Google e no YouTube. Aprenda a gerar descrições completas com capítulos (timestamps), palavras-chave naturais e transparência em links.',
        whatYouWillLearn: [
          'Importância das primeiras 2 linhas da descrição (aparecem antes do botão "Mostrar mais")',
          'Como formatar capítulos (00:00) corretamente para o player do YouTube',
          'Diferença entre título focado em busca ("Como fazer...") e título focado em navegação ("Por que...")',
          'Como declarar links de afiliado ou conteúdo patrocinado com transparência na descrição',
        ],
        stepByStep: [
          {
            title: 'Gere 5 variações de título combinando busca e curiosidade honesta',
            detail:
              'Mantenha os títulos abaixo de 60–65 caracteres para evitar corte na tela do celular.',
          },
          {
            title: 'Monte a descrição com resumo inicial + capítulos 00:00',
            detail:
              'O primeiro capítulo sempre deve começar exatamente em `00:00` para que o YouTube ative a barra de capítulos automaticamente.',
          },
          {
            title: 'Adicione avisos claros caso haja links comerciais ou afiliados',
            detail:
              'Sempre informe no bloco de links quando eles forem comissionados, seguindo boas práticas de transparência.',
          },
        ],
        musePrompt: `Com base no roteiro de vídeo longo que estruturamos:
[RESUMO OU CAPÍTULOS DO VÍDEO]

Gere o pacote de SEO e publicação do YouTube:
1) 3 opções de título orientadas à busca + 3 opções orientadas à curiosidade legítima (até 62 caracteres);
2) Primeiras 2 linhas da descrição contendo a palavra-chave principal naturalmente;
3) Estrutura pronta de capítulos começando em 00:00;
4) Bloco de descrição resumida + lista de 10 tags relevantes separadas por vírgula;
5) Modelo de aviso transparente caso eu inclua links de afiliado na descrição.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Publicando vídeo longo comparando 3 modelos de aspirador vertical.',
          outputSnippet:
            '00:00 O que considerar antes de escolher | 01:15 Teste em tapete e piso frio | 04:10 Ruído e limpeza do filtro | Aviso: "Links abaixo são de afiliado e podem gerar comissão sem custo extra para você."',
        },
        commonMistakes: [
          {
            mistake: 'Esquecer de começar os capítulos em 00:00 ou colocar menos de 3 marcadores',
            howToAvoid:
              'Inclua 00:00 e pelo menos 3 capítulos em ordem crescente.',
          },
          {
            mistake: 'Colocar uma lista gigante de palavras-chave soltas na descrição (keyword stuffing)',
            howToAvoid:
              'Escreva parágrafos naturais em português correto; acúmulo de palavras soltas viola diretrizes de spam.',
          },
        ],
        checklist: [
          'Gerar pacote completo de título, descrição e capítulos no Muse',
          'Verificar que os títulos respeitam até 62 caracteres',
          'Incluir `00:00` no início dos capítulos e bloco de transparência se houver links',
        ],
      },
    ],
  },
  {
    id: 11,
    title: 'Calendário, automação e escala de produção',
    summary:
      'Saia do modo improviso montando um calendário editorial replicável, sessões de produção em lote no Muse e reaproveitamento inteligente de arquivos.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm11-a1',
        globalNumber: 37,
        moduleId: 11,
        lessonNumber: 1,
        title: 'Calendário editorial estratégico para 30 dias no Muse',
        platform: 'Geral',
        skills: ['automacao', 'muse'],
        durationMinutes: 15,
        objective:
          'Planejar um mês completo equilibrando pilares editoriais, datas relevantes e formatos viáveis para sua rotina.',
        description:
          'Produzir bem sem esgotamento exige visão mensal. Nesta aula o Muse ajuda você a montar um calendário de 4 semanas alternando temas de descoberta, tutoriais salváveis e peças de conversão ética quando aplicável.',
        whatYouWillLearn: [
          'A regra de proporção editorial (ex.: 60% utilidade/descoberta, 25% profundidade/série, 15% oferta/afiliado)',
          'Como escolher uma frequência que você sustenta por 6 meses seguidos',
          'Como usar o Muse para distribuir pautas sem repetir o mesmo assunto dois dias seguidos',
          'Como deixar margem de folga para imprevistos ou temas de momento',
        ],
        stepByStep: [
          {
            title: 'Defina sua capacidade semanal real em horas',
            detail:
              'Seja honesto: se você tem 4 horas por semana, planeje 3 publicações sólidas por semana, não 14.',
          },
          {
            title: 'Passe seus pilares e frequência ao Muse',
            detail:
              'Use o prompt abaixo para gerar a grade de 4 semanas em formato de tabela.',
          },
          {
            title: 'Deixe 1 espaço flexível a cada 2 semanas',
            detail:
              'Essa janela serve para responder comentários recentes ou aproveitar alguma novidade real do nicho.',
          },
        ],
        musePrompt: `Monte um Calendário Editorial de 30 dias (4 semanas) para o meu canal.
Parâmetros:
- Nicho: [SEU NICHO]
- Pilares editoriais: [Pilar 1, Pilar 2, Pilar 3]
- Frequência semanal realista: [ex.: 3 vídeos curtos + 1 carrossel por semana]
- Plataformas ativas: [Instagram / TikTok / YouTube]

Entregue uma tabela com: Semana | Dia sugerido | Plataforma | Formato | Pilar | Tema específico | Objetivo (Descoberta / Utilidade / Conexão / Afiliado transparente).
Equilibre os pilares e deixe 2 espaços marcados como "Tema aberto para responder audiência".`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Organizando 4 semanas com 3 vídeos curtos e 1 carrossel por semana.',
          outputSnippet:
            'Semana 1: Seg (Reels/TikTok - Erro comum água) | Qua (Carrossel - 5 tipos de moagem) | Sex (Shorts/Reels - Comparativo coadores) | Dom (Tema aberto).',
        },
        commonMistakes: [
          {
            mistake: 'Copiar calendário de criador em tempo integral quando você tem outro trabalho ou estudos',
            howToAvoid:
              'Ajuste a cadência à sua realidade para manter constância sem abandonar na 3ª semana.',
          },
          {
            mistake: 'Transformar o calendário inteiro em propaganda de produtos sem conteúdo útil no meio',
            howToAvoid:
              'Mantenha a maioria das postagens focada em utilidade real para o público.',
          },
        ],
        checklist: [
          'Definir sua frequência semanal sustentável',
          'Gerar o calendário de 4 semanas no Muse',
          'Salvar o calendário na pasta do mês corrente',
        ],
      },
      {
        id: 'm11-a2',
        globalNumber: 38,
        moduleId: 11,
        lessonNumber: 2,
        title: 'Produção em lote (Batching) com o Muse em blocos de 90 minutos',
        platform: 'Geral',
        skills: ['automacao', 'producao', 'muse'],
        durationMinutes: 16,
        objective:
          'Trocar a produção diária cansativa por sessões focadas em lote: um bloco para roteiros, um para gravação/mídia e um para edição/agendamento.',
        description:
          'Alternar entre pensar, gravar, editar e escrever legenda todos os dias gasta muita energia mental. Aprenda a agrupar tarefas iguais e usar o Muse para gerar 4 a 5 roteiros coordenados em uma única sessão.',
        whatYouWillLearn: [
          'Por que agrupar tarefas similares reduz pela metade o tempo gasto por vídeo',
          'Roteiro da sessão de 90 minutos: 30m Muse (roteiros) + 30m captação/mídias + 30m revisão/filas',
          'Como pedir lotes múltiplos no Muse sem perder qualidade individual de cada roteiro',
          'Como usar tabelas de status simples (Rascunho → Roteiro OK → Editado → Agendado)',
        ],
        stepByStep: [
          {
            title: 'Separe 4 temas da semana do seu calendário',
            detail:
              'Leve para o Muse apenas os temas já escolhidos para a semana.',
          },
          {
            title: 'Execute o lote de roteiros em duas passadas',
            detail:
              'Na 1ª mensagem, peça os 4 hooks e estruturas; aprove ou ajuste; na 2ª mensagem, peça os 4 roteiros completos com shot list consolidada.',
          },
          {
            title: 'Agrupe todas as gravações ou gerações de cena de uma vez',
            detail:
              'Com os 4 roteiros impressos ou na tela, grave todas as locuções seguidas e separe todas as imagens de uma só vez.',
          },
        ],
        musePrompt: `Vamos executar uma sessão de PRODUÇÃO EM LOTE para [4] peças da semana.
Aqui estão os 4 temas do calendário:
1) [Tema 1 - Formato]
2) [Tema 2 - Formato]
3) [Tema 3 - Formato]
4) [Tema 4 - Formato]

Passo 1 (agora): Para cada um dos 4 temas, entregue apenas:
- 2 opções de Hook (máx. 10 palavras);
- A estrutura em 3 tópicos do que será entregue;
- Lista rápida dos materiais visuais necessários.
Depois que eu aprovar os 4, vamos expandir os roteiros completos juntos.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Produzindo 4 Reels de domingo de manhã em um único bloco focado.',
          outputSnippet:
            'Em 25 minutos no Muse, todos os 4 ganchos foram aprovados e os 4 roteiros saíram com uma única lista consolidada de 11 cenas domésticas para filmar em sequência.',
        },
        commonMistakes: [
          {
            mistake: 'Pedir 10 roteiros completos de 1.000 palavras numa única mensagem gigante',
            howToAvoid:
              'Trabalhe em lotes de 3 a 5 peças aprovando os ganchos antes da expansão completa.',
          },
          {
            mistake: 'Deixar todas as peças editadas sem legenda nem agendamento até o dia de publicar',
            howToAvoid:
              'Já gere as legendas no mesmo lote e agende nos painéis oficiais das plataformas.',
          },
        ],
        checklist: [
          'Separar 3 a 4 temas da próxima semana',
          'Executar a Etapa 1 do batching no Muse aprovando hooks antes',
          'Consolidar uma lista única de gravação/mídias para a semana',
        ],
      },
      {
        id: 'm11-a3',
        globalNumber: 39,
        moduleId: 11,
        lessonNumber: 3,
        title: 'Organização de ativos, templates e esteira de reaproveitamento',
        platform: 'Geral',
        skills: ['automacao', 'producao'],
        durationMinutes: 13,
        objective:
          'Manter um acervo reutilizável de cenas, presets de edição e banco de conteúdos antigos prontos para reciclagem inteligente.',
        description:
          'Após algumas semanas publicando, você acumula ótimos trechos visuais, roteiros e dúvidas dos seguidores. Organizar esse acervo permite criar novos formatos em muito menos tempo sem parecer repetitivo.',
        whatYouWillLearn: [
          'Como montar uma pasta de "B-rolls Reutilizáveis" do seu nicho',
          'Como salvar presets de legenda, fonte e mixagem no seu editor de vídeo',
          'Quando e como atualizar um conteúdo antigo que foi bem há 90 dias usando o Muse',
          'Controle de versões para nunca perder arquivos de projetos aprovados',
        ],
        stepByStep: [
          {
            title: 'Crie a pasta "99-Acervo-Reutilizavel"',
            detail:
              'Guarde ali cenas neutras gravadas por você, texturas de fundo limpas, trilhas autorizadas e logos.',
          },
          {
            title: 'Catalogue seus conteúdos já publicados em lista simples',
            detail:
              'Anote data, tema, formato, plataforma e principal métrica de retenção.',
          },
          {
            title: 'Use o Muse para reciclar aprendizados depois de 60–90 dias',
            detail:
              'Um vídeo curto que funcionou bem pode virar um carrossel aprofundado ou um capítulo de vídeo longo.',
          },
        ],
        musePrompt: `Aqui está o resumo de um conteúdo que publiquei há algum tempo e gerou ótima resposta do público:
- Tema original: [TEMA]
- Formato original: [ex.: Reels de 35s]
- Principais dúvidas deixadas nos comentários: [COLE 2 OU 3 DÚVIDAS]

Sugira 3 formas éticas e novas de reaproveitar e aprofundar esse tema sem simplesmente repostar o mesmo arquivo:
1) Uma continuação direta respondendo às dúvidas;
2) Uma conversão para formato diferente (ex.: Carrossel ou Vídeo Longo);
3) Uma abordagem de ângulo inverso ("O que NÃO fazer em...").`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Reaproveitando Reels antigo sobre armazenamento do celular que gerou dúvidas sobre WhatsApp.',
          outputSnippet:
            'Nova derivação: Carrossel dedicado exclusivamente a "Como limpar mídia pesada de grupos sem apagar conversas importantes".',
        },
        commonMistakes: [
          {
            mistake: 'Repostar exatamente o mesmo arquivo de vídeo toda semana como spam',
            howToAvoid:
              'Sempre atualize ângulo, formato ou profundidade ao revisitar um bom tema.',
          },
          {
            mistake: 'Apagar arquivos brutos úteis logo após exportar um único vídeo',
            howToAvoid:
              'Guarde os melhores B-rolls limpos na pasta de acervo para futuras edições.',
          },
        ],
        checklist: [
          'Criar a pasta de acervo reutilizável no computador',
          'Salvar 1 preset padrão no seu editor com fontes e áreas seguras',
          'Testar o prompt de reciclagem inteligente com 1 ideia ou post anterior',
        ],
      },
    ],
  },
  {
    id: 12,
    title: 'Métricas, testes e otimização',
    summary:
      'Interprete os dados reais do Instagram, TikTok e YouTube no Muse, rode testes A/B limpos e ajuste o que derruba a retenção.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm12-a1',
        globalNumber: 40,
        moduleId: 12,
        lessonNumber: 1,
        title: 'Lendo métricas reais das plataformas e diagnosticando com o Muse',
        platform: 'Geral',
        skills: ['automacao', 'muse'],
        durationMinutes: 16,
        objective:
          'Separar métricas de vaidade dos indicadores de diagnóstico (retenção nos 3s, tempo médio, conclusão, salvamentos e compartilhamentos).',
        description:
          'Olhar apenas o total de visualizações não ensina o que melhorar no próximo roteiro. Você aprenderá a coletar 4 números simples dos painéis nativos e pedir ao Muse um diagnóstico lógico de onde o público perdeu interesse.',
        whatYouWillLearn: [
          'Onde encontrar retenção inicial e tempo médio de exibição no Instagram, TikTok e YouTube Studio',
          'O que significa queda forte antes dos 3 segundos (problema de hook/abertura) vs. queda no meio (ritmo/enrolação)',
          'Importância de salvamentos e envios vs. apenas curtidas passivas',
          'Por que métricas iniciais variam e exigem leitura em conjunto, nunca por 1 vídeo isolado',
        ],
        stepByStep: [
          {
            title: 'Colete os números dos seus últimos 5 a 10 conteúdos',
            detail:
              'Anote: Duração do vídeo, Tempo médio assistido (ou % retida nos 3 primeiros segundos), Salvamentos e Compartilhamentos.',
          },
          {
            title: 'Envie a tabela resumida ao Muse sem emoção',
            detail:
              'Cole os dados junto com o tema e formato de cada peça no prompt desta aula.',
          },
          {
            title: 'Identifique 1 padrão claro de força e 1 gargalo técnico',
            detail:
              'Por exemplo: os 3 primeiros segundos seguram bem, mas há queda aos 18 segundos — sinal de transição lenta no meio do roteiro.',
          },
        ],
        musePrompt: `Atue como analista de retenção audiovisual.
Abaixo estão os dados reais dos meus últimos [5] conteúdos publicados:
[Liste para cada um: Título/Tema | Plataforma | Duração | Retenção 3s ou % assistida | Salvamentos | Compartilhamentos | Comentários]

Analise esses dados com objetividade (sem prometer resultados garantidos):
1) Quais 2 temas ou formatos mostraram melhor sinal de interesse real do público?
2) Em qual etapa do roteiro parece estar o maior gargalo (abertura 0-3s, desenvolvimento ou fechamento)?
3) Que 2 ajustes concretos devo testar nos próximos 4 roteiros?`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Comparando 5 Reels para entender por que tutoriais de 30s retiveram mais que vlogs de 55s.',
          outputSnippet:
            'Diagnóstico: Vídeos com demonstração direta no segundo 1 tiveram retenção média 28% maior nos primeiros 3s. Próximo passo: iniciar os vídeos longos também direto na ação.',
        },
        commonMistakes: [
          {
            mistake: 'Desanimar ou mudar todo o nicho após 2 ou 3 vídeos com alcance baixo',
            howToAvoid:
              'Avalie lotes de pelo menos 10 a 15 peças antes de concluir sobre o nicho; foque em melhorar 1 elemento por semana.',
          },
          {
            mistake: 'Olhar só curtidas e ignorar onde o gráfico de retenção cai',
            howToAvoid:
              'O gráfico de retenção mostra segundo a segundo o que manteve ou afastou quem assistiu.',
          },
        ],
        checklist: [
          'Localizar os relatórios de retenção no painel oficial de cada rede',
          'Anotar os indicadores dos últimos vídeos ou simular uma análise inicial',
          'Rodar o diagnóstico no Muse identificando 2 ajustes práticos',
        ],
      },
      {
        id: 'm12-a2',
        globalNumber: 41,
        moduleId: 12,
        lessonNumber: 2,
        title: 'Testes A/B controlados de hook, capa, título e formato',
        platform: 'Geral',
        skills: ['automacao', 'roteiro', 'youtube'],
        durationMinutes: 15,
        objective:
          'Executar experimentos isolando uma variável por semana (abertura, thumbnail ou duração) para descobrir o que ressoa com sua audiência.',
        description:
          'Se você mudar tema, voz, legenda, duração e estilo de capa na mesma semana, nunca saberá o que causou a melhora. Aprenda a estruturar testes A/B simples e até usar o teste nativo de miniaturas do YouTube.',
        whatYouWillLearn: [
          'A regra da variável única em testes criativos',
          'Como testar 2 estilos de hook mantendo o mesmo tema/pilar',
          'Como usar o recurso oficial de teste de miniaturas (A/B) no YouTube Studio quando disponível',
          'Planilha simples de hipóteses para registrar o que funcionou e o que foi descartado',
        ],
        stepByStep: [
          {
            title: 'Formule uma hipótese clara antes de produzir',
            detail:
              'Exemplo: "Se eu começar com pergunta direta na tela em vez de cena silenciosa, a retenção de 3s tende a subir."',
          },
          {
            title: 'Gere o par de teste no Muse',
            detail:
              'Peça duas versões distintas apenas da variável escolhida (ex.: 2 aberturas ou 2 conceitos de thumbnail).',
          },
          {
            title: 'Registre e compare após janela mínima de 72 horas',
            detail:
              'Não tire conclusões precipitadas nos primeiros 30 minutos; espere os dados estabilizarem.',
          },
        ],
        musePrompt: `Quero rodar um TESTE A/B controlado na próxima semana.
Variável que quero testar: [ex.: estilo de Hook nos primeiros 3s / estilo de Título e Capa].
Pilar de conteúdo fixo: [PILAR].

Crie um protocolo de experimento simples contendo:
1) Hipótese clara ("Se mudarmos X, esperamos observar Y na métrica Z");
2) Versão A (padrão atual) vs. Versão B (variação controlada) para 2 roteiros equivalentes;
3) Qual métrica específica devo comparar após 72 horas para decidir qual padrão adotar.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Testando hook de "Erro comum" (A) vs. hook de "Passo a passo direto" (B) no TikTok.',
          outputSnippet:
            'Métrica comparada após 72h: % que passou dos 3 segundos e tempo médio assistido.',
        },
        commonMistakes: [
          {
            mistake: 'Mudar 5 elementos ao mesmo tempo e não conseguir identificar o motivo da diferença',
            howToAvoid:
              'Isole apenas 1 variável por experimento semanal.',
          },
          {
            mistake: 'Declarar vencedor com amostra minúscula ou depois de apenas 1 hora no ar',
            howToAvoid:
              'Aguarde ao menos 3 a 7 dias e repita o teste em mais de um vídeo antes de cravar uma regra.',
          },
        ],
        checklist: [
          'Escolher 1 única variável para testar no próximo lote',
          'Gerar o protocolo A/B no Muse com hipótese e métrica definida',
          'Definir lembrete para revisar os dados após 72 horas',
        ],
      },
      {
        id: 'm12-a3',
        globalNumber: 42,
        moduleId: 12,
        lessonNumber: 3,
        title: 'Escalar o que funciona e corrigir o que não funciona (retroalimentando o Muse)',
        platform: 'Geral',
        skills: ['muse', 'automacao'],
        durationMinutes: 14,
        objective:
          'Fechar o ciclo de aprendizado atualizando as instruções do projeto no Muse com base nos dados reais dos seus vídeos.',
        description:
          'A maior vantagem de estruturar o Muse como sistema é que ele aprende junto com você. Toda vez que um formato vai bem ou um estilo falha, você atualiza o contexto fixo do projeto para que todos os próximos roteiros já nasçam calibrados.',
        whatYouWillLearn: [
          'Critério objetivo para dobrar a aposta em um formato vencedor vs. aposentar um formato fraco',
          'Como atualizar as Instruções do Projeto e o Prompt Mestre no Muse mensalmente',
          'Como montar seu arquivo "O-que-funciona-aqui.txt" com exemplos vencedores reais do seu canal',
          'Disciplina de longo prazo: constância e ajuste contínuo sem buscar atalhos arriscados',
        ],
        stepByStep: [
          {
            title: 'Faça a revisão quinzenal dos seus melhores e piores desempenhos',
            detail:
              'Separe os 2 melhores roteiros e os 2 com menor retenção das últimas duas semanas.',
          },
          {
            title: 'Peça ao Muse para extrair as regras atualizadas do canal',
            detail:
              'Cole os resumos no prompt desta aula para que o Muse sugira o ajuste fino do Prompt Mestre.',
          },
          {
            title: 'Atualize o projeto no Muse com o aprendizado validado',
            detail:
              'Substitua as instruções antigas pela versão refinada (v1.1, v1.2...) e arquive os testes antigos.',
          },
        ],
        musePrompt: `Quero atualizar meu Prompt Mestre e minhas Instruções do Projeto no Muse com base no que aprendi na prática.
- Formatos/temas que funcionaram MELHOR recentemente: [LISTE 2 EXEMPLOS E POR QUÊ]
- Formatos/elementos que tiveram MENOR retenção ou engajamento: [LISTE 2 EXEMPLOS]

Reescreva 5 regras objetivas para eu adicionar ao contexto fixo do meu projeto no Muse, reforçando o que funcionou e corrigindo os pontos fracos observados.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Atualizando instruções do Muse após perceber que vídeos com comparativo lado a lado geraram 3x mais salvamentos.',
          outputSnippet:
            'Nova regra incorporada no projeto: "Sempre que possível, abra o vídeo comparando duas soluções reais lado a lado em vez de falar apenas de um item isolado."',
        },
        commonMistakes: [
          {
            mistake: 'Continuar usando exatamente o mesmo prompt inicial por 6 meses mesmo vendo queda de interesse',
            howToAvoid:
              'Trate seu Prompt Mestre como um documento vivo atualizado a cada ciclo de métricas.',
          },
          {
            mistake: 'Abandonar um ótimo formato só porque você enjoou dele, enquanto o público continua adorando',
            howToAvoid:
              'Deixe os dados reais do público guiarem quais séries permanecem no calendário.',
          },
        ],
        checklist: [
          'Comparar 2 peças fortes e 2 peças fracas recentes (ou simular estudo de caso)',
          'Gerar 5 regras de atualização para o contexto do Muse',
          'Salvar a versão atualizada do seu Prompt Mestre na pasta 01-Contexto-Canal',
        ],
      },
    ],
  },
];
