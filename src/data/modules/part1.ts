import { CourseModule } from '../../types/course';

export const MODULES_PART_1: CourseModule[] = [
  {
    id: 1,
    title: 'Comece aqui: baixar, instalar e ativar com o código DXNLXV',
    summary:
      'Prepare seu ambiente do zero baixando o aplicativo, concluindo a configuração inicial e ativando sua conta com o código de indicação DXNLXV.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm1-a1',
        globalNumber: 1,
        moduleId: 1,
        lessonNumber: 1,
        title: 'Baixar o Muse e preparar sua estação de trabalho',
        platform: 'Geral',
        skills: ['muse', 'automacao'],
        durationMinutes: 10,
        objective:
          'Baixar a versão oficial compatível com seu dispositivo e criar a estrutura local de pastas para os projetos do canal.',
        description:
          'Antes de escrever qualquer roteiro, você precisa garantir um ambiente estável e organizado. Nesta aula, preparamos o download seguro da ferramenta e a árvore de diretórios que servirá como memória externa para o Muse.',
        whatYouWillLearn: [
          'Como verificar os requisitos básicos de sistema antes do download',
          'Como identificar a versão oficial para desktop ou acesso via navegador',
          'Como estruturar pastas locais que facilitam anexar referências ao Muse',
          'Como evitar arquivos soltos e perda de versões durante a produção em lote',
        ],
        stepByStep: [
          {
            title: 'Confira seu sistema e espaço disponível',
            detail:
              'Verifique se você usa Windows, macOS ou Linux e garanta ao menos 2 GB livres para arquivos de trabalho, roteiros e exportações futuras.',
          },
          {
            title: 'Acesse a página oficial de download',
            detail:
              'Entre no site oficial da ferramenta indicada no curso e localize o botão de download referente ao seu sistema operacional (ou versão Web, caso prefira trabalhar direto no navegador).',
          },
          {
            title: 'Salve o instalador na pasta Downloads',
            detail:
              'Conclua o download completo antes de abrir o arquivo. Evite executar instaladores baixados de links de terceiros ou fóruns desconhecidos.',
          },
          {
            title: 'Crie a pasta raiz do seu projeto',
            detail:
              'Na sua área de trabalho ou pasta Documentos, crie uma pasta chamada "Fabrica-Muse" e, dentro dela, três subpastas: "01-Contexto-Canal", "02-Roteiros" e "03-Midias".',
          },
        ],
        musePrompt: `Atue como um organizador de produção audiovisual.
Estou iniciando a estruturação de um canal de conteúdo com seu auxílio para Instagram, TikTok e YouTube.
Gere uma lista enxuta de nomenclatura padrão de pastas e arquivos para eu manter meu projeto organizado no computador, separando:
1) Arquivos de contexto e regras do canal
2) Roteiros aprovados por semana
3) Materiais visuais, áudios e legendas exportadas
Use nomes curtos, sem acentos e fáceis de ordenar por data (AAAA-MM-DD).`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Criador iniciante preparando o computador antes de configurar um canal de dicas domésticas e achadinhos.',
          outputSnippet:
            'Estrutura criada: Fabrica-Muse/01-Contexto-Canal/guia-editorial.md | 02-Roteiros/2026-05-04_reels-organizacao-cozinha.md | 03-Midias/2026-05-04_video-final.mp4.',
        },
        commonMistakes: [
          {
            mistake: 'Baixar instaladores modificados ou de sites espelho não oficiais',
            howToAvoid:
              'Use exclusivamente a página oficial da ferramenta e confira o domínio antes de clicar em baixar.',
          },
          {
            mistake: 'Salvar tudo na pasta Downloads sem separação por data ou formato',
            howToAvoid:
              'Crie a árvore de pastas hoje e já salve nela o arquivo de contexto do canal.',
          },
        ],
        checklist: [
          'Verificar o sistema operacional e espaço livre no computador',
          'Baixar o instalador oficial da ferramenta',
          'Criar a pasta raiz "Fabrica-Muse" com as 3 subpastas organizadas',
        ],
      },
      {
        id: 'm1-a2',
        globalNumber: 2,
        moduleId: 1,
        lessonNumber: 2,
        title: 'Instalar e fazer a configuração inicial do ambiente',
        platform: 'Geral',
        skills: ['muse', 'automacao'],
        durationMinutes: 12,
        objective:
          'Concluir a instalação sem falhas, ajustar preferências iniciais de idioma e validar que o assistente responde normalmente.',
        description:
          'Com o pacote salvo no computador, realizamos a instalação limpa e ajustamos idioma, histórico de conversas e atalhos básicos para trabalhar com fluidez em português brasileiro.',
        whatYouWillLearn: [
          'Como executar a instalação passo a passo sem bloqueios de permissão',
          'Quais ajustes iniciais fazer nas preferências de idioma e interface',
          'Como habilitar o histórico organizado para não perder prompts importantes',
          'Como realizar o primeiro teste funcional antes de criar o projeto do canal',
        ],
        stepByStep: [
          {
            title: 'Execute o instalador com permissão padrão',
            detail:
              'Dê um duplo clique no arquivo baixado, aceite os termos da plataforma e aguarde a conclusão da cópia dos arquivos.',
          },
          {
            title: 'Ajuste o idioma e fuso horário',
            detail:
              'Ao abrir pela primeira vez, acesse as configurações/preferências da conta e confirme que o idioma de resposta padrão e o fuso horário estão alinhados ao Brasil (Português BR / BRT).',
          },
          {
            title: 'Ative a organização por projetos ou pastas',
            detail:
              'Localize no menu lateral a opção de criar espaços, projetos ou pastas de conversas. Isso impedirá que assuntos de canais diferentes se misturem.',
          },
          {
            title: 'Faça um teste simples de resposta',
            detail:
              'Abra uma conversa de teste e envie o prompt abaixo para confirmar que a formatação em tópicos e a resposta em português natural estão funcionando.',
          },
        ],
        musePrompt: `Olá, Muse! Vamos trabalhar juntos em português do Brasil.
A partir de agora, sempre que eu pedir planejamentos ou roteiros:
- Use linguagem natural, clara e direta (sem jargões artificiais).
- Organize respostas longas com títulos curtos e listas numeradas.
- Quando faltar alguma informação importante para executar a tarefa com precisão, faça até 3 perguntas objetivas antes de responder.
Confirme que entendeu resumindo essas 3 regras em uma frase.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Primeiro contato após instalar o aplicativo e testar a aderência do Muse às instruções em português.',
          outputSnippet:
            'Resposta esperada do Muse: "Entendido: responderei em português claro e direto, com estrutura organizada em títulos e listas, pedindo até 3 esclarecimentos sempre que faltar contexto."',
        },
        commonMistakes: [
          {
            mistake: 'Deixar o idioma padrão em inglês e obter roteiros com expressões traduzidas ao pé da letra',
            howToAvoid:
              'Defina o português do Brasil tanto nas configurações quanto na regra inicial do projeto.',
          },
          {
            mistake: 'Misturar testes pessoais com os arquivos oficiais do canal na mesma conversa',
            howToAvoid:
              'Mantenha uma conversa isolada só para testes rápidos e crie um projeto separado para o seu canal.',
          },
        ],
        checklist: [
          'Concluir a instalação da ferramenta sem mensagens de erro',
          'Configurar idioma português brasileiro nas preferências',
          'Localizar o menu de criação de projetos/espaços de trabalho',
          'Rodar o prompt de teste inicial e validar a resposta',
        ],
      },
      {
        id: 'm1-a3',
        globalNumber: 3,
        moduleId: 1,
        lessonNumber: 3,
        title: 'Ativar sua conta com o código de indicação DXNLXV',
        platform: 'Geral',
        skills: ['muse'],
        durationMinutes: 10,
        objective:
          'Concluir o cadastro, aplicar o código de indicação DXNLXV no momento certo e verificar a ativação regular da conta.',
        description:
          'Nesta etapa você finaliza o cadastro da sua conta e aplica o código DXNLXV no campo de indicação/cupom. Benefício informado: 1 milhão de tokens ao usar o código de indicação DXNLXV. Esse benefício refere-se exclusivamente à cota informada pela plataforma no ato da ativação e não garante resultados financeiros ou de alcance.',
        whatYouWillLearn: [
          'Onde localizar o campo de código de indicação durante o cadastro ou ativação',
          'Como copiar e colar DXNLXV sem espaços extras que invalidam o código',
          'Como conferir se o benefício informado foi vinculado corretamente ao perfil',
          'Como gerenciar seus tokens de forma econômica ao longo dos próximos módulos',
        ],
        stepByStep: [
          {
            title: 'Inicie o cadastro na tela oficial de conta',
            detail:
              'Clique em criar conta usando seu e-mail principal e defina uma senha forte exclusiva para o serviço.',
          },
          {
            title: 'Localize o campo "Código de indicação" ou "Convite"',
            detail:
              'Durante o formulário inicial ou na aba de ativação/plano dentro das configurações da conta, procure o campo destinado ao código promocional ou de indicação.',
          },
          {
            title: 'Copie e cole o código DXNLXV exatamente',
            detail:
              'Use o botão "Copiar código" do cartão acima, cole no campo indicado sem espaços antes ou depois e clique em aplicar/confirmar antes de finalizar a etapa.',
          },
          {
            title: 'Verifique a confirmação no painel da conta',
            detail:
              'Acesse a área de saldo ou uso da conta para confirmar a ativação. Lembre-se de que o benefício informado (1 milhão de tokens ao usar o código de indicação DXNLXV) serve para viabilizar seus testes e produções dentro das regras da plataforma, sem garantia de resultado.',
          },
        ],
        musePrompt: `Acabei de ativar minha conta para produzir conteúdos no Muse.
Quero usar meus tokens com inteligência desde o início.
Me dê 5 regras práticas para economizar contexto e tokens sem perder qualidade nos roteiros:
- Como agrupar pedidos em uma única mensagem;
- Quando iniciar um novo chat em vez de estender conversas gigantes;
- Como usar um arquivo de contexto curto e objetivo.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Aluno ativando o cadastro pela primeira vez e configurando boas práticas para não desperdiçar tokens com pedidos vagos.',
          outputSnippet:
            'Plano de economia do Muse: 1) Enviar tema, plataforma e duração juntos; 2) Iniciar nova conversa a cada lote semanal; 3) Manter o contexto fixo abaixo de 400 palavras.',
        },
        commonMistakes: [
          {
            mistake: 'Concluir todo o cadastro pulando o campo de indicação e tentar inserir depois quando não é mais permitido',
            howToAvoid:
              'Leia todas as etapas do onboarding com atenção e aplique DXNLXV antes de confirmar a ativação.',
          },
          {
            mistake: 'Digitar o código errado trocando letras ou deixando espaço no final',
            howToAvoid:
              'Use sempre o botão "Copiar código" para garantir a grafia exata DXNLXV.',
          },
        ],
        checklist: [
          'Copiar o código DXNLXV utilizando o botão de cópia',
          'Inserir o código sem espaços extras durante o cadastro/ativação',
          'Confirmar a ativação da conta e o status na área de perfil',
          'Salvar seu acesso em local seguro',
        ],
        hasReferralBox: true,
      },
    ],
  },
  {
    id: 2,
    title: 'Muse do zero: primeiros passos',
    summary:
      'Entenda como o Muse raciocina, domine a estrutura básica de comandos e organize seus projetos e arquivos de referência.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm2-a1',
        globalNumber: 4,
        moduleId: 2,
        lessonNumber: 1,
        title: 'O que é o Muse e como ele atua como coprodutor do seu canal',
        platform: 'Geral',
        skills: ['muse'],
        durationMinutes: 12,
        objective:
          'Compreender o papel do Muse como assistente de planejamento, roteirização e revisão — e onde a sua curadoria humana é insubstituível.',
        description:
          'Muita gente trata assistentes de IA como máquinas de apertar um botão e publicar qualquer coisa. Aqui você aprende a usar o Muse como uma mesa de redação ágil: ele gera rascunhos, estruturas e variações em segundos, enquanto você toma as decisões editoriais.',
        whatYouWillLearn: [
          'A diferença entre usar IA para conteúdo genérico e usar o Muse com método editorial',
          'Quais tarefas o Muse executa melhor (pesquisa, estrutura, ganchos, variações, revisão)',
          'O que sempre exige revisão humana (veracidade, tom real, políticas das plataformas)',
          'Como pensar em fluxo de trabalho: Contexto → Pedido → Refinamento',
        ],
        stepByStep: [
          {
            title: 'Defina o papel do Muse em cada etapa',
            detail:
              'Liste as quatro etapas da semana de conteúdo: pesquisa de temas, roteiro, legenda/descrição e revisão. O Muse participa de todas, mas nunca publica sem sua leitura final.',
          },
          {
            title: 'Entenda a janela de contexto',
            detail:
              'Tudo o que você escreve na mesma conversa funciona como a memória imediata do Muse. Conversas longas e misturadas deixam as respostas confusas; conversas focadas geram precisão.',
          },
          {
            title: 'Pratique pedir raciocínio antes do texto final',
            detail:
              'Em vez de pedir "faça 10 roteiros", peça primeiro o ângulo, o público e a promessa de cada ideia. Só aprove o roteiro depois de aprovar a ideia.',
          },
        ],
        musePrompt: `Atue como editor-chefe de conteúdo digital.
Estou aprendendo a usar o Muse para estruturar um canal do zero.
Explique, em formato de tabela simples com 3 colunas (Etapa | O que o Muse faz | O que eu devo revisar manualmente), um fluxo realista para publicar 3 vídeos curtos por semana sem perder autenticidade nem violar regras de plataforma.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Canal explicando recursos úteis de celular e produtividade sem jargão técnico.',
          outputSnippet:
            'Etapa Roteiro -> Muse sugere 3 ganchos e divisão por cenas -> Criador revisa se a função realmente existe na versão atual do aplicativo antes de gravar.',
        },
        commonMistakes: [
          {
            mistake: 'Copiar e publicar informações técnicas ou preços gerados sem conferir',
            howToAvoid:
              'Sempre valide dados factuais, especificações e regras vigentes antes de gravar ou legendar.',
          },
          {
            mistake: 'Tratar a primeira resposta como versão definitiva',
            howToAvoid:
              'Use a primeira resposta como rascunho e faça ao menos uma rodada de ajuste de tom e clareza.',
          },
        ],
        checklist: [
          'Mapear onde você atuará como revisor editorial no processo',
          'Rodar o prompt da tabela de fluxo semanal no Muse',
          'Separar mentalmente criação de rascunho vs. aprovação final',
        ],
      },
      {
        id: 'm2-a2',
        globalNumber: 5,
        moduleId: 2,
        lessonNumber: 2,
        title: 'Como conversar e pedir tarefas com clareza (anatomia do pedido)',
        platform: 'Geral',
        skills: ['muse', 'roteiro'],
        durationMinutes: 15,
        objective:
          'Dominar a fórmula de 5 elementos para que o Muse entregue respostas aproveitáveis já na primeira tentativa.',
        description:
          'Pedidos vagos como "crie um Reels bom" geram textos clichês que não prendem atenção. Nesta aula você domina a estrutura Papel + Contexto + Tarefa + Formato + Restrições, aplicável em qualquer interface do Muse.',
        whatYouWillLearn: [
          'Por que prompts genéricos produzem conteúdo robótico e repetitivo',
          'A anatomia dos 5 blocos de um pedido profissional no Muse',
          'Como usar restrições negativas ("não use clichês como...") para limpar o texto',
          'Como iterar pedindo ajustes cirúrgicos sem recomeçar a conversa do zero',
        ],
        stepByStep: [
          {
            title: 'Defina o Papel (Quem o Muse representa)',
            detail:
              'Comece dizendo a função: "Atue como roteirista especialista em vídeos curtos didáticos para TikTok e Reels".',
          },
          {
            title: 'Informe o Contexto (Para quem e sobre o quê)',
            detail:
              'Diga qual é o canal, quem assiste e qual é o nível de conhecimento do público (iniciante, curioso ou avançado).',
          },
          {
            title: 'Especifique a Tarefa e o Formato de saída',
            detail:
              'Peça exatamente como quer ver o resultado: tabela com colunas, tópicos numerados, limite de segundos ou máximo de palavras.',
          },
          {
            title: 'Inclua Restrições claras',
            detail:
              'Diga o que evitar: "Sem saudações como Olá pessoal, sem promessas de ganho garantido e com frases de até 14 palavras".',
          },
        ],
        musePrompt: `Papel: Atue como roteirista de vídeos curtos educativos.
Contexto: Meu canal fala sobre [SEU NICHO] para iniciantes que assistem pelo celular.
Tarefa: Crie 1 roteiro de até 40 segundos explicando [UM PROBLEMA COMUM DO NICHO] e mostrando 3 passos práticos de solução.
Formato: Divida em 4 blocos — Gancho (0-3s), Contexto (3-10s), Passos (10-33s) e Fechamento (33-40s) — indicando o texto falado e a sugestão visual de cada bloco.
Restrições: Não comece com "Você sabia" ou "Oi gente". Use português do Brasil natural e direto.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Tema: "Como liberar espaço no celular sem apagar fotos importantes".',
          outputSnippet:
            'Gancho (0-3s): "Seu celular travou por falta de espaço mesmo depois de apagar fotos?" | Visual: Tela mostrando alerta de armazenamento cheio.',
        },
        commonMistakes: [
          {
            mistake: 'Escrever pedidos de uma linha esperando que o Muse adivinhe duração e plataforma',
            howToAvoid:
              'Informe sempre plataforma, tempo estimado e perfil de quem vai assistir.',
          },
          {
            mistake: 'Não informar o que você NÃO quer no texto',
            howToAvoid:
              'Mantenha uma mini-lista fixa de expressões proibidas em todos os pedidos.',
          },
        ],
        checklist: [
          'Memorizar a fórmula Papel + Contexto + Tarefa + Formato + Restrições',
          'Substituir os colchetes do prompt e testar no Muse com um tema real',
          'Fazer 1 pedido de refinamento após a primeira resposta ("encurte o gancho pela metade")',
        ],
      },
      {
        id: 'm2-a3',
        globalNumber: 6,
        moduleId: 2,
        lessonNumber: 3,
        title: 'Como organizar conversas, projetos e arquivos de referência',
        platform: 'Geral',
        skills: ['muse', 'automacao'],
        durationMinutes: 14,
        objective:
          'Separar projetos, chats temáticos e documentos de referência no Muse para manter memória limpa e produção escalável.',
        description:
          'Quando você começa a produzir para Instagram, TikTok e YouTube ao mesmo tempo, a bagunça nas conversas vira o maior gargalo. Aprenda uma arquitetura simples que funciona em qualquer versão do Muse.',
        whatYouWillLearn: [
          'Quando criar um novo projeto/espaço vs. quando abrir apenas uma nova conversa',
          'Como montar arquivos de referência leves (.txt ou .md) para anexar quando precisar',
          'Padrão de nomenclatura para encontrar qualquer roteiro antigo em segundos',
          'Como arquivar conversas antigas mantendo apenas os modelos vivos à mão',
        ],
        stepByStep: [
          {
            title: 'Crie um Projeto dedicado por canal',
            detail:
              'No painel lateral do Muse, crie um projeto/espaço separado com o nome do canal. Se você tiver dois canais diferentes no futuro, jamais misture os dois no mesmo projeto.',
          },
          {
            title: 'Crie conversas fixas por função',
            detail:
              'Dentro do projeto, mantenha conversas nomeadas por função: "[01] Pesquisa e Pautas", "[02] Roteiros Curtos", "[03] Vídeos Longos YouTube" e "[04] Afiliados e Reviews".',
          },
          {
            title: 'Prepare seu kit de arquivos de referência',
            detail:
              'Crie no computador dois arquivos de texto simples: "identidade-canal.txt" (nicho, público, tom) e "exemplos-aprovados.txt" (2 ou 3 roteiros seus que ficaram ótimos).',
          },
          {
            title: 'Anexe referências no início de novos lotes',
            detail:
              'Sempre que abrir uma conversa nova para produzir a semana, anexe ou cole os dois arquivos curtos de referência antes de pedir novos roteiros.',
          },
        ],
        musePrompt: `Estou organizando meu fluxo dentro do Muse para não misturar tarefas.
Vou anexar ou colar abaixo os dados do meu canal em breve.
Antes disso, crie um modelo enxuto do arquivo "identidade-canal.txt" com no máximo 250 palavras, contendo apenas os campos essenciais que eu preciso preencher uma única vez para anexar sempre que iniciar uma nova conversa de roteiro ou pesquisa.`,
        practicalExample: {
          channelName: 'Cozinha de 10 Minutos',
          scenario:
            'Canal de receitas rápidas organizando pastas e conversas antes de rodar o primeiro lote.',
          outputSnippet:
            'Arquivo identidade-canal.txt gerado com 6 blocos: Nicho, Público-alvo, 3 Pilares, Tom de voz, Palavras proibidas e Plataformas ativas.',
        },
        commonMistakes: [
          {
            mistake: 'Usar um único chat interminável por meses até o Muse perder a coerência',
            howToAvoid:
              'Reinicie os chats por lote semanal ou por módulo funcional, mantendo o arquivo de referência curto.',
          },
          {
            mistake: 'Subir PDFs gigantes de 80 páginas como contexto fixo sem necessidade',
            howToAvoid:
              'Prefira resumos limpos em .txt ou .md com até 1 página por assunto.',
          },
        ],
        checklist: [
          'Criar o projeto dedicado do canal dentro do Muse',
          'Definir os 4 nomes padrão de conversas funcionais',
          'Gerar e salvar seu modelo "identidade-canal.txt" na pasta 01-Contexto-Canal',
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Estruturando o Muse: configuração avançada',
    summary:
      'Transforme o Muse em uma linha editorial personalizada usando instruções de projeto, prompt mestre, regras de tom e modelos reutilizáveis.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm3-a1',
        globalNumber: 7,
        moduleId: 3,
        lessonNumber: 1,
        title: 'Instruções personalizadas e contexto fixo do canal',
        platform: 'Geral',
        skills: ['muse', 'automacao'],
        durationMinutes: 16,
        objective:
          'Configurar as instruções personalizadas/contexto do projeto no Muse para não repetir quem você é em toda mensagem.',
        description:
          'A virada de chave entre uso amador e profissional acontece quando você grava o DNA do canal direto nas instruções do projeto. Assim, toda nova conversa dentro daquele espaço já nasce sabendo para quem fala e como estruturar respostas.',
        whatYouWillLearn: [
          'O que colocar (e o que não colocar) nas instruções personalizadas do projeto',
          'Como escrever o contexto do canal de forma enxuta e de alta aderência',
          'Como testar se o Muse realmente está obedecendo às instruções fixas',
          'Como adaptar se a opção estiver em "Instruções do projeto", "Custom Instructions" ou mensagem inicial fixada',
        ],
        stepByStep: [
          {
            title: 'Localize o campo de instruções do projeto',
            detail:
              'Abra o projeto do seu canal no Muse e procure a área de configurações/instruções do projeto (ou instruções personalizadas do perfil). Caso sua versão não possua campo fixo, use um documento "contexto-mestre.txt" para colar na primeira mensagem de cada conversa.',
          },
          {
            title: 'Redija os 4 blocos do contexto fixo',
            detail:
              'Estruture exatamente em 4 partes: 1) Identidade do canal e nicho; 2) Perfil exato do espectador; 3) Padrão de qualidade e ética (sem promessas enganosas); 4) Formato padrão de resposta.',
          },
          {
            title: 'Cole o contexto usando o gerador abaixo',
            detail:
              'Primeiro peça ao Muse para refinar suas respostas no prompt desta aula, revise linha por linha e cole o texto final nas instruções/contexto do projeto.',
          },
          {
            title: 'Faça o teste cego em uma nova conversa',
            detail:
              'Abra um chat novo dentro do projeto e peça apenas: "Sugira 2 temas de Reels para esta semana". Se as sugestões já vierem com seu tom e nicho sem você explicar nada, a configuração funcionou.',
          },
        ],
        musePrompt: `Quero criar o texto definitivo para colar nas instruções/contexto do meu projeto no Muse.
Aqui estão meus dados brutos:
- Nome provisório do canal: [NOME]
- Nicho principal: [NICHO]
- Público que quero ajudar: [PÚBLICO]
- Plataformas prioritárias: [Instagram / TikTok / YouTube]
- Estilo de comunicação: [ex.: direto, didático, curioso, sem exageros]

Transforme isso em um bloco de "Instruções do Projeto" com no máximo 1.500 caracteres, em segunda pessoa ("Você é..."), incluindo regras rígidas de clareza, português natural do Brasil e proibição de promessas garantidas de dinheiro ou viralização.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Configurando as instruções fixas do projeto para não precisar explicar o nicho a cada novo roteiro.',
          outputSnippet:
            'Bloco salvo nas instruções: "Você é o editor de roteiros do Radar Casa Prática, canal voltado a moradores de apartamentos pequenos buscando organização e utilidades acessíveis. Fale de forma prática, visual e honesta, sem exageros comerciais."',
        },
        commonMistakes: [
          {
            mistake: 'Colocar regras contraditórias nas instruções (ex.: "seja super formal" e "use gírias jovens")',
            howToAvoid:
              'Escolha no máximo 3 adjetivos compatíveis para definir o tom de voz.',
          },
          {
            mistake: 'Esquecer de atualizar o contexto quando o canal muda de foco',
            howToAvoid:
              'Revise suas instruções personalizadas uma vez por mês.',
          },
        ],
        checklist: [
          'Preencher o prompt com os dados do seu canal e gerar o bloco de instruções',
          'Colar o bloco nas instruções/contexto do projeto no Muse',
          'Abrir um chat novo e validar com o teste cego se o contexto foi absorvido',
        ],
      },
      {
        id: 'm3-a2',
        globalNumber: 8,
        moduleId: 3,
        lessonNumber: 2,
        title: 'Construindo o Prompt Mestre do Canal',
        platform: 'Geral',
        skills: ['muse', 'roteiro'],
        durationMinutes: 17,
        objective:
          'Criar um prompt mestre padronizado que transforma qualquer ideia solta em pacote completo de publicação.',
        description:
          'Com o contexto fixo configurado, o próximo passo é ter um Prompt Mestre único para geração de peças. Em uma única execução, ele entrega ângulos de gancho, roteiro decupado, legenda e sugestão de capa.',
        whatYouWillLearn: [
          'A diferença entre instruções fixas (quem somos) e Prompt Mestre (como produzimos cada peça)',
          'Como parametrizar variáveis entre colchetes para trocar apenas tema e plataforma',
          'Como exigir saída estruturada que agiliza gravação, edição e legenda',
          'Como versionar seu Prompt Mestre conforme você descobre o que funciona melhor',
        ],
        stepByStep: [
          {
            title: 'Liste tudo o que você precisa por vídeo',
            detail:
              'Antes de escrever o prompt, confirme os entregáveis padrão: 3 opções de gancho, roteiro cronometrado por cenas, texto na tela, legenda da postagem e ideia de capa.',
          },
          {
            title: 'Defina as variáveis de entrada',
            detail:
              'Deixe no topo do Prompt Mestre apenas 4 campos preenchíveis: [TEMA], [PLATAFORMA], [DURACAO] e [OBJETIVO_DA_PECA] (ex.: salvar, comentar, clicar no link da bio).',
          },
          {
            title: 'Teste o Prompt Mestre com 1 tema real',
            detail:
              'Rode o prompt abaixo no seu projeto já configurado e verifique se alguma seção veio longa demais ou vaga.',
          },
          {
            title: 'Salve como v1.0 na pasta de contexto',
            detail:
              'Guarde a versão aprovada em "01-Contexto-Canal/prompt-mestre-v1.txt" para copiar e colar em segundos nos próximos lotes.',
          },
        ],
        musePrompt: `Execute o Prompt Mestre do canal com os parâmetros abaixo:
- Tema: [TEMA DO VÍDEO]
- Plataforma alvo: [Instagram Reels / TikTok / YouTube Shorts]
- Duração máxima: [35 segundos]
- Ação desejada ao final: [ex.: salvar o vídeo / comentar palavra-chave / conferir comparativo]

Entregue exatamente nesta ordem:
1) 3 opções de gancho para os primeiros 3 segundos (máx. 11 palavras cada);
2) Roteiro completo em tabela (Tempo | Texto falado | Texto na tela | Cena sugerida);
3) Legenda pronta para publicar com 2 parágrafos curtos e 4 palavras-chave naturais do tema;
4) Sugestão de título de capa com até 4 palavras.`,
        practicalExample: {
          channelName: 'Finanças sem Enrolação (Educacional)',
          scenario:
            'Gerando peça completa sobre "3 assinaturas esquecidas que pesam no cartão" para Reels de 35s.',
          outputSnippet:
            'Saída entregue em tabela de 5 linhas cronometradas (0-3s até 28-35s), com 3 ganchos comparáveis lado a lado e legenda limpa pronta para copiar.',
        },
        commonMistakes: [
          {
            mistake: 'Criar um Prompt Mestre tão complexo que pede 15 coisas diferentes e perde profundidade no roteiro',
            howToAvoid:
              'Limite o Prompt Mestre aos 4 entregáveis essenciais que você realmente usa na edição.',
          },
          {
            mistake: 'Nunca atualizar o Prompt Mestre após perceber falhas recorrentes nas respostas',
            howToAvoid:
              'Sempre que corrigir algo duas vezes no chat, incorpore a correção direto no texto do Prompt Mestre.',
          },
        ],
        checklist: [
          'Personalizar as 4 variáveis e rodar o Prompt Mestre no Muse',
          'Avaliar se a leitura em voz alta cabe na duração escolhida',
          'Salvar o arquivo "prompt-mestre-v1.txt" para reutilização',
        ],
      },
      {
        id: 'm3-a3',
        globalNumber: 9,
        moduleId: 3,
        lessonNumber: 3,
        title: 'Tom de voz, glossário e regras rígidas de qualidade',
        platform: 'Geral',
        skills: ['muse', 'roteiro'],
        durationMinutes: 14,
        objective:
          'Calibrar a personalidade verbal do seu canal no Muse e eliminar vícios artificiais de texto gerado por IA.',
        description:
          'Textos padrão de IA têm marcas fáceis de reconhecer: adjetivos exagerados, frases longas e palavras como "revolucionário" ou "desvende". Nesta aula você cria um filtro de tom de voz e uma lista negra de expressões.',
        whatYouWillLearn: [
          'Como identificar as palavras que denunciam texto artificial em português',
          'Como definir ritmo de frase (frases curtas vs. explicativas) para locução natural',
          'Como incluir exemplos reais ("few-shot") do jeito que você quer que o Muse escreva',
          'Como aplicar regras de conformidade ética e editorial no tom do canal',
        ],
        stepByStep: [
          {
            title: 'Monte sua lista de expressões banidas',
            detail:
              'Anote termos que não combinam com fala humana natural: "no mundo acelerado de hoje", "eleve seu nível", "segredo infalível", "imperdível", "dinheiro fácil".',
          },
          {
            title: 'Defina 3 referências de estilo',
            detail:
              'Descreva como um amigo experiente explicaria o tema em um café: ritmo direto, exemplos cotidianos, zero jargão corporativo desnecessário.',
          },
          {
            title: 'Peça ao Muse para criar seu Guia de Tom de Voz',
            detail:
              'Use o prompt desta aula para transformar suas preferências em um bloco de regras + 2 exemplos "antes e depois".',
          },
          {
            title: 'Anexe ou incorpore às instruções do projeto',
            detail:
              'Adicione o resumo de 5 linhas das regras de tom no final das instruções do projeto no Muse.',
          },
        ],
        musePrompt: `Atue como editor linguístico de roteiros falados em português do Brasil.
