import { LanguageSelector } from "@/components/LanguageSelector";
import LoginButton from "@/components/LoginButton";
import { getServerDictionary } from "@/lib/i18n/server";
import { Smartphone, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

export async function LoginCard() {
  const t = await getServerDictionary();

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
      {/* Ajuste de topo — idioma fica no canto, como nas telas nativas; o dropdown abre para baixo */}
      <div className="flex justify-end">
        <LanguageSelector compact />
      </div>

      {/* Marca no centro óptico — o ativo é o próprio tile (raio ~24% nativo do SVG) */}
      <div className="flex flex-1 flex-col items-center justify-center gap-10 py-6 text-center">
        <span className="entrance-logo grid place-items-center">
          <Image
            src="/Logo.svg"
            alt={t.login.logoAlt}
            width={52}
            height={52}
            unoptimized
            priority
            className="size-32 sm:size-36"
          />
        </span>

        <div className="entrance-fade-up delay-1 flex flex-col gap-2">
          <h1 className="text-balance font-display text-4xl font-semibold leading-none tracking-[-0.02em] text-foreground sm:text-5xl">
            Direcciones
          </h1>
          <p className="font-mono text-[13px] font-medium leading-[1.4] text-ring">
            {t.login.eyebrow}
          </p>
          <p className="text-balance font-display text-lg font-medium text-muted-foreground">
            {t.login.welcome}
          </p>
        </div>

        {/* Ações na zona do polegar */}
        <div className="flex flex-col gap-2.5">
          <div className="entrance-fade-up delay-2">
            <Suspense
              fallback={<div className="h-12 w-full animate-pulse rounded-xl bg-secondary" />}
            >
              <LoginButton />
            </Suspense>
          </div>

          <Link
            href="/demo"
            className="press entrance-fade-up delay-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-secondary px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Sparkles className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {t.login.demoButton}
          </Link>
        </div>

        <p className="entrance-fade-up delay-4 flex items-center justify-center gap-1.5 pt-1 text-xs font-medium text-muted-foreground">
          <Smartphone className="size-3.5 shrink-0" aria-hidden="true" />
          {t.login.offlineNote}
        </p>
      </div>
    </div>
  );
}
