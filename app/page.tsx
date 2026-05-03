"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { saveProfile, PERFIL_DEFAULT } from "@/lib/user-profile";
import type {
  AreaConhecimento,
  Escolaridade,
  FamiliaridadeTec,
  Regiao,
  UserProfile,
} from "@/lib/types";

const ESCOLARIDADES: { value: Escolaridade; label: string }[] = [
  { value: "sem-formal", label: "Não tive formação formal" },
  { value: "fundamental", label: "Ensino fundamental" },
  { value: "medio", label: "Ensino médio" },
  { value: "superior", label: "Ensino superior" },
];

const REGIOES: { value: Regiao; label: string }[] = [
  { value: "norte", label: "Norte" },
  { value: "nordeste", label: "Nordeste" },
  { value: "centro-oeste", label: "Centro-Oeste" },
  { value: "sudeste", label: "Sudeste" },
  { value: "sul", label: "Sul" },
];

const INTERESSES: { value: AreaConhecimento; label: string }[] = [
  { value: "programacao", label: "Programação" },
  { value: "dados", label: "Dados" },
  { value: "ia", label: "Inteligência Artificial" },
  { value: "design", label: "Design" },
  { value: "marketing", label: "Marketing Digital" },
  { value: "soft-skills", label: "Habilidades humanas" },
  { value: "financas", label: "Finanças" },
  { value: "empreendedorismo", label: "Empreendedorismo" },
];

const FAMILIARIDADES: { value: FamiliaridadeTec; label: string }[] = [
  { value: "nenhum", label: "Nunca usei tecnologia para estudar" },
  { value: "basico", label: "Uso o básico (WhatsApp, e-mail)" },
  { value: "intermediario", label: "Me viro bem com computadores" },
  { value: "avancado", label: "Sou bem familiarizado(a) com tecnologia" },
];