Quero criar o Guia de Tom de Voz do meu canal para evitar textos com cara de robô.
Considere que meu canal tem perfil [ex.: prático, direto e transparente].

Crie:
1) Uma lista com 10 expressões clichês de IA que ficam proibidas nos meus roteiros;
2) 5 regras objetivas de escrita para fala (tamanho de frase, pontuação e vocabulário);
3) Um exemplo "Como NÃO escrever" vs. "Como escrever no tom do canal" sobre um tema qualquer do meu nicho.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Transformando um parágrafo artificial sobre organizadores de gaveta em fala natural para vídeo.',
          outputSnippet:
            'Antes: "Descubra o segredo revolucionário para transformar seu lar!" | Depois: "Se a sua gaveta de talheres trava toda manhã, esse separador ajustável resolve em dois minutos."',
        },
        commonMistakes: [
          {
            mistake: 'Achar que o Muse entende "seja natural" sem você mostrar um exemplo concreto',
            howToAvoid:
              'Sempre inclua 1 ou 2 frases de exemplo mostrando exatamente a cadência que você aprova.',
          },
          {
            mistake: 'Deixar adjetivos exagerados em vídeos de análise ou afiliados',
            howToAvoid:
              'Troque adjetivos vazios por fatos observáveis (tamanho, material, limite de peso, facilidade de limpeza).',
          },
        ],
        checklist: [
          'Gerar sua lista de 10 expressões proibidas',
          'Validar o exemplo antes/depois para o seu nicho',
          'Atualizar as instruções do projeto no Muse com as regras de tom',
        ],
      },
      {
        id: 'm3-a4',
        globalNumber: 10,
        moduleId: 3,
        lessonNumber: 4,
        title: 'Rotinas e modelos reutilizáveis de pedido (comandos rápidos)',
        platform: 'Geral',
        skills: ['muse', 'automacao'],
        durationMinutes: 13,
        objective:
          'Criar atalhos textuais ("comandos rápidos") para acionar fluxos complexos no Muse usando apenas duas linhas.',
        description:
          'Em vez de copiar blocos enormes de texto todo dia, você pode ensinar ao projeto comandos curtos como "/pautas", "/roteiro", "/revisar" ou "/adaptar". Isso acelera sua rotina semanal mantendo o padrão intacto.',
        whatYouWillLearn: [
          'Como definir palavras-gatilho simples nas instruções do projeto',
          'Os 4 comandos essenciais da rotina semanal: pesquisar, roteirizar, adaptar e revisar',
          'Como armazenar seus modelos em um bloco de notas rápido ou documento único',
          'Como manter consistência mesmo trocando de conversa',
        ],
        stepByStep: [
          {
            title: 'Escolha 4 comandos fáceis de lembrar',
            detail:
              'Por exemplo: [MODO PAUTA], [MODO ROTEIRO], [MODO CARROSSEL] e [MODO REVISÃO]. Evite criar dezenas de atalhos que você vai esquecer.',
          },
          {
            title: 'Documente o comportamento de cada comando',
            detail:
              'Use o prompt abaixo para gerar a definição curta de cada modo de operação.',
          },
          {
            title: 'Salve o bloco de modos no projeto',
            detail:
              'Cole no campo de instruções do projeto (se houver espaço) ou deixe salvo como primeiro arquivo fixado no topo da sua pasta de trabalho.',
          },
          {
            title: 'Teste acionando dois modos na mesma sessão',
            detail:
              'Escreva "[MODO PAUTA]: organize 3 ideias sobre..." e depois "[MODO ROTEIRO]: desenvolva a ideia 2 para Reels".',
          },
        ],
        musePrompt: `Quero criar 4 comandos rápidos para acelerar minha produção semanal no Muse.
Escreva uma definição curta e precisa (máx. 4 linhas por comando) para eu guardar no meu projeto:
1) [MODO PAUTA] -> gera 5 ângulos inéditos com gancho provisório sobre um tema;
2) [MODO ROTEIRO] -> transforma 1 tema aprovado em roteiro decupado para vídeo curto;
3) [MODO CARROSSEL] -> converte o mesmo tema em 7 slides objetivos para Instagram;
4) [MODO REVISÃO] -> critica o roteiro apontando pontos confusos, excesso de palavras ou riscos às regras das plataformas.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Criador disparando comandos curtos em uma sessão de 30 minutos para fechar pauta e roteiro.',
          outputSnippet:
            'Comando digitado: "[MODO REVISÃO]: analise este roteiro de 40s sobre backups na nuvem." -> O Muse devolve 3 cortes de frase e 1 melhoria no gancho.',
        },
        commonMistakes: [
          {
            mistake: 'Criar 20 comandos diferentes e gastar mais tempo consultando a lista do que produzindo',
            howToAvoid:
              'Fique apenas com os 4 comandos centrais até dominar o fluxo diário.',
          },
          {
            mistake: 'Usar o comando esperando mágica sem fornecer o tema específico depois dos dois pontos',
            howToAvoid:
              'Sempre passe o tema, duração ou rascunho logo após o marcador do modo.',
          },
        ],
        checklist: [
          'Gerar a definição dos 4 comandos rápidos no Muse',
          'Salvar o arquivo "comandos-rapidos.txt" na pasta de contexto',
          'Testar ao menos 2 comandos em sequência em uma nova conversa',
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Pesquisa de nicho e conteúdos com potencial viral',
    summary:
      'Use o Muse para minerar pautas relevantes, decodificar formatos que retêm atenção e montar um banco de testes contínuo.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm4-a1',
        globalNumber: 11,
        moduleId: 4,
        lessonNumber: 1,
        title: 'Minerando subtemas e perguntas reais do público com o Muse',
        platform: 'Geral',
        skills: ['muse', 'roteiro'],
        durationMinutes: 15,
        objective:
          'Descobrir ângulos de conteúdo com alta curiosidade e utilidade prática sem depender de sorte ou inspiração.',
        description:
          'Conteúdos com maior potencial de compartilhamento costumam nascer de dúvidas reais, frustrações cotidianas ou descobertas contraintuitivas. Aprenda a usar o Muse para mapear dezenas de subtemas específicos dentro do seu nicho.',
        whatYouWillLearn: [
          'Como evitar temas amplos demais que competem com tudo e não conectam com ninguém',
          'A técnica da árvore de subtemas (1 nicho → 3 pilares → 30 perguntas específicas)',
          'Como identificar temas com potencial de salvamento e compartilhamento',
          'Como filtrar ideias que funcionam visualmente em vídeo',
        ],
        stepByStep: [
          {
            title: 'Liste 3 situações reais do dia a dia do seu público',
            detail:
              'Pense no momento exato em que a pessoa busca ajuda ou entretenimento sobre o seu tema no Instagram, TikTok ou YouTube.',
          },
          {
            title: 'Execute a mineração em matriz com o Muse',
            detail:
              'Peça ao Muse para cruzar 3 pilares editoriais com 4 gatilhos de interesse: erro comum, mito vs. fato, economia de tempo/dinheiro e passo a passo rápido.',
          },
          {
            title: 'Pontue pela facilidade de mostrar na tela',
            detail:
              'Dê prioridade às ideias que podem ser demonstradas visualmente com objetos, telas, comparações ou cenas claras — não apenas falando conceitos abstratos.',
          },
        ],
        musePrompt: `Atue como estrategista editorial para vídeos curtos.
Meu nicho é [SEU NICHO] e meu público são [SEU PÚBLICO].
Construa uma matriz de 16 ideias específicas de conteúdo divididas em 4 categorias (4 ideias por categoria):
1) Erros silenciosos que quase todo iniciante comete
2) Comparações práticas ("Opção A vs. Opção B")
3) Tutoriais rápidos de 1 problema específico
4) Mitos comuns desmentidos com lógica simples

