// =============================================================
// Motor de Recomendacao com mitigacao explicita de vies algoritmico.
//
// Esta funcao e DETERMINISTICA e PURA: recebe um perfil e devolve
// sempre a mesma trilha. Isso permite auditoria reproduzivel.
//
// Decisoes de design contra vies (anti-bolha):
//
// 1. NAO bloqueamos cursos avancados para usuarios com baixa
//    escolaridade. Apenas calculamos um "ponto de entrada"
//    sugerido — todo o catalogo continua acessivel.
//
// 2. SEMPRE incluimos pelo menos 2 cursos de "Expansao de
//    horizontes" — areas adjacentes ao interesse declarado.
//    Isso evita que o usuario fique preso em uma bolha do
//    proprio interesse, fenomeno conhecido na literatura
//    como "filter bubble" (Pariser, 2011).
//
// 3. Garantimos paridade entre grupos: todo perfil recebe ao
//    menos 1 curso de "alta empregabilidade", evitando que
//    perfis de baixa renda recebam apenas conteudos basicos
//    e percam acesso a cursos transformadores (cf. Eubanks,
//    Automating Inequality, 2018).
//
// 4. O "racional" e devolvido em linguagem clara para o
//    usuario, atendendo ao principio de Transparencia
//    (Microsoft Responsible AI) e ao requisito de
//    explicabilidade da Recomendacao UNESCO 2022.
//
// 5. O usuario pode rejeitar uma recomendacao — a UI aplica
//    refazerComExclusao() para reduzir feedback loops.
// =============================================================

import { CURSOS } from "./mock-data";
import type {
  AreaConhecimento,
  Curso,
  CursoRecomendado,
  FamiliaridadeTec,
  MotivoRecomendacao,
  Nivel,
  ResultadoRecomendacao,
  UserProfile,
} from "./types";

// Areas adjacentes/expansivas para cada area de interesse.
// Esta tabela e o coracao do mecanismo anti-bolha: define
// quais areas oferecemos como "expansao de horizontes".
const AREAS_ADJACENTES: Record<AreaConhecimento, AreaConhecimento[]> = {
  programacao: ["dados", "ia", "soft-skills"],
  dados: ["ia", "programacao", "soft-skills"],
  ia: ["dados", "design", "soft-skills"],
  design: ["marketing", "soft-skills", "ia"],
  marketing: ["design", "empreendedorismo", "dados"],
  "soft-skills": ["empreendedorismo", "marketing", "design"],
  financas: ["empreendedorismo", "dados", "soft-skills"],
  empreendedorismo: ["marketing", "financas", "soft-skills"],
};

// Mapeia familiaridade tecnologica -> nivel sugerido como ponto de entrada.
// IMPORTANTE: e SUGESTAO, nao restricao. O usuario sempre pode
// escolher conteudo mais avancado.
function nivelEntradaSugerido(fam: FamiliaridadeTec): Nivel {
  switch (fam) {
    case "nenhum":
    case "basico":
      return "basico";
    case "intermediario":
      return "intermediario";
    case "avancado":
      return "avancado";
  }
}

// Score de compatibilidade do curso com o perfil.
// Quanto maior, mais relevante para o usuario.
function scoreCurso(curso: Curso, profile: UserProfile): number {
  let score = 0;

  // Match de area de interesse (peso alto, mas nao decisivo).
  if (curso.area === profile.interesseProfissional) score += 50;

  const nivelAlvo = nivelEntradaSugerido(profile.familiaridadeTec);
  if (curso.nivel === nivelAlvo) score += 25;

  // Cursos sem prerequisitos sao mais acessiveis para quem esta
  // comecando. Damos um bonus pequeno para conteudo de entrada.
  if (curso.prerequisitos.length === 0 && profile.familiaridadeTec === "nenhum") {
    score += 15;
  }

  // Bonus por tags de alta empregabilidade — para quem ainda
  // nao tem formacao superior, oportunidades praticas tendem a
  // ser mais transformadoras (cf. anti-vies #3).
  const tagsHighValue = ["alta-empregabilidade", "transformador", "iniciante-amigavel"];
  for (const tag of curso.tags) {
    if (tagsHighValue.includes(tag)) score += 5;
  }

  return score;
}

function gerarMotivos(
  curso: Curso,
  profile: UserProfile,
  expansao: boolean
): MotivoRecomendacao[] {
  const motivos: MotivoRecomendacao[] = [];

  if (expansao) {
    motivos.push("expansao-horizontes");
    return motivos;
  }

  if (curso.area === profile.interesseProfissional) {
    motivos.push("interesse-direto");
  }

  const nivelAlvo = nivelEntradaSugerido(profile.familiaridadeTec);
  if (curso.nivel === nivelAlvo) {
    motivos.push("compatibilidade-nivel");
  }

  if (curso.prerequisitos.length === 0) {
    motivos.push("habilidade-fundacional");
  }

  if (
    curso.tags.includes("alta-empregabilidade") ||
    curso.tags.includes("transformador")
  ) {
    motivos.push("alta-empregabilidade");
  }

  return motivos;
}

function racionalParaCurso(
  curso: Curso,
  motivos: MotivoRecomendacao[],
  profile: UserProfile
): string {
  const partes: string[] = [];
  for (const m of motivos) {
    switch (m) {
      case "interesse-direto":
        partes.push(
          `voce indicou interesse na area de ${areaLabel(profile.interesseProfissional)}`
        );
        break;
      case "compatibilidade-nivel":
        partes.push(
          `o nivel ${nivelLabel(curso.nivel)} se encaixa na sua familiaridade declarada`
        );
        break;
      case "habilidade-fundacional":
        partes.push("nao exige conhecimento previo, e um bom ponto de partida");
        break;
      case "alta-empregabilidade":
        partes.push(
          "tem alta demanda no mercado e pode abrir portas profissionais"
        );
        break;
      case "expansao-horizontes":
        partes.push(
          "amplia seu repertorio para alem do interesse declarado, evitando bolha de aprendizado"
        );
        break;
    }
  }
  if (partes.length === 0) return "Curso compativel com seu perfil geral.";
  // Capitaliza primeira letra.
  const frase = partes.join("; ");
  return frase.charAt(0).toUpperCase() + frase.slice(1) + ".";
}