export default function Onboarding() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState<string>("");
  const [escolaridade, setEscolaridade] = useState<Escolaridade>("medio");
  const [regiao, setRegiao] = useState<Regiao>("sudeste");
  const [interesse, setInteresse] = useState<AreaConhecimento>("ia");
  const [familiaridade, setFamiliaridade] =
    useState<FamiliaridadeTec>("basico");

  function iniciar() {
    const profile: UserProfile = {
      nome: nome.trim() || "Visitante",
      idade: idade ? Number(idade) : undefined,
      escolaridade,
      regiao,
      interesseProfissional: interesse,
      familiaridadeTec: familiaridade,
    };
    saveProfile(profile);
    router.push("/dashboard");
  }

  function preencherDepois() {
    saveProfile(PERFIL_DEFAULT);
    router.push("/dashboard");
  }

  return (
    <div className="space-y-12">
      <section
        aria-labelledby="hero-title"
        className="grid gap-8 md:grid-cols-2 items-center"
      >
        <div>
          <span className="inline-flex items-center gap-2 bg-brand-light text-brand-dark text-sm font-medium px-3 py-1 rounded-full">
            <Sparkles size={14} aria-hidden /> Microsoft Learn · Inclusivo
          </span>
          <h1
            id="hero-title"
            className="text-4xl md:text-5xl font-bold mt-4 leading-tight text-ink-900"
          >
            Sua jornada de aprendizagem,
            <span className="text-brand"> feita com você.</span>
          </h1>
          <p className="text-lg text-ink-600 mt-4">
            Uma plataforma desenhada para acolher quem está começando — com
            linguagem simples, acessibilidade desde o primeiro clique e
            transparência sobre como a IA escolhe o que recomendar.
          </p>
          <ul className="mt-6 space-y-2 text-ink-700">
            <li className="flex items-center gap-2">
              <ShieldCheck className="text-success" size={18} aria-hidden />
              Sem bolha: sempre te apresentamos novos caminhos.
            </li>
            <li className="flex items-center gap-2">
              <Users className="text-accent" size={18} aria-hidden />
              Pensada para baixa renda e baixa escolaridade.
            </li>
            <li className="flex items-center gap-2">
              <Sparkles className="text-brand" size={18} aria-hidden />
              Você sempre pode pedir alternativas e auditar a recomendação.
            </li>
          </ul>
        </div>
        <Card className="bg-gradient-to-br from-white to-brand-light border-brand-light">
          <CardTitle className="text-2xl">Vamos começar?</CardTitle>
          <p className="text-ink-600 mt-2">
            Conte um pouco sobre você. Nada disso fica em servidores externos —
            tudo é guardado localmente, no seu próprio aparelho.
          </p>
          <form
            className="mt-6 grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              iniciar();
            }}
          >
            <div>
              <label htmlFor="nome" className="block text-sm font-medium mb-1">
                Como você quer ser chamado(a)?
              </label>
              <input
                id="nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome ou apelido"
                className="w-full px-4 py-2 rounded-lg border border-ink-300 focus-visible:ring-2 focus-visible:ring-brand"
              />
            </div>
            <div>
              <label htmlFor="idade" className="block text-sm font-medium mb-1">
                Idade (opcional)
              </label>
              <input
                id="idade"
                type="number"
                min={10}
                max={120}
                value={idade}
                onChange={(e) => setIdade(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-ink-300 focus-visible:ring-2 focus-visible:ring-brand"
              />
            </div>
            <div>
              <label
                htmlFor="escolaridade"
                className="block text-sm font-medium mb-1"
              >
                Qual seu nível de estudos?
              </label>
              <select
                id="escolaridade"
                value={escolaridade}
                onChange={(e) =>
                  setEscolaridade(e.target.value as Escolaridade)
                }
                className="w-full px-4 py-2 rounded-lg border border-ink-300 focus-visible:ring-2 focus-visible:ring-brand bg-white"
              >
                {ESCOLARIDADES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="regiao" className="block text-sm font-medium mb-1">
                De qual região do Brasil você é?
              </label>
              <select
                id="regiao"
                value={regiao}
                onChange={(e) => setRegiao(e.target.value as Regiao)}
                className="w-full px-4 py-2 rounded-lg border border-ink-300 focus-visible:ring-2 focus-visible:ring-brand bg-white"
              >
                {REGIOES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="interesse"
                className="block text-sm font-medium mb-1"
              >
                Em que você tem mais interesse profissional?
              </label>
              <select
                id="interesse"
                value={interesse}
                onChange={(e) =>
                  setInteresse(e.target.value as AreaConhecimento)
                }
                className="w-full px-4 py-2 rounded-lg border border-ink-300 focus-visible:ring-2 focus-visible:ring-brand bg-white"
              >
                {INTERESSES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="familiaridade"
                className="block text-sm font-medium mb-1"
              >
                Quanto você mexe com tecnologia hoje?
              </label>
              <select
                id="familiaridade"
                value={familiaridade}
                onChange={(e) =>
                  setFamiliaridade(e.target.value as FamiliaridadeTec)
                }
                className="w-full px-4 py-2 rounded-lg border border-ink-300 focus-visible:ring-2 focus-visible:ring-brand bg-white"
              >
                {FAMILIARIDADES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <Button type="submit" size="lg" className="w-full text-lg">
                Começar minha jornada <ArrowRight size={20} aria-hidden />
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={preencherDepois}
                className="w-full"
              >
                Preencher depois
              </Button>
            </div>
          </form>
        </Card>
      </section>

      <section
        aria-labelledby="principios-title"
        className="grid gap-4 md:grid-cols-3"
      >
        <h2 id="principios-title" className="sr-only">
          Princípios da plataforma
        </h2>
        <Card>
          <CardTitle className="text-base mb-2">Personalização adaptativa</CardTitle>
          <CardContent className="text-sm">
            A trilha se ajusta ao seu nível, mas você sempre pode escolher o
            conteúdo mais avançado. Nada é bloqueado.
          </CardContent>
        </Card>
        <Card>
          <CardTitle className="text-base mb-2">Acessibilidade desde o início</CardTitle>
          <CardContent className="text-sm">
            Aumente a fonte, ative alto contraste ou modo áudio a qualquer
            momento. Toda a navegação funciona pelo teclado.
          </CardContent>
        </Card>
        <Card>
          <CardTitle className="text-base mb-2">Transparência algorítmica</CardTitle>
          <CardContent className="text-sm">
            Em cada recomendação você pode ver o porquê. Pode rejeitar e pedir
            alternativas — sem julgamento, sem castigo no algoritmo.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
