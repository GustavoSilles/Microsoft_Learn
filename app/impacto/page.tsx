"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  Scale,
  Users,
} from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  DISTRIBUICAO_ESCOLARIDADE,
  EXPOSICAO_CONTEUDO_AVANCADO,
  METRICAS_GERAIS,
  PARIDADE_RECOMENDACAO,
  TAXA_CONCLUSAO_REGIAO,
} from "@/lib/mock-data";

const ODS = [
  {
    n: 4,
    titulo: "Educação de qualidade",
    cor: "#C5192D",
    descricao:
      "Acesso a trilhas adaptativas de qualidade para públicos historicamente excluídos do ensino formal.",
  },
  {
    n: 9,
    titulo: "Indústria, inovação e infraestrutura",
    cor: "#FD6925",
    descricao:
      "Capacitação digital baseada em IA acessível, fortalecendo a inovação inclusiva.",
  },
  {
    n: 10,
    titulo: "Redução das desigualdades",
    cor: "#DD1367",
    descricao:
      "Mecanismos anti-bolha e paridade algorítmica reduzem o gap de oportunidades entre grupos.",
  },
  {
    n: 16,
    titulo: "Paz, justiça e instituições eficazes",
    cor: "#00689D",
    descricao:
      "Auditoria algorítmica pública, transparência das recomendações e direito a contestar.",
  },
];

