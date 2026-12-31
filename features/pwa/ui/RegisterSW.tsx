"use client";

import { useEffect } from "react";

export function RegisterSW() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    // Em dev não há SW novo (next.config desabilita o PWA). Mas um SW de um
    // build anterior ainda pode continuar registrado no navegador e interceptar
    // navegações do Next (inclusive injeções antigas de Vite/HMR e cache
    // obsoleto). Limpamos registro e caches para o dev rodar limpo.
    if (process.env.NODE_ENV !== "production") {
      let cancelled = false;

      void (async () => {
        try {
          const registrations = await navigator.serviceWorker.getRegistrations();
          await Promise.all(registrations.map((registration) => registration.unregister()));

          if ("caches" in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map((key) => caches.delete(key)));
          }

          if (!cancelled && navigator.serviceWorker.controller) {
            // Só recarrega uma vez para evitar loop caso o controller persista.
            const reloadKey = "pwa-dev-reloaded";
            if (!window.sessionStorage.getItem(reloadKey)) {
              window.sessionStorage.setItem(reloadKey, "1");
              window.location.reload();
            }
          }
        } catch {
          // Limpeza é best-effort — não deve quebrar o dev.
        }
      })();

      return () => {
        cancelled = true;
      };
    }

    const id = window.setTimeout(() => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // SW é progressivo — falha silenciosa fora de HTTPS/localhost
      });
    }, 1500);
    return () => window.clearTimeout(id);
  }, []);

  return null;
}
