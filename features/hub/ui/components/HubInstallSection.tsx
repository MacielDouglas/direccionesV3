"use client";

import { hintKey, useInstallPrompt } from "@/features/pwa/hooks/use-install-prompt";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Download, Loader2 } from "lucide-react";

/**
 * Instalação do PWA dentro do hub, logo abaixo dos tiles.
 *
 * Só aparece quando o aparelho ainda não tem o app instalado; quando tem, o
 * componente não renderiza nada. Usa as mesmas chaves de localStorage do
 * `InstallPrompt` flutuante, que fica suprimido nesta rota.
 *
 * Sem logo duplicado — o ícone do app já aparece no hero da tela.
 */
export function HubInstallSection() {
  const { t } = useI18n();
  const { visible, canInstall, installing, hint, install, snooze, dismissForever } =
    useInstallPrompt();

  if (!visible) return null;

  const hintText = hint ? t.pwa[hintKey(hint)] : null;

  return (
    <section
      aria-label={t.pwa.installTitle}
      className="entrance-fade-up mt-5 rounded-2xl border border-border bg-card p-4"
      style={{ animationDelay: "650ms" }}
    >
      <div className="min-w-0">
        <p className="text-[17px] font-semibold leading-snug tracking-[-0.01em]">
          {t.pwa.installTitle}
        </p>
        <p className="mt-1 text-[13px] font-medium leading-snug text-muted-foreground">
          {t.pwa.installDescription}
        </p>
      </div>

      {hintText && (
        <p className="mt-3 rounded-xl bg-muted px-3 py-2.5 text-[13px] font-medium leading-relaxed text-muted-foreground">
          {hintText}
        </p>
      )}

      <div className="mt-4 flex flex-col gap-1">
        {canInstall ? (
          <button
            type="button"
            onClick={() => void install()}
            disabled={installing}
            className="press flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[16px] font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-80"
          >
            {installing ? (
              <Loader2 className="size-[18px] animate-spin" aria-hidden="true" />
            ) : (
              <Download className="size-[18px]" aria-hidden="true" />
            )}
            {installing ? t.pwa.installing : t.pwa.installNow}
          </button>
        ) : (
          <button
            type="button"
            onClick={snooze}
            className="press flex h-[50px] w-full items-center justify-center rounded-xl border border-border px-5 text-[16px] font-semibold hover:bg-muted/60"
          >
            {t.pwa.understood}
          </button>
        )}

        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={snooze}
            className="press inline-flex min-h-11 items-center px-3 text-[15px] font-semibold text-muted-foreground hover:text-foreground"
          >
            {t.pwa.later}
          </button>
          <button
            type="button"
            onClick={dismissForever}
            className="press inline-flex min-h-11 items-center px-3 text-[15px] font-semibold text-muted-foreground hover:text-foreground"
          >
            {t.pwa.neverShow}
          </button>
        </div>
      </div>
    </section>
  );
}
