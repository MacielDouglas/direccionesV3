import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";

export async function PendingDeletionBadge({
  organizationId,
  orgSlug,
}: {
  organizationId: string;
  orgSlug: string;
}) {
  const [t, count] = await Promise.all([
    getServerDictionary(),
    prisma.address.count({
      where: { organizationId, pendingDeletion: true },
    }),
  ]);

  if (count === 0) return null;

  const label =
    count === 1
      ? t.addresses.pendingDeletionCountOne
      : t.addresses.pendingDeletionCountMany.replace("{count}", String(count));

  return (
    <Link
      href={`/org/${orgSlug}/addresses/pending-deletion`}
      className="flex aspect-[2/1] flex-col justify-between gap-3 bg-destructive p-4 text-white transition-colors hover:bg-destructive/90 active:scale-[0.99]"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
        <span className="text-sm font-medium">{label}</span>
      </div>
      <span className="text-xs font-medium">{t.addresses.pendingDeletion}</span>
    </Link>
  );
}
