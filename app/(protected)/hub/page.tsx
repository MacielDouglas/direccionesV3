import { HubScreen } from "@/features/hub/ui/screens/HubScreen";
import { getServerDictionary } from "@/lib/i18n/server";
import { getCurrentUser } from "@/server/users";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerDictionary();
  return { title: t.hub.pageTitle };
}

/**
 * Hub pós-login: quem tem organização escolhe entre Direcciones e Meeting.
 * Quem não tem organização (ou é superuser) segue para o fluxo atual em "/".
 */
export default async function HubPage() {
  const data = await getCurrentUser();

  if (!data) redirect("/login");
  if (data.isSuperUser || !data.activeOrganization || !data.person) redirect("/");

  return (
    <HubScreen
      userName={data.person.name || data.user.name}
      organizationName={data.activeOrganization.name}
      organizationSlug={data.activeOrganization.slug}
    />
  );
}
