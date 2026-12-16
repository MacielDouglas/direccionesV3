import { Settings } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";

interface AdminSettingsTileProps {
  organizationSlug: string;
}

export async function AdminSettingsTile({ organizationSlug }: AdminSettingsTileProps) {
  const t = await getServerDictionary();

  return (
    <Link href={`/org/${organizationSlug}/admin`} className="h-full">
      <div className="h-full aspect-square flex flex-col justify-between gap-2 bg-card p-3 text-foreground transition-[color,background-color,transform] duration-100 hover:bg-accent active:scale-[0.99]">
        <Settings className="size-8 text-brand" aria-hidden="true" />
        <span className="text-xs font-medium">{t.navigation.administration}</span>
      </div>
    </Link>
  );
}
