import type { Role } from "@/domains/member/types/role.types";
import { OfflinePill } from "@/features/pwa/ui/OfflinePill";
import { getServerDictionary } from "@/lib/i18n/server";
import type { Session } from "better-auth";
import type { Organization } from "better-auth/plugins";
import Image from "next/image";
import DarkModeButton from "../ui/DarkModeButton";
import { NavLink } from "../ui/NavLink";
import MobileHeader from "./MobileHeader";

interface HeaderProps {
  role?: Role | null;
  session: Session;
  organization: Organization | null;
  isSuperUser?: boolean;
  hasPerson?: boolean;
}

export default async function Header({
  session,
  role,
  organization,
  isSuperUser = false,
  hasPerson = false,
}: HeaderProps) {
  const t = await getServerDictionary();
  const showControls = Boolean(organization?.slug) || isSuperUser || hasPerson;

  return (
    <header
      className="sticky top-0 z-30 w-full border-b border-border bg-background/90 backdrop-blur-xl"
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingLeft: "env(safe-area-inset-left, 0px)",
        paddingRight: "env(safe-area-inset-right, 0px)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:px-8">
        <NavLink
          href="/"
          label={t.header.goToHome}
          className="press grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl shadow-sm ring-1 ring-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:ring-white/10"
        >
          <Image
            src="/Logo.svg"
            alt=""
            width={44}
            height={44}
            unoptimized
            priority
            className="size-full"
          />
        </NavLink>

        <div className="flex min-w-0 flex-col">
          <p className="truncate font-display text-xl font-semibold leading-none tracking-tight">
            {t.common.appName}
          </p>
          {organization?.name && (
            <p className="mt-1 max-w-40 truncate text-xs leading-none text-muted-foreground sm:max-w-56">
              {organization.name}
            </p>
          )}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1">
          <OfflinePill />
          <DarkModeButton />
          {showControls && (
            <MobileHeader
              role={role ?? null}
              orgSlug={organization?.slug}
              sessionExpiresAt={session.expiresAt}
            />
          )}
        </div>
      </div>
    </header>
  );
}