function areaLabel(a: AreaConhecimento): string {
  const map: Record<AreaConhecimento, string> = {
    programacao: "Programacao",
    dados: "Dados",
    ia: "Inteligencia Artificial",
    design: "Design",
    marketing: "Marketing Digital",
    "soft-skills": "Soft Skills",
    financas: "Financas",
    empreendedorismo: "Empreendedorismo",
  };
  return map[a];
}

function nivelLabel(n: Nivel): string {
  const map: Record<Nivel, string> = {
    basico: "basico",
    intermediario: "intermediario",
    avancado: "avancado",
  };
  return map[n];
}

export function recomendarTrilha(
  profile: UserProfile,
  options: { excluirIds?: string[] } = {}
): ResultadoRecomendacao {
  const excluir = new Set(options.excluirIds ?? []);
  const candidatos = CURSOS.filter((c) => !excluir.has(c.id));

  // Etapa 1: top cursos da area de interesse e/ou compativeis em nivel.
  // Ordenamos por score decrescente, com desempate determinstico por id.
  const ordenados = [...candidatos].sort((a, b) => {
    const sa = scoreCurso(a, profile);
    const sb = scoreCurso(b, profile);
    if (sb !== sa) return sb - sa;
    return a.id.localeCompare(b.id);
  });

  // Etapa 2: pega os 3 melhores que NAO sao expansao.
  const principais = ordenados.slice(0, 3);
  const idsPrincipais = new Set(principais.map((c) => c.id));

  // Etapa 3: anti-bolha — adiciona 2 cursos de areas adjacentes
  // que NAO estejam ja na lista principal.
  const areasExpansao = AREAS_ADJACENTES[profile.interesseProfissional];
  const expansaoCandidatos = candidatos
    .filter((c) => areasExpansao.includes(c.area) && !idsPrincipais.has(c.id))
    .sort((a, b) => {
      // Prioriza nivel basico ou intermediario para expansao,
      // para nao assustar quem esta entrando em area nova.
      const ordemNivel: Record<Nivel, number> = {
        basico: 0,
        intermediario: 1,
        avancado: 2,
      };
      if (ordemNivel[a.nivel] !== ordemNivel[b.nivel]) {
        return ordemNivel[a.nivel] - ordemNivel[b.nivel];
      }
      return a.id.localeCompare(b.id);
    });

  const expansao = expansaoCandidatos.slice(0, 2);

  // Etapa 4: paridade — garante 1 curso de alta empregabilidade
  // mesmo se o usuario tem perfil "basico". Anti-vies #3.
  const jaSelecionados = new Set([
    ...principais.map((c) => c.id),
    ...expansao.map((c) => c.id),
  ]);
  const trilhaCursos: Curso[] = [...principais, ...expansao];
  const temAltaEmpregabilidade = trilhaCursos.some((c) =>
    c.tags.some((t) => ["alta-empregabilidade", "transformador"].includes(t))
  );

  if (!temAltaEmpregabilidade) {
    const altaEmp = candidatos.find(
      (c) =>
        !jaSelecionados.has(c.id) &&
        c.tags.some((t) => ["alta-empregabilidade", "transformador"].includes(t))
    );
    if (altaEmp) trilhaCursos.push(altaEmp);
  }

  // Etapa 5: monta o resultado com motivos e racional individual.
  const trilha: CursoRecomendado[] = trilhaCursos.map((c) => {
    const isExpansao = expansao.some((e) => e.id === c.id);
    const motivos = gerarMotivos(c, profile, isExpansao);
    return {
      curso: c,
      motivos,
      expansao: isExpansao,
      racional: racionalParaCurso(c, motivos, profile),
    };
  });

  const racionalGeral = construirRacionalGeral(profile, trilha);

  return {
    trilha,
    racionalGeral,
    criteriosAplicados: [
      "Compatibilidade com o interesse profissional declarado",
      "Adequacao ao nivel de familiaridade tecnologica informado",
      "Inclusao obrigatoria de 2 cursos de expansao de horizontes (anti-bolha)",
      "Garantia de pelo menos 1 curso de alta empregabilidade (paridade)",
      "Acesso integral ao catalogo: nada e bloqueado por escolaridade",
      "Ordenacao deterministica para auditoria reproduzivel",
    ],
  };
}

function construirRacionalGeral(
  profile: UserProfile,
  trilha: CursoRecomendado[]
): string {
  const expansaoCount = trilha.filter((t) => t.expansao).length;
  const interesseLabel = areaLabel(profile.interesseProfissional);
  const nomeUsuario = profile.nome || "voce";
  return [
    `Olá, ${nomeUsuario}! Esta trilha foi montada considerando seu interesse em ${interesseLabel}`,
    `e sua familiaridade ${profile.familiaridadeTec} com tecnologia.`,
    `Incluimos ${expansaoCount} cursos de expansao de horizontes em areas proximas`,
    `para que voce conheca outros caminhos — esse cuidado evita que o sistema te prenda em uma bolha.`,
    `Voce pode rejeitar qualquer recomendacao e pedir alternativas a qualquer momento.`,
  ].join(" ");
}
