"use client";

import { cn } from "@/lib/utils";

/**
 * LoginBackground - Textura topográfica sutil (curvas de nível)
 * Usa /topogra.svg como CSS mask; a cor vem do token `foreground`,
 * respeitando light/dark sem filter nem SVG embutido no bundle.
 */
export function LoginBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("fixed inset-0 -z-10 pointer-events-none overflow-hidden", className)}
      role="img"
      aria-label="Padrão decorativo de curvas de nível"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-foreground/10 dark:bg-foreground/15 [mask-image:url(/topogra.svg)] [mask-repeat:repeat] [mask-size:600px_600px] [-webkit-mask-image:url(/topogra.svg)] [-webkit-mask-repeat:repeat] [-webkit-mask-size:600px_600px]"
      />
    </div>
  );
}
