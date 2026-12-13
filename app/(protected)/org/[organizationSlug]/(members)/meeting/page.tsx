import { getServerDictionary } from "@/lib/i18n/server";
import { ArrowLeft, CalendarDays, LayoutGrid } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerDictionary();
  return { title: t.meetings.appPageTitle };
}

interface Props {
  params: Promise<{ organizationSlug: string }>;
}

/**
 * Entrada do aplicativo Meeting dentro da organização.
 *
 * Acesso garantido pelo layout `(members)` (sessão + org ativa). É uma tela
 * simples de entrada: o trabalho acontece na programação da semana.
 */
export default async function MeetingPage({ params }: Props) {
  const { organizationSlug } = await params;
  const t = await getServerDictionary();
  const basePath = `/org/${organizationSlug}`;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 md:py-10">
      <header className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-xl bg-meeting/10 text-meeting-text"
        >
          <CalendarDays className="size-5" />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {t.meetings.appPageTitle}
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">{t.meetings.appDescription}</p>
        </div>
      </header>

      <div className="mt-6 flex flex-col gap-3">
        <Link
          href={`${basePath}/direcciones/reunioes`}
          className="press flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-meeting px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:brightness-105 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <CalendarDays className="size-4" aria-hidden="true" />
          {t.meetings.openWeek}
        </Link>

        <Link
          href={basePath}
          className="press flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground shadow-xs transition-colors hover:bg-muted active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.meetings.backToHome}
        </Link>

        <Link
          href="/hub"
          className="press inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <LayoutGrid className="size-4" aria-hidden="true" />
          {t.meetings.backToHub}
        </Link>
      </div>
    </main>
  );
}
