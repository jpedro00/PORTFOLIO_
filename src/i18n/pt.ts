import type { Dict } from './en';

export const pt: Dict = {
  meta: {
    skip: 'Pular para o conteúdo',
    skipIntro: 'Pular introdução',
    theme: 'Alternar tema',
    lang: 'Read in English',
    langShort: 'EN',
    viewCase: 'Ver case',
    explore: 'Explorar',
    back: 'Voltar ao índice',
    next: 'Próximo sistema',
    icarus: 'TOO CLOSE TO THE SUN.',
    statusActive: 'STATUS // ATIVO',
    statusIdle: 'STATUS // OCIOSO — AGUARDANDO INPUT',
  },

  nav: {
    work: 'Projetos',
    about: 'Sobre',
    contact: 'Contato',
  },

  chapters: {
    hero: 'HERO',
    manifesto: 'MANIFESTO',
    systems: 'SISTEMAS SELECIONADOS',
    provenance: 'PROVENANCE',
    meridian: 'MERIDIANO',
    chronos: 'CHRONOS',
    about: 'SOBRE',
    contact: 'CONTATO',
  },

  hero: {
    eyebrow: 'TECH LEAD & AI ENGINEER',
    intro: 'Idealizo e lidero produtos na TironiTech, conectando inteligência artificial, interfaces e serviços que operam em produção.',
    poleEngA: 'FULL STACK',
    poleEngB: 'DEVELOPER',
    poleIntA: 'AI',
    poleIntB: 'ENGINEER',
    microEng: ['SISTEMAS', 'APIS', 'BANCOS DE DADOS', 'PAGAMENTOS', 'PRODUÇÃO'],
    microInt: ['AGENTES', 'AUTOMAÇÃO', 'INTEGRAÇÃO LLM', 'INTERFACES'],
    balance: 'Equilíbrio Engenharia ↔ Inteligência',
    scroll: 'ROLE',
    cta: 'SISTEMAS SELECIONADOS',
  },

  manifesto: {
    lines: ['Construo sistemas onde', 'interfaces, dados e', 'inteligência se encontram —', 'e os mantenho rodando', 'em produção.'],
  },

  systems: {
    tag: 'SISTEMAS SELECIONADOS',
    intro: 'Quatro sistemas, quatro formatos de problema. Regras reais, usuários reais, produção real.',
  },

  meridian: {
    tag: 'MERIDIANO',
    intro: 'Um desenvolvedor, dois polos. Mova o ponteiro — o campo responde.',
    engTitle: 'SISTEMAS',
    intTitle: 'INTELIGÊNCIA',
    engList: ['React', 'Node.js · Express', 'PostgreSQL', 'APIs REST', 'Pagamentos · PIX', 'Integrações', 'Deploy · Vercel · Render'],
    intList: ['Agentes de IA', 'Automação', 'Integração com LLMs', 'Inteligência comercial', 'Interfaces orientadas a dados', 'Conceitos de previsão'],
    capTitle: 'CAPACIDADES',
    capabilities: [
      { n: '01', t: 'Engenharia de frontend', d: 'Interfaces, dashboards e sistemas administrativos em React — responsivos, multilíngues, componentizados.' },
      { n: '02', t: 'Backend & APIs', d: 'Serviços em Node.js e Express: rotas, autenticação, regras de negócio, integrações externas.' },
      { n: '03', t: 'Bancos de dados', d: 'Modelagem e consultas PostgreSQL para aplicações reais, em Supabase e Neon.' },
      { n: '04', t: 'Pagamentos & automação', d: 'PIX via Mercado Pago, recorrência via Vindi, automações com guardas explícitas.' },
      { n: '05', t: 'Sistemas de IA', d: 'Agentes conectados a dados comerciais reais através de arquiteturas de adaptador.' },
      { n: '06', t: 'Integrações', d: 'Tray, Mercos, Google Ads, WhatsApp — sistemas conversando com sistemas.' },
      { n: '07', t: 'Debugging', d: 'Rastreando comportamento por UI → API → banco → integração, em produção.' },
      { n: '08', t: 'Deploy', d: 'Publicação e manutenção de aplicações em Vercel e Render.' },
    ],
  },

  chronos: {
    tag: 'CHRONOS',
    now: 'PRESENTE',
    entries: [
      {
        period: 'DEZ 2025 —',
        org: 'TironiTech',
        role: 'AI Engineer (ML/DL), Analista e Tester',
        points: [
          'Desenvolvimento e manutenção das aplicações reais da empresa, do frontend ao backend.',
          'APIs REST, autenticação, PostgreSQL e integrações com pagamentos e plataformas de e-commerce.',
          'Investigação e correção de bugs em produção; deploys em Vercel e Render.',
          'Integrações comerciais: rastreamento de conversões de WhatsApp conectado ao Google Ads.',
        ],
      },
      {
        period: '2026 —',
        org: 'TironiTech',
        role: 'Tech Lead & AI Engineer',
        points: ['Direção técnica dos requisitos à validação das entregas.', 'Implementação direta de funcionalidades centrais e integrações de IA.'],
      },
    ],
    education: {
      org: 'FATEC Ourinhos',
      course: 'Análise e Desenvolvimento de Sistemas — 3º semestre, 2025–atual',
    },
  },

  about: {
    tag: 'SOBRE',
    paragraphs: [
      'João Pedro Ferreira Matos é desenvolvedor full-stack na TironiTech e estudante de Análise e Desenvolvimento de Sistemas na FATEC. A maior parte do trabalho acontece dentro de sistemas que já existem: entender código que ele não escreveu, preservar regras que já funcionam, mudar só o necessário — e manter tudo rodando depois do deploy.',
      'Os projetos aqui cobrem formatos de problema diferentes de propósito: pagamentos e automação, IA sobre dados comerciais, segurança Web3, lógica multiplayer. O fio comum é o caminho completo — interface → API → banco → integração → produção.',
    ],
    archiveTitle: 'ARQUIVO',
    archive: {
      'tironitech-site': {
        title: 'Site TironiTech',
        desc: 'Site institucional em três idiomas: seções de parceiros animadas, política de cookies e rastreamento de conversões de WhatsApp no Google Ads.',
      },
      deleteactpro: {
        title: 'DeleteActPro',
        desc: 'Site de produto comercial focado em comunicação e aquisição — landing, mensagem e conversão.',
      },
      fatecconect: {
        title: 'FatecConect',
        desc: 'Comunidade acadêmica: autenticação institucional, papéis para alunos, professores e monitores, chat e feedback.',
      },
      'dna-analyzer': {
        title: 'Analisador de DNA',
        desc: 'Analisador de sequências modular em C — cadastro, análise, ordenação, arquivos e comparação, compilado com Make.',
      },
      'clube-da-rifa': { title: 'Clube da Rifa', desc: 'Ideia própria financiada: SaaS multi-tenant de campanhas e comunidades, em desenvolvimento.' },
      agrogestor: { title: 'AgroGestor', desc: 'Projeto FATEC de gestão rural documentado com 44 requisitos, 30 regras de negócio e UML.' },
    },
  },

  contact: {
    tag: 'CONTATO',
    lines: ['SISTEMAS NUNCA', 'ESTÃO', 'PRONTOS.'],
    sub: 'O próximo começa com uma conversa.',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
  },

  footer: {
    place: 'BRASIL',
    built: 'FEITO COM REACT · TYPESCRIPT · GSAP',
  },

  caseLabels: {
    overview: 'Visão geral',
    problem: 'O problema',
    role: 'Meu papel',
    system: 'Dentro do sistema',
    flow: 'Fluxo',
    challenge: 'A parte difícil',
    decisions: 'Decisões',
    results: 'O que foi entregue',
    stack: 'Stack',
  },

  cases: {
    xnamai: {
      tag: 'PLATAFORMA DE SORTEIOS — PAGAMENTOS & AUTOMAÇÃO',
      title: 'xNaMai Sorteios',
      summary:
        'Plataforma full-stack de sorteios: grades dinâmicas de números, reservas temporárias, pagamentos PIX, clientes recorrentes e automação pós-sorteio.',
      overview:
        'O xNaMai — evolução do código legado NewStore — opera sorteios promocionais de ponta a ponta: uma vitrine pública onde compradores escolhem números e uma área administrativa que gerencia sorteios, compradores, pagamentos, histórico e notificações.',
      problem:
        'Um sorteio é uma máquina de estados vestida de loja. Cada número transita por livre → reservado → pago, reservas expiram, confirmações PIX chegam de forma assíncrona e clientes “cativos” são cobrados automaticamente. Uma transição errada significa cobrar quem nunca deveria ser cobrado.',
      role:
        'Desenvolvimento full-stack em um sistema vivo: evolução da grade de números, fluxos de pagamento, regras de clientes recorrentes e automação pós-sorteio — preservando a lógica de negócio já validada em produção.',
      system: [
        'Grades dinâmicas para 100, 500 ou 1000 números, dirigidas por metadados (number_count, total_numbers, label_digits) para rótulos corretos: 00–99, 000–499 ou 000–999.',
        'Reservas temporárias de ~30 minutos — um estado próprio, nunca confundido com número vendido.',
        'Pagamentos PIX via Mercado Pago: criação, pagamento, confirmação e atualização de estado vinculada a comprador e número.',
        'Clientes recorrentes via Vindi, com pré-autorização quando o novo sorteio custa mais que o valor padrão: números retidos por ~12 horas enquanto pendentes, com guardas explícitas contra cobranças automáticas indevidas.',
        'Automação pós-sorteio: fechamento, eventos de vencedor, e-mails, thresholds de números restantes (faltando 25, faltando 10), mensagens de saldo e deduplicação.',
      ],
      flow: [
        { k: 'USUÁRIO', d: 'abre um sorteio na vitrine pública' },
        { k: 'NÚMERO', d: 'escolhe números na grade dinâmica' },
        { k: 'RESERVA', d: 'retenção de ~30 min; expira e volta a livre' },
        { k: 'PIX', d: 'cobrança criada no Mercado Pago' },
        { k: 'CONFIRMAÇÃO', d: 'pagamento confirma; número vira pago' },
        { k: 'AUTOMAÇÃO', d: 'fechamento, sorteio, notificações, thresholds' },
      ],
      challenge:
        'O bug do fechamento D+1: eventos posteriores ao fechamento de um sorteio não estavam sendo processados. A correção exigiu rastrear o lifecycle completo e ajustar o processamento de eventos sem tocar na regra de fechamento já validada — travando o resultado com testes de regressão: 25 testes no fluxo D+1, ~50 passando no total.',
      decisions: [
        'Correções de diff mínimo em vez de refatorações — regras que funcionam em produção são preservadas, não reescritas.',
        'O estado vive no PostgreSQL; a interface o reflete, nunca o inventa.',
        'Toda automação passa por checagens explícitas de estado antes de poder cobrar ou notificar.',
      ],
      results: [
        'Suporte da grade expandido de 100 para 500 e 1000 números com rotulagem correta.',
        'Fluxo de pré-autorização para sorteios acima do valor padrão entregue para clientes recorrentes.',
        'Lifecycle D+1 corrigido e protegido por testes de regressão.',
        'Sistema em produção em Vercel e Render, PostgreSQL em Supabase/Neon.',
      ],
    },

    nitrus: {
      tag: 'ASSISTENTE DE VENDAS COM IA NO WHATSAPP',
      title: 'ChatBô',
      summary:
        'Assistente de vendas com IA para WhatsApp que transforma conversa em um fluxo completo de compra.',
      overview:
        'ChatBô foi idealizado e liderado por mim com financiamento da TironiTech. O GPT conduz a conversa enquanto serviços Python controlam carrinho, cliente, frete, pagamento e pedido por um adaptador FastAPI para a Tray.',
      problem:
        'Um agente de IA que embute um ERP morre com aquele ERP. O agente precisa de dados comerciais vivos — produtos, clientes, pedidos — sem carregar dentro de si os detalhes de implementação da Tray ou do Mercos.',
      role:
        'Arquitetura de frontend e modularização progressiva, a reformulação visual completa da plataforma e trabalho na arquitetura de adaptadores que conecta o agente aos sistemas comerciais.',
      system: [
        'Modelo → Agente → Commerce Adapter → Tray / Mercos: o adaptador expõe interfaces estáveis, então o agente nunca fala “ERP”.',
        'Serviços Python mantêm explícitos carrinho, cliente, frete por CEP, desconto PIX, pagamento e pedido.',
        'Orquestração assíncrona mantida centralizada enquanto a apresentação foi decomposta em componentes focados.',
        'Reformulação visual completa: hierarquia mais clara, tipografia proporcional, identidade própria.',
      ],
      flow: [
        { k: 'MODELO', d: 'o modelo de linguagem fornece o raciocínio' },
        { k: 'AGENTE', d: 'sustenta a conversa e a intenção de negócio' },
        { k: 'ADAPTER', d: 'interface estável sobre sistemas comerciais' },
        { k: 'TRAY / MERCOS', d: 'produtos, clientes e pedidos reais' },
        { k: 'CHECKOUT', d: 'frete por CEP, desconto PIX e link oficial de pagamento' },
      ],
      challenge:
        'O adaptador primeiro rejeitava a requisição localmente com HTTP 422. Após corrigir o contrato, a Tray retornou HTTP 400 por um campo obrigatório. Corrigir as duas camadas viabilizou a primeira compra completa.',
      decisions: [
        'Uma camada de adaptadores isola os ERPs: adicionar uma plataforma significa adicionar um adaptador, não reescrever o agente.',
        'Extrair componentes progressivamente em vez de uma reescrita big-bang.',
        'Separação de responsabilidades como princípio: o agente raciocina, o adaptador traduz.',
      ],
      results: [
        'Workspace decomposto em módulos de dashboard focados e manuteníveis.',
        'Arquitetura de adaptadores estabelecida para Tray e Mercos.',
        'Interface redesenhada com identidade própria e hierarquia mais clara.',
      ],
    },

    signguard: {
      tag: 'CAMADA DE SEGURANÇA WEB3',
      title: 'CryptoWalletSignGuard',
      summary:
        'Uma camada de verificação antes da assinatura: decodifica requests de carteira, agrupa achados por risco e explica o que está realmente sendo autorizado.',
      overview:
        'O SignGuard explica conexões, assinaturas e transações antes da confirmação, sinalizando phishing, aprovações arriscadas e interações suspeitas com smart contracts.',
      problem:
        'As solicitações de carteira são difíceis de entender exatamente no momento em que a decisão importa.',
      role:
        'Implementação do produto e da UX de segurança em uma extensão Chrome JavaScript publicada na Chrome Web Store como v1.0.2 em PT/EN.',
      system: [
        'Explica conexões, assinaturas e transações antes da confirmação.',
        'Sinaliza phishing, aprovações de token arriscadas e interações suspeitas com smart contracts.',
        'buildCapabilityFindings produz entradas tipadas de CapabilityFinding; RiskGroups as organiza por severidade.',
        'Verificações cruzadas, como detecção de chainId incompatível, capturam requests destinados à rede errada.',
      ],
      flow: [
        { k: 'REQUEST', d: 'a interação da carteira é interceptada' },
        { k: 'INSPECIONAR', d: 'o pedido vira uma ação compreensível' },
        { k: 'ANALYZE', d: 'capability findings são construídos' },
        { k: 'RISK', d: 'achados agrupados por severidade' },
        { k: 'EXPLAIN', d: 'linguagem clara, tecnicamente exata' },
        { k: 'DECISION', d: 'o usuário assina — ou recusa — informado' },
      ],
      challenge:
        'Explicar sem mentir: calldata bruta precisa virar linguagem humana mantendo exatidão técnica — “aprovação ilimitada deste token para este contrato”, não “transação detectada”.',
      decisions: [
        'Achados modelados como estruturas tipadas, nunca strings soltas.',
        'Risco agrupado, não achatado num único score que esconde nuance.',
        'UX de explicar-antes-de-decidir: a ferramenta informa; o usuário mantém a decisão final.',
      ],
      results: [
        'Pipeline de análise cobrindo os principais tipos de interação de carteira.',
        'Modelo tipado de capability findings e grupos de risco.',
        'Uma UX de segurança que explica a operação antes de a assinatura acontecer.',
      ],
    },

    salesgame: {
      tag: 'SIMULAÇÃO EMPRESARIAL MULTIPLAYER',
      title: 'SalesGame',
      summary:
        'Um jogo de tabuleiro empresarial multiplayer — rodadas, patrimônio, sorte & revés, empréstimos e falência — com estado compartilhado sincronizado no Supabase.',
      overview:
        'O SalesGame simula administrar uma empresa num tabuleiro: jogadores passam por Faturamento, Despesas, Sorte & Revés, Manutenção e Compras ao longo de rodadas, até o patrimônio — com critérios de desempate definidos — decidir o vencedor.',
      problem:
        'Multiplayer transforma cada regra num problema de sincronização: a progressão das rodadas depende do movimento de todos, modais se enfileiram, eventos disparam, empréstimos e falência mudam o que um jogador pode fazer — e todos os clientes precisam concordar.',
      role:
        'Desenvolvimento full-stack da lógica de jogo e da interface: máquina de estados das regras, gestão de rodadas, fila de eventos e sincronização multiplayer.',
      system: [
        'Lobby e estado de jogo compartilhado no Supabase; o estado do servidor é autoritativo.',
        'Casas do tabuleiro — Faturamento, Despesas, Sorte & Revés, Manutenção, Compras — cada uma com seu conjunto de regras.',
        'Progressão de rodadas amarrada ao avanço dos jogadores pelo tabuleiro.',
        'Cálculo de patrimônio com condições de vitória e desempate; empréstimos e falência como estados de primeira classe.',
        'Estados das cartas de Sorte & Revés, categorias de compra e uma fila determinística de modais/eventos.',
      ],
      flow: [
        { k: 'LOBBY', d: 'jogadores entram; o host configura a partida' },
        { k: 'RODADA', d: 'turnos avançam conforme os jogadores se movem' },
        { k: 'CASA', d: 'a casa alcançada dispara suas regras' },
        { k: 'EVENTO', d: 'modais resolvem por fila de prioridade' },
        { k: 'PATRIMÔNIO', d: 'recalculado após cada ação' },
        { k: 'VENCEDOR', d: 'patrimônio + desempates decidem a partida' },
      ],
      challenge:
        'A fila de modais: dados, eventos, compras e empréstimos disputam a tela ao mesmo tempo. Uma fila com prioridades explícitas mantém o fluxo multiplayer determinístico — incluindo rerolls, estado do HUD e hosts iniciando novas partidas com quantidades diferentes de jogadores.',
      decisions: [
        'Regras escritas como máquina de estados explícita, não condicionais espalhadas.',
        'Estado do servidor autoritativo; clientes renderizam, nunca arbitram.',
        'Vitória por patrimônio com desempates definidos — sem finais ambíguos.',
      ],
      results: [
        'Loop multiplayer jogável: rodadas, eventos, empréstimos e falência.',
        'Fila determinística de modais e eventos entre clientes.',
        'Fluxo de nova partida com quantidade variável de jogadores.',
      ],
    },
  },
};
