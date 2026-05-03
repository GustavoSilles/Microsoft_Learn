"use client";

// Leitor de audio real usando a Web Speech API (SpeechSynthesis).
// Quando o modo audio esta ativo, mostra uma barra fixa abaixo do
// header com controles play/pausa/parar. Le todo o conteudo do
// elemento <main> em pt-BR. Sem APIs externas.

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Square, Volume2, X } from "lucide-react";
import { useAccessibility } from "@/lib/accessibility-context";

export function AudioReader() {
  const { audioMode, toggleAudioMode } = useAccessibility();
  const [supported, setSupported] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Detecta suporte e seleciona uma voz pt-BR.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }

    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const ptBR =
        voices.find((v) => v.lang === "pt-BR") ||
        voices.find((v) => v.lang.toLowerCase().startsWith("pt")) ||
        null;
      setVoice(ptBR);
    };

    pickVoice();
    window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", pickVoice);
    };
  }, []);

  // Ao desativar o modo, interrompe a leitura.
  useEffect(() => {
    if (!audioMode && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      setPaused(false);
    }
  }, [audioMode]);

  // Limpeza ao desmontar.
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!audioMode) return null;

  const play = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    const main = document.querySelector("main");
    const texto = (main?.textContent ?? "").replace(/\s+/g, " ").trim();
    if (!texto) return;

    const utter = new SpeechSynthesisUtterance(texto);
    utter.lang = "pt-BR";
    if (voice) utter.voice = voice;
    utter.rate = 1;
    utter.pitch = 1;
    utter.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utter.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utteranceRef.current = utter;
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
    setPaused(false);
  };

  const togglePause = () => {
    if (!supported) return;
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  };

  const stop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  };

  return (
    <div
      role="region"
      aria-label="Controles de leitura por áudio"
      className="sticky top-16 z-20 bg-accent text-white shadow-soft"
    >
      <div className="container mx-auto px-4 py-2 flex flex-wrap items-center gap-3">
        <Volume2 size={18} aria-hidden />
        <span className="text-sm font-medium">
          Leitura por áudio ativa
          {voice && (
            <span className="opacity-80 ml-2 hidden sm:inline">
              · voz: {voice.name}
            </span>
          )}
        </span>

        {!supported && (
          <span className="text-xs bg-white/20 rounded px-2 py-0.5">
            seu navegador não suporta leitura de voz
          </span>
        )}

        <div className="ml-auto flex items-center gap-1">
          {!speaking ? (
            <button
              type="button"
              onClick={play}
              disabled={!supported}
              className="px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/30 text-sm font-medium flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Iniciar leitura desta página"
            >
              <Play size={14} aria-hidden /> Ler página
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={togglePause}
                className="px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/30 text-sm font-medium flex items-center gap-1"
                aria-label={paused ? "Continuar leitura" : "Pausar leitura"}
              >
                {paused ? (
                  <>
                    <Play size={14} aria-hidden /> Continuar
                  </>
                ) : (
                  <>
                    <Pause size={14} aria-hidden /> Pausar
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={stop}
                className="px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/30 text-sm font-medium flex items-center gap-1"
                aria-label="Parar leitura"
              >
                <Square size={14} aria-hidden /> Parar
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => {
              stop();
              toggleAudioMode();
            }}
            aria-label="Desativar modo leitura por áudio"
            className="ml-1 p-1.5 rounded-md hover:bg-white/30"
            title="Desativar modo áudio"
          >
            <X size={16} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
