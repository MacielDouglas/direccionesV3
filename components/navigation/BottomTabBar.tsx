"use client";

import { CalendarDays, CreditCard, Home, MapPin, UserRoundGroup } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useHaptic } from "@/app/hooks/useHaptic";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";

interface BottomTabBarProps {
  orgSlug: string;
}

type TabAccent = "brand" | "meeting";

export function BottomTabBar({ orgSlug }: BottomTabBarProps) {
  const pathname = usePathname();
  const { vibrate } = useHaptic();
  const { t } = useI18n();
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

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

  useEffect(() => {
    // Nas telas de admin a barra fica sempre visível: listas longas
    // esconderiam a navegação sem pista de retorno.
    if (pathname.includes("/admin")) {
      setIsHidden(false);
      return;
    }
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      if (delta > 8 && currentScrollY > 0) {
        setIsHidden(true);
      } else if (delta < -8) {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === `/org/${orgSlug}`;
    return pathname.startsWith(`/org/${orgSlug}${href}`);
  };

  return (
    <nav
      aria-label={t.header.mainMenu}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-md text-foreground transition-transform duration-500 ease-in-out md:hidden",
        isHidden && "translate-y-full",
      )}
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
                  "flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors active:bg-accent select-none [-webkit-touch-callout:none]",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  active
                    ? meeting
                      ? "text-meeting-text"
                      : "text-brand"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon
                  className={cn("size-5 transition-transform", active && "scale-110 stroke-[2.5]")}
                  aria-hidden="true"
                />
                <span className="max-w-full truncate px-0.5 text-xs font-medium leading-none">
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
