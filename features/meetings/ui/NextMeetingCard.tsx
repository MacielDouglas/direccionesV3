import Link from "next/link";
import { getCurrentWeekProgram } from "@/features/meetings/application/meeting.service";
import { getNextMeeting } from "@/features/meetings/domain/next-meeting";
import { NextMeetingSection } from "@/features/meetings/ui/NextMeetingSection";
import { getServerDictionary } from "@/lib/i18n/server";

interface NextMeetingCardProps {
  organizationId: string;
  organizationSlug: string;
  userName: string;
  className?: string;
}

export async function NextMeetingCard({
  organizationId,
  organizationSlug,
  userName,
  className,
}: NextMeetingCardProps) {
  let state: Awaited<ReturnType<typeof getCurrentWeekProgram>>;
  try {
    state = await getCurrentWeekProgram(organizationId);
  } catch {
    return null;
  }
  if (!state.connected) return null;

  const t = await getServerDictionary();

  if ("error" in state) {
    return (
      <div className={`h-full ${className ?? ""}`}>
        <section
          aria-labelledby="home-reunioes-erro"
          className="h-full aspect-[2/1] flex flex-col justify-between gap-3 border border-meeting/25 bg-meeting/10 p-3"
        >
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">{t.meetings.loadErrorDescription}</p>
            <Link
              href={`/org/${organizationSlug}/reunioes`}
              className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-meeting px-5 text-sm font-semibold text-white transition-colors hover:bg-meeting/90 active:bg-meeting/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-meeting"
            >
              {t.home.nextMeeting.viewProgram}
            </Link>
          </div>
          <h2 id="home-reunioes-erro" className="text-xs font-medium text-foreground">
            {t.meetings.title}
          </h2>
        </section>
      </div>
    );
  }

  const next = getNextMeeting(state.week, userName);
  if (!next) {
    return (
      <section
        aria-labelledby="home-reunioes-vazio"
        className={`h-full aspect-[2/1] flex flex-col justify-between gap-3 border border-meeting/25 bg-meeting/10 p-3 ${className ?? ""}`}
      >
        <div className="min-w-0 flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-sm font-semibold text-meeting-text">{t.meetings.midweekTitle}</p>
          <p className="text-xs text-muted-foreground">{t.home.nextMeeting.noMeetingsThisWeek}</p>
        </div>
        <Link
          href={`/org/${organizationSlug}/reunioes`}
          className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-meeting px-5 text-sm font-semibold text-white transition-colors hover:bg-meeting/90 active:bg-meeting/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-meeting"
        >
          {t.home.nextMeeting.viewProgram}
        </Link>
        <h2 id="home-reunioes-vazio" className="text-xs font-medium text-foreground">
          {t.meetings.title}
        </h2>
      </section>
    );
  }

  return (
    <div className={`h-full ${className ?? ""}`}>
      <NextMeetingSection
        organizationId={organizationId}
        weekStart={state.week.weekStart}
        weekEnd={state.week.weekEnd}
        midweek={state.week.midweek}
        weekend={state.week.weekend}
        duties={state.week.duties}
        defaultKind={next.kind}
        organizationSlug={organizationSlug}
      />
    </div>
  );
}
