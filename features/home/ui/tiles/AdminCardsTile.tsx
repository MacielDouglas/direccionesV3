import { CreditCard } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";

interface AdminCardsTileProps {
  organizationSlug: string;
}

export async function AdminCardsTile({ organizationSlug }: AdminCardsTileProps) {
  const [t, cardsCount] = await Promise.all([
    getServerDictionary(),
    prisma.card.count({
      where: { organization: { slug: organizationSlug } },
    }),
  ]);

  return (
    <Link href={`/org/${organizationSlug}/admin/cartoes`} className="h-full">
      <div className="h-full aspect-square flex flex-col justify-between gap-2 bg-brand p-3 text-brand-foreground transition-[color,background-color,transform] duration-100 hover:bg-brand/90 active:scale-[0.99]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold leading-none tabular-nums">{cardsCount}</span>
            </div>
          </div>
          <CreditCard className="size-8 shrink-0" aria-hidden="true" />
        </div>
        <span className="text-xs font-medium">{t.navigation.myCardsLabel} Admin</span>
      </div>
    </Link>
  );
}