export default function Impacto() {
  return (
    <div className="space-y-10">
      <header>
        <span className="inline-flex items-center gap-2 bg-accent-light text-accent-dark text-sm font-medium px-3 py-1 rounded-full">
          <Scale size={14} aria-hidden /> Dashboard de Impacto Social
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-ink-900 mt-3">
          Como medimos a inclusão de verdade
        </h1>
        <p className="text-ink-600 mt-3 max-w-3xl">
          Métricas vivas de quem estamos alcançando, da diversidade da trilha
          oferecida e da paridade algorítmica entre grupos. Os dados aqui são
          simulados para o protótipo acadêmico.
        </p>
      </header>

      <section
        aria-label="Métricas gerais"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <KpiCard
          icon={<Users />}
          label="Pessoas aprendendo"
          value={METRICAS_GERAIS.usuariosAtivos.toLocaleString("pt-BR")}
        />
        <KpiCard
          icon={<GraduationCap />}
          label="Cursos no catálogo"
          value={String(METRICAS_GERAIS.cursosOferecidos)}
        />
        <KpiCard
          icon={<CheckCircle2 />}
          label="Conclusão média"
          value={`${METRICAS_GERAIS.taxaConclusaoMedia}%`}
        />
        <KpiCard
          icon={<Award />}
          label="Satisfação"
          value={`${METRICAS_GERAIS.satisfacao} / 5`}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle className="mb-4">Taxa de conclusão por região</CardTitle>
          <CardContent>
            <p className="text-sm text-ink-600 mb-3">
              Acompanhamos a equidade de resultados por território. A
              proximidade entre as barras indica que a plataforma está
              entregando valor de forma parecida em todas as regiões.
            </p>
            <div className="h-64" role="img" aria-label="Gráfico de barras: taxa de conclusão por região do Brasil">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={TAXA_CONCLUSAO_REGIAO}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="regiao" />
                  <YAxis unit="%" domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="taxa" fill="#0078D4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardTitle className="mb-4">
            Distribuição por escolaridade declarada
          </CardTitle>
          <CardContent>
            <p className="text-sm text-ink-600 mb-3">
              Mostra o alcance entre grupos de diferentes níveis de formação.
              Sem priorização excludente: todos os grupos têm acesso ao mesmo
              catálogo.
            </p>
            <div className="h-64" role="img" aria-label="Gráfico de rosca: distribuição de usuários por escolaridade">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DISTRIBUICAO_ESCOLARIDADE}
                    dataKey="valor"
                    nameKey="nome"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={2}
                  >
                    {DISTRIBUICAO_ESCOLARIDADE.map((entry) => (
                      <Cell key={entry.nome} fill={entry.cor} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardTitle className="mb-2">
            Diversidade da trilha (anti-bolha)
          </CardTitle>
          <CardContent>
            <p className="text-sm text-ink-600 mb-3">
              Índice de exposição a conteúdos avançados por escolaridade. A
              barra azul é o índice deste protótipo; a barra cinza é a baseline
              de uma plataforma que apenas otimiza por engajamento (efeito
              bolha).
            </p>
            <div className="h-64" role="img" aria-label="Gráfico comparativo de exposição a conteúdo avançado">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EXPOSICAO_CONTEUDO_AVANCADO}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="escolaridade" />
                  <YAxis unit="%" domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="indice" name="ML Inclusivo" fill="#0078D4" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="baseline" name="Baseline (bolha)" fill="#A8B2BD" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardTitle className="mb-2">Paridade de recomendação</CardTitle>
          <CardContent>
            <p className="text-sm text-ink-600 mb-3">
              Percentual de cursos de alta empregabilidade recomendados por
              grupo. Quanto mais próximas as barras, mais paritária a
              distribuição — métrica clássica de fairness algorítmico.
            </p>
            <div className="h-64" role="img" aria-label="Gráfico de paridade de recomendação por escolaridade">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PARIDADE_RECOMENDACAO}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="grupo" />
                  <YAxis unit="%" domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="percentual" fill="#5C2D91" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-ink-500 mt-2">
              Variação atual: 7 pontos percentuais (limiar de alerta interno: 10
              p.p.).
            </p>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="ods-title">
        <h2
          id="ods-title"
          className="text-2xl font-semibold text-ink-900 mb-4"
        >
          Alinhamento com os Objetivos de Desenvolvimento Sustentável
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {ODS.map((o) => (
            <Card key={o.n} className="border-l-8" style={{ borderLeftColor: o.cor }}>
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="text-white text-xl font-bold rounded-md px-3 py-1"
                  style={{ backgroundColor: o.cor }}
                  aria-hidden
                >
                  {o.n}
                </span>
                <CardTitle className="text-base">{o.titulo}</CardTitle>
              </div>
              <CardContent className="text-sm">{o.descricao}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="auditoria-title"
        className="bg-ink-900 text-white rounded-2xl p-8"
      >
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <Badge variant="warning" className="bg-warning text-white">
            Auditoria algorítmica
          </Badge>
          <span className="text-sm opacity-80">
            Última auditoria: trimestre 1, 2026
          </span>
        </div>
        <h2
          id="auditoria-title"
          className="text-2xl md:text-3xl font-bold"
        >
          Resultado: paridade dentro do limiar interno
        </h2>
        <ul className="mt-4 space-y-2 text-sm/relaxed opacity-90">
          <li>· Diferença de paridade entre grupos: 7 p.p. (limiar: 10).</li>
          <li>· Cobertura de cursos avançados em todos os grupos: ≥ 78%.</li>
          <li>· Índice de "bolha" abaixo do limiar para todos os perfis.</li>
          <li>
            · Recomendações rejeitadas pelos usuários: análise periódica para
            ajuste de critérios.
          </li>
        </ul>
        <div className="mt-6">
          <Button
            variant="outline"
            className="bg-transparent border-white text-white hover:bg-white hover:text-ink-900"
            onClick={() => {
              const blob = new Blob(
                [
                  "Relatorio de Auditoria Algoritmica - ML Inclusivo (mock)\n\n" +
                    "Periodo: T1/2026\n" +
                    "Disparidade de paridade entre grupos: 7 p.p.\n" +
                    "Cobertura de conteudo avancado: >=78%\n" +
                    "Indice de bolha: dentro do limite\n",
                ],
                { type: "text/plain;charset=utf-8" }
              );
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "auditoria-algoritmica-ml-inclusivo.txt";
              a.click();
              URL.revokeObjectURL(url);
            }}
            aria-label="Baixar relatório de auditoria algorítmica em formato texto"
          >
            <Download size={16} aria-hidden /> Baixar relatório completo
          </Button>
        </div>
      </section>
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <Card className="flex items-center gap-4">
      <span
        aria-hidden
        className="bg-brand-light text-brand p-3 rounded-xl flex-shrink-0"
      >
        {icon}
      </span>
      <div>
        <div className="text-xs text-ink-500 uppercase tracking-wide">{label}</div>
        <div className="text-2xl font-bold text-ink-900">{value}</div>
      </div>
    </Card>
  );
}
