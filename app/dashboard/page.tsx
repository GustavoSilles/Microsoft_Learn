"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Compass,
  RefreshCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CourseCard } from "@/components/CourseCard";
import { RecommendationModal } from "@/components/RecommendationModal";
import {
  loadProfile,
  loadRejeitados,
  rejeitarCurso,
  limparRejeitados,
  PERFIL_DEFAULT,
} from "@/lib/user-profile";
import { recomendarTrilha } from "@/lib/recommendation-engine";
import type {
  CursoRecomendado,
  ResultadoRecomendacao,
  UserProfile,
} from "@/lib/types";

export default function Dashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [rejeitados, setRejeitados] = useState<string[]>([]);
  const [recExplicar, setRecExplicar] = useState<CursoRecomendado | null>(null);
  const [hidratado, setHidratado] = useState(false);

  useEffect(() => {
    const p = loadProfile() ?? PERFIL_DEFAULT;
    setProfile(p);
    setRejeitados(loadRejeitados());
    setHidratado(true);
  }, []);

  const resultado: ResultadoRecomendacao | null = useMemo(() => {
    if (!profile) return null;
    return recomendarTrilha(profile, { excluirIds: rejeitados });
  }, [profile, rejeitados]);

  if (!hidratado || !profile || !resultado) {
    return (
      <div className="text-ink-500" role="status">
        Carregando sua trilha personalizada…
      </div>
    );
  }

  const handleRejeitar = (id: string) => {
    rejeitarCurso(id);
    setRejeitados(loadRejeitados());
  };

  const handleResetarRejeicoes = () => {
    limparRejeitados();
    setRejeitados([]);
  };

  const expansaoCount = resultado.trilha.filter((r) => r.expansao).length;

  return (
    <div className="space-y-8">
      <section
        aria-labelledby="saudacao-title"
        className="bg-gradient-to-br from-brand to-accent text-white rounded-2xl p-6 md:p-10 shadow-soft"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Sparkles size={18} aria-hidden /> <span className="text-sm">Sua trilha personalizada</span>
        </div>
        <h1
          id="saudacao-title"
          className="text-3xl md:text-4xl font-bold mt-2"
        >
          Olá, {profile.nome}!
        </h1>
        <p className="mt-3 text-white/90 max-w-3xl">{resultado.racionalGeral}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="bg-white/15 rounded-full px-3 py-1">
            <Compass size={14} className="inline mr-1" aria-hidden />
            {expansaoCount} curso{expansaoCount === 1 ? "" : "s"} de expansão
          </span>
          <span className="bg-white/15 rounded-full px-3 py-1">
            {resultado.trilha.length} cursos no total
          </span>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="bg-white/15 rounded-full px-3 py-1 hover:bg-white/25"
          >
            Reabrir formulário
          </button>
        </div>
      </section>

      <section aria-labelledby="trilha-title">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2
            id="trilha-title"
            className="text-2xl font-semibold text-ink-900"
          >
            Cursos da sua trilha
          </h2>
          {rejeitados.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetarRejeicoes}
            >
              <RefreshCcw size={14} aria-hidden /> Restaurar {rejeitados.length}{" "}
              recomendaçõe{rejeitados.length === 1 ? "m" : "s"} rejeitada{rejeitados.length === 1 ? "" : "s"}
            </Button>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resultado.trilha.map((rec) => (
            <CourseCard
              key={rec.curso.id}
              rec={rec}
              onExplicar={setRecExplicar}
              onRejeitar={handleRejeitar}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="auditoria-title">
        <Card className="border-accent-light bg-accent-light/40">
          <CardTitle className="flex items-center gap-2 mb-2 text-accent-dark">
            <Sparkles size={18} aria-hidden /> Como esta trilha foi construída
          </CardTitle>
          <CardContent>
            <ul className="grid gap-2 md:grid-cols-2 text-sm text-ink-700">
              {resultado.criteriosAplicados.map((c) => (
                <li
                  key={c}
                  className="bg-white/70 rounded-lg p-3 border border-accent-light"
                >
                  {c}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {rejeitados.length > 0 && (
        <section aria-labelledby="rejeitados-title">
          <Card>
            <CardTitle className="text-base mb-2 flex items-center gap-2">
              <Trash2 size={16} aria-hidden /> Cursos que você rejeitou
            </CardTitle>
            <CardContent>
              <p className="text-sm">
                Estes cursos não voltam às recomendações até você restaurá-los.
                Isso preserva sua autonomia — você decide o que entra na sua
                trilha.
              </p>
              <ul className="mt-2 text-sm list-disc pl-5">
                {rejeitados.map((id) => (
                  <li key={id}>{id}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      )}

      <RecommendationModal
        rec={recExplicar}
        criteriosGerais={resultado.criteriosAplicados}
        onClose={() => setRecExplicar(null)}
      />
    </div>
  );
}
