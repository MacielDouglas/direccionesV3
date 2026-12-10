"use client";

import { useHaptic } from "@/app/hooks/useHaptic";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { CalendarDays, CreditCard, Home, MapPin, UserRoundGroup } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface BottomTabBarProps {
  orgSlug: string;
}

type TabAccent = "brand" | "meeting";

export function BottomTabBar({ orgSlug }: BottomTabBarProps) {
  const pathname = usePathname();
  const { vibrate } = useHaptic();
  const { t } = useI18n();

  // Perfil e admin saíram da barra (seguem no menu): entra Reuniões.
  const tabs: { id: string; href: string; label: string; Icon: typeof Home; accent: TabAccent }[] =
    [
      { id: "home", href: "/", label: t.navigation.homeLabel, Icon: Home, accent: "brand" },
      {
        id: "my-cards",
        href: "/my-cards",
        label: t.navigation.myCardsLabel,
        Icon: CreditCard,
        accent: "brand",
      },
      {
        id: "addresses",
        href: "/addresses",
        label: t.navigation.addressesLabel,
        Icon: MapPin,
        accent: "brand",
      },
      {
        id: "agenda",
        href: "/agenda",
        label: t.navigation.agendaLabel,
        Icon: CalendarDays,
        accent: "brand",
      },
      {
        id: "reunioes",
        href: "/reunioes",
        label: t.navigation.meetingsLabel,
        Icon: UserRoundGroup,
        accent: "meeting",
      },
    ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === `/org/${orgSlug}`;
    return pathname.startsWith(`/org/${orgSlug}${href}`);
  };

  return (
    <nav
      aria-label={t.header.mainMenu}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <ul className="mx-auto flex h-16 max-w-md items-stretch justify-around px-2">
        {tabs.map(({ id, href, label, Icon, accent }) => {
          const active = isActive(href);
          // Reuniões acende no azul do módulo (igual ao menu mobile).
          const meeting = accent === "meeting";
          return (
            <li key={id} className="min-w-0 flex-1">
              <Link
                href={href === "/" ? "/" : `/org/${orgSlug}${href}`}
                onClick={() => vibrate("light")}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "press flex h-full w-full flex-col items-center justify-center gap-1 rounded-xl px-1 transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active ? (meeting ? "text-meeting-text" : "text-brand") : "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid place-items-center rounded-lg p-1.5 transition-colors",
                    active && "bg-secondary",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="max-w-full truncate px-0.5 text-[11px] font-medium leading-none">
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
