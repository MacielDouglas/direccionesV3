"use client";

import { CalendarDays, ChevronRight, Clock } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { StoredWeekProgram } from "@/features/meetings/application/meeting.service";
import type { MeetingDetail, MeetingDuty } from "@/features/meetings/domain/meeting.schema";
import {
  isCountedPart,
  meetingSectionMetaOf,
  numberProgramParts,
  splitMeetingBlocks,
} from "@/features/meetings/domain/meeting-section";
import {
  MEETING_SHEET_CLASSES,
  MeetingSheetBody,
  MeetingSheetHeader,
} from "@/features/meetings/ui/meeting-sheet";
import {
  ProgramFramingRow,
  ProgramPartRow,
  ProgramPresidentRow,
  ProgramSectionHeader,
} from "@/features/meetings/ui/program-parts";
import { sectionIconOf } from "@/features/meetings/ui/section-icons";
import {
  firstStartTime,
  formatLongDate,
  formatWeekRange,
  isReaderPart,
  isSeamosSection,
  shortWeekday,
  timeProgramParts,
} from "@/features/meetings/utils/meeting-format";
import { useNetworkStatus } from "@/features/pwa/core/network-status";
import { readMeetingsSnapshot } from "@/features/pwa/core/offline-store";
import { useOfflineSync } from "@/features/pwa/core/offline-sync";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";

type MeetingKind = "midweek" | "weekend";

interface NextMeetingSectionProps {
  organizationId: string;
  weekStart: string;
  weekEnd: string;
  midweek: MeetingDetail | null;
  weekend: MeetingDetail | null;
  duties: MeetingDuty[];
  defaultKind: MeetingKind;
  organizationSlug: string;
}

/**
 * Seção Reuniões da home: tile com acento azul (#1c69d4) da próxima reunião
 * (conteúdo acima, rótulo "Reuniões" no rodapé esquerdo) + bottom-sheet com o
 * programa (seções coloridas, partes numeradas e presidente), no estilo do
 * programa do Meeting.
 */
