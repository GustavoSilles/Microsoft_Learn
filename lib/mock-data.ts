// Dados mock do prototipo. Catalogo fixo de cursos cobrindo 8 areas
// e 3 niveis de complexidade, garantindo que o motor de recomendacao
// tenha sempre opcoes para qualquer combinacao de perfil socioeconomico.
//
// Decisao de design: cada area tem cursos de TODOS os niveis para que
// usuarios com baixa escolaridade nao fiquem confinados a conteudos
// elementares. O motor decide o ponto de entrada, mas nao impede acesso
// a niveis avancados (anti-bolha algoritmica).

import type { Curso } from "./types";

export const CURSOS: Curso[] = [
  // ---------- PROGRAMACAO ----------
  {
    id: "prog-101",
    titulo: "Primeiros passos com programação",
    descricaoCurta:
      "Entenda o que é código e crie seu primeiro programa simples.",
    descricaoExpandida:
      "Curso introdutório que apresenta lógica de programação por meio de exemplos do cotidiano. Não exige conhecimento prévio de tecnologia.",
    area: "programacao",
    nivel: "basico",
    duracaoMin: 90,
    prerequisitos: [],
    tags: ["iniciante-amigavel", "sem-pre-requisito"],
    conteudo: {
      basico:
        "Programar é dar instruções passo a passo para o computador. É como ensinar uma receita: separar ingredientes, misturar, esperar o forno. O computador segue exatamente o que você escreve.",
      intermediario:
        "Programação envolve estruturar instruções em sequências (algoritmos), tomar decisões (condicionais) e repetir tarefas (laços). Essas três ideias resolvem a maioria dos problemas iniciais.",
      avancado:
        "Algoritmos podem ser analisados em termos de complexidade espacial e temporal. Estruturas de controle (sequência, seleção, iteração) compõem a base teórica de Böhm e Jacopini para programação estruturada.",
    },
    textoSimples:
      "Programar é dar instruções para o computador, igual a uma receita de bolo. Você escreve cada passo e o computador faz.",
    textoTecnico:
      "Programação é a atividade de codificar algoritmos em uma linguagem formal interpretável por uma máquina, observando estruturas de controle e abstrações.",
    glossario: [
      {
        termo: "Algoritmo",
        definicao: "Sequência finita de passos para resolver um problema.",
      },
      {
        termo: "Variável",
        definicao: "Um espaço com nome que guarda um valor que pode mudar.",
      },
    ],
  },
  {
    id: "prog-201",
    titulo: "Lógica de programação aplicada",
    descricaoCurta:
      "Resolva problemas reais com condicionais, laços e funções.",
    descricaoExpandida:
      "Aprofunda os conceitos do curso introdutório com exercícios práticos resolvendo desafios do dia a dia.",
    area: "programacao",
    nivel: "intermediario",
    duracaoMin: 180,
    prerequisitos: ["prog-101"],
    tags: ["pratico", "exercicios"],
    conteudo: {
      basico:
        "Vamos resolver problemas: somar uma lista de preços, decidir se uma pessoa pode votar pela idade, repetir uma tarefa até dar certo.",
      intermediario:
        "Trabalharemos com funções (blocos reutilizáveis), listas e dicionários, e a decomposição de problemas em partes menores.",
      avancado:
        "Aplicaremos princípios de modularização, coesão e acoplamento, com ênfase em legibilidade e testes unitários básicos.",
    },
    textoSimples:
      "Quebrar problemas em pedaços pequenos e usar repetição e decisão para resolver cada pedaço.",
    textoTecnico:
      "Decomposição funcional aplicada à resolução de problemas com estruturas de controle e tipos de dados compostos.",
    glossario: [
      {
        termo: "Função",
        definicao: "Um bloco de código com nome que pode ser reutilizado.",
      },
      {
        termo: "Lista",
        definicao: "Coleção ordenada de itens, como uma fila do mercado.",
      },
    ],
  },
  {
    id: "prog-301",
    titulo: "Desenvolvimento web com Python",
    descricaoCurta: "Construa sua primeira aplicação web do zero ao deploy.",
    descricaoExpandida:
      "Use Flask ou Django para criar aplicações funcionais e publicá-las online.",
    area: "programacao",
    nivel: "avancado",
    duracaoMin: 480,
    prerequisitos: ["prog-201"],
    tags: ["projeto-final", "portfolio"],
    conteudo: {
      basico:
        "Vamos colocar um site no ar passo a passo, sem pular nenhum detalhe.",
      intermediario:
        "Estruturaremos rotas, templates, banco de dados e deploy em um serviço gratuito.",
      avancado:
        "Aplicaremos arquitetura MVC, ORMs, autenticação e CI/CD para deploy contínuo.",
    },
    textoSimples: "Construir um site que funciona de verdade na internet.",
    textoTecnico:
      "Aplicação web full-stack com framework Python, persistência relacional e pipeline de entrega contínua.",
    glossario: [
      {
        termo: "Deploy",
        definicao: "Colocar a aplicação rodando em um servidor público.",
      },
    ],
  },

  // ---------- DADOS ----------
  {
    id: "dados-101",
    titulo: "Dados no dia a dia: do Excel à decisão",
    descricaoCurta: "Use planilhas para organizar e entender informações.",
    descricaoExpandida:
      "Mostra como qualquer pessoa pode tomar decisões melhores organizando dados em planilhas simples.",
    area: "dados",
    nivel: "basico",
    duracaoMin: 120,
    prerequisitos: [],
    tags: ["iniciante-amigavel", "uso-cotidiano"],
    conteudo: {
      basico:
        "Uma planilha é uma tabela com linhas e colunas. Você anota informações e o computador faz as contas para você.",
      intermediario:
        "Vamos aprender fórmulas básicas (SOMA, MÉDIA, SE) e gráficos para visualizar tendências.",
      avancado:
        "Veremos tabelas dinâmicas, modelagem de dados e introdução a Power Query.",
    },
    textoSimples:
      "Planilhas ajudam você a organizar números e responder perguntas sobre eles.",
    textoTecnico:
      "Folhas de cálculo aplicadas à análise descritiva e suporte à decisão baseada em dados.",
    glossario: [
      {
        termo: "Fórmula",
        definicao: "Uma instrução que calcula um valor automaticamente.",
      },
    ],
  },
  {
    id: "dados-201",
    titulo: "Análise de dados com SQL",
    descricaoCurta: "Faça perguntas a um banco de dados em linguagem clara.",
    descricaoExpandida:
      "SQL é a linguagem universal para conversar com bancos de dados — saber o básico abre muitas oportunidades.",
    area: "dados",
    nivel: "intermediario",
    duracaoMin: 240,
    prerequisitos: ["dados-101"],
    tags: ["alta-empregabilidade", "pratico"],
    conteudo: {
      basico:
        "Imagine perguntar para o computador: 'me mostre os 10 produtos mais vendidos'. SQL é assim.",
      intermediario:
        "Vamos escrever consultas com filtros, agrupamentos, junções (JOINs) e ordenação.",
      avancado:
        "Otimização de queries, índices, planos de execução e janelas (window functions).",
    },
    textoSimples:
      "SQL é uma forma de fazer perguntas a um banco de dados e receber respostas em forma de tabela.",
    textoTecnico:
      "Linguagem declarativa para manipulação de bases relacionais, com suporte a operações de álgebra relacional.",
    glossario: [
      {
        termo: "JOIN",
        definicao: "Combinar informações de duas tabelas relacionadas.",
      },
    ],
  },
  {
    id: "dados-301",
    titulo: "Visualização de dados com Power BI",
    descricaoCurta: "Conte histórias com dados através de dashboards.",
    descricaoExpandida:
      "Aprenda a criar painéis interativos que comunicam informações de forma clara e acessível.",
    area: "dados",
    nivel: "avancado",
    duracaoMin: 300,
    prerequisitos: ["dados-201"],
    tags: ["portfolio", "visual"],
    conteudo: {
      basico: "Transformar números em imagens que qualquer pessoa entende.",
      intermediario:
        "Conectaremos fontes de dados, modelaremos relações e construiremos dashboards.",
      avancado:
        "DAX avançado, Row-Level Security e padrões de design para dashboards acessíveis.",
    },
    textoSimples: "Fazer gráficos bonitos e úteis para mostrar resultados.",
    textoTecnico:
      "Visualização analítica com modelagem dimensional e expressões DAX para BI corporativo.",
    glossario: [
      {
        termo: "Dashboard",
        definicao: "Painel que reúne vários gráficos em uma só tela.",
      },
    ],
  },

  // ---------- IA ----------
  {
    id: "ia-101",
    titulo: "IA para todos: desmistificando a inteligência artificial",
    descricaoCurta:
      "Entenda o que IA pode e não pode fazer, sem jargão técnico.",
    descricaoExpandida:
      "Curso pensado para qualquer pessoa que queira entender como a IA está mudando o trabalho e a sociedade.",
    area: "ia",
    nivel: "basico",
    duracaoMin: 90,
    prerequisitos: [],
    tags: ["iniciante-amigavel", "cidadania-digital"],
    conteudo: {
      basico:
        "IA é um programa que aprende com exemplos. Mostramos muitas fotos de gatos e ele aprende a reconhecer um gato. Mas IA não pensa como gente — só repete padrões.",
      intermediario:
        "Sistemas de IA são treinados com grandes volumes de dados. Eles têm vieses (preconceitos) que vêm desses dados, por isso precisam ser auditados.",
      avancado:
        "Aprendizado supervisionado, não-supervisionado e por reforço; arquiteturas neurais; o problema da generalização e do overfitting.",
    },
    textoSimples:
      "IA é tecnologia que aprende com exemplos. Pode ajudar muito, mas comete erros e tem preconceitos herdados dos dados.",
    textoTecnico:
      "Sistemas computacionais que generalizam padrões a partir de dados, sujeitos a vieses estatísticos e limitações de generalização.",
    glossario: [
      {
        termo: "Viés algorítmico",
        definicao:
          "Quando um sistema de IA trata grupos de pessoas de forma injusta porque os dados de treinamento já eram desiguais.",
      },
    ],
  },
  {
    id: "ia-201",
    titulo: "Usando IA generativa no trabalho",
    descricaoCurta:
      "Aprenda a usar ferramentas como Copilot e ChatGPT com responsabilidade.",
    descricaoExpandida:
      "Foco prático em produtividade — como pedir bem, revisar, e quando NÃO confiar na IA.",
    area: "ia",
    nivel: "intermediario",
    duracaoMin: 150,
    prerequisitos: ["ia-101"],
    tags: ["alta-empregabilidade", "pratico"],
    conteudo: {
      basico:
        "Vamos aprender a fazer pedidos claros para a IA e a sempre verificar o que ela responde.",
      intermediario:
        "Técnicas de engenharia de prompt, limites éticos, privacidade de dados sensíveis.",
      avancado:
        "Patterns de prompting (chain-of-thought, few-shot), avaliação de outputs e guardrails.",
    },
    textoSimples:
      "Como conversar com a IA para obter respostas úteis — e como saber quando ela está errada.",
    textoTecnico:
      "Interação efetiva com modelos generativos, técnicas de prompt engineering e validação crítica de saídas.",
    glossario: [
      {
        termo: "Prompt",
        definicao: "O texto que você escreve para pedir algo à IA.",
      },
      {
        termo: "Alucinação",
        definicao: "Quando a IA inventa uma informação que parece verdadeira mas não é.",
      },
    ],
  },
  {
    id: "ia-301",
    titulo: "Ética e IA Responsável",
    descricaoCurta:
      "Princípios para projetar e usar IA de forma justa e transparente.",
    descricaoExpandida:
      "Fundamentos éticos, frameworks regulatórios e ferramentas práticas de auditoria de viés.",
    area: "ia",
    nivel: "avancado",
    duracaoMin: 240,
    prerequisitos: ["ia-201"],
    tags: ["cidadania-digital", "expansao-horizontes-natural"],
    conteudo: {
      basico:
        "IA pode discriminar pessoas sem querer. Como evitar? Quem é responsável quando dá errado?",
      intermediario:
        "Os 6 princípios da Microsoft, Recomendação UNESCO 2022, AI Act europeu, métricas de fairness.",
      avancado:
        "Métricas de paridade demográfica, equalized odds, análise contrafactual e auditoria adversarial.",
    },
    textoSimples:
      "Pensar nos efeitos da IA nas pessoas e construir sistemas que respeitam todo mundo.",
    textoTecnico:
      "Frameworks normativos e técnicos para mitigação de vieses e governança de sistemas de IA.",
    glossario: [
      {
        termo: "Fairness",
        definicao:
          "A ideia de que um sistema de IA deve tratar grupos de pessoas de forma equilibrada.",
      },
    ],
  },

  // ---------- DESIGN ----------
  {
    id: "design-101",
    titulo: "Design para iniciantes: cores, tipografia e composição",
    descricaoCurta: "Crie peças visuais bonitas mesmo sem ser designer.",
    descricaoExpandida:
      "Princípios fundamentais de design gráfico aplicáveis a apresentações, redes sociais e materiais de trabalho.",
    area: "design",
    nivel: "basico",
    duracaoMin: 120,
    prerequisitos: [],
    tags: ["iniciante-amigavel", "criativo"],
    conteudo: {
      basico:
        "Design é sobre transmitir uma ideia com clareza. Cores, tamanhos e espaços contam histórias.",
      intermediario:
        "Hierarquia visual, sistemas de grid e teoria das cores aplicada.",
      avancado:
        "Design tokens, sistemas de design e acessibilidade visual (WCAG).",
    },
    textoSimples:
      "Aprender a deixar suas apresentações e materiais bonitos e fáceis de entender.",
    textoTecnico:
      "Aplicação de princípios visuais clássicos para comunicação eficaz em diferentes mídias.",
    glossario: [
      {
        termo: "Hierarquia visual",
        definicao: "A ordem em que o olho percorre os elementos da tela.",
      },
    ],
  },
  {
    id: "design-201",
    titulo: "Design inclusivo e acessibilidade",
    descricaoCurta:
      "Crie produtos digitais que funcionam para todas as pessoas.",
    descricaoExpandida:
      "Aprenda WCAG, design universal e como considerar diferentes necessidades desde o início do projeto.",
    area: "design",
    nivel: "intermediario",
    duracaoMin: 180,
    prerequisitos: ["design-101"],
    tags: ["expansao-horizontes-natural", "social"],
    conteudo: {
      basico:
        "Pessoas têm corpos e cérebros diferentes. Um bom design considera todas elas.",
      intermediario:
        "Princípios WCAG 2.1, contraste, navegação por teclado e leitores de tela.",
      avancado:
        "Cognitive accessibility, neurodiversidade e auditoria de acessibilidade automatizada.",
    },
    textoSimples:
      "Fazer com que sites e aplicativos funcionem para qualquer pessoa, inclusive quem tem deficiência.",
    textoTecnico:
      "Aplicação de WCAG e princípios de design universal em interfaces digitais.",
    glossario: [
      {
        termo: "WCAG",
        definicao:
          "Web Content Accessibility Guidelines — padrão internacional de acessibilidade web.",
      },
    ],
  },

  // ---------- MARKETING ----------
  {
    id: "mkt-101",
    titulo: "Marketing digital para pequenos negócios",
    descricaoCurta: "Divulgue seu trabalho online sem precisar gastar muito.",
    descricaoExpandida:
      "Estratégias práticas para empreendedores e autônomos venderem online.",
    area: "marketing",
    nivel: "basico",
    duracaoMin: 120,
    prerequisitos: [],
    tags: ["iniciante-amigavel", "empreendedor"],
    conteudo: {
      basico:
        "Como usar Instagram, WhatsApp e Google para que mais pessoas conheçam seu trabalho.",
      intermediario:
        "Funil de vendas, copywriting e métricas básicas (alcance, engajamento, conversão).",
      avancado:
        "Atribuição multi-canal, LTV, CAC e otimização de campanhas pagas.",
    },
    textoSimples:
      "Aprender a divulgar seu negócio na internet de forma simples e barata.",
    textoTecnico:
      "Estratégias de marketing digital para SMBs com foco em canais orgânicos e métricas de funil.",
    glossario: [
      {
        termo: "Funil de vendas",
        definicao:
          "O caminho que uma pessoa percorre desde conhecer seu produto até comprar.",
      },
    ],
  },
  {
    id: "mkt-201",
    titulo: "SEO: como aparecer no Google",
    descricaoCurta:
      "Posicione seu site nos primeiros resultados de busca de forma orgânica.",
    descricaoExpandida:
      "Técnicas de SEO on-page e off-page que qualquer pessoa pode aplicar.",
    area: "marketing",
    nivel: "intermediario",
    duracaoMin: 180,
    prerequisitos: ["mkt-101"],
    tags: ["alta-empregabilidade"],
    conteudo: {
      basico: "Como o Google decide o que aparece primeiro? Vamos descobrir.",
      intermediario:
        "Pesquisa de palavras-chave, otimização de conteúdo, link building básico.",
      avancado:
        "SEO técnico, Core Web Vitals e estratégias de E-E-A-T.",
    },
    textoSimples:
      "Truques para que seu site apareça quando alguém busca no Google.",
    textoTecnico:
      "Otimização orgânica para mecanismos de busca com foco em fatores de ranqueamento.",
    glossario: [
      {
        termo: "SEO",
        definicao:
          "Search Engine Optimization — conjunto de práticas para melhorar o ranqueamento em buscas.",
      },
    ],
  },

  // ---------- SOFT SKILLS ----------
  {
    id: "soft-101",
    titulo: "Comunicação clara no ambiente de trabalho",
    descricaoCurta:
      "Expresse suas ideias com confiança em reuniões e e-mails.",
    descricaoExpandida:
      "Habilidades práticas de comunicação verbal e escrita para o mercado.",
    area: "soft-skills",
    nivel: "basico",
    duracaoMin: 90,
    prerequisitos: [],
    tags: ["iniciante-amigavel", "humano"],
    conteudo: {
      basico:
        "Como falar de forma clara, escrever e-mails objetivos e fazer apresentações.",
      intermediario:
        "Escuta ativa, comunicação não-violenta e feedback construtivo.",
      avancado: "Comunicação assertiva, storytelling e influência sem autoridade.",
    },
    textoSimples:
      "Aprender a se expressar bem no trabalho — falando, escrevendo e ouvindo.",
    textoTecnico:
      "Competências comunicacionais aplicadas ao contexto profissional.",
    glossario: [
      {
        termo: "Escuta ativa",
        definicao:
          "Prestar atenção total no que o outro diz, sem julgar ou interromper.",
      },
    ],
  },
  {
    id: "soft-201",
    titulo: "Trabalho em equipe e resolução de conflitos",
    descricaoCurta:
      "Colabore melhor e transforme desentendimentos em oportunidades.",
    descricaoExpandida:
      "Habilidades para se destacar em qualquer ambiente colaborativo.",
    area: "soft-skills",
    nivel: "intermediario",
    duracaoMin: 120,
    prerequisitos: ["soft-101"],
    tags: ["humano"],
    conteudo: {
      basico: "Trabalhar em time é difícil, mas tem técnicas que ajudam muito.",
      intermediario:
        "Frameworks de resolução de conflitos, dinâmicas de grupo e diversidade cognitiva.",
      avancado:
        "Liderança situacional, psicologia organizacional e times de alta performance.",
    },
    textoSimples:
      "Saber trabalhar com outras pessoas e resolver desentendimentos sem brigar.",
    textoTecnico:
      "Competências interpessoais e técnicas de mediação aplicadas a equipes.",
    glossario: [
      {
        termo: "Mediação",
        definicao: "Ajudar duas partes em conflito a chegarem em um acordo.",
      },
    ],
  },

  // ---------- FINANCAS ----------
  {
    id: "fin-101",
    titulo: "Finanças pessoais do zero",
    descricaoCurta: "Organize seu dinheiro, saia de dívidas e comece a poupar.",
    descricaoExpandida:
      "Curso pensado para quem nunca teve aula de educação financeira.",
    area: "financas",
    nivel: "basico",
    duracaoMin: 150,
    prerequisitos: [],
    tags: ["iniciante-amigavel", "transformador"],
    conteudo: {
      basico:
        "Anotar tudo o que entra e sai. Pagar primeiro o que tem juros mais altos. Guardar pelo menos um pouquinho todo mês.",
      intermediario:
        "Orçamento detalhado, reserva de emergência e introdução a investimentos seguros.",
      avancado:
        "Planejamento financeiro de longo prazo, diversificação e gestão de riscos.",
    },
    textoSimples:
      "Aprender a cuidar do seu dinheiro: pagar contas, sair de dívidas e guardar para o futuro.",
    textoTecnico:
      "Princípios de gestão financeira pessoal aplicados à realidade brasileira.",
    glossario: [
      {
        termo: "Reserva de emergência",
        definicao:
          "Dinheiro guardado para imprevistos — equivalente a 3 a 6 meses dos seus gastos.",
      },
    ],
  },
  {
    id: "fin-201",
    titulo: "Investimentos para iniciantes",
    descricaoCurta:
      "Faça seu dinheiro trabalhar para você sem cair em armadilhas.",
    descricaoExpandida:
      "Renda fixa, Tesouro Direto, fundos e princípios de diversificação — sem promessas mirabolantes.",
    area: "financas",
    nivel: "intermediario",
    duracaoMin: 180,
    prerequisitos: ["fin-101"],
    tags: ["transformador"],
    conteudo: {
      basico:
        "Investir é colocar seu dinheiro em algo que cresce com o tempo. Vamos ver as formas mais seguras.",
      intermediario:
        "CDB, Tesouro Direto, fundos de índice e como escolher uma corretora.",
      avancado:
        "Carteira diversificada, alocação por perfil de risco e estratégias passivas.",
    },
    textoSimples:
      "Como começar a investir de forma segura, sem cair em golpes.",
    textoTecnico:
      "Fundamentos de investimentos com foco em renda fixa e veículos diversificados.",
    glossario: [
      {
        termo: "Tesouro Direto",
        definicao:
          "Programa do governo brasileiro que permite a qualquer pessoa emprestar dinheiro ao Tesouro Nacional.",
      },
    ],
  },

  // ---------- EMPREENDEDORISMO ----------
  {
    id: "emp-101",
    titulo: "Empreender com pouco: tirando uma ideia do papel",
    descricaoCurta:
      "Valide sua ideia de negócio com baixo investimento e disciplina.",
    descricaoExpandida:
      "Metodologias enxutas de validação para empreendedores em início de jornada.",
    area: "empreendedorismo",
    nivel: "basico",
    duracaoMin: 150,
    prerequisitos: [],
    tags: ["iniciante-amigavel", "transformador"],
    conteudo: {
      basico:
        "Antes de gastar, pergunte: as pessoas querem mesmo isso? Como descobrir?",
      intermediario:
        "Canvas, validação de hipóteses, MVP e formalização (MEI).",
      avancado:
        "Lean Startup, jobs-to-be-done e métricas piratas (AARRR).",
    },
    textoSimples:
      "Aprender a tirar uma ideia da cabeça e testar se vai funcionar antes de investir muito.",
    textoTecnico:
      "Metodologias enxutas de empreendedorismo aplicadas à validação de modelos de negócio.",
    glossario: [
      {
        termo: "MVP",
        definicao:
          "Produto Mínimo Viável — versão mais simples possível para testar uma ideia com clientes reais.",
      },
    ],
  },
  {
    id: "emp-201",
    titulo: "Gestão de pequenos negócios",
    descricaoCurta: "Organize as finanças, processos e pessoas do seu negócio.",
    descricaoExpandida:
      "Para quem já tem um negócio rodando e quer profissionalizar a gestão.",
    area: "empreendedorismo",
    nivel: "intermediario",
    duracaoMin: 240,
    prerequisitos: ["emp-101"],
    tags: ["pratico"],
    conteudo: {
      basico:
        "Separar as finanças da empresa das suas. Anotar tudo. Saber se está dando lucro.",
      intermediario:
        "DRE simplificada, fluxo de caixa, gestão de estoque e contratação.",
      avancado:
        "Planejamento estratégico, OKRs e governança em pequenas empresas.",
    },
    textoSimples:
      "Cuidar do seu negócio com organização para crescer com saúde.",
    textoTecnico:
      "Práticas de gestão para PMEs com ênfase em controle financeiro e operacional.",
    glossario: [
      {
        termo: "Fluxo de caixa",
        definicao:
          "Mapa de quanto dinheiro entra e sai do negócio em cada período.",
      },
    ],
  },
];

