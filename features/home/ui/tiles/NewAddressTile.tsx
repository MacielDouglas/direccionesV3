import { Plus } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";

interface NewAddressTileProps {
  organizationSlug: string;
}

export async function NewAddressTile({ organizationSlug }: NewAddressTileProps) {
  const t = await getServerDictionary();

  return (
    <Link href={`/org/${organizationSlug}/addresses/new`} className="h-full">
      <div className="h-full aspect-square flex flex-col justify-between gap-2 bg-foreground p-3 text-background transition-[color,background-color,transform] duration-100 hover:bg-foreground/90 active:scale-[0.99]">
        <Plus className="size-6" aria-hidden="true" />
        <span className="text-xs font-medium">{t.addresses.sendNew}</span>
      </div>
    </Link>
  );
}
