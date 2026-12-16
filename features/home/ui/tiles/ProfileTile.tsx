import { User } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";
import { getUniquePerson } from "@/server/users";

interface ProfileTileProps {
  organizationSlug: string;
  personId: string;
}

export async function ProfileTile({ organizationSlug, personId }: ProfileTileProps) {
  const [t, person] = await Promise.all([getServerDictionary(), getUniquePerson(personId)]);

  const userName = person?.name ?? person?.user?.name ?? t.navigation.profileLabel;

  return (
    <Link href={`/org/${organizationSlug}/user`} className="h-full">
      <div className="h-full aspect-square flex flex-col justify-between gap-2 bg-card p-3 text-foreground transition-[color,background-color,transform] duration-100 hover:bg-accent active:scale-[0.99]">
        <div className="flex flex-col items-center justify-center gap-2">
          <User className="size-8 text-brand" aria-hidden="true" />
          <span className="text-sm font-medium text-center truncate">{userName}</span>
        </div>
        <span className="text-xs font-medium text-center">{t.navigation.profileLabel}</span>
      </div>
    </Link>
  );
}
