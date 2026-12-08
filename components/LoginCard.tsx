"use client";

import { LanguageSelector } from "@/components/LanguageSelector";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Lock, Smartphone, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import LoginButton from "./LoginButton";

export function LoginCard() {
  const { t } = useI18n();

  return (
    <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col">
      <header className="mt-2 flex items-center justify-between gap-3">
        <span className="grid size-[52px] shrink-0 place-items-center overflow-hidden rounded-[10.5px] shadow-[0_10px_22px_-16px_rgba(0,0,0,0.5)] ring-1 ring-border">
          <Image
            src="/Logo.svg"
            alt={t.login.logoAlt}
            width={52}
            height={52}
            unoptimized
            priority
            className="size-full"
          />
        </span>

        <LanguageSelector compact />
      </header>

      <div className="mt-10">
        <p className="mb-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-primary" />
          {t.login.eyebrow}
        </p>

        <h1 className="text-[30px] font-medium leading-[1.12] tracking-[-0.025em] text-muted-foreground">
          {t.login.welcome}
          <strong className="mt-0.5 block text-[42px] font-extrabold leading-[1.02] tracking-[-0.045em] text-foreground">
            Direcciones
          </strong>
        </h1>

        <p className="mt-3.5 max-w-[27ch] text-base font-medium leading-[1.5] text-muted-foreground">
          {t.login.withGoogle}
        </p>
      </div>

      <section
        aria-label={t.login.title}
        className="panel-rise mt-auto mb-auto rounded-3xl bg-foreground p-[22px] text-background shadow-[0_24px_60px_-38px_rgba(18,18,20,0.55)] dark:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)]"
      >
        <div className="mb-[18px] flex items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-background/65">
            {t.login.accessLabel}
          </span>

          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-background/65">
            <Lock className="size-3" aria-hidden="true" />
            {t.login.secureLabel}
          </span>
        </div>

        <Suspense
          fallback={<div className="h-[60px] w-full animate-pulse rounded-full bg-background/15" />}
        >
          <LoginButton />
        </Suspense>

        <Link
          href="/demo"
          className="press mt-1.5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-4 text-[14px] font-semibold text-background hover:bg-background/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
        >
          <Sparkles className="size-4" aria-hidden="true" />
          {t.login.demoButton}
        </Link>

        <div aria-hidden="true" className="my-4 h-px bg-background/15" />

        <p className="text-[12px] font-medium leading-[1.5] text-background/65">
          <b className="font-bold text-background">{t.login.panelFootLead}</b>{" "}
          {t.login.panelFootText}
        </p>
      </section>

      <p className="mt-4 flex items-center justify-center gap-[7px] text-[12px] font-semibold text-muted-foreground">
        <Smartphone className="size-3.5" aria-hidden="true" />
        {t.login.offlineNote}
      </p>
    </div>
  );
}
