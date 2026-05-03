"use client";

import { useMemo, useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  Headphones,
  PlayCircle,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardTitle,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { CURSOS } from "@/lib/mock-data";
import { formatarDuracao } from "@/lib/utils";
import type { Nivel } from "@/lib/types";

const NIVEL_LABEL: Record<Nivel, string> = {
  basico: "Básico",
  intermediario: "Intermediário",
  avancado: "Avançado",
};

export default function CursoPage() {
  const params = useParams<{ id: string }>();
  const curso = useMemo(
    () => CURSOS.find((c) => c.id === params.id),
    [params.id]
  );
  const [nivelSelecionado, setNivelSelecionado] = useState<Nivel>("basico");
  const [linguagemSimples, setLinguagemSimples] = useState(false);

  if (!curso) return notFound();

  const textoAtual = linguagemSimples ? curso.textoSimples : curso.textoTecnico;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <article aria-labelledby="curso-title" className="space-y-6">
        <div>
          <Link
            href="/dashboard"
            className="text-sm text-brand hover:text-brand-dark"
          >
            ← Voltar para minha trilha
          </Link>
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <Badge variant="brand">
              <Clock size={12} aria-hidden /> {formatarDuracao(curso.duracaoMin)}
            </Badge>
            <Badge variant="outline">{NIVEL_LABEL[curso.nivel]}</Badge>
            {curso.tags.slice(0, 3).map((t) => (
              <Badge key={t} variant="default">#{t}</Badge>
            ))}
          </div>
          <h1
            id="curso-title"
            className="text-3xl md:text-4xl font-bold mt-3 text-ink-900"
          >
            {curso.titulo}
          </h1>
          <p className="text-ink-600 mt-3">{curso.descricaoExpandida}</p>
        </div>

        <Card>
          <CardTitle className="flex items-center gap-2 mb-3">
            <Sparkles size={18} className="text-brand" aria-hidden /> Escolha o
            nível de complexidade
          </CardTitle>
          <CardContent>
            <p className="text-sm mb-4">
              Você pode trocar a qualquer momento. Nada é bloqueado pelo seu
              perfil — a escolha é sempre sua.
            </p>
            <div role="radiogroup" aria-label="Nível de complexidade" className="flex flex-wrap gap-2">
              {(Object.keys(NIVEL_LABEL) as Nivel[]).map((n) => {
                const ativo = n === nivelSelecionado;
                return (
                  <button
                    key={n}
                    role="radio"
                    aria-checked={ativo}
                    onClick={() => setNivelSelecionado(n)}
                    className={`px-4 py-2 rounded-xl border-2 transition ${
                      ativo
                        ? "border-brand bg-brand-light text-brand-dark font-semibold"
                        : "border-ink-200 text-ink-700 hover:border-brand"
                    }`}
                  >
                    {NIVEL_LABEL[n]}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <Tabs defaultValue="texto">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <TabsList aria-label="Formato do conteúdo">
                <TabsTrigger value="texto">
                  <BookOpen size={14} className="inline mr-1" aria-hidden />
                  Texto
                </TabsTrigger>
                <TabsTrigger value="video">
                  <PlayCircle size={14} className="inline mr-1" aria-hidden />
                  Vídeo
                </TabsTrigger>
                <TabsTrigger value="audio">
                  <Headphones size={14} className="inline mr-1" aria-hidden />
                  Áudio
                </TabsTrigger>
              </TabsList>
              <Button
                variant={linguagemSimples ? "secondary" : "outline"}
                size="sm"
                onClick={() => setLinguagemSimples((v) => !v)}
                aria-pressed={linguagemSimples}
              >
                <Wand2 size={14} aria-hidden />
                {linguagemSimples
                  ? "Linguagem simples ativa"
                  : "Simplificar linguagem"}
              </Button>
            </div>

            <TabsContent value="texto">
              <div className="space-y-4">
                <p className="text-base leading-relaxed text-ink-800">
                  {textoAtual}
                </p>
                <div className="bg-ink-50 rounded-xl p-4 border border-ink-100">
                  <h2 className="text-sm font-semibold mb-2 text-ink-900">
                    Conteúdo no nível {NIVEL_LABEL[nivelSelecionado]}
                  </h2>
                  <p className="text-ink-700 leading-relaxed">
                    {curso.conteudo[nivelSelecionado]}
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="video">
              <div className="aspect-video rounded-xl bg-ink-100 flex flex-col items-center justify-center text-ink-500 gap-2">
                <PlayCircle size={48} aria-hidden />
                <p>Reprodutor de vídeo (placeholder)</p>
                <p className="text-xs">
                  Em produção: vídeo com legendas, audiodescrição e controle por
                  teclado.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="audio">
              <div className="rounded-xl bg-ink-100 p-6 flex items-center gap-4 text-ink-700">
                <Headphones size={36} aria-hidden />
                <div>
                  <p className="font-semibold">Modo áudio (placeholder)</p>
                  <p className="text-sm">
                    Em produção: narração com síntese de voz e transcrição
                    sincronizada para alfabetização funcional.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {curso.prerequisitos.length > 0 && (
          <Card>
            <CardTitle className="text-base mb-2">Pré-requisitos sugeridos</CardTitle>
            <CardContent>
              <p className="text-sm text-ink-600 mb-2">
                Sugeridos, não obrigatórios. Você pode começar este curso quando
                quiser.
              </p>
              <ul className="text-sm list-disc pl-5">
                {curso.prerequisitos.map((id) => {
                  const pre = CURSOS.find((c) => c.id === id);
                  if (!pre) return <li key={id}>{id}</li>;
                  return (
                    <li key={id}>
                      <Link
                        href={`/curso/${pre.id}`}
                        className="text-brand hover:text-brand-dark underline"
                      >
                        {pre.titulo}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>
        )}
      </article>

      <aside aria-label="Glossário" className="space-y-4">
        <Card className="lg:sticky lg:top-20">
          <CardTitle className="text-base mb-2 flex items-center gap-2">
            <BookOpen size={16} className="text-brand" aria-hidden />
            Glossário
          </CardTitle>
          <CardContent>
            <p className="text-xs text-ink-500 mb-3">
              Termos técnicos explicados em linguagem clara.
            </p>
            <dl className="space-y-3">
              {curso.glossario.map((g) => (
                <div key={g.termo}>
                  <dt className="text-sm font-semibold text-ink-900">
                    {g.termo}
                  </dt>
                  <dd className="text-sm text-ink-600">{g.definicao}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
