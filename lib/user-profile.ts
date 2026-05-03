"use client";

// Persistencia simples do perfil em localStorage.
// Sem backend — apenas para fins de prototipo academico.

import type { UserProfile } from "./types";

const KEY = "ml-inclusivo:profile";
const REJEITADOS_KEY = "ml-inclusivo:rejeitados";

export function saveProfile(p: UserProfile) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(p));
}

export function loadProfile(): UserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function clearProfile() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.localStorage.removeItem(REJEITADOS_KEY);
}

export function loadRejeitados(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(REJEITADOS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

export function rejeitarCurso(id: string) {
  if (typeof window === "undefined") return;
  const atuais = loadRejeitados();
  if (atuais.includes(id)) return;
  const novo = [...atuais, id];
  window.localStorage.setItem(REJEITADOS_KEY, JSON.stringify(novo));
}

export function limparRejeitados() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(REJEITADOS_KEY);
}

export const PERFIL_DEFAULT: UserProfile = {
  nome: "Visitante",
  escolaridade: "medio",
  regiao: "sudeste",
  interesseProfissional: "ia",
  familiaridadeTec: "basico",
  preencheuDepois: true,
};
