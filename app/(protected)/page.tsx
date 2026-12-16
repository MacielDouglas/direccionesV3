import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { HomeDashboard } from "@/features/home/ui/HomeDashboard";
import { WelcomeScreen } from "@/features/invitations/ui/screens/WelcomeScreen";
import SuperUserPanel from "@/features/superuser/ui/SuperUserPanel";
import { getServerDictionary } from "@/lib/i18n/server";
import { getCurrentUser } from "@/server/users";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerDictionary();
  return { title: t.common.home };
}

export default async function Home() {
  const data = await getCurrentUser();
  const t = await getServerDictionary();

  if (!data) {
    redirect("/login");
  }

  if (data.isSuperUser) {
    return (
      <main className="w-full overflow-y-auto">
        <SuperUserPanel email={data.user.email} />
      </main>
    );
  }

  const { session, activeOrganization: organization, memberRole } = data;

  return (
    <main className="w-full overflow-y-auto">
      {organization ? (
        <HomeDashboard
          organizationId={organization.id}
          organizationSlug={organization.slug}
          personId={data.person.id}
          userName={data.person.name}
          isAdminOrOwner={organization && ["admin", "owner"].includes(memberRole?.role ?? "")}
        />
      ) : (
        <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
          <h1 className="sr-only">{t.common.home}</h1>
          <div className="max-w-md space-y-4">
            <WelcomeScreen userEmail={session.user.email} />
          </div>
        </div>
      )}
    </main>
  );
}
