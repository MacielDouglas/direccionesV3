import { MapPin } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";

interface AllAddressesTileProps {
  organizationId: string;
  organizationSlug: string;
  className?: string;
}

export async function AllAddressesTile({
  organizationId,
  organizationSlug,
  className,
}: AllAddressesTileProps) {
  const [t, totalCount] = await Promise.all([
    getServerDictionary(),
    prisma.address.count({
      where: { organizationId },
    }),
  ]);

  return (
    <Link
      href={`/org/${organizationSlug}/addresses`}
      className={`col-span-2 h-full ${className ?? ""}`}
    >
      <div className="h-full aspect-[2/1] flex flex-col justify-between gap-3 bg-foreground p-3 text-background transition-[color,background-color,transform] duration-100 hover:bg-foreground/90 active:scale-[0.99]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-semibold leading-none tabular-nums">{totalCount}</span>
              <span className="truncate text-sm font-medium">{t.navigation.addressesLabel}</span>
            </div>
            <p className="mt-3 text-xs font-medium">
              {totalCount === 1
                ? t.addresses.heroUnitSingular
                : t.addresses.heroUnitPlural.replace("{count}", String(totalCount))}
            </p>
          </div>
          <MapPin className="size-6 shrink-0" aria-hidden="true" />
        </div>
        <span className="text-xs font-medium">{t.navigation.allAddresses}</span>
      </div>
    </Link>
  );
}
