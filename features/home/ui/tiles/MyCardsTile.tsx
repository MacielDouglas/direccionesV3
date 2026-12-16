import { CreditCard } from "lucide-react";
import Link from "next/link";
import { countMyCards, countMyTotalAddresses } from "@/features/cards/application/card.service";
import { getServerDictionary } from "@/lib/i18n/server";

interface MyCardsTileProps {
  organizationId: string;
  organizationSlug: string;
  personId: string;
  className?: string;
}

export async function MyCardsTile({
  organizationId,
  organizationSlug,
  personId,
  className,
}: MyCardsTileProps) {
  const [t, cardCount, totalAddresses] = await Promise.all([
    getServerDictionary(),
    countMyCards(organizationId, personId),
    countMyTotalAddresses(organizationId, personId),
  ]);

  return (
    <Link
      href={`/org/${organizationSlug}/my-cards`}
      className={`col-span-2 h-full ${className ?? ""}`}
    >
      <div className="h-full aspect-[2/1] flex flex-col justify-between gap-3 bg-brand p-3 text-brand-foreground transition-[color,background-color,transform] duration-100 hover:bg-brand/90 active:scale-[0.99]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-semibold leading-none tabular-nums">{cardCount}</span>
              <span className="truncate text-sm font-medium">
                {cardCount === 1 ? t.home.cardsUnitSingular : t.home.cardsUnit}
              </span>
            </div>
            <p className="mt-3 text-xs font-medium">
              {t.home.addressesBadge.replace("{count}", String(totalAddresses))}
            </p>
          </div>
          <CreditCard className="size-6 shrink-0" aria-hidden="true" />
        </div>
        <span className="text-xs font-medium">{t.home.cardsTitle}</span>
      </div>
    </Link>
  );
}
