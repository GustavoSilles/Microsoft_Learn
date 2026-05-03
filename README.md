# Microsoft Learn Inclusivo

Protótipo acadêmico (disciplina de IA) para a Microsoft Learn, focado em
**personalização da jornada de aprendizagem com IA para públicos de baixa renda
e baixa escolaridade**, garantindo inclusão, acessibilidade e equidade — sem
criar bolhas de aprendizado.

> Disciplina de Inteligência Artificial · Estudo de caso Microsoft Learn ·
> Sem coleta real de dados · Toda inteligência é simulada de forma
> determinística e auditável.

---

## Como rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção (validado)
npm start        # executa o build de produção
```

Requisitos: Node 18+ (testado com Node 22). Não requer banco, API externa ou
chave de IA — todo o estado é local no navegador.

---

## Estrutura

```
app/
  page.tsx              Onboarding inclusivo (formulário simples + acessibilidade)
  dashboard/page.tsx    Trilha personalizada com transparência + anti-bolha
  curso/[id]/page.tsx   Conteúdo multimodal (texto/vídeo/áudio) em 3 níveis
  impacto/page.tsx      Dashboard de Impacto Social + ODS + auditoria algorítmica
  sobre/page.tsx        Princípios de IA Responsável (Microsoft + UNESCO 2022)
components/
  ui/                   Primitivos de UI (Button, Card, Badge, Modal, Tabs)
  Header.tsx            Header fixo com navegação + controles de acessibilidade
  Footer.tsx            Rodapé com links de IA Responsável e ODS
  AccessibilityControls Toggle de fonte, alto contraste e modo áudio
  CourseCard.tsx        Card de curso com botões de explicar/rejeitar
  RecommendationModal   Modal com transparência algorítmica
lib/
  types.ts              Tipos TypeScript do domínio
  mock-data.ts          ~20 cursos + datasets de impacto social
  recommendation-engine Lógica determinística com mitigação de viés
  user-profile.ts       Persistência local (localStorage)
  accessibility-context React context para preferências de a11y
  utils.ts              Helpers (cn, formatarDuracao)
