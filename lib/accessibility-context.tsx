"use client";

// Contexto de acessibilidade global. Persiste preferencias em localStorage
// e aplica classes/CSS-vars no <html>. Os controles ficam no Header.

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface AccessibilityState {
  fontScale: number; // 0.875 .. 1.5
  highContrast: boolean;
  audioMode: boolean;
  setFontScale: (n: number) => void;
  toggleHighContrast: () => void;
  toggleAudioMode: () => void;
  increaseFont: () => void;
  decreaseFont: () => void;
}

const FONT_MIN = 0.875;
const FONT_MAX = 1.5;
const FONT_STEP = 0.125;

const Ctx = createContext<AccessibilityState | null>(null);

const STORAGE_KEY = "ml-inclusivo:a11y";

interface Persistido {
  fontScale: number;
  highContrast: boolean;
  audioMode: boolean;
}

function loadPersisted(): Persistido | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Persistido;
    return parsed;
  } catch {
    return null;
  }
}

function persist(data: Persistido) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignora
  }
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [fontScale, setFontScaleState] = useState(1);
  const [highContrast, setHighContrast] = useState(false);
  const [audioMode, setAudioMode] = useState(false);
  const [hidratado, setHidratado] = useState(false);

  // Hidrata do localStorage apenas no cliente.
  useEffect(() => {
    const persistido = loadPersisted();
    if (persistido) {
      setFontScaleState(persistido.fontScale);
      setHighContrast(persistido.highContrast);
      setAudioMode(persistido.audioMode);
    }
    setHidratado(true);
  }, []);

  // Aplica no <html> e persiste sempre que mudar.
  useEffect(() => {
    if (!hidratado) return;
    const html = document.documentElement;
    html.style.setProperty("--font-scale", fontScale.toString());
    html.classList.toggle("high-contrast", highContrast);
    persist({ fontScale, highContrast, audioMode });
  }, [fontScale, highContrast, audioMode, hidratado]);

  const setFontScale = (n: number) =>
    setFontScaleState(Math.min(FONT_MAX, Math.max(FONT_MIN, n)));
  const increaseFont = () => setFontScale(fontScale + FONT_STEP);
  const decreaseFont = () => setFontScale(fontScale - FONT_STEP);
  const toggleHighContrast = () => setHighContrast((v) => !v);
  const toggleAudioMode = () => setAudioMode((v) => !v);

  return (
    <Ctx.Provider
      value={{
        fontScale,
        highContrast,
        audioMode,
        setFontScale,
        toggleHighContrast,
        toggleAudioMode,
        increaseFont,
        decreaseFont,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useAccessibility(): AccessibilityState {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error("useAccessibility deve ser usado dentro de AccessibilityProvider");
  return ctx;
}
