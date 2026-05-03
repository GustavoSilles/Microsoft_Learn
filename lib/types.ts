// Tipos compartilhados do prototipo. Toda a lateralidade do dominio
// (perfil do usuario, cursos, recomendacoes) passa por estes tipos.

export type Escolaridade =
  | "sem-formal"
  | "fundamental"
  | "medio"
  | "superior";

export type Regiao = "norte" | "nordeste" | "centro-oeste" | "sudeste" | "sul";

export type FamiliaridadeTec = "nenhum" | "basico" | "intermediario" | "avancado";

export type Nivel = "basico" | "intermediario" | "avancado";

export type AreaConhecimento =
  | "programacao"
  | "dados"
  | "ia"
  | "design"
  | "marketing"
  | "soft-skills"
  | "financas"
  | "empreendedorismo";

export interface UserProfile {
  nome: string;
  idade?: number;
  escolaridade: Escolaridade;
  regiao: Regiao;
  interesseProfissional: AreaConhecimento;
  familiaridadeTec: FamiliaridadeTec;
  preencheuDepois?: boolean;
}

export interface Curso {
  id: string;
  titulo: string;
  descricaoCurta: string;
  descricaoExpandida: string;
  area: AreaConhecimento;
  nivel: Nivel;
  duracaoMin: number; // minutos
  prerequisitos: string[];
  tags: string[];
  // Conteudo simulado em 3 niveis para o leitor adaptativo.
  conteudo: {
    basico: string;
    intermediario: string;
    avancado: string;
  };
  // Dois textos para o botao "Simplificar linguagem".
  textoSimples: string;
  textoTecnico: string;
  glossario: { termo: string; definicao: string }[];
}

export type MotivoRecomendacao =
  | "interesse-direto"
  | "compatibilidade-nivel"
  | "expansao-horizontes"
  | "habilidade-fundacional"
  | "alta-empregabilidade";

export interface CursoRecomendado {
  curso: Curso;
  motivos: MotivoRecomendacao[];
  racional: string; // explicacao em linguagem clara
  // True quando o curso foi incluido para evitar bolha.
  expansao: boolean;
}

export interface ResultadoRecomendacao {
  trilha: CursoRecomendado[];
  racionalGeral: string;
  // Lista de criterios usados, para auditoria.
  criteriosAplicados: string[];
}
