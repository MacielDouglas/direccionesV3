import { trackHubTileClicked } from "@/lib/analytics";
import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type Tone = "brand" | "meeting";

const TONES = {
  brand: {
    card: "bg-brand text-brand-foreground",
    iconTile: "bg-brand-foreground/12",
    icon: "text-brand-foreground",
    pill: "bg-brand-foreground text-brand",
    focus: "focus-visible:outline-brand-foreground",
  },
  meeting: {
    card: "bg-meeting text-white",
    iconTile: "bg-brand-foreground/25",
    icon: "text-white",
    pill: "bg-white/15 text-white/80 border border-white/20",
    focus: "focus-visible:outline-white",
  },
} as const satisfies Record<Tone, Record<string, string>>;

type AppTileProps = {
  name: string;
  description: string;
  icon: ReactNode;
  tone: Tone;
  /** Atraso da entrada escalonada, em ms. */
  delayMs: number;
  /** Rótulo do estado — sempre presente, inclusive quando o tile navega. */
  statusLabel: string;
  /** Rótulo da ação de abrir; usado só quando há destino. */
  actionLabel: string;
  /** Destino do módulo. `null` = módulo ainda não implementado. */
  href: string | null;
};

/**
 * Tile de aplicativo do hub: campo de cor do módulo, marca, nome e estado.
 * Com destino é um link; sem destino é um card informativo "Em breve" —
 * visualmente distinto para não parecer clicável.
 */
export function AppTile({
  name,
  description,
  icon,
  tone,
  delayMs,
  statusLabel,
  actionLabel,
  href,
}: AppTileProps) {
  const colors = TONES[tone];
  const isDisabled = href === null;

  const baseClass = [
    "tile-land relative flex min-h-[200px] flex-col overflow-hidden rounded-2xl p-4 text-left",
    colors.card,
    colors.focus,
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    isDisabled ? "cursor-default opacity-70" : "press hover:brightness-105",
  ].join(" ");

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_46%)]"
      />

      <span
        aria-hidden="true"
        className={`relative grid size-12 place-items-center rounded-sm ${colors.iconTile} ${colors.icon}`}
      >
        {icon}
      </span>

      <span className="relative mt-3 flex flex-col gap-1">
        <span className="font-display text-xl font-semibold leading-tight tracking-[-0.01em]">
          {name}
        </span>
        <span className="text-[13px] font-medium leading-snug">{description}</span>
      </span>

      <span
        className={`relative mt-auto inline-flex w-fit items-center gap-1.5 self-start rounded-full px-3 py-1.5 text-[13px] font-semibold ${colors.pill}`}
      >
        {href ? (
          <>
            {actionLabel}
            <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={2.5} />
          </>
        ) : (
          <>
            <Clock aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={2.5} />
            {statusLabel}
          </>
        )}
      </span>
    </>
  );

  if (href) {
    const tileName = name.toLowerCase() as "direcciones" | "meeting";
    return (
      <Link
        href={href}
        className={baseClass}
        style={{ animationDelay: `${delayMs}ms` }}
        onClick={() => trackHubTileClicked(tileName)}
      >
        {content}
      </Link>
    );
  }

  return (
    <output
      aria-live="polite"
      aria-label={`${name}: ${statusLabel}`}
      className={baseClass}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {content}
    </output>
  );
}