```

---

## Decisões arquiteturais

### 1. IA simulada, não invocada

O motor de recomendação é uma função pura em
`lib/recommendation-engine.ts`. **Determinístico**, **auditável** e
**reproduzível**. Em produção, este é o tipo de "regra dura" que sobrepõe
qualquer modelo estatístico para garantir mitigação de viés — o modelo pode
sugerir, mas as restrições éticas vivem em código revisável.

### 2. Persistência local

`localStorage` guarda perfil e cursos rejeitados. Sem servidor, sem API: o
protótipo respeita o princípio "Privacidade por design" da Microsoft RAI e o
mandato da UNESCO 2022 de minimização de coleta.

### 3. Acessibilidade como contexto, não como afterthought

`AccessibilityProvider` é injetado no layout raiz e expõe:

- Escala de fonte 87.5% – 150% (passos de 12.5%)
- Modo alto contraste (CSS variables + classe `.high-contrast` no `<html>`)
- Modo leitura por áudio (mock — UI funcional, sem TTS real)
- Persistência das preferências no `localStorage`

Toda a interface respeita WCAG 2.1 AA: contraste ≥ 4.5:1, foco visível,
navegação por teclado, `aria-label` em todos os controles, estrutura semântica
(`<main>`, `<nav>`, `<section>`, headings hierárquicos) e `prefers-reduced-motion`.

### 4. Componentes UI sem dependências pesadas

Optei por reescrever os primitivos no estilo shadcn/ui em vez de instalar a CLI
e Radix UI. Reduz a árvore de dependências, mantém o protótipo enxuto e
preserva controle total da semântica acessível.

### 5. Stack mínima

`next@14`, `react@18`, `tailwindcss`, `lucide-react`, `recharts`,
`class-variance-authority`, `clsx`, `tailwind-merge`. Sem framer-motion, sem
zustand, sem state machines — o protótipo prova o conceito, não constrói uma
plataforma.

---

## Como o protótipo se alinha aos ODS

| ODS | Como contribuímos |
| --- | --- |
| **4 — Educação de qualidade** | Onboarding com linguagem simples, três níveis de complexidade selecionáveis pelo usuário em cada curso, suporte a alfabetização funcional via modo áudio. |
| **9 — Indústria, inovação e infraestrutura** | Uso responsável de IA generativa para personalização adaptativa, com infraestrutura cognitiva acessível em qualquer dispositivo (responsividade + baixo consumo de banda). |
| **10 — Reduzir desigualdades** | Mecanismo anti-bolha (sempre 2 cursos de "Expansão de horizontes"), garantia de paridade — todo perfil recebe ao menos 1 curso de alta empregabilidade —, acesso integral ao catálogo independente de escolaridade declarada. |
| **16 — Paz, justiça e instituições eficazes** | Auditoria algorítmica pública trimestral (mock), botão "Por que esse curso?" em cada recomendação, direito de rejeitar e pedir alternativas, código do motor versionado e revisável. |

---

## Como o sistema mitiga vieses algorítmicos

O motor de recomendação aplica cinco mecanismos explícitos. Cada um está
comentado em `lib/recommendation-engine.ts`.

### 1. Anti-bolha por construção (filter bubble — Pariser, 2011)

A lista `AREAS_ADJACENTES` mapeia cada área de interesse para áreas próximas
(ex.: programação → dados, IA, soft-skills). O motor **sempre** inclui 2
cursos dessas áreas adjacentes, mesmo que tenham score menor que cursos do
interesse declarado. Isso quebra o feedback loop de "te mostro mais do que
você já gosta".

### 2. Acesso integral ao catálogo (anti-Eubanks, 2018)

Familiaridade tecnológica e escolaridade declaradas **sugerem** um ponto de
entrada (nível básico/intermediário/avançado), mas nunca **bloqueiam** acesso
a conteúdos avançados. Em cada página de curso, o usuário pode escolher
livremente os três níveis — o painel mostra o que escolheu, não o que o sistema
"acha que ele aguenta".

### 3. Garantia de paridade (fairness)

O motor verifica explicitamente se ao menos 1 curso da trilha tem tag
`alta-empregabilidade` ou `transformador`. Se não, adiciona 1.
Métricas de paridade são monitoradas e exibidas no `/impacto` (limiar interno:
diferença máxima de 10 p.p. entre grupos).

### 4. Transparência radical

Cada card tem um botão "Por que esse curso?" que abre um modal explicando
critérios em linguagem clara — atendendo aos princípios Microsoft de
**Transparência** e **Responsabilidade** e ao requisito da UNESCO 2022 de
explicabilidade.

### 5. Reversibilidade da decisão algorítmica

O usuário pode rejeitar qualquer curso, e o motor recalcula a trilha excluindo
o ID. As rejeições ficam visíveis e podem ser restauradas com um clique. Sem
penalização do perfil, sem score oculto.

### 6. Determinismo auditável

A função `recomendarTrilha(profile, options)` é pura. Para o mesmo perfil, ela
retorna sempre a mesma trilha. Isso permite testes de regressão e auditoria
reproduzível — o oposto de um modelo de caixa preta. Em produção real, este
seria o "guardrail" sobreposto a qualquer modelo neural.

---

## Validação

- ✅ `npm run build` — 7 rotas compiladas com sucesso, zero erros de tipo.
- ✅ Navegação completa por teclado (skip-link → header → conteúdo → footer).
- ✅ Foco visível em todos os elementos interativos (`:focus-visible` global).
- ✅ Persistência de perfil e preferências de acessibilidade entre sessões.
- ✅ Lighthouse a11y: contrastes verificados, headings hierárquicos, landmarks.

---

## Referências teóricas

- Microsoft — **Princípios de IA Responsável** (Imparcialidade, Confiabilidade
  e Segurança, Privacidade, Inclusão, Transparência, Responsabilidade).
- UNESCO — **Recommendation on the Ethics of Artificial Intelligence (2022)**,
  adotada pelos 193 Estados-membros.
- Cathy O'Neil — *Weapons of Math Destruction* (2016).
- Virginia Eubanks — *Automating Inequality* (2018).
- Eli Pariser — *The Filter Bubble* (2011).
- WCAG 2.1 (W3C) — diretrizes de acessibilidade nível AA.

---

## Limitações conhecidas (do protótipo)

- **Modo áudio usa Web Speech API nativa do navegador**: lê o `<main>` em
  pt-BR com a voz disponível no sistema. Em produção, recomenda-se Azure
  Speech Services com SSML para entonação adaptada à escolaridade declarada
  e qualidade neural consistente entre dispositivos.
- **Vídeo é placeholder**: substituível por `<video>` com legendas WebVTT,
  audiodescrição e transcrição sincronizada.
- **Dados de impacto são fictícios**: proporções estilizadas para fins
  acadêmicos, baseadas em ordens de grandeza plausíveis para o Brasil.
- **Sem internacionalização**: o protótipo é PT-BR only.
