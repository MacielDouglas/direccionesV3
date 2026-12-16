import { Suspense } from "react";
import { NextMeetingCard } from "@/features/meetings/ui/NextMeetingCard";
import { getServerDictionary } from "@/lib/i18n/server";
import {
  AdminAgendaTile,
  AdminCardsTile,
  AdminPeopleInvitationsTile,
  AdminSettingsTile,
  AgendaTile,
  AllAddressesTile,
  CensusTile,
  MyCardsTile,
  NewAddressTile,
  ProfileTile,
} from "./tiles";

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
  const t = await getServerDictionary();

  return (
    <div className="mx-auto w-full max-w-[72rem] px-3 py-5 md:py-7">
      <h1 className="sr-only">{t.common.home}</h1>

      {/* Grid 3 colunas - linhas de altura igual (1fr) com altura fixa no container.
          select-none: os tiles são controles (links), não conteúdo copiável (§8) */}
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5 gap-y-3 h-[600px] md:h-[700px] grid-auto-rows-[1fr] select-none [&_a]:[-webkit-touch-callout:none]">
        {/* Row 1: Cartões (2 cols) + Perfil (1 col) */}
        <Suspense fallback={<MyCardsTileSkeleton />}>
          <MyCardsTile
            organizationId={organizationId}
            organizationSlug={organizationSlug}
            personId={personId}
            className="col-span-2"
          />
        </Suspense>

        <Suspense fallback={<ProfileTileSkeleton />}>
          <ProfileTile organizationSlug={organizationSlug} personId={personId} />
        </Suspense>

        {/* Row 2: Novo Endereço (1 col) + Endereços (2 cols) */}
        <NewAddressTile organizationSlug={organizationSlug} />

        <Suspense fallback={<AllAddressesTileSkeleton />}>
          <AllAddressesTile
            organizationId={organizationId}
            organizationSlug={organizationSlug}
            className="col-span-2"
          />
        </Suspense>

        {/* Row 3: Programação de hoje (2 cols) + Censo (1 col) */}
        <Suspense fallback={<AgendaTileSkeleton />}>
          <AgendaTile
            organizationId={organizationId}
            organizationSlug={organizationSlug}
            className="col-span-2"
          />
        </Suspense>

        <CensusTile organizationSlug={organizationSlug} />

        {/* Row 4: Reuniões (2 cols) + Cartões Admin (1 col) [admin only] */}
        <Suspense fallback={<MeetingsTileSkeleton />}>
          <NextMeetingCard
            organizationId={organizationId}
            organizationSlug={organizationSlug}
            userName={userName}
            className="col-span-2"
          />
        </Suspense>

        {isAdminOrOwner && (
          <Suspense fallback={<AdminCardsTileSkeleton />}>
            <AdminCardsTile organizationSlug={organizationSlug} />
          </Suspense>
        )}

        {/* Row 5: Admin cards (3 cols) [admin only] */}
        {isAdminOrOwner && (
          <>
            <Suspense fallback={<AdminAgendaTileSkeleton />}>
              <AdminAgendaTile organizationSlug={organizationSlug} />
            </Suspense>
            <Suspense fallback={<AdminPeopleInvitationsTileSkeleton />}>
              <AdminPeopleInvitationsTile organizationSlug={organizationSlug} />
            </Suspense>
            <Suspense fallback={<AdminSettingsTileSkeleton />}>
              <AdminSettingsTile organizationSlug={organizationSlug} />
            </Suspense>
          </>
        )}
      </div>
    </div>
  );
}

// Skeleton components - aspect-ratio no wrapper interno
function MyCardsTileSkeleton() {
  return (
    <div className="col-span-2 h-full">
      <div className="h-full aspect-[2/1] animate-pulse flex flex-col justify-between gap-3 bg-brand p-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <div className="h-12 w-24 bg-brand-foreground/30 rounded" />
              <div className="h-5 w-20 bg-brand-foreground/30 rounded" />
            </div>
            <div className="mt-3 h-3 w-40 bg-brand-foreground/30 rounded" />
          </div>
          <div className="size-6 bg-brand-foreground/30 rounded" />
        </div>
        <div className="h-3 w-24 bg-brand-foreground/30 rounded" />
      </div>
    </div>
  );
}

function ProfileTileSkeleton() {
  return (
    <div className="h-full">
      <div className="h-full aspect-square animate-pulse flex flex-col justify-between gap-2 bg-card p-3">
        <div className="size-8 bg-muted rounded" />
        <div className="h-3 w-20 bg-muted rounded" />
      </div>
    </div>
  );
}

function AllAddressesTileSkeleton() {
  return (
    <div className="col-span-2 h-full">
      <div className="h-full aspect-[2/1] animate-pulse flex flex-col justify-between gap-3 bg-foreground p-3 text-background">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <div className="h-8 w-28 bg-white/30 rounded" />
            </div>
            <div className="mt-3 h-3 w-40 bg-white/30 rounded" />
          </div>
          <div className="size-6 bg-white/30 rounded" />
        </div>
        <div className="h-3 w-24 bg-white/30 rounded" />
      </div>
    </div>
  );
}

function AgendaTileSkeleton() {
  return (
    <div className="col-span-2 h-full">
      <div className="h-full aspect-[2/1] animate-pulse flex flex-col justify-between gap-3 border border-border bg-card p-3">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="h-5 w-24 bg-muted rounded" />
            <div className="mt-3 h-3 w-40 bg-muted rounded" />
          </div>
          <div className="size-6 bg-muted rounded" />
        </div>
        <div className="h-3 w-24 bg-muted rounded" />
      </div>
    </div>
  );
}

function MeetingsTileSkeleton() {
  return (
    <div className="col-span-2 h-full">
      <div className="h-full aspect-[2/1] animate-pulse flex flex-col justify-between gap-3 border border-meeting/25 bg-meeting/10 p-3">
        <div>
          <div className="h-4 w-2/3 bg-muted" />
          <div className="mt-2 h-3 w-1/2 bg-muted" />
        </div>
        <div className="h-3 w-16 bg-muted" />
      </div>
    </div>
  );
}

function AdminCardsTileSkeleton() {
  return (
    <div className="h-full">
      <div className="h-full aspect-square animate-pulse flex flex-col justify-between gap-2 bg-brand p-3 text-brand-foreground">
        <div className="size-6 bg-brand-foreground/30 rounded" />
        <div className="h-3 w-20 bg-brand-foreground/30 rounded" />
      </div>
    </div>
  );
}

function AdminAgendaTileSkeleton() {
  return (
    <div className="h-full">
      <div className="h-full aspect-square animate-pulse flex flex-col justify-between gap-2 bg-card p-3">
        <div className="size-6 bg-muted rounded" />
        <div className="h-3 w-20 bg-muted rounded" />
      </div>
    </div>
  );
}

function AdminPeopleInvitationsTileSkeleton() {
  return (
    <div className="h-full">
      <div className="h-full aspect-square animate-pulse flex flex-col justify-between gap-2 bg-card p-3">
        <div className="size-6 bg-muted rounded" />
        <div className="h-3 w-20 bg-muted rounded" />
      </div>
    </div>
  );
}

function AdminSettingsTileSkeleton() {
  return (
    <div className="h-full">
      <div className="h-full aspect-square animate-pulse flex flex-col justify-between gap-2 bg-card p-3">
        <div className="size-6 bg-muted rounded" />
        <div className="h-3 w-20 bg-muted rounded" />
      </div>
    </div>
  );
}
