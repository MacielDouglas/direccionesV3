"use client";

import { useCallback, useEffect, useState } from "react";

const LAST_SHORTCUT_KEY = "hub-last-shortcut:v1";

type ShortcutAction =
  | { type: "mapa"; href: "/mapa" }
  | { type: "cards"; href: "/cards" }
  | { type: "levantamento"; href: "/levantamento" }
  | { type: "nova-visita"; href: "/enderecos/novo" }
  | null;

export function useHubShortcuts() {
  const [lastShortcut, setLastShortcut] = useState<ShortcutAction>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LAST_SHORTCUT_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === "object" && "type" in parsed && "href" in parsed) {
          setLastShortcut(parsed);
        }
      }
    } catch {
      // Ignora erros de parsing
    }
  }, []);

  const recordShortcut = useCallback((action: Exclude<ShortcutAction, null>) => {
    try {
      localStorage.setItem(LAST_SHORTCUT_KEY, JSON.stringify(action));
      setLastShortcut(action);
    } catch {
      // Ignora erros de storage
    }
  }, []);

  const clearShortcut = useCallback(() => {
    try {
      localStorage.removeItem(LAST_SHORTCUT_KEY);
      setLastShortcut(null);
    } catch {
      // Ignora
    }
  }, []);

  return { lastShortcut, recordShortcut, clearShortcut };
}

export function getLastShortcutLabel(action: ShortcutAction): string | null {
  if (!action) return null;
  const labels: Record<Exclude<ShortcutAction, null>["type"], string> = {
    mapa: "Mapa",
    cards: "Meus cards",
    levantamento: "Levantamento",
    "nova-visita": "Nova visita",
  };
  return labels[action.type];
}