// ----------------------------------------------------------------
// Dados mock para o dashboard de impacto.
// Proporcoes ajustadas para refletir, de forma estilizada, a realidade
// brasileira (PNAD/IBGE 2023). NAO sao numeros reais — sao proporcoes
// plausiveis para uso em prototipo academico.
// ----------------------------------------------------------------

export const TAXA_CONCLUSAO_REGIAO = [
  { regiao: "Norte", taxa: 62 },
  { regiao: "Nordeste", taxa: 68 },
  { regiao: "Centro-Oeste", taxa: 71 },
  { regiao: "Sudeste", taxa: 74 },
  { regiao: "Sul", taxa: 73 },
];

export const DISTRIBUICAO_ESCOLARIDADE = [
  { nome: "Sem formação formal", valor: 8, cor: "#5C2D91" },
  { nome: "Fundamental", valor: 22, cor: "#0078D4" },
  { nome: "Médio", valor: 41, cor: "#107C10" },
  { nome: "Superior", valor: 29, cor: "#A86F00" },
];

// Indice de exposicao a conteudos avancados por escolaridade declarada.
// Em uma plataforma com bolha, escolaridade baixa receberia indice baixo.
// Aqui, mantemos exposicao alta para todos — esse e o efeito anti-bolha.
export const EXPOSICAO_CONTEUDO_AVANCADO = [
  { escolaridade: "Sem formal", indice: 78, baseline: 25 },
  { escolaridade: "Fundamental", indice: 82, baseline: 38 },
  { escolaridade: "Médio", indice: 85, baseline: 62 },
  { escolaridade: "Superior", indice: 88, baseline: 81 },
];

// Paridade de recomendacao: percentual de cursos de alta empregabilidade
// recomendados por grupo. Idealmente todos proximos uns dos outros.
export const PARIDADE_RECOMENDACAO = [
  { grupo: "Sem formal", percentual: 71 },
  { grupo: "Fundamental", percentual: 74 },
  { grupo: "Médio", percentual: 76 },
  { grupo: "Superior", percentual: 78 },
];

export const METRICAS_GERAIS = {
  usuariosAtivos: 47832,
  cursosOferecidos: CURSOS.length,
  taxaConclusaoMedia: 70,
  satisfacao: 4.6,
};