export function NextMeetingSection({
  organizationId,
  weekStart,
  weekEnd,
  midweek,
  weekend,
  duties,
  defaultKind,
  organizationSlug,
}: NextMeetingSectionProps) {
  const { t, locale } = useI18n();
  const { online } = useNetworkStatus();
  const { lastSyncedAt } = useOfflineSync();
  const [cachedWeek, setCachedWeek] = useState<StoredWeekProgram | null>(null);
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<MeetingKind>(defaultKind);
  const [dialogLoading, setDialogLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const requestedAt = lastSyncedAt;

    void readMeetingsSnapshot(organizationId).then((snapshot) => {
      if (cancelled) return;
      if (requestedAt && snapshot?.updatedAt && snapshot.updatedAt < requestedAt) return;
      setCachedWeek(snapshot?.week ?? null);
    });

    return () => {
      cancelled = true;
    };
  }, [organizationId, lastSyncedAt]);

  const offlineWeek = !online ? cachedWeek : null;
  const effectiveWeekStart = offlineWeek?.weekStart ?? weekStart;
  const effectiveWeekEnd = offlineWeek?.weekEnd ?? weekEnd;
  const effectiveMidweek = offlineWeek?.midweek ?? midweek;
  const effectiveWeekend = offlineWeek?.weekend ?? weekend;
  const effectiveDuties = offlineWeek?.duties ?? duties;

  const defaultMeeting =
    (defaultKind === "midweek" ? effectiveMidweek : effectiveWeekend) ??
    effectiveMidweek ??
    effectiveWeekend;

  const resolvedDefaultKind: MeetingKind =
    defaultKind === "midweek"
      ? effectiveMidweek
        ? "midweek"
        : "weekend"
      : effectiveWeekend
        ? "weekend"
        : "midweek";
  const effectiveKind: MeetingKind =
    (kind === "midweek" ? effectiveMidweek : effectiveWeekend) !== null
      ? kind
      : resolvedDefaultKind;
  const meeting = effectiveKind === "midweek" ? effectiveMidweek : effectiveWeekend;
  const hasBoth = effectiveMidweek !== null && effectiveWeekend !== null;

  const kindTitle = effectiveKind === "midweek" ? t.meetings.midweekTitle : t.meetings.weekendTitle;

  const kindDuties = useMemo(
    () => effectiveDuties.filter((duty) => duty.meetingKind === effectiveKind),
    [effectiveDuties, effectiveKind],
  );
  const presidentDuties = useMemo(
    () => kindDuties.filter((duty) => /president/i.test(duty.postLabel)),
    [kindDuties],
  );

  const timedBlocks = useMemo(
    () =>
      meeting
        ? timeProgramParts(meeting, numberProgramParts(splitMeetingBlocks(meeting.assignments)))
        : [],
    [meeting],
  );

  if (!defaultMeeting) return null;

  const countedParts = defaultMeeting.assignments.filter(isCountedPart).length;
  const partsLabel =
    countedParts === 1
      ? t.home.nextMeeting.partsCountSingular
      : t.home.nextMeeting.partsCount.replace("{count}", String(countedParts));

  return (
    <div className="h-full">
      <section
        aria-labelledby="home-reunioes"
        className="h-full aspect-[2/1] flex flex-col justify-between gap-3 border border-meeting/25 bg-meeting/10 p-3"
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold text-meeting-text">
            {resolvedDefaultKind === "midweek" ? t.meetings.midweekTitle : t.meetings.weekendTitle}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays className="size-3.5 shrink-0 text-meeting" aria-hidden="true" />
            {formatLongDate(defaultMeeting.date, locale)}
          </p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
            <Clock className="size-3.5 text-meeting" aria-hidden="true" />
            {firstStartTime(defaultMeeting) ?? t.home.nextMeeting.timeToBeDefined}
            <span className="text-muted-foreground">· {partsLabel}</span>
          </p>

          <Dialog
            open={open}
            onOpenChange={(v) => {
              setOpen(v);
              if (v) setDialogLoading(true);
              setTimeout(() => setDialogLoading(false), 300);
            }}
          >
            <DialogTrigger asChild>
              <button
                type="button"
                disabled={dialogLoading}
                className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-meeting px-5 text-sm font-semibold text-white transition-colors hover:bg-meeting/90 active:bg-meeting/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-meeting disabled:opacity-50 disabled:cursor-wait"
              >
                {dialogLoading ? (
                  <>
                    <svg className="size-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3"
                        fill="none"
                      />
                      <circle
                        className="opacity-75"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3"
                        fill="none"
                        strokeDasharray="30 15"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>Carregando…</span>
                  </>
                ) : (
                  t.home.nextMeeting.viewProgram
                )}
              </button>
            </DialogTrigger>
            <DialogContent showCloseButton={false} className={MEETING_SHEET_CLASSES}>
              <DialogHeader className="sr-only">
                <DialogTitle>{kindTitle}</DialogTitle>
                <DialogDescription>
                  {formatLongDate((meeting ?? defaultMeeting).date, locale)}
                </DialogDescription>
              </DialogHeader>

              <MeetingSheetHeader
                title={formatWeekRange(effectiveWeekStart, effectiveWeekEnd, locale)}
                closeLabel={t.common.close}
                onClose={() => setOpen(false)}
              >
                {hasBoth && meeting ? (
                  <fieldset className="flex min-w-0 rounded-xl bg-white/15 p-1">
                    <legend className="sr-only">
                      {t.meetings.midweekShort} / {t.meetings.weekendShort}
                    </legend>
                    {(["midweek", "weekend"] as const).map((option) => {
                      const active = effectiveKind === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setKind(option)}
                          className={cn(
                            "h-11 min-w-0 flex-1 rounded-lg text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                            active
                              ? "bg-white font-semibold text-meeting"
                              : "font-medium text-white hover:bg-white/10",
                          )}
                        >
                          {option === "midweek" ? t.meetings.midweekShort : t.meetings.weekendShort}
                        </button>
                      );
                    })}
                  </fieldset>
                ) : null}
              </MeetingSheetHeader>

              <MeetingSheetBody>
                {meeting ? (
                  <div className="flex min-w-0 flex-col">
                    <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                      <span className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-meeting/10 py-1.5 text-meeting-text">
                        <span className="text-xs font-semibold uppercase leading-none tracking-wide">
                          {shortWeekday(meeting.date, locale)}
                        </span>
                        <span className="mt-1 text-base font-bold leading-none tabular-nums">
                          {firstStartTime(meeting) ?? "--:--"}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-foreground">
                          {kindTitle}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                          {formatLongDate(meeting.date, locale)}
                        </span>
                      </span>
                    </div>

                    <ProgramPresidentRow duties={presidentDuties} time={firstStartTime(meeting)} />

                    {meeting.assignments.length === 0 ? (
                      <p className="px-4 py-4 text-sm text-muted-foreground">
                        {t.meetings.noAssignments}
                      </p>
                    ) : null}

                    {timedBlocks.map((block) => {
                      const meta = meetingSectionMetaOf(block.section, locale);
                      return (
                        <section
                          key={block.parts[0].part.partKey}
                          className="flex min-w-0 flex-col px-4 pt-2"
                        >
                          {block.hasCounted ? (
                            <ProgramSectionHeader
                              label={meta.label}
                              color={meta.color}
                              icon={sectionIconOf(block.section)}
                            />
                          ) : null}
                          <ul
                            className={
                              block.placement === "opening" ? undefined : "divide-y divide-border"
                            }
                          >
                            {block.parts.map(({ part, number, startTime }) =>
                              number === null ? (
                                <ProgramFramingRow
                                  key={part.partKey}
                                  part={part}
                                  startTime={startTime}
                                  songLabel={t.meetings.song}
                                />
                              ) : (
                                <ProgramPartRow
                                  key={part.partKey}
                                  part={part}
                                  number={number}
                                  startTime={startTime}
                                  songLabel={t.meetings.song}
                                  helperLabel={
                                    isReaderPart(part)
                                      ? t.meetings.readerLabel
                                      : t.meetings.helperLabel
                                  }
                                  multilineSubtitle={isSeamosSection(block.section)}
                                  mutedHelper={isSeamosSection(block.section) || isReaderPart(part)}
                                />
                              ),
                            )}
                          </ul>
                        </section>
                      );
                    })}

                    <div className="mt-2 border-t border-border px-4 py-4">
                      <Link
                        href={`/org/${organizationSlug}/reunioes`}
                        onClick={() => setOpen(false)}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 bg-meeting px-5 text-sm font-semibold text-white transition-colors hover:bg-meeting/90 active:bg-meeting/80 select-none [-webkit-touch-callout:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-meeting"
                      >
                        {t.home.nextMeeting.viewDetails}
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : null}
              </MeetingSheetBody>
            </DialogContent>
          </Dialog>
        </div>
        <h2 id="home-reunioes" className="text-xs font-medium text-foreground">
          {t.meetings.title}
        </h2>
      </section>
    </div>
  );
}
