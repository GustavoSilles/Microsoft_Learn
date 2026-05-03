"use client";

import { CheckCircle2, AlertTriangle } from "lucide-react";
import { Modal } from "./ui/Modal";
import type { CursoRecomendado } from "@/lib/types";

interface Props {
  rec: CursoRecomendado | null;
  criteriosGerais: string[];
  onClose: () => void;
}

export function RecommendationModal({ rec, criteriosGerais, onClose }: Props) {
  if (!rec) return null;
  return (
    <Modal
      open={!!rec}
      onClose={onClose}
      title={`Por que recomendamos "${rec.curso.titulo}"?`}
    >
      <div className="space-y-5 text-ink-700">
        <p className="text-base">{rec.racional}</p>

        <section aria-labelledby="motivos-titulo">
          <h3
            id="motivos-titulo"
            className="text-sm font-semibold text-ink-900 mb-2"
          >
            Critérios aplicados a este curso
          </h3>
          <ul className="space-y-2">
            {rec.motivos.map((m) => (
              <li key={m} className="flex items-start gap-2 text-sm">
                <CheckCircle2
                  className="text-success mt-0.5 flex-shrink-0"
                  size={16}
                  aria-hidden
                />
                <span>{descricaoMotivo(m)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="criterios-gerais"
          className="bg-ink-50 rounded-xl p-4"
        >
          <h3
            id="criterios-gerais"
            className="text-sm font-semibold text-ink-900 mb-2"
          >
            Como toda a trilha é montada
          </h3>
          <ul className="space-y-1 text-sm">
            {criteriosGerais.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span aria-hidden className="text-brand">·</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex items-start gap-2 bg-warning-light text-warning rounded-xl p-4 text-sm">
          <AlertTriangle size={18} aria-hidden className="mt-0.5" />
          <p>
            Esta recomendação é gerada por uma lógica determinística (sem caixa
            preta). Você pode rejeitar este curso a qualquer momento e o sistema
            sugere alternativas, sem penalizar seu perfil.
          </p>
        </div>
      </div>
    </Modal>
  );
}

function descricaoMotivo(m: CursoRecomendado["motivos"][number]): string {
  switch (m) {
    case "interesse-direto":
      return "Combina com a área de interesse profissional que você declarou.";
    case "compatibilidade-nivel":
      return "O nível de complexidade está alinhado com a sua familiaridade tecnológica informada.";
    case "habilidade-fundacional":
      return "É um curso fundacional, sem pré-requisitos — bom ponto de partida.";
    case "alta-empregabilidade":
      return "Tem alta demanda no mercado e pode abrir portas profissionais.";
    case "expansao-horizontes":
      return "Amplia seu repertório para áreas adjacentes — incluído de propósito para evitar uma 'bolha' de aprendizagem.";
  }
}
