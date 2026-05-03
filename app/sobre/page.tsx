import {
  Eye,
  HeartHandshake,
  Lock,
  Scale,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/Card";

const PRINCIPIOS = [
  {
    icone: Scale,
    nome: "Imparcialidade",
    descricao:
      "Sistemas de IA devem tratar todas as pessoas de forma justa.",
    aplicacao:
      "O motor é determinístico, garante 2 cursos de expansão de horizontes e mantém paridade de recomendações entre grupos socioeconômicos. Auditável passo a passo.",
  },
  {
    icone: ShieldCheck,
    nome: "Confiabilidade e Segurança",
    descricao:
      "Sistemas de IA devem operar de forma confiável e segura.",
    aplicacao:
      "Todo conteúdo é estático e revisado. Nenhuma decisão crítica é tomada autonomamente — o usuário escolhe, rejeita e ajusta tudo.",
  },
  {
    icone: Lock,
    nome: "Privacidade e Segurança",
    descricao:
      "Sistemas de IA devem ser seguros e respeitar a privacidade.",
    aplicacao:
      "Não há servidor: todo perfil é guardado no localStorage do próprio aparelho do usuário. Zero coleta, zero compartilhamento.",
  },
  {
    icone: HeartHandshake,
    nome: "Inclusão",
    descricao:
      "Sistemas de IA devem empoderar e engajar todas as pessoas.",
    aplicacao:
      "Linguagem simples (com botão para simplificar ainda mais), três níveis de complexidade selecionáveis pelo usuário, suporte a alto contraste, fonte ajustável e modo áudio.",
  },
  {
    icone: Eye,
    nome: "Transparência",
    descricao:
      "Sistemas de IA devem ser compreensíveis.",
    aplicacao:
      "Cada recomendação tem um botão 'Por que esse curso?' que explica os critérios em linguagem clara. O dashboard de impacto traz as métricas de auditoria.",
  },
  {
    icone: ScrollText,
    nome: "Responsabilidade",
    descricao:
      "Pessoas devem ser responsáveis pelos sistemas de IA.",
    aplicacao:
      "O algoritmo é puro e versionado em código, não em uma 'caixa preta' opaca. Auditoria pública trimestral simulada e direito de contestação preservado.",
  },
];

export default function Sobre() {
  return (
    <div className="space-y-10">
      <header>
        <span className="inline-flex items-center gap-2 bg-brand-light text-brand-dark text-sm font-medium px-3 py-1 rounded-full">
          <ShieldCheck size={14} aria-hidden /> IA Responsável
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-ink-900 mt-3">
          Como aplicamos os princípios de IA Responsável
        </h1>
        <p className="text-ink-600 mt-3 max-w-3xl">
          Este protótipo segue, em cada decisão de produto, os{" "}
          <strong>seis princípios da Microsoft</strong> para IA Responsável e a{" "}
          <strong>Recomendação da UNESCO sobre Ética da Inteligência Artificial (2022)</strong>.
        </p>
      </header>

      <section
        aria-label="Princípios da Microsoft"
        className="grid gap-4 md:grid-cols-2"
      >
        {PRINCIPIOS.map((p) => {
          const Icon = p.icone;
          return (
            <Card key={p.nome} className="h-full">
              <div className="flex items-center gap-3 mb-3">
                <span
                  aria-hidden
                  className="bg-brand-light text-brand p-2 rounded-xl"
                >
                  <Icon size={20} />
                </span>
                <CardTitle>{p.nome}</CardTitle>
              </div>
              <p className="text-sm text-ink-600 italic mb-3">{p.descricao}</p>
              <CardContent className="text-sm">
                <strong className="text-ink-900">Como aplicamos: </strong>
                {p.aplicacao}
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section
        aria-labelledby="unesco-title"
        className="bg-accent-light rounded-2xl p-8"
      >
        <h2
          id="unesco-title"
          className="text-2xl font-bold text-accent-dark"
        >
          Recomendação da UNESCO sobre Ética da IA (2022)
        </h2>
        <p className="text-ink-700 mt-3 max-w-3xl">
          Adotada por todos os 193 Estados-membros, a Recomendação estabelece
          princípios universais para o desenvolvimento e uso ético da IA. As
          escolhas deste protótipo estão alinhadas a quatro pilares centrais
          do documento:
        </p>
        <ul className="mt-4 space-y-3 text-ink-800 max-w-3xl">
          <li>
            <strong>Direitos humanos e dignidade.</strong> Acesso integral ao
            catálogo independentemente de escolaridade ou origem regional.
          </li>
          <li>
            <strong>Equidade e não-discriminação.</strong> Mecanismos
            anti-bolha e métricas de paridade visíveis no dashboard de impacto.
          </li>
          <li>
            <strong>Sustentabilidade e diversidade.</strong> Trilhas que
            ampliam horizontes em vez de reforçar perfis estereotipados.
          </li>
          <li>
            <strong>Transparência e explicabilidade.</strong> Toda recomendação
            é justificada em linguagem clara, com critérios públicos.
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="ods-title"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <h2 id="ods-title" className="sr-only">
          Como contribuímos para os ODS
        </h2>
        {[
          {
            n: 4,
            t: "Educação de qualidade",
            d: "Acesso adaptativo a conteúdo de qualidade para perfis historicamente excluídos.",
          },
          {
            n: 9,
            t: "Inovação inclusiva",
            d: "Uso responsável de IA para fortalecer infraestrutura cognitiva acessível.",
          },
          {
            n: 10,
            t: "Reduzir desigualdades",
            d: "Anti-bolha e paridade algorítmica preservam mobilidade educacional.",
          },
          {
            n: 16,
            t: "Justiça e instituições",
            d: "Auditoria pública e direito de contestação fortalecem prestação de contas.",
          },
        ].map((o) => (
          <Card key={o.n} className="text-center">
            <div className="text-3xl font-bold text-brand">ODS {o.n}</div>
            <div className="font-semibold mt-1 text-ink-900">{o.t}</div>
            <p className="text-sm text-ink-600 mt-2">{o.d}</p>
          </Card>
        ))}
      </section>

      <section className="text-sm text-ink-500 border-t border-ink-100 pt-6">
        <p>
          Referências: Microsoft — Princípios de IA Responsável; UNESCO —
          Recommendation on the Ethics of Artificial Intelligence (2022); Cathy
          O&apos;Neil — <em>Weapons of Math Destruction</em>; Virginia Eubanks
          — <em>Automating Inequality</em>; Eli Pariser — <em>The Filter
          Bubble</em>.
        </p>
      </section>
    </div>
  );
}
