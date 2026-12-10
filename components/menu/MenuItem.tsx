"use client";

import type { NavigationItem as Item } from "@/features/navigation/constants/navigation";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { NavLink } from "../ui/NavLink";

type Props = {
  item: Item;
  orgSlug: string;
  onSelect: () => void;
};

export default function MenuItem({ item, orgSlug, onSelect }: Props) {
  const { t } = useI18n();
  const pathname = usePathname();
  const Icon = item.icon;
  const label = item.label ? t.navigation[item.label] : item.name;

  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const orgBase = `/org/${orgSlug}`;
  const active =
    item.href === "/"
      ? cleanPath === "/" || cleanPath === orgBase
      : cleanPath === `${orgBase}${item.href}` || cleanPath.startsWith(`${orgBase}${item.href}/`);
  // Reuniões acende no azul do módulo (igual à tab bar); o resto no laranja.
  const meeting = item.accent === "meeting";

  return (
    <NavLink
      href={item.href === "/" && !orgSlug ? "/" : `${orgBase}${item.href}`}
      onClick={onSelect}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        active
          ? meeting
            ? "bg-meeting/10 text-foreground"
            : "bg-secondary text-foreground"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      <Icon
        className={cn(
          "size-[18px] shrink-0",
          active && (meeting ? "text-meeting-text" : "text-brand"),
        )}
        aria-hidden
      />
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </NavLink>
  );
}
