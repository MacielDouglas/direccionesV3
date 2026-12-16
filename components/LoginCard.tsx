"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { LanguageSelector } from "@/components/LanguageSelector";
import DarkModeButton from "@/components/ui/DarkModeButton";
import { useI18n } from "@/lib/i18n/I18nProvider";
import LoginButton from "./LoginButton";

/**
 * Login Modern UI: coluna alinhada à esquerda sobre o fundo do tema,
 * wordmark tipográfico (sem imagem) e uma única ação laranja.
 */
export function LoginCard() {
  const { t } = useI18n();

  return (
    <div className="flex w-full flex-col gap-8 p-6 sm:p-8 bg-card border border-border rounded-lg">
      <header className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-balance text-4xl font-light leading-[1.05] tracking-tight text-foreground sm:text-5xl flex-1">
            {t.login.welcome} <span className="font-semibold text-orange-500">Direcciones</span>
          </h1>
          <DarkModeButton />
        </div>
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
          {t.login.withGoogle}
        </p>
      </header>

      <div className="flex flex-col gap-3">
        {/* ✅ Suspense necessário por causa do useSearchParams no LoginButton */}
        <Suspense fallback={<div className="h-12 w-full animate-pulse bg-muted" />}>
          <LoginButton />
        </Suspense>

        <Link
          href="/demo"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 border border-brand/30 px-4 text-sm font-medium text-brand-muted transition-colors hover:bg-brand/10 hover:text-brand active:bg-brand/10 select-none [-webkit-touch-callout:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Sparkles className="size-4" aria-hidden="true" />
          {t.login.demoButton}
        </Link>
      </div>

      <footer className="pt-4 border-t border-border">
        <LanguageSelector compact />
      </footer>
    </div>
  );
}
