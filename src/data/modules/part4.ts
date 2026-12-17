import { CourseModule } from '../../types/course';

export const MODULES_PART_4: CourseModule[] = [
  {
    id: 13,
    title: 'Bônus Afiliados I: Shopee e Mercado Livre com o Muse',
    summary:
      'Entenda programas oficiais de afiliados, crie roteiros de review e comparativo honesto no Muse e divulgue links com transparência (#publi) dentro das regras.',
    platformFocus: 'Geral',
    lessons: [
      {
        id: 'm13-a1',
        globalNumber: 43,
        moduleId: 13,
        lessonNumber: 1,
        title: 'Como funcionam programas de afiliados (Shopee e Mercado Livre) com realismo',
        platform: 'Geral',
        skills: ['afiliados', 'muse'],
        durationMinutes: 15,
        objective:
          'Compreender o modelo de comissionamento por indicação, janelas de atribuição, critérios éticos de curadoria e expectativas realistas.',
        description:
          'Programas de afiliados permitem receber uma comissão percentual quando alguém compra através do seu link oficial rastreado, sem pagar nada a mais por isso. Nesta aula você entende a mecânica real, sem promessas de dinheiro fácil.',
        whatYouWillLearn: [
          'Como funciona o rastreamento por link de afiliado e janela de cookie/atribuição',
          'Diferenças gerais entre Shopee Afiliados e Programa de Afiliados do Mercado Livre',
          'Critérios éticos para escolher produtos realmente úteis alinhados ao seu nicho',
          'Por que comissões variam por categoria e dependem de execução, tráfego qualificado e regras vigentes',
        ],
        stepByStep: [
          {
            title: 'Mapeie produtos ligados diretamente ao seu canal',
            detail:
              'Se o seu canal fala de café, indique moedores, balanças ou filtros — nunca saia postando eletrônicos aleatórios só por comissão alta.',
          },
          {
            title: 'Peça ao Muse uma matriz de seleção de produtos do nicho',
            detail:
              'Liste categorias de preço acessível e alta utilidade prática que geram interesse genuíno em vídeos curtos.',
          },
          {
            title: 'Leia os termos vigentes de cada programa',
            detail:
              'Confira taxas atualizadas, regras de saque, restrições de tráfego pago e proibição de autocompra antes de começar a divulgar.',
          },
        ],
        musePrompt: `Atue como consultor editorial especializado em recomendações de produtos e afiliados éticos.
Meu canal trata de: [SEU NICHO]
Público-alvo: [SEU PÚBLICO]

Liste 10 categorias de produtos úteis da Shopee ou Mercado Livre que combinam naturalmente com vídeos educativos do meu nicho.
Para cada categoria, informe:
1) Qual problema cotidiano o produto resolve;
2) Que tipo de vídeo demonstrativo ou comparativo funciona bem sem apelo exagerado;
3) Um critério técnico que devo checar nas avaliações dos compradores antes de recomendar qualquer modelo.
Lembrete: nunca prometa ganhos financeiros garantidos.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Selecionando produtos coerentes com organização de apartamentos pequenos.',
          outputSnippet:
            'Categoria: Organizador acrílico modular de geladeira | Problema: desperdício no fundo da prateleira | Critério de checagem: espessura do acrílico e medidas reais em centímetros.',
        },
        commonMistakes: [
          {
            mistake: 'Indicar produtos ruins com avaliações negativas apenas porque pagam comissão maior',
            howToAvoid:
              'Recomende somente itens que você testou ou cuja ficha técnica e avaliações verificadas sejam consistentes.',
          },
          {
            mistake: 'Achar que basta colar links aleatórios sem construir conteúdo útil e audiência primeiro',
            howToAvoid:
              'Construa utilidade e confiança em cada vídeo; a recomendação é consequência natural da demonstração honesta.',
          },
        ],
        checklist: [
          'Mapear de 5 a 10 categorias de produtos coerentes com o seu nicho',
          'Rodar o prompt de curadoria ética no Muse',
          'Ler os termos e regras oficiais dos programas antes de iniciar divulgações',
        ],
      },
      {
        id: 'm13-a2',
        globalNumber: 44,
        moduleId: 13,
        lessonNumber: 2,
        title: 'Cadastro nos programas oficiais e geração organizada de links',
        platform: 'Geral',
        skills: ['afiliados', 'automacao'],
        durationMinutes: 14,
        objective:
          'Realizar o cadastro exclusivamente pelos portais oficiais da Shopee e Mercado Livre e organizar seus links encurtados com tags de campanha.',
        description:
          'Nunca use intermediários duvidosos para gerar links de afiliado. Aqui você organiza seu cadastro direto nos portais oficiais, entende como usar sub-IDs/tags para rastrear de qual rede veio o clique e cria sua planilha de catálogo.',
        whatYouWillLearn: [
          'Onde acessar os portais oficiais de afiliados da Shopee e Mercado Livre (verificando domínio oficial)',
          'Requisitos comuns de cadastro (perfis públicos ativos, dados fiscais/bancários corretos)',
          'Como gerar links rastreáveis usando parâmetros/sub-IDs por plataforma (ex.: ig, ttk, yt)',
          'Como montar uma página simples de links ou vitrine organizada para a bio',
        ],
        stepByStep: [
          {
            title: 'Acesse apenas os portais oficiais dos programas',
            detail:
              'Pesquise diretamente nos sites oficiais da Shopee (Programa de Afiliados Shopee) e Mercado Livre (Programa de Afiliados Mercado Livre) e preencha seu cadastro com seus perfis reais.',
          },
          {
            title: 'Aprenda a gerar o link com identificador de origem',
            detail:
              'Sempre que o portal permitir adicionar uma tag ou Sub-ID (ex.: "reels-ep12" ou "yt-video03"), preencha para saber depois qual conteúdo gerou mais cliques.',
          },
          {
            title: 'Organize seu catálogo de links em documento único',
            detail:
              'Salve Produto | Loja | Link Oficial Gerado | Data de verificação (para evitar divulgar links de anúncios que esgotaram).',
          },
        ],
        musePrompt: `Estou organizando meu catálogo de links de afiliado para Shopee e Mercado Livre.
Crie um modelo de organização (tabela em texto/Markdown) e um padrão curto de Sub-IDs / tags de rastreamento para eu identificar facilmente:
1) Plataforma de origem (Instagram, TikTok ou YouTube);
2) Formato da postagem (Reels, Stories, Shorts, Vídeo Longo);
3) Código do episódio ou produto.
Inclua também um checklist rápido de conferência antes de colocar qualquer link na bio ou descrição.`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Padronizando Sub-IDs antes de publicar review comparativo de duas balanças digitais.',
          outputSnippet:
            'Padrão Sub-ID: "yt_longo_balanca01" | "ig_reels_balanca01" | Conferência: checar estoque ativo e evitar prometer preço fixo no vídeo (já que preços variam).',
        },
        commonMistakes: [
          {
            mistake: 'Falar no vídeo "custa exatamente R$ 29,90" quando o preço muda diariamente nas lojas',
            howToAvoid:
              'Diga "na faixa de preço atual quando gravei" ou "confira o valor atualizado no link oficial".',
          },
          {
            mistake: 'Usar encurtadores suspeitos que bloqueiam o link ou quebram a atribuição da loja',
            howToAvoid:
              'Use o próprio gerador de link curto oficial da Shopee ou do Mercado Livre.',
          },
        ],
        checklist: [
          'Conferir os requisitos nos portais oficiais da Shopee e Mercado Livre',
          'Definir seu padrão de Sub-IDs/tags por plataforma com o Muse',
          'Criar sua tabela local de catálogo de links e checagem de estoque',
        ],
      },
      {
        id: 'm13-a3',
        globalNumber: 45,
        moduleId: 13,
        lessonNumber: 3,
        title: 'Roteiros de review, comparativo e demonstração com o Muse',
        platform: 'Geral',
        skills: ['afiliados', 'roteiro', 'muse'],
        durationMinutes: 17,
        objective:
          'Criar roteiros de demonstração útil, comparativo "vale a pena para quem?" e análise honesta que inclui prós e limitações reais.',
        description:
          'Vídeos que só elogiam um produto parecem propaganda vazia e derrubam a confiança do espectador. Quando você usa o Muse para estruturar análises equilibradas — mostrando pontos fortes e para quem o produto NÃO serve — sua credibilidade cresce.',
        whatYouWillLearn: [
          '3 formatos que educam enquanto recomendam: Demonstração de Problema/Solução, Comparativo Lado a Lado e "3 Pontos Positivos e 2 Limitações"',
          'Como estruturar fichas técnicas e avaliações reais no Muse para gerar roteiros fiéis aos fatos',
          'Por que citar limitações reais aumenta a confiança e reduz devoluções/reclamações',
          'Como fazer a transição natural do review para o link sem pressão agressiva',
        ],
        stepByStep: [
          {
            title: 'Reúna os fatos reais do produto antes de abrir o Muse',
            detail:
              'Anote especificações oficiais, dimensões, materiais, pontos positivos observados e limitações reais citadas em uso.',
          },
          {
            title: 'Cole os fatos no Muse usando o prompt de Review Honesto',
            detail:
              'Proíba o Muse de inventar características que você não informou.',
          },
          {
            title: 'Inclua o bloco "Para quem faz sentido vs. para quem não recomendo"',
            detail:
              'Esse critério diferencia uma curadoria útil de um anúncio genérico.',
          },
        ],
        musePrompt: `Atue como roteirista de reviews honestos e demonstrações práticas.
Vou te passar apenas FATOS REAIS de um produto — não invente nenhuma especificação que não esteja abaixo:
- Produto: [NOME DO PRODUTO]
- Problema que resolve: [USO PRINCIPAL]
- 3 pontos fortes observados: [LISTE]
- 2 limitações ou cuidados reais: [LISTE]

Crie um roteiro de 45 segundos no formato "Análise Equilibrada":
- [0–4s] Hook mostrando o produto em uso real ou o problema que ele resolve;
- [4–25s] Demonstração dos 3 pontos fortes na prática;
- [25–37s] Transparência: as 2 limitações e para quem NÃO recomendo;
- [37–45s] Fechamento com direcionamento transparente para o link oficial (#publi / link de afiliado).`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Review de mini seladora térmica portátil para embalagens.',
          outputSnippet:
            'Limitação transparente no roteiro: "Ela funciona muito bem em sacos plásticos finos e médios, mas não fecha embalagens grossas tipo alumínio pesado e exige pilhas alcalinas boas para aquecer rápido."',
        },
        commonMistakes: [
          {
            mistake: 'Pedir para a IA fazer review de um produto sem passar ficha técnica e acabar inventando recursos falsos',
            howToAvoid:
              'Sempre forneça os dados reais do produto e exija que o Muse se limite estritamente a eles.',
          },
          {
            mistake: 'Prometer milagres sobre o produto que não correspondem ao uso cotidiano',
            howToAvoid:
              'Mostre expectativas reais de funcionamento e limitações.',
          },
        ],
        checklist: [
          'Levantar ficha técnica, prós e limitações reais de 1 produto do nicho',
          'Gerar um roteiro de Análise Equilibrada no Muse sem inventar especificações',
          'Revisar se o roteiro deixa claro para quem o produto serve e para quem não serve',
        ],
      },
      {
        id: 'm13-a4',
        globalNumber: 46,
        moduleId: 13,
        lessonNumber: 4,
        title: 'Divulgação transparente (#publi), posicionamento de links e análise de cliques',
        platform: 'Geral',
        skills: ['afiliados', 'instagram', 'tiktok', 'youtube'],
        durationMinutes: 15,
        objective:
          'Aplicar boas práticas de transparência (#publi / aviso de afiliado), posicionar links corretamente em cada plataforma e acompanhar métricas sem spam.',
        description:
          'Transparência publicitária não é opcional: ela protege sua conta contra punições, respeita a legislação e o consumidor e constrói autoridade duradoura. Veja onde colocar links em cada rede e como ler relatórios de cliques.',
        whatYouWillLearn: [
          'Como sinalizar claramente links comissionados (#publi, "Contém link de afiliado") no vídeo, legenda e descrição',
          'Onde os links são clicáveis em cada rede (Bio/Stories no Instagram; Bio no TikTok; Descrição/Comentário fixado no YouTube conforme elegibilidade)',
          'Como evitar práticas proibidas (spam em comentários alheios, promessas falsas de desconto, cliques inválidos)',
          'Como cruzar métricas de cliques e taxa de conversão no Muse para ajustar escolhas de produto',
        ],
        stepByStep: [
          {
            title: 'Padronize seus textos de transparência no Muse',
            detail:
              'Crie frases curtas e amigáveis como: "Aviso: os links na bio/descrição são de afiliado (#publi) — você não paga nada extra e apoia o canal."',
          },
          {
            title: 'Respeite onde links funcionam em cada plataforma',
            detail:
              'No Instagram e TikTok, legendas do feed não são clicáveis: oriente de forma simples para o link organizado na bio ou figurinha de link nos Stories (com aviso). No YouTube longo, use a descrição e comentário fixado respeitando os requisitos de recursos avançados da conta.',
          },
          {
            title: 'Acompanhe cliques por Sub-ID semanalmente',
            detail:
              'Veja quais vídeos geram mais cliques por visualização e quais temas atraem curiosos sem intenção real de compra.',
          },
        ],
        musePrompt: `Crie 3 modelos de textos curtos e transparentes para divulgar links de afiliado Shopee/Mercado Livre sem parecer invasivo e cumprindo boas práticas (#publi / aviso de comissão):
1) Para legenda de Instagram Reels + orientação limpa para o link na bio;
2) Para descrição de vídeo no YouTube (bloco organizado com espaço para 3 produtos + aviso transparente);
3) Para figurinha de link nos Stories do Instagram.
Inclua também 5 regras de ouro para nunca cometer spam nem violar políticas de afiliados.`,
        practicalExample: {
          channelName: 'Guia da Tecnologia Simples',
          scenario:
            'Organizando descrição de vídeo comparativo de cabos USB-C no YouTube.',
          outputSnippet:
            '"#publi | Transparência: os links abaixo fazem parte dos programas oficiais de afiliados da Shopee e Mercado Livre. Caso você compre por eles, o canal pode receber uma comissão sem custo adicional para você."',
        },
        commonMistakes: [
          {
            mistake: 'Esconder que o link é de afiliado ou usar títulos enganosos dizendo "grátis" ou "promoção falsa"',
            howToAvoid:
              'Use #publi ou aviso explícito de link de afiliado em todas as divulgações.',
          },
          {
            mistake: 'Sair comentando seu link de afiliado nos vídeos de outros criadores ou grupos sem permissão',
            howToAvoid:
              'Isso configura spam e pode causar suspensão tanto nas redes sociais quanto no programa de afiliados.',
          },
        ],
        checklist: [
          'Gerar seus 3 modelos de aviso transparente (#publi) no Muse',
          'Mapear os locais clicáveis corretos em cada rede que você utiliza',
          'Conferir semanalmente cliques por Sub-ID nos painéis oficiais',
        ],
      },
    ],
  },
  {
    id: 14,
    title: 'Bônus Afiliados II: TikTok Shop + projeto final',
    summary:
      'Integre o Muse ao TikTok Shop dentro das políticas da plataforma, desenhe um plano de monetização responsável e conclua o projeto final de 30 dias.',
    platformFocus: 'TikTok',
    lessons: [
      {
        id: 'm14-a1',
        globalNumber: 47,
        moduleId: 14,
        lessonNumber: 1,
        title: 'Integrando o Muse ao TikTok Shop: produtos, roteiros e regras vigentes',
        platform: 'TikTok',
        skills: ['afiliados', 'tiktok', 'muse'],
        durationMinutes: 17,
        objective:
          'Entender os requisitos do TikTok Shop para criadores, selecionar produtos compatíveis, roteirizar demonstrações práticas e seguir as políticas de comércio da plataforma.',
        description:
          'O TikTok Shop permite marcar produtos elegíveis diretamente nos vídeos curtos e lives de demonstração, sujeito aos requisitos de acesso e regras comerciais da plataforma no país. Aqui você aprende a preparar roteiros nativos no Muse com responsabilidade.',
        whatYouWillLearn: [
          'Como funciona o ecossistema de criadores no TikTok Shop (vitrine, marcação de produto em vídeo e lives)',
          'Critérios de elegibilidade e importância de conferir as exigências atuais dentro do próprio TikTok',
          'Como criar roteiros de demonstração visual focados em uso real e transparência comercial',
          'Políticas críticas do TikTok Shop: proibido promessas médicas/milagrosas, falsas alegações de marca, qualidade do produto vs. entrega real',
        ],
        stepByStep: [
          {
            title: 'Verifique os requisitos vigentes no seu painel do TikTok',
            detail:
              'Antes de tudo, cheque dentro do aplicativo as regras atuais de habilitação da vitrine/TikTok Shop para criadores (idade mínima, conformidade da conta e critérios vigentes).',
          },
          {
            title: 'Selecione produtos com boa reputação e aderência visual',
            detail:
              'Prefira itens cuja utilidade ou funcionamento possa ser claramente demonstrado em 20 a 40 segundos sem exageros.',
          },
          {
            title: 'Gere roteiros de vídeo curto e roteiro de mini-live no Muse',
            detail:
              'Estruture vídeos mostrando o produto resolvendo uma tarefa real e roteiros de demonstração em blocos de 10 minutos para lives temáticas.',
          },
        ],
        musePrompt: `Atue como roteirista especialista em TikTok Shop ético e informativo.
Produto selecionado do catálogo elegível: [NOME DO PRODUTO]
Características reais e verificadas: [LISTE 3 FATOS + 1 CUIDADO/LIMITAÇÃO]

Crie:
1) Um roteiro de vídeo curto (30–40s) com marcação visual clara, mostrando demonstração real de uso + aviso transparente de divulgação comercial, sem promessas médicas, financeiras ou irreais;
2) Um mini-roteiro em 4 blocos para demonstração em live (Apresentação do problema → Teste ao vivo → Resposta a 3 dúvidas comuns de compra → Encerramento sem pressão);
3) Lista de 4 cuidados para não violar políticas comerciais do TikTok Shop.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Roteiro de demonstração real para escova elétrica de limpeza em rejuntes.',
          outputSnippet:
            '0-4s: "Rejunte encardido no canto do box: testei esta escova rotativa por 1 semana." | Bloco de transparência: mostra onde ela limpa fácil e onde ainda exige sabão neutro prévio.',
        },
        commonMistakes: [
          {
            mistake: 'Usar alegações exageradas ou falsas ("cura", "resultado garantido em 100%", "original" para item genérico)',
            howToAvoid:
              'Descreva apenas funções reais comprováveis e respeite estritamente marcas registradas e políticas de conteúdo comercial.',
          },
          {
            mistake: 'Subir vídeos repetitivos só mostrando foto estática da loja com áudio pedindo compra',
            howToAvoid:
              'Demonstre o uso, compare detalhes ou explique dúvidas reais com conteúdo audiovisual genuíno.',
          },
        ],
        checklist: [
          'Conferir elegibilidade e diretrizes oficiais do TikTok Shop no aplicativo',
          'Selecionar 1 produto visualmente demonstrável e verificar reputação do vendedor',
          'Gerar roteiro de vídeo + roteiro de blocos de demonstração no Muse',
        ],
      },
      {
        id: 'm14-a2',
        globalNumber: 48,
        moduleId: 14,
        lessonNumber: 2,
        title: 'Plano de monetização responsável combinando conteúdo e afiliados',
        platform: 'Geral',
        skills: ['afiliados', 'automacao', 'muse'],
        durationMinutes: 15,
        objective:
          'Equilibrar o crescimento editorial do canal com recomendações de afiliado (Shopee, Mercado Livre e TikTok Shop) sem transformar o perfil em panfleto.',
        description:
          'Canais que só postam links comerciais espantam o público; canais que nunca organizam recomendações deixam de monetizar o interesse gerado. Aprenda a combinar os dois mundos com proporção saudável e zero garantias ilusórias.',
        whatYouWillLearn: [
          'A proporção 80/20 (ou 75/25) entre conteúdo puramente educativo/entretenimento e peças com recomendação comercial',
          'Como conectar conteúdos informativos a recomendações úteis de forma orgânica',
          'Diversificação gradual de fontes (programas de parceiros das plataformas, afiliados, futuros produtos próprios)',
          'Gestão realista de expectativas: resultados variam conforme nicho, consistência, qualidade e regras das redes',
        ],
        stepByStep: [
          {
            title: 'Defina sua regra de proporção semanal',
            detail:
              'Por exemplo: em uma semana com 4 publicações, 3 entregam puro conteúdo útil/entretenimento e 1 apresenta um comparativo ou review com links transparentes.',
          },
          {
            title: 'Crie pontes éticas nos conteúdos educativos',
            detail:
              'Quando um tutorial usa uma ferramenta ou utensílio específico que o público pergunta nos comentários, deixe o link catalogado e sinalizado com #publi.',
          },
          {
            title: 'Peça ao Muse um mapa trimestral realista sem metas fantasiosas',
            detail:
              'Foque em metas controláveis por você (número de roteiros, lotes publicados, testes de hook e revisão de métricas), não em promessas de faturamento.',
          },
        ],
        musePrompt: `Atue como estrategista de crescimento sustentável para criadores digitais.
Ajude-me a desenhar um Plano de Monetização Responsável para o canal "[NOME DO CANAL]" combinando conteúdo editorial e afiliados (Shopee, Mercado Livre e/ou TikTok Shop).

Entregue:
1) Regra de proporção semanal entre conteúdo puro e conteúdo com recomendação comercial;
2) 4 formatos onde a recomendação nasce naturalmente de uma dúvida real (sem spam);
3) Um quadro de metas controláveis pelo criador para 90 dias (focadas em produção, testes e qualidade — sem prometer vendas ou renda garantida).`,
        practicalExample: {
          channelName: 'Café & Rotina',
          scenario:
            'Equilibrando 3 vídeos de receitas/técnicas com 1 vídeo comparativo de acessórios por semana.',
          outputSnippet:
            'Proporção 3:1 semanal + meta controlável de 90 dias: completar 36 peças curtas, 12 carrosséis, 6 vídeos longos e 12 revisões de retenção.',
        },
        commonMistakes: [
          {
            mistake: 'Virar "canal de oferta" de um dia para o outro postando 10 links sem contexto',
            howToAvoid:
              'Mantenha o foco na utilidade editorial do canal e respeite a proporção combinada.',
          },
          {
            mistake: 'Planejar despesas pessoais contando com renda futura não garantida de afiliados',
            howToAvoid:
              'Trate resultados comerciais como variáveis e construa sua operação de forma progressiva e sustentável.',
          },
        ],
        checklist: [
          'Definir sua proporção semanal entre conteúdo editorial e recomendações',
          'Gerar o plano de 90 dias com metas controláveis de execução no Muse',
          'Revisar se todas as peças comerciais previstas contam com aviso transparente',
        ],
      },
      {
        id: 'm14-a3',
        globalNumber: 49,
        moduleId: 14,
        lessonNumber: 3,
        title: 'Projeto final: plano completo de 30 dias do seu canal com o Muse',
        platform: 'Geral',
        skills: ['muse', 'automacao', 'producao', 'roteiro'],
        durationMinutes: 22,
        objective:
          'Consolidar tudo o que você configurou ao longo dos 14 módulos em um dossiê executável de 30 dias pronto para colocar no ar.',
        description:
          'Chegamos à conclusão prática da jornada. Nesta aula você roda o Prompt de Consolidação Final no Muse reunindo identidade, instruções do projeto, calendário dos primeiros 30 dias, primeiro lote de roteiros e plano de revisão semanal.',
        whatYouWillLearn: [
          'Como unir contexto, Prompt Mestre, calendário e protocolo de métricas em um único Plano Operacional de 30 dias',
          'Como executar a Semana 1 sem travar na busca pela perfeição',
          'Como revisar os primeiros resultados após 14 e 30 dias mantendo consistência e conformidade',
          'Próximos passos contínuos para evoluir seu sistema dentro do Muse',
        ],
        stepByStep: [
          {
            title: 'Reúna seus arquivos salvos até aqui',
            detail:
              'Tenha em mãos o bloco de Instruções do Projeto, o Prompt Mestre e os pilares escolhidos para o seu canal.',
          },
          {
            title: 'Rode o Prompt de Projeto Final no Muse',
            detail:
              'Preencha suas escolhas de nicho, plataformas e disponibilidade semanal no prompt desta aula para gerar seu Plano Executivo de 30 dias.',
          },
          {
            title: 'Execute os 3 primeiros dias ainda esta semana',
            detail:
              'Abra os perfis ou atualize as bios, produza seu primeiro lote de 3 peças no Muse, agende nos painéis oficiais e marque na agenda a sua primeira revisão de métricas.',
          },
        ],
        musePrompt: `PROJETO FINAL — CONSOLIDAÇÃO DE 30 DIAS.
