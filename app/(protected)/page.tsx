import { HomeDashboard } from "@/features/home/ui/HomeDashboard";
import { WelcomeScreen } from "@/features/invitations/ui/screens/WelcomeScreen";
import SuperUserPanel from "@/features/superuser/ui/SuperUserPanel";
import { getServerDictionary } from "@/lib/i18n/server";
import { getCurrentUser } from "@/server/users";
import type { Metadata, Viewport } from "next";
import { redirect } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerDictionary();
  return { title: t.common.home };
}

// Welcome/organization onboarding — teclado virtual redimensiona layout
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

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

  // Usuários com organização e person devem SEMPRE passar pelo hub após login.
  // O hub é a tela de escolha única entre Direcciones e Meeting.
  // Só acessa "/" (este dashboard) quem NÃO tem org ou person (onboarding).
  if (data.activeOrganization && data.person) {
    redirect("/hub");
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
        <div className="mx-auto max-w-3xl px-4 py-10 text-center md:py-14">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {t.home.welcome} <span className="text-brand">{session.user.name}</span>
          </h1>
          <div className="mt-6 space-y-4">
            <WelcomeScreen userEmail={session.user.email} />
          </div>
        </div>
      )}
    </main>
  );
}