Para cada ideia, informe: Título de trabalho + Por que alguém salvaria ou compartilharia este conteúdo. Não prometa resultados garantidos.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Canal sobre métodos caseiros de café filtrando ideias além do básico "como passar café".',
          outputSnippet:
            'Ideia gerada (Erro silencioso): "Por que ferver a água no máximo deixa seu café amargo mesmo usando pó especial" -> Alto potencial de salvamento por resolver um erro diário imediato.',
        },
        commonMistakes: [
          {
            mistake: 'Escolher temas genéricos como "5 dicas para ser mais produtivo"',
            howToAvoid:
              'Especifique o cenário: "Como organizar a mesa de estudos em 5 minutos antes de trabalhar".',
          },
          {
            mistake: 'Produzir pautas que só você acha interessantes sem checar se resolvem dúvida real',
            howToAvoid:
              'Leia comentários de vídeos do seu nicho para validar se a dor realmente aparece nas perguntas do público.',
          },
        ],
        checklist: [
          'Rodar a matriz de 16 ideias no Muse para o seu nicho',
          'Selecionar as 6 ideias mais visuais e práticas',
          'Registrar os temas escolhidos no seu banco de pautas',
        ],
      },
      {
        id: 'm4-a2',
        globalNumber: 12,
        moduleId: 4,
        lessonNumber: 2,
        title: 'Decodificando concorrentes e formatos de alta retenção com o Muse',
        platform: 'Geral',
        skills: ['muse', 'roteiro'],
        durationMinutes: 16,
        objective:
          'Analisar a estrutura invisível de conteúdos que performam bem no seu nicho para criar formatos autorais éticos.',
        description:
          'Aprender com canais consolidados não significa copiar textos ou vídeos — o que é antiético e arriscado nas políticas das plataformas. Significa entender a mecânica de ritmo, gancho e promessa usando o Muse como analista.',
        whatYouWillLearn: [
          'Como observar 5 vídeos do seu nicho anotando ritmo, duração e estrutura',
          'Como pedir ao Muse para extrair o "esqueleto reutilizável" sem copiar conteúdo alheio',
          'Como identificar formatos replicáveis (lista visual, react educativo, estudo de caso, demonstração)',
          'Limites éticos e de direitos autorais ao usar referências',
        ],
        stepByStep: [
          {
            title: 'Selecione 3 a 5 referências públicas do seu tema',
            detail:
              'Assista a vídeos recentes do seu nicho que tiveram boa interação nos comentários e anote em texto simples: o que aparece nos 3 primeiros segundos, quanto tempo dura e como termina.',
          },
          {
            title: 'Descreva a estrutura para o Muse',
            detail:
              'Cole suas anotações descritivas no Muse usando o prompt desta aula (sem copiar roteiro literal de terceiros).',
          },
          {
            title: 'Extraia 2 moldes autorais para testar',
            detail:
              'Peça ao Muse para propor 2 formatos originais do seu canal inspirados na dinâmica de retenção observada.',
          },
        ],
        musePrompt: `Atue como analista de formatos audiovisuais.
Observei 3 vídeos públicos do meu nicho e anotei apenas a estrutura deles:
- Referência 1: [ex.: começa mostrando o erro na tela por 2s, explica o porquê em 20s com 4 cortes rápidos e termina com checklist na tela]
- Referência 2: [descreva o ritmo e a abertura]
- Referência 3: [descreva o ritmo e a abertura]

Com base nessas dinâmicas (sem copiar frases nem conteúdo alheio), desenhe 2 moldes de formato autoral para o meu canal, explicando:
1) Estrutura segundo a segundo;
2) Tipo de gancho visual que combina com o molde;
3) Qual pilar do meu nicho encaixa melhor em cada molde.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Analisando vídeos curtos de organização que usam "Antes / Caos real" nos primeiros 2 segundos.',
          outputSnippet:
            'Molde autoral criado: "Teste de 15 segundos" — abre mostrando o problema real, aplica a solução sem cortes mágicos falsos e encerra mostrando o resultado sob uso cotidiano.',
        },
        commonMistakes: [
          {
            mistake: 'Replicar palavra por palavra o roteiro ou baixar vídeo de outro criador para repostar',
            howToAvoid:
              'Respeite direitos autorais e políticas de conteúdo original: modele apenas a estrutura narrativa e produza sua própria abordagem.',
          },
          {
            mistake: 'Copiar formatos de nichos completamente incompatíveis (ex.: humor rápido para explicação técnica densa)',
            howToAvoid:
              'Adapte o ritmo à complexidade do que você está ensinando.',
          },
        ],
        checklist: [
          'Observar e anotar a estrutura de 3 referências do seu nicho',
          'Rodar o prompt de extração de moldes autorais no Muse',
          'Definir 2 formatos fixos para testar nas próximas 2 semanas',
        ],
      },
      {
        id: 'm4-a3',
        globalNumber: 13,
        moduleId: 4,
        lessonNumber: 3,
        title: 'Banco de ideias priorizado e calendário de testes',
        platform: 'Geral',
        skills: ['muse', 'automacao'],
        durationMinutes: 14,
        objective:
          'Organizar todas as ideias geradas em um banco priorizado e definir quais formatos testar primeiro.',
        description:
          'Ter 100 ideias soltas não ajuda se você não sabe o que gravar amanhã. Fechamos este módulo montando um banco enxuto no Muse com pontuação de esforço vs. potencial de interesse para planejar sua primeira bateria de testes.',
        whatYouWillLearn: [
          'Como classificar pautas por nível de esforço de produção (Baixo, Médio, Alto)',
          'Como equilibrar conteúdos de descoberta (alcance) com conteúdos de profundidade (conexão)',
          'Como montar uma fila de 12 testes iniciais sem sobrecarregar sua semana',
          'Por que testar variações é mais realista do que buscar "o vídeo perfeito"',
        ],
        stepByStep: [
          {
            title: 'Reúna suas ideias das duas aulas anteriores',
            detail:
              'Pegue as melhores 12 a 16 ideias que você separou no banco de pautas.',
          },
          {
            title: 'Peça ao Muse para classificar em matriz de prioridade',
            detail:
              'Solicite uma tabela separando cada ideia por Formato (Reels/TikTok/Shorts), Esforço de produção e Objetivo editorial (Atrair novos olhares vs. Aprofundar confiança).',
          },
          {
            title: 'Monte a sequência das 2 primeiras semanas de teste',
            detail:
              'Alterne formatos rápidos de fazer com 1 formato mais caprichado por semana, garantindo que você consiga cumprir o plano sem atrasos.',
          },
        ],
        musePrompt: `Aqui estão [12] ideias de conteúdo do meu nicho:
[COLE SUA LISTA DE IDEIAS]

Organize essas ideias em uma tabela de priorização de testes com as colunas:
1) Ordem sugerida (1 a 12)
2) Ideia / Título de trabalho
3) Formato ideal (Vídeo curto 30s | Carrossel | Vídeo longo)
4) Esforço de produção (Baixo / Médio)
5) Papel no canal (Descoberta | Utilidade | Conexão)

Regra: alterne os papéis e priorize opções de esforço Baixo/Médio nas 4 primeiras posições para ganhar ritmo de publicação.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Sequenciando 12 ideias antes de começar a escrever os roteiros do Módulo 5.',
          outputSnippet:
            'Semana 1 priorizada: #1 Mito da água fervendo (30s, Esforço Baixo, Descoberta) -> #2 Guia de moagem em 7 slides (Carrossel, Esforço Médio, Utilidade).',
        },
        commonMistakes: [
          {
            mistake: 'Colocar apenas produções complexas e demoradas logo na primeira semana',
            howToAvoid:
              'Comece com peças de esforço baixo/médio para construir o hábito de publicar e medir respostas reais.',
          },
          {
            mistake: 'Tratar hipóteses de conteúdo viral como garantia de resultado',
            howToAvoid:
              'Encare cada peça como um experimento controlado que traz dados para a próxima rodada.',
          },
        ],
        checklist: [
          'Consolidar pelo menos 12 ideias no banco',
          'Rodar a priorização em tabela com o Muse',
          'Definir a ordem dos 4 primeiros conteúdos a produzir',
        ],
      },
    ],
  },
];
