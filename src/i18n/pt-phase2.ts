import type { Dict2 } from './en-phase2';

export const pt2: Dict2 = {
  memory: {
    traced: 'RASTREADO',
    tracedCount: 'SISTEMAS RASTREADOS',
  },

  controls: {
    blueprint: 'BLUEPRINT',
    source: 'SOURCE',
    atlas: 'ATLAS',
    blueprintHint: 'G',
    sourceHint: 'S',
    close: 'FECHAR',
  },

  lens: {
    badge: 'SOURCE // ATIVO — S',
    note: 'NENHUM TEMA PRONTO DETECTADO.',
    caption: 'Os arquivos que constroem esta parte da experiência.',
  },

  atlas: {
    title: 'ATLAS',
    subtitle: 'Um mapa vivo deste portfólio — módulos, experiências e suas conexões.',
    close: 'Fechar (Esc)',
    fingerprintTitle: 'BUILD FINGERPRINT',
    fingerprintNote: 'Medido do projeto real em tempo de build — nunca digitado à mão.',
    fp: {
      sourceFiles: 'arquivos-fonte',
      tsModules: 'módulos ts',
      tsxComponents: 'componentes tsx',
      stylesheets: 'folhas de estilo',
      caseRoutes: 'rotas de case',
      languages: 'idiomas',
      linesOfSource: 'linhas de código',
      commit: 'commit',
      builtAt: 'gerado em',
    },
    memoryTitle: 'MEMÓRIA DA SESSÃO',
    groups: [
      { name: 'MOTION', items: ['motor λ', 'transições de estelas', 'reveals de scroll', 'caminhos reduced-motion'] },
      { name: 'EXPERIÊNCIA', items: ['hero', 'manifesto', 'systems', 'provenance', 'meridian', 'chronos', 'sobre', 'contato'] },
      { name: 'DADOS', items: ['perfil', 'projetos + autoria', 'source map', 'i18n en/pt', 'build meta'] },
      { name: 'INTERAÇÃO', items: ['cursor', 'blueprint', 'source lens', 'constelação', 'system memory', 'state labs'] },
    ],
  },

  provenance: {
    tag: 'PROVENANCE',
    statement:
      'Este portfólio não nasceu de um tema pronto. A identidade, o sistema de motion, as interações e a arquitetura de componentes foram desenhadas e programadas especificamente para esta experiência — e ele consegue provar isso.',
    bridge:
      'A mesma abordagem hands-on é como eu trabalho em produtos: componentes, rotas, serviços, estado de banco, integrações — e os bugs desconfortáveis que vivem entre eles.',
    siteAsSystem: 'ESTE SITE TAMBÉM É UM SISTEMA',
    lambdaPipeline: ['ponteiro / slider', 'alvo', 'λ suavizado (um loop RAF)', '--lambda · --accent · pesos', 'consumidores CSS + cursor'],
    lambdaNote: 'Um único loop de animação dirige cor, luz, peso tipográfico e o cursor. O React nunca re-renderiza por mousemove.',
    codeCaption: 'src/features/lambda/lambda.ts — trecho reduzido do motor real',
    workbenchTitle: 'COMO EU TRABALHO',
    workbench: ['LER O SISTEMA', 'RASTREAR O ESTADO', 'ACHAR A FALHA', 'MUDAR O MÍNIMO', 'PROVAR A CORREÇÃO', 'PUBLICAR', 'OBSERVAR'],
    workbenchNote:
      'A maior parte do meu trabalho acontece dentro de sistemas que já existem. Mudar o mínimo — e provar que o resto continua funcionando — é a disciplina.',
    pathTitle: 'CAMINHO FULL STACK',
    path: ['INTERFACE', 'REQUEST', 'ROTA', 'SERVIÇO', 'BANCO', 'INTEGRAÇÃO', 'RESPOSTA', 'ESTADO DA UI'],
    pathNote: 'O trabalho raramente termina na fronteira do componente. Eu sigo o problema através da stack.',
    openAtlas: 'ABRIR ATLAS',
    toggleSource: 'REVELAR SOURCE',
    toggleBlueprint: 'REVELAR GEOMETRIA',
  },

  intel: {
    title: 'CAMADA DE INTELIGÊNCIA',
    intro: 'Engenharia de IA não é "chamar um modelo e imprimir texto". É arquitetura:',
    layers: [
      { k: 'LLM', d: 'o motor de raciocínio — substituível, nunca o produto' },
      { k: 'AGENTE', d: 'sustenta a conversa, a intenção e os limites' },
      { k: 'TOOL', d: 'uma capacidade que o agente pode decidir usar' },
      { k: 'ADAPTER', d: 'interface estável sobre sistemas comerciais' },
      { k: 'DADOS DE NEGÓCIO', d: 'produtos, clientes, pedidos — a verdade' },
      { k: 'UI', d: 'onde uma pessoa supervisiona o sistema' },
    ],
    anatomyTitle: 'ANATOMIA DO AGENTE',
    anatomy: ['INPUT', 'CONTEXTO', 'CAMADA DE RACIOCÍNIO', 'DECISÃO DE TOOL', 'AÇÃO COMERCIAL', 'RESULTADO', 'RESPOSTA'],
    capsHint: 'Passe o cursor ou foque uma capacidade — o campo responde.',
  },

  capStage: [
    ['INTERFACE', 'COMPONENTE', 'ESTADO'],
    ['ROTA', 'SERVIÇO', 'DADOS'],
    ['TABELAS', 'RELAÇÕES', 'QUERIES'],
    ['COBRAR', 'CONFIRMAR', 'PROTEGER'],
    ['AGENTE', 'TOOLS', 'ADAPTER'],
    ['SISTEMA ⇄ SISTEMA', 'CONTRATOS', 'WEBHOOKS'],
    ['SINTOMA', 'RASTRO', 'CAUSA'],
    ['BUILD', 'RELEASE', 'OBSERVAR'],
  ],

  ownershipStates: {
    BUILT: 'CONSTRUÍDO',
    EXTENDED: 'ESTENDIDO',
    DEBUGGED: 'DEPURADO',
    INTEGRATED: 'INTEGRADO',
    MAINTAINED: 'MANTIDO',
    RESTRUCTURED: 'REESTRUTURADO',
  },

  aboutAuthor: [
    'Eu trabalho diretamente no código. Componentes, rotas, serviços, estado de banco, integrações — e os bugs desconfortáveis que vivem entre eles, mesmo quando cruzam a fronteira frontend/backend.',
    'Alguns desses sistemas começaram antes de mim. Isso faz parte do trabalho: ler o que já existe, entender por que se comporta daquele jeito, mudar a parte certa e provar que o resto continua funcionando. Quando começo do zero, a estrutura interna me importa tanto quanto a tela.',
    'Os quatro sistemas aqui cobrem formatos de problema diferentes de propósito — pagamentos e automação, IA sobre dados comerciais, segurança Web3, estado multiplayer. O fio comum é o caminho completo: interface → API → banco → integração → produção.',
  ],

  caseExtra: {
    labels: {
      ownership: 'ONDE EU MEXI',
      handsOn: 'HANDS-ON',
      incident: 'INCIDENTE',
      ledger: 'REGISTRO DE DECISÕES',
      lab: 'STATE LAB',
      related: 'SISTEMA RELACIONADO',
      dna: 'DNA DO PROJETO',
      privateCode: 'CODEBASE PRIVADA',
      symptom: 'SINTOMA',
      trace: 'RASTRO',
      cause: 'CAUSA',
      decision: 'DECISÃO',
      fix: 'CORREÇÃO',
      validation: 'VALIDAÇÃO',
      why: 'POR QUÊ',
      alternative: 'ALTERNATIVA',
      whyNot: 'REJEITADA PORQUE',
      before: 'ANTES — UM WORKSPACE',
      after: 'DEPOIS — MÓDULOS FOCADOS',
    },

    xnamai: {
      role:
        'Estendi o motor de números de sorteios de 100 para 500 e 1000 preservando IDs numéricos e alterando apenas metadados de apresentação. Implementei o fluxo de pré-autorização para sorteios acima do valor padrão, rastreei a falha do lifecycle D+1 até a causa, corrigi com diff mínimo e protegi com testes de regressão.',
      incident: {
        title: 'O FECHAMENTO D+1',
        symptom: 'Eventos esperados após o fechamento de um sorteio silenciosamente nunca eram processados.',
        trace: ['status do sorteio', 'lifecycle do número', 'janela de eventos', 'regras de deduplicação'],
        cause: 'Eventos pós-fechamento caíam fora da janela de processamento que a automação verificava.',
        decision: 'Ajustar apenas o processamento de eventos — a regra de fechamento já estava validada em produção e permaneceu intocada.',
        fix: 'Um diff mínimo na janela de eventos, com guardas explícitas de estado antes de qualquer cobrança ou notificação.',
        validation: '25 testes de regressão no fluxo D+1; ~50 passando no total.',
      },
      ledger: [
        {
          decision: 'MUDAR O MÍNIMO, NÃO O MÓDULO',
          why: 'A regra de fechamento já funcionava em produção; a falha morava ao lado dela, não dentro.',
          alternative: 'Refatorar toda a automação pós-sorteio junto com a correção.',
          whyNot: 'Misturaria correção comportamental com mudança estrutural — impossível de testar como um passo só.',
        },
        {
          decision: 'O ESTADO VIVE NO POSTGRESQL',
          why: 'Reservas, pagamentos e automação precisam concordar numa única verdade.',
          alternative: 'Deixar a interface segurar estados transitórios dos números.',
          whyNot: 'Duas fontes de verdade é como alguém acaba cobrado duas vezes.',
        },
      ],
      lab: {
        title: 'LIFECYCLE DO NÚMERO — INTERATIVO',
        note: 'A regra de negócio real, determinística. Dispare um evento; veja o estado responder.',
        states: ['LIVRE', 'RESERVADO', 'PIX PENDENTE', 'PAGO'],
        events: { select: 'ESCOLHER NÚMERO', pay: 'CRIAR PIX', confirm: 'CONFIRMAR PAGAMENTO', timeout: 'TIMEOUT DA RESERVA', reset: 'REINICIAR' },
        happened: 'evento',
      },
    },

    nitrus: {
      role:
        'Reestruturei o frontend: extraí responsabilidades de um workspace superdimensionado em módulos focados mantendo a orquestração assíncrona centralizada, redesenhei a identidade visual da plataforma e trabalhei na arquitetura de adaptadores que separa o agente de qualquer ERP específico.',
      incident: {
        title: 'O WORKSPACE SUPERDIMENSIONADO',
        symptom: 'Um único componente de workspace absorveu resumo executivo, previsão, saúde de pipeline, lead scoring e mais — toda mudança arriscava tudo.',
        trace: ['fronteiras de componente', 'pontos de chamada async', 'estado compartilhado', 'caminhos de render'],
        cause: 'Apresentação e orquestração de dados cresceram juntas, sem costuras de módulo.',
        decision: 'Extrair a apresentação progressivamente, módulo a módulo, sem mover o comportamento assíncrono no mesmo passo.',
        fix: 'Módulos focados — Resumo Executivo, Previsão de Receita, Saúde do Pipeline, Lead Scoring e outros — em torno de um núcleo de orquestração centralizado.',
        validation: 'Comportamento comparado após cada extração; nenhuma janela de regressão maior que um módulo.',
      },
      ledger: [
        {
          decision: 'MANTER A ORQUESTRAÇÃO ASYNC CENTRALIZADA',
          why: 'Evitar mudança de comportamento durante a modularização.',
          alternative: 'Mover o data fetching para dentro de cada componente extraído.',
          whyNot: 'Misturaria o refactor com mudança comportamental.',
        },
        {
          decision: 'ADAPTER EM VEZ DE CHAMADAS DIRETAS AO ERP',
          why: 'Adicionar uma plataforma comercial deve significar adicionar um adaptador, não reescrever o agente.',
          alternative: 'Deixar o agente chamar as APIs da Tray e do Mercos diretamente.',
          whyNot: 'O agente herdaria as particularidades de cada ERP e morreria com elas.',
        },
      ],
      lab: {
        title: 'ROTEAMENTO DE REQUEST — INTERATIVO',
        note: 'Como uma pergunta vira dado comercial. Arquitetura, não um modelo ao vivo.',
        sample: '“o produto X está disponível?”',
        run: 'ROTEAR O REQUEST',
        steps: ['AGENTE', 'INTERFACE COMERCIAL', 'ADAPTER', 'TRAY / MERCOS', 'DADOS', 'RESPOSTA DO AGENTE'],
      },
    },

    signguard: {
      role:
        'Interceptei os principais tipos de interação de carteira, decodifiquei ABI e typed data EIP-712 em estrutura, modelei capability findings tipados (buildCapabilityFindings → CapabilityFinding), classifiquei em grupos de risco e expliquei cada operação antes da assinatura.',
      incident: {
        title: 'O REQUEST OPACO',
        symptom: 'Uma solicitação de assinatura chega ao usuário como bytes — uma aprovação ilimitada parece idêntica a uma inofensiva.',
        trace: ['método', 'payload', 'ABI', 'typed data', 'chainId', 'permissões'],
        cause: 'A UX da carteira mostra o request, não o significado; o risco está na semântica decodificada.',
        decision: 'Modelar achados como estruturas tipadas e agrupar por severidade — nunca um score único que esconde nuance.',
        fix: 'buildCapabilityFindings transforma requests decodificados em entradas CapabilityFinding organizadas em RiskGroups, incluindo checagem de chainId incompatível e análise de Permit2.',
        validation: 'Decodificação determinística nos tipos de request cobertos; a explicação corresponde ao payload decodificado, não a um palpite heurístico.',
      },
      ledger: [
        {
          decision: 'FINDINGS TIPADOS, NÃO STRINGS',
          why: 'Estrutura pode ser agrupada, testada e renderizada com consistência.',
          alternative: 'Emitir avisos legíveis diretamente do decodificador.',
          whyNot: 'Strings soltas não podem ser classificadas nem verificadas.',
        },
        {
          decision: 'EXPLICAR E DEIXAR O USUÁRIO DECIDIR',
          why: 'Uma ferramenta de segurança que decide pelas pessoas não ensina nada a elas.',
          alternative: 'Bloquear automaticamente requests arriscados.',
          whyNot: 'Falsos positivos treinariam usuários a desligar a proteção.',
        },
      ],
      lab: {
        title: 'INSPEÇÃO DE REQUEST — INTERATIVA',
        note: 'Um request fictício e seguro atravessando os estágios reais do pipeline.',
        tabs: ['BRUTO', 'DECODIFICADO', 'ACHADOS', 'EXPLICAÇÃO'],
        raw: '0x095ea7b3…  ·  eth_sendTransaction  ·  data: a94f…c201',
        decoded: 'approve(spender: 0x7d3e…91af, amount: MAX_UINT256)  ·  chainId: 1 → request criado para 137',
        findings: 'ALTO · aprovação ilimitada — MÉDIO · chainId incompatível — INFO · concessão permit2',
        explanation: 'Isto concede a um contrato permissão para mover TODO este token, numa rede diferente da que sua carteira está. Nada é assinado até você decidir.',
      },
    },

    salesgame: {
      role:
        'Modelei as regras como uma máquina de estados explícita, sincronizei o estado multiplayer via Supabase, implementei a fila de prioridades que resolve colisões de modais e eventos, e depurei a sincronização de estado entre clientes.',
      incident: {
        title: 'A COLISÃO DE MODAIS',
        symptom: 'Dado, carta de Sorte & Revés, uma compra e um empréstimo pediram a tela ao mesmo tempo — os clientes divergiram sobre o que aconteceu primeiro.',
        trace: ['origem dos eventos', 'ordem de abertura de modais', 'estado por cliente', 'progressão da rodada'],
        cause: 'Eventos resolviam por ordem de chegada, e a ordem de chegada diferia entre clientes.',
        decision: 'Uma fila de prioridades explícita; o estado do servidor é autoritativo, os clientes renderizam.',
        fix: 'Fila determinística de modais/eventos cobrindo dado, eventos, compras, empréstimos e rerolls — incluindo hosts iniciando novas partidas com quantidades diferentes de jogadores.',
        validation: 'Sessões entre clientes reproduziram a mesma sequência; problemas de sincronização resolvidos em debugging de produção.',
      },
      ledger: [
        {
          decision: 'O ESTADO DO SERVIDOR É AUTORITATIVO',
          why: 'Todos os clientes precisam concordar sobre patrimônio, turnos e eventos.',
          alternative: 'Deixar cada cliente resolver seus eventos de forma otimista.',
          whyNot: 'Divergência é impossível de consertar depois, num jogo de tabuleiro.',
        },
        {
          decision: 'VITÓRIA POR PATRIMÔNIO COM DESEMPATES DEFINIDOS',
          why: 'Uma simulação precisa de finais inambíguos.',
          alternative: 'Terminar apenas quando restar um jogador.',
          whyNot: 'Partidas poderiam travar indefinidamente sem uma condição decidível.',
        },
      ],
      lab: {
        title: 'FILA DE EVENTOS — INTERATIVA',
        note: 'Dispare eventos fora de ordem; a fila resolve por prioridade, deterministicamente.',
        enqueue: { luck: '+ SORTE & REVÉS', purchase: '+ COMPRA', loan: '+ EMPRÉSTIMO' },
        resolve: 'RESOLVER PRÓXIMO',
        queue: 'FILA',
        empty: 'fila vazia — determinística e calma',
        resolved: 'resolvido',
      },
    },
  },
};
