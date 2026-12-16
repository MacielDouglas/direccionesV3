import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { getAgendaEventsByDay } from "@/features/agenda/application/agenda.service";
import { todayInBrasiliaDateOnly } from "@/features/agenda/utils/agenda-time";
import { getServerDictionary } from "@/lib/i18n/server";

interface AgendaTileProps {
  organizationId: string;
  organizationSlug: string;
  className?: string;
}

export async function AgendaTile({ organizationId, organizationSlug, className }: AgendaTileProps) {
  const [t, todayEvents] = await Promise.all([
    getServerDictionary(),
    getAgendaEventsByDay(organizationId, todayInBrasiliaDateOnly()),
  ]);

  const hasEvents = todayEvents.length > 0;
  const nextEvent = todayEvents[0];

  return (
    <Link
      href={`/org/${organizationSlug}/agenda`}
      className={`col-span-2 h-full ${className ?? ""}`}
    >
      <div className="h-full aspect-[2/1] flex flex-col justify-between gap-3 border border-border bg-card p-3 transition-[color,background-color,transform] duration-100 hover:bg-accent active:scale-[0.99]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {hasEvents && nextEvent ? (
              <>
                <p className="text-sm font-semibold text-foreground">
                  {nextEvent.saida ?? nextEvent.tipo ?? nextEvent.territorio ?? t.agenda.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{nextEvent.territorio ?? ""}</p>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-foreground">{t.home.todayAgenda}</p>
                <p className="mt-1 text-xs text-muted-foreground">{t.home.noEventsToday}</p>
              </>
            )}
          </div>
          <CalendarDays className="size-6 text-brand shrink-0" aria-hidden="true" />
        </div>
        <span className="text-xs font-medium">{t.agenda.title}</span>
      </div>
    </Link>
  );
}
