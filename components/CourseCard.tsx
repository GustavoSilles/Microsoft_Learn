"use client";

import Link from "next/link";
import { Clock, Sparkles, Compass, ChevronRight, Info, ThumbsDown } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { formatarDuracao } from "@/lib/utils";
import type { CursoRecomendado } from "@/lib/types";

interface Props {
  rec: CursoRecomendado;
  onExplicar: (rec: CursoRecomendado) => void;
  onRejeitar: (id: string) => void;
}

const NIVEL_LABEL: Record<string, string> = {
  basico: "Básico",
  intermediario: "Intermediário",
  avancado: "Avançado",
};

export function CourseCard({ rec, onExplicar, onRejeitar }: Props) {
  const { curso, expansao } = rec;
  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex items-start gap-2 mb-2">
        <div className="flex flex-wrap gap-2">
          {expansao ? (
            <Badge variant="accent" aria-label="Curso de expansão de horizontes">
              <Compass size={12} aria-hidden /> Expansão de horizontes
            </Badge>
          ) : (
            <Badge variant="brand" aria-label="Curso indicado para o seu perfil">
              <Sparkles size={12} aria-hidden /> Indicado para você
            </Badge>
          )}
          <Badge variant="outline">{NIVEL_LABEL[curso.nivel]}</Badge>
          <Badge variant="default">
            <Clock size={12} aria-hidden /> {formatarDuracao(curso.duracaoMin)}
          </Badge>
        </div>
      </CardHeader>
      <CardTitle className="mb-2">{curso.titulo}</CardTitle>
      <CardContent className="flex-1">
        <p className="text-sm">{curso.descricaoCurta}</p>
        {curso.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {curso.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="text-[11px] text-ink-500 bg-ink-100 rounded px-2 py-0.5"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="mt-4 flex-wrap gap-2 justify-between">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onExplicar(rec)}
            aria-label={`Por que ${curso.titulo} foi recomendado?`}
          >
            <Info size={14} aria-hidden /> Por que recomendado?
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRejeitar(curso.id)}
            aria-label={`Rejeitar recomendação ${curso.titulo}`}
            className="text-ink-500"
          >
            <ThumbsDown size={14} aria-hidden /> Não me interessa
          </Button>
        </div>
        <Link
          href={`/curso/${curso.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brand-dark"
          aria-label={`Abrir curso ${curso.titulo}`}
        >
          Ver curso <ChevronRight size={16} aria-hidden />
        </Link>
      </CardFooter>
    </Card>
  );
}