Com base em todo o perfil do meu canal abaixo:
- Nome e nicho: [NOME E NICHO]
- Plataformas escolhidas: [Instagram / TikTok / YouTube]
- Disponibilidade semanal real: [X HORAS]
- Vai trabalhar com afiliados transparentes? [Sim / Não — quais plataformas]

Gere meu Plano Executivo de 30 Dias estruturado em:
1) Resumo do Posicionamento e Regras de Qualidade;
2) Metas de execução semanal (Semana 1 a Semana 4 — apenas ações sob meu controle);
3) Os 4 primeiros temas exatos para produzir já na Semana 1 (com formato e plataforma de cada um);
4) Checklist da rotina semanal de sexta-feira (métricas + atualização do Muse);
5) Lembrete de conformidade ética, direitos autorais e transparência.`,
        practicalExample: {
          channelName: 'Radar Casa Prática',
          scenario:
            'Dossiê final de 30 dias gerado para colocar o canal em operação consistente.',
          outputSnippet:
            'Semana 1: Perfil e bio prontos + Lote de 3 Reels/Shorts + 1 Carrossel agendados | Sexta dia 14: Revisar retenção 3s dos 6 primeiros vídeos e atualizar Prompt Mestre v1.1.',
        },
        commonMistakes: [
          {
            mistake: 'Guardar o plano perfeito no computador por semanas esperando a câmera ou o momento ideal',
            howToAvoid:
              'Comece com o equipamento e tempo que você tem hoje, aplicando o ciclo de melhoria a cada semana.',
          },
          {
            mistake: 'Abandonar o plano na segunda semana se os primeiros vídeos tiverem poucas visualizações',
            howToAvoid:
              'Os primeiros 30 dias servem para calibrar processo, ritmo e leitura de dados reais; mantenha o plano até a revisão do dia 30.',
          },
        ],
        checklist: [
          'Rodar o Prompt de Consolidação de 30 Dias no Muse',
          'Salvar o Plano Executivo completo na pasta 01-Contexto-Canal',
          'Produzir e agendar os 3 primeiros conteúdos da Semana 1',
          'Marcar na agenda pessoal o dia da primeira revisão de métricas',
        ],
      },
    ],
  },
];
