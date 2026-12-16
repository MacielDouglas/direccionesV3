import { ClipboardList } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";

interface CensusTileProps {
  organizationSlug: string;
}

export async function CensusTile({ organizationSlug }: CensusTileProps) {
  const t = await getServerDictionary();

  return (
    <Link href={`/org/${organizationSlug}/surveys`} className="h-full">
      <div className="h-full aspect-square flex flex-col justify-between gap-2 bg-card p-3 text-foreground transition-[color,background-color,transform] duration-100 hover:bg-accent active:scale-[0.99]">
        <ClipboardList className="size-8 text-brand" aria-hidden="true" />
        <span className="text-xs font-medium">{t.navigation.surveyLabel}</span>
      </div>
    </Link>
  );
}
