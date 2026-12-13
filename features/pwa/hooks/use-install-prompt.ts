"use client";

import {
  type BeforeInstallPromptEvent,
  INSTALLED_KEY,
  type InstallHint,
  MANUAL_GRACE_MS,
  NEVER_KEY,
  SNOOZE_KEY,
  SNOOZE_MS,
  isInstalled,
  isIos,
  resolveManualHint,
  safeGet,
  safeSet,
} from "@/features/pwa/core/install";
import { useEffect, useState } from "react";

export type UseInstallPromptResult = {
  /** true quando a seção deve ser renderizada (ainda não instalado). */
  visible: boolean;
  /** O navegador ofereceu o diálogo nativo de instalação. */
  canInstall: boolean;
  installing: boolean;
  /** Contexto do aviso manual, quando não há diálogo nativo disponível. */
  hint: InstallHint | null;
  install: () => Promise<void>;
  snooze: () => void;
  dismissForever: () => void;
};

/**
 * Estado de instalação do PWA: detecta aparelho já instalado, aguarda o
 * `beforeinstallprompt` e expõe as ações de instalar / adiar / nunca mostrar.
 *
 * As chaves de localStorage são as mesmas do `InstallPrompt` flutuante, para
 * que as duas superfícies concordem sobre o que o usuário já decidiu.
 */
export function useInstallPrompt(): UseInstallPromptResult {
  const [mounted, setMounted] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [never, setNever] = useState(false);
  const [snoozed, setSnoozed] = useState(false);
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installing, setInstalling] = useState(false);
  const [hint, setHint] = useState<InstallHint | null>(null);

  useEffect(() => {
    let cancelled = false;
    const ua = navigator.userAgent || "";

    if (isInstalled()) {
      safeSet(INSTALLED_KEY, "1");
      setInstalled(true);
      setMounted(true);
      return;
    }

    // Melhor esforço: Chrome Android informa apps instalados relacionados.
    const nav = navigator as unknown as {
      getInstalledRelatedApps?: () => Promise<Array<{ id?: string }>>;
    };
    if (typeof nav.getInstalledRelatedApps === "function") {
      nav
        .getInstalledRelatedApps()
        .then((apps) => {
          if (!cancelled && apps.length > 0) {
            safeSet(INSTALLED_KEY, "1");
            setInstalled(true);
          }
        })
        .catch(() => {
          // API indisponível — ignora
        });
    }

    setNever(safeGet(NEVER_KEY) === "1");
    const snoozeAt = Number(safeGet(SNOOZE_KEY) || 0);
    setSnoozed(Date.now() - snoozeAt < SNOOZE_MS);

    // iOS nunca dispara beforeinstallprompt: só orientação manual.
    if (isIos(ua)) {
      setHint("ios");
      setMounted(true);
      return;
    }

    const markInstalled = () => {
      if (cancelled) return;
      safeSet(INSTALLED_KEY, "1");
      setInstalled(true);
    };
    window.addEventListener("appinstalled", markInstalled);

    const mq = window.matchMedia("(display-mode: standalone)");
    const onDisplayChange = (e: MediaQueryListEvent) => {
      if (e.matches) markInstalled();
    };
    mq.addEventListener("change", onDisplayChange);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      if (!cancelled) setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    // WebView nunca dispara beforeinstallprompt; no dev (localhost, sem SW)
    // o Chrome também não oferece instalação — mostra orientação manual.
    const grace = window.setTimeout(() => {
      if (cancelled) return;
      setHint(resolveManualHint(ua));
    }, MANUAL_GRACE_MS);

    setMounted(true);
    return () => {
      cancelled = true;
      window.clearTimeout(grace);
      window.removeEventListener("appinstalled", markInstalled);
      mq.removeEventListener("change", onDisplayChange);
      window.removeEventListener("beforeinstallprompt", onPrompt);
    };
  }, []);

  const install = async () => {
    if (!deferred || installing) return;
    setInstalling(true);
    try {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") {
        safeSet(INSTALLED_KEY, "1");
        setInstalled(true);
      }
    } catch {
      // prompt indisponível — ignora
    } finally {
      setInstalling(false);
      setDeferred(null);
    }
  };

  const snooze = () => {
    safeSet(SNOOZE_KEY, String(Date.now()));
    setSnoozed(true);
  };

  const dismissForever = () => {
    safeSet(NEVER_KEY, "1");
    setNever(true);
  };

  const canInstall = deferred !== null;
  const visible = mounted && !installed && !never && !snoozed && (canInstall || hint !== null);

  return { visible, canInstall, installing, hint, install, snooze, dismissForever };
}

/** Texto do aviso manual para cada contexto de instalação. */
export function hintKey(hint: InstallHint): "iosHint" | "webviewHint" | "devHint" | "androidHint" {
  if (hint === "ios") return "iosHint";
  if (hint === "webview") return "webviewHint";
  if (hint === "dev") return "devHint";
  return "androidHint";
}
