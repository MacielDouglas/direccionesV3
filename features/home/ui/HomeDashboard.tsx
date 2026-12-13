import { PendingDeletionBadge } from "@/features/addresses/ui/components/PendingDeletionBadge";
import { getAgendaEventsByDay } from "@/features/agenda/application/agenda.service";
import { eventTime, todayInBrasiliaDateOnly } from "@/features/agenda/utils/agenda-time";
import { countMyCards, countMyTotalAddresses } from "@/features/cards/application/card.service";
import { NextMeetingCard } from "@/features/meetings/ui/NextMeetingCard";
import { getServerDictionary } from "@/lib/i18n/server";
import {
  CalendarDays,
  ChevronRight,
  CreditCard,
  LayoutGrid,
  MapPinned,
  Plus,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

interface HomeDashboardProps {
  organizationId: string;
  organizationSlug: string;
  personId: string;
  userName: string;
  isAdminOrOwner: boolean;
}

export async function HomeDashboard({
  organizationId,
  organizationSlug,
  personId,
  userName,
  isAdminOrOwner,
}: HomeDashboardProps) {
  const [t, cardCount, totalAddresses, todayEvents] = await Promise.all([
    getServerDictionary(),
    countMyCards(organizationId, personId),
    countMyTotalAddresses(organizationId, personId),
    getAgendaEventsByDay(organizationId, todayInBrasiliaDateOnly()),
  ]);

  const hasEvents = todayEvents.length > 0;
  const visibleEvents = todayEvents.slice(0, 4);
  const hiddenEventsCount = todayEvents.length - visibleEvents.length;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-7 md:py-10">
      <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {t.home.welcome} <span className="text-foreground">{userName}</span>
      </h1>

      <div className="mt-6 space-y-8">
        {/* 1 — Meus cartões (mesmo tamanho do resumo de Mis Tarjetas) */}
        <Link
          href={`/org/${organizationSlug}/direcciones/my-cards`}
          className="group flex items-center justify-between gap-4 rounded-2xl bg-black p-5 text-white shadow-xs shadow-black/20 transition-transform active:scale-[0.99]"
        >
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-widest text-neutral-400">
              <CreditCard className="size-4 text-brand" aria-hidden="true" />
              {t.home.cardsTitle}
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-bold leading-none tabular-nums">{cardCount}</span>
              <span className="truncate text-sm font-medium text-neutral-300">
                {cardCount === 1 ? t.home.cardsUnitSingular : t.home.cardsUnit}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPinned className="size-3.5 text-brand" aria-hidden="true" />
                {t.home.addressesBadge.replace("{count}", String(totalAddresses))}
              </span>
            </div>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-transform group-hover:translate-x-0.5">
            <ChevronRight className="size-5" aria-hidden="true" />
          </span>
        </Link>

        {/* 2 — Cadastrar um novo endereço */}
        <Link
          href={`/org/${organizationSlug}/direcciones/addresses/new`}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Plus className="size-4" aria-hidden="true" />
          {t.addresses.sendNew}
        </Link>

        {/* 3 — Meeting: porta de entrada do aplicativo Meeting */}
        <Link
          href={`/org/${organizationSlug}/meeting`}
          className="press inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-meeting px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:brightness-105 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <LayoutGrid className="size-4" aria-hidden="true" />
          {t.home.openMeeting}
        </Link>

        {/* 4 — Programação de hoje (a pergunta da rua: onde preciso estar) */}
        <section aria-labelledby="today-agenda">
          <div className="flex items-center justify-between">
            <h2
              id="today-agenda"
              className="flex items-center gap-2 text-base font-semibold text-foreground"
            >
              <CalendarDays className="size-4 text-brand" aria-hidden="true" />
              {t.home.todayAgenda}
            </h2>
            <Link
              href={`/org/${organizationSlug}/direcciones/agenda`}
              className="inline-flex min-h-11 items-center text-sm font-medium text-brand transition-colors hover:text-brand-muted"
            >
              {t.agenda.title}
            </Link>
          </div>

          {hasEvents ? (
            <>
              <ul className="mt-3 space-y-2">
                {visibleEvents.map((event) => {
                  const title = event.saida ?? event.tipo ?? event.territorio ?? t.agenda.title;
                  const detail = [event.territorio, event.conductor?.name]
                    .filter((item) => item && item !== title)
                    .join(" · ");
                  return (
                    <li key={event.id}>
                      <Link
                        href={`/org/${organizationSlug}/direcciones/agenda#event-${event.id}`}
                        className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 transition-colors hover:bg-surface-subtle-light dark:hover:bg-surface-subtle-dark"
                      >
                        <div className="flex h-9 min-w-9 flex-col items-center justify-center rounded-lg bg-black px-2 text-white">
                          <span className="text-[0.625rem] font-medium uppercase leading-none tracking-wide text-neutral-300">
                            {t.agenda.hour}
                          </span>
                          <span className="mt-0.5 text-xs font-semibold tabular-nums leading-none">
                            {eventTime(event)}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-foreground">{title}</p>
                          {detail ? (
                            <p className="mt-0.5 truncate text-xs text-muted-foreground">
                              {detail}
                            </p>
                          ) : null}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {hiddenEventsCount > 0 ? (
                <Link
                  href={`/org/${organizationSlug}/direcciones/agenda`}
                  className="mt-2 inline-flex min-h-11 w-full items-center justify-center text-sm font-medium text-brand transition-colors hover:text-brand-muted"
                >
                  {t.home.viewAgenda}
                </Link>
              ) : null}
            </>
          ) : (
            <div className="mt-3 rounded-xl border border-border bg-card p-4 text-center">
              <p className="text-sm text-muted-foreground">{t.home.noEventsToday}</p>
              <Link
                href={`/org/${organizationSlug}/direcciones/agenda`}
                className="mt-1.5 inline-flex min-h-11 items-center text-sm font-medium text-brand transition-colors hover:text-brand-muted"
              >
                {t.home.viewAgenda}
              </Link>
            </div>
          )}
        </section>

        {/* 5 — Administração (só owner/admin): botão + alerta de exclusões */}
        {isAdminOrOwner && (
          <div className="space-y-3">
            <Link
              href={`/org/${organizationSlug}/admin`}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-xs transition-colors hover:bg-muted active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Shield className="size-4 text-brand" aria-hidden="true" />
              {t.navigation.administration}
            </Link>
            <PendingDeletionBadge organizationId={organizationId} orgSlug={organizationSlug} />
          </div>
        )}

        {/* 6 — Reuniões (todos): próxima reunião + modal com a programação — streaming isolado: não bloqueia o resto em rede lenta */}
        <Suspense
          fallback={
            <output
              aria-label={t.home.nextMeeting.title}
              className="mt-3 block animate-pulse rounded-xl border border-meeting/25 bg-meeting/20 p-4"
            >
              <div className="h-4 w-2/3 rounded bg-muted" />
              <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
            </output>
          }
        >
          <NextMeetingCard
            organizationId={organizationId}
            organizationSlug={organizationSlug}
            userName={userName}
          />
        </Suspense>
      </div>
    </div>
  );
}
