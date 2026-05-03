"use client";

// Widget flutuante de acessibilidade.
// Padrao "accessibility menu" (estilo UserWay/Recite) — botao fixo
// no canto inferior direito que abre um painel com todas as
// configuracoes. Mantem o header limpo e o acesso permanente.

import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Headphones,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  X,
} from "lucide-react";
import { useAccessibility } from "@/lib/accessibility-context";
import { cn } from "@/lib/utils";

export function AccessibilityFloating() {
  const a11y = useAccessibility();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const reset = () => {
    a11y.setFontScale(1);
    if (a11y.highContrast) a11y.toggleHighContrast();
    if (a11y.audioMode) a11y.toggleAudioMode();
  };

  return (
    <div
      ref={wrapperRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
    >
      {open && (
        <div
          role="dialog"
          aria-label="Configurações de acessibilidade"
          className="w-80 max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl border border-ink-200 shadow-soft p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-ink-900 flex items-center gap-2">
              <Accessibility size={18} aria-hidden className="text-brand" />
              Acessibilidade
            </h2>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar menu de acessibilidade"
              className="text-ink-500 hover:text-ink-900 p-1 rounded-md"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-ink-600 block mb-2">
                Tamanho do texto
              </label>
              <div className="flex items-center justify-between bg-ink-50 rounded-xl p-1 border border-ink-200">
                <button
                  type="button"
                  onClick={a11y.decreaseFont}
                  aria-label="Diminuir tamanho do texto"
                  className="p-2 hover:bg-white rounded-lg text-ink-700 transition"
                >
                  <Minus size={16} aria-hidden />
                </button>
                <span
                  className="text-sm font-semibold tabular-nums text-ink-900"
                  aria-live="polite"
                >
                  {Math.round(a11y.fontScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={a11y.increaseFont}
                  aria-label="Aumentar tamanho do texto"
                  className="p-2 hover:bg-white rounded-lg text-ink-700 transition"
                >
                  <Plus size={16} aria-hidden />
                </button>
              </div>
            </div>

            <ToggleRow
              icon={a11y.highContrast ? <Sun size={16} /> : <Moon size={16} />}
              label="Alto contraste"
              hint="Cores fortes para baixa visão"
              pressed={a11y.highContrast}
              onClick={a11y.toggleHighContrast}
            />

            <ToggleRow
              icon={<Headphones size={16} />}
              label="Modo leitura por áudio"
              hint="Narra a página em voz alta (pt-BR)"
              pressed={a11y.audioMode}
              onClick={a11y.toggleAudioMode}
            />

            <button
              type="button"
              onClick={reset}
              className="w-full mt-2 flex items-center justify-center gap-2 text-xs text-ink-600 hover:text-ink-900 py-2 border-t border-ink-100"
            >
              <RotateCcw size={14} aria-hidden /> Restaurar padrões
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={
          open ? "Fechar acessibilidade" : "Abrir menu de acessibilidade"
        }
        className={cn(
          "h-14 w-14 rounded-full bg-brand text-white shadow-soft border-2 border-white flex items-center justify-center hover:bg-brand-dark transition",
          open && "ring-2 ring-brand ring-offset-2"
        )}
      >
        <Accessibility size={26} aria-hidden />
      </button>
    </div>
  );
}

function ToggleRow({
  icon,
  label,
  hint,
  pressed,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  hint?: string;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-ink-100 hover:border-brand hover:bg-ink-50 transition text-left"
    >
      <span className="flex items-center gap-3 min-w-0">
        <span
          aria-hidden
          className={cn(
            "flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center",
            pressed ? "bg-brand text-white" : "bg-ink-100 text-ink-700"
          )}
        >
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-medium text-ink-900">{label}</span>
          {hint && <span className="block text-xs text-ink-500">{hint}</span>}
        </span>
      </span>
      <span
        aria-hidden
        className={cn(
          "relative flex-shrink-0 w-10 h-6 rounded-full transition",
          pressed ? "bg-brand" : "bg-ink-200"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all",
            pressed ? "left-[18px]" : "left-0.5"
          )}
        />
      </span>
    </button>
  );
}
