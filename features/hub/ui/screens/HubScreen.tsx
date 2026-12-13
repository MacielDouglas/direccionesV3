import { firstName, greetingKeyFor } from "@/features/hub/domain/hub-apps";
import { Greeting } from "@/features/hub/ui/components/Greeting";
import { HubClientWrapper } from "@/features/hub/ui/components/HubClientWrapper";
import { HubInstallSection } from "@/features/hub/ui/components/HubInstallSection";
import { HubTiles } from "@/features/hub/ui/components/HubTiles";
import { HubUserControls } from "@/features/hub/ui/components/HubUserControls";
import { getServerDictionary } from "@/lib/i18n/server";
import { Smartphone } from "lucide-react";
import Image from "next/image";

type HubScreenProps = {
  userName: string;
  organizationName: string;
  organizationSlug: string;
};

/**
 * Hub do usuário: saudação, organização de origem e escolha entre os dois
 * aplicativos. Vive dentro do shell protegido (header + tab bar) e é a única
 * área rolável dessa rota — o conteúdo se centra verticalmente quando cabe.
 */
export async function HubScreen({ userName, organizationName, organizationSlug }: HubScreenProps) {
  const t = await getServerDictionary();

  const greeting = t.hub[greetingKeyFor(new Date().getHours())].replace(
    "{name}",
    firstName(userName),
  );
  // const initial = organizationInitial(organizationName);

  return (
    <HubClientWrapper>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain bg-background text-foreground">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-6 sm:max-w-lg">
          <div className="entrance-logo mb-6">
            <Image
              src="/Logo.svg"
              alt={t.login.logoAlt}
              width={52}
              height={52}
              unoptimized
              priority
              className="size-32 sm:size-36"
            />
          </div>
          <Greeting text={greeting} />
          <section className="mt-7" aria-labelledby="hub-organization">
            <p
              id="hub-organization"
              className="entrance-fade text-[13px] font-medium text-muted-foreground"
              style={{ animationDelay: "330ms" }}
            >
              {t.hub.yourOrganization}
            </p>
            <div
              className="entrance-fade-up mt-2 flex items-center gap-3"
              style={{ animationDelay: "370ms" }}
            >
              <span className="min-w-0 truncate text-[17px] font-semibold tracking-[-0.01em]">
                {organizationName}
              </span>
            </div>
          </section>
          <section className="mt-7" aria-labelledby="hub-apps">
            <p
              id="hub-apps"
              className="entrance-fade text-[13px] font-medium text-muted-foreground"
              style={{ animationDelay: "430ms" }}
            >
              {t.hub.apps}
            </p>
            <HubTiles t={t} organizationSlug={organizationSlug} />
          </section>

          <HubUserControls />

          <p className="entrance-fade-up delay-4 flex items-center justify-center gap-1.5 pt-1 text-xs font-medium text-muted-foreground mt-5">
            <Smartphone className="size-3.5 shrink-0" aria-hidden="true" />
            {t.login.offlineNote}
          </p>

          <HubInstallSection />
        </div>
      </div>
    </HubClientWrapper>
  );
}
