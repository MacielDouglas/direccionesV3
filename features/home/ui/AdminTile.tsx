import { Shield } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";

interface AdminTileProps {
  organizationSlug: string;
}

export async function AdminTile({ organizationSlug }: AdminTileProps) {
  const t = await getServerDictionary();

  return (
    <Link
      href={`/org/${organizationSlug}/admin`}
      className="flex-1 aspect-square flex flex-col justify-between gap-2 bg-card p-3 text-foreground transition-colors hover:bg-accent active:scale-[0.99]"
    >
      <Shield className="size-6 text-brand" aria-hidden="true" />
      <span className="text-xs font-medium">{t.navigation.administration}</span>
    </Link>
  );
}
